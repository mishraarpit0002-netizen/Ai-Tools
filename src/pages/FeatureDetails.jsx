import { useParams, useNavigate } from "react-router-dom";
import { features } from "../data/features";
import { useState } from "react";

const FeatureDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const feature = features.find((f) => f.id === id);

  const [selectedTools, setSelectedTools] = useState([]);

  if (!feature) {
    return <div className="p-20 text-center">Feature not found</div>;
  }

  const toggleTool = (tool) => {
    setSelectedTools((prev) =>
      prev.find((t) => t.id === tool.id)
        ? prev.filter((t) => t.id !== tool.id)
        : [...prev, tool]
    );
  };

  const totalAmount = selectedTools.reduce(
    (sum, tool) => sum + tool.price,
    0
  );

  return (
    <div className="bg-gray-50">
      {/* HERO SECTION */}
      <section className="relative h-[60vh] flex items-center">
        <img
          src={feature.bgImage}
          alt={feature.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-white">
          {feature.isPremium && (
            <span className="inline-block mb-4 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
              Premium Feature
            </span>
          )}

          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {feature.title}
          </h1>

          <p className="max-w-2xl text-gray-200 text-lg">
            {feature.description}
          </p>
        </div>
      </section>

      {/* WHY THIS FEATURE */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Why This AI Feature Matters
          </h2>

          <p className="text-gray-700 leading-relaxed mb-10">
            This AI feature is designed for today’s creators, marketers,
            freelancers, and businesses who want faster results without
            complexity. By using advanced AI tools, you can automate
            time-consuming tasks, improve output quality, and scale your work
            efficiently.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              🚀 <h3 className="font-semibold mt-2">Boost Productivity</h3>
              <p className="text-sm text-gray-600 mt-1">
                Complete tasks in minutes instead of hours.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              🎯 <h3 className="font-semibold mt-2">Professional Output</h3>
              <p className="text-sm text-gray-600 mt-1">
                High-quality results suitable for real-world use.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              💡 <h3 className="font-semibold mt-2">Easy to Use</h3>
              <p className="text-sm text-gray-600 mt-1">
                No technical knowledge required.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
  <div className="max-w-6xl mx-auto">
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {feature.tools.map((tool) => {
        const isSelected = selectedTools.some(
          (t) => t.id === tool.id
        );

        return (
          <div
            key={tool.id}
            onClick={() => toggleTool(tool)}
            className={`relative cursor-pointer border rounded-xl p-5 flex flex-col items-center justify-center
              transition-all duration-300
              ${
                isSelected
                  ? "border-red-500 ring-2 ring-red-400 bg-red-50"
                  : "border-gray-200 hover:shadow-md"
              }`}
          >
            {/* Select Tick Button */}
            <div
              className={`absolute top-3 left-3 w-6 h-6 rounded-full border flex items-center justify-center
                ${
                  isSelected
                    ? "bg-red-500 text-white border-red-500"
                    : "border-gray-300 text-transparent"
                }`}
            >
              ✓
            </div>

            {/* Tool Logo */}
            <img
              src={tool.icon}
              alt={tool.name}
              className="w-14 h-14 object-contain mb-3"
            />

            {/* Tool Name */}
            <p className="text-sm font-medium text-center text-gray-800">
              {tool.name}
            </p>
          </div>
        );
      })}
    </div>
  </div>
</section>



      {/* BILLING & CTA */}
      <section className="py-20 bg-gray-900 text-white text-center px-6">
        <h3 className="text-2xl font-semibold mb-2">
          Selected Tools: {selectedTools.length}
        </h3>

        <div className="text-4xl font-extrabold mb-6">
          ₹{totalAmount}
        </div>

        <button
          disabled={totalAmount === 0}
          onClick={() =>
            navigate("/checkout", {
              state: { feature, selectedTools, totalAmount },
            })
          }
          className="bg-yellow-400 text-black px-12 py-4 rounded-xl font-semibold hover:bg-yellow-300 transition disabled:opacity-50"
        >
          Continue to Payment
        </button>
      </section>
    </div>
  );
};

export default FeatureDetails;
