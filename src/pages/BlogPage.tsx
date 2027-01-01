import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { BLOG_POSTS } from "../data/blogPosts";

export default function BlogPage() {
  return (
    <>
      <SEO
        title="Khajuraho Travel & Wedding Blog | Shree Krishna Jungle Resort"
        description="Travel guides, Panna National Park safari itineraries, Khajuraho temple tips, and destination wedding planning advice from Shree Krishna Jungle Resort."
        path="/blog"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />

      <PageHero
        eyebrow="Resort Journal"
        title="Khajuraho Guides & Stories"
        subtitle="Thoughtful itineraries for Khajuraho's UNESCO temples, Panna National Park safaris, seasonal travel tips, and destination wedding planning."
        image="/media/resort/walkway-lit-trees.webp"
      />

      <section className="section-spacing bg-sand px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden border border-[#704E2A]/20 bg-[#F3ECE0] transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(45,32,18,0.28)]"
              >
                <Link to={`/blog/${post.slug}`} className="aspect-[16/10] overflow-hidden bg-[#1C261F]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex flex-wrap items-center gap-4 text-[10.5px] uppercase tracking-[0.2em] text-[#7A6F62]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3 w-3 text-[#9E3B2B]" />
                      {new Date(post.publishedDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-[#9E3B2B]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-light leading-snug text-[#1C261F] group-hover:text-[#9E3B2B] transition-colors md:text-[1.75rem]">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-[#53493E]">
                    {post.excerpt}
                  </p>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-6 inline-flex items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E3B2B] border-b border-[#9E3B2B]/45 pb-1 hover:border-[#1C261F] hover:text-[#1C261F] transition-colors"
                  >
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
