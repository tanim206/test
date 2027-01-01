const About = () => {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000"
              alt="Our team"
              className="w-full h-[350px] md:h-[480px] object-cover rounded-2xl"
            />

            <div className="absolute -bottom-6 -right-4 md:-right-6 bg-blue-600 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-3xl font-bold">5+</h3>
              <p className="text-sm mt-1">Years Experience</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-4 leading-tight">
              We Create Digital Solutions For Your Business
            </h2>

            <p className="text-gray-500 mt-6 leading-8">
              We are a passionate team dedicated to helping businesses achieve
              their goals through innovative ideas, modern technology, and
              creative solutions.
            </p>

            <p className="text-gray-500 mt-4 leading-8">
              Our mission is to deliver quality services, build meaningful
              relationships, and create long-term value for our clients.
            </p>

            <a
              href="/contact"
              className="inline-block mt-8 bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-24">
          {[
            {
              title: "Our Mission",
              description:
                "Delivering meaningful solutions that make a difference.",
            },
            {
              title: "Our Vision",
              description: "Creating a better future through innovation.",
            },
            {
              title: "Our Values",
              description: "Building trust through quality and commitment.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white p-8 rounded-xl border border-gray-100 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>

              <p className="text-gray-500 mt-3 leading-7">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
