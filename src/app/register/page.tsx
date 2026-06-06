"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowRight, Code2, Brain, Briefcase } from "lucide-react";

import { registerUser } from "@/app/actions/auth";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    branch: "",
    graduationYear: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const data = new FormData(e.currentTarget);
      const res = await registerUser(data);
      
      if (res?.error) {
        toast.error(res.error);
        if (res.details) {
          Object.values(res.details).forEach((msgs: any) => {
            msgs.forEach((msg: string) => toast.error(msg));
          });
        }
      } else {
        toast.success("Account created successfully!");
        const loginRes = await signIn("credentials", {
          redirect: false,
          email: formData.email,
          password: formData.password,
        });
        if (loginRes?.ok) {
          router.push("/dashboard");
        } else {
          router.push("/login");
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#050505]">
      <div className="flex items-center justify-center p-8 relative z-10 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md space-y-6 my-8"
        >
          <div className="space-y-2 text-center lg:text-left">
            <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
            <p className="text-muted-foreground">Start your placement preparation journey today.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="John Doe" required className="bg-white/5 border-white/10" value={formData.name} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="m@example.com" required className="bg-white/5 border-white/10" value={formData.email} onChange={handleChange} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required className="bg-white/5 border-white/10" value={formData.password} onChange={handleChange} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="college">College Name</Label>
              <Input id="college" name="college" placeholder="Engineering Institute" required className="bg-white/5 border-white/10" value={formData.college} onChange={handleChange} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="branch">Branch</Label>
                <Input id="branch" name="branch" placeholder="Computer Science" required className="bg-white/5 border-white/10" value={formData.branch} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="graduationYear">Graduation Year</Label>
                <Input id="graduationYear" name="graduationYear" type="number" min="2020" max="2030" placeholder="2026" required className="bg-white/5 border-white/10" value={formData.graduationYear} onChange={handleChange} />
              </div>
            </div>

            <Button className="w-full h-12 text-md mt-6" type="submit" disabled={isLoading}>
              {isLoading ? "Creating account..." : "Sign up"}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>

      <div className="hidden lg:flex relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/20 via-background to-background" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 p-12 max-w-lg glass-card rounded-3xl mx-8"
        >
          <div className="mb-8">
            <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/60">
              Your dream job awaits.
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to crack top product companies in one unified platform.
            </p>
          </div>
          
          <div className="space-y-4">
            <motion.div whileHover={{ x: 10 }} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 transition-colors hover:bg-white/10">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <Briefcase size={24} />
                </div>
                <div>
                  <div className="font-semibold text-white/90 text-lg">Smart Resume Builder</div>
                  <div className="text-sm text-muted-foreground">ATS-friendly templates & AI reviews</div>
                </div>
            </motion.div>
            <motion.div whileHover={{ x: 10 }} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 transition-colors hover:bg-white/10">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <Brain size={24} />
                </div>
                <div>
                  <div className="font-semibold text-white/90 text-lg">Personalized Roadmap</div>
                  <div className="text-sm text-muted-foreground">Adaptive learning paths based on your goals</div>
                </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
