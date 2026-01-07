import { useState } from "react";

const About = () => {
  const [lang, setLang] = useState("en");

  const data = {
    title: {
      en: "SHREE MADIWALESHWAR MAHAMATH",
      kn: "ಶ್ರೀ ಮಾದಿವಾಳೇಶ್ವರ ಮಹಾಮಠ",
    },
    about: {
      en: "About Us",
      kn: "ನಮ್ಮ ಬಗ್ಗೆ",
    },
    footer: {
      en: "©2025 Website Developed by Guru Software Solution, Pune.",
      kn: "©2025 ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿಪಡಿಸಿದವರು ಗುರು ಸಾಫ್ಟ್‌ವೇರ್ ಸೊಲ್ಯೂಶನ್, ಪುಣೆ.",
    },
    sections: [
      {
        img: "/images/image1.png",
        title: {
          en: "Shree Kadakol Madiwaleshwara",
          kn: "ಶ್ರೀ ಕದಕೋಳ ಮಡಿವಾಳೇಶ್ವರ",
        },
        desc: {
          en: "A 17th-century poet who wrote hundreds of Tattvapaadas, advocating simple living and self-realization.",
          kn: "೧೭ನೇ ಶತಮಾನದ ಕವಿ, ನೂರಾರು ತತ್ವಪದಗಳನ್ನು ರಚಿಸಿ ಸರಳ ಜೀವನ ಮತ್ತು ಆತ್ಮಸಾಕ್ಷಾತ್ಕಾರವನ್ನು ಬೋಧಿಸಿದರು.",
        },
      },
      {
        img: "/images/image2.png",
        title: {
          en: "Parama Poojya Sri Li. Vireswara Shivayogigalu",
          kn: "ಪರಮ ಪೂಜ್ಯ ಶ್ರೀ ಲಿ. ವೀರೇಶ್ವರ ಶಿವಯೋಗಿಗಳು",
        },
        desc: {
          en: "Revered for spiritual leadership and community service. Expanded the Math and supported the poor.",
          kn: "ಆಧ್ಯಾತ್ಮಿಕ ನಾಯಕತ್ವ ಮತ್ತು ಸಮುದಾಯ ಸೇವೆಗೆ ಪ್ರಸಿದ್ಧರು. ಮಠವನ್ನು ವಿಸ್ತರಿಸಿ ಬಡವರಿಗೆ ಸಹಾಯ ಮಾಡಿದರು.",
        },
      },
      {
        img: "/images/image3.png",
        title: {
          en: "Shri Sh. Br. Dr. Rudramuni Shivacharya",
          kn: "ಶ್ರೀ ಶಿ. ಬ್ರ. ಡಾ. ರುದ್ರಮುನಿ ಶಿವಾಚಾರ್ಯ",
        },
        desc: {
          en: "Current leader expanding the Math’s role into education and social service.",
          kn: "ಪ್ರಸ್ತುತ ನಾಯಕರು ಮಠದ ಪಾತ್ರವನ್ನು ಶಿಕ್ಷಣ ಮತ್ತು ಸಾಮಾಜಿಕ ಸೇವೆಯಲ್ಲಿ ವಿಸ್ತರಿಸುತ್ತಿದ್ದಾರೆ.",
        },
      },
    ],
  };

  return (
    <div className="bg-orange-50 min-h-screen">

      {/* Header */}
      <div className="bg-white border-b-4 border-orange-400 shadow">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center p-4 gap-4">
          <img src="/images/logo.png" alt="Temple Logo" className="h-14" />
          <h1 className="text-xl md:text-2xl font-bold text-red-600">
            {data.title[lang]}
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

      {/* About Section */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-center text-3xl font-bold text-red-600 mb-10">
          {data.about[lang]}
        </h2>

        {data.sections.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-xl rounded-xl mb-10 overflow-hidden flex flex-col md:flex-row"
          >
            <img
              src={item.img}
              alt="Temple"
              className="md:w-1/3 w-full object-cover"
            />
            <div className="p-6 flex-1">
              <h3 className="text-xl font-bold text-orange-700 mb-3">
                {item.title[lang]}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {item.desc[lang]}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="bg-orange-300 py-6 text-center text-gray-800 font-semibold">
        {data.footer[lang]}
      </div>
    </div>
  );
};

export default About;
