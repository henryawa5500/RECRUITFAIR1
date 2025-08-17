"use client"

import type { Applicant } from "@/types/applicant"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

type ApplicantListProps = {
  applicants: Applicant[]
  onToggleSelection: (id: number) => void
  selectedCount: number
  maxSelections: number
}

export function ApplicantList({ applicants, onToggleSelection, selectedCount, maxSelections }: ApplicantListProps) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-gray-500">Select up to {maxSelections} applicants to proceed to screening</span>
        <Badge variant="outline">
          {selectedCount}/{maxSelections} selected
        </Badge>
      </div>

      <div className="space-y-3">
        {applicants.map((applicant) => (
          <div
            key={applicant.id}
            className={`p-4 border rounded-md transition-colors ${
              applicant.selected ? "bg-green-50 border-green-200" : "bg-white hover:bg-gray-50"
            }`}
          >
            <div className="flex items-start gap-3">
              <Checkbox
                id={`applicant-${applicant.id}`}
                checked={applicant.selected}
                onCheckedChange={() => onToggleSelection(applicant.id!)}
                disabled={!applicant.selected && selectedCount >= maxSelections}
                className="mt-1"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <Label htmlFor={`applicant-${applicant.id}`} className="font-medium text-lg cursor-pointer">
                    {applicant.name}
                  </Label>
                  <Badge variant="outline">{applicant.gender}</Badge>
                  <Badge variant="outline" className="bg-blue-50">
                    {applicant.tribe}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">{applicant.qualification}</span> •
                  <span> {applicant.experience} years experience</span> •<span> {applicant.subject}</span>
                </div>
                <div className="text-sm text-gray-500">
                  {applicant.state} • {applicant.religion}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
