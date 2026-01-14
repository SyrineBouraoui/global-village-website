import React from "react";
import about from "../assets/about.jpeg";

const About: React.FC = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            About Global Village
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600 text-lg">
            Global Village is an annual festival that brings together young
            people from diverse backgrounds to celebrate cultural exchange,
            foster understanding, and build a global community.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-6 text-gray-700 text-base leading-relaxed">
            <p>
              Since its inception, Global Village has been a beacon of unity,
              providing a vibrant platform where traditions blend, ideas
              flourish, and friendships are forged. It's more than just an
              event; it's an experience that broadens horizons and encourages
              active participation in global citizenship.
            </p>

            <p>
              Attendees immerse themselves in a rich tapestry of food, music,
              dance, and art, discovering the beauty of different cultures.
              Through interactive workshops, engaging performances, and
              meaningful conversations, we aim to inspire the next generation
              of leaders and change-makers.
            </p>

            <p>
              Join us as we continue to build bridges across nations, one
              unforgettable summer at a time. Experience the spirit of
              togetherness and the power of shared humanity.
            </p>
          </div>

          {/* Image */}
          <div className="flex justify-center">
            <img
              src={about}
              alt="Global Village illustration"
              className="w-full max-w-md rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
