import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { motion } from "framer-motion";
import { Search, PenTool, Layout as LayoutIcon, Code2, TestTube, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "1. Discovery & Strategy",
    desc: "We dive deep into your business requirements, target audience, and market context to define a clear roadmap."
  },
  {
    icon: PenTool,
    title: "2. Planning & Architecture",
    desc: "Our architects design the system infrastructure, database models, and select the optimal technology stack."
  },
  {
    icon: LayoutIcon,
    title: "3. UI/UX Design",
    desc: "We create wireframes, interactive prototypes, and high-fidelity designs that ensure a flawless user experience."
  },
  {
    icon: Code2,
    title: "4. Agile Development",
    desc: "Our engineers build your product in two-week sprints, providing regular demos and incorporating feedback."
  },
  {
    icon: TestTube,
    title: "5. QA & Testing",
    desc: "Rigorous automated and manual testing across devices to ensure security, performance, and bug-free operation."
  },
  {
    icon: Rocket,
    title: "6. Launch & Support",
    desc: "Smooth deployment to production environments, followed by ongoing SLA-backed maintenance and monitoring."
  }
];

export default function Process() {
  return (
    <Layout>
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="How We Build"
            description="Our proven, battle-tested methodology ensures we deliver exceptional software on time and within budget."
            align="center"
          />

          <div className="relative mt-20">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border/50 -translate-x-1/2 hidden md:block" />

            <div className="space-y-12 md:space-y-24">
              {steps.map((step, i) => {
                const isEven = i % 2 === 0;
                return (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? "" : "md:flex-row-reverse"}`}
                  >
                    {/* Content Half */}
                    <div className={`md:w-1/2 ${isEven ? "md:text-right" : "md:text-left"}`}>
                      <div className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-primary/30 transition-all">
                        <h3 className="text-2xl font-display font-bold mb-4">{step.title}</h3>
                        <p className="text-muted-foreground">{step.desc}</p>
                      </div>
                    </div>

                    {/* Center Icon */}
                    <div className="absolute left-0 md:left-1/2 -translate-x-1/2 md:translate-x-[-50%] w-16 h-16 rounded-full bg-background border-4 border-background shadow-lg shadow-primary/20 flex items-center justify-center z-10 hidden md:flex">
                       <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                         <step.icon className="w-5 h-5 text-primary" />
                       </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
