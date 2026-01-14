// src/components/ClosingCTA.tsx
import React from "react";

const ClosingCTA: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-white text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-snug mb-6">
          Join us next summer for an
          <br className="hidden sm:block" />
          unforgettable journey of culture and
          <br className="hidden sm:block" />
          connection!
        </h2>

        <button
          className="inline-block bg-pink-400 hover:bg-pink-600 text-white font-medium text-base md:text-lg px-8 py-3 rounded-full shadow-md transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-pink-300"
          onClick={() => {
            window.location.href = "mailto:info@globalvillage.com?subject=Stay%20Tuned%20-%20Global%20Village";
          }}
        >
          Contact / Stay tuned
        </button>
      </div>
    </section>
  );
};

export default ClosingCTA;