import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider } from "./context/AuthContext";
import { BlogProvider } from "./context/BlogContext";
import { NavBar, HeroSection, Footer } from "./components/ui/nav-herosection";
import ArticleSection from "./components/ArticleSection";
import ViewPostPage from "./pages/ViewPostPage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import AdminArticlePage from "./pages/admin/AdminArticlePage";
import AdminArticleFormPage from "./pages/admin/AdminArticleFormPage";
import AdminCategoryPage from "./pages/admin/AdminCategoryPage";
import AdminCategoryFormPage from "./pages/admin/AdminCategoryFormPage";
import AdminProfilePage from "./pages/admin/AdminProfilePage";
import AdminNotificationPage from "./pages/admin/AdminNotificationPage";
import AdminResetPasswordPage from "./pages/admin/AdminResetPasswordPage";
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
    <AuthProvider>
      <BlogProvider>
        <BrowserRouter>
          <Toaster position="bottom-right" richColors />
          <Routes>
            {/* Public & Member Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/post/:postId" element={<ViewPostPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={<Navigate to="/admin/articles" replace />}
            />
            <Route path="/admin/articles" element={<AdminArticlePage />} />
            <Route
              path="/admin/articles/create"
              element={<AdminArticleFormPage />}
            />
            <Route
              path="/admin/articles/edit/:articleId"
              element={<AdminArticleFormPage />}
            />
            <Route path="/admin/categories" element={<AdminCategoryPage />} />
            <Route
              path="/admin/categories/create"
              element={<AdminCategoryFormPage />}
            />
            <Route
              path="/admin/categories/edit/:categoryId"
              element={<AdminCategoryFormPage />}
            />
            <Route path="/admin/profile" element={<AdminProfilePage />} />
            <Route
              path="/admin/notifications"
              element={<AdminNotificationPage />}
            />
            <Route
              path="/admin/reset-password"
              element={<AdminResetPasswordPage />}
            />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </BlogProvider>
    </AuthProvider>
  );
}

export default App;
