"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const onboardingSchema = z.object({
  college: z.string().min(2, "College name is required"),
  branch: z.string().min(2, "Branch is required"),
  graduationYear: z.coerce.number().min(2020).max(2030),
});

export async function completeOnboarding(formData: FormData) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return { error: "Not authenticated" };
    }

    const rawData = Object.fromEntries(formData.entries());
    const validatedData = onboardingSchema.safeParse(rawData);

    if (!validatedData.success) {
      return { 
        error: "Validation failed", 
        details: validatedData.error.flatten().fieldErrors 
      };
    }

    const { college, branch, graduationYear } = validatedData.data;

    await prisma.user.update({
      where: { id: (session.user as any).id },
      data: {
        college,
        branch,
        graduationYear,
        onboardingCompleted: true,
        // Since Google OAuth creates a user without relations by default,
        // we make sure to create the default profile stats if they don't exist
        profileStats: {
          connectOrCreate: {
            where: { userId: (session.user as any).id },
            create: {}
          }
        },
        settings: {
          connectOrCreate: {
            where: { userId: (session.user as any).id },
            create: {}
          }
        },
        progress: {
          connectOrCreate: {
            where: { userId: (session.user as any).id },
            create: {}
          }
        },
        dashboardActivity: {
          create: {
            activityType: "ONBOARDING_COMPLETED",
            description: "Completed profile onboarding."
          }
        }
      },
    });

    return { success: true };
  } catch (error: any) {
    console.error("Onboarding error:", error);
    return { error: "An unexpected error occurred during onboarding." };
  }
}
