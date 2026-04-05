import { useMemo, useState } from "react";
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

export default function Dashboard() {
	const [role, setRole] = useState("viewer");
	const [transactions, setTransactions] = useState(seedTransactions);
	const [query, setQuery] = useState("");
	const [typeFilter, setTypeFilter] = useState("all");
	const [sortBy, setSortBy] = useState("date-desc");
	const [formOpen, setFormOpen] = useState(false);
	const [editingId, setEditingId] = useState(null);
	const [formData, setFormData] = useState({
		date: "",
		description: "",
		category: "Food",
		type: "expense",
		amount: "",
	});

	const isAdmin = role === "admin";

	const categories = useMemo(() => {
		const set = new Set(transactions.map((t) => t.category));
		return ["all", ...Array.from(set)];
	}, [transactions]);

	const summary = useMemo(() => {
		const income = transactions
			.filter((t) => t.type === "income")
			.reduce((sum, t) => sum + t.amount, 0);
		const expenses = transactions
			.filter((t) => t.type === "expense")
			.reduce((sum, t) => sum + t.amount, 0);
		const balance = income - expenses;
		return { income, expenses, balance };
	}, [transactions]);

	const filteredTransactions = useMemo(() => {
		const normalized = query.trim().toLowerCase();
		let result = transactions.filter((t) => {
			const matchesQuery =
				!normalized ||
				t.description.toLowerCase().includes(normalized) ||
				t.category.toLowerCase().includes(normalized);
			const matchesType = typeFilter === "all" || t.type === typeFilter;
			return matchesQuery && matchesType;
		});

		if (sortBy === "date-asc") {
			result = result.sort((a, b) => a.date.localeCompare(b.date));
		} else if (sortBy === "date-desc") {
			result = result.sort((a, b) => b.date.localeCompare(a.date));
		} else if (sortBy === "amount-asc") {
			result = result.sort((a, b) => a.amount - b.amount);
		} else if (sortBy === "amount-desc") {
			result = result.sort((a, b) => b.amount - a.amount);
		}

		return result;
	}, [transactions, query, typeFilter, sortBy]);

	const monthlyTrend = useMemo(() => {
		const now = new Date("2026-04-01");
		const buckets = [];
		for (let i = 5; i >= 0; i -= 1) {
			const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
			const key = date.toISOString().slice(0, 7);
			buckets.push({
				key,
				label: date.toLocaleString("en-IN", { month: "short" }),
				income: 0,
				expense: 0,
			});
		}

		transactions.forEach((t) => {
			const key = t.date.slice(0, 7);
			const bucket = buckets.find((b) => b.key === key);
			if (bucket) {
				if (t.type === "income") bucket.income += t.amount;
				if (t.type === "expense") bucket.expense += t.amount;
			}
		});

		return buckets;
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

	const insights = useMemo(() => {
		const topCategory = spendingByCategory[0];
		const current = monthlyTrend[monthlyTrend.length - 1];
		const previous = monthlyTrend[monthlyTrend.length - 2];
		const monthDelta = previous
			? current.expense - previous.expense
			: current.expense;
		const savingsRate = summary.income
			? Math.max(0, Math.round(((summary.income - summary.expenses) / summary.income) * 100))
			: 0;

		return {
			topCategory,
			monthDelta,
			savingsRate,
		};
	}, [monthlyTrend, spendingByCategory, summary]);

	const handleFormChange = (event) => {
		const { name, value } = event.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const resetForm = () => {
		setFormData({
			date: "",
			description: "",
			category: "Food",
			type: "expense",
			amount: "",
		});
		setEditingId(null);
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		const amount = Number(formData.amount);
		if (!formData.date || !formData.description || !amount) return;

		if (editingId) {
			setTransactions((prev) =>
				prev.map((t) =>
					t.id === editingId
						? { ...t, ...formData, amount: Number(formData.amount) }
						: t
				)
			);
		} else {
			setTransactions((prev) => [
				{
					id: `t-${Date.now()}`,
					...formData,
					amount: Number(formData.amount),
				},
				...prev,
			]);
		}

		resetForm();
		setFormOpen(false);
	};

	const handleEdit = (transaction) => {
		if (!isAdmin) return;
		setEditingId(transaction.id);
		setFormData({
			date: transaction.date,
			description: transaction.description,
			category: transaction.category,
			type: transaction.type,
			amount: String(transaction.amount),
		});
		setFormOpen(true);
	};

	return (
		<>
			<Navbar />
			<main className="min-h-screen bg-lime-100 text-gray-900 pt-20">
				<section className="max-w-7xl mx-auto px-6 py-10">
					<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
						<div>
							<h1 className="text-3xl md:text-4xl font-semibold">Dashboard</h1>
							<p className="mt-2 text-gray-600">
								A quick snapshot of balances, trends, and recent activity.
							</p>
						</div>
						<div className="flex items-center gap-3">
							<label className="text-sm text-gray-600">Role</label>
							<select
								value={role}
								onChange={(e) => setRole(e.target.value)}
								className="rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm"
							>
								<option value="viewer">Viewer</option>
								<option value="admin">Admin</option>
							</select>
							{isAdmin && (
								<button
									onClick={() => {
										setFormOpen((prev) => !prev);
										if (formOpen) resetForm();
									}}
									className="rounded-lg bg-amber-800 px-4 py-2 text-sm text-white hover:bg-amber-700 transition"
								>
									{formOpen ? "Close" : "Add Transaction"}
								</button>
							)}
						</div>
					</div>

					<div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<p className="text-sm text-gray-600">Total Balance</p>
							<p className="mt-2 text-3xl font-semibold text-gray-900">
								{formatMoney(summary.balance)}
							</p>
							<p className="mt-2 text-sm text-amber-700">Updated just now</p>
						</div>
						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<p className="text-sm text-gray-600">Monthly Income</p>
							<p className="mt-2 text-3xl font-semibold text-gray-900">
								{formatMoney(summary.income)}
							</p>
							<p className="mt-2 text-sm text-amber-700">Includes salary + side income</p>
						</div>
						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<p className="text-sm text-gray-600">Monthly Expenses</p>
							<p className="mt-2 text-3xl font-semibold text-gray-900">
								{formatMoney(summary.expenses)}
							</p>
							<p className="mt-2 text-sm text-amber-700">Bills, food, and lifestyle</p>
						</div>
					</div>

					<div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
						<div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<div className="flex items-center justify-between">
								<div>
									<h2 className="text-lg font-semibold">Balance Trend</h2>
									<p className="text-sm text-gray-600">Last 6 months overview</p>
								</div>
							</div>
							<div className="mt-6 grid grid-cols-6 gap-4 items-end h-48">
								{monthlyTrend.map((month) => {
									const total = month.income + month.expense;
									const incomeHeight = total ? Math.round((month.income / total) * 100) : 0;
									const expenseHeight = total ? Math.round((month.expense / total) * 100) : 0;
									return (
										<div key={month.key} className="flex flex-col items-center gap-3">
											<div className="flex flex-col justify-end h-32 w-10">
												<div
													className="rounded-t-lg bg-amber-400"
													style={{ height: `${incomeHeight}%` }}
												/>
												<div
													className="rounded-b-lg bg-amber-800"
													style={{ height: `${expenseHeight}%` }}
												/>
											</div>
											<span className="text-xs text-gray-600">{month.label}</span>
										</div>
									);
								})}
							</div>
							<div className="mt-4 flex items-center gap-4 text-xs text-gray-600">
								<span className="flex items-center gap-2">
									<span className="h-2 w-2 rounded-full bg-amber-400" /> Income
								</span>
								<span className="flex items-center gap-2">
									<span className="h-2 w-2 rounded-full bg-amber-800" /> Expense
								</span>
							</div>
						</div>

						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<h2 className="text-lg font-semibold">Spending Breakdown</h2>
							<p className="text-sm text-gray-600">Category split</p>
							<div className="mt-6 space-y-4">
								{spendingByCategory.length === 0 && (
									<p className="text-sm text-gray-500">No expenses yet.</p>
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

					{formOpen && isAdmin && (
						<div className="mt-8 rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<h3 className="text-lg font-semibold">
								{editingId ? "Edit Transaction" : "New Transaction"}
							</h3>
							<form className="mt-4 grid grid-cols-1 md:grid-cols-5 gap-4" onSubmit={handleSubmit}>
								<input
									type="date"
									name="date"
									value={formData.date}
									onChange={handleFormChange}
									className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
								/>
								<input
									type="text"
									name="description"
									value={formData.description}
									onChange={handleFormChange}
									placeholder="Description"
									className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
								/>
								<input
									type="text"
									name="category"
									value={formData.category}
									onChange={handleFormChange}
									placeholder="Category"
									className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
								/>
								<select
									name="type"
									value={formData.type}
									onChange={handleFormChange}
									className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
								>
									<option value="income">Income</option>
									<option value="expense">Expense</option>
								</select>
								<input
									type="number"
									name="amount"
									value={formData.amount}
									onChange={handleFormChange}
									placeholder="Amount"
									className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
								/>
								<div className="md:col-span-5 flex items-center gap-3">
									<button
										type="submit"
										className="rounded-lg bg-amber-800 px-4 py-2 text-sm text-white hover:bg-amber-700 transition"
									>
										{editingId ? "Update" : "Add"}
									</button>
									<button
										type="button"
										onClick={() => {
											resetForm();
											setFormOpen(false);
										}}
										className="rounded-lg border border-amber-900 px-4 py-2 text-sm text-amber-900 hover:bg-amber-900 hover:text-white transition"
									>
										Cancel
									</button>
								</div>
							</form>
						</div>
					)}

					<div className="mt-8 rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
						<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
							<div>
								<h2 className="text-lg font-semibold">Recent Transactions</h2>
								<p className="text-sm text-gray-600">Filter and search activity</p>
							</div>
							<div className="flex flex-wrap items-center gap-3">
								<input
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									placeholder="Search by name or category"
									className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
								/>
								<select
									value={typeFilter}
									onChange={(e) => setTypeFilter(e.target.value)}
									className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
								>
									<option value="all">All types</option>
									<option value="income">Income</option>
									<option value="expense">Expense</option>
								</select>
								<select
									value={sortBy}
									onChange={(e) => setSortBy(e.target.value)}
									className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
								>
									<option value="date-desc">Newest first</option>
									<option value="date-asc">Oldest first</option>
									<option value="amount-desc">Amount: high to low</option>
									<option value="amount-asc">Amount: low to high</option>
								</select>
							</div>
						</div>

						<div className="mt-6 overflow-x-auto">
							{filteredTransactions.length === 0 ? (
								<div className="rounded-xl border border-dashed border-gray-200 p-8 text-center text-gray-500">
									No transactions match this filter.
								</div>
							) : (
								<table className="w-full text-sm">
									<thead>
										<tr className="text-left text-gray-500 border-b">
											<th className="py-3">Date</th>
											<th className="py-3">Description</th>
											<th className="py-3">Category</th>
											<th className="py-3">Type</th>
											<th className="py-3 text-right">Amount</th>
											{isAdmin && <th className="py-3 text-right">Actions</th>}
										</tr>
									</thead>
									<tbody>
										{filteredTransactions.map((t) => (
											<tr key={t.id} className="border-b last:border-b-0">
												<td className="py-3 text-gray-600">{t.date}</td>
												<td className="py-3">{t.description}</td>
												<td className="py-3">{t.category}</td>
												<td className="py-3 capitalize">{t.type}</td>
												<td
													className={`py-3 text-right font-medium ${
														t.type === "income" ? "text-emerald-600" : "text-rose-600"
													}`}
												>
													{t.type === "expense" ? "-" : "+"}
													{formatMoney(t.amount)}
												</td>
												{isAdmin && (
													<td className="py-3 text-right">
														<button
															onClick={() => handleEdit(t)}
															className="text-amber-800 hover:text-amber-700 text-xs"
														>
															Edit
														</button>
													</td>
												)}
											</tr>
										))}
									</tbody>
								</table>
							)}
						</div>
					</div>

					<div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<p className="text-sm text-gray-600">Highest Spending Category</p>
							<p className="mt-2 text-2xl font-semibold">
								{insights.topCategory ? insights.topCategory.category : "—"}
							</p>
							<p className="mt-1 text-sm text-gray-500">
								{insights.topCategory
									? formatMoney(insights.topCategory.total)
									: "No expenses yet"}
							</p>
						</div>
						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<p className="text-sm text-gray-600">Monthly Comparison</p>
							<p className="mt-2 text-2xl font-semibold">
								{insights.monthDelta >= 0 ? "+" : "-"}
								{formatMoney(Math.abs(insights.monthDelta))}
							</p>
							<p className="mt-1 text-sm text-gray-500">Compared to last month</p>
						</div>
						<div className="rounded-2xl bg-white p-6 shadow-sm border border-lime-200">
							<p className="text-sm text-gray-600">Savings Rate</p>
							<p className="mt-2 text-2xl font-semibold">{insights.savingsRate}%</p>
							<p className="mt-1 text-sm text-gray-500">Income kept after expenses</p>
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
}
