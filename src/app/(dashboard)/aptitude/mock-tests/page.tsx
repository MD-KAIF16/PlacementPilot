import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import * as Icons from "lucide-react";

export const runtime = "nodejs";

export default async function MockTestsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const mockTests = await prisma.mockTest.findMany({
    orderBy: { durationMinutes: 'desc' }
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both pb-20">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/aptitude" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
          <Icons.ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Company Mock Tests
          </h1>
          <p className="text-muted-foreground mt-2">
            Simulate real examination environments to evaluate your placement readiness.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockTests.map((test: any) => (
          <div key={test.id} className="glass-card p-6 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-primary/50 transition-colors">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                <Icons.Building2 className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-1">{test.company}</h3>
              <p className="text-sm text-muted-foreground line-clamp-1">{test.title}</p>
              
              <div className="flex items-center gap-4 mt-6">
                <div className="flex items-center text-sm text-white/70">
                  <Icons.Clock className="w-4 h-4 mr-1.5 text-primary" />
                  {test.durationMinutes} mins
                </div>
                <div className="w-1 h-1 rounded-full bg-white/20" />
                <div className="flex items-center text-sm text-white/70">
                  <Icons.HelpCircle className="w-4 h-4 mr-1.5 text-blue-400" />
                  {test.totalQuestions} Qs
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="text-xs font-medium text-muted-foreground">Not Attempted</div>
                <button className="px-4 py-2 rounded-xl bg-primary/20 text-primary font-medium text-sm hover:bg-primary hover:text-white transition-colors flex items-center gap-2">
                  Start Test <Icons.Play className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
