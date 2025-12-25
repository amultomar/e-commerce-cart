import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

type User = {
  name: string;
  username: string;
  email: string;
  password: string;
};

const Login = () => {
  const { login, user } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("users") || "[]");
    setUsers(saved);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateSignup = () => {
    if (!form.name || !form.username || !form.email || !form.password)
      return "All fields are required";
    if (!form.email.includes("@")) return "Invalid email address";
    if (form.password.length < 6)
      return "Password must be at least 6 characters";
    if (users.find(u => u.email === form.email))
      return "Email already registered";
    return "";
  };

  const handleSignup = () => {
    const msg = validateSignup();
    if (msg) return setError(msg);

    const newUser: User = { ...form };
    const updated = [...users, newUser];
    localStorage.setItem("users", JSON.stringify(updated));
    setUsers(updated);

    setMode("login");
    setForm({ name: "", username: "", email: "", password: "" });
  };

  const handleLogin = () => {
    const existing = users.find(
      u => u.email === form.email && u.password === form.password
    );
    if (!existing) return setError("Invalid email or password");

    login(existing.name);
  };

  if (user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="bg-white p-8 rounded-xl shadow-xl text-center">
          <h2 className="text-2xl font-bold mb-2">Welcome back 👋</h2>
          <p className="text-gray-600 mb-4">{user.name}</p>
          <button
            onClick={() => window.location.href = "/"}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700 px-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl">
        {/* HEADER */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="text-gray-500 text-sm">
            {mode === "login"
              ? "Sign in to continue"
              : "Start your journey with FlipShop"}
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        {/* FORM */}
        <div className="space-y-3">
          {mode === "signup" && (
            <>
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                className="input"
              />
              <input
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleChange}
                className="input"
              />
            </>
          )}

          <input
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            className="input"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="input"
          />
        </div>

        <button
          onClick={mode === "login" ? handleLogin : handleSignup}
          className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          {mode === "login" ? "Sign In" : "Create Account"}
        </button>

        {/* TOGGLE */}
        <p className="text-center text-sm text-gray-500 mt-4">
          {mode === "login" ? "New here?" : "Already have an account?"}{" "}
          <span
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setError("");
            }}
          >
            {mode === "login" ? "Create account" : "Sign in"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
