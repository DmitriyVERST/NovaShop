
import type { Product } from "../types/product";

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

// Категории, которые есть в нашем магазине
const clothingCategories = [
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "tops",
  "womens-dresses",
  "womens-shoes",
  "womens-watches",
  "womens-bags",
  "womens-jewellery",
];

const API_URL = "https://dummyjson.com/products";

export const getProducts = async (
  limit: number = 10,
  skip: number = 0,
  category?: string
): Promise<ProductsResponse> => {
  const response = await fetch(`${API_URL}?limit=194`);

  if (!response.ok) {
    throw new Error("Ошибка получения товаров");
  }

  const data: ProductsResponse = await response.json();

  let filteredProducts = data.products.filter((product) =>
    clothingCategories.includes(product.category)
  );

  if (category) {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === category
    );
  }

  const paginatedProducts = filteredProducts.slice(skip, skip + limit);

  return {
    products: paginatedProducts,
    total: filteredProducts.length,
    skip,
    limit,
  };
};

export const getCategories = async (): Promise<string[]> => {
  return clothingCategories;
};


export const getProductById = async (id: number): Promise<Product> => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Товар не найден");
  }

  return response.json();
};

