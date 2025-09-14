"use client";

import React, { useState, FC } from "react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from "@/shared/ui/sheet";
import { AiOutlineAppstore } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { GoChevronRight } from "react-icons/go";

import {
  AiOutlineMobile,
  AiOutlineShoppingCart,
  AiOutlineLaptop,
  AiOutlineHeart,
  AiOutlineHome,
  AiOutlineExperiment,
  AiOutlineCar,
  AiOutlineBuild,
  AiOutlineBug,
  AiOutlineSkin,
  AiOutlineStar,
  AiOutlineGift,
  AiOutlineSmile,
  AiOutlineFieldTime,
  AiOutlineMedicineBox,
  AiOutlineTrophy,
  AiOutlineBook,
  AiOutlineFileText,
  AiOutlineBulb,
} from "react-icons/ai";

const CATEGORIES = [
  { name: "Электроника", icon: AiOutlineMobile },
  { name: "Продукты питания", icon: AiOutlineShoppingCart },
  { name: "Бытовая техника", icon: AiOutlineLaptop },
  { name: "Красота", icon: AiOutlineHeart },
  { name: "Товары для дома", icon: AiOutlineHome },
  { name: "Бытовая химия", icon: AiOutlineExperiment },
  { name: "Автотовары", icon: AiOutlineCar },
  { name: "Строительство и ремонт", icon: AiOutlineBuild },
  { name: "Зоотовары", icon: AiOutlineBug },
  { name: "Одежда", icon: AiOutlineSkin },
  { name: "Обувь", icon: AiOutlineStar },
  { name: "Аксессуары", icon: AiOutlineGift },
  { name: "Детские товары", icon: AiOutlineSmile },
  { name: "Дача, сад и огород", icon: AiOutlineFieldTime },
  { name: "Здоровье", icon: AiOutlineMedicineBox },
  { name: "Спорт и отдых", icon: AiOutlineTrophy },
  { name: "Книги", icon: AiOutlineBook },
  { name: "Канцтовары", icon: AiOutlineFileText },
  { name: "Хобби и творчество", icon: AiOutlineBulb },
] as const;

export const SheetDemo: FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          className="flex items-center gap-2 bg-primary font-medium rounded-xl text-white p-4 w-30 cursor-pointer transition-colors hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-focus"
        >
          {open ? (
            <IoClose size={25} aria-hidden />
          ) : (
            <AiOutlineAppstore size={25} aria-hidden />
          )}
          <span>Каталог</span>
        </button>
      </SheetTrigger>

      <SheetContent
        side="left"
        aria-label="Каталог товаров"
        className="flex flex-col h-full"
      >
        <SheetHeader>
          <SheetTitle>Категории</SheetTitle>
        </SheetHeader>

        <nav
          aria-label="Категории товаров"
          className="flex-1 overflow-y-auto m-5 mt-8 pr-2 custom-scrollbar"
        >
          <ul className="space-y-2 text-base font-normal text-gray-800">
            {CATEGORIES.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="group flex items-center font-[500] text-md justify-between gap-3 p-3 rounded-md hover:bg-gray-100 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} aria-hidden className="text-gray-500" />
                  <span>{name}</span>
                </div>
                <span
                  className="text-gray-400 font-bold select-none opacity-0 invisible group-hover:opacity-100 group-hover:visible duration-300"
                  aria-hidden="true"
                >
                  <GoChevronRight size={22} />
                </span>
              </li>
            ))}
          </ul>
        </nav>

        <SheetFooter>
          <SheetClose asChild>
            <button
              type="button"
              className="w-full rounded-md bg-primary px-4 py-2 text-white font-semibold hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-focus"
            >
              Закрыть
            </button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
