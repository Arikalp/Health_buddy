import Groq from "groq-sdk";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const groq = new Groq({
	apiKey: process.env.GROQ_API_KEY,
});

const fallbackPlan = {
	breakfast: "Poha with peanuts and banana",
	lunch: "2 rotis, dal, seasonal sabzi, curd",
	dinner: "Moong dal khichdi with salad",
	exercise: "30 min brisk walk + 10 min stretching",
	waterIntake: "2.5 - 3 L",
	estimatedCost: "INR 160 - 220 per day",
	govtSchemes: ["Ayushman Bharat", "Fit India Movement"],
};

const lucknowAreas = ["Alambagh", "Rajajipuram", "Chinhat"];
const affordableFoods = [
	"roti",
	"dal",
	"poha",
	"chana",
	"sattu",
	"banana",
	"curd",
	"seasonal sabzi",
];

function safeParseJson(text) {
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
}

function normalizePlan(plan) {
	if (!plan || typeof plan !== "object") return fallbackPlan;
	return {
		breakfast: plan.breakfast || fallbackPlan.breakfast,
		lunch: plan.lunch || fallbackPlan.lunch,
		dinner: plan.dinner || fallbackPlan.dinner,
		exercise: plan.exercise || fallbackPlan.exercise,
		waterIntake: plan.waterIntake || fallbackPlan.waterIntake,
		estimatedCost: plan.estimatedCost || fallbackPlan.estimatedCost,
		govtSchemes: Array.isArray(plan.govtSchemes)
			? plan.govtSchemes
			: fallbackPlan.govtSchemes,
	};
}

export async function POST(request) {
	try {
		const body = await request.json();
		const { area, age, occupation, budget, goal } = body || {};

		if (!area || !age || !occupation || !budget || !goal) {
			return NextResponse.json(
				{ error: "Missing required fields." },
				{ status: 400 }
			);
		}

		const areaNote = lucknowAreas.includes(area)
			? area
			: "Lucknow working-class area";

		const prompt = `You are a health assistant for working-class people in Lucknow (areas: ${lucknowAreas.join(
			", "
		)}). Create a practical, affordable daily plan using only local foods: ${affordableFoods.join(
			", "
		)}.

User details:
- Area: ${areaNote}
- Age: ${age}
- Occupation: ${occupation}
- Monthly budget: ${budget}
- Goal: ${goal}

Return JSON only with keys:
breakfast, lunch, dinner, exercise, waterIntake, estimatedCost, govtSchemes.
Keep the plan short, clear, and affordable. Use INR for costs.`;

		const completion = await groq.chat.completions.create({
			model: "llama3-8b-8192",
			temperature: 0.4,
			max_tokens: 400,
			messages: [
				{
					role: "system",
					content:
						"You create concise, budget-friendly health plans in strict JSON output.",
				},
				{ role: "user", content: prompt },
			],
		});

		const content = completion?.choices?.[0]?.message?.content ?? "";
		const parsed = safeParseJson(content);
		const plan = normalizePlan(parsed);

		return NextResponse.json(plan, { status: 200 });
	} catch (error) {
		return NextResponse.json(
			{ error: "Failed to generate plan.", fallback: fallbackPlan },
			{ status: 500 }
		);
	}
}
