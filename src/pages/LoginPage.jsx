import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { NavBar } from "../components/ui/nav-herosection";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    const result = login({ email, password });
    if (!result.success) {
      setErrorMessage(result.message);
      toast.error("Log in failed", {
        description: result.message,
      });
      return;
    }

    toast.success("Welcome back!", {
      description: `Logged in as ${result.user.name}`,
    });
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] flex flex-col">
      <NavBar />

      <main className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="bg-[#EFEEEB] rounded-2xl max-w-xl w-full px-6 md:px-16 py-10 md:py-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#26231E] text-center mb-8">
            Log in
          </h1>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#75716B]">
                Email
              </label>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrorMessage("");
                }}
                className={`w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] placeholder:text-[#75716B] border focus:outline-none ${
                  errorMessage ? "border-red-500" : "border-[#DAD6D1]"
                }`}
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#75716B]">
                Password
              </label>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrorMessage("");
                }}
                className={`w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] placeholder:text-[#75716B] border focus:outline-none ${
                  errorMessage ? "border-red-500" : "border-[#DAD6D1]"
                }`}
              />
            </div>

            {/* แสดง Error Message */}
            {errorMessage && (
              <p className="text-xs text-red-500">{errorMessage}</p>
            )}

            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                className="px-10 py-3 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
              >
                Log in
              </button>
            </div>
          </form>

          <p className="text-center text-sm text-[#75716B] mt-6">
            Don't have any account?{" "}
            <Link
              to="/signup"
              className="text-[#26231E] font-semibold underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;
