import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

export async function PUT(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await connectDB();

        const body = await req.json();

        const updatedBlog = await Blog.findByIdAndUpdate(
            params.id,
            {
                title: body.title,
                content: body.content,
                excerpt: body.excerpt,
            },
            { new: true }
        );

        return NextResponse.json(updatedBlog);
    } catch (error) {
        return NextResponse.json(
            { message: "Update failed" },
            { status: 500 }
        );
    }
}
