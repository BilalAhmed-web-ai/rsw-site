import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Target, Eye, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Technical Excellence",
    desc: "We write clean, scalable, and maintainable code. We never cut corners on architecture or quality — because your long-term success depends on it.",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    desc: "No black boxes. You have full visibility into our process, progress, and challenges. We treat your project as if it were our own company.",
  },
  {
    icon: Heart,
    title: "User-Centricity",
    desc: "Technology serves people. We design every feature with the end-user in mind, ensuring your product is not just functional, but genuinely loved.",
  },
];

const team = [
  {
    name: "Sarah Jenkins",
    role: "CEO & Founder",
    bio: "10+ years leading enterprise software projects for Fortune 500 companies.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    name: "David Chen",
    role: "CTO",
    bio: "Former Google engineer, expert in distributed systems and cloud architecture.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    name: "Elena Rodriguez",
    role: "Head of Design",
    bio: "Award-winning UX designer with a track record in fintech and healthtech.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    name: "Marcus Johnson",
    role: "Lead Architect",
    bio: "Specialist in AI integration and high-performance backend engineering.",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
];

export default function About() {
  return (
    <Layout>
      {/* Mission Hero */}
      <section className="pt-28 pb-20 bg-muted/20 border-b border-border relative overflow-hidden">
        <div className="absolute -top-32 right-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <SectionHeader
                badge="About Us"
                title="Engineering the future of digital business."
              />
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Founded with a vision to bridge the gap between complex engineering and elegant user experiences, RoboSoft Works has grown into a premier software development agency trusted by startups and enterprises alike.
                </p>
                <p>
                  We believe that great software is the result of deep collaboration, rigorous process, and a genuine passion for craftsmanship. Our team of senior engineers, designers, and strategists work as an extension of your company — not just as a vendor.
                </p>
                <p>
                  Whether we're modernizing legacy infrastructure or building an AI-powered product from scratch, our commitment remains the same: delivering excellence that moves your business forward.
                </p>
              </div>
              <div className="mt-8 flex gap-4">
                <Link href="/get-quote">
                  <Button variant="glow">Start a Project</Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline">Get in Touch</Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/agency-office.png`}
                alt="RoboSoft Works Office"
                className="rounded-3xl shadow-2xl border border-border w-full object-cover aspect-square"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "2014", label: "Founded" },
              { value: "150+", label: "Projects Shipped" },
              { value: "40+", label: "Team Members" },
              { value: "18", label: "Countries Served" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <p className="text-4xl font-display font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="What Drives Us"
            title="Our Core Values"
            description="Three principles that guide every decision we make, from architecture to client communication."
            align="center"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-all duration-300">
                  <val.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <div className="text-4xl font-display font-black text-primary/15 mb-2">0{i + 1}</div>
                <h4 className="text-xl font-bold mb-3">{val.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 border-t border-border bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="The Team"
            title="Leadership Team"
            description="The senior engineers, designers, and strategists who set the standard for everything we build."
            align="center"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="relative mb-5 rounded-2xl overflow-hidden aspect-square border border-border group-hover:border-primary/30 transition-all">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="text-lg font-bold mb-1">{member.name}</h4>
                <p className="text-sm font-medium text-primary mb-2">{member.role}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
