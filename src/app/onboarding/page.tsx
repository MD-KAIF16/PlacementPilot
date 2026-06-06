"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { completeOnboarding } from "@/app/actions/onboarding";

export default function OnboardingPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    college: "",
    branch: "",
    graduationYear: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const data = new FormData(e.currentTarget);
      const res = await completeOnboarding(data);
      
      if (res?.error) {
        toast.error(res.error);
        if (res.details) {
          Object.values(res.details).forEach((msgs: any) => {
            msgs.forEach((msg: string) => toast.error(msg));
          });
        }
      } else {
        toast.success("Welcome aboard!");
        router.push("/dashboard");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/20 via-background to-background" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md space-y-8 glass-card p-10 rounded-3xl relative z-10"
      >
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-white/60">Complete Your Profile</h1>
          <p className="text-muted-foreground">Tell us a bit more about your academic background to personalize your experience.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="college">College Name</Label>
            <Input id="college" name="college" placeholder="Engineering Institute" required className="bg-white/5 border-white/10" value={formData.college} onChange={handleChange} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="branch">Branch</Label>
            <Input id="branch" name="branch" placeholder="Computer Science" required className="bg-white/5 border-white/10" value={formData.branch} onChange={handleChange} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="graduationYear">Graduation Year</Label>
            <Input id="graduationYear" name="graduationYear" type="number" min="2020" max="2030" placeholder="2026" required className="bg-white/5 border-white/10" value={formData.graduationYear} onChange={handleChange} />
          </div>

          <Button className="w-full h-12 text-md mt-4" type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : "Continue to Dashboard"}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
