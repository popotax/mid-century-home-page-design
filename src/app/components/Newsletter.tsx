import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");

  return (
    <section className="px-6 md:px-12 lg:px-16 py-8 border-t border-[#2c241815]">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">
        <p
          className="text-[#2c2418] tracking-[0.08em] shrink-0"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
        >
          SIGN UP FOR DESIGN INSPIRATION
        </p>

        <div className="flex items-center gap-3 flex-1 max-w-md w-full">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 border-b border-[#2c241840] bg-transparent py-2 focus:outline-none focus:border-[#c67a3c] transition-colors"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 400 }}
          />
          <button
            className="bg-[#c67a3c] text-white px-5 py-2.5 rounded-full hover:bg-[#b06a2e] transition-colors tracking-[0.12em] shrink-0"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
          >
            SUBSCRIBE
          </button>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3 md:gap-4">
          <a href="#" className="w-9 h-9 rounded-full border border-[#2c241830] flex items-center justify-center hover:border-[#c67a3c] hover:text-[#c67a3c] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
          </a>
          <a href="#" className="w-9 h-9 rounded-full border border-[#2c241830] flex items-center justify-center hover:border-[#c67a3c] hover:text-[#c67a3c] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
            </svg>
          </a>
          <a href="#" className="w-9 h-9 rounded-full border border-[#2c241830] flex items-center justify-center hover:border-[#c67a3c] hover:text-[#c67a3c] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94"/>
              <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32"/>
              <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Decorative dots - hidden on mobile */}
      <div className="hidden md:flex justify-end mt-4">
        <div className="grid grid-cols-6 gap-1 opacity-30">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#2c2418]" />
          ))}
        </div>
      </div>
    </section>
  );
}
