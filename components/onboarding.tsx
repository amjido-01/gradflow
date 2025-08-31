"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

export default function OnboardingClient() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    level: "",
    department: "",
    areaOfInterest: "",
    preferredTechOrMethod: "",
    projectStage: "",
    hasSupervisor: false,
    guidanceStyle: "",
    biggestChallenge: "",
  });

  const saveStep = async (final = false) => {
    await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        onboardingData: formData,
        onboardingCompleted: final,
      }),
    });
  };

  const nextStep = async () => {
    if (step < 4) {
      await saveStep();
      setStep(step + 1);
    } else {
      await saveStep(true);
      // redirect to dashboard
      window.location.href = "/dashboard";
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 space-y-6">
      {step === 1 && (
        <>
          <h2 className="text-xl font-semibold">Step 1 — Basics</h2>
          <Select onValueChange={(val) => setFormData({ ...formData, level: val })}>
            <SelectTrigger><SelectValue placeholder="Level" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Undergraduate">Undergraduate</SelectItem>
              <SelectItem value="Postgraduate">Postgraduate</SelectItem>
              <SelectItem value="PhD">PhD</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
          <Input
            placeholder="Department"
            value={formData.department}
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
          />
        </>
      )}

      {step === 2 && (
        <>
          <h2 className="text-xl font-semibold">Step 2 — Interests</h2>
          <Input
            placeholder="Area of Interest (e.g. AI, FinTech)"
            value={formData.areaOfInterest}
            onChange={(e) => setFormData({ ...formData, areaOfInterest: e.target.value })}
          />
          <Input
            placeholder="Preferred Tech or Method (e.g. Next.js + Python)"
            value={formData.preferredTechOrMethod}
            onChange={(e) => setFormData({ ...formData, preferredTechOrMethod: e.target.value })}
          />
        </>
      )}

      {step === 3 && (
        <>
          <h2 className="text-xl font-semibold">Step 3 — Project Status</h2>
          <Select onValueChange={(val) => setFormData({ ...formData, projectStage: val })}>
            <SelectTrigger><SelectValue placeholder="Project Stage" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="FindingIdea">Finding Idea</SelectItem>
              <SelectItem value="Proposal">Proposal</SelectItem>
              <SelectItem value="Implementation">Implementation</SelectItem>
              <SelectItem value="Documentation">Documentation</SelectItem>
            </SelectContent>
          </Select>
          <Select onValueChange={(val) => setFormData({ ...formData, hasSupervisor: val === "true" })}>
            <SelectTrigger><SelectValue placeholder="Has Supervisor?" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="true">Yes</SelectItem>
              <SelectItem value="false">No</SelectItem>
            </SelectContent>
          </Select>
        </>
      )}

      {step === 4 && (
        <>
          <h2 className="text-xl font-semibold">Step 4 — Personalization</h2>
          <Select onValueChange={(val) => setFormData({ ...formData, guidanceStyle: val })}>
            <SelectTrigger><SelectValue placeholder="Guidance Style" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="StepByStep">Step by Step</SelectItem>
              <SelectItem value="Templates">Templates</SelectItem>
              <SelectItem value="SuggestionsOnly">Suggestions Only</SelectItem>
            </SelectContent>
          </Select>
          <Select onValueChange={(val) => setFormData({ ...formData, biggestChallenge: val })}>
            <SelectTrigger><SelectValue placeholder="Biggest Challenge" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="TopicSelection">Topic Selection</SelectItem>
              <SelectItem value="ProposalWriting">Proposal Writing</SelectItem>
              <SelectItem value="Implementation">Implementation</SelectItem>
              <SelectItem value="Documentation">Documentation</SelectItem>
              <SelectItem value="TimeManagement">Time Management</SelectItem>
            </SelectContent>
          </Select>
        </>
      )}

      <div className="flex justify-end">
        <Button onClick={nextStep}>{step === 4 ? "Finish" : "Next"}</Button>
      </div>
    </div>
  );
}
