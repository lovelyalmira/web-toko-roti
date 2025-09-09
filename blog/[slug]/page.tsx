import Link from "next/link";

import { blogPosts } from "@/data/blog";

type Props = {
  params: {
    slug: string;
  };
};

export default async function BlogDetail({ params }: Props) {
  const { slug } =await params;

  // Cari berdasarkan slug
  const blog = blogPosts.find((p) => p.slug === slug);

  if (!blog) {
    return <div className="p-6">Blog not found</div>;
  }

  return (
    <div className="container mx-auto p-4 mt-10">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-5xl lg:px-8">
        <Link
          href="/blog"
          className="inline-block mb-6 text-[#968c83] hover:underline"
        >
          ← Back to Blog
        </Link>

        <p className="font-semibold text-sm text-[#968c83]">{blog.title}</p>
        <h1 className="text-2xl text-[#968c83] font-bold mb-2">{blog.excerpt}</h1>
        <p className="mb-4 text-gray-700">{blog.content}</p>
      </div>
    </div>
  );
}
