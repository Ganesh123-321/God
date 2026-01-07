import { useState } from "react";

const Social = () => {
  const [lang, setLang] = useState("en");

  const data = {
    title: {
      en: "SHREE MADIWALESHWAR MAHAMATH",
      kn: "ಶ್ರೀ ಮಡಿವಾಳೇಶ್ವರ ಮಹಾಮಠ",
    },
    heading: {
      en: "Our Social Work",
      kn: "ನಮ್ಮ ಸಾಮಾಜಿಕ ಕೆಲಸ",
    },
    desc: {
      en: `Schools and Colleges are running under Madiwaleswar Math. 
Medical Camps are arranged in the Math Premises. 
Show your active participation in supporting us.`,
      kn: `ಮಡಿವಾಳೇಶ್ವರ ಮಠದಡಿ ಶಾಲೆಗಳು ಮತ್ತು ಕಾಲೇಜುಗಳು ನಡೆಯುತ್ತಿವೆ. 
ಮಠ ಆವರಣದಲ್ಲಿ ವೈದ್ಯಕೀಯ ಶಿಬಿರಗಳು ಆಯೋಜಿಸಲಾಗುತ್ತವೆ. 
ನಮ್ಮನ್ನು ಬೆಂಬಲಿಸಲು ನಿಮ್ಮ ಸಕ್ರಿಯ ಭಾಗವಹಿಸು.`,
    },
    footer: {
      en: "©2025 Website Developed by Guru Software Solution, Pune.",
      kn: "©2025 ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿಪಡಿಸಿದವರು ಗುರು ಸಾಫ್ಟ್‌ವೇರ್ ಸೊಲ್ಯೂಷನ್, ಪುಣೆ.",
    },
    services: [
      {
        title: "🌾 Gosh Ala (Cattle Shelter)",
        desc: "Providing care, shelter, and food for cows.",
      },
      {
        title: "🪑 Kurshi Udog",
        desc: "Chair and seating arrangements for events.",
      },
      {
        title: "💍 Mass Marriage Support",
        desc: "Supporting group marriages for needy families.",
      },
      {
        title: "🌿 Ayurvedic Guidance",
        desc: "Traditional health guidance and treatment.",
      },
    ],
  };

  return (
    <div className="bg-orange-50 min-h-screen">

      {/* Header */}
      <div className="bg-white shadow border-b-4 border-orange-400">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center p-4 gap-4">
          <img src="/images/logo.png" alt="Temple" className="h-16 rounded-full border-2 border-orange-400" />
          <h1 className="text-xl md:text-2xl font-bold text-orange-700">
            {data.title[lang]}
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setLang("en")}
              className={`px-4 py-1 rounded-full ${
                lang === "en" ? "bg-orange-500 text-white" : "bg-orange-200"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang("kn")}
              className={`px-4 py-1 rounded-full ${
                lang === "kn" ? "bg-orange-500 text-white" : "bg-orange-200"
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-[url('/temple-bg.jpg')] bg-cover bg-center relative py-24 text-center text-white">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">{data.heading[lang]}</h2>
          <p className="text-lg leading-relaxed">{data.desc[lang]}</p>
          <a href="/donation">
            <button className="mt-6 px-8 py-3 bg-orange-500 hover:bg-orange-600 rounded-full shadow-lg">
              {lang === "en" ? "Support Us" : "ನಮ್ಮನ್ನು ಬೆಂಬಲಿಸಿ"}
            </button>
          </a>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6">
        {data.services.map((s, i) => (
          <div
            key={i}
            className="bg-white shadow-xl p-6 rounded-xl border-l-8 border-orange-400"
          >
            <h3 className="text-xl font-bold text-orange-700 mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Contact */}
      <div className="text-center pb-10">
        <p className="font-bold text-orange-700">📞 Contact Us</p>
        <p>
          <a href="tel:+919980792717" className="text-orange-600 font-semibold">
            +91 9980792717
          </a>{" "}
          |{" "}
          <a href="tel:+919590732345" className="text-orange-600 font-semibold">
            +91 9590732345
          </a>
        </p>
      </div>

      {/* Footer */}
      <div className="bg-orange-300 py-6 text-center text-gray-800 font-semibold">
        {data.footer[lang]}
      </div>
    </div>
  );
};

export default Social;
