const Home = () => {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-6">
            Welcome to Our Website
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Build Something
            <span className="text-blue-600"> Amazing </span>
            With Us.
          </h1>

          <p className="mt-6 text-gray-500 text-lg leading-8">
            We help businesses grow with modern solutions, creative ideas, and
            innovative technology.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="#about"
              className="bg-blue-600 text-white px-7 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Explore More
            </a>

            <a
              href="/contact"
              className="border border-gray-300 text-gray-700 px-7 py-3 rounded-lg font-medium hover:bg-gray-50 transition"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="mt-16 rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400"
            alt="Modern office workspace"
            className="w-full h-[250px] md:h-[450px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
