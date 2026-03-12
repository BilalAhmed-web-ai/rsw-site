import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const categories = ["All", "Web App", "Mobile", "AI", "Enterprise"];

const projects = [
  {
    id: 1,
    title: "FinTech Dashboard",
    category: "Web App",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    client: "Nexus Financial",
    desc: "A high-performance real-time trading dashboard handling millions of events."
  },
  {
    id: 2,
    title: "HealthTrack Mobile",
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&q=80",
    client: "MediCare Inc",
    desc: "Cross-platform mobile application for patient tracking and telehealth."
  },
  {
    id: 3,
    title: "AI Content Generator",
    category: "AI",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
    client: "CopyCraft",
    desc: "Integrated LLM solution for marketing teams to generate brand-aligned copy."
  },
  {
    id: 4,
    title: "Global Supply Chain",
    category: "Enterprise",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    client: "LogistiCorp",
    desc: "Complete digital transformation of global logistics tracking system."
  },
  {
    id: 5,
    title: "SaaS Analytics Tool",
    category: "Web App",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    client: "MetricsPro",
    desc: "B2B SaaS platform for deep marketing attribution and analytics."
  },
  {
    id: 6,
    title: "Smart Home Controller",
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80",
    client: "EcoHome",
    desc: "IoT companion app with real-time websocket connections and dark mode."
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary/20 blur-[120px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              OUR WORK
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-6">
              Projects We're <span className="text-gradient">Proud Of</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore our portfolio of successful digital products built for innovative companies across 7 countries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  filter === cat
                    ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="group cursor-pointer bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
                >
                  <div className="relative overflow-hidden aspect-[16/10]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary/90 text-white border-0 text-xs">{project.category}</Badge>
                    </div>
                    <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-primary flex items-center justify-center translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <ArrowUpRight className="text-white w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">{project.client}</p>
                    <h3 className="text-xl font-display font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{project.desc}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-border bg-muted/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-5">Ready to build something great?</h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
              Let's turn your idea into the next success story. Get a free technical proposal in 48 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/get-quote">
                <Button size="lg" variant="glow" className="px-10">
                  Start Your Project <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="px-10">Talk to Us First</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
