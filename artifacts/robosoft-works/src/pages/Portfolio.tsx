import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";

const categories = ["All", "Web App", "Mobile", "AI", "Enterprise"];

const projects = [
  {
    id: 1,
    title: "FinTech Dashboard",
    category: "Web App",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", // data analytics dashboard
    client: "Nexus Financial",
    desc: "A high-performance real-time trading dashboard handling millions of events."
  },
  {
    id: 2,
    title: "HealthTrack Mobile",
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&q=80", // mobile app
    client: "MediCare Inc",
    desc: "Cross-platform mobile application for patient tracking and telehealth."
  },
  {
    id: 3,
    title: "AI Content Generator",
    category: "AI",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80", // AI tech abstract
    client: "CopyCraft",
    desc: "Integrated LLM solution for marketing teams to generate brand-aligned copy."
  },
  {
    id: 4,
    title: "Global Supply Chain",
    category: "Enterprise",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80", // logistics warehouse tech
    client: "LogistiCorp",
    desc: "Complete digital transformation of global logistics tracking system."
  },
  {
    id: 5,
    title: "SaaS Analytics Tool",
    category: "Web App",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", // web dev screens
    client: "MetricsPro",
    desc: "B2B SaaS platform for deep marketing attribution and analytics."
  },
  {
    id: 6,
    title: "Smart Home Controller",
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80", // smart device
    client: "EcoHome",
    desc: "IoT companion app with real-time websocket connections and dark mode."
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <Layout>
      <section className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Our Work"
            description="Explore our portfolio of successful digital products built for innovative companies worldwide."
            align="center"
          />

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat 
                    ? "bg-primary text-white shadow-md shadow-primary/30" 
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group cursor-pointer"
                >
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-6 border border-border bg-muted">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ml-auto">
                        <ArrowUpRight className="text-white w-6 h-6" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-3">{project.category}</Badge>
                    <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{project.desc}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
