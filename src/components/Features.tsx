import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Upload, 
  AlertTriangle, 
  FileCheck, 
  Bell,
  Calendar
} from "lucide-react";

const features = [
  {
    icon: <Brain className="h-8 w-8" />,
    title: "AI-Powered Reconciliation",
    description: "Automatically compare admission vs. discharge medications. Detect duplications, omissions, and dangerous drug interactions.",
    badge: "Core Feature",
    badgeVariant: "default" as const,
  },
  {
    icon: <Upload className="h-8 w-8" />,
    title: "Smart Prescription Upload",
    description: "Upload PDFs or images—AI extracts medicine names, doses, and timings automatically with OCR technology.",
    badge: "AI-Powered",
    badgeVariant: "secondary" as const,
  },
  {
    icon: <AlertTriangle className="h-8 w-8" />,
    title: "Safety Alerts & Warnings",
    description: "Highlight risky drug combinations and contraindications before discharge. Color-coded alerts for severity.",
    badge: "Critical",
    badgeVariant: "danger" as const,
  },
  {
    icon: <FileCheck className="h-8 w-8" />,
    title: "Multilingual Summaries",
    description: "Generate easy-to-read discharge summaries in multiple languages with medication timing charts and QR codes.",
    badge: "Patient-Friendly",
    badgeVariant: "success" as const,
  },
  {
    icon: <Bell className="h-8 w-8" />,
    title: "Smart Reminders",
    description: "Automated medication reminders and follow-up alerts. Patients stay on track with their treatment plan.",
    badge: "Engagement",
    badgeVariant: "warning" as const,
  },
  {
    icon: <Calendar className="h-8 w-8" />,
    title: "Follow-Up Tracking",
    description: "Interactive calendar with reminders for next visits, tests, and medication reviews. Never miss an appointment.",
    badge: "Continuity",
    badgeVariant: "secondary" as const,
  },
];

export const Features = () => {
  return (
    <div className="py-20 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Complete Medication{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Safety Platform
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to ensure safe, accurate medication reconciliation 
            and improve patient outcomes during discharge.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-border hover:shadow-md transition-all duration-200 hover:-translate-y-1"
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="bg-primary-light p-3 rounded-lg text-primary">
                    {feature.icon}
                  </div>
                  <Badge variant={feature.badgeVariant}>
                    {feature.badge}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
