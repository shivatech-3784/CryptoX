import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import { login as authLogin } from '../../store/authSlice'
import { Button, Input, Logo } from '../index'
import { loginUser } from '../../services/userService'

function Login() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { register, handleSubmit } = useForm()
    const [error, setError] = useState('')

    const login = async (data) => {
        setError('')
        try {
            const response = await loginUser({
                username: data.username,
                email: data.email,
                password: data.password,
            })

            dispatch(authLogin({ userData: response.data.data }))
            navigate('/') // Redirect to home or dashboard
        } catch (err) {
            setError(err?.response?.data?.message || 'Login failed')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
            <div className="w-full max-w-lg bg-gray-900/60 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-10">
                
                {/* Logo + Title */}
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <Logo width="90px" />
                    </div>
                    <h1 className="text-3xl font-bold text-white tracking-wide">
                        Secure Login
                    </h1>
                    <p className="text-gray-400 mt-1">
                        Access your <span className="text-indigo-400 font-semibold">CryptoX</span> portfolio
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <p className="mb-4 text-sm text-red-400 text-center bg-red-900/20 py-2 rounded">
                        {error}
                    </p>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit(login)} className="space-y-6">
                    <div>
                        <label className="text-gray-300 text-sm mb-1 block">Username</label>
                        <input
                            type="text"
                            placeholder="Enter your username"
                            {...register('username', { required: true })}
                            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="text-gray-300 text-sm mb-1 block">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            {...register("email", {
                                required: "Email is required",
                                validate: {
                                    matchPattern: (value) =>
                                        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Email address must be a valid address",
                                },
                            })}
                            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="text-gray-300 text-sm mb-1 block">Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            {...register('password', { required: true })}
                            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition shadow-lg hover:shadow-indigo-500/40"
                    >
                        Login
                    </button>
                </form>

                {/* Signup Link */}
                <p className="mt-6 text-center text-sm text-gray-400">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-indigo-400 hover:underline">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Login
