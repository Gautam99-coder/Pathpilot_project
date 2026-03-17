export default function GuestFeatures() {
  return (
    <div className="bg-gray-50">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <p className="text-indigo-600 font-semibold mb-3">
          PLATFORM FEATURES
        </p>

        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Why PathPilot?
        </h1>

        <p className="text-gray-600 max-w-xl mb-8">
          We've built a comprehensive ecosystem designed to take you from a
          curious beginner to a job-ready professional with structured
          guidance and industry-backed resources.
        </p>

        <div className="flex gap-4">
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg">
            Start Exploring
          </button>

          <button className="border border-gray-400 px-6 py-3 rounded-lg">
            Watch Demo
          </button>
        </div>

      </section>

      {/* ROADMAP SECTION */}

      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

        <img
          src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
          className="rounded-xl shadow-lg"
        />

        <div>

          <p className="text-indigo-600 font-semibold mb-2">
            PATHFINDING
          </p>

          <h2 className="text-3xl font-bold mb-4">
            Expert-Curated Roadmaps
          </h2>

          <p className="text-gray-600 mb-6">
            Stop wasting time on scattered tutorials. Our roadmaps are
            designed by industry veterans to ensure you're learning the
            right skills in the most efficient order.
          </p>

          <ul className="space-y-3 text-gray-700">

            <li>✔ Phase-by-phase skill progression</li>
            <li>✔ Alternative paths for specialization</li>
            <li>✔ Updated monthly for tech relevance</li>

          </ul>

        </div>

      </section>

      {/* SKILL TRACKING */}

      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        <div>

          <p className="text-indigo-600 font-semibold mb-2">
            ANALYTICS
          </p>

          <h2 className="text-3xl font-bold mb-4">
            Interactive Skill Tracking
          </h2>

          <p className="text-gray-600 mb-6">
            Visualize your progress with our dynamic skill dashboard.
            Identify knowledge gaps and grow in real-time.
          </p>

          <div className="flex gap-6">

            <div className="bg-white shadow p-4 rounded-lg">
              <h3 className="text-xl font-bold text-indigo-600">94%</h3>
              <p className="text-sm text-gray-500">
                Average Completion Rate
              </p>
            </div>

            <div className="bg-white shadow p-4 rounded-lg">
              <h3 className="text-xl font-bold text-indigo-600">
                Real-time
              </h3>
              <p className="text-sm text-gray-500">
                Progress Visualization
              </p>
            </div>

          </div>

        </div>

        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978"
          className="rounded-xl shadow-lg"
        />

      </section>

      {/* RESOURCE HUB */}

      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475"
          className="rounded-xl shadow-lg"
        />

        <div>

          <p className="text-indigo-600 font-semibold mb-2">
            LIBRARY
          </p>

          <h2 className="text-3xl font-bold mb-4">
            Curated Resource Hub
          </h2>

          <p className="text-gray-600 mb-6">
            Don't get lost in the infinite sea of content. We've vetted
            thousands of courses and documentation to give you only the
            highest quality materials.
          </p>

          <ul className="space-y-3 text-gray-700">

            <li>✔ Expert Vetted Resources</li>
            <li>✔ Zero-Cost Focus</li>

          </ul>

        </div>

      </section>

      {/* PROJECT LEARNING */}

      <section className="bg-gray-900 text-white py-20">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div>

            <h2 className="text-4xl font-bold mb-6">
              Project-Based Learning
            </h2>

            <p className="text-gray-400 mb-6">
              Knowledge is useless without application. Build real-world
              projects while mastering technical concepts.
            </p>

            <ul className="space-y-3">

              <li>✔ Tiered Challenges</li>
              <li>✔ Code Review Checklist</li>

            </ul>

          </div>

          <img
            src="https://images.unsplash.com/photo-1593642532973-d31b6557fa68"
            className="rounded-xl"
          />

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="py-20 text-center bg-gray-100">

        <h2 className="text-3xl font-bold mb-4">
          How It Works
        </h2>

        <p className="text-gray-600 mb-12">
          Three simple steps to transition into your tech career.
        </p>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">

          <div>
            <div className="bg-indigo-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              1
            </div>
            <h3 className="font-semibold">Choose Your Path</h3>
            <p className="text-sm text-gray-500">
              Pick the role that matches your passion.
            </p>
          </div>

          <div>
            <div className="bg-indigo-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              2
            </div>
            <h3 className="font-semibold">Master the Roadmap</h3>
            <p className="text-sm text-gray-500">
              Follow curated resources and projects.
            </p>
          </div>

          <div>
            <div className="bg-indigo-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              3
            </div>
            <h3 className="font-semibold">Launch Your Career</h3>
            <p className="text-sm text-gray-500">
              Build your portfolio and land your first job.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}