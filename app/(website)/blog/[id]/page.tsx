import Blog from "@/models/Blog";

export default async function SingleBlogPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    console.log(id);

    const blog = await Blog.findById(id).lean();

    if (!blog) {
        return <div>Not Found</div>;
    }

    return (
        <div className="w-full py-5 md:py-10 px-8 md:px-15 overflow-y-auto max-w-300 mx-auto">
            <h2 className="text-white text-xl font-bold mb-3">
                {blog.title}
            </h2>

            <p
                className="text-base text-white font-light"
                dangerouslySetInnerHTML={{ __html: blog.content }}
            />
        </div >
    );
}
