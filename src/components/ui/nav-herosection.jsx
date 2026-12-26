import { Link } from "react-router-dom";
import { UserRound, Globe } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export function NavBar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-20 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-[#26231E] tracking-tight">
          hh.
        </Link>

        {currentUser ? (
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-[#26231E]">
              {currentUser.name}
            </span>
            <button
              type="button"
              onClick={logout}
              className="px-6 py-2.5 rounded-full border border-[#75716B] text-[#26231E] text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Log out
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <Link
              to="/login"
              className="px-8 py-2.5 rounded-full border border-[#75716B] text-[#26231E] text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="px-8 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-black/80 transition-colors"
            >
              Sign up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export function HeroSection() {
  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4 text-center lg:text-right space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-[#26231E] leading-tight">
              Stay <br className="hidden lg:inline" />
              Informed, <br />
              Stay Inspired
            </h1>
            <p className="text-sm md:text-base text-[#75716B] leading-relaxed">
              Discover a World of Knowledge at Your Fingertips. Your Daily Dose of Inspiration and Information.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <img
              src="/img/26-03-20 Stu-2 Day 2-01003.jpg"
              alt="Author with a cat"
              className="w-full max-w-[340px] h-[440px] rounded-2xl object-cover object-top"
            />
          </div>

          <div className="lg:col-span-4 text-left space-y-3">
            <span className="text-xs font-medium text-[#75716B] uppercase tracking-wider">
              -Author
            </span>
            <h2 className="text-2xl font-bold text-[#26231E]">
              Tiwat S.
            </h2>
            <div className="text-sm text-[#75716B] space-y-4 leading-relaxed">
              <p>
                I am a photographer who captures moments through unconventional methods and creates visual art. Beyond photography, I am passionate about exploring and learning new things, even in completely different fields.
              </p>
              <p>
                Currently, I’m interested in programming, so I’m learning how to code at TechUp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-[#EFEEEB] py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-5">
          <span className="text-sm font-medium text-[#26231E]">
            Get in touch
          </span>

          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-6 h-6 rounded-full bg-[#43403B] text-white flex items-center justify-center hover:opacity-80 transition"
            >
              <UserRound className="w-3.5 h-3.5 fill-current stroke-none" />
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-6 h-6 rounded-full bg-[#43403B] text-white flex items-center justify-center hover:opacity-80 transition"
            >
              <Globe className="w-4 h-4 fill-current" />
            </a>

            <a
              href="https://google.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Google"
              className="w-6 h-6 rounded-full bg-[#43403B] text-white flex items-center justify-center text-xs font-bold hover:opacity-80 transition"
            >
              G
            </a>
          </div>
        </div>

        <Link
          to="/"
          className="text-sm font-medium text-[#26231E] underline hover:opacity-80 transition"
        >
          Home page
        </Link>
      </div>
    </footer>
  );
}
