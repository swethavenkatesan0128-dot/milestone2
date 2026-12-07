const BASE = "https://fakestoreapi.com";
async function request(path) {
  const response = await fetch(`${BASE}${path}`);
  if (!response.ok) throw new Error("Could not load store data. Please try again.");
  return response.json();
}
export const getProducts = () => request("/products");
export const getProduct = (id) => request(`/products/${id}`);
export const getCategories = () => request("/products/categories");