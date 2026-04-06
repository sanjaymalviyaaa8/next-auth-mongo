"use client";
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const ProfilePage = () => {
    const router = useRouter();
    const [data, setData] = useState(null);

    const getUserDetails = async () => {
        const res = await axios.get("/api/users/me");
        const data = await res.data.data;
        console.log("data",data)
        setData(data._id);
    }

    const logout = async () => {
        try {
            const res = await axios.get("/api/users/logout");
            toast.success("Logout success")
            router.push("/login")
        } catch (error: any) {
            console.log(error.message)
        }
    }

    useEffect(() => {
        getUserDetails()
    }, []);

    return (
        <div>
            <h1>Profile Page</h1>
            <hr />
            <h2>{data === null ? "No data to show" : <Link href={`/profile/${data}`}>{data}</Link>}</h2>
            <hr />
            <button onClick={logout}>logout</button>
        </div>
    )
}

export default ProfilePage