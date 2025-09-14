import React from "react";

const popularItems = [
  {
    title: "Мода для тебя",
    imgSrc: "https://ke-images.servicecdn.ru/static/promo_image/917900d1-41b8-4f17-be8e-19a6188d5dcb",
  },
  {
    title: "Для красоты",
    imgSrc: "https://ke-images.servicecdn.ru/static/promo_image/6f68b887-82f3-4d66-b274-a417d6621d6e",
  },
  {
    title: "Шок-цена",
    imgSrc: "https://ke-images.servicecdn.ru/static/promo_image/2c39cf01-1aea-4767-bdb6-ccef2c4b8f5b",
  },
  {
    title: "Только завезли",
    imgSrc: "https://ke-images.servicecdn.ru/static/promo_image/67993b80-20b0-4aef-b943-7a070292497f",
  },
  {
    title: "Мода для тебя",
    imgSrc: "https://ke-images.servicecdn.ru/static/promo_image/3eb00f8a-15ff-4085-9a34-b1e7580c6633",
  },
  {
    title: "Мода для тебя",
    imgSrc: "https://ke-images.servicecdn.ru/static/promo_image/7b012f24-89d1-49e8-b429-412e92477d09",
  },
  {
    title: "Мода для тебя",
    imgSrc: "https://ke-images.servicecdn.ru/static/promo_image/b1e7e510-6430-4069-a2b8-430d769ea386",
  },
  {
    title: "Мода для тебя",
    imgSrc: "https://ke-images.servicecdn.ru/static/promo_image/917900d1-41b8-4f17-be8e-19a6188d5dcb",
  },
  {
    title: "Мода для тебя",
    imgSrc: "https://ke-images.servicecdn.ru/static/promo_image/917900d1-41b8-4f17-be8e-19a6188d5dcb",
  },
];

const Popular: React.FC = () => {
  return (
    <div className="mt-6 max-container flex flex-wrap justify-center gap-5 m-auto">
      {popularItems.map(({ title, imgSrc }, index) => (
        <div
          key={index}
          className="bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer w-fit p-3 rounded-2xl flex flex-col items-center"
        >
          <span className="font-medium text-gray-900">{title}</span>
          <img className="w-28 mt-3" src={imgSrc} alt={title} />
        </div>
      ))}
    </div>
  );
};

export default Popular;