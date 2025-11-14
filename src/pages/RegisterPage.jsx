import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../validation/registerSchema";
import API from "../api/api";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(values) {
    try {
      setServerError("");

      // Remove confirm_password before sending
      const payload = { ...values };
      delete payload.confirm_password;

      await API.post("/auth/register", payload);

      navigate("/login");
    } catch (err) {
      setServerError("Registration failed. Try another username or email.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="card w-full max-w-lg">
        <h2 className="text-3xl font-bold text-secondary mb-6 text-center">
          Create an Account
        </h2>

        {serverError && (
          <p className="bg-red-50 text-red-700 border border-red-300 rounded-lg p-2 text-center mb-4">
            {serverError}
          </p>
        )}

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {/* First Name */}
          <div>
            <label className="text-sm font-medium text-gray-700">First name</label>
            <input {...register("first_name")} className="input mt-1" />
            {errors.first_name && (
              <p className="text-red-600 text-sm">{errors.first_name.message}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="text-sm font-medium text-gray-700">Last name</label>
            <input {...register("last_name")} className="input mt-1" />
            {errors.last_name && (
              <p className="text-red-600 text-sm">{errors.last_name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input {...register("email")} className="input mt-1" type="email" />
            {errors.email && (
              <p className="text-red-600 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* Username */}
          <div>
            <label className="text-sm font-medium text-gray-700">Username</label>
            <input {...register("username")} className="input mt-1" />
            {errors.username && (
              <p className="text-red-600 text-sm">{errors.username.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input {...register("password")} type="password" className="input mt-1" />
            {errors.password && (
              <p className="text-red-600 text-sm">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <input
              {...register("confirm_password")}
              type="password"
              className="input mt-1"
            />
            {errors.confirm_password && (
              <p className="text-red-600 text-sm">{errors.confirm_password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`btn btn-primary w-full text-lg mt-2 ${
              isSubmitting ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
