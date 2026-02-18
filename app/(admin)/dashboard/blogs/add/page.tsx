"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(
    () => import("react-quill-new"),
    { ssr: false }
);


export default function AddBlogPage() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [excerpt, setExcerpt] = useState("");

    const handleSubmit = async () => {
        const res = await fetch("/api/blog", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content, excerpt }),
        });

        if (res.ok) {
            alert("Blog Added!");
            setTitle("");
            setContent("");
        } else {
            alert("Error adding blog");
        }
    };

    function stripHtml(html: string) {
        return html.replace(/<[^>]*>/g, "");
    }

    const handleContentChange = (value: string) => {
        setContent(value);

        const plainText = stripHtml(value);
        const shortExcerpt = plainText.slice(0, 160);
        setExcerpt(shortExcerpt);
    };

    return (
        <div>
            <h1 className="text-2xl mb-4">Add Blog</h1>

            <input
                className="w-full p-2 mb-4 bg-gray-800 border border-gray-700 rounded"
                placeholder="Title"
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
                className="bg-blue-600 px-4 py-2 rounded"
                onClick={handleSubmit}
            >
                Add Blog
            </button>
        </div>
    );
}
