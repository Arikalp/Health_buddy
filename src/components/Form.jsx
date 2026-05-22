"use client";

import { useState } from "react";
import {
	Briefcase,
	Calendar,
	Loader2,
	MapPin,
	Target,
	User,
	Wallet,
} from "lucide-react";

const areas = ["Alambagh", "Rajajipuram", "Chinhat"];
const goals = [
	"Weight Loss",
	"Diabetes Control",
	"BP Control",
	"General Fitness",
];

export default function Form({ onSubmit, loading }) {
	const [formData, setFormData] = useState({
		name: "",
		area: "",
		age: "",
		occupation: "",
		budget: "",
		goal: "",
	});

	const handleChange = (field) => (event) => {
		setFormData((prev) => ({ ...prev, [field]: event.target.value }));
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		onSubmit?.(formData);
	};

	return (
		<form className="space-y-5" onSubmit={handleSubmit}>
			<div className="grid gap-5 sm:grid-cols-2">
				<label className="space-y-2 text-sm font-medium text-slate-700">
					<span className="flex items-center gap-2">
						<User className="h-4 w-4 text-emerald-600" /> Name
					</span>
					<input
						type="text"
						placeholder="Enter your name"
						value={formData.name}
						onChange={handleChange("name")}
						className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
					/>
				</label>

				<label className="space-y-2 text-sm font-medium text-slate-700">
					<span className="flex items-center gap-2">
						<MapPin className="h-4 w-4 text-emerald-600" /> Area
					</span>
					<select
						value={formData.area}
						onChange={handleChange("area")}
						className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
					>
						<option value="">Select your area</option>
						{areas.map((area) => (
							<option key={area} value={area}>
								{area}
							</option>
						))}
					</select>
				</label>
			</div>

			<div className="grid gap-5 sm:grid-cols-2">
				<label className="space-y-2 text-sm font-medium text-slate-700">
					<span className="flex items-center gap-2">
						<Calendar className="h-4 w-4 text-emerald-600" /> Age
					</span>
					<input
						type="number"
						placeholder="e.g. 28"
						value={formData.age}
						onChange={handleChange("age")}
						className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
					/>
				</label>

				<label className="space-y-2 text-sm font-medium text-slate-700">
					<span className="flex items-center gap-2">
						<Briefcase className="h-4 w-4 text-emerald-600" /> Occupation
					</span>
					<input
						type="text"
						placeholder="e.g. Designer"
						value={formData.occupation}
						onChange={handleChange("occupation")}
						className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
					/>
				</label>
			</div>

			<div className="grid gap-5 sm:grid-cols-2">
				<label className="space-y-2 text-sm font-medium text-slate-700">
					<span className="flex items-center gap-2">
						<Wallet className="h-4 w-4 text-emerald-600" /> Monthly budget
					</span>
					<input
						type="number"
						placeholder="e.g. 4000"
						value={formData.budget}
						onChange={handleChange("budget")}
						className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
					/>
				</label>

				<label className="space-y-2 text-sm font-medium text-slate-700">
					<span className="flex items-center gap-2">
						<Target className="h-4 w-4 text-emerald-600" /> Goal
					</span>
					<select
						value={formData.goal}
						onChange={handleChange("goal")}
						className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
					>
						<option value="">Select your goal</option>
						{goals.map((goal) => (
							<option key={goal} value={goal}>
								{goal}
							</option>
						))}
					</select>
				</label>
			</div>

			<button
				type="submit"
				disabled={loading}
				className="group relative flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-emerald-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 disabled:cursor-not-allowed disabled:opacity-70"
			>
				<span className="pointer-events-none absolute inset-0 rounded-2xl bg-emerald-500/10 opacity-0 blur transition-opacity duration-300 group-hover:opacity-100" />
				{loading ? (
					<>
						<Loader2 className="h-4 w-4 animate-spin" /> Generating...
					</>
				) : (
					"Generate My Health Plan"
				)}
			</button>
		</form>
	);
}
