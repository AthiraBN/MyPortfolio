import EditBlogForm from "./EditBlogForm";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

export default async function EditPage({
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

    return <EditBlogForm blog={JSON.parse(JSON.stringify(blog))} />;
}
