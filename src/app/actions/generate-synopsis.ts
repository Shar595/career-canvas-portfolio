"use server";

import { generateProjectSynopsis } from "@/ai/flows/generate-project-synopsis-flow";
import { z } from "zod";

const synopsisSchema = z.object({
  projectDescription: z.string(),
});

export async function generateSynopsisAction(input: {
  projectDescription: string;
}) {
  const validation = synopsisSchema.safeParse(input);
  if (!validation.success) {
    throw new Error("Invalid input");
  }

  try {
    const result = await generateProjectSynopsis({
      projectDescription: validation.data.projectDescription,
    });
    return result;
  } catch (error) {
    console.error("Error generating synopsis:", error);
    return { error: "Failed to generate synopsis. Please try again later." };
  }
}
