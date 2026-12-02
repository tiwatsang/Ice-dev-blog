import { NavBar , HeroSection , Footer } from "./components/ui/nav-herosection";
import ArticleSection from "./components/ArticleSection";



function App() {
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

export default App;
