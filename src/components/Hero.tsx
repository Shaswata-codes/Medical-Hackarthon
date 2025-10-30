import { Button } from "@/components/ui/button";
import { Shield, Stethoscope, FileText, Languages } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <div className="relative pt-32 pb-20 px-4">
      <div className="container mx-auto">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <div className="space-y-4 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Safe Discharge,{" "}
              <span className="bg-gradient-hero bg-clip-text text-transparent">
                Better Outcomes
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              AI-powered medication reconciliation that detects conflicts, generates multilingual summaries, 
              and enhances patient safety during hospital discharge.
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 pt-4">
            <Link to="/auth">
              <Button variant="hero" size="lg">
                Start Reconciling
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              Watch Demo
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-3xl mx-auto">
            <FeatureCard
              icon={<Shield className="h-8 w-8" />}
              title="AI Safety Checks"
              color="primary"
            />
            <FeatureCard
              icon={<Stethoscope className="h-8 w-8" />}
              title="Clinical Alerts"
              color="secondary"
            />
            <FeatureCard
              icon={<FileText className="h-8 w-8" />}
              title="Smart Summaries"
              color="success"
            />
            <FeatureCard
              icon={<Languages className="h-8 w-8" />}
              title="Multilingual"
              color="accent"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ 
  icon, 
  title, 
  color 
}: { 
  icon: React.ReactNode; 
  title: string; 
  color: "primary" | "secondary" | "success" | "accent";
}) => {
  const colorClasses = {
    primary: "bg-primary-light text-primary",
    secondary: "bg-secondary-light text-secondary",
    success: "bg-success/10 text-success",
    accent: "bg-accent/10 text-accent",
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-border">
      <div className={`${colorClasses[color]} w-12 h-12 rounded-lg flex items-center justify-center mb-3 mx-auto`}>
        {icon}
      </div>
      <h3 className="font-semibold text-sm">{title}</h3>
    </div>
  );
};
