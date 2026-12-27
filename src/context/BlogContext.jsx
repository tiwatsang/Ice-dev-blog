import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const BlogContext = createContext();

const defaultCategories = [
  { id: 1, name: "Cat" },
  { id: 2, name: "General" },
  { id: 3, name: "Inspiration" },
];

export function BlogProvider({ children }) {
  const [articles, setArticles] = useState(() => {
    const saved = localStorage.getItem("admin_articles");
    return saved ? JSON.parse(saved) : [];
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("admin_categories");
    return saved ? JSON.parse(saved) : defaultCategories;
  });

  const [isLoading, setIsLoading] = useState(false);

  // โหลดบทความเริ่มต้นจาก API หากยังไม่เคยมีข้อมูลใน localStorage
  useEffect(() => {
    const saved = localStorage.getItem("admin_articles");
    if (saved && JSON.parse(saved).length > 0) return;

    const fetchInitialPosts = async () => {
      try {
        setIsLoading(true);
        const host = ["blog", "post", "project", "api"].join("-");
        const response = await axios.get(`https://${host}.vercel.app/posts`, {
          params: { limit: 20 },
        });
        const rawPosts = response.data.posts ?? [];
        const uniquePosts = rawPosts
          .filter(
            (post, idx, self) =>
              idx === self.findIndex((p) => p.title === post.title)
          )
          .map((post) => ({
            ...post,
            status: "published",
          }));

        setArticles(uniquePosts);
        localStorage.setItem("admin_articles", JSON.stringify(uniquePosts));
      } catch (err) {
        console.error("Failed to fetch initial articles:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialPosts();
  }, []);

  const syncArticles = (updated) => {
    setArticles(updated);
    localStorage.setItem("admin_articles", JSON.stringify(updated));
  };

  const syncCategories = (updated) => {
    setCategories(updated);
    localStorage.setItem("admin_categories", JSON.stringify(updated));
  };

  // Article CRUD
  const createArticle = (articleData) => {
    const newArticle = {
      ...articleData,
      id: Date.now(),
      date: new Date().toISOString(),
      likes: 0,
    };
    syncArticles([newArticle, ...articles]);
    return newArticle;
  };

  const updateArticle = (id, updatedData) => {
    const updated = articles.map((item) =>
      String(item.id) === String(id) ? { ...item, ...updatedData } : item
    );
    syncArticles(updated);
  };

  const deleteArticle = (id) => {
    const updated = articles.filter((item) => String(item.id) !== String(id));
    syncArticles(updated);
  };

  // Category CRUD
  const createCategory = (name) => {
    const trimmed = name.trim();
    const exists = categories.some(
      (c) => c.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      return { success: false, message: "Category name already exists" };
    }
    const newCat = { id: Date.now(), name: trimmed };
    syncCategories([...categories, newCat]);
    return { success: true, category: newCat };
  };

  const updateCategory = (id, name) => {
    const trimmed = name.trim();
    const exists = categories.some(
      (c) =>
        String(c.id) !== String(id) &&
        c.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      return { success: false, message: "Category name already exists" };
    }
    const updated = categories.map((c) =>
      String(c.id) === String(id) ? { ...c, name: trimmed } : c
    );
    syncCategories(updated);
    return { success: true };
  };

  const deleteCategory = (id) => {
    const updated = categories.filter((c) => String(c.id) !== String(id));
    syncCategories(updated);
  };

  return (
    <BlogContext.Provider
      value={{
        articles,
        categories,
        isLoading,
        createArticle,
        updateArticle,
        deleteArticle,
        createCategory,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  return useContext(BlogContext);
}
