import React from "react";

export default function Footer() {
  return (
    <footer className="w-full py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 text-blue-900">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">

          <div className="text-center md:text-left">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Contact Me
            </h2>

            <p className="text-sm sm:text-base mb-3">
              Have a question or project idea?
              lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, quisquam.
              lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, quisquam.
            </p>

            <a
              href="https://github.com/PataraVampiri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm sm:text-base underline hover:text-green-600 transition"
            >
              GitHub
            </a>
          </div>

         
          <form className="flex flex-col gap-4 w-full max-w-md mx-auto md:mx-0">

            <input
              type="text"
              placeholder="Name"
              required
              className="w-full px-4 py-3 rounded-xl 
              bg-white/20 backdrop-blur-md 
              border border-white/30 
              text-blue-900 placeholder-blue-700/60
              outline-none 
              focus:ring-2 focus:ring-green-400 focus:border-green-400
              transition shadow-sm"
            />

            <input
              type="email"
              placeholder="Email"
              required
              className="w-full px-4 py-3 rounded-xl 
              bg-white/20 backdrop-blur-md 
              border border-white/30 
              text-blue-900 placeholder-blue-700/60
              outline-none 
              focus:ring-2 focus:ring-green-400 focus:border-green-400
              transition shadow-sm"
            />

            <textarea
              rows="4"
              placeholder="Message"
              required
              className="w-full px-4 py-3 rounded-xl 
              bg-white/20 backdrop-blur-md 
              border border-white/30 
              text-blue-900 placeholder-blue-700/60
              outline-none resize-none
              focus:ring-2 focus:ring-green-400 focus:border-green-400
              transition shadow-sm"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-xl 
              bg-gradient-to-r from-green-500 to-emerald-500
              text-white font-medium
              hover:from-green-600 hover:to-emerald-600
              active:scale-[0.98]
              transition shadow-md"
            >
              Send
            </button>

          </form>

        </div>

        <div className="border-t border-white/20 mt-6 pt-4 text-center text-xs sm:text-sm text-blue-800">
          © 2025 Taso
        </div>

      </div>
    </footer>
  );
}