import { Link } from "wouter";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight, Bot, Code, Globe, Rocket, CheckCircle2,
  Star, Quote, Zap, Shield, Users, TrendingUp
} from "lucide-react";

const testimonials = [
  {
    name: "Alexandra Moore",
    role: "CTO, Nexus Financial",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    text: "RoboSoft Works delivered our trading dashboard 3 weeks ahead of schedule. Their attention to performance and security was exceptional. It's handling 500K events/day flawlessly.",
    stars: 5,
  },
  {
    name: "James Karimi",
    role: "Founder, CopyCraft AI",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    text: "Truly elite engineers. They integrated our LLM pipeline in a way that's robust, cost-efficient, and scalable. Best agency we've ever worked with — bar none.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "VP of Product, MediCare Inc",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80",
    text: "The HealthTrack mobile app they built has a 4.9-star rating on the App Store. The UI/UX work was stunning and the code quality was impeccable.",
    stars: 5,
  },
];

const techStack = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "OpenAI", category: "AI" },
  { name: "React Native", category: "Mobile" },
  { name: "GraphQL", category: "API" },
  { name: "Redis", category: "Cache" },
];

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-primary/25 blur-[140px]" />
          <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-purple-700/15 blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-sm text-primary mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
              Next-Gen Software Agency
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-[1.1] tracking-tight text-foreground mb-6">
              We engineer <br />
              <span className="text-gradient">digital excellence</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
              RoboSoft Works is a premium development agency turning complex challenges into elegant, scalable software solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/get-quote">
                <Button size="lg" variant="glow" className="w-full sm:w-auto">
                  Start Your Project
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  View Our Work
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Social proof strip */}
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-2">
                {testimonials.map((t, i) => (
                  <img key={i} src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full border-2 border-background object-cover" />
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">Trusted by <span className="font-semibold text-foreground">150+ companies</span></span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/50 aspect-square">
              <img
                src={`${import.meta.env.BASE_URL}images/hero-abstract.png`}
                alt="Abstract tech background"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 glass-card rounded-2xl p-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <Rocket className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-foreground font-bold text-lg">99.9% Uptime</p>
                    <p className="text-muted-foreground text-sm">Enterprise-grade reliability</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-y border-border/50 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Years Experience", value: "10+", icon: TrendingUp },
              { label: "Projects Delivered", value: "150+", icon: Zap },
              { label: "Client Satisfaction", value: "99%", icon: Star },
              { label: "Team Experts", value: "40+", icon: Users },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-4xl font-display font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <SectionHeader
              badge="Expertise"
              title="Our Core Services"
              description="Comprehensive software solutions tailored to scale your business."
            />
            <Link href="/services" className="hidden md:flex">
              <Button variant="outline" className="group shrink-0">
                View All Services
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Bot,
                title: "Automation Solutions",
                desc: "Streamline operations with custom RPA and workflow automation that saves hundreds of engineering hours.",
              },
              {
                icon: Code,
                title: "Software Development",
                desc: "Enterprise-grade bespoke software built with modern, scalable architectures and clean code standards.",
              },
              {
                icon: Globe,
                title: "Web Applications",
                desc: "Lightning-fast, highly responsive web apps built with React, Next.js, and modern backend frameworks.",
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full hover:border-primary/50 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                      <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
                    <div className="flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/services">
              <Button variant="outline" className="w-full">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">
                Built for speed, <br />designed to scale.
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We don't just write code; we build strategic digital assets that give you a competitive edge. Our agile methodology ensures rapid delivery without compromising quality or security.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "Dedicated elite engineering teams",
                  "Transparent agile development process",
                  "Bank-grade security standards",
                  "Ongoing post-launch support",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span className="font-medium text-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <Link href="/about">
                <Button>More About Us</Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80&auto=format&fit=crop"
                alt="Team working"
                className="rounded-2xl shadow-2xl object-cover h-[500px] w-full border border-border"
              />
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl p-5 shadow-xl hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">ISO 27001 Compliant</p>
                    <p className="text-xs text-muted-foreground">Enterprise security standards</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Client Stories"
            title="What our clients say"
            description="Don't take our word for it — hear from the teams we've helped build and ship."
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8 mt-4">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8 flex flex-col h-full">
                    <Quote className="w-8 h-8 text-primary/30 mb-4" />
                    <p className="text-foreground leading-relaxed mb-6 flex-1">"{t.text}"</p>
                    <div className="flex items-center gap-1 mb-5">
                      {[...Array(t.stars)].map((_, si) => (
                        <Star key={si} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="flex items-center gap-3 pt-5 border-t border-border">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-10 h-10 rounded-full object-cover border border-border"
                      />
                      <div>
                        <p className="font-semibold text-sm">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 border-y border-border bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-10">
            Technologies We Master
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <div className="group flex items-center gap-2 bg-card border border-border hover:border-primary/40 hover:bg-primary/5 rounded-full px-5 py-2.5 transition-all duration-200 cursor-default">
                  <span className="font-medium text-sm text-foreground">{tech.name}</span>
                  <span className="text-xs text-muted-foreground hidden group-hover:block">{tech.category}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Ready to transform your idea into reality?
            </h2>
            <p className="text-xl text-muted-foreground mb-10">
              Let's discuss your project and see how RoboSoft Works can help you achieve your technical goals.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/get-quote">
                <Button size="lg" variant="glow" className="w-full sm:w-auto h-14 px-8 text-lg">
                  Get a Free Quote
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg bg-background/50">
                  Talk to Us First
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
