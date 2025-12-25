import { Link } from "react-router-dom";

const Success = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-green-50">
      <div className="text-green-600 text-6xl mb-4">✔</div>
      <h2 className="text-2xl font-bold mb-2">Order Placed Successfully</h2>
      <p className="mb-4">Thank you for shopping!</p>

      <Link
        to="/"
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default Success;
