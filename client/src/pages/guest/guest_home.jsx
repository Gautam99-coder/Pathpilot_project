import { Link } from "react-router-dom";
export default function GuestHome() {
  return (
    <div>

      {/* HERO */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 text-white py-32 text-center">

        <p className="bg-white/20 inline-block px-4 py-1 rounded-full text-sm mb-6">
          BETA ACCESS OPEN
        </p>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Start Your IT Career <br />
          Journey with Guidance
        </h1>

        <p className="mt-6 text-lg opacity-90">
          Discover personalized roadmaps, identify skill gaps, and explore
          project ideas to land your dream job in tech.
        </p>

        {/* Search */}
        <div className="flex justify-center mt-10">
          <input
            className="px-6 py-4 w-80 md:w-96 rounded-l-xl text-black outline-none"
            placeholder="Search for a role (Frontend, DevOps...)"
          />
          <button className="bg-indigo-900 px-8 py-4 rounded-r-xl font-semibold">
            Explore
          </button>
        </div>

      </section>

      {/* CAREER PATHS */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Popular Career Paths
            </h2>
            <p className="text-gray-500">
              Explore the most in-demand roles in the industry right now.
            </p>
          </div>

         <Link
  to="/career-paths"
  className="text-indigo-600 font-semibold"
>
  View all paths →
</Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">

            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
              className="h-40 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-bold">Frontend Developer</h3>

              <p className="text-gray-600 text-sm mt-2">
                Build interactive user interfaces using modern web technologies.
              </p>

              <div className="flex gap-2 mt-4 text-xs">
                <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">
                  React
                </span>
                <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                  JavaScript
                </span>
                <span className="bg-pink-100 text-pink-600 px-2 py-1 rounded">
                  Tailwind
                </span>
              </div>

              <div className="flex justify-between mt-6 text-sm">
                <span className="text-gray-400">8 Steps • 3 Projects</span>
                <Link to="/course-details" className="text-indigo-600 font-semibold">
                  View Demo
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">

            <img
              src="https://images.unsplash.com/photo-1559028012-481c04fa702d"
              className="h-40 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-bold">UI/UX Designer</h3>

              <p className="text-gray-600 text-sm mt-2">
                Design intuitive and beautiful digital experiences for users.
              </p>

              <div className="flex gap-2 mt-4 text-xs">
                <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded">
                  Figma
                </span>
                <span className="bg-green-100 text-green-600 px-2 py-1 rounded">
                  Prototyping
                </span>
                <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded">
                  Research
                </span>
              </div>

              <div className="flex justify-between mt-6 text-sm">
                <span className="text-gray-400">6 Steps • Portfolio</span>
                  <Link to="/course-details" className="text-indigo-600 font-semibold">
                  View Demo
                </Link>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">

            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475"
              className="h-40 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-bold">DevOps Engineer</h3>

              <p className="text-gray-600 text-sm mt-2">
                Bridge development and operations with automation tools.
              </p>

              <div className="flex gap-2 mt-4 text-xs">
                <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded">
                  AWS
                </span>
                <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">
                  Docker
                </span>
                <span className="bg-red-100 text-red-600 px-2 py-1 rounded">
                  CI/CD
                </span>
              </div>

              <div className="flex justify-between mt-6 text-sm">
                <span className="text-gray-400">10 Steps • Certification</span>
                  <Link to="/course-details" className="text-indigo-600 font-semibold">
                  View Demo
                </Link>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* WHY PATHPILOT */}
      <section className="bg-gray-50 py-20">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978"
            className="rounded-xl shadow"
          />

          <div>
            <p className="text-indigo-600 font-semibold mb-3">
              WHY PATHPILOT?
            </p>

            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              We turn confusion into a clear step-by-step plan.
            </h2>

            <p className="text-gray-600 mb-6">
              Navigating the IT landscape can be overwhelming. PathPilot
              simplifies the process by curating industry-standard roadmaps
              and realistic project goals.
            </p>

            <ul className="space-y-4">
              <li className="flex gap-3">
                <span>📘</span>
                <div>
                  <b>Structured Roadmaps</b>
                  <p className="text-gray-600 text-sm">
                    Follow a logical progression designed by experts.
                  </p>
                </div>
              </li>

              <li className="flex gap-3">
                <span>⭐</span>
                <div>
                  <b>Project-Based Learning</b>
                  <p className="text-gray-600 text-sm">
                    Build real-world projects to master your skills.
                  </p>
                </div>
              </li>
            </ul>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-24 text-center">

        <h2 className="text-4xl font-bold mb-4">
          Ready to map your future?
        </h2>

        <p className="text-gray-300 mb-8">
          Join thousands of aspiring developers who found their path.
        </p>

        <div className="flex justify-center gap-4">
          <button className="bg-indigo-600 px-6 py-3 rounded-lg font-semibold">
            Explore Paths
          </button>

          <button className="border border-gray-500 px-6 py-3 rounded-lg">
            View Success Stories
          </button>
        </div>

      </section>

    </div>
  );
}