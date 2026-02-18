"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const linkStyle = (path: string) =>
        `block px-4 py-2 rounded ${pathname === path ? "bg-gray-700 text-white" : "text-gray-300"
        }`;

    return (
        <div className="flex min-h-screen bg-gray-900 text-white">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-800 p-4">
                <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

                {/* Blogs Section */}
                <div className="mb-4">
                    <p className="text-gray-400 text-sm mb-2">Blogs</p>
                    <Link href="/dashboard/blogs" className={linkStyle("/dashboard/blogs")}>
                        Blogs
                    </Link>
                    <Link
                        href="/dashboard/blogs/add"
                        className={linkStyle("/dashboard/blogs/add")}
                    >
                        Add Blog
                    </Link>
                </div>

                {/* Interact Section */}
                <div>
                    <p className="text-gray-400 text-sm mb-2">Interact</p>
                    <Link
                        href="/dashboard/interact"
                        className={linkStyle("/dashboard/interact")}
                    >
                        Viewer Questions
                    </Link>
                </div>
            </aside>

            {/* Content Area */}
            <main className="flex-1 p-8">{children}</main>
        </div>
    );
}
