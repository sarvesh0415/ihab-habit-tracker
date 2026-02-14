import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import EditIcon from "./icons/edit.svg";
import DeleteIcon from "./icons/delete.svg";
import "./App.css";

function App() {
  const [hab, setHab] = useState("");
  const [habs, setHabs] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const storedHabs = localStorage.getItem("habs");
    if (storedHabs) {
      setHabs(JSON.parse(storedHabs));
    }
  }, []);

  const saveToLS = (data) => {
    localStorage.setItem("habs", JSON.stringify(data));
  };

  const handleDay = (habitId, index) => {
    const updatedHabs = habs.map((h) => {
      if (h.id === habitId) {
        const updatedDays = [...h.days];
        updatedDays[index] = !updatedDays[index];
        return { ...h, days: updatedDays };
      }
      return h;
    });
    setHabs(updatedHabs);
    saveToLS(updatedHabs);
  };

  const handleDelete = (habitId) => {
    const updatedHabs = habs.filter((h) => h.id !== habitId);
    setHabs(updatedHabs);
    saveToLS(updatedHabs);
  };

  const handleEdit = (habitId, currentName) => {
    setEditingId(habitId);
    setHab(currentName);
  };

  const handleSave = () => {
    if (hab.trim() === "") return;

    if (editingId) {
      const updatedHabs = habs.map((h) =>
        h.id === editingId ? { ...h, hab: hab.trim() } : h
      );
      setHabs(updatedHabs);
      saveToLS(updatedHabs);
    } else {
      const newHabs = [
        ...habs,
        {
          id: Date.now(),
          hab: hab.trim(),
          days: Array(7).fill(false),
        },
      ];
      setHabs(newHabs);
      saveToLS(newHabs);
    }

    setHab("");
    setEditingId(null);
  };

  const handleCancel = () => {
    setHab("");
    setEditingId(null);
  };

  const totalDays = habs.length * 7;

  const completedDays = habs.reduce((acc, h) => {
    return acc + h.days.filter(Boolean).length;
  }, 0);

  const averagePercent =
    totalDays > 0 ? (completedDays / totalDays) * 100 : 0;

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference - (averagePercent / 100) * circumference;

  return (
    <>
      <Navbar />
      <div className="container m-auto bg-gray-500 mt-10 rounded-2xl p-10 flex flex-col gap-10">
        <div className="create flex flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <h2 className="font-bold text-2xl">
              {editingId ? "Edit Habit" : "Create New Habit"}
            </h2>

            <div className="inputs flex gap-3 mt-2">
              <input
                type="text"
                value={hab}
                onChange={(e) => setHab(e.target.value)}
                placeholder="Habit Name"
                className="p-2 rounded-md bg-white focus:outline-none flex-1"
              />

              <button
                onClick={handleSave}
                className="hover:bg-gray-800 bg-gray-900 text-white px-4 py-2 rounded-md"
              >
                {editingId ? "Update" : "Save"}
              </button>

              {editingId && (
                <button
                  onClick={handleCancel}
                  className="hover:bg-gray-600 bg-gray-500 text-white px-4 py-2 rounded-md"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <svg width="140" height="140">
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke="#374151"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke="#22c55e"
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                transform="rotate(-90 70 70)"
                style={{ transition: "stroke-dashoffset 0.3s ease" }}
              />
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize="20"
              >
                {averagePercent.toFixed(0)}%
              </text>
            </svg>
          </div>
        </div>

        <div className="habits flex flex-col bg-gray-900 p-4 rounded-xl gap-5 mt-5">
          {habs.map((habit) => {
            const completed = habit.days.filter(Boolean).length;
            const percentage =
              (completed / habit.days.length) * 100;

            return (
              <div
                key={habit.id}
                className="flex flex-col md:flex-row items-center gap-4 bg-gray-800 rounded-lg p-4"
              >
                {/* Left: name + days + icons */}
                <div className="flex-1 flex items-center gap-4 w-full">
                  {/* Habit Name */}
                  <span className="text-white font-medium min-w-[120px]">
                    {habit.hab}
                  </span>

                  {/* Days */}
                  <div className="flex flex-wrap gap-1">
                    {["S", "M", "T", "W", "T", "F", "S"].map(
                      (label, index) => (
                        <button
                          key={index}
                          onClick={() =>
                            handleDay(habit.id, index)
                          }
                          className={`w-8 h-8 text-white rounded ${habit.days[index]
                              ? "bg-green-600"
                              : "bg-red-800"
                            }`}
                        >
                          {label}
                        </button>
                      )
                    )}
                  </div>

                  {/* Edit & Delete SVG Icons */}
                  <div className="flex items-center gap-2 ml-2">
                    <button
                      onClick={() => handleEdit(habit.id, habit.hab)}
                      className="p-1 bg-gray-700 hover:bg-gray-600 text-white rounded-md transition flex items-center justify-center"
                      aria-label="Edit habit"
                    >
                      <img src={EditIcon} alt="edit" className="w-6 h-6" />
                    </button>

                    <button
                      onClick={() => handleDelete(habit.id)}
                      className="p-1 bg-gray-700 hover:bg-gray-600 text-white rounded-md transition flex items-center justify-center"
                      aria-label="Delete habit"
                    >
                      <img src={DeleteIcon} alt="delete" className="w-6 h-6" />
                    </button>
                  </div>

                </div>

                {/* Right: Progress Bar */}
                <div className="w-full md:w-40 bg-gray-700 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-green-500 h-full flex items-center justify-center text-xs transition-all duration-300 rounded-full"
                    style={{ width: `${percentage}%` }}
                  >
                    {percentage.toFixed(0)}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
