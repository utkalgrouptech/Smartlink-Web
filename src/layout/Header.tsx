import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { navArr } from "@/utils/Home";
import { logo } from "@/assets/Home";
import Link from "next/link";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function Header() {
  const router = useRouter();
  const currentPath = router.pathname;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const listenScrollEvent = () => {
    setIsScrolled(window.scrollY > 10);
  };

  useEffect(() => {
    window.addEventListener("scroll", listenScrollEvent);
    return () => {
      window.removeEventListener("scroll", listenScrollEvent);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-[rgb(20,3,66)] shadow-lg" : "bg-transparent"
      }`}
      style={{
        height: isScrolled ? "4rem" : "5rem",
        color: isScrolled ? "white" : "#111827",
      }}
    >
      <div className="main-container mx-auto flex justify-between items-center px-6 ">
      <Link href={"/"}>
        <picture className=" w-full">
          <img src={logo.src} alt="Logo" className=" w-40 h-12 items-center" />
        </picture>
        </Link>

       
        <nav className="hidden md:flex items-center gap-7">
          {navArr.map((item) => (
          <div key={item.id} className="relative group">
              <span
                className={`cursor-pointer text-lg !h-full w-fit transition-colors duration-300 ${
                  currentPath === item.path
                    ? "text-[#ee3234]"
                    : "text-white hover:text-[#ee3234]"
                }`}
                onClick={() => router.push(`${item.path}`)}
              >
                <p>
                {item.title}
                </p>
              </span>
              {item.subMenu && (
                <div className="absolute top-full left-0 z-50  mt-1 w-40 opacity-0  group-hover:opacity-100 transition-opacity duration-300 bg-white shadow-md rounded-md">
                  {item.subMenu.map((subItem) => (
                    <h2
                      key={subItem.id}
                      className={`capitalize text-md p-3 hover:bg-gray-200 ${
                        currentPath === subItem.path
                          ? "text-blue-900"
                          : "text-gray-700"
                      }`}
                      onClick={() => router.push(subItem.path)}
                    >
                      {subItem.title}
                    </h2>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="flex items-center">
            <button
              className="px-8 py-2 rounded-full bg-white hover:bg-blue-800 transition-all duration-300 ease-in-out navH1 hover:text-white text-blue-900"
              onClick={() => router.push("/signin")}
            >
              SIGN IN
            </button>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            className="text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <ExpandMoreIcon />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-black text-white">
          <div className="flex flex-col items-center gap-4 p-4">
            {navArr.map((item) => (
              <div key={item.id} className="relative group">
                <span
                  className={`cursor-pointer text-lg transition-colors duration-300 ${
                    currentPath === item.path
                      ? "text-[#ee3234]"
                      : "text-white hover:text-[#ee3234]"
                  }`}
                  onClick={() => {
                    setIsMenuOpen(false);
                    router.push(`${item.path}`);
                  }}
                >
                  {item.title}
                </span>
                {item.subMenu && (
                  <div className="mt-1 w-48 bg-white shadow-md rounded-md">
                    {item.subMenu.map((subItem) => (
                      <h2
                        key={subItem.id}
                        className={`capitalize text-md p-3 hover:bg-gray-200 ${
                          currentPath === subItem.path
                            ? "text-blue-900"
                            : "text-gray-700"
                        }`}
                        onClick={() => {
                          setIsMenuOpen(false);
                          router.push(subItem.path);
                        }}
                      >
                        {subItem.title}
                      </h2>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
