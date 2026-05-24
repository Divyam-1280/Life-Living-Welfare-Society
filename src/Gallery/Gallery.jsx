import React, { useState } from 'react';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';

import education1 from './../assets/education.jpeg';
import education2 from './../assets/education2.jpeg';
import education3 from './../assets/education3.jpeg';
import education4 from './../assets/education4.jpeg';
import education5 from './../assets/education5.jpeg';
import education6 from './../assets/education6.jpeg';
import healthcare1 from './../assets/healthcare.jpeg';
import healthcare2 from './../assets/healthcare2.jpeg';
import healthcare3 from './../assets/healthcare3.jpeg';
import healthcare4 from './../assets/healthcare4.jpeg';
import healthcare5 from './../assets/healthcare5.jpeg';
import healthcare6 from './../assets/healthcare6.jpeg';
import environment1 from './../assets/environment1.jpeg';
import environment2 from './../assets/environment2.jpeg';
import environment3 from './../assets/environment3.jpeg';
import environment4 from './../assets/environment4.jpeg';
import environment5 from './../assets/environment5.jpeg';
import environment6 from './../assets/environment6.jpeg';
import welfare1 from './../assets/welfare1.jpeg';
import welfare2 from './../assets/welfare2.jpeg';
import welfare3 from './../assets/welfare3.jpeg';
import welfare4 from './../assets/welfare4.jpeg';
import welfare5 from './../assets/welfare5.jpeg';
import welfare6 from './../assets/welfare6.jpeg';

const photos = [
  { src: education1, category: 'Education', alt: 'Free tuition classes for underprivileged children' },
  { src: education2, category: 'Education', alt: 'School supply distribution drive' },
  { src: education3, category: 'Education', alt: 'Digital literacy workshop for rural students' },
  { src: education4, category: 'Education', alt: 'Community learning centre inauguration' },
  { src: education5, category: 'Education', alt: 'Scholarship award ceremony' },
  { src: education6, category: 'Education', alt: 'Career guidance seminar for youth' },
  { src: healthcare1, category: 'Healthcare', alt: 'Free health check-up camp in rural area' },
  { src: healthcare2, category: 'Healthcare', alt: 'Medicine distribution to the elderly' },
  { src: healthcare3, category: 'Healthcare', alt: 'Blood donation camp at community centre' },
  { src: healthcare4, category: 'Healthcare', alt: 'Eye screening camp for villagers' },
  { src: healthcare5, category: 'Healthcare', alt: 'Yoga and wellness awareness session' },
  { src: healthcare6, category: 'Healthcare', alt: 'Dental hygiene camp for school children' },
  { src: environment1, category: 'Environment', alt: 'Tree plantation drive along the riverbank' },
  { src: environment2, category: 'Environment', alt: 'Cleanliness campaign in Prayagraj' },
  { src: environment3, category: 'Environment', alt: 'Awareness rally on plastic-free environment' },
  { src: environment4, category: 'Environment', alt: 'Ganga river bank cleanup activity' },
  { src: environment5, category: 'Environment', alt: 'Eco-friendly Holi celebration event' },
  { src: environment6, category: 'Environment', alt: 'Solar energy awareness workshop' },
  { src: welfare1, category: 'Welfare', alt: 'Food distribution to daily wage workers' },
  { src: welfare2, category: 'Welfare', alt: 'Winter clothing donation drive' },
  { src: welfare3, category: 'Welfare', alt: 'Community kitchen during floods' },
  { src: welfare4, category: 'Welfare', alt: 'Women empowerment skill training' },
  { src: welfare5, category: 'Welfare', alt: 'Senior citizen support programme' },
  { src: welfare6, category: 'Welfare', alt: 'Disaster relief and rehabilitation work' },
  { src: '/Yoga day/yoga 1.jpg', category: 'Healthcare', alt: 'International Yoga Day awareness session' },
  { src: '/Yoga day/yoga 2.jpg', category: 'Healthcare', alt: 'Community yoga class for wellness' },
  { src: '/water conservation/water 1.jpg', category: 'Water Conservation', alt: 'Water conservation awareness rally' },
  { src: '/water conservation/water 2.jpg', category: 'Water Conservation', alt: 'Rainwater harvesting demonstration' },
  { src: '/water conservation/water 3.jpg', category: 'Water Conservation', alt: 'Community lake cleanup' },
  { src: '/water conservation/water 4.jpg', category: 'Water Conservation', alt: 'Water saving educational workshop' },
  { src: '/water conservation/water 5.jpg', category: 'Water Conservation', alt: 'Distribution of water saving devices' },
];

