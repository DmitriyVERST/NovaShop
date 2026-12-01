
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";

const categoryNames: Record<string, string> = {
  "mens-shirts": "Мужские рубашки",
  "mens-shoes": "Мужская обувь",
  "mens-watches": "Мужские часы",
  tops: "Футболки и топы",
  "womens-dresses": "Женские платья",
  "womens-shoes": "Женская обувь",
  "womens-watches": "Женские часы",
  "womens-bags": "Женские сумки",
  "womens-jewellery": "Украшения",
};

const russianProductNames: Record<string, string> = {
  "mens-shirts": "Мужская рубашка",
  "mens-shoes": "Мужская обувь",
  "mens-watches": "Мужские часы",
  tops: "Женский топ",
  "womens-dresses": "Женское платье",
  "womens-shoes": "Женская обувь",
  "womens-watches": "Женские часы",
  "womens-bags": "Женская сумка",
  "womens-jewellery": "Украшение",
};

const russianProductDescriptions: Record<string, string> = {
  "mens-shirts":
    "Стильная мужская рубашка для повседневных образов. Качественный материал обеспечивает комфорт в течение всего дня, а универсальный дизайн легко сочетается с разными предметами гардероба.",
  "mens-shoes":
    "Удобная мужская обувь для повседневной носки. Прочная конструкция, комфортная посадка и современный дизайн делают эту модель отличным выбором на каждый день.",
  "mens-watches":
    "Элегантные мужские часы с лаконичным дизайном. Надёжный аксессуар дополнит деловой и повседневный образ.",
  tops:
    "Универсальный женский топ для создания стильных образов. Мягкий материал и удобная посадка обеспечивают комфорт в течение всего дня.",
  "womens-dresses":
    "Женственное платье для повседневных и особых случаев. Продуманный крой подчёркивает силуэт, а приятный материал обеспечивает комфорт.",
  "womens-shoes":
    "Стильная женская обувь с удобной посадкой. Модель легко дополнит повседневный образ и подойдёт для комфортной ходьбы.",
  "womens-watches":
    "Изящные женские часы, которые станут стильным дополнением любого образа. Сдержанный дизайн подходит для повседневной носки.",
  "womens-bags":
    "Практичная женская сумка для повседневных дел. Вместительная модель сочетает функциональность, удобство и современный стиль.",
  "womens-jewellery":
    "Утонченное украшение для завершения образа. Элегантный дизайн подходит как для особых случаев, так и для повседневной носки.",
};

const localizeProduct = (product: Product): Product => ({
  ...product,
  title: russianProductNames[product.category] || "Товар NovaShop",
  description:
    russianProductDescriptions[product.category] ||
    "Качественный товар для стильного и комфортного образа.",
});

const ProductPage = () => {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  // Загружаем товар по ID
  useEffect(() => {
    let ignore = false;

    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");

        if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) {
          throw new Error("Некорректный ID товара");
        }

        const data = await getProductById(Number(id));

        if (!ignore) {
          setProduct(localizeProduct(data));
          setQuantity(1);
        }
      } catch {
        if (!ignore) {
          setError("Не удалось найти товар");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadProduct();

    return () => {
      ignore = true;
    };
  }, [id]);

  // Загрузка
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg text-gray-500">Загружаем товар...</p>
      </div>
    );
  }

  // Ошибка
  if (error || !product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h2 className="text-3xl font-black text-[#242424]">
          Товар не найден
        </h2>

        <p className="mt-3 text-gray-500">
          Возможно, товар был удалён или ссылка неправильная.
        </p>

        <Link
          to="/products"
          className="mt-6 rounded-xl bg-[#F26A38] px-6 py-3 font-bold text-white"
        >
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const category = categoryNames[product.category] || "Коллекция";

  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Навигация */}
        <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-gray-400">
          <Link to="/" className="transition hover:text-[#F26A38]">
            Главная
          </Link>

          <span>/</span>

          <Link to="/products" className="transition hover:text-[#F26A38]">
            Каталог
          </Link>

          <span>/</span>

          <span className="text-gray-800">{product.title}</span>
        </div>

        {/* Основная информация */}
        <div className="grid gap-10 lg:grid-cols-2">

          {/* Левая часть — фотография */}
          <div className="overflow-hidden rounded-[32px] bg-[#F0EEE9]">
            <div className="flex min-h-[400px] items-center justify-center p-8 md:min-h-[600px]">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="max-h-[550px] w-full object-contain transition duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Правая часть — информация */}
          <div className="flex flex-col justify-center py-4 lg:pl-8">

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F26A38]">
              {category}
            </p>

            <h1 className="mt-5 text-4xl font-black leading-tight text-[#242424] md:text-5xl">
              {product.title}
            </h1>

            <div className="mt-7 flex items-center gap-4">
              <span className="text-4xl font-black text-[#242424]">
                ${product.price}
              </span>

              <span className="rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">
                В наличии
              </span>
            </div>

            <div className="my-8 h-px bg-gray-200" />

            <h2 className="text-lg font-bold text-[#242424]">
              Описание товара
            </h2>

            <p className="mt-4 text-base leading-8 text-gray-500">
              {product.description}
            </p>

            {/* Остаток */}
            <div className="mt-8 flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-green-500" />

              <p className="text-sm text-gray-500">
                Осталось на складе:{" "}
                <span className="font-bold text-[#242424]">
                  {product.stock} шт.
                </span>
              </p>
            </div>

            {/* Количество */}
            <div className="mt-8">
              <p className="mb-3 text-sm font-bold text-[#242424]">
                Количество
              </p>

              <div className="flex h-12 w-fit items-center overflow-hidden rounded-xl border border-gray-200 bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="h-full w-12 text-xl transition hover:bg-gray-100 disabled:opacity-30"
                >
                  −
                </button>

                <span className="w-12 text-center font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  disabled={quantity >= product.stock}
                  className="h-full w-12 text-xl transition hover:bg-gray-100 disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>

            {/* Кнопка корзины */}
            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={() => { addToCart(product, quantity); setAdded(true); window.setTimeout(() => setAdded(false), 2500); }}
              className="mt-8 w-full rounded-2xl bg-[#F26A38] px-8 py-5 text-base font-bold text-white transition hover:bg-[#df5728] disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {product.stock <= 0 ? "Нет в наличии" : added ? "Добавлено ✓" : "Добавить в корзину"}
            </button>

            {added && <Link to="/cart" className="mt-3 block text-center text-sm font-bold text-[#a8c91e]">Перейти в корзину →</Link>}

            <p className="mt-4 text-center text-xs text-gray-400">
              Безопасные покупки · Качество · Стиль
            </p>
          </div>
        </div>

        {/* Преимущества магазина */}
        <div className="mt-20 grid gap-6 border-t border-gray-200 py-12 sm:grid-cols-3">
          <div>
            <h3 className="font-bold text-[#242424]">
              Бесплатная доставка
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Условия доставки будут доступны при оформлении заказа.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#242424]">
              Качество и стиль
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Подбираем интересные товары для твоего гардероба.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#242424]">
              Поддержка покупателей
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Поможем с выбором и ответим на вопросы.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
