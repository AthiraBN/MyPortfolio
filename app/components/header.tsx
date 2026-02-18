"use client"
import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [open, setOpen] = useState(false)
    return (
        <header className="relative flex items-center justify-between w-full pt-5 pb-3 md:py-5 border-b-[1px] border-[#333] px-8 md:px-15">
            <Link href='/'><div className="flex items-center gap-5">
                <img src="self.jpg" className="w-13 h-13 rounded-full" />
                <h1 className="text-2xl font-bold text-main">Athira B N</h1>
            </div></Link>
            <div className="">
                <button
                    className="md:hidden float-end text-white"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </button>
                <ul
                    className={`
    flex flex-col md:flex-row gap-2 md:gap-4
    mt-4 md:mt-0
    overflow-hidden transition-all duration-300 absolute right-5 top-12 md:right-0 md:top-0 bg-gray md:relative
    ${open ? "bg-violet rounded-[3px] shadow max-h-40 opacity-100" : "max-h-0 opacity-0"}
    md:max-h-full md:opacity-100
  `}
                >
                    <Link href='/blog'><li className="text-base text-center md:text-start text-white cursor-pointer py-2 px-5 hover:bg-gray-500 rounded-[10px]">
                        Blog
                    </li></Link>
                    <Link href='/interact'><li className="text-base text-center md:text-start text-white cursor-pointer py-2 px-5 hover:bg-gray-500 rounded-[10px]">
                        Interact
                    </li></Link>
                </ul>
            </div>
        </header>)
}