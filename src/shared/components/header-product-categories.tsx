import React from "react";

const categories: string[] = [
  "Мода",
  "Электроника",
  "Сумки",
  "Обувь",
  "Продукты",
  "Красота",
  "Оздоровление",
  "Изделья",
];

const HeaderProductCategories: React.FC = () => {
  return (
    <div className="max-container m-auto mt-20">
      <ul className="flex items-center gap-5 font-[500] text-gray-900">
        {categories.map((category) => (
          <li
            key={category}
            className="cursor-pointer hover:text-primary transition-all"
          >
            {category}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HeaderProductCategories;