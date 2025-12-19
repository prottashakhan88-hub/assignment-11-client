// import React, { use, useState } from "react";
import { AuthContext } from "../../../../contexts/AuthContext/AuthContext";
import { FaGoogle } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../../../../hooks/useAuth";
import SocialLogin from "./SocialLogin/SocialLogin";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { siginUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  console.log("in the login page", location);

  const handleLogIn = (data) => {
    console.log("form data", data);
    siginUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        navigate(location?.state || "/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="card bg-base-100  w-full mx-auto max-w-sm shrink-0 shadow-2xl border border-gray-200">
      <div className="card-body">
        <h1 className="text-3xl font-bold text-center">Login</h1>
        <form onSubmit={handleSubmit(handleLogIn)}>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              {...register("email", { required: true })}
              className="input rounded-full focus:border-0 focus:outline-gray-200"
              placeholder="Email"
            />
            {errors.email?.type === "required" && (
              <p className="text-red-500">Email is required</p>
            )}
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              {...register("password", { required: true, minLength: 6 })}
              className="input rounded-full focus:border-0 focus:outline-gray-200"
              placeholder="Password"
            />
            {errors.password?.type === " minLength" && (
              <p className="text-red-500">
                Password must be 6 characters or longer
              </p>
            )}

            <div>
              <a className="link link-hover text-red-500">Forgot password?</a>
            </div>
            {/* {error && <p className="text-red-500 text-sm">{error}</p>} */}
            <button className="btn text-white mt-4 rounded-full bg-linear-to-r from-pink-500 to-red-600">
              Login
            </button>
          </fieldset>
          <p className="text-center">
            New to our website? Please{" "}
            <Link
              state={location.state}
              className="text-blue-500 hover:underline"
              to="register"
            >
              Register
            </Link>
          </p>
        </form>
        <SocialLogin></SocialLogin>
      </div>
    </div>
  );
};

export default Login;
