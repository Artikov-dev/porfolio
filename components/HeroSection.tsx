"use client"

import { useState, useEffect } from "react"
import { ArrowRight, Download, Code, Globe, Palette, Zap, Star, Sparkles, Layers } from "lucide-react" // Added Layers for DevOps
import { useLanguage } from "@/contexts/LanguageContext"

export default function HeroSection() {
  const { t } = useLanguage()
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const problems = ["Problem Solver", "Code Architect", "Digital Creator", "Tech Innovator", "Solution Builder"]

  // Typing Animation Effect
  useEffect(() => {
    const currentProblem = problems[currentIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentProblem.length) {
            setDisplayText(currentProblem.slice(0, displayText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1))
          } else {
            setIsDeleting(false)
            setCurrentIndex((prev) => (prev + 1) % problems.length)
          }
        }
      },
      isDeleting ? 50 : 100,
    )

    return () => clearTimeout(timeout)
  }, [displayText, currentIndex, isDeleting, problems])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  // Floating particles
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 15,
    opacity: Math.random() * 0.6 + 0.2,
  }))

  // Orbital particles
  const createOrbitalParticles = (count: number, radius: number) => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      angle: (i * 360) / count,
      radius,
      size: Math.random() * 8 + 4,
      opacity: Math.random() * 0.8 + 0.4,
    }))
  }

  const outerRingParticles = createOrbitalParticles(20, 180)
  const middleRingParticles = createOrbitalParticles(16, 140)
  const innerRingParticles = createOrbitalParticles(12, 100)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-600/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-400/15 to-pink-600/15 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-r from-cyan-400/10 to-blue-600/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>

        {/* Floating Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute bg-white/20 rounded-full animate-float"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              opacity: particle.opacity,
            }}
          />  
        ))}

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Greeting Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-full text-white/90 text-sm font-medium animate-fade-in-up shadow-lg">
              <Sparkles className="w-5 h-5 mr-3 text-yellow-400 animate-pulse" />
              {t("hero.greeting")}
              <Star className="w-5 h-5 ml-3 text-blue-400 animate-spin-slow" />
            </div>

            {/* Main Title */}
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight animate-fade-in-up animation-delay-200">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent drop-shadow-2xl">
                  {t("hero.name")}
                </span>
              </h1>

              {/* Problem Typing Animation */}
              <div className="h-16 flex items-center animate-fade-in-up animation-delay-400">
                <div className="relative">
                  <span className="text-2xl sm:text-3xl text-white/90 font-semibold">
                    {displayText}
                    <span className="animate-pulse text-cyan-400 text-3xl">|</span>
                  </span>
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full opacity-60"></div>
                </div>
              </div>
            </div>``

            {/* Description */}
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed animate-fade-in-up animation-delay-600 font-light">
              {t("hero.description")}
            </p>

            {/* Stats - Horizontal Layout */}
            <div className="flex justify-center lg:justify-start space-x-8 py-6 animate-fade-in-up animation-delay-800">
              <div className="text-center group">
                <div className="flex items-center justify-center mb-2">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-1">3+</div>
                <div className="text-sm text-white/60 font-medium">{t("hero.stats.experience")}</div>
              </div>

              <div className="text-center group">
                <div className="flex items-center justify-center mb-2">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Code className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-1">25+</div>
                <div className="text-sm text-white/60 font-medium">{t("hero.stats.projects")}</div>
              </div>

              <div className="text-center group">
                <div className="flex items-center justify-center mb-2">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-1">100%</div>
                <div className="text-sm text-white/60 font-medium">{t("hero.stats.quality")}</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 animate-fade-in-up animation-delay-1000">
              <button
                onClick={() => scrollToSection("projects")}
                className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-700 text-white font-bold rounded-2xl overflow-hidden transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative flex items-center justify-center text-lg">
                  {t("hero.cta.work")}
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </button>

              <button className="group px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-bold rounded-2xl hover:bg-white/20 hover:border-white/50 transition-all duration-500 transform hover:scale-105">
                <div className="flex items-center justify-center text-lg">
                  {t("hero.cta.cv")}
                  <Download className="ml-3 w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
                </div>
              </button>
            </div>
          </div>

          {/* Right Visual Element - Orbital System */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-[500px] h-[500px] animate-fade-in-up animation-delay-1200">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Outer Ring */}
            

                  {/* Middle Ring */}
          

                  {/* Inner Ring */}
                  <div className="absolute inset-16 w-64 h-64 rounded-full animate-spin-slow">
                    <div className="w-full h-full border-2 border-transparent bg-gradient-to-r from-pink-400/30 via-transparent to-cyan-400/30 rounded-full"></div>
                    {innerRingParticles.map((particle) => (
                      <div
                        key={particle.id}
                        className="absolute bg-gradient-to-r from-pink-400 to-cyan-400 rounded-full animate-pulse"
                        style={{
                          width: `${particle.size}px`,
                          height: `${particle.size}px`,
                          left: `${50 + (particle.radius / 3) * Math.cos((particle.angle * Math.PI) / 180)}%`,
                          top: `${50 + (particle.radius / 3) * Math.sin((particle.angle * Math.PI) / 180)}%`,
                          transform: "translate(-50%, -50%)",
                          opacity: particle.opacity,
                          animationDelay: `${particle.id * 0.2}s`,
                        }}
                      />
                    ))}
                  </div>

                  {/* Central Hub */}
                  <div className="relative w-40 h-40 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl flex items-center justify-center shadow-2xl backdrop-blur-xl border border-white/20">
                    <div className="w-32 h-32 bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-purple-700/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                      <Code className="w-12 h-12 text-white drop-shadow-2xl animate-pulse" />
                    </div>
                  </div>

                  {/* Floating Skill Cards */}
                  {/* DevOps Card - Top Left */}
                  <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 animate-float z-30">
                    <div className="bg-gradient-to-br from-green-500/20 to-teal-600/20 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-green-400/30 hover:scale-110 transition-all duration-700 w-28 h-32">
                      <div className="text-white mb-2 bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 p-3 rounded-xl shadow-lg">
                        <Layers className="w-6 h-6" />
                      </div>
                      <div className="text-white text-xs font-bold mb-1">DevOps</div>
                      <div className="text-white/70 text-xs leading-tight">Automation & Scale</div>
                    </div>
                  </div>

                  {/* Full-Stack Card - Middle Left */}
                  <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 animate-float animation-delay-1000 z-20">
                    <div className="bg-gradient-to-br from-purple-500/20 to-pink-600/20 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-purple-400/30 hover:scale-110 transition-all duration-700 w-28 h-32">
                      <div className="text-white mb-2 bg-gradient-to-br from-purple-400 via-pink-500 to-rose-600 p-3 rounded-xl shadow-lg">
                        <Globe className="w-6 h-6" />
                      </div>
                      <div className="text-white text-xs font-bold mb-1">Full-Stack</div>
                      <div className="text-white/70 text-xs leading-tight">End-to-End</div>
                    </div>
                  </div>

                  {/* UI/UX Card - Bottom Right */}
                  <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 animate-float animation-delay-2000 z-10">
                    <div className="bg-gradient-to-br from-orange-500/20 to-yellow-600/20 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-orange-400/30 hover:scale-110 transition-all duration-700 w-28 h-32">
                      <div className="text-white mb-2 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-600 p-3 rounded-xl shadow-lg">
                        <Palette className="w-6 h-6" />
                      </div>
                      <div className="text-white text-xs font-bold mb-1">UI/UX</div>
                      <div className="text-white/70 text-xs leading-tight">Modern Design</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
      @keyframes fade-in-up {
        from { 
          opacity: 0; 
          transform: translateY(30px); 
        }
        to { 
          opacity: 1; 
          transform: translateY(0); 
        }
      }
      
      @keyframes spin-slow {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      
      @keyframes spin-reverse {
        from { transform: rotate(360deg); }
        to { transform: rotate(0deg); }
      }
      
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      
      @keyframes blob {
        0% { transform: translate(0px, 0px) scale(1); }
        33% { transform: translate(30px, -50px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
        100% { transform: translate(0px, 0px) scale(1); }
      }
      
      .animate-fade-in-up {
        animation: fade-in-up 1s ease-out;
      }
      
      .animate-spin-slow {
        animation: spin-slow 20s linear infinite;
      }
      
      .animate-spin-reverse {
        animation: spin-reverse 15s linear infinite;
      }
      
      .animate-float {
        animation: float 6s ease-in-out infinite;
      }
      
      .animate-blob {
        animation: blob 7s infinite;
      }
      
      .animation-delay-200 {
        animation-delay: 200ms;
      }
      
      .animation-delay-400 {
        animation-delay: 400ms;
      }
      
      .animation-delay-600 {
        animation-delay: 600ms;
      }
      
      .animation-delay-800 {
        animation-delay: 800ms;
      }
      
      .animation-delay-1000 {
        animation-delay: 1000ms;
      }
      
      .animation-delay-1200 {
        animation-delay: 1200ms;
      }
      
      .animation-delay-2000 {
        animation-delay: 2000ms;
      }
      
      .animation-delay-4000 {
        animation-delay: 4000ms;
      }
    `}</style>
    </section>
  )
}
