"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  college: z.string().min(2, "College name is required"),
  branch: z.string().min(2, "Branch is required"),
  graduationYear: z.coerce.number().min(2020).max(2030),
});

export async function registerUser(formData: FormData) {
  try {
    const rawData = Object.fromEntries(formData.entries());
    const validatedData = registerSchema.safeParse(rawData);

    if (!validatedData.success) {
      return { 
        error: "Validation failed", 
        details: validatedData.error.flatten().fieldErrors 
      };
    }

    const { name, email, password, college, branch, graduationYear } = validatedData.data;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { error: "User with this email already exists" };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user with default relations
    const user = await prisma.user.create({
      data: {
        name,
        email,
        hashedPassword,
        college,
        branch,
        graduationYear,
        onboardingCompleted: true,
        profileStats: {
          create: {}
        },
        settings: {
          create: {}
        },
        progress: {
          create: {}
        },
        dashboardActivity: {
          create: {
            activityType: "ACCOUNT_CREATED",
            description: "Welcome to PlacementPilot! Your journey begins here."
          }
        }
      },
    });

    return { success: true };
  } catch (error: any) {
    console.error("Registration error:", error);
    return { error: "An unexpected error occurred during registration." };
  }
}
