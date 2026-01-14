import React from "react";

const Objectives: React.FC = () => {
  const items = [
    "Foster cultural exchange",
    "Support innovative ideas",
    "Encourage global networking",
    "Promote sustainability",
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-8 text-gray-900">Event Objective</h2>
      <p className="text-4xl text-center text-gray-600 text-lg mb-8">
            Our main objective is hbddcjhsdjds
          </p>
      <ul className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
        {items.map((item, idx) => (
          <li key={idx} className="p-6 bg-white rounded shadow hover:shadow-lg transition">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Objectives;
