import { useState } from "react";

const Gallery = () => {
  const [lang, setLang] = useState("en");

  const text = {
    title: {
      en: "SHREE MADIWALESHWAR MAHAMATH",
      kn: "ಶ್ರೀ ಮಡಿಯವಾಳೇಶ್ವರ ಮಹಾಮಠ",
    },
    gallery: {
      en: "📸 Gallery",
      kn: "📸 ಗ್ಯಾಲರಿ",
    },
    footer: {
      en: "©2025 Website Developed by Guru Software Solution, Pune.",
      kn: "©2025 ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿಪಡಿಸಿದವರು ಗುರು ಸಾಫ್ಟ್‌ವೇರ್ ಸೊಲ್ಯೂಷನ್, ಪುಣೆ.",
    },
  };

  const images = [
    "/images/g1.png",
    "/images/g2.png",
    "/images/g3.png",
    "/images/g4.png",
    "/images/g.png",
    "/images/g6.png",
    "/images/g10.png",
    "/images/g8.png",
    "/images/g9.png",
  ];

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

      {/* Gallery */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-center text-3xl font-bold text-red-600 mb-10">
          {text.gallery[lang]}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
            >
              <img
                src={img}
                alt="Temple"
                className="w-full h-60 object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-orange-300 py-6 text-center text-gray-800 font-semibold">
        {text.footer[lang]}
      </div>
    </div>
  );
};

export default Gallery;
