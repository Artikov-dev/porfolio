"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type Language = "en" | "uz" | "ru"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  en: {
    // Header
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.contact": "Contact",

    // Hero Section
    "hero.name": "Rozimuhammad",
    "hero.tagline": "Full-Stack Developer | Innovating Digital Solutions",
    "hero.description":
      "Passionate developer with 1+ years of experience creating modern web applications and user experiences.",
    "hero.cta.work": "View My Work",
    "hero.cta.cv": "Download CV",

    // About Section
    "about.title": "About Me",
    "about.text":
      "I'm a passionate full-stack developer with expertise in modern web technologies. I love creating innovative digital solutions that solve real-world problems. Currently seeking challenging roles in dynamic tech companies where I can contribute to meaningful projects and continue growing as a developer.",

    // Skills Section
    "skills.title": "Skills & Technologies",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.tools": "Tools & Others",

    // Projects Section
    "projects.title": "Featured Projects",
    "projects.viewAll": "View All Projects",
    "projects.viewLive": "View Live",
    "projects.viewCode": "View Code",
    "projects.project1.title": "Workhub company website",
    "projects.project1.description":
      "This  workhub company website is a full-featured e-commerce platform with payment integration, inventory management.",
    "projects.project1.tech": "React, Node.js, MongoDB, Stripe",
    "projects.project2.title": "Ozbekona burger website",
    "projects.project2.description":
      "This Ozbekona burger website is a collaborative task management application with real-time updates and team collaboration features.",
    "projects.project2.tech": "Next.js, TypeScript, PostgreSQL, Socket.io",
    "projects.project3.title": "Intensive portfolio website",
    "projects.project3.description": "This Intensive portfolio website is a responsive portfolio website with modern design and smooth animations.",
    "projects.project3.tech": "React, Tailwind CSS, Framer Motion",

    // Experience Section
    "experience.title": "Work Experience",
    "experience.job1.title": "Senior Full-Stack Developer",
    "experience.job1.company": "TechCorp Solutions",
    "experience.job1.period": "2022 - Present",
    "experience.job1.desc1": "Led development of 3 major web applications serving 10,000+ users",
    "experience.job1.desc2": "Improved application performance by 40% through code optimization",
    "experience.job1.desc3": "Mentored 2 junior developers and conducted code reviews",
    "experience.job2.title": "Frontend Developer",
    "experience.job2.company": "Digital Agency Pro",
    "experience.job2.period": "2020 - 2022",
    "experience.job2.desc1": "Developed responsive websites for 15+ clients across various industries",
    "experience.job2.desc2": "Collaborated with design team to implement pixel-perfect UI/UX",
    "experience.job2.desc3": "Reduced page load times by 50% through optimization techniques",

    // Education Section
    "education.title": "Education",
    "education.degree1": "Bachelor of Computer Science",
    "education.school1": "University of Technology",
    "education.year1": "2016 - 2020",
    "education.degree2": "Full-Stack Web Development Bootcamp",
    "education.school2": "CodeAcademy Pro",
    "education.year2": "2019",

    // Contact Section
    "contact.title": "Get In Touch",
    "contact.subtitle": "Let's discuss your next project or opportunity",
    "contact.form.name": "Your Name",
    "contact.form.email": "Your Email",
    "contact.form.message": "Your Message",
    "contact.form.send": "Send Message",
    "contact.info.email": "artikovrozik52@gmail.com",
    "contact.info.phone": "+998 (99) 817 -47-46",
    "contact.info.location": "Tashkent, Uzbekistan",

    // Footer
    "footer.copyright": "© 2024 Artikov  All rights reserved.",
  },
  uz: {
    // Header
    "nav.about": "Men haqimda",
    "nav.skills": "Ko'nikmalar",
    "nav.projects": "Loyihalar",
    "nav.experience": "Tajriba",
    "nav.contact": "Aloqa",

    // Hero Section
    "hero.name": "Rozimuhammad",
    "hero.tagline": "Full-Stack Dasturchi | Raqamli Yechimlarni Innovatsiya Qilish",
    "hero.description":
      "1+ yillik tajribaga ega bo'lgan ishtiyoqli dasturchi, zamonaviy veb-ilovalar va foydalanuvchi tajribasini yaratish.",
    "hero.cta.work": "Ishlarimni Ko'rish",
    "hero.cta.cv": "CV Yuklab Olish",

    // About Section
    "about.title": "Men Haqimda",
    "about.text":
      "Men zamonaviy veb-texnologiyalar bo'yicha tajribaga ega bo'lgan ishtiyoqli full-stack dasturchiman. Haqiqiy muammolarni hal qiladigan innovatsion raqamli yechimlarni yaratishni yaxshi ko'raman. Hozirda mazmunli loyihalarga hissa qo'shishim va dasturchi sifatida o'sishni davom ettirishim mumkin bo'lgan dinamik texnologiya kompaniyalarida qiyin vazifalarni qidiryapman.",

    // Skills Section
    "skills.title": "Ko'nikmalar va Texnologiyalar",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.tools": "Vositalar va Boshqalar",

    // Projects Section
    "projects.title": "Asosiy Loyihalar",
    "projects.viewAll": "Barcha Loyihalarni Ko'rish",
    "projects.viewLive": "Jonli Ko'rish",
    "projects.viewCode": "Kodni Ko'rish",
    "projects.project1.title": "Elektron Tijorat Platformasi",
    "projects.project1.description":
      "To'lov integratsiyasi, inventar boshqaruvi va admin paneli bilan to'liq xususiyatli elektron tijorat platformasi.",
    "projects.project1.tech": "React, Node.js, MongoDB, Stripe",
    "projects.project2.title": "Vazifa Boshqaruv Ilovasi",
    "projects.project2.description":
      "Real vaqtda yangilanishlar va jamoa hamkorligi xususiyatlari bilan hamkorlik vazifa boshqaruv ilovasi.",
    "projects.project2.tech": "Next.js, TypeScript, ",
    "projects.project3.title": "Portfolio Veb-sayti",
    "projects.project3.description":
      "Zamonaviy dizayn va silliq animatsiyalar bilan javob beruvchi portfolio veb-sayti.",
    "projects.project3.tech": "React, Tailwind CSS, Framer Motion",

    // Experience Section
    "experience.title": "Ish Tajribasi",
    "experience.job1.title": "Katta Full-Stack Dasturchi",
    "experience.job1.company": "TechCorp Solutions",
    "experience.job1.period": "2022 - Hozir",
    "experience.job1.desc1":
      "10,000+ foydalanuvchiga xizmat ko'rsatadigan 3 ta asosiy veb-ilovani ishlab chiqishni boshqardim",
    "experience.job1.desc2": "Kod optimizatsiyasi orqali ilova ishlashini 40% yaxshiladim",
    "experience.job1.desc3": "2 ta kichik dasturchini o'qitdim va kod ko'rib chiqishlarini o'tkazdim",
    "experience.job2.title": "Frontend Dasturchi",
    "experience.job2.company": "Digital Agency Pro",
    "experience.job2.period": "2020 - 2022",
    "experience.job2.desc1": "Turli sohalardagi 15+ mijozlar uchun javob beruvchi veb-saytlarni ishlab chiqdim",
    "experience.job2.desc2": "Piksel-mukammal UI/UX ni amalga oshirish uchun dizayn jamoasi bilan hamkorlik qildim",
    "experience.job2.desc3": "Optimizatsiya texnikalari orqali sahifa yuklash vaqtini 50% qisqartirdim",

    // Education Section
    "education.title": "Ta'lim",
    "education.degree1": "Kompyuter Fanlari Bakalavri",
    "education.school1": "Texnologiya Universiteti",
    "education.year1": "2016 - 2020",
    "education.degree2": "Full-Stack Veb Dasturlash Bootcamp",
    "education.school2": "CodeAcademy Pro",
    "education.year2": "2019",

    // Contact Section
    "contact.title": "Bog'lanish",
    "contact.subtitle": "Keyingi loyihangiz yoki imkoniyatingizni muhokama qilaylik",
    "contact.form.name": "Ismingiz",
    "contact.form.email": "Emailingiz",
    "contact.form.message": "Xabaringiz",
    "contact.form.send": "Xabar Yuborish",
    "contact.info.email": "artikovrozik52@gmail.com",
    "contact.info.phone": "+998 (99) 817 -47-46",
    "contact.info.location": "Toshkent, O'zbekiston",

    // Footer
    "footer.copyright": "© 2024. Artikov Barcha huquqlar himoyalangan.",
  },
  ru: {
    // Header
    "nav.about": "Обо мне",
    "nav.skills": "Навыки",
    "nav.projects": "Проекты",
    "nav.experience": "Опыт",
    "nav.contact": "Контакты",

    // Hero Section
    "hero.name": "Рома",
    "hero.tagline": "Full-Stack Разработчик | Инновационные Цифровые Решения",
    "hero.description":
      "Увлеченный разработчик с 5+ летним опытом создания современных веб-приложений и пользовательского опыта.",
    "hero.cta.work": "Посмотреть Работы",
    "hero.cta.cv": "Скачать CV",

    // About Section
    "about.title": "Обо Мне",
    "about.text":
      "Я увлеченный full-stack разработчик с экспертизой в современных веб-технологиях. Люблю создавать инновационные цифровые решения, которые решают реальные проблемы. В настоящее время ищу сложные роли в динамичных технологических компаниях, где смогу внести вклад в значимые проекты и продолжить расти как разработчик.",

    // Skills Section
    "skills.title": "Навыки и Технологии",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.tools": "Инструменты и Другое",

    // Projects Section
    "projects.title": "Избранные Проекты",
    "projects.viewAll": "Посмотреть Все Проекты",
    "projects.viewLive": "Посмотреть Live",
    "projects.viewCode": "Посмотреть Код",
    "projects.project1.title": "E-Commerce Платформа",
    "projects.project1.description":
      "Полнофункциональная e-commerce платформа с интеграцией платежей, управлением инвентарем и админ панелью.",
    "projects.project1.tech": "React, Node.js, MongoDB, Stripe",
    "projects.project2.title": "Приложение Управления Задачами",
    "projects.project2.description":
      "Совместное приложение управления задачами с обновлениями в реальном времени и функциями командной работы.",
    "projects.project2.tech": "Next.js, TypeScript, PostgreSQL, Socket.io",
    "projects.project3.title": "Портфолио Веб-сайт",
    "projects.project3.description": "Адаптивный портфолио веб-сайт с современным дизайном и плавными анимациями.",
    "projects.project3.tech": "React, Tailwind CSS, Framer Motion",

    // Experience Section
    "experience.title": "Опыт Работы",
    "experience.job1.title": "Старший Full-Stack Разработчик",
    "experience.job1.company": "TechCorp Solutions",
    "experience.job1.period": "2022 - Настоящее время",
    "experience.job1.desc1": "Руководил разработкой 3 основных веб-приложений, обслуживающих 10,000+ пользователей",
    "experience.job1.desc2": "Улучшил производительность приложений на 40% через оптимизацию кода",
    "experience.job1.desc3": "Наставлял 2 младших разработчиков и проводил код-ревью",
    "experience.job2.title": "Frontend Разработчик",
    "experience.job2.company": "Digital Agency Pro",
    "experience.job2.period": "2020 - 2022",
    "experience.job2.desc1": "Разработал адаптивные веб-сайты для 15+ клиентов из различных отраслей",
    "experience.job2.desc2": "Сотрудничал с командой дизайнеров для реализации пиксель-перфектного UI/UX",
    "experience.job2.desc3": "Сократил время загрузки страниц на 50% через техники оптимизации",

    // Education Section
    "education.title": "Образование",
    "education.degree1": "Бакалавр Компьютерных Наук",
    "education.school1": "Технологический Университет",
    "education.year1": "2016 - 2020",
    "education.degree2": "Full-Stack Веб-разработка Bootcamp",
    "education.school2": "CodeAcademy Pro",
    "education.year2": "2019",

    // Contact Section
    "contact.title": "Связаться",
    "contact.subtitle": "Давайте обсудим ваш следующий проект или возможность",
    "contact.form.name": "Ваше Имя",
    "contact.form.email": "Ваш Email",
    "contact.form.message": "Ваше Сообщение",
    "contact.form.send": "Отправить Сообщение",
    "contact.info.email": "artikovrozik52@gmail.com",
    "contact.info.phone": "+998 (99) 817 -47-46",
    "contact.info.location": "Ташкент , Узбекистан",

    // Footer
    "footer.copyright": "© 2024 Алекс Джонсон. Все права защищены.",
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
