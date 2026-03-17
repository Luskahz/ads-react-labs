'use client'
import { useState } from "react"


export default function ColorCard() {
    let [color, setColor] = useState("#fff")
    let [darkMode, setDarkMode] = useState(false)


    return (
        <div className="w-100 relative h-70 flex flex-col justify-center items-center border ">
            <div className="absolute top-0 right-0 border bg-amber-50">
                <label className="cursor-pointer">
                    <input
                        type="checkbox"
                        className="hidden peer"
                        onClick={()=>{setDarkMode(!darkMode)}}
                    />

                    <div className="px-4 py-2 bg-gray-300 peer-checked:bg-gray-950 peer-checked:text-gray-50">
                        Toggle
                    </div>  
                </label>
            </div>
            
            <div className={`flex w-20 h-20 pt-11 bg-[${color}] ${darkMode ? "brightness-50" : "brightness-100"}`}>
                COR SELECIONADA

            </div>
            <div className="flex flex-row">
                <button className={`bg-[#f00] w-15 h-15 border ${darkMode ? "brightness-50" : "brightness-100"}`} onClick={() => { setColor("#f00") }}>f00 - red</button>
                <button className={`bg-[#fe0] w-15 h-15 border ${darkMode ? "brightness-50" : "brightness-100"}`}  onClick={() => { setColor("#fe0") }}>fe0 - yellow</button>
                <button className={`bg-[#00f] w-15 h-15 border ${darkMode ? "brightness-50" : "brightness-100"}`} onClick={() => { setColor("#00f") }}>00f - blue</button>
                <button className={`bg-[#e0f] w-15 h-15 border ${darkMode ? "brightness-50" : "brightness-100"}`}  onClick={() => { setColor("#e0f") }}>eof - pink</button>
            </div>

        </div>
    )
}