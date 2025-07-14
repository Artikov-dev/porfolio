"use client"

import { useLanguage } from "@/contexts/LanguageContext"

export default function Footer() {
  const { t } = useLanguage()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">{t("hero.name")}</h3>
            <p className="text-gray-400">{t("hero.tagline")}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              <button
                onClick={() => scrollToSection("about")}
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                {t("nav.about")}
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                {t("nav.skills")}
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                {t("nav.projects")}
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                {t("nav.contact")}
              </button>
            </nav>
          </div>

          {/* Back to Top */}
          <div className="flex flex-col items-start md:items-end">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 mb-4"
            >
              Back to Top
            </button>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  )
}
