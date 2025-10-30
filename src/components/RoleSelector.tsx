import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Stethoscope, Pill, User } from "lucide-react";

const roles = [
  {
    icon: <Stethoscope className="h-12 w-12" />,
    title: "Doctor",
    description: "Review medications, approve discharge summaries, and manage patient care.",
    color: "bg-primary-light text-primary",
  },
  {
    icon: <Pill className="h-12 w-12" />,
    title: "Pharmacist",
    description: "Verify prescriptions, check interactions, and provide medication counseling.",
    color: "bg-secondary-light text-secondary",
  },
  {
    icon: <User className="h-12 w-12" />,
    title: "Patient",
    description: "View discharge summary, get medication reminders, and track follow-ups.",
    color: "bg-accent/10 text-accent",
  },
];

interface RoleSelectorProps {
  onSelectRole: (role: string) => void;
}

export const RoleSelector = ({ onSelectRole }: RoleSelectorProps) => {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Select Your Role</h2>
        <p className="text-muted-foreground">
          Choose how you'll be using MedReconcile+
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {roles.map((role, index) => (
          <Card 
            key={index}
            className="hover:shadow-md transition-all duration-200 hover:-translate-y-1 cursor-pointer group"
            onClick={() => onSelectRole(role.title.toLowerCase())}
          >
            <CardContent className="p-6 space-y-4">
              <div className={`${role.color} w-16 h-16 rounded-xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform`}>
                {role.icon}
              </div>
              
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold">{role.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {role.description}
                </p>
              </div>

              <Button 
                variant="outline" 
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectRole(role.title.toLowerCase());
                }}
              >
                Continue as {role.title}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
