"use client";
import { useState } from 'react';

export default function Interact() {

    const [name, setName] = useState('');
    const [question, setQuestion] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageLink, setImageLink] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("message", question);
            formData.append("link", imageLink);

            if (imageFile) {
                formData.append("image", imageFile);
            }

            const res = await fetch("/api/question", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) throw new Error("Failed to submit");

            alert("Question submitted successfully!");

            // reset form
            setName("");
            setQuestion("");
            setImageFile(null);
            setImageLink("");

        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        }
    };

    return (
        <div className="py-5 md:py-8 px-8 md:px-15">
            <h1 className="text-lg font-bold mb-4">Got a front-end question? Throw it at me! Let’s break things, fix them, and learn together.</h1>
            <div className="flex flex-wrap">
                <div className="w-full lg:w-1/2">
                    <div>

                    </div>
                </div>
                <div className="w-full lg:w-1/2">
                    <form
                        onSubmit={handleSubmit}
                        className="w-full max-w-lg lg:px-6 shadow-lg space-y-5 float-end"
                    >
                        <h1 className="text-xl font-semibold text-white">
                            Ask Me Anything
                        </h1>

                        {/* Name */}
                        <div>
                            <label className="block text-sub mb-1">
                                Your Name
                            </label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-500"
                                placeholder="John Doe"
                            />
                        </div>

                        {/* Question */}
                        <div>
                            <label className="block text-sub mb-1">
                                Your Question
                            </label>
                            <textarea
                                required
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                rows={4}
                                className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-500"
                                placeholder="Ask your question here..."
                            />
                        </div>

                        {/* Image Upload */}
                        <div>
                            <label className="block text-sub mb-1">
                                Upload an Image (optional)
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                                className="block w-full text-sm text-zinc-500
              file:mr-4 file:rounded-lg file:border-0
              file:bg-zinc-200 dark:file:bg-zinc-800
              file:px-4 file:py-2
              file:text-zinc-700 dark:file:text-white
              hover:file:bg-zinc-300 dark:hover:file:bg-zinc-700"
                            />
                        </div>

                        {/* Image Link */}
                        <div>
                            <label className="block text-sub mb-1">
                                Paste link, if any
                            </label>
                            <input
                                type="url"
                                value={imageLink}
                                onChange={(e) => setImageLink(e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-500"
                                placeholder="https://example.com/image.png"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full rounded-xl bg-violet text-white py-2 font-medium hover:opacity-90 transition"
                        >
                            Send Question
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}