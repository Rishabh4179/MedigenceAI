import { NextRequest, NextResponse } from "next/server";
import { AIDoctorAgents } from "@/shared/list";

export async function POST(req: NextRequest) {
  try {
    const { notes } = await req.json();

    if (!notes || typeof notes !== "string") {
      return NextResponse.json(
        { error: "Notes are required" },
        { status: 400 }
      );
    }

    const text = notes.toLowerCase();

    const maps = [
      { specialist: "Dermatologist", keywords: ["skin", "acne", "rash", "itch", "eczema", "psoriasis", "pimple"] },
      { specialist: "Pediatrician", keywords: ["child", "kid", "baby", "infant", "teen", "pediatric"] },
      { specialist: "Cardiologist", keywords: ["heart", "chest pain", "palpitation", "blood pressure", "bp", "hypertension"] },
      { specialist: "Gynecologist", keywords: ["pregnant", "period", "menstruation", "fertility", "pcos", "vaginal"] },
      { specialist: "ENT Specialist", keywords: ["ear", "nose", "throat", "sinus", "tonsils", "hearing", "sore throat"] },
      { specialist: "Dentist", keywords: ["tooth", "teeth", "gum", "cavity", "mouth", "pain"] },
      { specialist: "Orthopedic", keywords: ["bone", "joint", "muscle", "back", "knee", "shoulder", "sprain", "fracture"] },
      { specialist: "Psychologist", keywords: ["anxiety", "depression", "stress", "sleep", "mental", "panic"] },
      { specialist: "Nutritionist", keywords: ["diet", "nutrition", "weight", "obesity", "food", "calories"] },
      { specialist: "General Physician", keywords: ["fever", "cold", "cough", "headache", "general", "fatigue", "nausea"] },
    ];

    const matchedSpecialists = maps
      .filter(m => m.keywords.some(k => text.includes(k)))
      .map(m => m.specialist);

    let suggestions = AIDoctorAgents.filter(d => matchedSpecialists.includes(d.specialist));

    // Fallbacks: ensure at least some suggestions
    if (suggestions.length === 0) {
      const gp = AIDoctorAgents.find(d => d.specialist === "General Physician");
      const popular = AIDoctorAgents.filter(d =>
        ["Dermatologist", "Cardiologist", "ENT Specialist"].includes(d.specialist)
      );
      suggestions = [gp, ...popular].filter(Boolean).slice(0, 3) as typeof AIDoctorAgents;
    } else {
      // Limit to top 3
      suggestions = suggestions.slice(0, 3);
    }

    return NextResponse.json(suggestions, { status: 200 });
  } catch (error) {
    console.error("Suggest doctors API error:", error);
    return NextResponse.json(
      { error: "Failed to suggest doctors" },
      { status: 500 }
    );
  }
}