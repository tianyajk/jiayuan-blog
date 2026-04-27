import Link from "next/link";

export default function GalleryPage() {
  const albums = [
    {
      id: "travel-2024",
      title: "2024旅行集",
      cover: "🌍",
      count: 24,
      date: "2024",
    },
    {
      id: "daily-life",
      title: "日常生活",
      cover: "🏠",
      count: 18,
      date: "2024",
    },
    {
      id: "nature",
      title: "自然风光",
      cover: "🌿",
      count: 12,
      date: "2023",
    },
    {
      id: "food",
      title: "美食记录",
      cover: "🍜",
      count: 30,
      date: "2023-2024",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-fadeIn">
      <header className="mb-12">
        <h1 className="text-3xl font-bold mb-4">相册</h1>
        <p className="text-muted-foreground">
          用镜头捕捉生活中的美好瞬间
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {albums.map((album) => (
          <Link
            key={album.id}
            href={`/gallery/${album.id}`}
            className="group block"
          >
            <article className="border border-border rounded-lg overflow-hidden hover:border-accent/50 transition-colors">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <span className="text-6xl">{album.cover}</span>
              </div>
              <div className="p-4">
                <h2 className="font-medium mb-1 group-hover:text-accent transition-colors">
                  {album.title}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {album.count} 张照片 · {album.date}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </div>

      {/* Photo Grid Preview */}
      <section className="mt-16">
        <h2 className="text-2xl font-semibold mb-8">最新照片</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="aspect-square bg-muted rounded-lg flex items-center justify-center text-muted-foreground hover:opacity-80 transition-opacity cursor-pointer"
            >
              <span className="text-2xl opacity-30">{[1, 2, 3, 4, 5, 6, 7, 8][i-1]}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
