import { ArrowLeft, ArrowRight, Calendar, Clock, MessageCircle, Share2 } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import { JsonLd, buildBlogPostingSchema } from "../components/StructuredData";
import { BLOG_POSTS } from "../data/blogPosts";
import { buildWhatsAppUrl } from "../data/resort";
import { SITE_URL } from "../config/seoConfig";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  const shareWhatsAppUrl = `https://wa.me/?text=${encodeURIComponent(
    `${post.title} — ${articleUrl}`
  )}`;
  const inquiryWhatsAppUrl = buildWhatsAppUrl(
    `Hello Shree Krishna Jungle Resort, I just read "${post.title}" and would like to inquire about a stay.`
  );

  return (
    <>
      <SEO
        title={`${post.title} | Shree Krishna Jungle Resort`}
        description={post.metaDescription}
        path={`/blog/${post.slug}`}
        ogImage={post.coverImage}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <JsonLd id="skjr-blogpost-jsonld" schema={buildBlogPostingSchema(post)} />

      {/* Editorial Cover */}
      <section className="relative h-[52vh] min-h-[340px] max-h-[500px] w-full overflow-hidden bg-[#1C261F]">
        <img
          src={post.coverImage}
          alt={post.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141E18]/90 via-[#141E18]/45 to-[#141E18]/30" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 md:px-10">
          <div className="mx-auto max-w-4xl text-[#FAF6EF]">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.24em] text-[#E7C658] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Resort Journal
            </Link>
            <h1 className="mt-4 font-serif text-3xl font-light leading-tight text-[#FAF6EF] sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-[#FAF6EF]/80">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#E7C658]" />
                {new Date(post.publishedDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#E7C658]" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="section-spacing bg-sand px-6 md:px-10">
        <div className="mx-auto max-w-3xl space-y-10 text-[#1C261F]">
          <div className="flex flex-col gap-4 border-l-2 border-[#9E3B2B] pl-5 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-serif text-xl italic leading-relaxed text-[#3E463F]">
              {post.excerpt}
            </p>
            <a
              href={shareWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start border border-[#704E2A]/30 bg-[#F3ECE0] px-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1C261F] transition-colors hover:border-[#1B4332] hover:text-[#1B4332]"
            >
              <Share2 className="h-3.5 w-3.5 text-[#1B4332]" />
              Share on WhatsApp
            </a>
          </div>

          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-serif text-3xl font-light text-[#1C261F]">
                {section.heading}
              </h2>
              {section.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-[15px] font-light leading-[1.85] text-[#3E463F]"
                >
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 border border-[#704E2A]/18 bg-[#F3ECE0] p-6 text-sm leading-relaxed text-[#3E463F]">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#9E3B2B]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Internal Conversion Callout */}
          <div className="mt-12 border border-[#C9963B]/45 bg-[#1C261F] p-8 text-[#FAF6EF] md:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E7C658]">
              Plan Your Visit
            </p>
            <h3 className="mt-2 font-serif text-3xl font-light text-[#FAF6EF]">
              Ready to stay at Shree Krishna Jungle Resort?
            </h3>
            <p className="mt-2 max-w-xl text-sm font-light text-[#FAF6EF]/80">
              Explore our Cottage Duplex rooms starting at ₹2,000 / night or reach our front desk
              directly for weddings, group bookings, and Khajuraho safari transfers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/rooms"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#E7C658] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C261F] transition-colors hover:bg-[#FAF6EF]"
              >
                Explore Rooms &amp; Rates
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={inquiryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#FAF6EF]/45 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6EF] transition-colors hover:border-[#E7C658] hover:text-[#E7C658]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Ask on WhatsApp
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#FAF6EF]/30 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6EF]/85 transition-colors hover:border-[#E7C658] hover:text-[#E7C658]"
              >
                Contact Reservations
              </Link>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mx-auto mt-16 max-w-5xl border-t border-[#704E2A]/20 pt-12">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.3em] text-[#9E3B2B]">
            Continue Reading
          </p>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/blog/${r.slug}`}
                className="group flex flex-col border border-[#704E2A]/18 bg-[#F3ECE0] p-6 transition-colors hover:border-[#9E3B2B]/50"
              >
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#7A6F62]">
                  {r.readTime}
                </span>
                <h4 className="mt-2 font-serif text-2xl font-light text-[#1C261F] group-hover:text-[#9E3B2B] transition-colors">
                  {r.title}
                </h4>
                <span className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E3B2B]">
                  Read →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
