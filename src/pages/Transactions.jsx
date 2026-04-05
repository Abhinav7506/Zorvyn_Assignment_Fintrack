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

function formatMoney(value) {
	return value.toLocaleString("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0,
	});
}

export default function Transactions() {
	const [role, setRole] = useState("viewer");
	const [transactions, setTransactions] = useState(seedTransactions);
	const [query, setQuery] = useState("");
	const [typeFilter, setTypeFilter] = useState("all");
	const [categoryFilter, setCategoryFilter] = useState("all");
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

	const filteredTransactions = useMemo(() => {
		const normalized = query.trim().toLowerCase();
		let result = transactions.filter((t) => {
			const matchesQuery =
				!normalized ||
				t.description.toLowerCase().includes(normalized) ||
				t.category.toLowerCase().includes(normalized);
			const matchesType = typeFilter === "all" || t.type === typeFilter;
			const matchesCategory = categoryFilter === "all" || t.category === categoryFilter;
			return matchesQuery && matchesType && matchesCategory;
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
	}, [transactions, query, typeFilter, categoryFilter, sortBy]);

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
							<h1 className="text-3xl md:text-4xl font-semibold">Transactions</h1>
							<p className="mt-2 text-gray-600">Review, filter, and manage your records.</p>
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
								<h2 className="text-lg font-semibold">All Transactions</h2>
								<p className="text-sm text-gray-600">Search, filter, and sort</p>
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
									value={categoryFilter}
									onChange={(e) => setCategoryFilter(e.target.value)}
									className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
								>
									{categories.map((category) => (
										<option key={category} value={category}>
											{category === "all" ? "All categories" : category}
										</option>
									))}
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
				</section>
			</main>
			<Footer />
		</>
	);
}
