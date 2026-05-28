

"use client"


import Link from "next/link";
import { useContext, useState } from "react";







function Header() {
  const [menuOpen, setMenuOpen] = useState(false)





  return (
    <nav className={`z-1000  px-6 md:px-12 lg:px-24 xl:px-40 ${menuOpen && "bg-white"} py-4 flex items-center justify-between relative`}>

      <img src="/El-Marina-Logo.png" className="max-w-17" />

      <div className="hidden md:flex items-center rounded-full px-5 py-1 gap-3 ">
        <Link href="/" className="px-4 py-1.5 rounded-full text-sm transition-colors font-bold  ">
          الرئيسي
        </Link>
        <Link href="#ourProjects" className="px-4 py-1.5 rounded-full text-sm transition-colors font-bold   ">
          أعمالنا
        </Link>
        <Link href="#ourProjects" className="px-4 py-1.5 rounded-full text-sm transition-colors font-bold   ">
          منتجاتنا
        </Link>
        <Link href="#about" className="px-4 py-1.5 rounded-full text-sm transition-colors font-bold   ">
          معلومات عنا
        </Link>
        <Link href="#ourClients" className="px-4 py-1.5 rounded-full text-sm transition-colors font-bold  ">
          عملائنا
        </Link>




      </div>



      <div className="btnsMob flex items-center gap-4 md:hidden">

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1">
          <span className={`block w-6 h-0.5 bg-black transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-opacity ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white  border-t border-zinc-200 flex flex-col p-5 gap-1 md:hidden z-50">
          <Link href="/" className="px-4 py-1.5 rounded-full text-sm transition-colors font-bold  ">
            الرئيسي
          </Link>
          <Link href="#ourProjects" className="px-4 py-1.5 rounded-full text-sm transition-colors font-bold   ">
            أعمالنا
          </Link>
          <Link href="#ourProjects" className="px-4 py-1.5 rounded-full text-sm transition-colors font-bold   ">
            منتجاتنا
          </Link>
          <Link href="#about" className="px-4 py-1.5 rounded-full text-sm transition-colors font-bold   ">
            معلومات عنا
          </Link>
          <Link href="#ourClients" className="px-4 py-1.5 rounded-full text-sm transition-colors font-bold  ">
            عملائنا
          </Link>


          <hr className="text-zinc-200" />

        </div>



      )}
    </nav>
  );






}

export default Header;