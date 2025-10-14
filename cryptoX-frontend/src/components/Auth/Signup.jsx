import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Input, Logo } from '../index'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { login as authLogin } from '../../store/authSlice'
import { signupUser } from '../../services/userService';

function Signup() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors } } = useForm()

  const Create = async (data) => {
    setError('')
    try {
      const response = await signupUser({
        username: data.username,
        fullname: data.fullname,
        email: data.email,
        password: data.password,
        mob: data.mob,
        age: data.age,
      })

      dispatch(authLogin({ userData: response.data.data }))
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Signup failed')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl bg-gray-900/80 border border-gray-700">

        {/* Logo + Title */}
        <div className="text-center mb-8">
          <Logo width="80px" />
          <h1 className="text-3xl font-extrabold text-white mt-4">
            Create Account
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Join <span className="text-indigo-400">CryptoX</span> today
          </p>
        </div>

        {/* Error */}
        {error && (
          <p className="mb-4 text-sm text-red-400 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit(Create)} className="space-y-5">

          {/* Username */}
          <div>
            <label className="block text-gray-300 mb-1">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register("username", { required: "Username is required" })}
            />
            {errors.username && (
              <p className="text-red-400 text-sm mt-1">{errors.username.message}</p>
            )}
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-gray-300 mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register("fullname", { required: "Full name is required" })}
            />
            {errors.fullname && (
              <p className="text-red-400 text-sm mt-1">{errors.fullname.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-300 mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register("email", {
                required: "Email is required",
                validate: {
                  matchPattern: (value) =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    "Email address must be a valid address",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-300 mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register("password", {
                required: "Password is required",
                validate: {
                  minLength: (v) =>
                    v.length >= 6 || "Password must be at least 6 characters",
                },
              })}
            />
            {errors.password && (
              <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-gray-300 mb-1">Mobile Number</label>
            <input
              type="text"
              placeholder="Enter your mobile number"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register("mob", {
                required: "Mobile number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Mobile number must be 10 digits",
                },
              })}
            />
            {errors.mob && (
              <p className="text-red-400 text-sm mt-1">{errors.mob.message}</p>
            )}
          </div>

          {/* Age */}
          <div>
            <label className="block text-gray-300 mb-1">Age</label>
            <input
              type="number"
              placeholder="Enter your age"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register("age", {
                required: "Age is required",
                min: { value: 13, message: "Minimum age is 13" },
              })}
            />
            {errors.age && (
              <p className="text-red-400 text-sm mt-1">{errors.age.message}</p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md transition duration-200"
          >
            Sign Up
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-400 hover:underline font-medium"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup
