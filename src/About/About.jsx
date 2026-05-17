import React from "react";
import founderImage from "./../../public/founder.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-br from-emerald-500 via-emerald-600 to-blue-600 py-16 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-black mb-6 drop-shadow-2xl">
            About Us
          </h1>
          <p className="text-xl md:text-2xl font-medium drop-shadow-lg leading-relaxed">
            Building a better tomorrow through compassion and action
          </p>
        </div>
      </div>

      {/* Founder Section */}
      <div className="max-w-6xl mx-auto px-8 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-12 border-2 border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-100/50 to-transparent rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-black text-center mb-8 bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Meet Our Founder
            </h2>

            <div className="md:flex gap-10 items-center">
              {/* Founder Image */}
              <div className="md:w-1/3 mb-8 md:mb-0">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl blur opacity-50 group-hover:opacity-75 transition duration-500"></div>
                  <img
                    src={founderImage}
                    alt="Mr. Jitendra Kumar Singh - Founder"
                    className="relative rounded-2xl w-full shadow-xl border-4 border-white"
                  />
                </div>
                <div className="text-center mt-4">
                  <h3 className="text-2xl font-bold text-gray-900">Mr. Jitendra Kumar Singh</h3>
                  <p className="text-emerald-600 font-semibold text-lg">Founder & Visionary</p>
                </div>
              </div>

              {/* Founder Story */}
              <div className="md:w-2/3 space-y-4 text-gray-700 font-Inter leading-relaxed">
                <p className="text-lg">
                  <span className="text-2xl font-bold text-emerald-600">Mr. Jitendra Kumar Singh</span> founded Life Living Welfare Society in 2013 with a profound vision: to create an <span className="font-bold text-orange-600">equitable and just world</span> where every individual, regardless of their background, has access to basic necessities and opportunities for growth.
                </p>

                <p className="text-base md:text-lg">
                  Driven by a deep sense of social responsibility and compassion, Mr. Singh recognized that meaningful change begins at the grassroots level. His journey started with a simple yet powerful belief – that collective action and dedicated service can transform communities and empower the underprivileged to lead dignified lives.
                </p>

                <p className="text-base md:text-lg">
                  Under his leadership, Life Living Welfare Society has grown from a small initiative into a respected organization making tangible impacts in <span className="font-semibold">education, healthcare, environmental conservation, and societal welfare</span>. His vision extends beyond immediate relief; he envisions building sustainable systems that create lasting change and break cycles of poverty and inequality.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Vision Card */}
          <div className="bg-gradient-to-br from-emerald-50 to-white rounded-3xl p-8 shadow-xl border-2 border-emerald-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200/30 rounded-full blur-2xl"></div>
            <div className="relative z-10">
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="text-2xl md:text-3xl font-black mb-4 text-emerald-700">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed font-Inter">
                To build a society where <span className="font-bold">justice, equality, and compassion</span> are not just ideals but lived realities. We envision communities where every person has the opportunity to thrive, contribute, and live with dignity – regardless of their economic or social circumstances.
              </p>
            </div>
          </div>

          {/* Mission Card */}
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl p-8 shadow-xl border-2 border-blue-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/30 rounded-full blur-2xl"></div>
            <div className="relative z-10">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl md:text-3xl font-black mb-4 text-blue-700">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed font-Inter">
                To serve disadvantaged communities through <span className="font-bold">education, healthcare, environmental initiatives, and social welfare programs</span>. We work tirelessly to raise awareness, provide essential services, and empower individuals to break free from the constraints of poverty and inequality.
              </p>
            </div>
          </div>
        </div>

        {/* Impact Statement */}
        <div className="bg-gradient-to-r from-emerald-500 to-blue-600 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl mb-12">
          <h3 className="text-2xl md:text-4xl font-black mb-6">
            Our Commitment to Change
          </h3>
          <p className="text-lg md:text-xl font-medium leading-relaxed max-w-4xl mx-auto">
            Since 2013, we have been dedicated to creating positive, sustainable change. Through the generous support of our donors and the tireless efforts of our volunteers, we continue to transform lives and build a more equitable future – one community at a time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
