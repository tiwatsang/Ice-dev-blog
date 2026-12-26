import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { toast } from "sonner";
import { NavBar } from "../components/ui/nav-herosection";
import MemberSidebar from "../components/MemberSidebar";
import { useAuth } from "../context/AuthContext";

function ResetPasswordPage() {
  const navigate = useNavigate();
  const { currentUser, changePassword } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
    }
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  const validate = () => {
    const newErrors = {};
    if (!currentPassword) {
      newErrors.currentPassword = "Please enter your current password";
    }
    if (!newPassword) {
      newErrors.newPassword = "Please enter your new password";
    } else if (newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }
    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your new password";
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    return newErrors;
  };

  // กดปุ่มฟอร์ม -> ตรวจความถูกต้องก่อน แล้วเปิด Modal ยืนยัน
  const handleOpenConfirm = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsConfirmOpen(true);
  };

  // กดยืนยันใน Modal -> เปลี่ยนรหัสผ่านจริง
  const handleConfirmReset = () => {
    const result = changePassword({ currentPassword, newPassword });
    setIsConfirmOpen(false);

    if (!result.success) {
      setErrors({ currentPassword: result.message });
      toast.error("Reset password failed", { description: result.message });
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    toast.success("Password reset!", {
      description: "Your password has been successfully updated",
    });
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] flex flex-col">
      <NavBar />

      <main className="flex-grow max-w-5xl w-full mx-auto px-6 md:px-12 py-8 md:py-12">
        {/* ส่วนหัว */}
        <div className="flex items-center gap-3 mb-8">
          {currentUser.avatar ? (
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-11 h-11 rounded-full object-cover"
            />
          ) : (
            <div className="w-11 h-11 rounded-full bg-[#DAD6D1] flex items-center justify-center text-[#75716B]">
              <User className="w-6 h-6" />
            </div>
          )}
          <div className="flex items-center gap-2 text-lg md:text-xl font-bold">
            <span className="text-[#75716B]">{currentUser.name}</span>
            <span className="text-[#DAD6D1]">|</span>
            <span className="text-[#26231E]">Reset password</span>
          </div>
        </div>

        {/* เนื้อหาหลัก */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <MemberSidebar />

          <div className="flex-1 w-full bg-[#EFEEEB] rounded-2xl p-6 md:p-10">
            <form onSubmit={handleOpenConfirm} className="space-y-5 max-w-md">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#75716B]">
                  Current password
                </label>
                <input
                  type="password"
                  placeholder="Current password"
                  value={currentPassword}
                  onChange={(e) => {
                    setCurrentPassword(e.target.value);
                    setErrors((prev) => ({ ...prev, currentPassword: "" }));
                  }}
                  className={`w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] border focus:outline-none ${
                    errors.currentPassword ? "border-red-500" : "border-[#DAD6D1]"
                  }`}
                />
                {errors.currentPassword && (
                  <p className="text-xs text-red-500">{errors.currentPassword}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#75716B]">
                  New password
                </label>
                <input
                  type="password"
                  placeholder="New password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setErrors((prev) => ({ ...prev, newPassword: "" }));
                  }}
                  className={`w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] border focus:outline-none ${
                    errors.newPassword ? "border-red-500" : "border-[#DAD6D1]"
                  }`}
                />
                {errors.newPassword && (
                  <p className="text-xs text-red-500">{errors.newPassword}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#75716B]">
                  Confirm new password
                </label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setErrors((prev) => ({ ...prev, confirmPassword: "" }));
                  }}
                  className={`w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] border focus:outline-none ${
                    errors.confirmPassword ? "border-red-500" : "border-[#DAD6D1]"
                  }`}
                />
                {errors.confirmPassword && (
                  <p className="text-xs text-red-500">{errors.confirmPassword}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-8 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
                >
                  Reset password
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Dialog ยืนยันการเปลี่ยนรหัสผ่าน */}
      {isConfirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setIsConfirmOpen(false)}
        >
          <div
            className="bg-[#F9F8F6] rounded-2xl max-w-md w-full p-8 text-center relative space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsConfirmOpen(false)}
              className="absolute top-4 right-5 text-[#75716B] hover:text-[#26231E] text-lg"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-[#26231E] pt-2">
              Reset password
            </h2>
            <p className="text-sm text-[#75716B]">
              Do you want to reset your password?
            </p>

            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsConfirmOpen(false)}
                className="px-8 py-2.5 rounded-full border border-[#75716B] bg-white text-[#26231E] text-sm font-medium hover:bg-[#EFEEEB] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-8 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResetPasswordPage;
