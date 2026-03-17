export default function GuestAbout() {
  return (
    <div className="bg-gray-50">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">

        <p className="text-indigo-600 font-semibold mb-3">
          INSIDE PATHPILOT
        </p>

        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Bridging the gap between
          <span className="text-indigo-600"> Potential and Professionalism</span>
        </h1>

        <p className="text-gray-600 max-w-3xl mx-auto">
          We are dedicated to empowering BTech and BCA students with the
          structured guidance needed to navigate the ever-evolving IT landscape.
        </p>

        {/* STATS */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 bg-white shadow rounded-xl p-8">

          <div>
            <h2 className="text-3xl font-bold text-indigo-600">500+</h2>
            <p className="text-gray-500 text-sm">Career Paths</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-indigo-600">10k+</h2>
            <p className="text-gray-500 text-sm">Success Stories</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-indigo-600">50+</h2>
            <p className="text-gray-500 text-sm">Industry Experts</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-indigo-600">100%</h2>
            <p className="text-gray-500 text-sm">Student Focused</p>
          </div>

        </div>

      </section>


      {/* MISSION SECTION */}

      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978"
          className="rounded-xl shadow-lg"
        />

        <div>

          <p className="text-indigo-600 font-semibold mb-2">
            OUR MISSION
          </p>

          <h2 className="text-3xl font-bold mb-6">
            Democratizing Career Success for Every Tech Student
          </h2>

          <p className="text-gray-600 mb-6">
            At PathPilot, we believe that your degree shouldn't just be a piece
            of paper. For millions of students, the leap from classroom theory
            to industry reality is a daunting challenge.
          </p>

          <ul className="space-y-3 text-gray-700">

            <li>✔ Eliminate Confusion: Clear learning paths</li>

            <li>✔ Empower Action: Focus on building real projects</li>

            <li>✔ Inclusive Growth: Accessible resources for all students</li>

          </ul>

        </div>

      </section>


      {/* WHY PATHPILOT */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Why PathPilot?
        </h2>

        <p className="text-gray-600 max-w-3xl mb-12">
          Standard education often focuses on legacy systems and generic theory.
          We address the specific gap that BTech and BCA students face when
          targeting roles at top-tier tech companies.
        </p>


        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white shadow rounded-xl p-6">

            <h3 className="font-semibold text-lg mb-2">
              The Curriculum Gap
            </h3>

            <p className="text-gray-600 text-sm">
              Many college syllabuses are outdated. We provide real-time
              industry aligned learning paths.
            </p>

          </div>

          <div className="bg-white shadow rounded-xl p-6">

            <h3 className="font-semibold text-lg mb-2">
              Project Paralysis
            </h3>

            <p className="text-gray-600 text-sm">
              Students often don't know what to build. We suggest relevant
              industry-ready projects.
            </p>

          </div>

          <div className="bg-white shadow rounded-xl p-6">

            <h3 className="font-semibold text-lg mb-2">
              Mentorship Deficit
            </h3>

            <p className="text-gray-600 text-sm">
              Personalized mentorship is expensive. PathPilot helps bridge
              that gap with curated guidance.
            </p>

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-20 text-center">

        <h2 className="text-4xl font-bold mb-4">
          Ready to start your story?
        </h2>

        <p className="text-gray-300 mb-8">
          Don't let uncertainty hold you back. Join the community and
          build the career you've always dreamed of.
        </p>

        <div className="flex justify-center gap-4">

          <button className="bg-indigo-600 px-6 py-3 rounded-lg">
            Explore Paths Now
          </button>

          <button className="border border-gray-400 px-6 py-3 rounded-lg">
            Contact Our Team
          </button>

        </div>

      </section>

    </div>
  );
}