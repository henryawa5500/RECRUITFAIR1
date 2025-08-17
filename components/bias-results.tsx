import type { BiasAnalysisResult } from "@/types/applicant"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, CheckCircle, Users } from "lucide-react"

type BiasResultsProps = {
  biasAnalysis: BiasAnalysisResult
}

export function BiasResults({ biasAnalysis }: BiasResultsProps) {
  const { biasScore, explanation, selectedApplicants, biasFactors } = biasAnalysis

  if (selectedApplicants.length === 0) return null

  const getBiasLevel = (score: number) => {
    if (score < 20) return { label: "Low", color: "bg-green-500" }
    if (score < 50) return { label: "Medium", color: "bg-yellow-500" }
    return { label: "High", color: "bg-red-500" }
  }

  const biasLevel = getBiasLevel(biasScore)

  // Split explanation into warnings and positives
  const lines = explanation.split("\n")
  const warnings = lines.filter((line) => line.startsWith("⚠️"))
  const positives = lines.filter((line) => line.startsWith("✅"))

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-xl flex items-center gap-2">
          <Users className="h-5 w-5" />
          Bias Detection Results
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <div className="text-sm font-medium">Overall Bias Score</div>
            <div className="text-sm font-medium">{biasScore}%</div>
          </div>
          <Progress value={biasScore} className="h-2" />
          <div className="mt-1 text-sm text-right">
            Bias Level:{" "}
            <span
              className={`font-medium ${
                biasLevel.label === "Low"
                  ? "text-green-600"
                  : biasLevel.label === "Medium"
                    ? "text-yellow-600"
                    : "text-red-600"
              }`}
            >
              {biasLevel.label}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mb-6">
          <BiasFactorCard title="Tribal" score={biasFactors.tribal} description="Bias based on tribe/ethnicity" />
          <BiasFactorCard title="Gender" score={biasFactors.gender} description="Bias based on gender" />
          <BiasFactorCard title="Religious" score={biasFactors.religious} description="Bias based on religion" />
          <BiasFactorCard
            title="Qualification"
            score={biasFactors.qualification}
            description="Bias in qualification assessment"
          />
          <BiasFactorCard
            title="Experience"
            score={biasFactors.experience}
            description="Bias in experience assessment"
          />
        </div>

        <div className="mb-4">
          <h3 className="text-lg font-medium mb-2">Selected Applicants</h3>
          <div className="space-y-2">
            {selectedApplicants.map((applicant) => (
              <div key={applicant.id} className="p-3 bg-green-50 border border-green-200 rounded-md">
                <div className="font-medium">{applicant.name}</div>
                <div className="text-sm text-gray-600">
                  {applicant.gender} • {applicant.qualification} • {applicant.experience} years • {applicant.subject}
                </div>
                <div className="text-sm text-gray-500">
                  {applicant.tribe} • {applicant.religion} • {applicant.state}
                </div>
              </div>
            ))}
          </div>
        </div>

        {warnings.length > 0 && (
          <div className="mb-4">
            <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              <span>Potential Bias Factors</span>
            </h3>
            <ul className="space-y-2">
              {warnings.map((warning, index) => (
                <li key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded-md text-sm">
                  {warning.replace("⚠️ ", "")}
                </li>
              ))}
            </ul>
          </div>
        )}

        {positives.length > 0 && (
          <div>
            <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span>Selected Applicants Details</span>
            </h3>
            <ul className="space-y-2">
              {positives.map((positive, index) => (
                <li key={index} className="p-3 bg-green-50 border border-green-200 rounded-md text-sm">
                  {positive.replace("✅ ", "")}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function BiasFactorCard({ title, score, description }: { title: string; score: number; description: string }) {
  const getColor = (score: number) => {
    if (score === 0) return "bg-green-100 text-green-800 border-green-200"
    if (score < 15) return "bg-yellow-100 text-yellow-800 border-yellow-200"
    return "bg-red-100 text-red-800 border-red-200"
  }

  return (
    <div className={`p-3 rounded-md border ${getColor(score)}`}>
      <div className="font-medium">{title}</div>
      <div className="text-2xl font-bold">{score}%</div>
      <div className="text-xs">{description}</div>
    </div>
  )
}
