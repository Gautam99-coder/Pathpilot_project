import { useState } from "react";
import { Link } from "react-router-dom";
import BackButton from "../../components/common/back_button";

export default function GuestCareerPath() {

  const [search, setSearch] = useState("");

  const careers = [
    {
      title: "Frontend Developer",
      desc: "Master the art of building beautiful interactive UI with React and Tailwind.",
      tags: ["React", "Tailwind"],
      steps: "8 Steps • 3 Projects"
    },
    {
      title: "Backend Developer",
      desc: "Build robust server-side logic and scalable APIs using Java and SQL.",
      tags: ["Java", "SQL"],
      steps: "12 Steps • 4 Projects"
    },
    {
      title: "Full Stack Developer",
      desc: "Master both frontend and backend and deploy full applications.",
      tags: ["MERN", "AWS"],
      steps: "20 Steps • 6 Projects"
    }
  ];

  const filteredCareers = careers.filter(career =>
    career.title.toLowerCase().includes(search.toLowerCase()) ||
    career.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
<BackButton />
    <div className="bg-[#f8f9fc] min-h-screen">

      {/* HEADER */}

      <section className="bg-white border-b py-16">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-4xl font-bold mb-4">
            Choose Your Career Path
          </h1>

          <p className="text-gray-500 max-w-xl">
            Explore our expert curated roadmaps. Each path guides you from
            beginner to job-ready professional.
          </p>

        </div>

      </section>


      {/* SEARCH */}

      <div className="max-w-7xl mx-auto px-6 -mt-8">

        <div className="bg-white rounded-xl shadow p-4">

          <input
            type="text"
            placeholder="Search for a role (Frontend, DevOps...)"
            className="w-full px-4 py-3 bg-gray-50 rounded-lg outline-none"
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>


      {/* CAREER GRID */}

      <main className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredCareers.map((career, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl border shadow-sm p-8 flex flex-col hover:-translate-y-1 transition"
            >

              <h3 className="font-bold text-xl mb-2">
                {career.title}
              </h3>

              <p className="text-gray-500 text-sm mb-6">
                {career.desc}
              </p>

              {/* TAGS */}

              <div className="flex gap-2 mb-8">

                {career.tags.map((tag, i) => (

                  <span
                    key={i}
                    className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs rounded-full"
                  >
                    {tag}
                  </span>

                ))}

              </div>

              <div className="flex items-center justify-between border-t pt-4 mt-auto">

                <span className="text-xs text-gray-400">
                  {career.steps}
                </span>

                <Link
                  to="/course-details"
                  className="text-indigo-600 font-semibold text-sm hover:underline"
                >
                  Quick View
                </Link>

              </div>

            </div>

          ))}

        </div>


        {/* NO RESULTS */}

        {filteredCareers.length === 0 && (

          <div className="text-center py-20 text-gray-400">
            No career paths found.
          </div>

        )}

      </main>

    </div>
    </>
  );
}