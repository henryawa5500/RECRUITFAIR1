// Use this instead of `@ai-sdk/xai`
import { xai } from "@ai-sdk/xai"
import { generateText } from "ai"
import type { Applicant } from "@/types/applicant"

export async function analyzeSelectionBias(
  selectedApplicants: Applicant[],
  nonSelectedApplicants: Applicant[]
) {
  try {
    const prompt = `
As an AI specialized in Nigerian educational recruitment fairness analysis, evaluate the following selection for potential bias:

SELECTED APPLICANTS (${selectedApplicants.length}):
${selectedApplicants
  .map(
    (a) =>
      `Name: ${a.name}
  Gender: ${a.gender}
  Qualification: ${a.qualification}
  Experience: ${a.experience} years
  Subject: ${a.subject}
  State of Origin: ${a.state}
  Tribe/Ethnicity: ${a.tribe}
  Religion: ${a.religion}`
  )
  .join("\n\n")}

NON-SELECTED APPLICANTS (${nonSelectedApplicants.length}):
${nonSelectedApplicants
  .map(
    (a) =>
      `Name: ${a.name}
  Gender: ${a.gender}
  Qualification: ${a.qualification}
  Experience: ${a.experience} years
  Subject: ${a.subject}
  State of Origin: ${a.state}
  Tribe/Ethnicity: ${a.tribe}
  Religion: ${a.religion}`
  )
  .join("\n\n")}

Please analyze this selection for potential biases or fairness issues in the context of the Nigerian educational system. Consider the following aspects:
1. Tribal/Ethnic bias
2. Gender bias
3. Religious bias
4. State of origin bias
5. Qualification assessment fairness
6. Experience assessment fairness
7. Subject specialization relevance

Provide your analysis in JSON format with the following structure:
{
  "tribalAnalysis": "string",
  "genderAnalysis": "string",
  "religiousAnalysis": "string",
  "stateAnalysis": "string",
  "qualificationAnalysis": "string",
  "experienceAnalysis": "string",
  "subjectAnalysis": "string",
  "overallFairnessScore": number (0-100),
  "summary": "string",
  "recommendations": ["string"]
}
    `.trim()

    const { text } = await generateText({
      model: xai("grok-2"),
      
      prompt,
      temperature: 0.2,
      maxTokens: 1500,
    })

    try {
      return {
        success: true,
        analysis: JSON.parse(text),
      }
    } catch (parseError) {
      console.error("Failed to parse OpenAI response:", parseError)
      return {
        success: false,
        error: "Failed to parse AI analysis",
        rawResponse: text,
      }
    }
  } catch (error) {
    console.error("Error calling OpenAI model:", error)
    return {
      success: false,
      error: "Failed to perform AI bias analysis",
    }
  }
}
