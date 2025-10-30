import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Activity, 
  Upload, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-hero p-2 rounded-lg">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, Dr. Smith</p>
            </div>
          </div>
          
          <Button variant="hero">
            <Upload className="mr-2 h-4 w-4" />
            Upload Prescription
          </Button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <StatCard
            title="Active Cases"
            value="24"
            icon={<FileText className="h-5 w-5" />}
            variant="default"
          />
          <StatCard
            title="Pending Review"
            value="8"
            icon={<Clock className="h-5 w-5" />}
            variant="warning"
          />
          <StatCard
            title="Alerts"
            value="3"
            icon={<AlertTriangle className="h-5 w-5" />}
            variant="danger"
          />
          <StatCard
            title="Completed"
            value="156"
            icon={<CheckCircle className="h-5 w-5" />}
            variant="success"
          />
        </div>

        {/* Recent Cases */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Medication Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <CaseCard key={i} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const StatCard = ({ 
  title, 
  value, 
  icon, 
  variant 
}: { 
  title: string; 
  value: string; 
  icon: React.ReactNode;
  variant: "default" | "success" | "warning" | "danger";
}) => {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
          <Badge variant={variant} className="h-10 w-10 rounded-lg flex items-center justify-center">
            {icon}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

const CaseCard = () => {
  return (
    <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:shadow-sm transition-shadow">
      <div className="flex items-center gap-4">
        <div className="bg-primary-light p-3 rounded-lg text-primary">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold">Patient #12345</p>
          <p className="text-sm text-muted-foreground">Discharge scheduled for tomorrow</p>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <Badge variant="warning">2 Conflicts</Badge>
        <Button variant="outline" size="sm">Review</Button>
      </div>
    </div>
  );
};

export default Dashboard;
