"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ApplicantForm } from "@/components/applicant-form"
import { ApplicantList } from "@/components/applicant-list"
import { BiasResults } from "@/components/bias-results"
import { AIBiasAnalysis } from "@/components/ai-bias-analysis"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { analyzeSelectionBias } from "@/app/actions/analyze-bias"
import { saveBiasCheckAction } from "@/app/actions/save-bias-check"
import { detectBias } from "@/utils/bias-detection"
import { toast } from "@/components/ui/use-toast"
import type { Applicant, BiasAnalysisResult } from "@/types/applicant"

export default function BiasChecker() {
  const router = useRouter()
  const [applicants, setApplicants] = useState<Applicant[]>([])
  const [biasResults, setBiasResults] = useState<BiasAnalysisResult | null>(null)
  const [aiAnalysis, setAiAnalysis] = useState<any>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [saveData, setSaveData] = useState({
    title: "",
    description: "",
  })

  // Maximum number of applicants that can be selected
  const MAX_SELECTIONS = 3

  // Count of currently selected applicants
  const selectedCount = applicants.filter((a) => a.selected).length

  const addApplicant = (applicant: Applicant) => {
    setApplicants([...applicants, { ...applicant, id: Date.now() }])
  }

  const toggleSelection = (id: number) => {
    setApplicants(
      applicants.map((applicant) =>
        applicant.id === id ? { ...applicant, selected: !applicant.selected } : applicant,
      ),
    )
  }

  const detectBiasInSelection = async () => {
    const selectedApplicants = applicants.filter((a) => a.selected)

    if (selectedApplicants.length === 0) {
      toast({
        title: "No applicants selected",
        description: "Please select at least one applicant to proceed.",
        variant: "destructive",
      })
      return
    }

    if (selectedApplicants.length > MAX_SELECTIONS) {
      toast({
        title: "Too many applicants selected",
        description: `You can only select up to ${MAX_SELECTIONS} applicants.`,
        variant: "destructive",
      })
      return
    }

    // Run the basic bias detection algorithm
    const biasAnalysis = detectBias(applicants)
    setBiasResults(biasAnalysis)

    // Perform AI analysis
    setIsAnalyzing(true)
    try {
      const nonSelectedApplicants = applicants.filter((a) => !a.selected)
      const result = await analyzeSelectionBias(selectedApplicants, nonSelectedApplicants)

      if (result.success) {
        setAiAnalysis(result.analysis)
      } else {
        console.log("AI analysis failed:", result.error)
        // toast({
        //   title: "AI Analysis Failed",
        //   description: "There was an error performing the AI analysis. Basic bias detection is still available.",
        //   variant: "destructive",
        // })
      }
    } catch (error) {
      console.error("Error performing AI analysis:", error)
      toast({
        title: "AI Analysis Error",
        description: "There was an error performing the AI analysis. Basic bias detection is still available.",
        variant: "destructive",
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleSaveClick = () => {
    if (!biasResults) {
      toast({
        title: "No results to save",
        description: "Please perform a bias check first.",
        variant: "destructive",
      })
      return
    }

    // Generate a default title based on the date
    const defaultTitle = `Bias Check - ${new Date().toLocaleDateString()}`
    setSaveData({
      title: defaultTitle,
      description: "",
    })
    setShowSaveDialog(true)
  }

  const handleSaveDialogChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setSaveData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSaveConfirm = async () => {
    if (!biasResults) return

    setIsSaving(true)
    try {
      const result = await saveBiasCheckAction(
        saveData.title,
        saveData.description || null,
        applicants,
        biasResults,
        aiAnalysis,
      )

      if (result.success) {
        toast({
          title: "Bias check saved",
          description: "Your bias check has been saved successfully.",
        })
        setShowSaveDialog(false)

        // Navigate to the history page after a short delay
        setTimeout(() => {
          router.push(`/history/${result.biasCheckId}`)
        }, 500)
      } else {
        toast({
          title: "Error saving bias check - Cannot route",
          description: "There was an error saving your bias check. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error saving bias check:", error)
      toast({
        title: "Error saving bias check",
        description: "There was an error saving your bias check. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

   useEffect(() => {
    if (biasResults) {
      console.log("Bias Results:", biasResults)

    }
  }, [biasResults])

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8 px-4">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bias Checker</h1>
          <p className="text-gray-600">Nigerian Teacher Recruitment Bias Checker</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Add New Applicant</h2>
              <ApplicantForm onAddApplicant={addApplicant} />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Applicant List</h2>
                <div className="flex gap-2">
                  {biasResults && (
                    <Button variant="outline" onClick={handleSaveClick}>
                      Save Results
                    </Button>
                  )}
                  <Button onClick={detectBiasInSelection} disabled={selectedCount === 0 || applicants.length < 2}>
                    Check for Bias
                  </Button>
                </div>
              </div>

              {applicants.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No applicants added yet. Add an applicant to get started.
                </div>
              ) : (
                <ApplicantList
                  applicants={applicants}
                  onToggleSelection={toggleSelection}
                  selectedCount={selectedCount}
                  maxSelections={MAX_SELECTIONS}
                />
              )}
            </div>

            {biasResults && <BiasResults biasAnalysis={biasResults} />}

            {(aiAnalysis || isAnalyzing) && <AIBiasAnalysis analysis={aiAnalysis} isLoading={isAnalyzing} />}
          </div>
        </div>
      </div>

      {/* Save Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Save Bias Check Results</DialogTitle>
            <DialogDescription>
              Enter a title and optional description to save your bias check results.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                value={saveData.title}
                onChange={handleSaveDialogChange}
                placeholder="Enter a title for this bias check"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                name="description"
                value={saveData.description}
                onChange={handleSaveDialogChange}
                placeholder="Enter an optional description"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSaveDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveConfirm} disabled={!saveData.title || isSaving}>
              {isSaving ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  )
}
