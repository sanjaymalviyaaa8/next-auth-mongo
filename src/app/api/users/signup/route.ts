import { connect } from "@/lib/dbConfig";
import User from '@/models/userModel'
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";
import { signupSchema } from "@/schemas/userSchema";

connect()

export async function POST(request: NextRequest) {
    try {

        const reqBody = await request.json();

        await signupSchema.validate(reqBody, { abortEarly: false });

        const { username, email, password } = reqBody

        console.log(reqBody)

        const user = await User.findOne({ email });

        if (user) {
            return NextResponse.json({ error: "USer already exisit" }, { status: 400 })
        }

        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        })

        await newUser.save()

        //send verification email
        await sendEmail({ email, emailType: "VERIFY", userId: newUser._id })

        return NextResponse.json({
            message: 'User successfully registered',
            success: true
        }, { status: 201 })

    } catch (error: any) {
        // Handle Yup validation errors
        if (error.name === "ValidationError") {
            const errors: Record<string, string> = {};
            error.inner.forEach((err: any) => {
                errors[err.path] = err.message;
            });
            return NextResponse.json({ error: errors }, { status: 400 });
        }
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

}