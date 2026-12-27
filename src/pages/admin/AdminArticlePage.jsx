import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { useBlog } from "../../context/BlogContext";

function AdminArticlePage() {
  const { articles, categories, isLoading, deleteArticle } = useBlog();

  const [searchKeyword, setSearchKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredArticles = articles.filter((article) => {
    const matchesSearch = article.title
      .toLowerCase()
      .includes(searchKeyword.trim().toLowerCase());
    const matchesStatus =
      statusFilter === "all" || article.status === statusFilter;
    const matchesCategory =
      categoryFilter === "all" || article.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteArticle(deleteTarget.id);
    setDeleteTarget(null);
    toast.success("Article deleted", {
      description: "The article has been permanently removed.",
    });
  };

  return (
    <AdminLayout>
      {/* Header */}
      <header className="px-6 md:px-10 py-6 border-b border-[#EFEEEB] flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-[#26231E]">
          Article management
        </h1>
        <Link
          to="/admin/articles/create"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create article</span>
        </Link>
      </header>

      <div className="p-6 md:p-10 space-y-6">
        {/* แถบ Search และ Filter */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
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

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white rounded-lg px-4 py-2.5 text-sm text-[#75716B] border border-[#DAD6D1] focus:outline-none min-w-[140px]"
            >
              <option value="all">Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-white rounded-lg px-4 py-2.5 text-sm text-[#75716B] border border-[#DAD6D1] focus:outline-none min-w-[150px]"
            >
              <option value="all">Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ตารางรายการบทความ */}
        <div className="bg-white rounded-xl border border-[#EFEEEB] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F9F8F6] border-b border-[#EFEEEB] text-xs font-medium text-[#75716B]">
                <th className="py-3.5 px-6">Article title</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-6 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEEEB] text-sm">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-[#75716B]">
                    Loading articles...
                  </td>
                </tr>
              ) : filteredArticles.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-[#75716B]">
                    No articles found.
                  </td>
                </tr>
              ) : (
                filteredArticles.map((article) => (
                  <tr
                    key={article.id}
                    className="hover:bg-[#F9F8F6]/60 transition-colors"
                  >
                    <td className="py-4 px-6 font-medium text-[#43403B] max-w-md">
                      <p className="line-clamp-1">{article.title}</p>
                    </td>
                    <td className="py-4 px-4 text-[#43403B]">
                      {article.category}
                    </td>
                    <td className="py-4 px-4">
                      {article.status === "published" ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#12B76A]">
                          <span className="w-2 h-2 rounded-full bg-[#12B76A]" />
                          Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#75716B]">
                          <span className="w-2 h-2 rounded-full bg-[#75716B]" />
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-3 text-[#75716B]">
                        <Link
                          to={`/admin/articles/edit/${article.id}`}
                          aria-label="Edit article"
                          className="hover:text-[#26231E] transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(article)}
                          aria-label="Delete article"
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

      {/* Modal ยืนยันการลบบทความ */}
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
              Delete article
            </h2>
            <p className="text-sm text-[#75716B]">
              Do you want to delete this article?
            </p>

            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-8 py-2.5 rounded-full border border-[#75716B] bg-white text-[#26231E] text-sm font-medium hover:bg-[#EFEEEB] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-8 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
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

export default AdminArticlePage;
