import { useState } from "react";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useSearch } from "../../context/SearchContext";

const categories = ["All", "Smartphones", "Clothes", "Beauty", "Men"];

const Home = () => {
  const { addToCart, cart } = useCart();
  const { query } = useSearch();
  const [cat, setCat] = useState("All");

  const filtered = products.filter(
    p =>
      (cat === "All" || p.category === cat) &&
      p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-gray-100 min-h-screen">

<div className="bg-white shadow-sm">
  <div className="max-w-7xl mx-auto px-4 py-4 flex justify-center">
    <div className="flex flex-wrap gap-3 justify-center">
      {categories.map(c => (
        <button
          key={c}
          onClick={() => setCat(c)}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
            cat === c
              ? "bg-blue-600 text-white shadow"
              : "bg-gray-100 hover:bg-blue-50"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  </div>
</div>


      {/* PRODUCTS */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {filtered.length === 0 ? (
          <div className="text-center text-gray-500 text-lg">
            No products found 
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
            {filtered.map(p => {
              const finalPrice = Math.floor(
                p.price - (p.price * p.discount) / 100
              );
              const inCart = cart.some(i => i.id === p.id);

              return (
                <div
                  key={p.id}
                  className="bg-white rounded-xl shadow hover:shadow-xl transition flex flex-col group"
                >
                  {/* IMAGE */}
                  <div className="relative bg-gray-50 rounded-t-xl p-4 flex justify-center items-center h-48">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-full object-contain group-hover:scale-105 transition"
                    />
                    <span className="absolute top-3 left-3 bg-green-600 text-white text-xs px-2 py-1 rounded">
                      {p.discount}% OFF
                    </span>
                  </div>

                  {/* DETAILS */}
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">
                      {p.name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      {p.category}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-blue-600 font-bold text-lg">
                        ₹{finalPrice}
                      </span>
                      <span className="line-through text-gray-400 text-xs">
                        ₹{p.price}
                      </span>
                    </div>

                    <p className="text-xs text-green-600 mt-1">
                    In Stock
                    </p>

                    <button
                      onClick={() => addToCart(p)}
                      className={`mt-auto w-full py-2 rounded-lg text-sm font-semibold transition ${
                        inCart
                          ? "bg-green-600 text-white"
                          : "bg-blue-600 hover:bg-blue-700 text-white"
                      }`}
                    >
                      {inCart ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
