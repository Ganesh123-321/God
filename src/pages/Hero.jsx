import { useState } from "react";

const images = [
  "/images/slide1.png",
  "/images/slide2.png",
  "/images/slide3.png",
  "/images/slide4.png",
  "/images/slide5.png",
  "/images/slide6.png",
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [preview, setPreview] = useState(null);

  return (
    <div>
      {/* SLIDER */}
      <section className="bg-gradient-to-r from-orange-500 to-yellow-400 py-12">
        <div className="max-w-7xl mx-auto px-6 relative">

          <button
            onClick={() => setIndex(index > 0 ? index - 1 : images.length - 3)}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-3"
          >
            ❮
          </button>

          <div className="overflow-hidden">
            <div
              className="flex gap-6 transition-transform duration-500"
              style={{ transform: `translateX(-${index * 320}px)` }}
            >
              {images.map((img) => (
                <img
                  key={img}
                  src={img}
                  onClick={() => setPreview(img)}
                  className="w-[300px] h-[380px] rounded-xl shadow-xl object-cover cursor-pointer hover:scale-105 transition"
                />
              ))}
            </div>
          </div>

          <button
            onClick={() => setIndex(index < images.length - 3 ? index + 1 : 0)}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-3"
          >
            ❯
          </button>

        </div>
      </section>

      {/* PREVIEW MODAL */}
      {preview && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setPreview(null)}
        >
          <img src={preview} className="max-w-[90%] max-h-[90%] rounded-xl shadow-2xl" />
        </div>
      )}

      {/* INFO SECTION */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-6">

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h2 className="text-orange-600 text-xl font-bold mb-3">📍 Temple Address</h2>
            <p>
              Shree Madiwaleshwar Mahamath,<br/>
              Kadkol Village,<br/>
              Yadrami, Kalaburagi – 585325<br/>
              Karnataka, India
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h2 className="text-orange-600 text-xl font-bold mb-3">🕉️ Pooja Timings</h2>
            <p>
              Monday – Sunday<br/>
              8:00 AM – 6:00 PM
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h2 className="text-orange-600 text-xl font-bold mb-3">📞 Contact</h2>
            <p>
              <a href="tel:+919980792717" className="text-blue-600 block">
                +91 9980792717
              </a>
              <a href="tel:+919590732345" className="text-blue-600 block">
                +91 9590732345
              </a>
            </p>

            <div className="flex gap-6 mt-4 text-orange-600 text-2xl">
              <a href="https://www.facebook.com/Kadakolmadiwaleswaramahamath" target="_blank">📘</a>
              <a href="https://www.instagram.com/kadakolmadiwaleswar/" target="_blank">📸</a>
              <a href="https://www.youtube.com/@SHREEMADIWALESHWARMAHAMATH" target="_blank">▶️</a>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
