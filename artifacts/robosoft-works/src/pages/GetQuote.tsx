import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, FileText, Rocket } from "lucide-react";

const servicesList = [
  "Custom Software Development",
  "Web Application",
  "Mobile App (iOS/Android)",
  "AI Integration / LLMs",
  "UI/UX Design",
  "Workflow Automation",
  "SEO & GEO",
  "Other"
];

const budgetRanges = ["<$10k", "$10k – $25k", "$25k – $50k", "$50k – $100k", "$100k+"];

const nextSteps = [
  { icon: FileText, title: "We review your request", desc: "Our team reads every submission carefully." },
  { icon: Clock, title: "Proposal in 48 hrs", desc: "A detailed technical scope & estimate." },
  { icon: CheckCircle2, title: "Discovery call", desc: "We align on goals, timeline, and team fit." },
  { icon: Rocket, title: "Kickoff", desc: "Sprint planning begins and we start building." },
];

export default function GetQuote() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string>("");

  const toggleService = (service: string) => {
    setSelectedServices(prev =>
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      toast({ title: "Error", description: "Please select at least one service.", variant: "destructive" });
      return;
    }
    if (!selectedBudget) {
      toast({ title: "Error", description: "Please select a budget range.", variant: "destructive" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Quote Request Received!", description: "An engineer will review your requirements and reach out shortly." });
      (e.target as HTMLFormElement).reset();
      setSelectedServices([]);
      setSelectedBudget("");
    }, 2000);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/15 blur-[140px] rounded-full" />
        </div>
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              FREE PROPOSAL
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight mb-5">
              Start Your <span className="text-gradient">Project</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Fill out the form below and we'll send you a detailed technical proposal and estimate within 48 hours — completely free.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Body */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-12 items-start">

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="space-y-10 bg-card border border-border rounded-3xl p-8 md:p-10 shadow-xl shadow-black/10"
            >
              {/* Step 1 */}
              <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold shrink-0">1</span>
                  What do you need help with?
                  <span className="text-sm text-muted-foreground font-normal ml-1">(Select all that apply)</span>
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {servicesList.map(service => (
                    <div
                      key={service}
                      onClick={() => toggleService(service)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center gap-3 ${
                        selectedServices.includes(service)
                          ? "border-primary bg-primary/8 text-primary font-semibold shadow-sm shadow-primary/10"
                          : "border-border bg-muted/30 hover:border-primary/40 hover:bg-muted/60"
                      }`}
                    >
                      {selectedServices.includes(service) && (
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-primary" />
                      )}
                      <span className="text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 2 */}
              <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold shrink-0">2</span>
                  Estimated Budget
                </h3>
                <div className="flex flex-wrap gap-3">
                  {budgetRanges.map(budget => (
                    <div
                      key={budget}
                      onClick={() => setSelectedBudget(budget)}
                      className={`px-6 py-3 rounded-full border-2 cursor-pointer transition-all duration-200 text-sm font-medium ${
                        selectedBudget === budget
                          ? "border-primary bg-primary/8 text-primary shadow-sm shadow-primary/10"
                          : "border-border bg-muted/30 hover:border-primary/40"
                      }`}
                    >
                      {budget}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 3 */}
              <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold shrink-0">3</span>
                  Project Details
                </h3>
                <div className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Full Name *</label>
                      <Input required placeholder="Jane Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Work Email *</label>
                      <Input required type="email" placeholder="jane@company.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Company Name <span className="text-muted-foreground">(Optional)</span></label>
                    <Input placeholder="Your Company" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Project Overview *</label>
                    <Textarea
                      required
                      placeholder="Describe your project goals, key features, and timeline..."
                      className="min-h-[180px]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button type="submit" size="lg" variant="glow" className="w-full sm:w-auto px-12 text-base" disabled={loading}>
                  {loading ? "Submitting Request..." : "Request Free Quote"}
                </Button>
                <p className="text-xs text-muted-foreground mt-4">
                  By submitting, you agree to our <a href="/privacy-policy" className="underline hover:text-primary">privacy policy</a>. Your information is kept strictly confidential.
                </p>
              </div>
            </motion.form>

            {/* Sidebar — What happens next */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="lg:sticky lg:top-28 space-y-6"
            >
              <div className="bg-card border border-border rounded-2xl p-6">
                <h4 className="font-display font-bold text-lg mb-6">What happens next?</h4>
                <div className="space-y-6">
                  {nextSteps.map(({ icon: Icon, title, desc }, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6">
                <p className="text-sm font-semibold text-primary mb-1">100% Free Proposal</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  No commitment required. We'll send a full technical breakdown so you can make an informed decision.
                </p>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Prefer to talk?</p>
                <a
                  href="tel:+923390001381"
                  className="flex items-center gap-3 text-sm font-medium hover:text-primary transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-primary text-xs">📞</span>
                  </div>
                  +92 339 000 1381
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
