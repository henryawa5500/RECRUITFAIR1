export type Applicant = {
  id?: number
  name: string
  gender: "Male" | "Female" | "Other"
  qualification: "NCE" | "B.Ed" | "B.Sc" | "PGDE" | "M.Ed" | "M.Sc" | "PhD"
  experience: number
  subject: string
  state: string
  tribe: string
  religion: string
  selected: boolean
}

export type BiasAnalysisResult = {
  biasScore: number
  explanation: string
  selectedApplicants: Applicant[]
  biasFactors: {
    tribal: number
    gender: number
    religious: number
    qualification: number
    experience: number
  }
}
