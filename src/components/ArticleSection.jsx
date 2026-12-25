import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import BlogCard from "./ui/BlogCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories = ["Highlight", "Cat", "Inspiration", "General"];

function ArticleSection() {
  const [selectedCategory, setSelectedCategory] = useState("Highlight");
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  // State สำหรับช่องค้นหาและ Dropdown แสดงรายการผลลัพธ์
  const [keyword, setKeyword] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const host = ["blog", "post", "project", "api"].join("-");
  const apiUrl = `https://${host}.vercel.app/posts`;

  // 1. ดึงบทความหลักตาม Category และ Pagination
  useEffect(() => {
    let cancelled = false;

    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await axios.get(apiUrl, {
          params: {
            page: currentPage,
            limit: 6,
            ...(selectedCategory !== "Highlight" && {
              category: selectedCategory,
            }),
          },
        });

        if (cancelled) return;

        const incomingPosts = response.data.posts ?? [];
        const totalPages = response.data.totalPages ?? 1;

        setPosts((prevPosts) => {
          const basePosts = currentPage === 1 ? [] : prevPosts;
          const combined = [...basePosts, ...incomingPosts];

          const seenIds = new Set();
          const seenTitles = new Set();
          const uniquePosts = combined.filter((post) => {
            if (seenIds.has(post.id) || seenTitles.has(post.title)) {
              return false;
            }
            seenIds.add(post.id);
            seenTitles.add(post.title);
            return true;
          });

          const addedCount = uniquePosts.length - basePosts.length;
          setHasMore(addedCount > 0 && currentPage < totalPages);

          return uniquePosts;
        });
      } catch (err) {
        if (!cancelled) {
          setError("ไม่สามารถโหลดบทความได้");
          console.error(err);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      cancelled = true;
    };
  }, [selectedCategory, currentPage, apiUrl]);

  // 2. ค้นหาบทความเมื่อพิมพ์ในช่อง Search เพื่อแสดงใน Dropdown
  useEffect(() => {
    if (keyword.trim() === "") {
      setSearchResults([]);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        setIsSearching(true);
        const response = await axios.get(apiUrl, {
          params: {
            keyword: keyword.trim(),
          },
        });

        if (cancelled) return;

        // กรองบทความที่ชื่อซ้ำออกในรายการค้นหา
        const rawPosts = response.data.posts ?? [];
        const uniqueResults = rawPosts.filter(
          (post, index, self) =>
            index === self.findIndex((item) => item.title === post.title)
        );
        setSearchResults(uniqueResults);
      } catch (err) {
        console.error(err);
      } finally {
        if (!cancelled) {
          setIsSearching(false);
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [keyword, apiUrl]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  return (
    <section className="w-full bg-[#F9F8F6] py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <h2 className="text-xl md:text-2xl font-bold text-[#43403B] mb-6">
          Latest articles
        </h2>

        {/* Category และ Search */}
        <div className="bg-[#EFEEEB] px-4 py-4 md:px-6 md:py-4 rounded-xl flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          {/* Category สำหรับ Desktop */}
          <div className="hidden md:flex space-x-2">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  disabled={isSelected}
                  onClick={() => {
                    setPosts([]);
                    setSelectedCategory(category);
                    setCurrentPage(1);
                  }}
                  className={`px-4 py-3 transition-colors rounded-sm text-sm font-medium ${
                    isSelected
                      ? "bg-[#DAD6D1] text-[#43403B] cursor-not-allowed"
                      : "text-muted-foreground hover:bg-[#F9F8F6] hover:text-[#43403B]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search พร้อม Dropdown รายการผลลัพธ์ */}
          <div className="relative w-full md:w-[320px]">
            <Input
              type="text"
              placeholder="Search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full bg-white text-sm text-[#43403B] placeholder:text-[#75716B] pl-4 pr-10 py-2.5 h-11 rounded-lg border-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Search className="w-4 h-4 text-[#75716B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />

            {/* กล่องแสดงผลการค้นหา */}
            {keyword.trim() !== "" && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-[#EFEEEB] z-30 max-h-72 overflow-y-auto py-2">
                {isSearching ? (
                  <p className="px-4 py-2.5 text-sm text-[#75716B]">
                    Searching...
                  </p>
                ) : searchResults.length > 0 ? (
                  searchResults.map((post) => (
                    <Link
                      key={post.id}
                      to={`/post/${post.id}`}
                      onClick={() => setKeyword("")}
                      className="block px-4 py-2.5 text-sm text-[#43403B] hover:bg-[#F9F8F6] transition-colors"
                    >
                      {post.title}
                    </Link>
                  ))
                ) : (
                  <p className="px-4 py-2.5 text-sm text-[#75716B]">
                    No articles found.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Category สำหรับ Mobile */}
          <div className="md:hidden w-full space-y-1.5">
            <label className="block text-sm font-medium text-[#75716B]">
              Category
            </label>
            <Select
              value={selectedCategory}
              onValueChange={(value) => {
                setPosts([]);
                setSelectedCategory(value);
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className="w-full bg-white text-[#75716B] rounded-lg border-none shadow-none focus:ring-0 focus:ring-offset-0 h-11">
                <SelectValue placeholder="Highlight" />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#EFEEEB] text-[#43403B]">
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Error */}
        {error && <p className="text-red-500 mt-8 text-center">{error}</p>}

        {/* ไม่พบบทความ */}
        {!isLoading && !error && posts.length === 0 && (
          <p className="text-center mt-8 text-[#75716B]">No articles found.</p>
        )}

        {/* แสดงบทความ */}
        {posts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            {posts.map((post) => (
              <BlogCard
                key={`${selectedCategory}-${post.id}`}
                id={post.id}
                image={post.image}
                category={post.category}
                title={post.title}
                description={post.description}
                author={post.author}
                date={formatDate(post.date)}
              />
            ))}
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <p className="text-center mt-8 text-[#75716B]">Loading...</p>
        )}

        {/* View More */}
        {!isLoading && !error && posts.length > 0 && hasMore && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setCurrentPage((prevPage) => prevPage + 1)}
              className="px-6 py-3 rounded-lg bg-[#43403B] text-white hover:bg-[#625D56] transition-colors"
            >
              View More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ArticleSection;
