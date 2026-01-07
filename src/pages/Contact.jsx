import { useState } from "react";

const Contact = () => {
  const [lang, setLang] = useState("en");
  const [showPopup, setShowPopup] = useState(false);

  const text = {
    title: {
      en: "SHREE MADIWALESHWAR MAHAMATH",
      kn: "ಶ್ರೀ ಮಡಿವಾಳೇಶ್ವರ ಮಹಾಮಠ",
    },
    heading: {
      en: "Contact Us",
      kn: "ಸಂಪರ್ಕಿಸಿ",
    },
    send: {
      en: "Send",
      kn: "ಕಳುಹಿಸಿ",
    },
    thanks: {
      en: "Thank you! Your message has been submitted successfully.",
      kn: "ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ.",
    },
    footer: {
      en: "©2025 Website Developed by Guru Software Solution, Pune.",
      kn: "©2025 ವೆಬ್‌ಸೈಟ್ ನಿರ್ಮಾಣ: ಗುರು ಸಾಫ್ಟ್‌ವೇರ್ ಸೊಲ್ಯೂಷನ್, ಪುಣೆ.",
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push(data);
    localStorage.setItem("messages", JSON.stringify(messages));

    e.target.reset();
    setShowPopup(true);
  };

  return (
    <div className="bg-orange-50 min-h-screen">

      {/* Header */}
      <div className="bg-white shadow border-b-4 border-orange-400">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center p-4 gap-4">
          <img src="/images/logo.png" alt="Temple Logo" className="h-14" />
          <h1 className="text-xl md:text-2xl font-bold text-orange-700">
            {text.title[lang]}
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

      {/* Contact Section */}
      <div className="bg-gradient-to-b from-orange-400 to-orange-300 py-12 px-4">
        <h2 className="text-center text-3xl font-bold text-white mb-8">
          {text.heading[lang]}
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          
          {/* Form */}
          <div className="bg-white p-6 rounded-xl shadow-xl">
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <input required name="fname" placeholder={lang === "en" ? "First Name" : "ಮೊದಲ ಹೆಸರು"} className="border p-2 rounded col-span-1" />
              <input required name="lname" placeholder={lang === "en" ? "Last Name" : "ಕೊನೆಯ ಹೆಸರು"} className="border p-2 rounded col-span-1" />
              <input required type="email" name="email" placeholder="Email" className="border p-2 rounded col-span-2" />
              <textarea name="message" placeholder={lang === "en" ? "Message" : "ಸಂದೇಶ"} className="border p-2 rounded col-span-2 h-28"></textarea>
              <button className="bg-orange-500 hover:bg-orange-600 text-white py-2 rounded col-span-2">
                {text.send[lang]}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="bg-white p-6 rounded-xl shadow-xl space-y-4">
            <p><b>📍 Temple Address:</b><br/>Shree Madiwaleshwar Mahamath, Kadkol, Kalaburagi, Karnataka</p>
            <p><b>🕉️ Pooja Time:</b> 8:00 AM – 6:00 PM</p>
            <p><b>📞 Phone:</b> <a href="tel:+919980792717" className="text-orange-600">+91 9980792717</a></p>
            <p>
              <a href="https://www.facebook.com/Kadakolmadiwaleswaramahamath" target="_blank" className="mr-4">Facebook</a>
              <a href="https://www.instagram.com/kadakolmadiwaleswar/" target="_blank" className="mr-4">Instagram</a>
              <a href="https://www.youtube.com/@SHREEMADIWALESHWARMAHAMATH" target="_blank">YouTube</a>
            </p>
          </div>

        </div>
      </div>

      {/* Map */}
      <div className="w-full h-[350px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.208043849134!2d77.1549357749089!3d17.341419083512896"
          className="w-full h-full border-0"
          loading="lazy"
        ></iframe>
      </div>

      <div className="text-center py-4">
        <a
          href="https://www.google.com/maps/dir/?api=1&destination=Shree+Madiwaleshwar+Mahamath,+Kadkol"
          target="_blank"
          className="bg-orange-500 text-white px-6 py-2 rounded"
        >
          📍 Get Directions
        </a>
      </div>

      {/* Footer */}
      <div className="bg-orange-300 py-6 text-center font-semibold">
        {text.footer[lang]}
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-xl shadow-xl text-center">
            <h3 className="text-green-600 text-xl mb-2">✅</h3>
            <p>{text.thanks[lang]}</p>
            <button
              onClick={() => setShowPopup(false)}
              className="mt-4 bg-orange-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Contact;
