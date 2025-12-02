import { useState } from "react"
import Navbar from "./components/Navbar"
import Screen from "./components/Screen"
import Buttons from "./components/Buttons"
import History from "./components/History"

function App() {

    let [value, setValue] = useState("")
    let [isDark , setIsDark] = useState(false)
    let [history , setHistory] = useState([])
    let [showHistrTab , setHistrTab] = useState(false)

    let handleClick = (value) => {

      if (value === "=") {

        if (input.length === 0) return
        if (!/[÷×−+%]/.test(input)) return;

        try {
          let expression = input
            .replace(/×/g , "*")
            .replace(/÷/g , "/")
            .replace(/−/g , "-")

          let res = eval(expression)
          
          if (isNaN(res) || isFinite(res)) {
            setInput("Error")
            setResult(true)
          }

          setInput(res.toString())
          setResult(true)

          // ➕ Save result in history array
          setHistory((prev) => [...prev , `${input} = ${res}`])

        } catch (error) {
          setInput("Error");
          setResult(true)
        }

        return
      }

      if (value === "AC") return setInput("")
      else if (value === "DE") return setInput((prev) => prev.slice(0 , -1))

      // Operators list
      let operators = ["÷", "×", "−", "+", "%"];

      // Handle Operators [one at a time]
      if (operators.includes(value)) {
        
        setInput((prev) => {

          if (prev === "") return ""
          let lastChar = prev.slice(-1)

          if (operators.includes(lastChar)) return prev.slice(0, -1) + value
          return prev + value
          
        })
        setResult(false);
        return;

      }

      // If result already shown and new number clicked → start new calc
      if (isResult && !["÷", "×", "−", "+", "%"].includes(value)) {
        
        setInput(value)
        setResult(false)
      }
      else {
        if (value !== "=") setInput((prev) => prev + value)
        setResult(false)
      }
     
    }

    // Toggle function
    let toggleTheme = () => {
      setIsDark(prev => !prev);
    };

    // Clear History in Local Storage
    const clearHistory = () => {
      setHistory([]);
      localStorage.removeItem("calcHistory");
    };

    return (
        <div className={`relative flex flex-row items-center transition-all duration-700`}>
            
            <section className={`flex flex-col text-[28px] border border-gray-300 rounded-sm px-2 pt-3.5 pb-2 w-82 space-y-4 transition-all duration-800 ease-in-out
            ${isDark ? "bg-[#1e1e1e] text-white border-gray-700" : "bg-white text-black border-gray-300"}`}>
                <Navbar value={value} />
                <Screen handleClick={handleClick} />
                <Buttons history={history} />
            </section>
            <section className={`flex flex-col justify-between absolute top-0 right-[-261px] h-full w-65 p-4 shadow-lg border-l transition-all duration-700 ease-in-out transform
            ${showHistrTab ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
            ${isDark ? "bg-[#1e1e1e] text-white border-gray-700" : "bg-white text-black border-gray-200"}`}>
                <History />
            </section>

        </div>

    )
}

export default App