import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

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

const budgetRanges = [
  "<$10k",
  "$10k - $25k",
  "$25k - $50k",
  "$50k - $100k",
  "$100k+"
];

export default function GetQuote() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string>("");

  const toggleService = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) 
        ? prev.filter(s => s !== service)
        : [...prev, service]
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
    // Mock submission
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Quote Request Received!",
        description: "An engineer will review your requirements and reach out shortly.",
      });
      (e.target as HTMLFormElement).reset();
      setSelectedServices([]);
      setSelectedBudget("");
    }, 2000);
  };

  return (
    <Layout>
      <section className="py-20 bg-muted/20 border-b border-border">
        <div className="max-w-3xl mx-auto px-4 text-center">
           <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Start Your Project</h1>
           <p className="text-lg text-muted-foreground">Fill out the form below to give us an idea of what you're looking for, and we'll provide a detailed technical proposal and estimate.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit} 
            className="space-y-12"
          >
            
            {/* Step 1: Services */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">1</span>
                What do you need help with?
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {servicesList.map(service => (
                  <div 
                    key={service}
                    onClick={() => toggleService(service)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedServices.includes(service) 
                        ? "border-primary bg-primary/5 text-primary font-medium" 
                        : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    {service}
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Budget */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">2</span>
                Estimated Budget
              </h3>
              <div className="flex flex-wrap gap-4">
                {budgetRanges.map(budget => (
                  <div 
                    key={budget}
                    onClick={() => setSelectedBudget(budget)}
                    className={`px-6 py-3 rounded-full border-2 cursor-pointer transition-all ${
                      selectedBudget === budget 
                        ? "border-primary bg-primary/5 text-primary font-medium" 
                        : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    {budget}
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Details */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">3</span>
                Project Details
              </h3>
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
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
                  <label className="text-sm font-medium">Company Name</label>
                  <Input placeholder="Your Company" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Project Overview *</label>
                  <Textarea 
                    required 
                    placeholder="Describe your project goals, features, and timeline..." 
                    className="min-h-[200px]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <Button type="submit" size="lg" className="w-full sm:w-auto px-12" disabled={loading}>
                {loading ? "Submitting Request..." : "Request Quote"}
              </Button>
              <p className="text-sm text-muted-foreground mt-4">
                By submitting, you agree to our privacy policy. Your information is kept strictly confidential.
              </p>
            </div>

          </motion.form>
        </div>
      </section>
    </Layout>
  );
}
