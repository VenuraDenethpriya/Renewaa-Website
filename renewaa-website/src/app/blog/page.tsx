import BlogCard from "@/components/Blog-Card"
import { blogPosts } from "@/lib/blog"

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
  content: string;
}

export default function BlogPage() {
  const processedPosts = blogPosts;


  return (

    <main className="relative mt-16 min-h-screen overflow-x-hidden bg-slate-950">

      {/* 2. Fixed background layer with z-0 */}
      <div className="pointer-events-none fixed inset-0 z-0 h-full w-full">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-blue-500/20 to-transparent" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/20 blur-3xl rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-400/20 blur-3xl rounded-full translate-y-1/3 -translate-x-1/3" />
        <div className="absolute inset-0 bg-[url('/noise.webp')] opacity-[0.03] mix-blend-soft-light" />
      </div>

      {/* 3. Content layer with z-10 */}
      <div className="relative z-10">
        <section className="relative py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold tracking-wide rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
              Insights & Articles
            </span>

            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent pb-6">
              Our Blog
            </h1>

            <p className="max-w-2xl mx-auto text-white/70 text-base md:text-lg">
              Explore the latest insights on solar energy, lithium battery solutions,
              and sustainable technology shaping the future.
            </p>
          </div>
        </section>

        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {processedPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </section> 
      </div>
    </main>
  )
}