import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send, Twitter, Linkedin, Github, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Contact() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Message Sent!",
        description: "We've received your message and will get back to you within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] bg-purple-700/15 blur-[100px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              GET IN TOUCH
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight mb-5">
              Let's Build Something <span className="text-gradient">Together</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
              Have a project in mind or just want to say hello? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">

            {/* Left — Info */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>

              {/* Response badge */}
              <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium px-4 py-2 rounded-full mb-10">
                <Clock className="w-4 h-4" />
                We typically reply within 4–8 hours
              </div>

              <div className="space-y-6 mb-12">
                {[
                  {
                    icon: Mail,
                    label: "Email Us",
                    primary: "robosoftworks.iot@gmail.com",
                    href: "mailto:robosoftworks.iot@gmail.com",
                    note: null,
                  },
                  {
                    icon: Phone,
                    label: "Call Us",
                    primary: "+92 339 000 1381",
                    href: "tel:+923390001381",
                    note: "Mon–Sat, 9am–6pm PKT",
                  },
                  {
                    icon: MapPin,
                    label: "Visit Us",
                    primary: "Office No. 04, Galaxy Arcade, G-11 Markaz, Islamabad, Pakistan",
                    href: null,
                    note: null,
                  },
                ].map(({ icon: Icon, label, primary, href, note }) => (
                  <div key={label} className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card/50 hover:border-primary/30 hover:bg-card transition-all duration-200">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
                      {href ? (
                        <a href={href} className="font-medium hover:text-primary transition-colors">{primary}</a>
                      ) : (
                        <p className="font-medium">{primary}</p>
                      )}
                      {note && <p className="text-sm text-muted-foreground mt-0.5">{note}</p>}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div>
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { icon: Twitter, label: "Twitter", href: "#" },
                    { icon: Linkedin, label: "LinkedIn", href: "#" },
                    { icon: Github, label: "GitHub", href: "#" },
                  ].map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-11 h-11 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-200"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right — Form */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <div className="bg-card border border-border p-8 md:p-10 rounded-3xl shadow-xl shadow-black/20">
                <h3 className="text-2xl font-display font-bold mb-2">Send a Message</h3>
                <p className="text-muted-foreground text-sm mb-8">Fill in the form and we'll be in touch shortly.</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">First Name</label>
                      <Input required placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Last Name</label>
                      <Input required placeholder="Doe" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <Input required type="email" placeholder="john@company.com" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Company <span className="text-muted-foreground">(Optional)</span></label>
                    <Input placeholder="Acme Inc." />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Message</label>
                    <Textarea required placeholder="How can we help you?" className="min-h-[140px]" />
                  </div>

                  <Button type="submit" size="lg" className="w-full" variant="glow" disabled={loading}>
                    {loading ? "Sending..." : (
                      <span className="flex items-center gap-2">Send Message <Send className="w-4 h-4" /></span>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
