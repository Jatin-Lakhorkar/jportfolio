import { useState } from "react";
const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed w-full max-md z-6 backdrop-blur-lg bg-slate-600/20 justify-between items-center">
      <div className="flex flex-wrap items-center justify-between mx-auto md:px-4 sm:px-6 lg:px-8 sm:py-2 md:py-2 lg:py-3">
        <a href="#home" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img src="/assets/LJ.svg" className="sm:h-5 md:h-6" alt="LJ"></img>
        </a>
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <button
            className="focus:ring-2 ring-blue-500 relative w-12 h-6 sm:w-14 sm:h-8 flex items-center bg-slate-600/50 rounded-full p-1 cursor-pointer transition-colors duration-300"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            <span
              className={` w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-md transform transition-all duration-500 ${darkMode
                ? "translate-x-5 sm:translate-x-6 bg-gradient-to-l from-sky-600 to-blue-800"
                : "translate-x-0 bg-gradient-to-r from-yellow-400 to-orange-500"
                }`}
            />
          </button>
          <button data-collapse-toggle="navbar-sticky" type="button" className="inline-flex items-center p-1.5 sm:p-2 w-9 h-9 sm:w-10 sm:h-10 justify-center text-lg sm:text-xl text-sky-500 rounded-lg md:hidden focus:outline-none focus:ring-2 focus:ring-sky-400" aria-controls="navbar-sticky" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
            <span className="sr-only">Open main menu</span>
            <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
            </svg>
          </button>
        </div>
        <div className={`${isOpen ? "block" : "hidden"} items-center justify-between w-full md:flex md:w-auto md:order-1`} id="navbar-sticky">
          <ul className="flex flex-col p-3 sm:p-4 md:p-0 mt-2 sm:mt-4 font-medium border border-slate-400/30 md:border-0 rounded-lg md:space-x-6 lg:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 bg-slate-700/20 md:bg-transparent">
            <li>
              <a href="#home" className="block text-base sm:text-lg md:text-xl font-bold text-blue-800 hover:text-blue-600 py-2 md:py-0" aria-current="page">Home</a>
            </li>
            {["About", "Projects", "Resume"].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="block text-base sm:text-lg md:text-xl font-bold text-blue-800 hover:text-blue-600 py-2 md:py-0">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav >
  );
};
export default Navbar;
