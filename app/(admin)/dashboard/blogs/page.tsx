import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import Link from "next/link";

export default async function ViewBlogsPage() {
    await connectDB();
    const blogs = await Blog.find().sort({ createdAt: -1 });

    return (
        <div>
            <h1 className="text-2xl mb-4">All Blogs</h1>

            {blogs.map((blog) => (
                <div key={blog._id.toString()} className="mb-4 p-4 bg-gray-800 rounded">
                    <h2 className="text-lg font-semibold">{blog.title}</h2>
                    <p className="text-sm text-gray-400">
                        {new Date(blog.createdAt).toLocaleDateString()}
                    </p>
                    <Link
                        href={`/dashboard/blogs/edit/${blog._id}`}
                        className="bg-yellow-500 px-3 py-1 rounded text-sm"
                    >
                        Edit
                    </Link>
                </div>
            ))}
        </div>
    );
}
