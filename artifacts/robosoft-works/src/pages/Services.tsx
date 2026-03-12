import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Bot, Code, Globe, Smartphone,
  Search, Palette, Cpu, Wrench, LayoutTemplate,
  ArrowRight, Clock, Shield, Zap
} from "lucide-react";

const allServices = [
  {
    icon: Bot,
    title: "Automation Solutions",
    desc: "We build custom RPA bots, workflow automations, and script complex tasks to save your team hundreds of hours.",
    highlights: ["RPA & workflow bots", "API integrations", "Data pipeline automation"],
  },
  {
    icon: Code,
    title: "Software Development",
    desc: "End-to-end bespoke software creation. From architecture design to deployment, we build scalable enterprise systems.",
    highlights: ["SaaS platforms", "Enterprise systems", "Microservices architecture"],
  },
  {
    icon: Globe,
    title: "Web Development",
    desc: "Lightning-fast, highly responsive web applications built with React, Next.js, and modern backend frameworks.",
    highlights: ["React & Next.js", "Node.js backends", "Performance optimization"],
  },
  {
    icon: LayoutTemplate,
    title: "WordPress Development",
    desc: "Custom themes, plugins, and headless WordPress architectures tailored to your specific content management needs.",
    highlights: ["Custom themes & plugins", "Headless CMS", "E-commerce (WooCommerce)"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native iOS/Android and cross-platform React Native/Flutter apps that deliver exceptional user experiences.",
    highlights: ["React Native & Flutter", "iOS & Android native", "App Store submission"],
  },
  {
    icon: Search,
    title: "SEO & GEO",
    desc: "Traditional Search Engine Optimization combined with Generative Engine Optimization for AI-powered search engines.",
    highlights: ["Technical SEO audits", "AI search optimization", "Content strategy"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "User-centric interface design and experience research that ensures your product is both intuitive and beautiful.",
    highlights: ["Figma design systems", "User research & testing", "Interactive prototypes"],
  },
  {
    icon: Cpu,
    title: "AI Development & Integration",
    desc: "Implement LLMs, machine learning models, and custom AI features directly into your existing products.",
    highlights: ["LLM integration (GPT, Claude)", "Custom ML models", "RAG pipelines"],
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    desc: "24/7 SLA-backed support, security patches, performance monitoring, and legacy system modernization.",
    highlights: ["24/7 uptime monitoring", "Security patches", "Legacy modernization"],
  },
];

const trustBadges = [
  { icon: Clock, label: "Fast Delivery", sub: "2-week sprint cycles" },
  { icon: Shield, label: "Secure Code", sub: "SOC2 & ISO practices" },
  { icon: Zap, label: "High Performance", sub: "Sub-100ms response times" },
];

export default function Services() {
  return (
    <Layout>
      {/* Header */}
      <section className="pt-28 pb-16 bg-muted/20 border-b border-border relative overflow-hidden">
        <div className="absolute -top-32 right-0 w-[500px] h-[500px] bg-primary/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <SectionHeader
              badge="What We Do"
              title="Our Services"
              description="Comprehensive digital engineering. We provide end-to-end technical solutions designed to accelerate your growth — from idea to production."
              align="center"
            />
          </motion.div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {trustBadges.map((badge, i) => (
              <div key={i} className="flex items-center gap-3 bg-card border border-border rounded-full px-5 py-2.5">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                  <badge.icon className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="text-left">
                  <span className="text-sm font-semibold text-foreground">{badge.label}</span>
                  <span className="text-xs text-muted-foreground ml-2">{badge.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="h-full hover:border-primary/40 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer">
                  <CardContent className="p-8 flex flex-col h-full">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                      <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm mb-6 flex-1">{service.desc}</p>
                    <ul className="space-y-2 pt-4 border-t border-border">
                      {service.highlights.map((h, hi) => (
                        <li key={hi} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5 border-t border-border text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Don't see exactly what you need?</h2>
          <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
            We excel at solving unique technical challenges. Let's discuss your specific requirements and build something remarkable together.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="glow">
                Talk to an Engineer
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/get-quote">
              <Button size="lg" variant="outline">Get a Free Quote</Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
