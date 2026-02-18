import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Question from "@/models/Questions";

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const formData = await req.formData();

        const name = formData.get("name") as string;
        const message = formData.get("message") as string;
        const link = formData.get("link") as string;
        const imageFile = formData.get("image") as File | null;

        let imageUrl = null;

        if (imageFile && imageFile.size > 0) {
            // For now, just store file name
            imageUrl = imageFile.name;
        }

        const question = await Question.create({
            name,
            message,
            link,
            image: imageUrl,
        });

        return NextResponse.json({ success: true, question });

    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { success: false },
            { status: 500 }
        );
    }
}
