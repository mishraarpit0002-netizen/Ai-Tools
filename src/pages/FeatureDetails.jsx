import { useParams, useNavigate } from "react-router-dom";
import { features } from "../data/features";

const FeatureDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const feature = features.find((item) => item.id === id);

  if (!feature) {
    return (
      <div className="h-screen flex items-center justify-center">
        <h2 className="text-2xl font-semibold">Feature not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center text-white">
        <img
          src={feature.bgImage}
          alt={feature.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 text-center max-w-3xl px-6">
          {feature.isPremium && (
            <span className="inline-block mb-4 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
              Premium Tool
            </span>
          )}

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {feature.title}
          </h1>

          <p className="text-gray-200 mb-6">
            {feature.description}
          </p>

          <div className="text-3xl font-extrabold">
            ₹{feature.price}
          </div>
        </div>
      </section>

      {/* DESCRIPTION SECTION */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Why Use This AI Tool?
          </h2>

          <p className="text-gray-700 leading-relaxed mb-8">
            Artificial Intelligence is changing how content, videos, and
            digital products are created. This AI tool is designed to help
            today’s generation work faster, reduce manual effort, and create
            high-quality results without technical skills.
            <br /><br />
            Whether you are a student, creator, freelancer, or business owner,
            this tool helps you save time, increase productivity, and stay
            ahead in a competitive digital world.
          </p>

          {/* BENEFITS */}
          <ul className="space-y-4 text-gray-800">
            <li>✅ Saves hours of manual work</li>
            <li>✅ Beginner-friendly and easy to use</li>
            <li>✅ Ideal for content creators and professionals</li>
            <li>✅ High-quality AI-generated output</li>
            <li>✅ Perfect for modern digital needs</li>
          </ul>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-gray-900 text-white text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Use This AI Tool?
        </h2>

        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
          Unlock premium access and start using this AI tool today to improve
          your productivity and creativity.
        </p>

        <button
          onClick={() => navigate("/checkout", { state: feature })}
          className="bg-yellow-400 text-black px-10 py-4 rounded-xl font-semibold hover:bg-yellow-300 transition"
        >
          Buy Premium
        </button>
      </section>
    </div>
  );
};

export default FeatureDetails;
