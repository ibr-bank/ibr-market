import React, { FC } from "react";

interface BarsProps {
  images?: string[];
}

const defaultImages = [
  "https://serviceapi.spicezgold.com/download/1741669012402_banner1.webp",
  "https://serviceapi.spicezgold.com/download/1741669037986_banner2.webp",
  "https://serviceapi.spicezgold.com/download/1741669057847_banner5.webp",
];

const Bars2: FC<BarsProps> = ({ images = defaultImages }) => {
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

export default Bars2;