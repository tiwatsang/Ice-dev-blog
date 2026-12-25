import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import { Smile, Copy, Check } from "lucide-react";
import { NavBar, Footer } from "../components/ui/nav-herosection";

function ViewPostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const isLoggedIn = false;

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const host = ["blog", "post", "project", "api"].join("-");
        const url = `https://${host}.vercel.app/posts/${postId}`;

        const response = await axios.get(url);
        const postData =
          response.data?.post || response.data?.data || response.data;

        setPost(postData);
      } catch (err) {
        setError("ไม่พบบทความที่ต้องการ");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPost();
  }, [postId]);

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const handleProtectedAction = (e) => {
    if (e) e.preventDefault();
    if (!isLoggedIn) {
      setIsAuthDialogOpen(true);
    }
  };

  // คัดลอกลิงก์ลง Clipboard พร้อมแจ้งเตือนด้วย Sonner
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast.success("Copied!", {
      description: "This article has been copied to your clipboard.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  // สร้างลิงก์แชร์ไปยัง Social Media ต่างๆ
  const shareUrl = encodeURIComponent(window.location.href);
  const shareTitle = encodeURIComponent(post?.title || "");

  const socialLinks = [
    {
      name: "Facebook",
      url: `https://facebook.com{shareUrl}`,
      bg: "bg-[#1877F2]",
      icon: (
        <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      url: `https://linkedin.com{shareUrl}`,
      bg: "bg-[#0A66C2]",
      icon: (
        <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      url: `https://twitter.com{shareUrl}&text=${shareTitle}`,
      bg: "bg-[#1DA1F2]",
      icon: (
        <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
          <path d="M22.162 5.656a8.384 8.384 0 0 1-2.402.658A4.196 4.196 0 0 0 21.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 0 0-7.126 3.814 11.874 11.874 0 0 1-8.62-4.37 4.168 4.168 0 0 0-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 0 1-1.894-.523v.052a4.185 4.185 0 0 0 3.355 4.101 4.21 4.21 0 0 1-1.89.072A4.185 4.185 0 0 0 7.97 16.65a8.394 8.394 0 0 1-6.191 1.732 11.83 11.83 0 0 0 6.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 0 0 2.087-2.165z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F6] flex flex-col">
      <NavBar />

      <main className="flex-grow max-w-5xl w-full mx-auto px-6 md:px-12 py-8 md:py-12">
        {isLoading && (
          <p className="text-center text-[#75716B] py-20">Loading...</p>
        )}

        {error && (
          <div className="text-center py-20 space-y-4">
            <p className="text-red-500">{error}</p>
            <Link
              to="/"
              className="inline-block px-6 py-2.5 rounded-full bg-[#26231E] text-white text-sm"
            >
              Back to Home
            </Link>
          </div>
        )}

        {!isLoading && !error && post && (
          <article className="space-y-8">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-[260px] md:h-[460px] object-cover rounded-2xl"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="bg-green-200 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-sm text-[#75716B]">
                    {formatDate(post.date)}
                  </span>
                </div>

                <h1 className="text-2xl md:text-4xl font-bold text-[#26231E]">
                  {post.title}
                </h1>

                <p className="text-[#43403B] font-medium">{post.description}</p>

                <div className="markdown pt-2">
                  <ReactMarkdown>{post.content}</ReactMarkdown>
                </div>
              </div>

              <aside className="bg-[#EFEEEB] p-6 rounded-2xl space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={post.image}
                    alt={post.author}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-xs text-[#75716B]">Author</p>
                    <p className="font-bold text-[#26231E]">{post.author}</p>
                  </div>
                </div>
                <hr className="border-[#DAD6D1]" />
                <p className="text-sm text-[#75716B] leading-relaxed">
                  I am a pet enthusiast and freelance writer who specializes in
                  animal behavior and care. With a deep love for cats, I enjoy
                  sharing insights on feline companionship and wellness.
                </p>
              </aside>
            </div>

            {/* แถบ Like, Copy link และปุ่มแชร์ Social Media */}
            <div className="bg-[#EFEEEB] px-6 py-4 rounded-2xl flex flex-wrap justify-between items-center gap-4">
              <button
                type="button"
                onClick={handleProtectedAction}
                className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full border border-[#DAD6D1] text-[#26231E] font-medium hover:bg-[#F9F8F6] transition-colors"
              >
                <Smile className="w-5 h-5" />
                <span>{post.likes}</span>
              </button>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full border border-[#DAD6D1] text-[#26231E] text-sm font-medium hover:bg-[#F9F8F6] transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copied ? "Copied!" : "Copy link"}</span>
                </button>

                <div className="flex items-center gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Share on ${social.name}`}
                      className={`w-10 h-10 rounded-full ${social.bg} flex items-center justify-center hover:opacity-90 transition-opacity`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <section className="space-y-4 pt-2">
              <h3 className="font-semibold text-[#43403B]">Comment</h3>
              <form onSubmit={handleProtectedAction} className="space-y-3">
                <textarea
                  rows={4}
                  readOnly
                  onClick={handleProtectedAction}
                  placeholder="What are your thoughts?"
                  className="w-full bg-white rounded-xl p-4 text-sm text-[#43403B] placeholder:text-[#75716B] border border-[#DAD6D1] focus:outline-none cursor-pointer"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-8 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
                  >
                    Send
                  </button>
                </div>
              </form>
            </section>
          </article>
        )}
      </main>

      <Footer />

      {isAuthDialogOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setIsAuthDialogOpen(false)}
        >
          <div
            className="bg-[#F9F8F6] rounded-2xl max-w-md w-full p-8 text-center relative space-y-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsAuthDialogOpen(false)}
              className="absolute top-4 right-5 text-[#75716B] hover:text-[#26231E] text-xl"
            >
              ✕
            </button>

            <h2 className="text-2xl md:text-3xl font-bold text-[#26231E] pt-2">
              Create an account to continue
            </h2>

            <button
              type="button"
              onClick={() => setIsAuthDialogOpen(false)}
              className="px-8 py-3 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-[#43403B] transition-colors"
            >
              Create account
            </button>

            <p className="text-sm text-[#75716B]">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setIsAuthDialogOpen(false)}
                className="text-[#26231E] font-semibold underline"
              >
                Log in
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewPostPage;
