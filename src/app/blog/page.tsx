import Link from "next/link";
import { getSortedPosts } from "@/lib/mdx";

export default function BlogPage() {
  const posts = getSortedPosts();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-fadeIn">
      <header className="mb-12">
        <h1 className="text-3xl font-bold mb-4">文章</h1>
        <p className="text-muted-foreground">
          记录生活，分享感悟
        </p>
      </header>

      <div className="grid gap-8">
        {posts.map((post) => (
          <article key={post.slug} className="group">
            <div className="text-sm text-muted-foreground mb-2">
              {new Date(post.date).toLocaleDateString("zh-CN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
            <h2 className="text-2xl font-medium mb-3">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-accent transition-colors"
              >
                {post.title}
              </Link>
            </h2>
            <p className="text-muted-foreground mb-4">
              {post.excerpt}
            </p>
            <Link
              href={`/blog/${post.slug}`}
              className="text-sm text-accent hover:underline underline-offset-2"
            >
              阅读全文 →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
