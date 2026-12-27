import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Image as ImageIcon, Trash2 } from "lucide-react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { useBlog } from "../../context/BlogContext";
import { useAuth } from "../../context/AuthContext";

function AdminArticleFormPage() {
  const { articleId } = useParams();
  const isEditMode = Boolean(articleId);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const { articles, categories, createArticle, updateArticle, deleteArticle } =
    useBlog();
  const { currentUser } = useAuth();

  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState(currentUser?.name || "Thompson P.");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // โหลดข้อมูลเดิมเมื่ออยู่ในโหมดแก้ไขบทความ
  useEffect(() => {
    if (!isEditMode) return;
    const existing = articles.find((a) => String(a.id) === String(articleId));
    if (existing) {
      setImage(existing.image || "");
      setCategory(existing.category || "");
      setAuthor(existing.author || currentUser?.name || "Thompson P.");
      setTitle(existing.title || "");
      setDescription(existing.description || "");
      setContent(existing.content || "");
    }
  }, [isEditMode, articleId, articles, currentUser]);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSave = (status) => {
    if (!title.trim() || !category) {
      toast.error("Please fill in Article title and Category");
      return;
    }

    const payload = {
      image:
        image ||
        "https://cloudinary.com",
      category,
      author,
      title: title.trim(),
      description: description.trim(),
      content: content.trim(),
      status,
    };

    if (isEditMode) {
      updateArticle(articleId, payload);
      toast.success(
        status === "published"
          ? "Article updated and published"
          : "Article updated and saved as draft",
        {
          description:
            status === "published"
              ? "Your article has been successfully published"
              : "You can publish article later",
        }
      );
    } else {
      createArticle(payload);
      toast.success(
        status === "published"
          ? "Create article and published"
          : "Create article and saved as draft",
        {
          description:
            status === "published"
              ? "Your article has been successfully published"
              : "You can publish article later",
        }
      );
    }

    navigate("/admin/articles");
  };

  const handleConfirmDelete = () => {
    deleteArticle(articleId);
    setIsDeleteOpen(false);
    toast.success("Article deleted");
    navigate("/admin/articles");
  };

  return (
    <AdminLayout>
      {/* Header พร้อมปุ่ม Save as draft และ Save and publish */}
      <header className="px-6 md:px-10 py-6 border-b border-[#EFEEEB] flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-[#26231E]">
          {isEditMode ? "Edit article" : "Create article"}
        </h1>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleSave("draft")}
            className="px-6 py-2.5 rounded-full border border-[#75716B] bg-white text-[#26231E] text-sm font-medium hover:bg-[#EFEEEB] transition-colors"
          >
            Save as draft
          </button>
          <button
            type="button"
            onClick={() => handleSave("published")}
            className="px-6 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
          >
            Save and publish
          </button>
        </div>
      </header>

      <div className="p-6 md:p-10 max-w-4xl space-y-6">
        {/* Thumbnail image */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[#75716B]">
            Thumbnail image
          </label>
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
            <div className="w-full sm:w-96 h-52 rounded-xl bg-[#EFEEEB] border border-[#DAD6D1] flex items-center justify-center overflow-hidden">
              {image ? (
                <img
                  src={image}
                  alt="Thumbnail preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="w-10 h-10 text-[#75716B]" />
              )}
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-2.5 rounded-full border border-[#75716B] bg-white text-[#26231E] text-sm font-medium hover:bg-[#EFEEEB] transition-colors"
              >
                Upload thumbnail image
              </button>
            </div>
          </div>
        </div>

        {/* Category */}
        <div className="space-y-1.5 max-w-md">
          <label className="block text-sm font-medium text-[#75716B]">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] border border-[#DAD6D1] focus:outline-none"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Author name */}
        <div className="space-y-1.5 max-w-md">
          <label className="block text-sm font-medium text-[#75716B]">
            Author name
          </label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] border border-[#DAD6D1] focus:outline-none"
          />
        </div>

        {/* Article title */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[#75716B]">
            Article title
          </label>
          <input
            type="text"
            placeholder="Article title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] placeholder:text-[#75716B] border border-[#DAD6D1] focus:outline-none"
          />
        </div>

        {/* Introduction */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[#75716B]">
            Introduction (max 120 letters)
          </label>
          <textarea
            rows={3}
            maxLength={120}
            placeholder="Introduction"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-white rounded-lg p-4 text-sm text-[#26231E] placeholder:text-[#75716B] border border-[#DAD6D1] focus:outline-none"
          />
        </div>

        {/* Content */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[#75716B]">
            Content
          </label>
          <textarea
            rows={12}
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-white rounded-lg p-4 text-sm text-[#26231E] placeholder:text-[#75716B] border border-[#DAD6D1] focus:outline-none"
          />
        </div>

        {/* ปุ่มลบบทความในโหมด Edit */}
        {isEditMode && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setIsDeleteOpen(true)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#26231E] underline hover:text-red-500 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete article</span>
            </button>
          </div>
        )}
      </div>

      {/* Modal ยืนยันการลบ */}
      {isDeleteOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setIsDeleteOpen(false)}
        >
          <div
            className="bg-[#F9F8F6] rounded-2xl max-w-md w-full p-8 text-center relative space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsDeleteOpen(false)}
              className="absolute top-4 right-5 text-[#75716B] hover:text-[#26231E] text-lg"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold text-[#26231E] pt-2">
              Delete article
            </h2>
            <p className="text-sm text-[#75716B]">
              Do you want to delete this article?
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsDeleteOpen(false)}
                className="px-8 py-2.5 rounded-full border border-[#75716B] bg-white text-[#26231E] text-sm font-medium hover:bg-[#EFEEEB]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-8 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B]"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

export default AdminArticleFormPage;
