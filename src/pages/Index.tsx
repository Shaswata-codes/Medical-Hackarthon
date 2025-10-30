import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      
      <footer className="bg-card border-t border-border py-12 px-4 mt-20">
        <div className="container mx-auto text-center text-muted-foreground">
          <p className="text-sm">
            © 2025 MedReconcile+. Enhancing patient safety through intelligent medication reconciliation.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
