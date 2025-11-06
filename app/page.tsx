"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function WelcomePage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/accueil");
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-primary via-white to-secondary flex items-center justify-center">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse animation-delay-400" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/30 rounded-full blur-3xl animate-pulse animation-delay-800" />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Logo/Image */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-48 h-48 rounded-full overflow-hidden border-8 border-white shadow-2xl animate-zoom-in animate-pulse-glow">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jacquesgabrielehouo_1691588893_176-O0jle23RiwAZdBMhRKekoze6F9csEB.jpg"
              alt="Jacques Ehouo"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Welcome text */}
        <h1 className="text-5xl md:text-7xl font-black mb-6 animate-slide-down">
          <span className="text-foreground">Bienvenue</span>
        </h1>

        <div className="space-y-4 mb-8">
          <h2 className="text-3xl md:text-5xl font-bold text-primary animate-fade-in-up animation-delay-200">
            Jacques Ehouo
          </h2>
          <p className="text-2xl md:text-3xl font-medium text-foreground/80 animate-fade-in-up animation-delay-400">
            Député-Maire du Plateau
          </p>
          <p className="text-xl md:text-2xl text-foreground/60 animate-fade-in-up animation-delay-600">
            District d'Abidjan, Côte d'Ivoire
          </p>
        </div>

        {/* Ivorian flag colors decoration */}
        <div className="flex justify-center gap-4 mb-8 animate-scale-in animation-delay-800">
          <div className="w-20 h-2 bg-primary rounded-full" />
          <div className="w-20 h-2 bg-white rounded-full" />
          <div className="w-20 h-2 bg-secondary rounded-full" />
        </div>

        {/* Loading indicator */}
        <div className="flex justify-center items-center gap-2 animate-fade-in animation-delay-1000">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" />
          <div className="w-3 h-3 bg-white rounded-full animate-bounce animation-delay-200" />
          <div className="w-3 h-3 bg-secondary rounded-full animate-bounce animation-delay-400" />
        </div>

        <p className="mt-6 text-foreground/60 text-sm animate-fade-in animation-delay-1000">
          Chargement du site officiel...
        </p>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border-4 border-primary rounded-full animate-rotate-in" />
      <div className="absolute bottom-10 right-10 w-16 h-16 border-4 border-secondary rounded-full animate-rotate-in animation-delay-400" />
      <div className="absolute top-1/3 right-20 w-12 h-12 bg-primary/30 rounded-lg animate-zoom-in animation-delay-600" />
      <div className="absolute bottom-1/3 left-20 w-12 h-12 bg-secondary/30 rounded-lg animate-zoom-in animation-delay-800" />
    </div>
  );
}
