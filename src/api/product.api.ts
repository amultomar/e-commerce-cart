import axios from "../utils/axios";

export const fetchProducts = async (page: number) => {
  const res = await axios.get("/products");

  return res.data.map((p: any) => ({
    ...p,
    price: Math.floor(p.price * 85 + 500), 
    stock: Math.floor(Math.random() * 20) + 1,
    discount: Math.floor(Math.random() * 40) + 10, 
    category: p.category,
  }));
};
