import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md mx-auto">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-primary" />
          </div>
          <p className="text-6xl font-display font-black text-primary mb-4">404</p>
          <h1 className="text-2xl font-display font-bold text-foreground mb-3">Page Not Found</h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link href="/">
            <Button variant="glow" size="lg">Back to Home</Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
