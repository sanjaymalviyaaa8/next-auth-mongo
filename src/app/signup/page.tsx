"use client";
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signupSchema } from '@/schemas/userSchema';

const SignupPage = () => {
    const router = useRouter();
    const [user, setUser] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [disabled, setDisabled] = useState(true);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({
        username: '',
        email: '',
        password: ''
    });

    const handleChange = (event: any) => {
        const { name, value } = event.target
        setUser({
            ...user,
            [name]: value
        })
        setDisabled(user.username.length === 0 || user.email.length === 0 || user.password.length === 0)

    }


    const onSignup = async () => {
        try {
            setLoading(true);

            // ✅ Validate before API call
            await signupSchema.validate(user, { abortEarly: false });

            const res = await axios.post("/api/users/signup", user);

            console.log("Signup Success", res.data);
            router.push('/login');

        } catch (error: any) {
            if (error.inner) {
                const newErrors: any = {};
                error.inner.forEach((err: any) => {
                    newErrors[err.path] = err.message;
                });
                setErrors(newErrors);
            } else {
                toast.error(Object.entries(error.response.data.error)[0][1] || error.message || "Please check form data");
            }
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        <div>Loading...</div>
    }

    return (
        <div className='h-screen flex justify-center items-center'>
            <div className='shadow-2xl border  border-slate-200 p-4 rounded-2xl flex flex-col gap-2'>
                <h1 className='text-center font-bold text-2xl'>Signup</h1>
                <input
                    type="text"
                    name={'username'}
                    id={'username'}
                    onChange={handleChange}
                    value={user.username}
                    placeholder='username'
                    className='border rounded-2xl p-2'
                />
                {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}
                <input
                    type="text"
                    name={'email'}
                    id={'email'}
                    onChange={handleChange}
                    value={user.email}
                    placeholder='Email'
                    className='border rounded-2xl p-2'
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                <input
                    type="text"
                    name={'password'}
                    id={'password'}
                    onChange={handleChange}
                    value={user.password}
                    placeholder='Password'
                    className='border rounded-2xl p-2'
                />
                {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                <button
                    className={`${disabled ? "bg-slate-300" : "bg-blue-500"} rounded-2xl p-2 text-white font-bold`}
                    disabled={disabled}
                    onClick={onSignup}
                >SignUp</button>
                <Link href={'/login'} className='text-center text-sm'>Already have an account</Link>
            </div>
        </div>
    )
}

export default SignupPage