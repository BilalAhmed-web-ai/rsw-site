import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "The Future of React: Server Components Explained",
    category: "Engineering",
    readTime: "8 min read",
    date: "Oct 12, 2024",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    excerpt: "Deep dive into how React Server Components are changing the way we build full-stack web applications, reducing bundle sizes and improving performance.",
    featured: true,
  },
  {
    id: 2,
    title: "Why AI Integration is Non-Negotiable in 2025",
    category: "Strategy",
    readTime: "6 min read",
    date: "Sep 28, 2024",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    excerpt: "Businesses failing to adopt LLMs and machine learning workflows will be left behind. Here's a concrete roadmap to start today.",
    featured: false,
  },
  {
    id: 3,
    title: "Designing for Dark Mode: Best Practices",
    category: "Design",
    readTime: "5 min read",
    date: "Sep 15, 2024",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80",
    excerpt: "It's not just about inverting colors. Learn the typography, contrast, and elevation rules for premium dark themes that users love.",
    featured: false,
  },
  {
    id: 4,
    title: "Migrating from REST to GraphQL at Scale",
    category: "Engineering",
    readTime: "12 min read",
    date: "Aug 30, 2024",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    excerpt: "Our agency's experience migrating a massive enterprise legacy API to a modern GraphQL federation — including the pitfalls to avoid.",
    featured: false,
  },
  {
    id: 5,
    title: "The Rise of Generative Engine Optimization (GEO)",
    category: "Marketing",
    readTime: "7 min read",
    date: "Aug 12, 2024",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80",
    excerpt: "Traditional SEO is being disrupted. How to optimize your content for ChatGPT, Claude, Perplexity, and Google's AI Overviews.",
    featured: false,
  },
  {
    id: 6,
    title: "Choosing the Right Database Architecture for Scale",
    category: "Architecture",
    readTime: "10 min read",
    date: "Jul 22, 2024",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    excerpt: "PostgreSQL vs MongoDB vs DynamoDB — and when to use each. An architect's no-nonsense guide to selecting your data layer.",
    featured: false,
  },
];

const categoryColors: Record<string, string> = {
  Engineering: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  Strategy: "text-purple-500 bg-purple-500/10 border-purple-500/20",
  Design: "text-pink-500 bg-pink-500/10 border-pink-500/20",
  Marketing: "text-green-500 bg-green-500/10 border-green-500/20",
  Architecture: "text-amber-500 bg-amber-500/10 border-amber-500/20",
};

export default function Blog() {
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <Layout>
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Insights"
            title="Insights & Articles"
            description="Thoughts, engineering deep-dives, and agency news from the team at RoboSoft Works."
            align="center"
          />

          {/* Featured Post */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group cursor-pointer mb-16"
          >
            <div className="grid lg:grid-cols-2 gap-10 items-center bg-card border border-border hover:border-primary/30 hover:shadow-2xl transition-all duration-300 rounded-3xl overflow-hidden">
              <div className="overflow-hidden aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 lg:pr-12">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${categoryColors[featured.category] ?? "text-primary bg-primary/10 border-primary/20"}`}>
                    {featured.category}
                  </span>
                  <span className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full border border-border font-medium uppercase tracking-wide">Featured</span>
                </div>
                <h2 className="text-3xl font-display font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">{featured.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{featured.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{featured.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-primary text-sm font-semibold group-hover:gap-2.5 transition-all">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group cursor-pointer bg-card border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="overflow-hidden aspect-[16/10]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${categoryColors[post.category] ?? "text-primary bg-primary/10 border-primary/20"}`}>
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />{post.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-display mb-3 group-hover:text-primary transition-colors line-clamp-2 flex-1">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-5">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                    <span className="flex items-center gap-1 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Read more <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
