import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { useBlog } from "../../context/BlogContext";

function AdminCategoryFormPage() {
  const { categoryId } = useParams();
  const isEditMode = Boolean(categoryId);
  const navigate = useNavigate();

  const { categories, createCategory, updateCategory } = useBlog();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditMode) return;
    const existing = categories.find(
      (c) => String(c.id) === String(categoryId)
    );
    if (existing) {
      setName(existing.name);
    }
  }, [isEditMode, categoryId, categories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter category name");
      return;
    }

    if (isEditMode) {
      const result = updateCategory(categoryId, name);
      if (!result.success) {
        setError(result.message);
        toast.error("Update failed", { description: result.message });
        return;
      }
      toast.success("Update category", {
        description: "Category has been successfully updated.",
      });
    } else {
      const result = createCategory(name);
      if (!result.success) {
        setError(result.message);
        toast.error("Create failed", { description: result.message });
        return;
      }
      toast.success("Create category", {
        description: "Category has been successfully created.",
      });
    }

    navigate("/admin/categories");
  };

  return (
    <AdminLayout>
      <header className="px-6 md:px-10 py-6 border-b border-[#EFEEEB] flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-[#26231E]">
          {isEditMode ? "Edit category" : "Create category"}
        </h1>
        <button
          type="button"
          onClick={handleSubmit}
          className="px-8 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
        >
          Save
        </button>
      </header>

      <div className="p-6 md:p-10 max-w-md">
        <form onSubmit={handleSubmit} className="space-y-2">
          <label className="block text-sm font-medium text-[#75716B]">
            Category name
          </label>
          <input
            type="text"
            placeholder="Category name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            className={`w-full bg-white rounded-lg px-4 py-3 text-sm text-[#26231E] placeholder:text-[#75716B] border focus:outline-none ${
              error ? "border-red-500" : "border-[#DAD6D1]"
            }`}
          />
          {error && <p className="text-xs text-red-500">{error}</p>}
        </form>
      </div>
    </AdminLayout>
  );
}

export default AdminCategoryFormPage;
