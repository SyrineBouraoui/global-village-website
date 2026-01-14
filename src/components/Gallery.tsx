import React from "react";

import img1 from "../assets/ga.jpeg";
import img2 from "../assets/ga1.jpeg";
import img3 from "../assets/ga2.jpeg";
import img4 from "../assets/about.jpeg";

const Gallery: React.FC = () => {
  const images = [img1, img2, img3, img4];

  return (
    <section className="py-20 px-4 bg-white">
      <h2 className="text-4xl font-bold text-center mb-8 text-gray-900">
        Gallery
      </h2>
      <p className="text-4xl text-center mb-8 text-gray-600 text-lg">
            Relive the vibrant moments and memories from our last edition 
          </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Gallery ${index + 1}`}
            className="w-full h-60 object-cover rounded-lg shadow-md "
          />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
