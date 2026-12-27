import { useState, useRef, useEffect } from "react";
import { User } from "lucide-react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { useAuth } from "../../context/AuthContext";

function AdminProfilePage() {
  const { currentUser, updateProfile } = useAuth();
  const fileInputRef = useRef(null);

  const [name, setName] = useState(currentUser?.name || "Thompson P.");
  const [username, setUsername] = useState(currentUser?.username || "thompson");
  const [email] = useState(currentUser?.email || "thompson.p@gmail.com");
  const [avatar, setAvatar] = useState(currentUser?.avatar || "");
  const [bio, setBio] = useState(
    "I am a pet enthusiast and freelance writer who specializes in animal behavior and care. With a deep love for cats, I enjoy sharing insights on feline companionship and wellness."
  );

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || "");
      setUsername(currentUser.username || "");
      setAvatar(currentUser.avatar || "");
    }
  }, [currentUser]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onloadend = () => setAvatar(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim() || !username.trim()) {
      toast.error("Name and Username are required");
      return;
    }

    if (currentUser) {
      const result = updateProfile({ name, username, avatar });
      if (!result.success) {
        toast.error("Update failed", { description: result.message });
        return;
      }
    }

    toast.success("Saved profile", {
      description: "Your profile has been successfully updated",
    });
  };

  return (
    <AdminLayout>
      <header className="px-6 md:px-10 py-6 border-b border-[#EFEEEB] flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-[#26231E]">Profile</h1>
        <button
          type="button"
          onClick={handleSave}
          className="px-8 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
        >
          Save
        </button>
      </header>

      <div className="p-6 md:p-10 max-w-2xl space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-[#EFEEEB]">
          {avatar ? (
            <img
              src={avatar}
              alt={name}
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
              className="px-6 py-2.5 rounded-full border border-[#75716B] bg-white text-[#26231E] text-sm font-medium hover:bg-[#EFEEEB] transition-colors"
            >
              Upload profile picture
            </button>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div className="space-y-1.5 max-w-md">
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

          <div className="space-y-1.5 max-w-md">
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

          <div className="space-y-1.5 max-w-md">
            <label className="block text-sm font-medium text-[#75716B]">
              Email
            </label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full bg-white/60 rounded-lg px-4 py-3 text-sm text-[#75716B] border border-[#DAD6D1] cursor-not-allowed"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[#75716B]">
              Bio (max 120 letters)
            </label>
            <textarea
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-white rounded-lg p-4 text-sm text-[#26231E] border border-[#DAD6D1] focus:outline-none"
            />
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}

export default AdminProfilePage;
