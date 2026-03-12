import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Layout>
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <SectionHeader 
                badge="About Us"
                title="Engineering the future of digital business."
              />
              <div className="prose prose-lg dark:prose-invert text-muted-foreground">
                <p>
                  Founded with a vision to bridge the gap between complex engineering and elegant user experiences, RoboSoft Works has grown into a premier software development agency.
                </p>
                <p>
                  We believe that great software is the result of deep collaboration, rigorous process, and a passion for craftsmanship. Our team of senior engineers, designers, and strategists work as an extension of your company.
                </p>
                <p>
                  Whether we are modernizing legacy infrastructure or building a revolutionary AI-powered startup from scratch, our commitment remains the same: delivering excellence.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <img 
                src={`${import.meta.env.BASE_URL}images/agency-office.png`}
                alt="RoboSoft Works Office"
                className="rounded-3xl shadow-2xl border border-border w-full object-cover aspect-square md:aspect-auto"
              />
            </motion.div>
          </div>

          {/* Values */}
          <div className="mb-32">
            <h3 className="text-3xl font-display font-bold text-center mb-16">Our Core Values</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Technical Excellence", desc: "We write clean, scalable, and maintainable code. We never compromise on architecture." },
                { title: "Radical Transparency", desc: "No black boxes. You have full visibility into our process, progress, and challenges." },
                { title: "User-Centricity", desc: "Technology serves people. We design every feature with the end-user in mind." }
              ].map((val, i) => (
                <div key={i} className="p-8 rounded-2xl bg-muted/50 border border-border">
                  <div className="text-4xl font-display font-black text-primary/20 mb-4">0{i+1}</div>
                  <h4 className="text-xl font-bold mb-3">{val.title}</h4>
                  <p className="text-muted-foreground">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div>
            <SectionHeader 
              title="Leadership Team"
              align="center"
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Sarah Jenkins", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
                { name: "David Chen", role: "CTO", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
                { name: "Elena Rodriguez", role: "Head of Design", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80" },
                { name: "Marcus Johnson", role: "Lead Architect", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80" }
              ].map((member, i) => (
                <div key={i} className="group text-center">
                  <div className="relative mb-6 rounded-2xl overflow-hidden aspect-square border border-border">
                    <img 
                      src={member.img} 
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <h4 className="text-lg font-bold">{member.name}</h4>
                  <p className="text-sm text-primary">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </Layout>
  );
}
