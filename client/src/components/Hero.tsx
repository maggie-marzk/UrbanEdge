import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import heroImage from "@assets/generated_images/Hero_lifestyle_fashion_shot_73218562.png";

export default function Hero() {
  const [, navigate] = useLocation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Urban Edge Fashion"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-serif font-medium text-white mb-6" data-testid="text-hero-title">
          Redefine Your Style
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Discover curated collections of contemporary fashion crafted for the modern aesthetic
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-white/90 text-black hover:bg-white backdrop-blur-sm border border-white/20 px-8 h-12 rounded-none font-medium tracking-wide"
            data-testid="button-shop-now"
            onClick={() => navigate('/shop')}
          >
            Shop Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-transparent text-white border-white/40 hover:bg-white/10 backdrop-blur-sm px-8 h-12 rounded-none font-medium tracking-wide"
            data-testid="button-view-collections"
            onClick={() => navigate('/collections')}
          >
            View Collections
          </Button>
        </div>
      </div>
    </section>
  );
}
