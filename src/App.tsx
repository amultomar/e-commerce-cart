import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import Login from "./pages/auth/Login";
import Home from "./pages/home/Home";
import Cart from "./pages/cart/Cart";
import Address from "./pages/checkout/Address";
import Success from "./pages/order/Success";

import { useAuth } from "./context/AuthContext";

const App = () => {
  const { user } = useAuth();

  return (
    <>
      {/* Navbar only when logged in */}
      {user && <Navbar />}

      <Routes>
        {/* AUTH */}
        <Route
          path="/login"
          element={user ? <Navigate to="/" /> : <Login />}
        />

        {/* PROTECTED ROUTES */}
        <Route
          path="/"
          element={user ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/cart"
          element={user ? <Cart /> : <Navigate to="/login" />}
        />
        <Route
          path="/address"
          element={user ? <Address /> : <Navigate to="/login" />}
        />
        <Route
          path="/success"
          element={user ? <Success /> : <Navigate to="/login" />}
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
};

export default App;
