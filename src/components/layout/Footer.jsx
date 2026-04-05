import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="w-full bg-amber-900 text-amber-50">
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-lg font-semibold">FinTrack</div>
                <nav className="flex items-center gap-4 text-amber-200">
                    <Link className="hover:text-amber-50 transition" to="/">
                        Home
                    </Link>
                    <Link className="hover:text-amber-50 transition" to="/dashboard">
                        Dashboard
                    </Link>
                    <Link className="hover:text-amber-50 transition" to="/transactions">
                        Transactions
                    </Link>
                    <Link className="hover:text-amber-50 transition" to="/insights">
                        Insights
                    </Link>
                </nav>
                <div className="text-sm text-amber-200">© 2026 FinTrack</div>
            </div>
        </footer>
    );
}