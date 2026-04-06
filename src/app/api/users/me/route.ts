import { getDataFromToken } from "@/helpers/getDataFromToken";
import { connect } from "@/lib/dbConfig";
import User from '@/models/userModel'
import { NextRequest, NextResponse } from "next/server";

connect()

export async function GET(request: NextRequest) {
    const userId = await getDataFromToken(request)
    const user = await User.findOne({ _id: userId }).select("-password")

    if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 400 })
    }

    return NextResponse.json({
        message: "User Found",
        data: user
    })

}