import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { NavBar, HeroSection, Footer } from "./components/ui/nav-herosection";
import ArticleSection from "./components/ArticleSection";
import ViewPostPage from "./pages/ViewPostPage";
import NotFoundPage from "./pages/NotFoundPage";

function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <NavBar />
      <main>
        <HeroSection />
        <ArticleSection />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Toaster position="bottom-right" richColors />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/post/:postId" element={<ViewPostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
