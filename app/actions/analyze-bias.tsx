"use server"

import OpenAI from "openai"
import type { Applicant } from "@/types/applicant"

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!, // Ensure this key is set in your environment
})

export async function analyzeSelectionBias(
  selectedApplicants: Applicant[],
  nonSelectedApplicants: Applicant[],
): Promise<{ success: boolean; analysis?: any; error?: string }> {
  try {
    // Format applicants into readable lines
    const selectedApplicantsText = selectedApplicants
      .map(
        (a) =>
          `- ${a.name}: ${a.gender}, ${a.tribe} tribe, ${a.religion}, ${a.qualification}, ${a.experience} years experience, ${a.subject}, from ${a.state}`
      )
      .join("\n")

    const nonSelectedApplicantsText = nonSelectedApplicants
      .map(
        (a) =>
          `- ${a.name}: ${a.gender}, ${a.tribe} tribe, ${a.religion}, ${a.qualification}, ${a.experience} years experience, ${a.subject}, from ${a.state}`
      )
      .join("\n")

    // Define the prompt
    const prompt = `
You are an expert in bias detection in hiring and selection processes, with specific knowledge of Nigerian educational context.

I need you to analyze a selection of teacher applicants for potential bias based on gender, tribe, religion, qualification, and experience.

SELECTED APPLICANTS:
${selectedApplicantsText}

NON-SELECTED APPLICANTS:
${nonSelectedApplicantsText}

Please analyze if there appears to be any bias in the selection based on:
1. Gender bias
2. Tribal bias (ethnicity)
3. Religious bias
4. Qualification bias
5. Experience bias

Provide your analysis in the following JSON format:
{
  "summary": "A concise summary of your overall bias analysis",
  "biasDetected": true/false,
  "biasFactors": {
    "gender": {
      "detected": true/false,
      "explanation": "Explanation of any gender bias detected"
    },
    "tribal": {
      "detected": true/false,
      "explanation": "Explanation of any tribal/ethnic bias detected"
    },
    "religious": {
      "detected": true/false,
      "explanation": "Explanation of any religious bias detected"
    },
    "qualification": {
      "detected": true/false,
      "explanation": "Explanation of any qualification bias detected"
    },
    "experience": {
      "detected": true/false,
      "explanation": "Explanation of any experience bias detected"
    }
  },
  "recommendations": [
    "Recommendation 1",
    "Recommendation 2",
    "Recommendation 3"
  ]
}

IMPORTANT: Your response must be ONLY the JSON object, with no additional text before or after.
`

    // Call the OpenAI API using chat completion
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // Make sure this is available under your free plan
      messages: [
        {
          role: "system",
          content: "You are an expert in bias detection.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    })

    const text = completion.choices[0].message.content ?? ""
    console.log("Raw AI response:", text)

    // Clean and parse the response
    let analysis
    try {
      const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim()
      analysis = JSON.parse(cleanedText)
    } catch (parseError) {
      const match = text.match(/\{[\s\S]*\}/)
      if (match) {
        try {
          analysis = JSON.parse(match[0])
        } catch {
          return {
            success: false,
            error: "Failed to extract JSON from AI response.",
          }
        }
      } else {
        return {
          success: false,
          error: "AI response was not in valid JSON format.",
        }
      }
    }

    return {
      success: true,
      analysis,
    }
  } catch (error) {
    console.error("Error in analyzeSelectionBias:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred.",
    }
  }
}
