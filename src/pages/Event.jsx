import { useState } from "react";

const Event = () => {
  const [lang, setLang] = useState("en");

  const data = {
    title: {
      en: "SHREE MADIWALESHWAR MAHAMATH",
      kn: "ಶ್ರೀ ಮಡಿಯವಾಳೇಶ್ವರ ಮಹಾಮಠ",
    },
    heading: {
      en: "Events",
      kn: "ಕಾರ್ಯಕ್ರಮಗಳು",
    },
    footer: {
      en: "©2025 Website Developed by Guru Software Solution, Pune.",
      kn: "©೨೦೨೫ ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿಪಡಿಸಿದವರು ಗುರು ಸಾಫ್ಟ್‌ವೇರ್ ಸೊಲ್ಯೂಶನ್, ಪುಣೆ.",
    },
    events: [
      {
        img: "/images/event1.png",
        title: {
          en: "Philosophical Sahitya Conference - District Kannada Sahitya Parishad, Kalaburagi.",
          kn: "ತತ್ವಶಾಸ್ತ್ರ ಸಾಹಿತ್ಯ ಸಮ್ಮೇಳನ - ಜಿಲ್ಲಾ ಕನ್ನಡ ಸಾಹಿತ್ಯ ಪರಿಷತ್, ಕಲಬುರಗಿ.",
        },
        sub: {
          en: "Conference President: Mr. Sh. Br. Dr. Rudramuni Shivacharya",
          kn: "ಸಮ್ಮೇಳನಾಧ್ಯಕ್ಷರು: ಶ್ರೀ ಬ್ರಹ್ಮಚಾರಿ ಡಾ. ರುದ್ರಮುನಿ ಶಿವಾಚಾರ್ಯ",
        },
        place: {
          en: "Location: Kannada Bhavan, Kalaburagi.",
          kn: "ಸ್ಥಳ: ಕನ್ನಡ ಭವನ, ಕಲಬುರಗಿ.",
        },
      },
      {
        img: "/images/event2.png",
        title: {
          en: "Sri Vireshwar Shivayogi",
          kn: "ಶ್ರೀ ವೀರೇಶ್ವರ ಶಿವಯೋಗಿ",
        },
        sub: {
          en: "34th Punya Smaranotsava",
          kn: "೩೪ನೇ ಪುಣ್ಯ ಸ್ಮರಣೋತ್ಸವ",
        },
        place: {
          en: "Date: 10-07-2023 (Monday)",
          kn: "ದಿನಾಂಕ: ೧೦-೦೭-೨೦೨೩ (ಸೋಮವಾರ)",
        },
      },
      {
        img: "/images/event3.png",
        title: {
          en: "Padayatra",
          kn: "ಪಾದಯಾತ್ರೆ",
        },
        sub: {
          en: "Shri Madiwaleswar Mahamath, Sukshektra Kadakola",
          kn: "ಶ್ರೀ ಮಡಿಯವಾಳೇಶ್ವರ ಮಹಾಮಠ, ಸುಕ್ಷೇತ್ರ ಕಡಕೋಲಾ",
        },
        place: {
          en: "Date: 16-08-2024 (Friday)",
          kn: "ದಿನಾಂಕ: ೧೬-೦೮-೨೦೨೪ (ಶುಕ್ರವಾರ)",
        },
      },
      {
        img: "/images/event4.png",
        title: {
          en: "28th Jatra Festival & Rathotsav 2022",
          kn: "೨೮ನೇ ಜಾತ್ರಾ ಮಹೋತ್ಸವ ಮತ್ತು ರಥೋತ್ಸವ ೨೦೨೨",
        },
        sub: {
          en: "Shri Madiwaleswar Mahamath, Sukshektra Kadakola",
          kn: "ಶ್ರೀ ಮಡಿಯವಾಳೇಶ್ವರ ಮಹಾಮಠ, ಸುಕ್ಷೇತ್ರ ಕಡಕೋಲಾ",
        },
        place: { en: "", kn: "" },
      },
    ],
  };

  return (
    <div className="bg-orange-50 min-h-screen">

      {/* Header */}
      <div className="bg-white border-b-4 border-orange-400 shadow">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center p-4 gap-4">
          <img src="/images/logo.png" alt="Temple Logo" className="h-14" />
          <h1 className="text-xl md:text-2xl font-bold text-orange-700">
            {data.title[lang]}
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setLang("en")}
              className={`px-4 py-1 rounded-full font-semibold ${
                lang === "en" ? "bg-orange-500 text-white" : "bg-orange-200"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang("kn")}
              className={`px-4 py-1 rounded-full font-semibold ${
                lang === "kn" ? "bg-orange-500 text-white" : "bg-orange-200"
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>
      </div>

      {/* Events */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-center text-3xl font-bold text-orange-700 mb-10">
          {data.heading[lang]}
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {data.events.map((event, index) => (
            <div
              key={index}
              className="bg-white shadow-xl rounded-xl overflow-hidden hover:scale-105 transition duration-300"
            >
              <img
                src={event.img}
                alt="Event"
                className="w-full h-60 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-orange-700">
                  {event.title[lang]}
                </h3>
                <p className="mt-2 text-gray-700">{event.sub[lang]}</p>
                <p className="mt-1 text-sm text-gray-500">{event.place[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-orange-300 py-6 text-center text-gray-800 font-semibold">
        {data.footer[lang]}
      </div>
    </div>
  );
};

export default Event;
