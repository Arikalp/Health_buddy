import Groq from "groq-sdk";
import { NextResponse } from "next/server";

const groq = new Groq({
	apiKey: process.env.GROQ_API_KEY,
});

const safeJson = (text) => {
	if (!text) return null;
	try {
		return JSON.parse(text);
	} catch {
		const match = text.match(/\{[\s\S]*\}/);
		if (!match) return null;
		try {
			return JSON.parse(match[0]);
		} catch {
			return null;
		}
	}
};

export async function POST(req) {
	try {
		const { area, age, occupation, budget, goal } = await req.json();

		if (!area || !age || !occupation || !budget || !goal) {
			return NextResponse.json(
				{ error: "Missing required fields." },
				{ status: 400 }
			);
		}

		const prompt = `Create a daily health plan for working-class people in Lucknow.
	Keep recommendations low cost, locally available in Lucknow, practical, culturally relevant, and easy to cook.
	Local areas: Alambagh, Rajajipuram, Chinhat.
	Local affordable foods: roti, dal, poha, chana, sattu, banana, curd, seasonal sabzi.

User details:
- Area: ${area}
- Age: ${age}
- Occupation: ${occupation}
- Monthly budget: ${budget}
- Goal: ${goal}

Return ONLY valid JSON with keys:
breakfast, lunch, dinner, exercise, waterIntake, estimatedCost, govtSchemes.
Keep it short, affordable, and easy to follow. Use INR for costs.`;

		const completion = await groq.chat.completions.create({
			model: "llama3-8b-8192",
			temperature: 0.4,
			max_tokens: 400,
			messages: [
				{
					role: "system",
					content: "You respond with strict JSON only.",
				},
				{ role: "user", content: prompt },
			],
		});

		const content = completion?.choices?.[0]?.message?.content ?? "";
		const data = safeJson(content);

		if (!data) {
			return NextResponse.json(
				{ error: "Invalid JSON from model." },
				{ status: 502 }
			);
		}

		return NextResponse.json(data, { status: 200 });
	} catch (error) {
		return NextResponse.json(
			{ error: "Failed to generate plan." },
			{ status: 500 }
		);
	}
}
