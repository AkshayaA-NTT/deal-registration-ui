import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../validation/loginSchema";
import API from "../api/api";
import { Link } from "react-router-dom";

export default function LoginPage({ onLogin }) {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values) {
    try {
      setServerError("");
      const res = await API.post("/auth/login", values);
      localStorage.setItem("token", res.data.access_token);
      onLogin();
    } catch (err) {
      setServerError("Invalid username or password.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="card w-full max-w-md">
        <h2 className="text-3xl font-bold text-secondary mb-6 text-center">
          Welcome Back
        </h2>

        {serverError && (
          <p className="bg-red-50 text-red-700 border border-red-300 rounded-lg p-2 text-center mb-4">
            {serverError}
          </p>
        )}

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {/* Username */}
          <div>
            <label className="text-sm font-medium text-gray-700">Username</label>
            <input
              {...register("username")}
              className="input mt-1"
              placeholder="Enter username"
            />
            {errors.username && (
              <p className="text-red-600 text-sm mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              {...register("password")}
              type="password"
              className="input mt-1"
              placeholder="Enter password"
            />
            {errors.password && (
              <p className="text-red-600 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`btn btn-primary w-full text-lg mt-2 ${
              isSubmitting ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* SIGNUP SECTION */}
        <p className="text-sm text-gray-600 mt-6 text-center">
          Don't have an account?
          <Link to="/register" className="text-primary font-medium hover:underline ml-1">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
