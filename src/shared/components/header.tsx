"use client";

import React, { useState, useEffect } from "react";
import { SheetDemo } from "./sheet-demo";
import { FaRegHeart } from "react-icons/fa";
import { BsBoxArrowRight } from "react-icons/bs";
import { FiShoppingCart, FiSearch, FiX } from "react-icons/fi";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const clearInput = () => {
    setSearchValue("");
  };

  return (
    <header
      className={`bg-white p-2 z-[1000] fixed w-full transition-shadow duration-300 ${
        isScrolled ? " border-b border-gray-200" : "shadow-none"
      }`}
    >
      <div className="max-container mx-auto">
        <div className="flex items-center gap-5">
          <img
            className="w-46"
            src="https://serviceapi.spicezgold.com/download/1750047766437_logo.jpg"
            alt="Логотип"
          />
          <SheetDemo />

          <form className="flex flex-1" onSubmit={(e) => e.preventDefault()}>
            <label
              className="flex-grow relative flex items-center border-2 border-primary rounded-2xl"
              htmlFor="search-input"
            >
              <input
                id="search-input"
                type="text"
                placeholder="Искать товары"
                className="w-full outline-none p-3 placeholder:font-[500] font-[500]"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              {/* Кнопка очистки */}
              {searchValue && (
                <button
                  type="button"
                  onClick={clearInput}
                  aria-label="Очистить поиск"
                  className="absolute right-22 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                >
                  <FiX size={20} />
                </button>
              )}
              <button
                type="submit"
                className="ml-2 cursor-pointer flex items-center justify-center w-20 bg-primary p-4 rounded-[12.5px]"
              >
                <FiSearch size={21} color="white" />
              </button>
            </label>
          </form>

          <button
            aria-label="Избранное"
            className="ml-4 flex flex-col  cursor-pointer hover:text-primary transition-all items-center text-xl text-gray-900"
          >
            <FaRegHeart size={22} />

            <span className="text-sm font-[500]">Избранное</span>
          </button>
          <button
            aria-label="Корзина"
            className="ml-2 flex flex-col cursor-pointer hover:text-primary transition-all items-center text-xl text-gray-900"
          >
            <FiShoppingCart size={22} />
            <span className="text-sm font-[500]">Корзина</span>
          </button>

          <button
            aria-label="Войти"
            className="flex items-center gap-3 hover:text-primary ml-2 font-[500] cursor-pointer border p-4 w-30 rounded-2xl border-[#b8b8b852] transition-all hover:border-primary text-gray-900"
          >
            <BsBoxArrowRight size={22} /> Войти
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;