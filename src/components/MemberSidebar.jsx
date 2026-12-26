import { Link, useLocation } from "react-router-dom";
import { User, RotateCcw } from "lucide-react";

function MemberSidebar() {
  const location = useLocation();
  const isProfile = location.pathname === "/profile";
  const isResetPassword = location.pathname === "/reset-password";

  return (
    <aside className="w-full md:w-56 flex flex-row md:flex-col gap-2 border-b md:border-b-0 border-[#EFEEEB] pb-4 md:pb-0">
      <Link
        to="/profile"
        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
          isProfile
            ? "text-[#26231E] font-semibold bg-[#EFEEEB]/60 md:bg-transparent"
            : "text-[#75716B] hover:text-[#26231E]"
        }`}
      >
        <User className="w-4 h-4" />
        <span>Profile</span>
      </Link>

      <Link
        to="/reset-password"
        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
          isResetPassword
            ? "text-[#26231E] font-semibold bg-[#EFEEEB]/60 md:bg-transparent"
            : "text-[#75716B] hover:text-[#26231E]"
        }`}
      >
        <RotateCcw className="w-4 h-4" />
        <span>Reset password</span>
      </Link>
    </aside>
  );
}

export default MemberSidebar;
