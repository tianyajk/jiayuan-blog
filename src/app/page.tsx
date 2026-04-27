import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 animate-fadeIn">
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          欢迎来到我的生活空间
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          这里记录着我的生活点滴、旅行足迹和日常感悟。
          希望能与你分享那些平凡却温暖的瞬间。
        </p>
      </section>

      {/* Recent Posts */}
      <section className="py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">最新文章</h2>
          <Link
            href="/blog"
            className="text-sm text-accent hover:underline underline-offset-2"
          >
            查看全部
          </Link>
        </div>
        <div className="grid gap-6">
          {[1, 2, 3].map((i) => (
            <article
              key={i}
              className="p-6 rounded-lg border border-border hover:border-accent/50 transition-colors"
            >
              <div className="text-sm text-muted-foreground mb-2">
                {new Date().toLocaleDateString("zh-CN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <h3 className="text-xl font-medium mb-2">
                <Link href={`/blog/post-${i}`} className="hover:text-accent transition-colors">
                  示例文章标题 {i}
                </Link>
              </h3>
              <p className="text-muted-foreground line-clamp-2">
                这是一篇示例文章的摘要内容，展示文章的前两行描述...
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">最新相册</h2>
          <Link
            href="/gallery"
            className="text-sm text-accent hover:underline underline-offset-2"
          >
            查看全部
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="aspect-square bg-muted rounded-lg flex items-center justify-center text-muted-foreground"
            >
              <span className="text-4xl opacity-20">📷</span>
            </div>
          ))}
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-12 text-center">
        <h2 className="text-2xl font-semibold mb-4">关于我</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-6">
          一个热爱生活的普通人，喜欢用镜头记录生活，用文字书写心情。
        </p>
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-accent hover:underline underline-offset-2"
        >
          了解更多 →
        </Link>
      </section>
    </div>
  );
}
