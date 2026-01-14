import React from "react";

interface HeroProps {
  title: string;
  subtitle?: string;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle }) => {
  return (
    <section className="bg-pink-50 text-white py-20 px-4 text-center">
      <h1 className="text-5xl font-bold mb-4 text-pink-700">{title}</h1>
      {subtitle && <p className="text-xl text-pink-700">{subtitle}</p>}
    </section>
  );
};

export default Hero;
