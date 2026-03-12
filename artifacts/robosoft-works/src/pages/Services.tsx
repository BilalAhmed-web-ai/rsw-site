import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Bot, Code, Globe, Smartphone, 
  Search, Palette, Cpu, Wrench, LayoutTemplate
} from "lucide-react";

const allServices = [
  {
    icon: Bot,
    title: "Automation Solutions",
    desc: "We build custom RPA bots, workflow automations, and script complex tasks to save your team hundreds of hours."
  },
  {
    icon: Code,
    title: "Software Development",
    desc: "End-to-end bespoke software creation. From architecture design to deployment, we build scalable enterprise systems."
  },
  {
    icon: Globe,
    title: "Web Development",
    desc: "Lightning-fast, highly responsive web applications built with React, Next.js, and modern backend frameworks."
  },
  {
    icon: LayoutTemplate,
    title: "WordPress Development",
    desc: "Custom themes, plugins, and headless WordPress architectures tailored to your specific content management needs."
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native iOS/Android and cross-platform React Native/Flutter apps that deliver exceptional user experiences."
  },
  {
    icon: Search,
    title: "SEO & GEO",
    desc: "Traditional Search Engine Optimization combined with cutting-edge Generative Engine Optimization for AI searches."
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "User-centric interface design and user experience research that ensures your product is intuitive and beautiful."
  },
  {
    icon: Cpu,
    title: "AI Integration",
    desc: "Implement LLMs, machine learning models, and custom AI features directly into your existing products."
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    desc: "24/7 SLA-backed support, security patches, performance monitoring, and legacy system modernization."
  }
];

export default function Services() {
  return (
    <Layout>
      {/* Header */}
      <section className="pt-20 pb-12 bg-muted/20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight mb-6">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Comprehensive digital engineering. We provide end-to-end technical solutions designed to accelerate your growth.
            </p>
          </motion.div>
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
                <Card className="h-full hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group bg-gradient-to-b from-card to-card/50">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                      <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5 border-t border-border text-center">
         <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-display font-bold mb-4">Don't see exactly what you need?</h2>
            <p className="text-muted-foreground mb-8">We excel at solving unique technical challenges. Let's discuss your specific requirements.</p>
            <Link href="/contact">
              <Button size="lg" variant="glow">Talk to an Engineer</Button>
            </Link>
         </div>
      </section>
    </Layout>
  );
}
