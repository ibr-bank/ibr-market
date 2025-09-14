"use client";

import React, { useState, useEffect, useRef } from "react";

const Slider: React.FC = () => {
  const images = [
    "https://static-basket-01.wbbasket.ru/vol1/crm-bnrs/bnnrsdmn/image/1472x600/9cf193e6-3d3e-48d2-8389-08d9a090c207.webp",
    "https://static-basket-01.wbbasket.ru/vol1/crm-bnrs/bnnrsdmn/image/1472x600/2b384a43-6227-46d4-9d99-59f5cd5f3793.webp",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, images.length]);

  return (
    <div className="max-container m-auto flex gap-10">
      <div className="relative w-full max-w-[1472px]">
        {/* Контейнер с соотношением сторон */}
        <div
          className="relative w-full rounded-3xl overflow-hidden"
          style={{ paddingTop: "40.76%" }} // 600/1472*100%
        >
          {images.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`Slide ${idx + 1}`}
              className={`
                absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out
                ${idx === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"}
              `}
              draggable={false}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <img
          className="w-[665px] object-cover rounded-3xl"
          src="https://static-basket-01.wbbasket.ru/vol1/crm-bnrs/bnnrsdmn/image/1472x600/8317b1b0-8360-4235-879d-bca5b9c0f9e0.webp"
          alt=""
        />
        <img
          className="w-[665px] object-cover rounded-3xl"
          src="https://static-basket-01.wbbasket.ru/vol1/crm-bnrs/bnnrsdmn/image/1472x600/8317b1b0-8360-4235-879d-bca5b9c0f9e0.webp"
          alt=""
        />
      </div>
    </div>
  );
};

export default Slider;