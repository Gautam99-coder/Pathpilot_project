import { Link } from "react-router-dom";
import BackButton from "../../components/common/back_button";

export default function GuestCourseDetails() {
  return (
    <>
<BackButton />
    <div className="bg-[#f8f9fc] min-h-screen">

      {/* HEADER */}

      <section className="max-w-5xl mx-auto px-6 pt-12 pb-8">

        <div className="flex items-start justify-between border-b pb-8">

          <div>

            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              🎓 Enrolled Course
            </span>

            <h1 className="text-4xl font-bold text-gray-900 mt-2">
              Frontend Developer Career Path
            </h1>

            <p className="text-gray-500 mt-2">
              Master modern web development from zero to job-ready professional.
            </p>

          </div>

          <Link
            to="/login"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition flex items-center gap-2"
          >
            🚀 Enroll Now
          </Link>

        </div>

      </section>


      {/* ROADMAP */}

      <section className="max-w-5xl mx-auto px-6 py-12 relative">

        {/* Timeline line */}

        <div className="hidden md:block absolute left-10 top-0 bottom-0 w-[2px] bg-gray-200"></div>


        <div className="space-y-12">

          {/* PHASE 1 */}

          <div className="relative md:pl-16 opacity-60">

            <div className="absolute left-6 top-0 hidden md:flex w-10 h-10 bg-gray-200 rounded-full items-center justify-center text-gray-400">
              🔒
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">

              <div className="flex justify-between items-start mb-4">

                <span className="text-xs font-bold text-gray-400 uppercase">
                  Phase 1 • Locked
                </span>

                <span className="text-xs text-gray-400 font-bold bg-gray-100 px-2 py-1 rounded">
                  4 Weeks
                </span>

              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Web Development Basics
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Foundational building blocks including HTML5, CSS3 and Git.
              </p>

            </div>

          </div>


          {/* PHASE 2 */}

          <div className="relative md:pl-16 opacity-60">

            <div className="absolute left-6 top-0 hidden md:flex w-10 h-10 bg-gray-200 rounded-full items-center justify-center text-gray-400">
              🔒
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">

              <div className="flex justify-between items-start mb-4">

                <span className="text-xs font-bold text-gray-400 uppercase">
                  Phase 2 • Locked
                </span>

                <span className="text-xs text-gray-400 font-bold bg-gray-100 px-2 py-1 rounded">
                  6 Weeks
                </span>

              </div>

              <h3 className="text-xl font-bold text-gray-900">
                JavaScript Mastery
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Deep dive into ES6+, async programming, and DOM manipulation.
              </p>

            </div>

          </div>


          {/* PHASE 3 */}

          <div className="relative md:pl-16 opacity-60">

            <div className="absolute left-6 top-0 hidden md:flex w-10 h-10 bg-gray-200 rounded-full items-center justify-center text-gray-400">
              🔒
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">

              <div className="flex justify-between items-start mb-4">

                <span className="text-xs font-bold text-gray-400 uppercase">
                  Phase 3 • Locked
                </span>

                <span className="text-xs text-gray-400 font-bold bg-gray-100 px-2 py-1 rounded">
                  8 Weeks
                </span>

              </div>

              <h3 className="text-xl font-bold text-gray-900">
                React Framework
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Build complex SPAs with components, hooks and state management.
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
    </>
  );
}