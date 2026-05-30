"use client"

import Link from "next/link"
import { Calendar, User, Tag, ArrowRight } from "lucide-react"
import Image from "next/image"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  category: string
  date: string
  author: string
  image: string
}

interface BlogCardProps {
  post: BlogPost
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.id}`} className="group">
      <article className="relative h-full rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 hover:border-blue-500/40">
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={post.image || "/placeholder.svg"}
            alt={post.title}
            priority={true}
            width={400}
            height={300}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />

          {/* Category */}
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-white bg-blue-500/80 backdrop-blur-md">
              <Tag className="w-3 h-3" />
              {post.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col h-[260px]">
          {/* Meta */}
          <div className="flex items-center gap-4 text-xs text-blue-300 mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {post.date}
            </div>
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {post.author}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-300 transition-colors">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-sm text-white/70 line-clamp-3 mb-6">
            {post.excerpt}
          </p>

          {/* CTA */}
          <div className="mt-auto flex items-center gap-2 text-blue-400 font-semibold">
            <span>Read Article</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>

        {/* Hover Glow */}
        <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 rounded-3xl ring-1 ring-blue-500/30" />
        </div>
      </article>
    </Link>
  )
}
