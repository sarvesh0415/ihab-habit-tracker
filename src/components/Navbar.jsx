import React from 'react'
import svg from '../assets/run.svg'

const Navbar = () => {
    return (
        <div className='nav bg-gray-900 text-white p-3 flex m-auto justify-between items-center'>
            <div className="front flex items-center gap-3 ml-50">
                <div className="icon font-bold text-3xl">iHab</div>
                <div className="run"><img src={svg} alt="run icon" className="w-6 h-6" /></div>
            </div>
            <div className="improve font-bold text-4xl">IMPROVE YOURSELF</div>
            <div className="details font-bold text-lg mr-50">
                Details
            </div>
        </div>
    )
}

export default Navbar
