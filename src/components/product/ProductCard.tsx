import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }: any) => {
  const { addToCart } = useCart();

  const discountedPrice =
    product.price - (product.price * product.discount) / 100;

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-xl transition p-4 relative flex flex-col">
      {/* DISCOUNT BADGE */}
      <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
        {product.discount}% OFF
      </span>

      <img
        src={product.image}
        className="h-40 object-contain mb-3"
      />

   <h3 className="text-sm font-medium line-clamp-2 mb-1">
  {product.title}
</h3>


      <p className="text-xs text-gray-500 mt-1">
        Stock: {product.stock}
      </p>

      <div className="mt-2">
        <span className="text-gray-400 line-through text-sm">
          ₹{product.price}
        </span>
        <span className="text-green-600 font-bold ml-2">
          ₹{Math.floor(discountedPrice)}
        </span>
      </div>

      <button
        disabled={product.stock === 0}
        onClick={() => addToCart(product)}
        className={`mt-auto py-2 rounded text-white ${
          product.stock
            ? "bg-blue-600 hover:bg-blue-700"
            : "bg-gray-400 cursor-not-allowed"
        }`}
      >
        {product.stock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
};

export default ProductCard;
