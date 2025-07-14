"use client";

import { ArrowRight, Download } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const { t } = useLanguage();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  type Star = { left: string; top: string; animationDelay: string; opacity: number };
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Generate star styles once on mount
    const generatedStars = [...Array(50)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      opacity: Math.random() * 0.8 + 0.2,
    }));
    setStars(generatedStars);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadCV = () => {
    const allowedFileTypes = [".pdf", ".doc", ".docx"];
    const fileName = "cv.pdf";

    if (allowedFileTypes.some((type) => fileName.endsWith(type))) {
      console.log("Downloading CV:", fileName);
    } else {
      console.error("Noto'g'ri fayl turi");
    }
  };

  const programmingPlanets = [
    {
      name: "JavaScript",
      symbol: "JS",
      color: "bg-yellow-500",
      size: "w-12 h-12",
      orbitRadius: 120,
      speed: "animate-orbit-fast",
      glowColor: "shadow-yellow-500/50",
    },
    {
      name: "Python",
      symbol: "PY",
      color: "bg-green-500",
      size: "w-14 h-14",
      orbitRadius: 140,
      speed: "animate-orbit-medium",
      glowColor: "shadow-green-500/50",
    },
    {
      name: "React",
      symbol: "⚛️",
      color: "bg-blue-500",
      size: "w-10 h-10",
      orbitRadius: 100,
      speed: "animate-orbit-fast",
      glowColor: "shadow-blue-500/50",
    },
    {
      name: "Node.js",
      symbol: "NODE",
      color: "bg-green-600",
      size: "w-13 h-13",
      orbitRadius: 160,
      speed: "animate-orbit-slow",
      glowColor: "shadow-green-600/50",
    },
    {
      name: "TypeScript",
      symbol: "TS",
      color: "bg-blue-600",
      size: "w-11 h-11",
      orbitRadius: 110,
      speed: "animate-orbit-medium",
      glowColor: "shadow-blue-600/50",
    },
    {
      name: "Vue.js",
      symbol: "VUE",
      color: "bg-emerald-500",
      size: "w-10 h-10",
      orbitRadius: 130,
      speed: "animate-orbit-fast",
      glowColor: "shadow-emerald-500/50",
    },
    {
      name: "MongoDB",
      symbol: "DB",
      color: "bg-green-700",
      size: "w-12 h-12",
      orbitRadius: 150,
      speed: "animate-orbit-slow",
      glowColor: "shadow-green-700/50",
    },
    {
      name: "Docker",
      symbol: "🐳",
      color: "bg-blue-400",
      size: "w-11 h-11",
      orbitRadius: 170,
      speed: "animate-orbit-very-slow",
      glowColor: "shadow-blue-400/50",
    },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20 pt-20 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 dark:bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 dark:bg-yellow-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-300 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

        {/* Yulduzlar */}
        <div className="absolute inset-0">
          {stars.map((star, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white dark:bg-gray-300 rounded-full animate-pulse"
              style={{
                left: star.left,
                top: star.top,
                animationDelay: star.animationDelay,
                opacity: star.opacity,
                transform: `translate(-50%, -50%) scale(${Math.random() * 0.5 + 0.5})`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-4 animate-fade-in-up">
                👋 Salom, men
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight relative z-20">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent animate-fade-in-up">
                  {t("hero.name")}
                </span>
              </h1>
            </div>

            <p className="text-xl sm:text-2xl text-blue-600 dark:text-blue-400 font-semibold mb-6 animate-fade-in-up animation-delay-200">
              {t("hero.tagline")}
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl animate-fade-in-up animation-delay-400">
              {t("hero.description")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-600">
              <button
                onClick={scrollToProjects}
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl"
                aria-label="Loyihalarni ko'rish"
              >
                {t("hero.cta.work")}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button
                onClick={downloadCV}
                className="group inline-flex items-center px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-xl border-2 border-gray-300 dark:border-gray-600 hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl"
                aria-label="CV yuklab olish"
              >
                {t("hero.cta.cv")}
                <Download className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative w-96 h-96 animate-fade-in-up animation-delay-800">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 w-32 h-32 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full animate-pulse-slow blur-sm opacity-60"></div>
                  <div className="relative w-28 h-28 bg-gradient-to-br from-yellow-300 via-orange-400 to-red-500 rounded-full shadow-2xl flex items-center justify-center animate-spin-very-slow">
                    <div className="w-20 h-20 bg-gradient-to-br from-yellow-200 to-orange-300 rounded-full flex items-center justify-center text-orange-800 font-bold text-sm shadow-inner">
                      DEV
                    </div>
                  </div>
                  <div className="absolute inset-0 animate-spin-slow">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-8 bg-gradient-to-t from-yellow-400 to-transparent"
                        style={{
                          transform: `rotate(${i * 45}deg)`,
                          transformOrigin: "bottom center",
                          left: "50%",
                          top: "-2rem",
                          marginLeft: "-2px",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {programmingPlanets.map((planet, index) => (
                <div
                  key={index}
                  className="absolute inset-0 border border-gray-300/20 dark:border-gray-600/20 rounded-full"
                  style={{
                    width: `${planet.orbitRadius * 2}px`,
                    height: `${planet.orbitRadius * 2}px`,
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                  }}
                />
              ))}

              {programmingPlanets.map((planet, index) => (
                <div
                  key={index}
                  className={`absolute ${planet.speed}`}
                  style={{
                    width: `${planet.orbitRadius * 2}px`,
                    height: `${planet.orbitRadius * 2}px`,
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    animationDelay: `${index * 0.5}s`,
                  }}
                >
                  <div
                    className={`absolute ${planet.size} ${planet.color} rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg ${planet.glowColor} hover:scale-125 transition-all duration-300 cursor-pointer group`}
                    style={{
                      left: `${planet.orbitRadius}px`,
                      top: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                    title={planet.name}
                    role="button"
                    tabIndex={0}
                    aria-label={`${planet.name} texnologiyasi`}
                  >
                    <span className="group-hover:scale-110 transition-transform duration-300">{planet.symbol}</span>
                    <div
                      className={`absolute inset-0 ${planet.color} rounded-full opacity-30 scale-150 group-hover:scale-200 transition-transform duration-500`}
                    ></div>
                  </div>
                </div>
              ))}

              <div className="absolute inset-0 animate-spin-reverse" style={{ animationDuration: "60s" }}>
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-gray-400 dark:bg-gray-500 rounded-full opacity-60"
                    style={{
                      left: "50%",
                      top: "50%",
                      transform: `rotate(${i * 30}deg) translateX(200px) translate(-50%, -50%)`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}