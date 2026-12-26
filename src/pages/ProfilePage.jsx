import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { toast } from "sonner";
import { NavBar } from "../components/ui/nav-herosection";
import MemberSidebar from "../components/MemberSidebar";
import { useAuth } from "../context/AuthContext";

function ProfilePage() {
  const navigate = useNavigate();
  const { currentUser, updateProfile } = useAuth();
  const fileInputRef = useRef(null);

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    setName(currentUser.name || "");
    setUsername(currentUser.username || "");
    setAvatar(currentUser.avatar || "");
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !username.trim()) {
      setError("Name and Username cannot be empty");
      return;
    }

    const result = updateProfile({ name, username, avatar });
    if (!result.success) {
      setError(result.message);
      toast.error("Update failed", { description: result.message });
      return;
    }

    toast.success("Saved profile", {
      description: "Your profile has been successfully updated",
    });
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] flex flex-col">
      <NavBar />

      <main className="flex-grow max-w-5xl w-full mx-auto px-6 md:px-12 py-8 md:py-12">
        {/* ส่วนหัวแสดงรูปโปรไฟล์ + ชื่อ + หมวดหน้า */}
        <div className="flex items-center gap-3 mb-8">
          {avatar ? (
            <img
              src={avatar}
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
            <span className="text-[#26231E]">Profile</span>
          </div>
        </div>

        {/* เนื้อหาหลัก: Sidebar ซ้าย + การ์ดฟอร์มขวา */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <MemberSidebar />

          <div className="flex-1 w-full bg-[#EFEEEB] rounded-2xl p-6 md:p-10">
            {/* ส่วนอัปโหลดรูปโปรไฟล์ */}
            <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-[#DAD6D1]">
              {avatar ? (
                <img
                  src={avatar}
                  alt="Profile preview"
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-[#DAD6D1] flex items-center justify-center text-[#75716B]">
                  <User className="w-12 h-12" />
                </div>
              )}

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-2.5 rounded-full bg-white border border-[#75716B] text-sm font-medium text-[#26231E] hover:bg-[#F9F8F6] transition-colors"
                >
                  Upload profile picture
                </button>
              </div>
            </div>

            {/* ฟอร์มแก้ไขข้อมูล */}
            <form onSubmit={handleSubmit} className="space-y-5 pt-8 max-w-md">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#75716B]">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] border border-[#DAD6D1] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#75716B]">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] border border-[#DAD6D1] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#75716B]">
                  Email
                </label>
                <input
                  type="email"
                  value={currentUser.email}
                  disabled
                  className="w-full bg-transparent px-1 py-2 text-sm text-[#75716B] cursor-not-allowed"
                />
              </div>

              {error && <p className="text-xs text-red-500">{error}</p>}

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-9 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ProfilePage;
