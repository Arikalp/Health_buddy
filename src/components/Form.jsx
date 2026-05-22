import {
	Briefcase,
	Calendar,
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

export default function Form() {
	return (
		<form className="space-y-5">
			<div className="grid gap-5 sm:grid-cols-2">
				<label className="space-y-2 text-sm font-medium text-slate-700">
					<span className="flex items-center gap-2">
						<User className="h-4 w-4 text-emerald-600" /> Name
					</span>
					<input
						type="text"
						placeholder="Enter your name"
						className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
					/>
				</label>

				<label className="space-y-2 text-sm font-medium text-slate-700">
					<span className="flex items-center gap-2">
						<MapPin className="h-4 w-4 text-emerald-600" /> Area
					</span>
					<select className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200">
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
						className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
					/>
				</label>

				<label className="space-y-2 text-sm font-medium text-slate-700">
					<span className="flex items-center gap-2">
						<Target className="h-4 w-4 text-emerald-600" /> Goal
					</span>
					<select className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200">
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
				className="w-full rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700"
			>
				Generate My Health Plan
			</button>
		</form>
	);
}
