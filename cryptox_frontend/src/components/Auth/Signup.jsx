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
            const response = await signupUser( {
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
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-6 bg-white rounded shadow">
                <div className="mb-6 text-center">
                    <Logo width="100px" />
                    <h2 className="mt-4 text-2xl font-bold">Signup for CryptoX</h2>
                </div>

                {error && (
                    <p className="mb-4 text-sm text-red-500 text-center">{error}</p>
                )}

                <form onSubmit={handleSubmit(Create)} className="space-y-4">
                    <Input
                        label="Username"
                        type="text"
                        placeholder="Enter your username"
                        {...register("username", { required: "Username is required" })}
                    />
                    {errors.username && (
                        <p className="text-red-500 text-sm">{errors.username.message}</p>
                    )}

                    <Input
                        label="Full Name"
                        type="text"
                        placeholder="Enter your full name"
                        {...register("fullname", { required: "Full name is required" })}
                    />
                    {errors.fullname && (
                        <p className="text-red-500 text-sm">{errors.fullname.message}</p>
                    )}

                    <Input
                        label="Email"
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
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm">{errors.email.message}</p>
                    )}

                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        {...register("password", {
                            required: "Password is required",
                            validate: {
                                minLength: (v) =>
                                    v.length >= 6 || "Password must be at least 6 characters"
                            }
                        })}
                    />
                    {errors.password && (
                        <p className="text-red-500 text-sm">{errors.password.message}</p>
                    )}

                    <Input
                        label="Mobile Number"
                        type="text"
                        placeholder="Enter your mobile number"
                        {...register("mob", {
                            required: "Mobile number is required",
                            pattern: {
                                value: /^[0-9]{10}$/,
                                message: "Mobile number must be 10 digits"
                            }
                        })}
                    />
                    {errors.mob && (
                        <p className="text-red-500 text-sm">{errors.mob.message}</p>
                    )}

                    <Input
                        label="Age"
                        type="number"
                        placeholder="Enter your age"
                        {...register("age", {
                            required: "Age is required",
                            min: { value: 13, message: "Minimum age is 13" }
                        })}
                    />
                    {errors.age && (
                        <p className="text-red-500 text-sm">{errors.age.message}</p>
                    )}

                    <Button type="submit" className="w-full">
                        Sign Up
                    </Button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="text-blue-500 hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Signup
