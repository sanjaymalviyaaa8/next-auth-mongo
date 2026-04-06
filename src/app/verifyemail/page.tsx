"use client";
import axios from 'axios';
// import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const VerifyEmail = () => {
    // const router = useRouter();
    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);

    const handleVerify = async () => {
        try {
            const res = await axios.post("/api/users/verifyemail", { token });
            setVerified(true);
            setError(false)
        } catch (error: any) {
            setError(true)
            toast.error("Invalid Token");
        }
    }
    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        // const { query } = router;
        // const urlToken = query.token;

        setToken(urlToken || '');
    }, []);

    // useEffect(() => {
    //     if (token.length > 0) {
    //         handleVerify()
    //     }
    // }, [token]);
    return (
        <div className='h-screen flex justify-center items-center'>
            <div className='shadow-2xl border  border-slate-200 p-4 rounded-2xl flex flex-col gap-2'>
                <h1 className='text-center font-bold text-2xl'>Verify Email</h1>
                <p>Token:{token}</p>
                <button
                    className='bg-blue-500 rounded-2xl p-2 text-white font-bold'
                    onClick={handleVerify}
                >Verify</button>
            </div>
        </div>
    )
}

export default VerifyEmail