import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link } from "wouter";

const posts = [
  {
    id: 1,
    title: "The Future of React: Server Components Explained",
    category: "Engineering",
    date: "Oct 12, 2023",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    excerpt: "Deep dive into how React Server Components are changing the way we build full-stack web applications."
  },
  {
    id: 2,
    title: "Why AI Integration is Mandatory for 2024",
    category: "Strategy",
    date: "Sep 28, 2023",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    excerpt: "Businesses failing to adopt LLMs and machine learning workflows will be left behind. Here's how to start."
  },
  {
    id: 3,
    title: "Designing for Dark Mode: Best Practices",
    category: "Design",
    date: "Sep 15, 2023",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80",
    excerpt: "It's not just about inverting colors. Learn the typography, contrast, and elevation rules for premium dark themes."
  },
  {
    id: 4,
    title: "Migrating from REST to GraphQL",
    category: "Engineering",
    date: "Aug 30, 2023",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    excerpt: "Our agency's experience migrating a massive enterprise legacy API to a modern GraphQL federation."
  },
  {
    id: 5,
    title: "The Rise of Generative Engine Optimization (GEO)",
    category: "Marketing",
    date: "Aug 12, 2023",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80",
    excerpt: "Traditional SEO is dying. How to optimize your content for ChatGPT, Claude, and Google SGE."
  },
  {
    id: 6,
    title: "Choosing the Right Database for Scale",
    category: "Architecture",
    date: "Jul 22, 2023",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    excerpt: "PostgreSQL vs MongoDB vs DynamoDB. An architect's guide to selecting data layers."
  }
];

export default function Blog() {
  return (
    <Layout>
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Insights & Articles"
            description="Thoughts, engineering deep-dives, and agency news from the team at RoboSoft Works."
            align="center"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="overflow-hidden rounded-2xl mb-6 aspect-[16/10] border border-border">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center gap-3 mb-3 text-sm">
                  <span className="text-primary font-medium">{post.category}</span>
                  <span className="text-muted-foreground w-1 h-1 rounded-full bg-border" />
                  <span className="text-muted-foreground">{post.date}</span>
                </div>
                <h3 className="text-2xl font-bold font-display mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-muted-foreground line-clamp-3">
                  {post.excerpt}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
