import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { motion } from "framer-motion";
import { Search, PenTool, Layout as LayoutIcon, Code2, TestTube, Rocket } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: Search,
    title: "Discovery & Strategy",
    subtitle: "Week 1–2",
    desc: "We dive deep into your business requirements, target audience, and market context to define a clear, validated roadmap. Deliverable: Project Brief & Technical Scope.",
    highlights: ["Stakeholder interviews", "Market & competitor analysis", "Technical feasibility assessment", "Project roadmap & milestones"],
  },
  {
    icon: PenTool,
    title: "Planning & Architecture",
    subtitle: "Week 2–3",
    desc: "Our architects design the system infrastructure, database models, and select the optimal technology stack for your specific scale and performance needs.",
    highlights: ["System architecture diagrams", "Tech stack selection", "Database schema design", "API contract definition"],
  },
  {
    icon: LayoutIcon,
    title: "UI/UX Design",
    subtitle: "Week 3–5",
    desc: "We create wireframes, interactive prototypes, and high-fidelity designs in Figma. You review and approve every screen before a single line of code is written.",
    highlights: ["Wireframes & user flows", "Interactive Figma prototypes", "Design system creation", "Usability testing"],
  },
  {
    icon: Code2,
    title: "Agile Development",
    subtitle: "Week 5–14",
    desc: "Our engineers build your product in two-week sprints, providing regular demos and incorporating feedback. Full transparency with daily standups and GitHub access.",
    highlights: ["Two-week sprint cycles", "Weekly progress demos", "CI/CD pipeline setup", "Code reviews & pair programming"],
  },
  {
    icon: TestTube,
    title: "QA & Testing",
    subtitle: "Week 13–15",
    desc: "Rigorous automated and manual testing across all devices and browsers to ensure security, performance, and bug-free operation before go-live.",
    highlights: ["Automated test suites", "Cross-device & browser testing", "Security & penetration testing", "Performance load testing"],
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    subtitle: "Week 15+",
    desc: "Smooth, zero-downtime deployment to production environments, followed by ongoing SLA-backed maintenance, monitoring, and continuous improvements.",
    highlights: ["Zero-downtime deployment", "24/7 uptime monitoring", "SLA-backed support plans", "Regular performance audits"],
  },
];

export default function Process() {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-muted/20 border-b border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <SectionHeader
              badge="Our Methodology"
              title="How We Build"
              description="Our proven, battle-tested methodology ensures we deliver exceptional software on time and within budget. Every engagement follows this six-phase framework."
              align="center"
            />
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group grid md:grid-cols-[72px_1fr] gap-6 items-start"
              >
                {/* Step number + icon column */}
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 shrink-0">
                    <step.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px flex-1 bg-gradient-to-b from-border to-transparent mt-4 min-h-[40px] hidden md:block" />
                  )}
                </div>

                {/* Content */}
                <div className="bg-card border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 rounded-2xl p-8 mb-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-primary mb-1 block">Phase {i + 1}</span>
                      <h3 className="text-2xl font-display font-bold">{step.title}</h3>
                    </div>
                    <span className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-full shrink-0">
                      {step.subtitle}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">{step.desc}</p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {step.highlights.map((h, hi) => (
                      <li key={hi} className="flex items-center gap-2 text-sm text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5 border-t border-border text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Ready to start your project?</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Share your idea and we'll send a detailed proposal within 48 hours — no commitment required.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/get-quote">
              <Button size="lg" variant="glow">Get a Free Quote</Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">Talk to an Engineer</Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
