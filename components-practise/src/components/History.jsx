import { useState } from "react"

function History({histry}) {

    let [isDark , setIsDark] = useState(false)
    let [history , setHistory] = useState([])
    let [showHistrTab , setHistrTab] = useState(false)
    
    return (
        <div>

            <div>
                <div className="flex justify-between items-center mb-3 border-b border-gray-300 pb-2">
                    
                    <h2 className="font-semibold text-lg">History</h2>
                    <i className="fa-solid fa-xmark hover:cursor-pointer"
                    onClick={() => setHistrTab(false)}></i>

                </div>

                <div className='history-box flex-1 overflow-y-auto max-h-[47vh] pr-2 my-3'>
                    {history.length === 0 ? (
                    <p className={`text-sm text-center ${isDark ? "text-white" : "text-black"}`}>
                        No history yet</p>
                    ) : (
                    <div className="flex flex-col text-lg  font-semibold tracking-wider space-y-1.5 overflow-y-auto">
                        {history.map((h, i) => ( <span key={i} className={` ${isDark ? "text-gray-300" : "text-gray-600"}`}>{h}</span> ))}
                    </div>
                    )}
                </div>
            </div>

            {history.length > 0 && (

            <div className="border-t pt-3">
                <button className="bg-red-600 text-white text-sm font-bold py-1.5 px-5 rounded-md hover:cursor-pointer hover:bg-red-700"
                onClick={clearHistory}>
                Clear History
                </button>
            </div>

            )}

        </div>
    )
}

export default History
