import Link from "next/link";
import { getPostBySlug, getSortedPosts } from "@/lib/mdx";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">文章未找到</h1>
        <p className="text-muted-foreground mb-8">
          对不起，这篇文章不存在或已被删除。
        </p>
        <Link href="/blog" className="text-accent hover:underline">
          返回文章列表
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-fadeIn">
      <article>
        <header className="mb-8">
          <Link
            href="/blog"
            className="text-sm text-muted-foreground hover:text-accent transition-colors mb-4 inline-block"
          >
            ← 返回文章列表
          </Link>
          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
          <time className="text-muted-foreground">
            {new Date(post.date).toLocaleDateString("zh-CN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </header>

        {/* 简单的内容渲染 */}
        <div className="prose">
          {post.content.split("\n").map((paragraph, index) => {
            if (paragraph.startsWith("# ")) {
              return (
                <h1 key={index} className="text-3xl font-bold mt-8 mb-4">
                  {paragraph.replace("# ", "")}
                </h1>
              );
            }
            if (paragraph.startsWith("## ")) {
              return (
                <h2 key={index} className="text-2xl font-semibold mt-8 mb-4">
                  {paragraph.replace("## ", "")}
                </h2>
              );
            }
            if (paragraph.startsWith("### ")) {
              return (
                <h3 key={index} className="text-xl font-semibold mt-6 mb-3">
                  {paragraph.replace("### ", "")}
                </h3>
              );
            }
            if (paragraph.startsWith("> ")) {
              return (
                <blockquote key={index} className="border-l-4 border-accent pl-4 italic text-muted-foreground my-6">
                  {paragraph.replace("> ", "")}
                </blockquote>
              );
            }
            if (paragraph.startsWith("- ") || paragraph.startsWith("* ")) {
              return (
                <ul key={index} className="list-disc list-inside my-4">
                  <li>{paragraph.substring(2)}</li>
                </ul>
              );
            }
            if (paragraph.match(/^\d+\. /)) {
              return (
                <ol key={index} className="list-decimal list-inside my-4">
                  <li>{paragraph.replace(/^\d+\. /, "")}</li>
                </ol>
              );
            }
            if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
              return (
                <p key={index} className="my-4 font-semibold">
                  {paragraph.replace(/\*\*/g, "")}
                </p>
              );
            }
            if (paragraph.trim()) {
              // 处理行内格式
              const formatted = paragraph
                .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                .replace(/\*(.*?)\*/g, "<em>$1</em>");
              return (
                <p
                  key={index}
                  className="my-4"
                  dangerouslySetInnerHTML={{ __html: formatted }}
                />
              );
            }
            return null;
          })}
        </div>

        {/* 评论区占位 */}
        <div className="mt-16 pt-8 border-t border-border">
          <h3 className="text-lg font-semibold mb-4">评论</h3>
          <p className="text-muted-foreground text-sm">
            评论功能即将上线，敬请期待！
          </p>
        </div>
      </article>
    </div>
  );
}

export async function generateStaticParams() {
  const posts = getSortedPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}
