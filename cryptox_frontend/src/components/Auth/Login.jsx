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
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-6 bg-white rounded shadow">
                <div className="mb-6 text-center">
                    <Logo width="100px" />
                    <h2 className="mt-4 text-2xl font-bold">Login to CryptoX</h2>
                </div>

                {error && (
                    <p className="mb-4 text-sm text-red-500 text-center">{error}</p>
                )}

                <form onSubmit={handleSubmit(login)} className="space-y-4">
                    <Input
                        label="Username"
                        type="text"
                        placeholder="Enter your username"
                        {...register('username', { required: true })}
                    />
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
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        {...register('password', { required: true })}
                    />
                    <Button type="submit" className="w-full">
                        Login
                    </Button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-blue-500 hover:underline">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Login
