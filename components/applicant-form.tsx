"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Applicant } from "@/types/applicant"

// Nigerian states
const NIGERIAN_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
]

// Major Nigerian tribes/ethnic groups
const MAJOR_TRIBES = [
  "Hausa",
  "Yoruba",
  "Igbo",
  "Fulani",
  "Ijaw",
  "Kanuri",
  "Ibibio",
  "Tiv",
  "Edo",
  "Nupe",
  "Urhobo",
  "Igala",
  "Idoma",
  "Ebira",
  "Gbagyi",
  "Jukun",
  "Efik",
  "Other",
]

// Religions
const RELIGIONS = ["Christianity", "Islam", "Traditional", "Other"]

type ApplicantFormProps = {
  onAddApplicant: (applicant: Applicant) => void
}

export function ApplicantForm({ onAddApplicant }: ApplicantFormProps) {
  const [formData, setFormData] = useState<Omit<Applicant, "id" | "selected">>({
    name: "",
    gender: "Male",
    qualification: "B.Ed",
    experience: 0,
    subject: "",
    state: "Lagos",
    tribe: "Yoruba",
    religion: "Christianity",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: keyof Omit<Applicant, "id" | "selected">, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Clear error when field is updated
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (formData.experience < 0) {
      newErrors.experience = "Experience cannot be negative"
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      onAddApplicant({ ...formData, selected: false })

      // Reset form
      setFormData({
        name: "",
        gender: "Male",
        qualification: "B.Ed",
        experience: 0,
        subject: "",
        state: "Lagos",
        tribe: "Yoruba",
        religion: "Christianity",
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Enter applicant name"
          className={errors.name ? "border-red-500" : ""}
        />
        {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="gender">Gender</Label>
        <Select
          value={formData.gender}
          onValueChange={(value) => handleChange("gender", value as "Male" | "Female" | "Other")}
        >
          <SelectTrigger id="gender">
            <SelectValue placeholder="Select gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Male">Male</SelectItem>
            <SelectItem value="Female">Female</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="qualification">Qualification</Label>
        <Select
          value={formData.qualification}
          onValueChange={(value) => handleChange("qualification", value as Applicant["qualification"])}
        >
          <SelectTrigger id="qualification">
            <SelectValue placeholder="Select qualification" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="NCE">NCE (Nigeria Certificate in Education)</SelectItem>
            <SelectItem value="B.Ed">B.Ed (Bachelor of Education)</SelectItem>
            <SelectItem value="B.Sc">B.Sc (Bachelor of Science)</SelectItem>
            <SelectItem value="PGDE">PGDE (Postgraduate Diploma in Education)</SelectItem>
            <SelectItem value="M.Ed">M.Ed (Master of Education)</SelectItem>
            <SelectItem value="M.Sc">M.Sc (Master of Science)</SelectItem>
            <SelectItem value="PhD">PhD (Doctor of Philosophy)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="experience">Years of Experience</Label>
        <Input
          id="experience"
          type="number"
          value={formData.experience.toString()}
          onChange={(e) => handleChange("experience", Number.parseInt(e.target.value) || 0)}
          min="0"
          className={errors.experience ? "border-red-500" : ""}
        />
        {errors.experience && <p className="text-sm text-red-500">{errors.experience}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          value={formData.subject}
          onChange={(e) => handleChange("subject", e.target.value)}
          placeholder="Enter teaching subject"
          className={errors.subject ? "border-red-500" : ""}
        />
        {errors.subject && <p className="text-sm text-red-500">{errors.subject}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="state">State of Origin</Label>
        <Select value={formData.state} onValueChange={(value) => handleChange("state", value)}>
          <SelectTrigger id="state">
            <SelectValue placeholder="Select state" />
          </SelectTrigger>
          <SelectContent className="max-h-[200px]">
            {NIGERIAN_STATES.map((state) => (
              <SelectItem key={state} value={state}>
                {state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tribe">Tribe/Ethnicity</Label>
        <Select value={formData.tribe} onValueChange={(value) => handleChange("tribe", value)}>
          <SelectTrigger id="tribe">
            <SelectValue placeholder="Select tribe" />
          </SelectTrigger>
          <SelectContent>
            {MAJOR_TRIBES.map((tribe) => (
              <SelectItem key={tribe} value={tribe}>
                {tribe}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="religion">Religion</Label>
        <Select value={formData.religion} onValueChange={(value) => handleChange("religion", value)}>
          <SelectTrigger id="religion">
            <SelectValue placeholder="Select religion" />
          </SelectTrigger>
          <SelectContent>
            {RELIGIONS.map((religion) => (
              <SelectItem key={religion} value={religion}>
                {religion}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" className="w-full">
        Add Applicant
      </Button>
    </form>
  )
}
