import { create } from "zustand"; // импорт функции создания стора из zustand
import { devtools, persist } from "zustand/middleware"; // импорт middleware для devtools и persist

// Описание интерфейса состояния стора
interface TestState {
  count: number; // текущее значение счётчика
  name: string; // имя пользователя или произвольная строка
  isLoading: boolean; // индикатор загрузки
  increment: () => void; // функция увеличения счётчика
  decrement: () => void; // функция уменьшения счётчика
  setName: (name: string) => void; // функция для установки имени
  reset: () => void; // функция сброса состояния к начальному
}

// Создание стора с использованием best practices:
// - devtools для интеграции с Redux DevTools
// - persist для сохранения части состояния в localStorage
// - строгая типизация через интерфейс TestState
// - чистые функции для управления состоянием
export const useTestStore = create<TestState>()(
  devtools(
    // оборачиваем стор в devtools для отладки
    persist(
      // оборачиваем стор в persist для сохранения состояния
      (set, _get) => ({
        count: 0, // начальное значение счётчика
        name: "", // начальное значение имени
        isLoading: false, // начальное значение индикатора загрузки
        // Функция увеличения счётчика на 1
        increment: () =>
          set(
            (state) => ({ count: state.count + 1 }), // увеличиваем count на 1
            false, // не заменяем всё состояние, а только часть
            "test/increment", // имя экшена для devtools
          ),
        // Функция уменьшения счётчика на 1
        decrement: () =>
          set(
            (state) => ({ count: state.count - 1 }), // уменьшаем count на 1
            false,
            "test/decrement",
          ),
        // Функция для установки нового имени
        setName: (name: string) =>
          set(
            () => ({ name }), // обновляем только поле name
            false,
            "test/setName",
          ),
        // Функция сброса состояния к начальному
        reset: () =>
          set(
            () => ({
              count: 0,
              name: "",
              isLoading: false,
            }),
            false,
            "test/reset",
          ),
      }),
      {
        name: "test-store", // ключ, под которым состояние будет храниться в localStorage
        partialize: (state) => ({
          count: state.count,
          name: state.name,
        }), // сохраняем в localStorage только count и name, остальные поля не сохраняются
      },
    ),
    {
      name: "TestStore", // имя стора для отображения в Redux DevTools
      enabled: process.env.NODE_ENV === "development", // включаем devtools только в режиме разработки
    },
  ),
);

// Пример использования стора в компоненте:
// const { count, increment } = useTestStore();
