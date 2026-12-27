import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { useBlog } from "../../context/BlogContext";

function AdminCategoryPage() {
  const { categories, deleteCategory } = useBlog();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchKeyword.trim().toLowerCase())
  );

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteCategory(deleteTarget.id);
    setDeleteTarget(null);
    toast.success("Category deleted", {
      description: "The category has been successfully removed.",
    });
  };

  return (
    <AdminLayout>
      <header className="px-6 md:px-10 py-6 border-b border-[#EFEEEB] flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-[#26231E]">
          Category management
        </h1>
        <Link
          to="/admin/categories/create"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create category</span>
        </Link>
      </header>

      <div className="p-6 md:p-10 space-y-6">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#75716B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full bg-white rounded-lg pl-10 pr-4 py-2.5 text-sm text-[#26231E] placeholder:text-[#75716B] border border-[#DAD6D1] focus:outline-none"
          />
        </div>

        <div className="bg-white rounded-xl border border-[#EFEEEB] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F9F8F6] border-b border-[#EFEEEB] text-xs font-medium text-[#75716B]">
                <th className="py-3.5 px-6">Category</th>
                <th className="py-3.5 px-6 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEEEB] text-sm">
              {filteredCategories.length === 0 ? (
                <tr>
                  <td colSpan={2} className="py-10 text-center text-[#75716B]">
                    No categories found.
                  </td>
                </tr>
              ) : (
                filteredCategories.map((cat) => (
                  <tr
                    key={cat.id}
                    className="hover:bg-[#F9F8F6]/60 transition-colors"
                  >
                    <td className="py-4 px-6 font-medium text-[#43403B]">
                      {cat.name}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="inline-flex items-center gap-3 text-[#75716B]">
                        <Link
                          to={`/admin/categories/edit/${cat.id}`}
                          aria-label="Edit category"
                          className="hover:text-[#26231E] transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(cat)}
                          aria-label="Delete category"
                          className="hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal ยืนยันการลบหมวดหมู่ */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="bg-[#F9F8F6] rounded-2xl max-w-md w-full p-8 text-center relative space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDeleteTarget(null)}
              className="absolute top-4 right-5 text-[#75716B] hover:text-[#26231E] text-lg"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold text-[#26231E] pt-2">
              Delete category
            </h2>
            <p className="text-sm text-[#75716B]">
              Do you want to delete this category?
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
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

export default AdminCategoryPage;
