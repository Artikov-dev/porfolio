"use client"

import { GraduationCap, Calendar, Award, BookOpen, Star, Sparkles } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

export default function EducationSection() {
  const { t } = useLanguage()

  const education = [
    {
      degree: t("education.degree1"),
      school: t("education.school1"),
      year: t("education.year1"),
      type: "Bachelor's Degree",
      color: "from-blue-500 to-purple-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/10 dark:to-purple-900/10",
    },
    {
      degree: t("education.degree2"),
      school: t("education.school2"),
      year: t("education.year2"),
      type: "Bootcamp",
      color: "from-green-500 to-teal-600",
      bgColor: "bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/10 dark:to-teal-900/10",
    },
  ]

  return (
    <section
      id="education"
      className="py-20 bg-gradient-to-br from-white to-purple-50 dark:from-gray-900 dark:to-purple-900/10 relative overflow-hidden"
    >
      {/* Creative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200 dark:bg-blue-800/30 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-purple-200 dark:bg-purple-800/30 rounded-full opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-pink-200 dark:bg-pink-800/30 rounded-full opacity-30 animate-bounce-slow"></div>

        {/* Floating Academic Icons */}
        <div className="absolute top-32 right-1/4 text-blue-300 dark:text-blue-700 opacity-20 animate-float">
          <BookOpen className="w-12 h-12" />
        </div>
        <div className="absolute bottom-32 left-1/3 text-purple-300 dark:text-purple-700 opacity-20 animate-float animation-delay-2000">
          <Award className="w-10 h-10" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-blue-500 mr-3 animate-pulse" />
            <GraduationCap className="w-10 h-10 text-purple-600 dark:text-purple-400 mr-3 animate-bounce-slow" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {t("education.title")}
              </span>
            </h2>
            <Sparkles className="w-8 h-8 text-purple-500 ml-3 animate-pulse animation-delay-1000" />
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">Mening ta'lim yo'lim va yutuqlarim</p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className={`group ${edu.bgColor} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-white/50 dark:border-gray-700/50 backdrop-blur-sm relative overflow-hidden`}
            >
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/5 to-transparent rounded-full transform -translate-x-12 translate-y-12"></div>

              <div className="flex items-start relative z-10">
                <div
                  className={`p-4 rounded-2xl bg-gradient-to-r ${edu.color} text-white mr-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center mb-3">
                    <span
                      className={`px-3 py-1 bg-gradient-to-r ${edu.color} text-white text-xs font-bold rounded-full shadow-md mr-3`}
                    >
                      {edu.type}
                    </span>
                    <Star className="w-4 h-4 text-yellow-500 animate-pulse" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {edu.degree}
                  </h3>

                  <p
                    className={`text-lg font-semibold bg-gradient-to-r ${edu.color} bg-clip-text text-transparent mb-3`}
                  >
                    {edu.school}
                  </p>

                  <div className="flex items-center bg-white/60 dark:bg-gray-800/60 px-4 py-2 rounded-full inline-flex">
                    <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{edu.year}</span>
                  </div>
                </div>
              </div>

              {/* Hover Effect Stars */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <Star className="absolute top-4 right-4 w-4 h-4 text-yellow-400 animate-ping" />
                <Star className="absolute bottom-4 left-4 w-3 h-3 text-blue-400 animate-ping animation-delay-500" />
                <Star className="absolute top-1/2 right-8 w-2 h-2 text-purple-400 animate-ping animation-delay-1000" />
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">4+</div>
            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">Yillik Ta'lim</div>
          </div>
          <div className="text-center p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">2</div>
            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">Sertifikat</div>
          </div>
          <div className="text-center p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">A+</div>
            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">O'rtacha Baho</div>
          </div>
        </div>
      </div>
    </section>
  )
}
