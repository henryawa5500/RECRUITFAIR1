"use server"

import { saveBiasCheck } from "@/lib/database"
import type { Applicant, BiasAnalysisResult } from "@/types/applicant"

export async function saveBiasCheckAction(
  title: string,
  description: string | null,
  applicants: Applicant[],
  biasAnalysis: BiasAnalysisResult,
  aiAnalysis: any | null,
) {
  return await saveBiasCheck(title, description, applicants, biasAnalysis, aiAnalysis)
}