const categories = ['All', 'Education', 'Healthcare', 'Environment', 'Water Conservation', 'Welfare'];

const categoryColors = {
  Education: 'bg-blue-100 text-blue-700',
  Healthcare: 'bg-rose-100 text-rose-700',
  Environment: 'bg-green-100 text-green-700',
  'Water Conservation': 'bg-cyan-100 text-cyan-700',
  Welfare: 'bg-purple-100 text-purple-700',
};

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPhotos =
    activeCategory === 'All'
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 py-10 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-slate-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div data-aos="fade-down">
            <span className="inline-block px-4 py-1.5 bg-white/15 backdrop-blur-sm rounded-full text-slate-200 text-sm font-Inter mb-4 border border-white/20">
              📸 Capturing Moments of Impact
            </span>
          </div>
          <h1
            className="font-Poppins text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            data-aos="fade-up"
          >
            Our Gallery
          </h1>
          <p
            className="text-slate-200 font-Inter text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            A visual journey through our initiatives — every photograph tells a story of hope,
            transformation, and community-driven change across Prayagraj and beyond.
          </p>
          <div className="flex items-center justify-center gap-8 mt-6" data-aos="fade-up" data-aos-delay="200">
            <div className="text-center">
              <p className="text-3xl font-bold text-white font-Poppins">24+</p>
              <p className="text-slate-300 text-sm font-Inter">Photo Highlights</p>
            </div>
            <div className="w-px h-12 bg-slate-500/50"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white font-Poppins">4</p>
              <p className="text-slate-300 text-sm font-Inter">Focus Areas</p>
            </div>
            <div className="w-px h-12 bg-slate-500/50"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white font-Poppins">100+</p>
              <p className="text-slate-300 text-sm font-Inter">Events Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 -mt-7 relative z-10" data-aos="fade-up">
        <div className="bg-white rounded-2xl shadow-lg p-2 md:p-3 flex flex-wrap items-center justify-center gap-2 md:gap-3 border border-gray-100">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 md:px-7 py-2.5 rounded-xl font-Inter text-sm md:text-base font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200 scale-105'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 mt-8 mb-2">
        <p className="text-gray-500 font-Inter text-sm">
          Showing <span className="font-semibold text-emerald-700">{filteredPhotos.length}</span>{' '}
          {filteredPhotos.length === 1 ? 'photo' : 'photos'}
          {activeCategory !== 'All' && (
            <span>
              {' '}
              in <span className="font-semibold text-emerald-700">{activeCategory}</span>
            </span>
          )}
        </p>
      </div>

      {/* Photo Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-12 pt-4">
        <PhotoProvider
          maskOpacity={0.85}
          bannerVisible={true}
          speed={() => 300}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {filteredPhotos.map((photo, index) => (
              <div
                key={`${photo.category}-${index}`}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 bg-white"
                data-aos="fade-up"
                data-aos-delay={Math.min((index % 4) * 80, 320)}
              >
                <PhotoView src={photo.src}>
                  <div className="cursor-pointer aspect-[4/3] overflow-hidden relative">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <p className="text-white text-sm font-Inter leading-snug">{photo.alt}</p>
                      <span
                        className={`inline-block mt-2 px-2.5 py-1 rounded-full text-xs font-semibold w-fit ${categoryColors[photo.category]}`}
                      >
                        {photo.category}
                      </span>
                    </div>
                    {/* Zoom Icon */}
                    <div className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md group-hover:scale-100 scale-75">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-emerald-700"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                        />
                      </svg>
                    </div>
                  </div>
                </PhotoView>
              </div>
            ))}
          </div>
        </PhotoProvider>

        {/* Empty State */}
        {filteredPhotos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-6xl mb-4">📷</p>
            <p className="text-gray-500 font-Inter text-lg">
              No photos found in this category.
            </p>
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 py-10">
        <div className="max-w-4xl mx-auto px-4 text-center" data-aos="fade-up">
            <span className="bg-slate-500 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4 inline-block shadow-md">
              Our Gallery
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 font-Poppins drop-shadow-lg">
              Capturing Moments of Impact
            </h1>
            <p className="text-slate-200 font-Inter text-base md:text-lg mb-5 max-w-2xl mx-auto">
            Join Life Living Welfare Society as a volunteer and create moments that truly matter.
            Every hand raised in help becomes a chapter worth remembering.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-emerald-700 font-Poppins font-bold px-8 py-3.5 rounded-xl hover:bg-emerald-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Get Involved Today
          </a>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
