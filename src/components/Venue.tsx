// src/components/Venue.tsx
import React from "react";
import venueImage from "../assets/mov.jpg"; // ← replace with your actual image filename

const Venue: React.FC = () => {
  return (
    <div className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Text content - above the image */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Our Venue
        </h2>
        
        <h3 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-6">
          The Global Village
        </h3>
        
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-10 md:mb-12">
          The Global Village is hosted at a spacious and vibrant location, 
          perfect for cultural celebrations.
        </p>

        {/* Smaller centered image */}
       <div className="flex justify-center">
  <div className="w-full max-w-2xl lg:max-w-3xl rounded-xl overflow-hidden shadow-xl">
    <img
      src={venueImage}
      alt="Global Village aerial view"
      className="w-full h-auto object-cover"
    />
  </div>
</div>
      </div>
    </div>
  );
};

export default Venue;