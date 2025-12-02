import { useState } from "react"

function Navbar() {

    let [isDark , setIsDark] = useState(false)
    
    return (

        <div className="flex flex-row justify-between items-center border-b border-gray-300 pb-2">

            <div className='flex flex-row items-center space-x-3'>
                <i className="fa-solid fa-bars text-[20px] hover:cursor-pointer"></i>
                <p className="text-[19px] font-semibold">Calculator</p>
            </div>

            <div className={`flex flex-row items-center text-[18px] space-x-2.5 ${isDark ? "text-gray-300" : "text-gray-600"}`}>

                <i onClick={() => { setIsDark(!isDark) , toggleTheme }} className= {`transition-all hover:cursor-pointer ${
                isDark ? "fa-regular fa-moon" : "fa-regular fa-sun"}`} ></i>
                <i onClick={() => setHistrTab(true)} className="fa-solid fa-clock-rotate-left hover:cursor-pointer"></i>

            </div>

        </div>

    )
}

export default Navbar
