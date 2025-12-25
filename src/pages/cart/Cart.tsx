import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, increase, decrease, remove } = useCart();
  const nav = useNavigate();

  const subtotal = cart.reduce((sum, i) => {
    const discounted = i.price - (i.price * i.discount) / 100;
    return sum + discounted * i.qty;
  }, 0);

  const totalDiscount = cart.reduce((sum, i) => {
    return sum + ((i.price * i.discount) / 100) * i.qty;
  }, 0);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold mb-2">🛒 Your Cart is Empty</h2>
        <p className="text-gray-500 mb-4">
          Looks like you haven’t added anything yet
        </p>
        <button
          onClick={() => nav("/")}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        

        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">
            My Cart ({cart.length} Items)
          </h2>

          {cart.map(i => {
            const finalPrice = Math.floor(
              (i.price - (i.price * i.discount) / 100) * i.qty
            );

            return (
              <div
                key={i.id}
                className="flex flex-col sm:flex-row gap-4 border-b py-4"
              >

                <img
                  src={i.image}
                  alt={i.name}
                  className="w-24 h-24 object-contain border rounded"
                />

                {/* DETAILS */}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{i.name}</h3>
                  <p className="text-sm text-gray-500">{i.category}</p>

                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-green-600 font-bold">
                      ₹{Math.floor(i.price - (i.price * i.discount) / 100)}
                    </span>
                    <span className="line-through text-gray-400 text-sm">
                      ₹{i.price}
                    </span>
                    <span className="text-sm text-green-600">
                      {i.discount}% off
                    </span>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center border rounded">
                      <button
                        onClick={() => decrease(i.id)}
                        className="px-3 py-1 hover:bg-gray-100"
                      >
                        −
                      </button>
                      <span className="px-4 font-medium">{i.qty}</span>
                      <button
                        onClick={() => increase(i.id)}
                        className="px-3 py-1 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => remove(i.id)}
                      className="text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {/* PRICE */}
                <div className="font-bold text-lg text-right">
                  ₹{finalPrice}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT - PRICE SUMMARY */}
        <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-20">
          <h3 className="text-lg font-bold mb-4">Price Details</h3>

          <div className="flex justify-between mb-2 text-gray-600">
            <span>Subtotal</span>
            <span>₹{Math.floor(subtotal + totalDiscount)}</span>
          </div>

          <div className="flex justify-between mb-2 text-green-600">
            <span>Discount</span>
            <span>- ₹{Math.floor(totalDiscount)}</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Delivery Charges</span>
            <span className="text-green-600">FREE</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between font-bold text-xl">
            <span>Total Amount</span>
            <span>₹{Math.floor(subtotal)}</span>
          </div>

          <button
            onClick={() => nav("/address")}
            className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold transition"
          >
            Place Order
          </button>

          <p className="text-sm text-gray-400 mt-3 text-center">
            ✔ Safe & Secure Payments
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
