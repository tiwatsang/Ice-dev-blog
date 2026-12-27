import { useState } from "react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { useAuth } from "../../context/AuthContext";

function AdminResetPasswordPage() {
  const { currentUser, changePassword } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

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

  const handleConfirmReset = () => {
    setIsConfirmOpen(false);

    if (currentUser) {
      const result = changePassword({ currentPassword, newPassword });
      if (!result.success) {
        setErrors({ currentPassword: result.message });
        toast.error("Reset password failed", { description: result.message });
        return;
      }
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    toast.success("Password reset!", {
      description: "Your password has been successfully updated",
    });
  };

  return (
    <AdminLayout>
      <header className="px-6 md:px-10 py-6 border-b border-[#EFEEEB] flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-[#26231E]">
          Reset password
        </h1>
        <button
          type="button"
          onClick={handleOpenConfirm}
          className="px-6 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
        >
          Reset password
        </button>
      </header>

      <div className="p-6 md:p-10 max-w-md">
        <form onSubmit={handleOpenConfirm} className="space-y-5">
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
        </form>
      </div>

      {/* Modal ยืนยันการเปลี่ยนรหัสผ่าน */}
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
                className="px-8 py-2.5 rounded-full border border-[#75716B] bg-white text-[#26231E] text-sm font-medium hover:bg-[#EFEEEB]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-8 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B]"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

export default AdminResetPasswordPage;
