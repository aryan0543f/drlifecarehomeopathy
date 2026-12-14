'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { blogPosts, blogCategories } from '@/lib/blogData'

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Posts')

  const filteredPosts = selectedCategory === 'All Posts' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <main className="min-h-screen bg-canvas">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-healing-emerald to-healing-teal py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-canvas-pure/20 px-4 py-2 rounded-full text-canvas-pure mb-6">
              <BookOpen className="w-5 h-5" />
              <span className="font-semibold">Health & Wellness Blog</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-canvas-pure mb-4">
              Insights on Natural Healing
            </h1>
            <p className="text-xl text-canvas-pure/90 max-w-3xl mx-auto">
              Expert guidance, success stories, and educational articles on homeopathy and holistic wellness from Dr. K. Anuradha
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-canvas-pure border-b border-healing-emerald/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {blogCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-healing-emerald text-canvas-pure shadow-lg'
                    : 'bg-canvas-sage text-text-secondary hover:bg-healing-light hover:text-healing-emerald'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-canvas-pure rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border border-healing-emerald/10"
              >
                {/* Image */}
                <Link href={`/blog/${post.id}`}>
                  <div className="relative h-56 bg-canvas-sage overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-3 py-1 bg-healing-emerald text-canvas-pure rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-text-secondary mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>

                  <Link href={`/blog/${post.id}`}>
                    <h2 className="text-2xl font-heading font-bold text-text-primary mb-3 hover:text-healing-emerald transition-colors">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-text-secondary leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-healing-emerald font-semibold hover:gap-3 transition-all"
                  >
                    Read Full Article
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-text-secondary">
                No posts found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
