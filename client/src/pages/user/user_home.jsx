import { Link } from "react-router-dom";

export default function UserHome() {

  return (
    <div className="bg-[#f8f9fc] min-h-screen">

      {/* HERO */}

      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-24">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <span className="bg-white/20 px-4 py-1 rounded-full text-sm">
            BETA ACCESS OPEN
          </span>

          <h1 className="text-5xl font-bold mt-6 mb-4">
            Start Your IT Career
            <br />
            Journey with Guidance
          </h1>

          <p className="opacity-90 max-w-xl mx-auto mb-8">
            Discover personalized roadmaps, identify skill gaps,
            and explore project ideas to land your dream job in tech.
          </p>

          {/* Search */}

          <div className="flex justify-center">

            <input
              placeholder="Search for a role (Frontend, DevOps...)"
              className="px-5 py-3 w-96 rounded-l-lg text-black"
            />

            <button className="bg-indigo-900 px-6 py-3 rounded-r-lg">
              Explore
            </button>

          </div>

          {/* Stats */}

          <div className="flex justify-center gap-12 mt-10 text-sm">

            <div>
              <h3 className="text-xl font-bold">500+</h3>
              Career Paths
            </div>

            <div>
              <h3 className="text-xl font-bold">10k+</h3>
              Success Stories
            </div>

            <div>
              <h3 className="text-xl font-bold">100%</h3>
              Free for Guests
            </div>

          </div>

        </div>

      </section>


      {/* POPULAR CAREER PATHS */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex justify-between mb-8">

          <div>

            <h2 className="text-2xl font-bold">
              Popular Career Paths
            </h2>

            <p className="text-gray-500 text-sm">
              Explore the most in-demand roles in the industry right now.
            </p>

          </div>

          <Link
            to="/user/career-path"
            className="text-indigo-600 font-medium"
          >
            View all paths →
          </Link>

        </div>


        <div className="grid md:grid-cols-3 gap-8">


          {/* CARD */}

          <div className="bg-white rounded-xl shadow border overflow-hidden">

            <img
              src="https://media.geeksforgeeks.org/wp-content/uploads/20240703165023/Frontend-Development-(1).webp"
              alt="Frontend"
              className="h-40 w-full object-cover"
            />

            <div className="p-6">

              <h3 className="font-bold text-lg mb-2">
                Frontend Developer
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                Build modern user interfaces using React and Tailwind.
              </p>

              <div className="flex gap-2 mb-4">

                <span className="bg-blue-100 text-blue-600 px-2 py-1 text-xs rounded">
                  React
                </span>

                <span className="bg-yellow-100 text-yellow-600 px-2 py-1 text-xs rounded">
                  JavaScript
                </span>

              </div>

            <Link
  to="/user/enroll"
  state={{ title: "Frontend Developer" }}
>
  Enroll
</Link>
            </div>

          </div>


          {/* CARD */}

          <div className="bg-white rounded-xl shadow border overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1559028012-481c04fa702d"
              alt="UI UX"
              className="h-40 w-full object-cover"
            />

            <div className="p-6">

              <h3 className="font-bold text-lg mb-2">
                UI / UX Designer
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                Learn design thinking and modern UI tools.
              </p>

              <div className="flex gap-2 mb-4">

                <span className="bg-purple-100 text-purple-600 px-2 py-1 text-xs rounded">
                  Figma
                </span>

                <span className="bg-green-100 text-green-600 px-2 py-1 text-xs rounded">
                  Prototyping
                </span>

              </div>

              <Link
                to="/user/course-details"
                className="text-indigo-600 text-sm font-semibold"
              >
                Enroll
              </Link>

            </div>

          </div>


          {/* CARD */}

          <div className="bg-white rounded-xl shadow border overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31"
              alt="DevOps"
              className="h-40 w-full object-cover"
            />

            <div className="p-6">

              <h3 className="font-bold text-lg mb-2">
                DevOps Engineer
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                Master Docker, CI/CD and cloud infrastructure.
              </p>

              <div className="flex gap-2 mb-4">

                <span className="bg-orange-100 text-orange-600 px-2 py-1 text-xs rounded">
                  AWS
                </span>

                <span className="bg-blue-100 text-blue-600 px-2 py-1 text-xs rounded">
                  Docker
                </span>

              </div>

              <Link
                to="/user/course-details"
                className="text-indigo-600 text-sm font-semibold"
              >
                Enroll
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* WHY PATHPILOT */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          <img
            src="https://illustrations.popsy.co/gray/team-work.svg"
            alt="team"
            className="w-full"
          />

          <div>

            <h4 className="text-indigo-600 font-semibold mb-2">
              WHY PATHPILOT?
            </h4>

            <h2 className="text-3xl font-bold mb-4">
              We turn confusion into a clear
              step-by-step plan.
            </h2>

            <p className="text-gray-500 mb-6">
              Navigating the IT landscape can be overwhelming.
              PathPilot simplifies the process by creating
              industry-standard roadmaps and project learning.
            </p>

            <ul className="space-y-3 text-gray-600">

              <li>✔ Structured Roadmaps</li>
              <li>✔ Project-Based Learning</li>
              <li>✔ Career-Focused Guidance</li>

            </ul>

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="bg-black text-white py-20 text-center">

        <h2 className="text-3xl font-bold mb-4">
          Ready to map your future?
        </h2>

        <p className="opacity-80 mb-8">
          Join thousands of aspiring developers finding their path.
        </p>

        <button className="bg-indigo-600 px-8 py-3 rounded-lg">
          Explore Paths
        </button>

      </section>

    </div>
  );
}