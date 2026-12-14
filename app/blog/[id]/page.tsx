import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, User, ArrowLeft, Heart, Quote } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { blogPosts } from '@/lib/blogData'
import { clinicInfo } from '@/lib/data'

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }))
}

export default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = blogPosts.find((p) => p.id === id)

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-canvas">
      <Navbar />

      {/* Hero Section */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-healing-emerald font-semibold hover:gap-3 transition-all mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </Link>

          {/* Category Badge */}
          <span className="inline-block px-4 py-2 bg-healing-light text-healing-emerald rounded-full text-sm font-semibold mb-6">
            {post.category}
          </span>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-6">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex items-center gap-6 text-text-secondary mb-8">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>{post.author}</span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative h-96 rounded-2xl overflow-hidden mb-12 shadow-2xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* YouTube Video if available */}
          {post.youtubeVideo && (
            <div className="mb-12">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-healing-emerald to-healing-teal">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${post.youtubeVideo}`}
                  title={post.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          )}

          {/* Before/After Section */}
          {post.beforeAfter && (
            <div className="mb-12">
              <h2 className="text-3xl font-heading font-bold text-text-primary mb-6 text-center">
                Success Story: Before & After
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative group">
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-block px-4 py-2 bg-text-primary/80 text-canvas-pure rounded-full text-sm font-semibold">
                      Before Treatment
                    </span>
                  </div>
                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl border-4 border-healing-emerald/20">
                    <Image
                      src={post.beforeAfter.before}
                      alt="Before Treatment"
                      fill
                      className="object-contain bg-canvas-sage"
                    />
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-block px-4 py-2 bg-healing-emerald text-canvas-pure rounded-full text-sm font-semibold">
                      After Treatment
                    </span>
                  </div>
                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl border-4 border-healing-emerald">
                    <Image
                      src={post.beforeAfter.after}
                      alt="After Treatment"
                      fill
                      className="object-contain bg-canvas-sage"
                    />
                  </div>
                </div>
              </div>
              <p className="text-center text-text-secondary mt-4 italic">
                {post.beforeAfter.description}
              </p>
            </div>
          )}

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            {post.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-3xl font-heading font-bold text-text-primary mt-12 mb-6">
                    {paragraph.replace('## ', '')}
                  </h2>
                )
              } else if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-2xl font-heading font-bold text-healing-emerald mt-8 mb-4">
                    {paragraph.replace('### ', '')}
                  </h3>
                )
              } else if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <p key={index} className="text-lg font-semibold text-text-primary my-4">
                    {paragraph.replace(/\*\*/g, '')}
                  </p>
                )
              } else if (paragraph.startsWith('- ')) {
                const items = paragraph.split('\n').filter(line => line.startsWith('- '))
                return (
                  <ul key={index} className="list-none space-y-2 my-6">
                    {items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-text-secondary">
                        <span className="w-2 h-2 rounded-full bg-healing-emerald mt-2 flex-shrink-0" />
                        <span>{item.replace('- ', '')}</span>
                      </li>
                    ))}
                  </ul>
                )
              } else {
                return (
                  <p key={index} className="text-text-secondary leading-relaxed my-6 text-lg">
                    {paragraph}
                  </p>
                )
              }
            })}
          </div>

          {/* Testimonials Section */}
          {post.testimonials && post.testimonials.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-heading font-bold text-text-primary mb-8 text-center">
                Patient Success Stories
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {post.testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className="bg-canvas-sage p-6 rounded-2xl border border-healing-emerald/10 relative"
                  >
                    <div className="absolute top-4 right-4 opacity-10">
                      <Quote className="w-12 h-12 text-healing-emerald" />
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-healing-sage to-healing-light flex items-center justify-center">
                        <span className="text-lg font-heading font-bold text-healing-emerald">
                          {testimonial.initials}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-text-primary">
                          {testimonial.name}
                        </h4>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Heart key={star} className="w-4 h-4 fill-warmth-amber text-warmth-amber" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-text-secondary italic leading-relaxed">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-16 bg-gradient-to-br from-healing-emerald to-healing-teal p-8 md:p-12 rounded-3xl text-center">
            <h3 className="text-3xl font-heading font-bold text-canvas-pure mb-4">
              Ready to Start Your Healing Journey?
            </h3>
            <p className="text-canvas-pure/90 text-lg mb-6 max-w-2xl mx-auto">
              Dr. K. Anuradha offers personalized homeopathic consultations for a wide range of conditions. Book your appointment today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={clinicInfo.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-canvas-pure text-healing-emerald px-8 py-4 rounded-full font-bold hover:scale-105 transition-all shadow-lg"
              >
                Book Consultation
              </a>
              <a
                href={`tel:${clinicInfo.contact.phone}`}
                className="inline-flex items-center gap-2 border-2 border-canvas-pure text-canvas-pure px-8 py-4 rounded-full font-bold hover:bg-canvas-pure hover:text-healing-emerald transition-all"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
