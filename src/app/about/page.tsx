export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-fadeIn">
      <header className="mb-12">
        <h1 className="text-3xl font-bold mb-4">关于我</h1>
      </header>

      <div className="prose">
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">你好</h2>
          <p className="text-muted-foreground leading-relaxed">
            我是嘉源，一个热爱生活的普通人。这个博客是我记录生活、分享想法的小天地。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">我喜欢的事情</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>旅行 - 喜欢探索未知的地方，体验不同的文化</li>
            <li>摄影 - 用镜头记录生活中的美好瞬间</li>
            <li>阅读 - 各种书籍都喜欢，尤其是散文和小说</li>
            <li>咖啡 - 享受悠闲的下午时光</li>
            <li>音乐 - 各种风格的音乐都会听</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">这个博客</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            这个博客建立于2024年，记录着我的生活点滴、旅行见闻和日常感悟。
          </p>
          <p className="text-muted-foreground leading-relaxed">
            我选择用简洁的设计，让内容成为主角。希望你能在这里找到一些有趣或有用的内容。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">联系我</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            如果你有任何问题、建议或者只是想打个招呼，可以通过以下方式联系我：
          </p>
          <div className="space-y-2 text-muted-foreground">
            <p>📧 Email: hello@example.com</p>
            <p>🐦 Twitter: @jiayuan</p>
            <p>📷 Instagram: @jiayuan.life</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">技术栈</h2>
          <p className="text-muted-foreground leading-relaxed">
            这个博客使用 Next.js + TailwindCSS 构建，部署在 Vercel 上。
            追求简洁、快速、易用的体验。
          </p>
        </section>
      </div>
    </div>
  );
}
