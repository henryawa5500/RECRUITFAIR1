import { createClient } from "@supabase/supabase-js";
import type { Applicant, BiasAnalysisResult } from "@/types/applicant";

// Create a server-side Supabase client
const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export type SavedBiasCheck = {
  id: string;
  title: string;
  description: string | null;
  created_at: string;
  applicant_count: number;
  selected_count: number;
  bias_score: number;
};

export type BiasCheckDetail = {
  id: string;
  title: string;
  description: string | null;
  created_at: string;
  bias_score: number;
  explanation: string | null;
  tribal_bias_score: number | null;
  gender_bias_score: number | null;
  religious_bias_score: number | null;
  qualification_bias_score: number | null;
  experience_bias_score: number | null;
  ai_analysis: any | null;
  applicants: {
    id: string;
    name: string;
    gender: string;
    qualification: string;
    experience: number;
    subject: string;
    state: string;
    tribe: string;
    religion: string;
    selected: boolean;
  }[];
};

// Save a bias check and its results to the database
export async function saveBiasCheck(
  title: string,
  description: string | null,
  applicants: Applicant[],
  biasAnalysis: BiasAnalysisResult,
  aiAnalysis: any | null,
) {
  try {
    const { data: biasCheckData, error: biasCheckError } = await supabase
      .from("bias_checks")
      .insert({
        title,
        description,
      })
      .select("id")
      .single();

    if (biasCheckError) throw biasCheckError;
    const biasCheckId = biasCheckData.id;

    const applicantPromises = applicants.map(async (applicant) => {
      const { data: applicantData, error: applicantError } = await supabase
        .from("applicants")
        .insert({
          name: applicant.name,
          gender: applicant.gender,
          qualification: applicant.qualification,
          experience: applicant.experience,
          subject: applicant.subject,
          state: applicant.state,
          tribe: applicant.tribe,
          religion: applicant.religion,
        })
        .select("id")
        .single();

      if (applicantError) throw applicantError;

      const { error: linkError } = await supabase.from("bias_check_applicants").insert({
        bias_check_id: biasCheckId,
        applicant_id: applicantData.id,
        selected: applicant.selected,
      });

      if (linkError) throw linkError;

      return applicantData.id;
    });

    await Promise.all(applicantPromises);

    // Ensure bias scores are valid numbers
    const biasScore = Number(biasAnalysis.biasScore);
    const tribalScore = Number(biasAnalysis.biasFactors.tribal);
    const genderScore = Number(biasAnalysis.biasFactors.gender);
    const religiousScore = Number(biasAnalysis.biasFactors.religious);
    const qualificationScore = Number(biasAnalysis.biasFactors.qualification);
    const experienceScore = Number(biasAnalysis.biasFactors.experience);

    console.log("→ [Debug] biasScore to save:", biasScore, typeof biasScore);

    const { data: resultData, error: resultError } = await supabase
      .from("bias_check_results")
      .insert({
        bias_check_id: biasCheckId,
        bias_score: biasScore,
        explanation: biasAnalysis.explanation,
        tribal_bias_score: tribalScore,
        gender_bias_score: genderScore,
        religious_bias_score: religiousScore,
        qualification_bias_score: qualificationScore,
        experience_bias_score: experienceScore,
        ai_analysis: aiAnalysis,
      })
      .select("bias_score")
      .single();

    if (resultError) throw resultError;

    console.log("→ [Debug] saved bias_score from Supabase:", resultData.bias_score);

    return { success: true, biasCheckId };
  } catch (error) {
    console.error("Error saving bias check:", error);
    return { success: false, error };
  }
}

// Get all bias checks with summary information
export async function getBiasChecks(): Promise<SavedBiasCheck[]> {
  try {
    const { data: biasChecks, error: biasChecksError } = await supabase
      .from("bias_checks")
      .select(`
        id,
        title,
        description,
        created_at
      `)
      .order("created_at", { ascending: false });

    if (biasChecksError) throw biasChecksError;

    const biasChecksWithCounts = await Promise.all(
      biasChecks.map(async (biasCheck) => {
        const { count: applicantCount, error: applicantCountError } = await supabase
          .from("bias_check_applicants")
          .select("*", { count: "exact", head: true })
          .eq("bias_check_id", biasCheck.id);

        if (applicantCountError) throw applicantCountError;

        const { count: selectedCount, error: selectedCountError } = await supabase
          .from("bias_check_applicants")
          .select("*", { count: "exact", head: true })
          .eq("bias_check_id", biasCheck.id)
          .eq("selected", true);

        if (selectedCountError) throw selectedCountError;

        const { data: biasResult, error: biasResultError } = await supabase
          .from("bias_check_results")
          .select("bias_score")
          .eq("bias_check_id", biasCheck.id)
          .single();

        if (biasResultError) throw biasResultError;

        return {
          ...biasCheck,
          applicant_count: applicantCount ?? 0,
          selected_count: selectedCount ?? 0,
          bias_score: typeof biasResult.bias_score === "number" ? biasResult.bias_score : Number(biasResult.bias_score) || 0,
        };
      })
    );

    return biasChecksWithCounts;
  } catch (error) {
    console.error("Error getting bias checks:", error);
    return [];
  }
}

// Get detailed information about a specific bias check
export async function getBiasCheckDetail(id: string): Promise<BiasCheckDetail | null> {
  try {
    const { data: biasCheck, error: biasCheckError } = await supabase
      .from("bias_checks")
      .select("id, title, description, created_at")
      .eq("id", id)
      .single();

    if (biasCheckError) throw biasCheckError;

    const { data: biasResult, error: biasResultError } = await supabase
      .from("bias_check_results")
      .select("*")
      .eq("bias_check_id", id)
      .single();

    if (biasResultError) throw biasResultError;

    const { data: biasCheckApplicants, error: applicantsError } = await supabase
      .from("bias_check_applicants")
      .select(`
        selected,
        applicants (
          id, name, gender, qualification, experience, subject, state, tribe, religion
        )
      `)
      .eq("bias_check_id", id);

    if (applicantsError) throw applicantsError;

    const applicants = biasCheckApplicants.map((bca) => ({
      ...bca.applicants,
      selected: bca.selected,
    }));

    return {
      ...biasCheck,
      ...biasResult,
      applicants,
    };
  } catch (error) {
    console.error("Error getting bias check detail:", error);
    return null;
  }
}
