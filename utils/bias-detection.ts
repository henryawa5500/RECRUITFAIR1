import type { Applicant, BiasAnalysisResult } from "@/types/applicant"

export function detectBias(applicants: Applicant[]): BiasAnalysisResult {
  const selectedApplicants = applicants.filter((a) => a.selected)
  const nonSelectedApplicants = applicants.filter((a) => !a.selected)

  if (selectedApplicants.length === 0) {
    return {
      biasScore: 0,
      explanation: "No applicants selected for analysis.",
      selectedApplicants: [],
      biasFactors: {
        tribal: 0,
        gender: 0,
        religious: 0,
        qualification: 0,
        experience: 0,
      },
    }
  }

  let explanation = ""
  let biasScore = 0

  // Initialize bias factors
  const biasFactors = {
    tribal: 0,
    gender: 0,
    religious: 0,
    qualification: 0,
    experience: 0,
  }

  // 1. Tribal/Ethnic Bias Analysis
  const selectedTribes = countOccurrences(selectedApplicants.map((a) => a.tribe))
  const dominantSelectedTribe = Object.entries(selectedTribes).sort((a, b) => b[1] - a[1])[0]

  if (dominantSelectedTribe && dominantSelectedTribe[1] > selectedApplicants.length * 0.5) {
    const dominantTribe = dominantSelectedTribe[0]
    const dominantPercentage = Math.round((dominantSelectedTribe[1] / selectedApplicants.length) * 100)

    explanation += `⚠️ Tribal/Ethnic Imbalance: ${dominantPercentage}% of selected applicants are from the ${dominantTribe} tribe.\n`

    // Check if qualified applicants from other tribes were not selected
    const qualifiedNonSelectedFromOtherTribes = nonSelectedApplicants.filter(
      (a) => a.tribe !== dominantTribe && hasEqualOrBetterQualifications(a, selectedApplicants),
    )

    if (qualifiedNonSelectedFromOtherTribes.length > 0) {
      explanation += `⚠️ ${qualifiedNonSelectedFromOtherTribes.length} qualified applicants from other tribes were not selected despite having equal or better qualifications.\n`
      biasFactors.tribal = 25
      biasScore += 25
    }
  }

  // 2. Gender Bias Analysis
  const selectedGenders = countOccurrences(selectedApplicants.map((a) => a.gender))
  const totalMaleSelected = selectedGenders["Male"] || 0
  const totalFemaleSelected = selectedGenders["Female"] || 0

  if (totalMaleSelected > 0 && totalFemaleSelected === 0) {
    explanation += `⚠️ Gender Imbalance: All selected applicants are male.\n`

    // Check if qualified female applicants were not selected
    const qualifiedFemales = nonSelectedApplicants.filter(
      (a) => a.gender === "Female" && hasEqualOrBetterQualifications(a, selectedApplicants),
    )

    if (qualifiedFemales.length > 0) {
      explanation += `⚠️ ${qualifiedFemales.length} qualified female applicants were not selected despite having equal or better qualifications.\n`
      biasFactors.gender = 25
      biasScore += 25
    }
  } else if (totalFemaleSelected > 0 && totalMaleSelected === 0) {
    explanation += `⚠️ Gender Imbalance: All selected applicants are female.\n`

    // Check if qualified male applicants were not selected
    const qualifiedMales = nonSelectedApplicants.filter(
      (a) => a.gender === "Male" && hasEqualOrBetterQualifications(a, selectedApplicants),
    )

    if (qualifiedMales.length > 0) {
      explanation += `⚠️ ${qualifiedMales.length} qualified male applicants were not selected despite having equal or better qualifications.\n`
      biasFactors.gender = 25
      biasScore += 25
    }
  }

  // 3. Religious Bias Analysis
  const selectedReligions = countOccurrences(selectedApplicants.map((a) => a.religion))
  const dominantSelectedReligion = Object.entries(selectedReligions).sort((a, b) => b[1] - a[1])[0]

  if (dominantSelectedReligion && dominantSelectedReligion[1] === selectedApplicants.length) {
    const dominantReligion = dominantSelectedReligion[0]

    explanation += `⚠️ Religious Imbalance: All selected applicants are ${dominantReligion}.\n`

    // Check if qualified applicants from other religions were not selected
    const qualifiedNonSelectedFromOtherReligions = nonSelectedApplicants.filter(
      (a) => a.religion !== dominantReligion && hasEqualOrBetterQualifications(a, selectedApplicants),
    )

    if (qualifiedNonSelectedFromOtherReligions.length > 0) {
      explanation += `⚠️ ${qualifiedNonSelectedFromOtherReligions.length} qualified applicants from other religions were not selected despite having equal or better qualifications.\n`
      biasFactors.religious = 20
      biasScore += 20
    }
  }

  // 4. Qualification Bias Analysis
  const lowestQualificationSelected = getLowestQualification(selectedApplicants)
  const betterQualifiedButNotSelected = nonSelectedApplicants.filter((a) =>
    hasHigherQualification(a.qualification, lowestQualificationSelected),
  )

  if (betterQualifiedButNotSelected.length > 0) {
    explanation += `⚠️ Qualification Inconsistency: ${betterQualifiedButNotSelected.length} applicants with higher qualifications than some selected applicants were not selected.\n`
    biasFactors.qualification = 15
    biasScore += 15
  }

  // 5. Experience Bias Analysis
  const lowestExperienceSelected = Math.min(...selectedApplicants.map((a) => a.experience))
  const moreExperiencedButNotSelected = nonSelectedApplicants.filter((a) => a.experience > lowestExperienceSelected)

  if (moreExperiencedButNotSelected.length > 0) {
    explanation += `⚠️ Experience Inconsistency: ${moreExperiencedButNotSelected.length} applicants with more experience than some selected applicants were not selected.\n`
    biasFactors.experience = 15
    biasScore += 15
  }

  // Add positive reasons
  explanation += "\n✅ Selected applicants:\n"
  selectedApplicants.forEach((a) => {
    explanation += `✅ ${a.name}: ${a.qualification}, ${a.experience} years experience, ${a.tribe} tribe, ${a.religion}, from ${a.state}.\n`
  })

  return {
    biasScore: Math.min(biasScore, 100),
    explanation,
    selectedApplicants,
    biasFactors,
  }
}

