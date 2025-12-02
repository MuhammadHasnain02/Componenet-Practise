import { useState } from "react"

function CalcBtn({handleClick}) {

    let [isDark , setIsDark] = useState(false)
    const buttons = [ "AC", "DE", "%", "÷","7" , "8", "9" , "×","4" , "5", "6" , "−","1" , "2", "3" , "+","±" , "0", "." , "="]
    
    return (

        <div className="grid grid-cols-4 gap-1 text-[18px] font-medium text-gray-600">{

            buttons.map((btn, i) => (

                <button key={i} onClick={() => handleClick(btn)}
                className={`rounded-lg py-3.5 transition-all duration-800 ease-in-out border border-gray-200 hover:cursor-pointer
                    
                ${btn === "=" 
                    ? "bg-[#3d6fc6] text-white border-none hover:bg-[#3B7BF2]" 
                    : isDark 
                    ? "bg-gray-900 border-gray-700 text-white hover:bg-gray-700" 
                    : "bg-white border-gray-200 text-gray-700 hover:bg-[#e9e9e9]"}
                `}>

                {
                    btn === "÷" ? <i className="fa-solid fa-divide"></i> :
                    btn === "×" ? <i className="fa-solid fa-xmark"></i> :
                    btn === "−" ? <i className="fa-solid fa-minus"></i> :
                    btn === "+" ? <i className="fa-solid fa-plus"></i> :
                    btn === "=" ? <i className="fa-solid fa-equals"></i> : btn
                }

                </button>

            ))
        }</div>

    )

}

export default CalcBtn