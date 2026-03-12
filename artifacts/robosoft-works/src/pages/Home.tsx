import { Link } from "wouter";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Bot, Code, Smartphone, Rocket, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute inset-0 z-0 opacity-40 dark:opacity-20 pointer-events-none">
          <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-primary/30 blur-[120px] mix-blend-screen" />
          <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-purple-600/20 blur-[100px] mix-blend-screen" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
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
              We engineer <br/>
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
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Generated Image usage */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/50 aspect-square">
               <img 
                 src={`${import.meta.env.BASE_URL}images/hero-abstract.png`}
                 alt="Abstract tech background"
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
               
               {/* Floating glass card */}
               <div className="absolute bottom-8 left-8 right-8 glass rounded-2xl p-6 border border-white/10">
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                     <Rocket className="w-6 h-6 text-white" />
                   </div>
                   <div>
                     <p className="text-white font-bold text-lg">99.9% Uptime</p>
                     <p className="text-white/70 text-sm">Enterprise-grade reliability</p>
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
              { label: "Years Experience", value: "10+" },
              { label: "Projects Delivered", value: "150+" },
              { label: "Client Satisfaction", value: "99%" },
              { label: "Team Experts", value: "40+" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-display font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </div>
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
              <Button variant="outline" className="group">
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
                desc: "Streamline operations with custom RPA and workflow automation tools."
              },
              {
                icon: Code,
                title: "Software Development",
                desc: "Enterprise-grade bespoke software built with modern scalable architectures."
              },
              {
                icon: Smartphone,
                title: "Mobile Apps",
                desc: "Native and cross-platform mobile applications that users love."
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                      <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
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

      {/* Why Choose Us / Value Prop */}
      <section className="py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">
                Built for speed, <br/>designed to scale.
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We don't just write code; we build strategic digital assets that give you a competitive edge. Our agile methodology ensures rapid delivery without compromising on quality or security.
              </p>
              
              <ul className="space-y-4 mb-10">
                {["Dedicated elite engineering teams", "Transparent agile development process", "Bank-grade security standards", "Ongoing post-launch support"].map((item, i) => (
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
              {/* office abstract landing page tech team */}
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80&auto=format&fit=crop" 
                alt="Team working"
                className="rounded-2xl shadow-2xl object-cover h-[500px] w-full border border-border"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Ready to transform your idea into reality?</h2>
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
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg bg-background">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </Layout>
  );
}
