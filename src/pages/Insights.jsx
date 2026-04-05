import { useMemo } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const seedTransactions = [
	{
		id: "t-101",
		date: "2026-03-28",
		description: "Salary · March",
		category: "Income",
		type: "income",
		amount: 92000,
	},
	{
		id: "t-102",
		date: "2026-03-27",
		description: "Rent",
		category: "Housing",
		type: "expense",
		amount: 22000,
	},
	{
		id: "t-103",
		date: "2026-03-25",
		description: "Groceries",
		category: "Food",
		type: "expense",
		amount: 4800,
	},
	{
		id: "t-104",
		date: "2026-03-20",
		description: "Freelance · Design",
		category: "Income",
		type: "income",
		amount: 18000,
	},
	{
		id: "t-105",
		date: "2026-03-19",
		description: "Utilities",
		category: "Bills",
		type: "expense",
		amount: 3100,
	},
	{
		id: "t-106",
		date: "2026-02-26",
		description: "Weekend Trip",
		category: "Travel",
		type: "expense",
		amount: 9200,
	},
	{
		id: "t-107",
		date: "2026-02-22",
		description: "Dining",
		category: "Food",
		type: "expense",
		amount: 2100,
	},
	{
		id: "t-108",
		date: "2026-02-18",
		description: "Dividend",
		category: "Investments",
		type: "income",
		amount: 4300,
	},
	{
		id: "t-109",
		date: "2026-01-30",
		description: "Gym Membership",
		category: "Health",
		type: "expense",
		amount: 1800,
	},
	{
		id: "t-110",
		date: "2026-01-15",
		description: "Laptop EMI",
		category: "Bills",
		type: "expense",
		amount: 5200,
	},
	{
		id: "t-111",
		date: "2026-01-05",
		description: "Salary · January",
		category: "Income",
		type: "income",
		amount: 90000,
	},
	{
		id: "t-112",
		date: "2025-12-28",
		description: "New Year Party",
		category: "Entertainment",
		type: "expense",
		amount: 3600,
	},
];

const categoryPalette = {
	Housing: "bg-amber-400",
	Food: "bg-lime-500",
	Bills: "bg-amber-600",
	Travel: "bg-emerald-500",
	Health: "bg-teal-500",
	Entertainment: "bg-rose-500",
	Investments: "bg-indigo-500",
	Other: "bg-gray-400",
};

function formatMoney(value) {
	return value.toLocaleString("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0,
	});
}

