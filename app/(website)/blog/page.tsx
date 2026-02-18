import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

export default async function BlogPage() {
    await connectDB();

    const blogs = await Blog.find().sort({ createdAt: -1 }).lean();

    console.log(blogs)

    return (
        <div className="w-full py-5 md:py-10 px-8 md:px-15 overflow-y-auto max-w-300 mx-auto">
            {blogs.map((blog) => (
                <Link
                    key={blog._id.toString()}
                    href={`/blog/${blog._id}`}
                    className="block p-5 font-sans border border-main rounded-[15px] mb-4"
                >
                    <h2 className="text-white text-xl font-bold mb-3">
                        {blog.title}
                    </h2>
                    <p className="text-sub text-base mb-4">Published On: {new Date(blog.createdAt).toLocaleDateString()}</p>
                    <p
                        className="text-base text-white font-light"
                        dangerouslySetInnerHTML={{ __html: blog.excerpt }}
                    />
                </Link>
            ))}
        </div>
    );
}
