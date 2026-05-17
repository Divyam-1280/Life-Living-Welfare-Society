import React from "react";
import QR from "./../assets/Lifeliving_qr.jpeg";
import helping from "./../assets/helping.svg";

const Donate = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white pb-16">
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-br from-emerald-500 via-emerald-600 to-blue-600 py-16 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-black mb-6 drop-shadow-2xl">
            ❤️ Make a Difference Today
          </h1>
          <p className="text-xl md:text-2xl font-medium drop-shadow-lg leading-relaxed">
            Your generosity transforms lives and creates lasting change
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-8 -mt-12 relative z-20">
        {/* Message Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-12 border-2 border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-100/50 to-transparent rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <p className="text-base md:text-lg text-gray-700 leading-relaxed text-center font-Inter mb-8">
              Making a meaningful impact in people's lives is a challenging endeavor,
              especially for Non-Profit Organizations like ours that rely on the
              generosity of donors. <span className="font-bold text-emerald-600">Your support is the catalyst for change.</span> Through
              your donations, we can uplift and empower the underprivileged, providing
              them with the opportunities and resources they need for a better life.
              At Life Living Welfare Society, we act as the bridge, but it's <span className="font-bold text-orange-600">your
                kindness that truly transforms lives.</span>
            </p>

            <div className="flex justify-center">
              <img
                src={helping}
                alt="helping"
                className="w-32 h-32 md:w-40 md:h-40"
              />
            </div>
          </div>
        </div>

        {/* Donation Options */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* UPI Donation Card */}
          <div className="group bg-gradient-to-br from-red-50 via-white to-orange-50 rounded-3xl p-8 md:p-10 shadow-xl border-2 border-red-100 hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-200/30 rounded-full blur-2xl"></div>

            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl">📱</span>
                <h2 className="text-2xl md:text-3xl font-black text-red-600">
                  Donate via UPI
                </h2>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-lg border-2 border-red-100 group-hover:scale-105 transition-transform duration-500">
                <img
                  src={QR}
                  alt="QR code"
                  className="w-52 h-52 md:w-64 md:h-64 rounded-xl"
                />
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2 font-semibold">Scan QR or use VPA</p>
                <div className="bg-red-100 px-6 py-3 rounded-full">
                  <p className="font-bold text-red-700 text-sm md:text-base">
                    lifel91614344@barodampay
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-full font-bold hover:from-red-600 hover:to-red-700 transition-all cursor-pointer shadow-lg">
                Quick & Easy
              </div>
            </div>
          </div>

          {/* Bank Details Card */}
          <div className="group bg-gradient-to-br from-blue-50 via-white to-indigo-50 rounded-3xl p-8 md:p-10 shadow-xl border-2 border-blue-100 hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/30 rounded-full blur-2xl"></div>

            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl">🏦</span>
                <h2 className="text-2xl md:text-3xl font-black text-blue-700">
                  Bank Transfer
                </h2>
              </div>

              <div className="w-full space-y-4">
                <div className="bg-white rounded-xl p-5 shadow-md border border-blue-100">
                  <p className="text-xs text-gray-600 mb-1 font-semibold">Account Name</p>
                  <p className="font-bold text-gray-900 text-base md:text-lg">
                    Life Living Welfare Society
                  </p>
                </div>

                <div className="bg-white rounded-xl p-5 shadow-md border border-blue-100">
                  <p className="text-xs text-gray-600 mb-1 font-semibold">Account Number</p>
                  <p className="font-bold text-gray-900 text-base md:text-lg">
                    39970100011344
                  </p>
                </div>

                <div className="bg-white rounded-xl p-5 shadow-md border border-blue-100">
                  <p className="text-xs text-gray-600 mb-1 font-semibold">IFSC Code</p>
                  <p className="font-bold text-gray-900 text-base md:text-lg">
                    BARB0DBNYAY
                  </p>
                </div>

                <div className="bg-white rounded-xl p-5 shadow-md border border-blue-100">
                  <p className="text-xs text-gray-600 mb-1 font-semibold">Bank Details</p>
                  <p className="font-semibold text-gray-800 text-sm leading-relaxed">
                    Bank of Baroda<br />
                    Warsi Market G.T Road PO - Jhunsi<br />
                    Prayagraj - 211019
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-full font-bold hover:from-blue-600 hover:to-blue-700 transition-all cursor-pointer shadow-lg">
                Secure & Trusted
              </div>
            </div>
          </div>
        </div>

        {/* Impact Statement */}
        <div className="mt-12 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
          <h3 className="text-2xl md:text-3xl font-black mb-4">
            Every Contribution Matters
          </h3>
          <p className="text-lg md:text-xl font-medium leading-relaxed max-w-3xl mx-auto">
            Join us in making a difference. Your help will let us create a bigger impact and bring hope to thousands of lives.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Donate;
