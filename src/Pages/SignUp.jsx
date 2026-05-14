import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function SignUp() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.name || !form.email || !form.mobile || !form.password) {
      alert("All fields are required ❌");
      return false;
    }

    if (form.password.length < 6) {
      alert("Password must be at least 6 characters ❌");
      return false;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match ❌");
      return false;
    }

    if (form.mobile.length !== 10) {
      alert("Mobile number must be 10 digits ❌");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:4500/api/auth/register",
        {
          name: form.name,
          email: form.email,
          mobile: form.mobile,
          password: form.password,
        }
      );

      if (response.data.status) {
        alert(response.data.message + " ✅");

        // reset form
        setForm({
          name: "",
          email: "",
          mobile: "",
          password: "",
          confirmPassword: "",
        });
      }

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-100 px-4">

      <div className="bg-white p-8 rounded-2xl shadow-xl my-10 w-full max-w-md">

        <h2 className="text-3xl font-bold text-center mb-2">
          Sign Up
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Create your account to start shopping
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="number"
            name="mobile"
            placeholder="Phone Number"
            value={form.mobile}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <div className="flex items-center gap-2 text-sm">
            <input type="checkbox" required />
            <span>
              I agree to the{" "}
              <span className="text-blue-600 cursor-pointer">
                Terms & Conditions
              </span>
            </span>
          </div>

          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-lg font-medium hover:opacity-90 transition"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-3 text-sm text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <button className="w-full border py-2 rounded-lg hover:bg-gray-100 mb-3">
          Continue with Google
        </button>

        <button className="w-full border py-2 rounded-lg hover:bg-gray-100">
          Continue with Facebook
        </button>

        <p className="text-center text-sm mt-5 text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}