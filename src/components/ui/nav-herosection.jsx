import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Globe,
  Bell,
  ChevronDown,
  User,
  RotateCcw,
  SquareArrowOutUpRight,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const mockNotifications = [
  {
    id: 1,
    name: "Jacob Jones",
    action: "commented on your article: The Fascinating World of Cats: Why We Love Our Furry Friends",
    time: "4 hours ago",
    avatar: "https://cloudinary.com",
  },
  {
    id: 2,
    name: "Jacob Jones",
    action: "liked your article: The Fascinating World of Cats: Why We Love Our Furry Friends",
    time: "4 hours ago",
    avatar: "https://cloudinary.com",
  },
];

export function NavBar() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const [isNotiOpen, setIsNotiOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsNotiOpen(false);
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setIsMenuOpen(false);
    logout();
    navigate("/");
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-20 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-[#26231E] tracking-tight">
          hh.
        </Link>

        {currentUser ? (
          <div ref={dropdownRef} className="flex items-center gap-4 relative">
            {/* ปุ่มกระดิ่ง Notification */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsNotiOpen((prev) => !prev);
                  setIsMenuOpen(false);
                }}
                aria-label="Notifications"
                className="w-10 h-10 rounded-full border border-[#DAD6D1] flex items-center justify-center text-[#43403B] hover:bg-[#F9F8F6] relative"
              >
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 rounded-full bg-red-500 absolute top-2 right-2.5" />
              </button>

              {isNotiOpen && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-2xl shadow-lg border border-[#EFEEEB] p-4 space-y-4 z-50">
                  {mockNotifications.map((item) => (
                    <div key={item.id} className="flex items-start gap-3">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="text-xs leading-relaxed">
                        <p className="text-[#43403B]">
                          <span className="font-bold text-[#26231E]">
                            {item.name}
                          </span>{" "}
                          {item.action}
                        </p>
                        <p className="text-[#F26419] mt-0.5">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ปุ่มโปรไฟล์ + Dropdown Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen((prev) => !prev);
                  setIsNotiOpen(false);
                }}
                className="flex items-center gap-2.5 hover:opacity-80"
              >
                {currentUser.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-[#DAD6D1] flex items-center justify-center text-[#75716B]">
                    <User className="w-5 h-5" />
                  </div>
                )}
                <span className="text-sm font-medium text-[#43403B] hidden sm:inline">
                  {currentUser.name}
                </span>
                <ChevronDown className="w-4 h-4 text-[#75716B]" />
              </button>

              {isMenuOpen && (
                <div className="absolute right-0 mt-3 w-52 bg-white rounded-xl shadow-lg border border-[#EFEEEB] py-2 z-50">
                  <Link
                    to="/profile"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#43403B] hover:bg-[#F9F8F6]"
                  >
                    <User className="w-4 h-4 text-[#75716B]" />
                    <span>Profile</span>
                  </Link>

                  <Link
                    to="/reset-password"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#43403B] hover:bg-[#F9F8F6]"
                  >
                    <RotateCcw className="w-4 h-4 text-[#75716B]" />
                    <span>Reset password</span>
                  </Link>

                  <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#43403B] hover:bg-[#F9F8F6]"
                  >
                    <SquareArrowOutUpRight className="w-4 h-4 text-[#75716B]" />
                    <span>Admin panel</span>
                  </Link>

                  <hr className="my-1.5 border-[#EFEEEB]" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#43403B] hover:bg-[#F9F8F6] text-left"
                  >
                    <LogOut className="w-4 h-4 text-[#75716B]" />
                    <span>Log out</span>
                  </button>
                </div>
              )}
            </div>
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
