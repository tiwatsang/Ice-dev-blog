import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { NavBar } from "../components/ui/nav-herosection";
import { useAuth } from "../context/AuthContext";

function SignUpPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Please enter your username";
    } else if (formData.username.trim().length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Email must be a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Please enter your password";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = signUp(formData);
    if (!result.success) {
      setErrors({ [result.field]: result.message });
      return;
    }

    setIsSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] flex flex-col">
      <NavBar />

      <main className="flex-grow flex items-center justify-center px-4 py-12">
        {isSuccess ? (
          /* หน้าจอ Success State หลังสมัครสมาชิกสำเร็จ */
          <div className="bg-[#EFEEEB] rounded-2xl max-w-xl w-full px-8 py-14 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#12B76A] flex items-center justify-center mx-auto">
              <Check className="w-9 h-9 text-white stroke-[3]" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-[#26231E]">
              Registration success
            </h1>

            <div>
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="px-9 py-3 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        ) : (
          /* ฟอร์มสมัครสมาชิก */
          <div className="bg-[#EFEEEB] rounded-2xl max-w-xl w-full px-6 md:px-16 py-10 md:py-12">
            <h1 className="text-3xl md:text-4xl font-bold text-[#26231E] text-center mb-8">
              Sign up
            </h1>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#75716B]">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] placeholder:text-[#75716B] border focus:outline-none ${
                    errors.name ? "border-red-500" : "border-[#DAD6D1]"
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-red-500">{errors.name}</p>
                )}
              </div>

              {/* Username */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#75716B]">
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  value={formData.username}
                  onChange={handleChange}
                  className={`w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] placeholder:text-[#75716B] border focus:outline-none ${
                    errors.username ? "border-red-500" : "border-[#DAD6D1]"
                  }`}
                />
                {errors.username && (
                  <p className="text-xs text-red-500">{errors.username}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#75716B]">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] placeholder:text-[#75716B] border focus:outline-none ${
                    errors.email ? "border-red-500" : "border-[#DAD6D1]"
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#75716B]">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] placeholder:text-[#75716B] border focus:outline-none ${
                    errors.password ? "border-red-500" : "border-[#DAD6D1]"
                  }`}
                />
                {errors.password && (
                  <p className="text-xs text-red-500">{errors.password}</p>
                )}
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  type="submit"
                  className="px-10 py-3 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
                >
                  Sign up
                </button>
              </div>
            </form>

            <p className="text-center text-sm text-[#75716B] mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#26231E] font-semibold underline"
              >
                Log in
              </Link>
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default SignUpPage;
