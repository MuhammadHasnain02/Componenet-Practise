import { useState } from "react"

function Screen({value}) {

    let [isDark , setIsDark] = useState(false)
    
    return (

        <input id="displVal" disabled value={value || "0"}
            className={`text-right text-3xl h-20 px-4 rounded-lg focus:outline-none transition-all duration-800 ease-in-out
            ${isDark ? "bg-[#2c2c2c] text-white placeholder-gray-200" : "bg-gray-50 text-black placeholder-gray-500"}`}
        ></input>

    )
}

export default Screen
