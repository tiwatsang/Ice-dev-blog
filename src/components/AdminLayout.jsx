import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FileText,
  FolderOpen,
  User,
  Bell,
  RotateCcw,
  SquareArrowOutUpRight,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const menuItems = [
  {
    label: "Article management",
    path: "/admin/articles",
    icon: FileText,
  },
  {
    label: "Category management",
    path: "/admin/categories",
    icon: FolderOpen,
  },
  {
    label: "Profile",
    path: "/admin/profile",
    icon: User,
  },
  {
    label: "Notification",
    path: "/admin/notifications",
    icon: Bell,
  },
  {
    label: "Reset password",
    path: "/admin/reset-password",
    icon: RotateCcw,
  },
];

function AdminLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] flex flex-col md:flex-row">
      {/* Sidebar ด้านซ้าย */}
      <aside className="w-full md:w-64 bg-[#EFEEEB] border-b md:border-b-0 md:border-r border-[#DAD6D1] flex flex-col justify-between flex-shrink-0">
        <div>
          {/* โลโก้และป้าย Admin panel */}
          <div className="px-6 py-8">
            <Link to="/" className="text-3xl font-bold text-[#26231E] tracking-tight">
              hh<span className="text-[#12B76A]">.</span>
            </Link>
            <p className="text-sm font-medium text-[#F26419] mt-1">
              Admin panel
            </p>
          </div>

          {/* เมนูหลัก 5 รายการ */}
          <nav className="flex flex-row md:flex-col overflow-x-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-6 py-3.5 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[#DAD6D1] text-[#26231E] font-semibold"
                      : "text-[#75716B] hover:bg-[#DAD6D1]/50 hover:text-[#26231E]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* เมนูด้านล่างสุด */}
        <div className="py-4 border-t border-[#DAD6D1] flex flex-row md:flex-col">
          <Link
            to="/"
            className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-[#75716B] hover:text-[#26231E] transition-colors"
          >
            <SquareArrowOutUpRight className="w-4 h-4" />
            <span>hh. website</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-[#75716B] hover:text-[#26231E] transition-colors text-left"
          >
            <LogOut className="w-4 h-4" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* พื้นที่เนื้อหาหลักฝั่งขวา */}
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}

export default AdminLayout;
