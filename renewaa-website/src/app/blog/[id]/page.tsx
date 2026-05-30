import Link from "next/link"
import { ArrowLeft, Calendar, User, Tag } from "lucide-react"
import Image from "next/image"
import { blogPosts } from "@/lib/blog"
import { Metadata } from "next"

interface PageProps {
    params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { id } = await params
    const post = blogPosts.find((p) => p.id === id)

    return {
        title: post?.title || "Blog Post",
        description: post?.excerpt || "Read expert insights on lithium battery technology and solar energy from Renewaa.",
        alternates: {
            canonical: `https://renewaa.com/blog/${id}`,
        },
    }
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }))
}

export default async function BlogPostPage({ params }: PageProps) {
    const { id } = await params

    const post = blogPosts.find((p) => p.id === (id))

    if (!post) {
        return (
            <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Post Not Found</h1>
                    <Link href="/blog" className="text-blue-400 hover:text-blue-300 transition-colors">
                        ← Back to Blog
                    </Link>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 mt-22">
            <div className="bg-gradient-to-r from-slate-900/95 to-blue-900/95 backdrop-blur-xl border-b border-white/10">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <Link href="/blog" className="flex items-center space-x-2 group mb-6 w-fit">
                        <ArrowLeft className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                        <span className="text-white font-semibold group-hover:text-blue-200 transition-colors">Back to Blog</span>
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{post.title}</h1>
                    <div className="flex flex-wrap items-center gap-6 text-blue-300">
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4" />
                            <span className="px-3 py-1 bg-blue-500/20 rounded-full text-sm">{post.category}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative w-full h-96 md:h-[500px] overflow-hidden">
                <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    priority={true}
                    height={400}
                    width={300}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/80"></div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <article className="prose prose-invert max-w-none">
                    <div className="text-white/90 text-lg leading-relaxed space-y-6 whitespace-pre-wrap">{post.content}</div>
                </article>

                <div className="mt-12 pt-8 border-t border-white/10">
                    <Link
                        href="/blog"
                        className="inline-flex items-center space-x-2 group px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Back to All Posts</span>
                    </Link>
                </div>
            </div>
        </main>
    )
}