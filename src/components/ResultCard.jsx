import {
	Banknote,
	ClipboardList,
	Droplet,
	Dumbbell,
	Loader2,
	Landmark,
	Moon,
	Sunrise,
	Sun,
} from "lucide-react";

const defaultPlan = {
	breakfast: "Poha with peanuts, sprouted moong, and mint chaas",
	lunch: "2 rotis, arhar dal, seasonal sabzi, cucumber salad",
	dinner: "Mixed veg khichdi with curd and sauteed greens",
	exercise: "30 min brisk walk + 10 min mobility stretches",
	waterIntake: "2.5 - 3 L with 1 glass before each meal",
	estimatedCost: "INR 180 - 220 per day",
	govtSchemes: ["Ayushman Bharat", "Fit India Movement", "Poshan Abhiyaan"],
};

export default function ResultCard({ plan, loading, error }) {
	const activePlan = plan || defaultPlan;
	const schemes = Array.isArray(activePlan.govtSchemes)
		? activePlan.govtSchemes
		: defaultPlan.govtSchemes;

	const meals = [
		{ label: "Breakfast", value: activePlan.breakfast, icon: Sunrise },
		{ label: "Lunch", value: activePlan.lunch, icon: Sun },
		{ label: "Dinner", value: activePlan.dinner, icon: Moon },
	];

	const wellness = [
		{ label: "Exercise", value: activePlan.exercise, icon: Dumbbell },
		{ label: "Water intake", value: activePlan.waterIntake, icon: Droplet },
		{ label: "Estimated daily cost", value: activePlan.estimatedCost, icon: Banknote },
	];

	return (
		<div className="flex h-full flex-col gap-6">
			<div className="flex items-start justify-between gap-3">
				<div>
					<div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
						<ClipboardList className="h-4 w-4" /> Generated Plan
					</div>
					<h3 className="mt-3 text-2xl font-semibold text-slate-900">
						Your day at a glance
					</h3>
					<p className="mt-2 text-sm text-slate-600">
						Balanced meals, steady energy, and practical movement goals.
					</p>
				</div>
			</div>

			{loading && (
				<div className="flex items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50/70 px-4 py-3 text-sm font-medium text-emerald-700">
					<Loader2 className="h-4 w-4 animate-spin" /> Generating your plan...
				</div>
			)}

			{error && (
				<div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
					{error}
				</div>
			)}

			<div className="space-y-4">
				{meals.map((item) => {
					const Icon = item.icon;
					return (
						<div
							key={item.label}
							className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4"
						>
							<span className="rounded-xl bg-white p-2 text-emerald-700 shadow-sm">
								<Icon className="h-5 w-5" />
							</span>
							<div>
								<p className="text-sm font-semibold text-slate-900">{item.label}</p>
								<p className="text-sm leading-6 text-slate-600">{item.value}</p>
							</div>
						</div>
					);
				})}
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				{wellness.map((item) => {
					const Icon = item.icon;
					return (
						<div
							key={item.label}
							className="flex flex-col gap-2 rounded-2xl border border-emerald-100 bg-white p-4"
						>
							<span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
								<Icon className="h-4 w-4" /> {item.label}
							</span>
							<p className="text-sm text-slate-700">{item.value}</p>
						</div>
					);
				})}
			</div>

			<div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
				<div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
					<Landmark className="h-4 w-4" /> Govt schemes to explore
				</div>
				<div className="mt-3 flex flex-wrap gap-2">
					{schemes.map((scheme) => (
						<span
							key={scheme}
							className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm"
						>
							{scheme}
						</span>
					))}
				</div>
			</div>
		</div>
	);
}
