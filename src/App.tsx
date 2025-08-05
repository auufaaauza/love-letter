import React, { useState, useEffect } from "react";
import { Heart, Sparkles } from "lucide-react";

interface FloatingEmoji {
  id: number;
  emoji: string;
  left: number;
  delay: number;
}

function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([]);

  const emojis = ["💖", "🌹", "✨", "💕", "🌸", "⭐", "💐", "🦋"];

  const generateFloatingEmojis = () => {
    const newEmojis: FloatingEmoji[] = [];
    for (let i = 0; i < 15; i++) {
      newEmojis.push({
        id: i,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left: Math.random() * 100,
        delay: Math.random() * 3,
      });
    }
    setFloatingEmojis(newEmojis);
  };

  const handleEnvelopeClick = () => {
    if (!isEnvelopeOpen) {
      setIsEnvelopeOpen(true);
      generateFloatingEmojis();
      setTimeout(() => {
        setShowLetter(true);
      }, 1000);
    }
  };

  const resetLetter = () => {
    setIsEnvelopeOpen(false);
    setShowLetter(false);
    setFloatingEmojis([]);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-red-100 relative overflow-hidden"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      {/* Google Fonts Import */}
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
        rel="stylesheet"
      />

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ec4899' fill-opacity='0.3'%3E%3Cpath d='M30 30c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm20 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating Emojis */}
      {floatingEmojis.map((emoji) => (
        <div
          key={emoji.id}
          className="absolute text-2xl animate-float-up pointer-events-none"
          style={{
            left: `${emoji.left}%`,
            animationDelay: `${emoji.delay}s`,
          }}
        >
          {emoji.emoji}
        </div>
      ))}

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        {!showLetter ? (
          <div className="text-center">
            {/* Title */}
            <div className="mb-8">
              <h1
                className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent mb-4"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                For My Love
              </h1>
              <p
                className="text-gray-600 text-lg md:text-xl"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Bukaa sama bacaa yaaa hehe
              </p>
            </div>

            {/* Envelope */}
            <div
              onClick={handleEnvelopeClick}
              className={`relative cursor-pointer transform transition-all duration-500 hover:scale-105 ${
                isEnvelopeOpen ? "animate-envelope-open" : ""
              }`}
            >
              {/* Envelope Body */}
              <div className="w-72 h-48 md:w-80 md:h-52 bg-gradient-to-br from-red-400 to-pink-500 rounded-lg shadow-2xl relative mx-auto">
                {/* Envelope Flap */}
                <div
                  className={`absolute -top-6 left-1/2 transform -translate-x-1/2 w-0 h-0 transition-all duration-1000 ${
                    isEnvelopeOpen
                      ? "border-l-40 border-r-40 border-b-24 md:border-l-44 md:border-r-44 md:border-b-28 border-transparent border-b-red-600 rotate-180"
                      : "border-l-36 border-r-36 border-b-20 md:border-l-40 md:border-r-40 md:border-b-24 border-transparent border-b-red-600"
                  }`}
                />

                {/* Heart Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white bg-opacity-20 rounded-full p-6 backdrop-blur-sm">
                    <Heart className="w-12 h-12 md:w-16 md:h-16 text-white fill-current animate-pulse" />
                  </div>
                </div>

                {/* Envelope Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white via-transparent opacity-20 -skew-x-12 animate-shine" />
              </div>

              {/* Shadow */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-64 h-8 md:w-72 md:h-10 bg-black bg-opacity-10 rounded-full blur-md" />
            </div>

            {/* Instruction Text */}
            {!isEnvelopeOpen && (
              <div className="mt-8 animate-bounce">
                <div className="inline-flex items-center gap-2 bg-white bg-opacity-70 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                  <Sparkles className="w-5 h-5 text-pink-500" />
                  <span
                    className="text-gray-700 font-medium"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    Pencett gambar love nyaa sayangg
                  </span>
                  <Sparkles className="w-5 h-5 text-pink-500" />
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Love Letter */
          <div className="max-w-2xl mx-auto animate-letter-appear">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 md:p-12 rounded-2xl shadow-2xl border border-amber-200 relative">
              {/* Paper Texture */}
              <div
                className="absolute inset-0 opacity-5 rounded-2xl"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d97706' fill-opacity='0.1'%3E%3Cpath d='M0 0h100v100H0z'/%3E%3Cpath d='M0 0l100 100M100 0L0 100' stroke='%23d97706' stroke-width='0.5' stroke-opacity='0.1'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />

              {/* Letter Header */}
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  <Heart className="w-8 h-8 text-red-500 fill-current" />
                </div>
                <h2
                  className="text-3xl md:text-4xl font-semibold text-gray-800 mb-2"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  My Beloved Person
                </h2>
                <h3
                  className="text-3xl md:text-4xl font-semibold text-gray-800 mb-2"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  Shaila Najwa Aristianti
                </h3>
                <div className="w-24 h-0.5 bg-gradient-to-r from-pink-400 to-red-400 mx-auto" />
              </div>

              {/* Letter Content */}
              <div
                className="space-y-6 text-gray-700 leading-relaxed"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                <p className="text-lg md:text-xl font-light italic text-center">
                  "In your eyes, I found my home. In your heart, I found my
                  love. In your soul, I found my mate."
                </p>

                <p className="text-base md:text-lg text-justify">
                  Aloo sayanggg Aku mauu ngasii tau banyak hal, akuu sayangg
                  banget samaa kamu love u more and more than myself. Aku minta
                  maaf kalo selama ini akuu sering bikin kamu sakit hatii sampe
                  kamu cape dan nyerah sama semua ini. Tapi kamuu harus tau, aku
                  selalu mengupayakan semua yang terbaik untukmu, akuu tau aku
                  banyak kurangnya dibandingkan dengan orang lain tapi akuu
                  selalu mengusahakan yang terbaik buat kamuu apapun yang
                  terjadi aku ingin kita tetap saling memiliki.
                </p>

                <p className="text-base md:text-lg text-justify">
                  Akuu terus belajar buat bisa buat kamuu bahagia, akuu mauu
                  lebih lama disamping kamu berproses sama kamu jugaa. maaf kalo
                  kata-kata yang akuu keluarin buat kamu sakit hati. tapi kamu
                  tau gaa aku bikin ini sambil nangis sama dengerin lagu sampai
                  jadi debu jadii aku buat ini juga pake musik ituu haha. kamu
                  hebat bisa bikin aku yang beku bisa mencair banget, you have
                  everything what i need sayangg.
                </p>

                <p className="text-base md:text-lg text-justify">
                  sama kamuu aku paham kalo hidup itu harus bener-bener saling
                  melengkapi. Kaloo salah satu diantara kita terus mencari yang
                  sempurna kita akan kehilangan seseorang yang selalu ada. Akuu
                  bener-bener gamau ngenal orang baru lagi dan mungkin kamu juga
                  sama, jadi izinin akuu mencintaimu berulang kali yaaa, aku
                  yakin kita bisa saling melengkapi satu sama lain. Cinta tak
                  selamanya akan bahagia tapi ada juga kecewa, jadii aku mohonn
                  kasi aku kesempatan buat perbaiki semua ini, aku janji kali
                  ini gaakan ngecewain kamu lagi, aku udah stuck banget di kamuu
                  aku takutt banget kalo kamu bener-bener pergii. Hubungan harus
                  lebih banyak tawa dibanding air mata, kita wujudkan mimpi kita
                  sama-sama ya.
                </p>

                <div className="text-center mt-8">
                  <p
                    className="text-xl md:text-2xl font-medium text-red-600 mb-4"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    always love u more and more,
                  </p>
                  <div className="flex justify-center items-center gap-2">
                    <Heart className="w-6 h-6 text-red-500 fill-current" />
                    <p
                      className="text-lg md:text-xl font-medium text-gray-800"
                      style={{ fontFamily: "Poppins, sans-serif" }}
                    >
                      Your Beloved
                    </p>
                    <Heart className="w-6 h-6 text-red-500 fill-current" />
                  </div>
                </div>

                {/* Photo Gallery */}
              </div>

              {/* Letter Footer */}
              <div className="mt-8 pt-6 border-t border-amber-200 text-center">
                <button
                  onClick={resetLetter}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-3 rounded-full hover:from-pink-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  <Heart className="w-5 h-5" />
                  Tutupp disinii
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Polaroid Photos - Left Side */}
            <div className="absolute left-0 top-4 -translate-x-8 md:-translate-x-12 xl:-translate-x-16 space-y-3 md:space-y-4 xl:space-y-6 hidden md:block">
              <div className="bg-white p-3 shadow-xl transform rotate-12 hover:rotate-6 transition-transform duration-300 hover:shadow-2xl">
                <div className="w-36 h-36 md:w-40 md:h-40 xl:w-48 xl:h-48 bg-gradient-to-br from-pink-200 to-rose-300 flex items-center justify-center text-gray-500 rounded-sm overflow-hidden">
                  <div className="text-center">
                    <Heart className="w-10 h-10 md:w-12 md:h-12 xl:w-14 xl:h-14 mx-auto mb-2 text-rose-500" />
                    <span className="text-xs md:text-sm text-rose-600 font-medium">
                      ♥
                    </span>
                  </div>
                </div>
                <p
                  className="text-xs md:text-sm text-gray-600 text-center mt-2 font-medium"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  Together
                </p>
              </div>

              <div className="bg-white p-3 shadow-xl transform -rotate-6 hover:rotate-0 transition-transform duration-300 hover:shadow-2xl">
                <div className="w-36 h-36 md:w-40 md:h-40 xl:w-48 xl:h-48 bg-gradient-to-br from-red-200 to-pink-300 flex items-center justify-center text-gray-500 rounded-sm overflow-hidden">
                  <div className="text-center">
                    <Sparkles className="w-10 h-10 md:w-12 md:h-12 xl:w-14 xl:h-14 mx-auto mb-2 text-red-500" />
                    <span className="text-xs md:text-sm text-red-600 font-medium">
                      ✨
                    </span>
                  </div>
                </div>
                <p
                  className="text-xs md:text-sm text-gray-600 text-center mt-2 font-medium"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  Date Night
                </p>
              </div>

              <div className="bg-white p-3 shadow-xl transform rotate-3 hover:rotate-12 transition-transform duration-300 hover:shadow-2xl">
                <div className="w-36 h-36 md:w-40 md:h-40 xl:w-48 xl:h-48 bg-gradient-to-br from-orange-200 to-red-300 flex items-center justify-center text-gray-500 rounded-sm overflow-hidden">
                  <div className="text-center">
                    <Heart className="w-10 h-10 md:w-12 md:h-12 xl:w-14 xl:h-14 mx-auto mb-2 text-orange-500" />
                    <span className="text-xs md:text-sm text-orange-600 font-medium">
                      🌅
                    </span>
                  </div>
                </div>
                <p
                  className="text-xs md:text-sm text-gray-600 text-center mt-2 font-medium"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  Sunset
                </p>
              </div>
            </div>

            {/* Polaroid Photos - Right Side */}
            <div className="absolute right-0 top-4 translate-x-8 md:translate-x-12 xl:translate-x-16 space-y-3 md:space-y-4 xl:space-y-6 hidden md:block">
              <div className="bg-white p-3 shadow-xl transform -rotate-12 hover:-rotate-6 transition-transform duration-300 hover:shadow-2xl">
                <div className="w-36 h-36 md:w-40 md:h-40 xl:w-48 xl:h-48 bg-gradient-to-br from-green-200 to-emerald-300 flex items-center justify-center text-gray-500 rounded-sm overflow-hidden">
                  <div className="text-center">
                    <Sparkles className="w-10 h-10 md:w-12 md:h-12 xl:w-14 xl:h-14 mx-auto mb-2 text-green-500" />
                    <span className="text-xs md:text-sm text-green-600 font-medium">
                      🌲
                    </span>
                  </div>
                </div>
                <p
                  className="text-xs md:text-sm text-gray-600 text-center mt-2 font-medium"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  Adventure
                </p>
              </div>

              <div className="bg-white p-3 shadow-xl transform rotate-6 hover:rotate-0 transition-transform duration-300 hover:shadow-2xl">
                <div className="w-36 h-36 md:w-40 md:h-40 xl:w-48 xl:h-48 bg-gradient-to-br from-yellow-200 to-orange-300 flex items-center justify-center text-gray-500 rounded-sm overflow-hidden">
                  <div className="text-center">
                    <Heart className="w-10 h-10 md:w-12 md:h-12 xl:w-14 xl:h-14 mx-auto mb-2 text-yellow-500" />
                    <span className="text-xs md:text-sm text-yellow-600 font-medium">
                      🧺
                    </span>
                  </div>
                </div>
                <p
                  className="text-xs md:text-sm text-gray-600 text-center mt-2 font-medium"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  Picnic
                </p>
              </div>

              <div className="bg-white p-3 shadow-xl transform -rotate-3 hover:-rotate-12 transition-transform duration-300 hover:shadow-2xl">
                <div className="w-36 h-36 md:w-40 md:h-40 xl:w-48 xl:h-48 bg-gradient-to-br from-purple-200 to-pink-300 flex items-center justify-center text-gray-500 rounded-sm overflow-hidden">
                  <div className="text-center">
                    <Sparkles className="w-10 h-10 md:w-12 md:h-12 xl:w-14 xl:h-14 mx-auto mb-2 text-purple-500" />
                    <span className="text-xs md:text-sm text-purple-600 font-medium">
                      💃
                    </span>
                  </div>
                </div>
                <p
                  className="text-xs md:text-sm text-gray-600 text-center mt-2 font-medium"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  Dancing
                </p>
              </div>
            </div>

            {/* Mobile Photo Gallery */}
            <div className="mt-8 md:hidden">
              <div className="flex flex-wrap justify-center gap-4">
                <div className="bg-white p-2 shadow-lg transform rotate-3 transition-transform duration-300">
                  <div
                    className="w-20 h-20 rounded-sm overflow-hidden"
                    style={{
                      backgroundImage: "url('/images/foto-kita1.jpg')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <p className="text-center mt-1 text-sm">💖💖💖</p>
                </div>
                <div className="bg-white p-2 shadow-lg transform -rotate-2 transition-transform duration-300">
                  <div
                    className="w-20 h-20 rounded-sm overflow-hidden"
                    style={{
                      backgroundImage: "url('/images/foto-kita2.jpg')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <p className="text-center mt-1 text-sm">💖💖💖</p>
                </div>
                <div className="bg-white p-2 shadow-lg transform rotate-1 transition-transform duration-300">
                  <div
                    className="w-20 h-20 rounded-sm overflow-hidden"
                    style={{
                      backgroundImage: "url('/images/foto-kita3.jpg')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <p className="text-center mt-1 text-sm">💖💖💖</p>
                </div>
                <div className="bg-white p-2 shadow-lg transform -rotate-1 transition-transform duration-300">
                  <div
                    className="w-20 h-20 rounded-sm overflow-hidden"
                    style={{
                      backgroundImage: "url('/images/adventure.jpg')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <p className="text-center mt-1 text-sm">💖💖💖</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float-up {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes envelope-open {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes letter-appear {
          0% {
            opacity: 0;
            transform: translateY(50px) scale(0.9);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes shine {
          0% {
            transform: translateX(-100%) skewX(-12deg);
          }
          100% {
            transform: translateX(300%) skewX(-12deg);
          }
        }

        .animate-float-up {
          animation: float-up 4s linear infinite;
        }

        .animate-envelope-open {
          animation: envelope-open 1s ease-in-out;
        }

        .animate-letter-appear {
          animation: letter-appear 1s ease-out;
        }

        .animate-shine {
          animation: shine 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default App;
