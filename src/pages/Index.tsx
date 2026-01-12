import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-[73px]">
        <Hero />
        <About />
        <Products />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
