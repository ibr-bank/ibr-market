"use client";

import React, { useState, useEffect } from "react";
import { BsArrowRightShort } from "react-icons/bs";
import { BsArrowLeftShort } from "react-icons/bs";
const slides = [
  {
    id: 1,
    image:
      "https://static-basket-01.wbbasket.ru/vol1/crm-bnrs/bnnrsdmn/image/1472x600/af01d8db-3b9f-4c26-8c67-c3c747a3075d.webp",
    title: "Футболка однотонная",
    priceCurrent: "708 ₽",
    priceOld: "3000 ₽",
    discount: "-70%",
  },
  {
    id: 2,
    image:
      "https://static-basket-01.wbbasket.ru/vol1/crm-bnrs/bnnrsdmn/image/1472x600/9cf193e6-3d3e-48d2-8389-08d9a090c207.webp",
    title: "Кроссовки спортивные",
    priceCurrent: "1500 ₽",
    priceOld: "3000 ₽",
    discount: "-50%",
  },
  {
    id: 3,
    image:
      "https://static-basket-01.wbbasket.ru/vol1/crm-bnrs/bnnrsdmn/image/1472x600/4a3a9a7c-74d8-45b5-8e20-b07ea2f22972.webp",
    title: "Джинсы классические",
    priceCurrent: "1200 ₽",
    priceOld: "2400 ₽",
    discount: "-50%",
  },
  {
    id: 4,
    image:
      "https://static-basket-01.wbbasket.ru/vol1/crm-bnrs/bnnrsdmn/image/1472x600/1befc18b-8986-4390-8229-a7a162535521.webp",
    title: "Куртка зимняя",
    priceCurrent: "3500 ₽",
    priceOld: "7000 ₽",
    discount: "-50%",
  },
  {
    id: 5,
    image:
      "https://static-basket-01.wbbasket.ru/vol1/crm-bnrs/bnnrsdmn/image/1472x600/2b384a43-6227-46d4-9d99-59f5cd5f3793.webp",
    title: "Рубашка мужская",
    priceCurrent: "900 ₽",
    priceOld: "1800 ₽",
    discount: "-50%",
  },
];

const visibleCount = 3;
const slideWidth = 500; // увеличили ширину слайда до 400px

const ProductSlider: React.FC = () => {
  const [startIndex, setStartIndex] = useState(0);

  const prevSlide = () => {
    setStartIndex((prev) =>
      prev === 0 ? slides.length - visibleCount : prev - 1
    );
  };

  const nextSlide = () => {
    setStartIndex((prev) =>
      prev + visibleCount >= slides.length ? 0 : prev + 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) =>
        prev + visibleCount >= slides.length ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const extendedSlides = [...slides, ...slides.slice(0, visibleCount)];

  return (
    <div className="max-container overflow-hidden m-auto flex justify-center relative w-full select-none ">
      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2  outline-none -translate-y-1/2 ml-3 rounded-full cursor-pointer bg-[#f2f2f269] p-2 transition-all hover:bg-white z-10"
        aria-label="Previous"
      >
        <BsArrowLeftShort size={22} />
      </button>

      <div
        className="m-5"
        style={{ width: `${visibleCount * slideWidth + 2 * 32}px` }} // учитываем gap по бокам
      >
        <div
          className="flex gap-8 transition-transform duration-500 ease-in-out"
          style={{
            width: `${
              extendedSlides.length * slideWidth +
              (extendedSlides.length - 1) * 32
            }px`,
            transform: `translateX(-${startIndex * (slideWidth + 32)}px)`,
          }}
        >
          {extendedSlides.map(
            ({ id, image, title, priceCurrent, priceOld, discount }, index) => {
              const centerIndex = startIndex + 1;
              const normalizedIndex = index % slides.length;
              const isCenter = normalizedIndex === centerIndex % slides.length;

              return (
                <div
                  key={`${id}-${index}`}
                  className={`relative rounded-3xl overflow-hidden flex-shrink-0 transition-transform duration-500 ${
                    isCenter ? "scale-105 z-20" : "scale-100"
                  }`}
                  style={{ width: `${slideWidth}px` }}
                >
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-[250px] object-cover rounded-3xl"
                  />
                </div>
              );
            }
          )}
        </div>
      </div>

      <button
        onClick={nextSlide}
        className="absolute outline-none right-0 top-1/2 mr-3 cursor-pointer -translate-y-1/2 bg-[#f2f2f269] rounded-full p-2 hover:bg-white transition-all z-10"
        aria-label="Next"
      >
        <BsArrowRightShort size={22} />
      </button>
    </div>
  );
};

export default ProductSlider;
