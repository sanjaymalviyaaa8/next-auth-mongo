'use client'
import React, { use } from 'react'

const page = ({ params }: any) => {
    const { id }: any = use(params);
    return (
        <div>
            <h1>Profile Page</h1>
            <hr />
            <h2>{id}</h2>
            <hr />
            {/* <button onClick={logout}>logout</button> */}
        </div>
    )
}

export default page