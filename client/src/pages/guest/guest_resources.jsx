export default function GuestResources() {
  return (
    <div className="bg-gray-50">

      {/* HEADER */}

      <section className="max-w-7xl mx-auto px-6 py-16">

        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Learning Resources Hub
        </h1>

        <p className="text-gray-600 mb-8">
          Access expert-curated documentation, downloadable guides,
          and tutorials to accelerate your IT career.
        </p>

        {/* SEARCH */}

        <div className="flex flex-wrap gap-4 items-center mb-8">

          <input
            className="border rounded-lg px-4 py-2 w-64"
            placeholder="Search resources..."
          />

          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
            All Resources
          </button>

          <button className="border px-4 py-2 rounded-lg">
            Documentation
          </button>

          <button className="border px-4 py-2 rounded-lg">
            PDF Guides
          </button>

          <button className="border px-4 py-2 rounded-lg">
            Video Tutorials
          </button>

        </div>

        {/* RESOURCE GRID */}

        <div className="grid md:grid-cols-3 gap-8">

          {/* CARD 1 */}

          <div className="bg-white shadow rounded-xl overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
              className="h-40 w-full object-cover"
            />

            <div className="p-6">

              <h3 className="font-semibold text-lg mb-2">
                Modern React Architecture 2024
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                A comprehensive guide into scalable frontend structures
                using React and Next.js.
              </p>

              <div className="flex justify-between text-sm">

                <span className="text-gray-400">15 min read</span>

                <button className="text-indigo-600 font-semibold">
                  Quick View
                </button>

              </div>

            </div>

          </div>


          {/* CARD 2 */}

          <div className="bg-white shadow rounded-xl overflow-hidden relative">

            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475"
              className="h-40 w-full object-cover opacity-60"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center">

              <p className="bg-indigo-600 text-white px-3 py-1 rounded mb-3">
                Premium Resource
              </p>

              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
                Login to Unlock
              </button>

            </div>

          </div>


          {/* CARD 3 */}

          <div className="bg-white shadow rounded-xl overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1559028012-481c04fa702d"
              className="h-40 w-full object-cover"
            />

            <div className="p-6">

              <h3 className="font-semibold text-lg mb-2">
                UI Design Fundamentals in Figma
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Learn color theory, typography, and spacing to create
                professional layouts.
              </p>

              <div className="flex justify-between text-sm">

                <span className="text-gray-400">2.4k views</span>

                <button className="text-indigo-600 font-semibold">
                  Quick View
                </button>

              </div>

            </div>

          </div>


          {/* CARD 4 */}

          <div className="bg-white shadow rounded-xl overflow-hidden relative">

            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978"
              className="h-40 w-full object-cover opacity-60"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center">

              <p className="bg-purple-600 text-white px-3 py-1 rounded mb-3">
                Expert Content
              </p>

              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
                Sign Up Free
              </button>

            </div>

          </div>


          {/* CARD 5 */}

          <div className="bg-white shadow rounded-xl overflow-hidden">

            <div className="h-40 flex items-center justify-center bg-gray-100">
              📄
            </div>

            <div className="p-6">

              <h3 className="font-semibold text-lg mb-2">
                Technical Writing for Engineers
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                How to write clear documentation that your teammates
                will actually read.
              </p>

              <div className="flex justify-between text-sm">

                <span className="text-gray-400">8 min read</span>

                <button className="text-indigo-600 font-semibold">
                  Quick View
                </button>

              </div>

            </div>

          </div>


          {/* CARD 6 */}

          <div className="bg-white shadow rounded-xl overflow-hidden relative">

            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
              className="h-40 w-full object-cover opacity-60"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center">

              <p className="bg-indigo-600 text-white px-3 py-1 rounded mb-3">
                Career Guide
              </p>

              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
                Login
              </button>

            </div>

          </div>

        </div>


        {/* LOAD MORE */}

        <div className="text-center mt-12">

          <button className="border px-6 py-3 rounded-lg">
            Load More Resources
          </button>

        </div>

      </section>


      {/* NEWSLETTER */}

      <section className="bg-gray-100 py-16 text-center">

        <h2 className="text-3xl font-bold mb-4">
          Get resources in your inbox
        </h2>

        <p className="text-gray-600 mb-6">
          We send a weekly roundup of the best tutorials and guides.
        </p>

        <div className="flex justify-center gap-3">

          <input
            className="border rounded-lg px-4 py-2 w-64"
            placeholder="Enter your email address"
          />

          <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg">
            Subscribe
          </button>

        </div>

      </section>

    </div>
  );
}