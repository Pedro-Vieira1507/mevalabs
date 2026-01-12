import heroImage from "@/assets/hero-lab.jpeg";

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-primary-foreground leading-tight mb-6">
          High-Precision Consumables for Scientific Research
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/90 font-light max-w-2xl mx-auto">
          Development, manufacturing, and distribution of products with rigorous quality standards for laboratories.
        </p>
      </div>
    </section>
  );
};

export default Hero;
