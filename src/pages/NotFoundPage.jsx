import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import { NavBar, Footer } from "../components/ui/nav-herosection";

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] flex flex-col">
      <NavBar />

      <main className="flex-grow flex flex-col items-center justify-center text-center px-6 py-20 space-y-5">
        <div className="w-14 h-14 rounded-full border-2 border-[#26231E] flex items-center justify-center">
          <AlertCircle className="w-8 h-8 text-[#26231E]" />
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-[#26231E]">
          Page Not Found
        </h1>

        <Link
          to="/"
          className="px-8 py-3 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
        >
          Go To Homepage
        </Link>
      </main>

      <Footer />
    </div>
  );
}

export default NotFoundPage;
