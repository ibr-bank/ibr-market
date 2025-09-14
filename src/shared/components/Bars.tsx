import React, { FC } from "react";

interface BarsProps {
  images?: string[];
}

const defaultImages = [
  "https://serviceapi.spicezgold.com/download/1741663408792_1737020756772_New_Project_1.png",
  "https://serviceapi.spicezgold.com/download/1757183705017_1737020250515_New_Project_47.jpg",
  "https://serviceapi.spicezgold.com/download/1741664665391_1741497254110_New_Project_50.jpg",
  "https://serviceapi.spicezgold.com/download/1753859360822_1737020916820_New_Project_52.jpg",
];

const Bars: FC<BarsProps> = ({ images = defaultImages }) => {
  return (
    <div className="max-container m-auto mt-10">
      <div className="flex items-center justify-center w-[450px] m-auto gap-3">
        {images.map((src, index) => (
          <img
            key={index}
            className="rounded-2xl"
            src={src}
            alt={`Banner ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Bars;
