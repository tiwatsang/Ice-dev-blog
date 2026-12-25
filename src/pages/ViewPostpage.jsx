import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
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

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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

            <div className="bg-[#EFEEEB] px-6 py-4 rounded-2xl flex flex-wrap justify-between items-center gap-4">
              <button
                type="button"
                onClick={handleProtectedAction}
                className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full border border-[#DAD6D1] text-[#26231E] font-medium hover:bg-[#F9F8F6] transition-colors"
              >
                <Smile className="w-5 h-5" />
                <span>{post.likes}</span>
              </button>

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
