import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CircleCheck, Brain } from "lucide-react"

type NigerianBiasAnalysis = {
  tribalAnalysis: string
  genderAnalysis: string
  religiousAnalysis: string
  stateAnalysis: string
  qualificationAnalysis: string
  experienceAnalysis: string
  subjectAnalysis: string
  overallFairnessScore: number
  summary: string
  recommendations: string[]
}

type AIBiasAnalysisProps = {
  analysis: NigerianBiasAnalysis
  isLoading?: boolean
}

export function AIBiasAnalysis({ analysis, isLoading = false }: AIBiasAnalysisProps) {
  if (isLoading) {
    return (
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            <span>AI Bias Analysis</span>
          </CardTitle>
          <CardDescription>Analyzing selection for potential bias in Nigerian educational context...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center py-8">
            <div className="animate-pulse flex flex-col items-center">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2.5"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getFairnessColor = (score: number) => {
    if (score >= 80) return "bg-green-100 text-green-800 border-green-200"
    if (score >= 60) return "bg-yellow-100 text-yellow-800 border-yellow-200"
    return "bg-red-100 text-red-800 border-red-200"
  }

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          <span>AI Bias Analysis</span>
          <Badge variant="outline" className={`ml-2 ${getFairnessColor(analysis.overallFairnessScore)}`}>
            Fairness Score: {analysis.overallFairnessScore}/100
          </Badge>
        </CardTitle>
        <CardDescription>Powered by Grok AI - Nigerian Educational Context</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <h3 className="text-lg font-medium mb-2">Summary</h3>
          <p className="text-gray-700">{analysis.summary}</p>
        </div>

        <Tabs defaultValue="tribal" className="w-full">
          <TabsList className="grid grid-cols-4 mb-4">
            <TabsTrigger value="tribal">Tribal/Ethnic</TabsTrigger>
            <TabsTrigger value="gender">Gender</TabsTrigger>
            <TabsTrigger value="religious">Religious</TabsTrigger>
            <TabsTrigger value="state">State of Origin</TabsTrigger>
          </TabsList>
          <TabsContent value="tribal" className="p-4 border rounded-md">
            <h4 className="font-medium mb-2">Tribal/Ethnic Analysis</h4>
            <p className="text-gray-700">{analysis.tribalAnalysis}</p>
          </TabsContent>
          <TabsContent value="gender" className="p-4 border rounded-md">
            <h4 className="font-medium mb-2">Gender Analysis</h4>
            <p className="text-gray-700">{analysis.genderAnalysis}</p>
          </TabsContent>
          <TabsContent value="religious" className="p-4 border rounded-md">
            <h4 className="font-medium mb-2">Religious Analysis</h4>
            <p className="text-gray-700">{analysis.religiousAnalysis}</p>
          </TabsContent>
          <TabsContent value="state" className="p-4 border rounded-md">
            <h4 className="font-medium mb-2">State of Origin Analysis</h4>
            <p className="text-gray-700">{analysis.stateAnalysis}</p>
          </TabsContent>
        </Tabs>

        <Tabs defaultValue="qualification" className="w-full mt-4">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="qualification">Qualification</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="subject">Subject</TabsTrigger>
          </TabsList>
          <TabsContent value="qualification" className="p-4 border rounded-md">
            <h4 className="font-medium mb-2">Qualification Analysis</h4>
            <p className="text-gray-700">{analysis.qualificationAnalysis}</p>
          </TabsContent>
          <TabsContent value="experience" className="p-4 border rounded-md">
            <h4 className="font-medium mb-2">Experience Analysis</h4>
            <p className="text-gray-700">{analysis.experienceAnalysis}</p>
          </TabsContent>
          <TabsContent value="subject" className="p-4 border rounded-md">
            <h4 className="font-medium mb-2">Subject Analysis</h4>
            <p className="text-gray-700">{analysis.subjectAnalysis}</p>
          </TabsContent>
        </Tabs>

        <div className="mt-6">
          <h3 className="text-lg font-medium mb-2">Recommendations</h3>
          <ul className="space-y-2">
            {analysis.recommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start gap-2">
                <CircleCheck className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{recommendation}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
