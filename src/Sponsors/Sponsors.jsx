import React from 'react';
import guru from './../assets/guru_prasad.jpeg';
import triveni from './../assets/triveni.jpeg';
import anshul from './../assets/anshul.jpeg';
import SponsorCard from '../components/SponsorCard';
import vijai from './../assets/vijai.jpeg';
import anirudh from './../assets/anirudh.jpeg';

const Sponsors = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 py-10 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-5 left-10 w-80 h-80 bg-slate-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div data-aos="fade-down">
            <span className="bg-slate-500 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4 inline-block shadow-md">
              Our Sponsors & Mentors
            </span>
          </div>
          <h1
            className="font-Poppins text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            data-aos="fade-up"
          >
            Our Esteemed Mentors
          </h1>
          <p
            className="text-slate-200 font-Inter text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            The pillars of wisdom and experience who guide Life Living Welfare Society towards
            meaningful social impact. Their dedication inspires every initiative we undertake.
          </p>
        </div>
      </section>

      {/* Description Section */}
      <section className="max-w-4xl mx-auto px-4 py-8" data-aos="fade-up">
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-100 rounded-xl mb-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7 text-emerald-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          </div>
          <p className="font-Inter text-gray-600 text-base md:text-lg leading-relaxed">
            Our mentors are distinguished academicians, social leaders, and visionaries who bring
            decades of experience across education, environmental science, literature, and public service.
            Their strategic guidance ensures that Life Living Welfare Society's programmes are
            impactful, sustainable, and deeply rooted in the needs of the communities we serve
            across Prayagraj and Uttar Pradesh.
          </p>
        </div>
      </section>

      {/* Mentors Cards Grid */}
      <section className="max-w-5xl mx-auto px-4 pb-8">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <div data-aos="fade-up" data-aos-delay="0">
            <SponsorCard
              name={"Prof. Guru Prasad Singh"}
              position={`Professor in Dept. of Animal Husbandry and Dairy, BHU. \n Member, Board of Directors, National Dairy Develeopment Board, Govt. of India`}
              photo={guru}
            />
          </div>
          <div data-aos="fade-up" data-aos-delay="100">
            <SponsorCard
              name={"Triveni Lal Srivastava"}
              position={`Retired Principal - Shivaji Inter College, Kaushambi \n Former Member of Madhyamik Shiksha Parishad, Uttar Pradesh`}
              photo={triveni}
            />
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <SponsorCard
              name={"Dr. Shambhunath Tripathi"}
              position={
                "Retired Principal - Triveni Sanskrit Mahavidyalay \n Mahamantri - Vishwa Sanskrit Sansthanam, Prayagraj"
              }
              photo={anshul}
            />
          </div>
          <div data-aos="fade-up" data-aos-delay="300">
            <SponsorCard
              name={"Dr. Vijai Krishna"}
              position={
                "Assistant Professor in Department of Environmental Science (Environmental Technology), BHU"
              }
              photo={vijai}
            />
          </div>
          <div data-aos="fade-up" data-aos-delay="400">
            <SponsorCard
              name={"Dr. Anirudh Singh"}
              position={
                "Assistant Professor, Mohd. Hasan PG College, Jaunpur \n Author - Gandhari Pattiyan"
              }
              photo={anirudh}
            />
          </div>
        </div>
      </section>

      {/* Bottom Quote Section */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 py-10">
        <div className="max-w-3xl mx-auto px-4 text-center" data-aos="fade-up">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-slate-400/50 mx-auto mb-4"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-white font-Inter text-lg md:text-xl italic leading-relaxed mb-4">
            "The true meaning of life is to plant trees under whose shade you do not expect to sit."
          </p>
          <p className="text-slate-300 font-Poppins font-semibold text-sm">
            — Nelson Henderson
          </p>
        </div>
      </section>
    </div>
  );
};

export default Sponsors;
