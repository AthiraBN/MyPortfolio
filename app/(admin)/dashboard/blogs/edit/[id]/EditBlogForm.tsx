"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(
    () => import("react-quill-new"),
    { ssr: false }
);

export default function EditBlogForm({ blog }: any) {
    const router = useRouter();

    const [title, setTitle] = useState(blog.title);
    const [content, setContent] = useState(blog.content);
    const [excerpt, setExcerpt] = useState(blog.excerpt);

    const stripHtml = (html: string) =>
        html.replace(/<[^>]*>/g, "");

    const handleContentChange = (value: string) => {
        setContent(value);
        const plainText = stripHtml(value);
        setExcerpt(plainText.slice(0, 160));
    };

    const handleUpdate = async () => {
        const res = await fetch(`/api/blog/edit/${blog._id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content, excerpt }),
        });

        if (res.ok) {
            alert("Blog updated!");
            router.push("/dashboard/blogs");
            router.refresh();
        } else {
            alert("Update failed");
        }
    };

    return (
        <div>
            <h1 className="text-2xl mb-4">Edit Blog</h1>

            <input
                className="w-full p-2 mb-4 bg-gray-800 border border-gray-700 rounded"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <ReactQuill
                theme="snow"
                value={content}
                onChange={handleContentChange}
                className="mb-4 bg-white text-black"
            />

            <button
                className="bg-green-600 px-4 py-2 rounded"
                onClick={handleUpdate}
            >
                Update Blog
            </button>
        </div>
    );
}
