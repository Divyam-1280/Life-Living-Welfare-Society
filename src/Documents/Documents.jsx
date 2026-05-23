import React from 'react';
import DocumentCard from '../components/DocumentCard';

const documents = [
  {
    name: "NGO Profile",
    link: "https://drive.google.com/file/d/1OPAws-HLyJCgM7Y4azRq4Oc_GqpHQIRz/view?usp=drive_link",
  },
  {
    name: "CSR Letter",
    link: "https://drive.google.com/file/d/1x-oohjHDrB9bI6cqbuk5yOa9FjB4uDuv/view?usp=sharing",
  },
  {
    name: "80G",
    link: "https://drive.google.com/file/d/1pDfpqSP0YTSIVZYg_FoUUb96hmDq2Vj2/view?usp=drive_link",
  },
  {
    name: "12A",
    link: "https://drive.google.com/file/d/1PWBB2fiOLVKA8ebCv-4MPboHJy-1LHd1/view?usp=sharing",
  },
  {
    name: "PAN Card",
    link: "https://drive.google.com/file/d/19QzWjag66uG4QY_rSzA0dNi_Xtrk3wjA/view?usp=sharing",
  },
];

const Documents = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 py-10 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-5 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-slate-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div data-aos="fade-down">
            <span className="inline-block px-4 py-1.5 bg-white/15 backdrop-blur-sm rounded-full text-slate-200 text-sm font-Inter mb-4 border border-white/20">
              📄 Transparency & Compliance
            </span>
          </div>
          <h1
            className="font-Poppins text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            data-aos="fade-up"
          >
            Official Documents & Certifications
          </h1>
          <p
            className="text-slate-200 font-Inter text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            We believe in complete transparency. Access our official registrations, tax exemption
            certificates, and organisational documents — all publicly available for your trust and confidence.
          </p>
        </div>
      </section>

      {/* Info Section */}
      <section className="max-w-5xl mx-auto px-4 py-8" data-aos="fade-up">
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="flex-shrink-0 w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center">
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
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div>
              <h2 className="font-Poppins text-xl md:text-2xl font-bold text-gray-800 mb-3">
                What Are These Documents?
              </h2>
              <p className="font-Inter text-gray-600 text-base leading-relaxed mb-4">
                As a registered non-governmental organisation, Life Living Welfare Society maintains
                all mandatory legal and financial documents as required by Indian law. These include:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="font-Inter text-gray-600 text-sm">
                    <span className="font-semibold text-gray-700">80G Certificate</span> — Enables
                    donors to claim tax deductions on contributions
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="font-Inter text-gray-600 text-sm">
                    <span className="font-semibold text-gray-700">12A Registration</span> — Grants
                    income tax exemption to the organisation
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="font-Inter text-gray-600 text-sm">
                    <span className="font-semibold text-gray-700">CSR Letter</span> — Corporate
                    Social Responsibility compliance documentation
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="font-Inter text-gray-600 text-sm">
                    <span className="font-semibold text-gray-700">PAN Card & Profile</span> —
                    Official identity and organisational overview
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents Grid */}
      <section className="max-w-5xl mx-auto px-4 pb-8">
        <h2
          className="font-Poppins text-2xl md:text-3xl font-bold text-gray-800 text-center mb-6"
          data-aos="fade-up"
        >
          View & Download Documents
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-5 md:gap-6">
          {documents.map((document, index) => (
            <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
              <DocumentCard name={document.name} link={document.link} />
            </div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 py-10 mt-4">
        <div className="max-w-5xl mx-auto px-4">
          <h3
            className="font-Poppins text-2xl md:text-3xl font-bold text-white text-center mb-6"
            data-aos="fade-up"
          >
            Why You Can Trust Us
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
            {/* Registered NGO */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/15 hover:bg-white/15 transition-all duration-300">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h4 className="font-Poppins text-white font-bold text-lg mb-2">Registered NGO</h4>
              <p className="font-Inter text-slate-200 text-sm leading-relaxed">
                Officially registered under the Societies Registration Act with full legal compliance
                and government recognition.
              </p>
            </div>

            {/* Tax Exempt */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/15 hover:bg-white/15 transition-all duration-300">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"
                  />
                </svg>
              </div>
              <h4 className="font-Poppins text-white font-bold text-lg mb-2">Tax Exempt</h4>
              <p className="font-Inter text-slate-200 text-sm leading-relaxed">
                80G and 12A certified — your donations are eligible for tax deductions under the
                Income Tax Act of India.
              </p>
            </div>

            {/* Govt. Recognized */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/15 hover:bg-white/15 transition-all duration-300">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h4 className="font-Poppins text-white font-bold text-lg mb-2">Govt. Recognised</h4>
              <p className="font-Inter text-slate-200 text-sm leading-relaxed">
                Recognised by the Government of India with valid CSR compliance, PAN, and all
                required organisational credentials.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Documents;
