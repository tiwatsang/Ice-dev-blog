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

function ArticleSection() {
  return (
    <section className="w-full bg-[#F9F8F6] py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        
        <h2 className="text-xl md:text-2xl font-bold text-[#43403B] mb-6">
          Latest articles
        </h2>

        <div className="bg-[#EFEEEB] px-4 py-4 md:px-6 md:py-4 rounded-xl flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          
          {/* 1. ปุ่มหมวดหมู่ (แสดงเฉพาะหน้าจอ Desktop) */}
          <div className="hidden md:flex items-center gap-2 overflow-x-auto">
            <button className="px-5 py-2.5 rounded-lg text-[#75716B] hover:text-[#43403B] text-sm font-medium transition whitespace-nowrap border-none focus:outline-none">
              Highlight
            </button>
            <button className="px-5 py-2.5 rounded-lg text-[#75716B] hover:text-[#43403B] text-sm font-medium transition whitespace-nowrap border-none focus:outline-none">
              Portfolio
            </button>
            <button className="px-5 py-2.5 rounded-lg text-[#75716B] hover:text-[#43403B] text-sm font-medium transition whitespace-nowrap border-none focus:outline-none">
              Inspiration
            </button>
            <button className="px-5 py-2.5 rounded-lg text-[#75716B] hover:text-[#43403B] text-sm font-medium transition whitespace-nowrap border-none focus:outline-none">
              General
            </button>
          </div>

          {/* 2. ช่องค้นหา (ใช้ <Input /> ตัวพิมพ์ใหญ่จาก shadcn/ui) */}
          <div className="relative w-full md:w-[320px]">
            <Input
              type="text"
              placeholder="Search"
              className="w-full bg-white text-sm text-[#43403B] placeholder:text-[#75716B] pl-4 pr-10 py-2.5 h-11 rounded-lg border-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Search className="w-4 h-4 text-[#75716B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* 3. Dropdown เลือกหมวดหมู่ (แสดงเฉพาะหน้าจอมือถือ Mobile) */}
          <div className="md:hidden w-full space-y-1.5">
            <label className="block text-sm font-medium text-[#75716B]">
              Category
            </label>
            <Select defaultValue="highlight">
              <SelectTrigger className="w-full bg-white text-[#75716B] rounded-lg border-none shadow-none focus:ring-0 focus:ring-offset-0 h-11">
                <SelectValue placeholder="Highlight" />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#EFEEEB] text-[#43403B]">
                <SelectItem value="highlight">Highlight</SelectItem>
                <SelectItem value="portfolio">Portfolio</SelectItem>
                <SelectItem value="inspiration">Inspiration</SelectItem>
                <SelectItem value="general">General</SelectItem>
              </SelectContent>
            </Select>
          </div>

        </div>

        {/* 4. วนลูปแสดงการ์ดบทความทั้งหมด 6 ใบ */}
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
