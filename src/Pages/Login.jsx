import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";

export default function Login() {

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [show, setShow] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:4500/api/auth/login",
      form
    );

    console.log(response.data);

    // Success message
    alert("Login Successful ✅");

    // Agar token aa raha hai backend se
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
    }

    // Redirect (optional)
    // window.location.href = "/";

  } catch (error) {
    console.error(error);

    // Error handling
    if (error.response) {
      alert(error.response.data.message || "Login Failed ❌");
    } else {
      alert("Server Error ❌");
    }
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-100 px-4">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-2">
          Welcome Back 👋
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Login to continue shopping
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          {/* Password */}
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 pr-10 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-2.5 text-gray-500"
            >
              {show ? <EyeOff size={18}/> : <Eye size={18}/>}
            </button>
          </div>

          {/* Forgot Password */}
          <div className="text-right text-sm">
            <span className="text-blue-600 cursor-pointer">
              Forgot Password?
            </span>
          </div>

          {/* Button */}
          <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-lg font-medium hover:opacity-90 transition">
            Login
          </button>

        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-3 text-sm text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Social Login */}
        <button className="w-full border py-2 rounded-lg hover:bg-gray-100 mb-3">
          Continue with Google
        </button>

        <button className="w-full border py-2 rounded-lg hover:bg-gray-100">
          Continue with Facebook
        </button>

        {/* Signup Link */}
        <p className="text-center text-sm mt-5 text-gray-600">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-medium">
            Sign Up
          </Link>
        </p>

      </div>

    </div>
  );
}