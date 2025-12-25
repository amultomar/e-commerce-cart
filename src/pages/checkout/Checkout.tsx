import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const Checkout = () => {
  const { clearCart } = useCart();
  const navigate = useNavigate();

  const placeOrder = () => {
    clearCart();
    navigate("/success");
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Delivery Address</h2>

      <div className="grid grid-cols-2 gap-4">
        <input className="border p-2" placeholder="Full Name" />
        <input className="border p-2" placeholder="Mobile Number" />
        <input className="border p-2 col-span-2" placeholder="Address" />
        <input className="border p-2" placeholder="City" />
        <input className="border p-2" placeholder="Pincode" />
      </div>

      <h3 className="mt-6 font-bold">Payment Method</h3>

      <div className="mt-2 space-y-2">
        <label><input type="radio" name="pay" /> UPI</label><br />
        <label><input type="radio" name="pay" /> Card</label><br />
        <label><input type="radio" name="pay" /> Cash on Delivery</label>
      </div>

      <button
        onClick={placeOrder}
        className="bg-blue-600 text-white w-full py-3 mt-6 rounded"
      >
        Confirm Order
      </button>
    </div>
  );
};

export default Checkout;
