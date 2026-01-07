import { useState } from "react";

const News = () => {
  const [lang, setLang] = useState("en");

  const text = {
    title: {
      en: "SHREE MADIWALESHWAR MAHAMATH",
      kn: "ಶ್ರೀ ಮಡಿಯವಲೇಶ್ವರ ಮಹಾಮಠ",
    },
    heading: {
      en: "Latest News & Media",
      kn: "ಇತ್ತೀಚಿನ ಸುದ್ದಿ ಮತ್ತು ಮಾಧ್ಯಮ",
    },
    footer: {
      en: "©2025 Website Developed by Guru Software Solution, Pune.",
      kn: "©2025 ಜಾಲತಾಣ ಅಭಿವೃದ್ಧಿಪಡಿಸಿದವರು ಗುರು ಸಾಫ್ಟ್‌ವೇರ್ ಸೊಲ್ಯೂಶನ್, ಪುಣೆ.",
    },
  };

  return (
    <div className="bg-orange-50 min-h-screen">

      {/* Header */}
      <div className="bg-white border-b-4 border-orange-400 shadow">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center p-4 gap-4">
          <img src="/images/logo.png" alt="Temple Logo" className="h-14" />
          <h1 className="text-xl md:text-2xl font-bold text-red-600">
            {text.title[lang]}
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setLang("en")}
              className={`px-4 py-1 rounded-full font-semibold ${
                lang === "en" ? "bg-red-500 text-white" : "bg-orange-300"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang("kn")}
              className={`px-4 py-1 rounded-full font-semibold ${
                lang === "kn" ? "bg-red-500 text-white" : "bg-orange-300"
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>
      </div>

      {/* News Section */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-center text-3xl font-bold text-red-600 mb-8">
          {text.heading[lang]}
        </h2>

        <div className="flex justify-center">
          <img
            src="/images/news.png"
            alt="Latest News"
            className="w-full md:w-4/5 rounded-xl shadow-xl"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="bg-orange-300 py-6 text-center text-gray-800 font-semibold">
        {text.footer[lang]}
      </div>
    </div>
  );
};

export default News;
