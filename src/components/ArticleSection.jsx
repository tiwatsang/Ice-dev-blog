import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import BlogCard from "./ui/BlogCard";
import { blogPosts } from "@/data/blogPosts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories = ["Highlight", "Cat", "Inspiration", "General"];

function ArticleSection() {
  return (
    <section className="w-full bg-[#F9F8F6] py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        
        <h2 className="text-xl md:text-2xl font-bold text-[#43403B] mb-6">
          Latest articles
        </h2>

        <div className="bg-[#EFEEEB] px-4 py-4 md:px-6 md:py-4 rounded-xl flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          
          {/* Todo 1: ปุ่มหมวดหมู่ (Desktop) */}
          <div className="hidden md:flex space-x-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-3 transition-colors rounded-sm text-sm text-muted-foreground font-medium ${
                  category === "Highlight" ? "bg-[#DAD6D1]" : "bg-[muted]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* ช่องค้นหา */}
          <div className="relative w-full md:w-[320px]">
            <Input
              type="text"
              placeholder="Search"
              className="w-full bg-white text-sm text-[#43403B] placeholder:text-[#75716B] pl-4 pr-10 py-2.5 h-11 rounded-lg border-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Search className="w-4 h-4 text-[#75716B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Todo 2: Dropdown เลือกหมวดหมู่ (Mobile) */}
          <div className="md:hidden w-full space-y-1.5">
            <label className="block text-sm font-medium text-[#75716B]">
              Category
            </label>
            <Select defaultValue={categories[0].toLowerCase()}>
              <SelectTrigger className="w-full bg-white text-[#75716B] rounded-lg border-none shadow-none focus:ring-0 focus:ring-offset-0 h-11">
                <SelectValue placeholder={categories[0]} />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#EFEEEB] text-[#43403B]">
                {categories.map((category) => (
                  <SelectItem key={category} value={category.toLowerCase()}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

        </div>

        {/* สถานการณ์ที่ 1: รายการการ์ดบทความ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {blogPosts.map((post) => (
            <BlogCard
              key={post.id}
              image={post.image}
              category={post.category}
              title={post.title}
              description={post.description}
              author={post.author}
              date={post.date}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default ArticleSection;
