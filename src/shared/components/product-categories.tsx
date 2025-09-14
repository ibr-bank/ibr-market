import React from "react";
import { Button } from "../ui/button";
import { IoCartOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";

interface Product {
  id: number;
  discount: string;
  imageSrc: string;
  imageAlt: string;
  priceCurrent: string;
  priceOld: string;
  category: string;
  title: string;
}

const products: Product[] = [
  {
    id: 1,
    discount: "-70%",
    imageSrc:
      "https://basket-20.wbbasket.ru/vol3291/part329156/329156290/images/big/1.webp",
    imageAlt: "Product 1",
    priceCurrent: "708 ₽",
    priceOld: "3000 ₽",
    category: "CLAFOUTIS",
    title: "Футболка однотонная",
  },
  {
    id: 2,
    discount: "-70%",
    imageSrc:
      "https://basket-05.wbbasket.ru/vol734/part73458/73458197/images/big/1.webp",
    imageAlt: "Product 2",
    priceCurrent: "708 ₽",
    priceOld: "3000 ₽",
    category: "CLAFOUTIS",
    title: "Футболка однотонная",
  },
  {
    id: 3,
    discount: "-70%",
    imageSrc:
      "https://basket-16.wbbasket.ru/vol2458/part245889/245889994/images/big/ab_1.webp",
    imageAlt: "Product 3",
    priceCurrent: "708 ₽",
    priceOld: "3000 ₽",
    category: "CLAFOUTIS",
    title: "Футболка однотонная",
  },
  {
    id: 4,
    discount: "-70%",
    imageSrc:
      "https://basket-13.wbbasket.ru/vol1984/part198444/198444043/images/big/1.webp",
    imageAlt: "Product 4",
    priceCurrent: "708 ₽",
    priceOld: "3000 ₽",
    category: "CLAFOUTIS",
    title: "Футболка однотонная",
  },
  {
    id: 5,
    discount: "-70%",
    imageSrc:
      "https://basket-01.wbbasket.ru/vol98/part9800/9800294/images/big/1.webp",
    imageAlt: "Product 5",
    priceCurrent: "708 ₽",
    priceOld: "3000 ₽",
    category: "CLAFOUTIS",
    title: "Футболка однотонная",
  },
  {
    id: 6,
    discount: "-70%",
    imageSrc:
      "https://basket-01.wbbasket.ru/vol98/part9800/9800294/images/big/1.webp",
    imageAlt: "Product 5",
    priceCurrent: "708 ₽",
    priceOld: "3000 ₽",
    category: "CLAFOUTIS",
    title: "Футболка однотонная",
  },
];

const ProductCategories: React.FC = () => {
  return (
    <div>
      <div className="mt-10 flex justify-center mb-10 items-center gap-6 max-container m-auto">
        {products.map(
          ({
            id,
            discount,
            imageSrc,
            imageAlt,
            priceCurrent,
            priceOld,
            category,
            title,
          }) => (
            <div key={id}>
              <div className="relative">
                <div className="absolute bottom-0 m-3 text-xs w-9 h-5 rounded-2xl flex justify-center items-center bg-red-500 text-white font-[500]">
                  {discount}
                </div>
                <div className="absolute right-0 top-0 m-3 text-xs w-6 flex justify-center items-center text-gray-900 font-[500]">
                  <img src="./heart.png" alt="" />
                </div>
                <img
                  className="w-[215px] rounded-3xl"
                  src={imageSrc}
                  alt={imageAlt}
                />
              </div>
              <div className="mt-3 flex items-center gap-3">
                <h3 className="text-xl font-bold text-red-500">
                  {priceCurrent}
                </h3>
                <p className="text-gray-500 line-through">{priceOld}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">{category}</p>
                <p className="font-[500] text-gray-900 truncate">{title}</p>

                <Button className="mt-3 p-5 w-full rounded-full">
                  Добавить в карзину <IoCartOutline size={28} />
                </Button>
              </div>
            </div>
          )
        )}
      </div>
      <div className="mt-10 flex justify-center mb-10 items-center gap-6 max-container m-auto">
        {products.map(
          ({
            id,
            discount,
            imageSrc,
            imageAlt,
            priceCurrent,
            priceOld,
            category,
            title,
          }) => (
            <div key={id}>
              <div className="relative">
                <div className="absolute bottom-0 m-3 text-xs w-9 h-5 rounded-2xl flex justify-center items-center bg-red-500 text-white font-[500]">
                  {discount}
                </div>
                <div className="absolute right-0 top-0 m-3 text-xs w-6 flex justify-center items-center text-gray-900 font-[500]">
                  <img src="./heart.png" alt="" />
                </div>
                <img
                  className="w-[215px] rounded-3xl"
                  src={imageSrc}
                  alt={imageAlt}
                />
              </div>
              <div className="mt-3 flex items-center gap-3">
                <h3 className="text-xl font-bold text-red-500">
                  {priceCurrent}
                </h3>
                <p className="text-gray-500 line-through">{priceOld}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">{category}</p>
                <p className="font-[500] text-gray-900 truncate">{title}</p>

                <Button className="mt-3 p-5 w-full rounded-full">
                  Добавить в карзину <IoCartOutline size={28} />
                </Button>
              </div>
            </div>
          )
        )}
      </div>
      <div className="mt-10 flex justify-center mb-10 items-center gap-6 max-container m-auto">
        {products.map(
          ({
            id,
            discount,
            imageSrc,
            imageAlt,
            priceCurrent,
            priceOld,
            category,
            title,
          }) => (
            <div key={id}>
              <div className="relative">
                <div className="absolute bottom-0 m-3 text-xs w-9 h-5 rounded-2xl flex justify-center items-center bg-red-500 text-white font-[500]">
                  {discount}
                </div>
                <div className="absolute right-0 top-0 m-3 text-xs w-6 flex justify-center items-center text-gray-900 font-[500]">
                  <img src="./heart.png" alt="" />
                </div>
                <img
                  className="w-[215px] rounded-3xl"
                  src={imageSrc}
                  alt={imageAlt}
                />
              </div>
              <div className="mt-3 flex items-center gap-3">
                <h3 className="text-xl font-bold text-red-500">
                  {priceCurrent}
                </h3>
                <p className="text-gray-500 line-through">{priceOld}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">{category}</p>
                <p className="font-[500] text-gray-900 truncate">{title}</p>

                <Button className="mt-3 p-5 w-full rounded-full">
                  Добавить в карзину <IoCartOutline size={28} />
                </Button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ProductCategories;
