
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getCategories, getProducts } from "../services/productService";
import type { Product } from "../types/product";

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

const ProductsPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [query, setQuery] = useState(searchParams.get("search") || "");
  const [sort, setSort] = useState("default");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const limit = 10;
  const totalPages = Math.ceil(total / limit);

  // Загружаем категории
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch {
        setError("Не удалось загрузить категории");
      }
    };

    loadCategories();
  }, []);

  // Загружаем товары
  useEffect(() => {
    let ignore = false;

    const loadProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const skip = (page - 1) * limit;

        const data = await getProducts(
          limit,
          skip,
          selectedCategory || undefined
        );

         if (!ignore) {
           const normalizedQuery = query.trim().toLowerCase();
           let nextProducts = normalizedQuery ? data.products.filter((product) => product.title.toLowerCase().includes(normalizedQuery) || product.description.toLowerCase().includes(normalizedQuery)) : data.products;
           if (sort === "price-asc") nextProducts = [...nextProducts].sort((a, b) => a.price - b.price);
           if (sort === "price-desc") nextProducts = [...nextProducts].sort((a, b) => b.price - a.price);
           setProducts(nextProducts);
           setTotal(data.total);
        }
      } catch {
        if (!ignore) {
          setError("Не удалось загрузить товары");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [page, selectedCategory, query, sort]);

  // Выбор категории
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setPage(1);
  };

  // Переход на страницу конкретного товара
  const handleProductClick = (id: number) => {
    navigate(`/products/${id}`);
  };

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 lg:px-8">
      {/* Заголовок каталога */}
      <div className="mb-10">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#7a9019]">
            02 / Signal catalogue
        </p>

        <h1 className="text-5xl font-black tracking-[-0.06em] text-[#101412]">
          Каталог без шума<span className="text-[#a8c91e]">.</span>
        </h1>

        <p className="mt-3 text-gray-500">
          Найди свой стиль среди нашей коллекции
        </p>
      </div>

       <div className="grid grid-cols-1 gap-10 md:grid-cols-[230px_1fr]">
        {/* Боковое меню */}
        <aside>
          <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.2em]">Фильтры / 01</h2>

          <div className="flex flex-col gap-4">
            <button
              onClick={() => handleCategoryChange("")}
              className={`text-left transition hover:text-[#F26A38] ${
                selectedCategory === ""
                  ? "font-bold text-[#F26A38]"
                  : "text-gray-500"
              }`}
            >
              Вся коллекция
            </button>

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`text-left transition hover:text-[#F26A38] ${
                  selectedCategory === category
                    ? "font-bold text-[#F26A38]"
                    : "text-gray-500"
                }`}
              >
                {categoryNames[category] || category}
              </button>
            ))}
          </div>
        </aside>

        {/* Каталог товаров */}
        <section>
          <div className="mb-7 flex flex-wrap gap-3"><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Поиск по названию..." className="min-w-[220px] flex-1 border-b border-[#cfd5cb] bg-transparent px-1 py-3 text-sm outline-none focus:border-[#a8c91e]"/><select value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }} className="border-b border-[#cfd5cb] bg-transparent px-1 py-3 text-sm outline-none"><option value="default">Сначала новые</option><option value="price-asc">Цена: по возрастанию</option><option value="price-desc">Цена: по убыванию</option></select></div>
          {loading ? (
            <p className="py-20 text-center text-gray-500">
              Загружаем коллекцию...
            </p>
          ) : error ? (
            <p className="py-20 text-center text-red-500">{error}</p>
          ) : products.length === 0 ? (
            <p className="py-20 text-center text-gray-500">
              В этой категории пока нет товаров
            </p>
          ) : (
            <>
              {/* Карточки товаров */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => handleProductClick(product.id)}
                    className="group relative overflow-hidden rounded-3xl bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Фотография и описание при наведении */}
                    <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#F3F1ED]">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-white/65 p-6 opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                        <p className="line-clamp-4 text-center text-sm font-medium leading-6 text-gray-800">
                          {product.description}
                        </p>

                        <span className="absolute bottom-5 text-xs font-bold uppercase tracking-wider text-[#F26A38]">
                          Подробнее о товаре
                        </span>
                      </div>
                    </div>

                    {/* Информация о товаре */}
                    <div className="p-5">
                      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-400">
                        {categoryNames[product.category] || "Коллекция"}
                      </p>

                      <h3 className="line-clamp-1 text-lg font-bold text-[#242424]">
                        {product.title}
                      </h3>

                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-xl font-black text-[#242424]">
                          ${product.price}
                        </span>

                        <span className="text-xs text-gray-400">
                          Остаток: {product.stock} шт.
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Пагинация */}
              <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                  className="rounded-xl border px-4 py-2 transition hover:bg-gray-100 disabled:opacity-30"
                >
                  Назад
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((pageNumber) => (
                  <button
                    key={pageNumber}
                    onClick={() => setPage(pageNumber)}
                    className={`h-10 w-10 rounded-xl transition ${
                      page === pageNumber
                        ? "bg-[#F26A38] text-white"
                        : "border bg-white hover:bg-gray-100"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ))}

                <button
                  onClick={() => setPage(page + 1)}
                  disabled={page === totalPages || totalPages === 0}
                  className="rounded-xl border px-4 py-2 transition hover:bg-gray-100 disabled:opacity-30"
                >
                  Вперёд
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProductsPage;
