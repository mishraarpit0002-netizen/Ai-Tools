import { features } from "../../data/features";
import { Link } from "react-router-dom";

const FeaturesGrid = () => {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Explore Our AI-Powered Features
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Smart tools designed to boost productivity, creativity, and
            efficiency for today’s generation.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <Link
              key={item.id}
              to={`/feature/${item.id}`}
              className="group relative rounded-2xl overflow-hidden h-80 shadow-lg"
            >
              {/* Background Image */}
              <img
                src={item.bgImage}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition"></div>

              {/* Premium Badge */}
              {item.isPremium && (
                <span className="absolute top-4 right-4 z-20 bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
                  Premium
                </span>
              )}

              {/* Content */}
              <div className="relative z-10 p-8 h-full flex flex-col justify-end text-white">
                <h3 className="text-xl font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-200 text-sm mb-4">
                  {item.description}
                </p>

                {/* Price + CTA */}
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold">
                    ₹{item.price}
                  </span>

                  <span className="font-medium inline-flex items-center gap-2">
                    Learn More →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