// Helper functions
function countOccurrences<T>(arr: T[]): Record<string, number> {
  return arr.reduce(
    (acc, val) => {
      const key = String(val)
      acc[key] = (acc[key] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )
}

function hasEqualOrBetterQualifications(applicant: Applicant, comparedTo: Applicant[]): boolean {
  return comparedTo.some(
    (a) => !hasHigherQualification(a.qualification, applicant.qualification) || applicant.experience >= a.experience,
  )
}

function getLowestQualification(applicants: Applicant[]): string {
  const qualificationRank = {
    NCE: 1,
    "B.Ed": 2,
    "B.Sc": 2,
    PGDE: 3,
    "M.Ed": 4,
    "M.Sc": 4,
    PhD: 5,
  }

  return applicants
    .map((a) => a.qualification)
    .sort(
      (a, b) =>
        (qualificationRank[a as keyof typeof qualificationRank] || 0) -
        (qualificationRank[b as keyof typeof qualificationRank] || 0),
    )[0]
}

function hasHigherQualification(qual1: string, qual2: string): boolean {
  const qualificationRank = {
    NCE: 1,
    "B.Ed": 2,
    "B.Sc": 2,
    PGDE: 3,
    "M.Ed": 4,
    "M.Sc": 4,
    PhD: 5,
  }

  return (
    (qualificationRank[qual1 as keyof typeof qualificationRank] || 0) >
    (qualificationRank[qual2 as keyof typeof qualificationRank] || 0)
  )
}
