import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    await connectDB();

    const { id } = await params; // ✅ await params

    const body = await req.json();
    const { title, content } = body;

    const updatedBlog = await Blog.findByIdAndUpdate(
        id,
        { title, content },
        { new: true }
    );

    return NextResponse.json(updatedBlog);
}