export default function Insights() {
	const transactions = seedTransactions;

	const summary = useMemo(() => {
		const income = transactions
			.filter((t) => t.type === "income")
			.reduce((sum, t) => sum + t.amount, 0);
		const expenses = transactions
			.filter((t) => t.type === "expense")
			.reduce((sum, t) => sum + t.amount, 0);
		return {
			income,
			expenses,
			savingsRate: income ? Math.round(((income - expenses) / income) * 100) : 0,
		};
	}, [transactions]);

	const spendingByCategory = useMemo(() => {
		const map = new Map();
		transactions
			.filter((t) => t.type === "expense")
			.forEach((t) => {
				map.set(t.category, (map.get(t.category) || 0) + t.amount);
			});
		return Array.from(map.entries())
			.map(([category, total]) => ({ category, total }))
			.sort((a, b) => b.total - a.total);
	}, [transactions]);

	const monthlyTrend = useMemo(() => {
		const now = new Date("2026-04-01");
		const buckets = [];
		for (let i = 5; i >= 0; i -= 1) {
			const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
			const key = date.toISOString().slice(0, 7);
			buckets.push({
				key,
				label: date.toLocaleString("en-IN", { month: "short" }),
				expense: 0,
			});
		}
		transactions.forEach((t) => {
			if (t.type !== "expense") return;
			const key = t.date.slice(0, 7);
			const bucket = buckets.find((b) => b.key === key);
			if (bucket) bucket.expense += t.amount;
		});
		return buckets;
	}, [transactions]);

	const highestExpense = useMemo(() => {
		return transactions
			.filter((t) => t.type === "expense")
			.sort((a, b) => b.amount - a.amount)[0];
	}, [transactions]);

	const topCategory = spendingByCategory[0];
	const lastMonth = monthlyTrend[monthlyTrend.length - 1];
	const prevMonth = monthlyTrend[monthlyTrend.length - 2];
	const monthDelta = prevMonth ? lastMonth.expense - prevMonth.expense : lastMonth.expense;

	return (
		<>
			<Navbar />
			<main className="min-h-screen bg-lime-100 text-gray-900 pt-20">
				<section className="max-w-7xl mx-auto px-6 py-10">
					<div>
						<h1 className="text-3xl md:text-4xl font-semibold">Insights</h1>
						<p className="mt-2 text-gray-600">
							Focused insights to help you understand spending habits.
						</p>
					</div>

					<div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<p className="text-sm text-gray-600">Savings Rate</p>
							<p className="mt-2 text-3xl font-semibold">{summary.savingsRate}%</p>
							<p className="mt-2 text-sm text-gray-500">Keep it above 20% when possible</p>
						</div>
						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<p className="text-sm text-gray-600">Top Spending Category</p>
							<p className="mt-2 text-3xl font-semibold">
								{topCategory ? topCategory.category : "—"}
							</p>
							<p className="mt-2 text-sm text-gray-500">
								{topCategory ? formatMoney(topCategory.total) : "No expenses logged"}
							</p>
						</div>
						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<p className="text-sm text-gray-600">Month over Month</p>
							<p className="mt-2 text-3xl font-semibold">
								{monthDelta >= 0 ? "+" : "-"}
								{formatMoney(Math.abs(monthDelta))}
							</p>
							<p className="mt-2 text-sm text-gray-500">Expense change from last month</p>
						</div>
					</div>

					<div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
						<div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<h2 className="text-lg font-semibold">Monthly Expense Trend</h2>
							<p className="text-sm text-gray-600">Last 6 months</p>
							<div className="mt-6 flex items-end gap-4 h-44">
								{monthlyTrend.map((month) => {
									const max = Math.max(...monthlyTrend.map((m) => m.expense)) || 1;
									return (
										<div key={month.key} className="flex flex-col items-center gap-2">
											<div
												className="w-8 rounded-t-xl bg-amber-800"
												style={{ height: `${Math.round((month.expense / max) * 100)}%` }}
											/>
											<span className="text-xs text-gray-600">{month.label}</span>
										</div>
									);
								})}
							</div>
						</div>

						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<h2 className="text-lg font-semibold">Category Breakdown</h2>
							<p className="text-sm text-gray-600">Where the money goes</p>
							<div className="mt-6 space-y-4">
								{spendingByCategory.length === 0 && (
									<p className="text-sm text-gray-500">No expense data yet.</p>
								)}
								{spendingByCategory.map((item) => {
									const max = spendingByCategory[0]?.total || 1;
									return (
										<div key={item.category}>
											<div className="flex items-center justify-between text-sm">
												<span>{item.category}</span>
												<span className="text-gray-600">{formatMoney(item.total)}</span>
											</div>
											<div className="mt-2 h-2 rounded-full bg-lime-100">
												<div
													className={`h-2 rounded-full ${
														categoryPalette[item.category] || categoryPalette.Other
													}`}
													style={{ width: `${Math.round((item.total / max) * 100)}%` }}
												/>
											</div>
										</div>
									);
								})}
							</div>
						</div>
					</div>

					<div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<h2 className="text-lg font-semibold">Largest Expense</h2>
							{highestExpense ? (
								<div className="mt-4">
									<p className="text-2xl font-semibold">
										{formatMoney(highestExpense.amount)}
									</p>
									<p className="text-sm text-gray-600">
										{highestExpense.description} · {highestExpense.category}
									</p>
									<p className="text-xs text-gray-500 mt-2">{highestExpense.date}</p>
								</div>
							) : (
								<p className="mt-4 text-sm text-gray-500">No expenses recorded yet.</p>
							)}
						</div>

						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<h2 className="text-lg font-semibold">Quick Tips</h2>
							<ul className="mt-4 space-y-3 text-sm text-gray-600">
								<li>Set a weekly cap for dining and subscriptions.</li>
								<li>Move surplus income into a savings account immediately.</li>
								<li>Batch pay bills on one day to reduce missed payments.</li>
							</ul>
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
}
