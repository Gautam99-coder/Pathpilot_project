import { Link } from "react-router-dom";

export default function UserFooter() {

  return (
    <footer className="bg-gray-50 border-t mt-20">

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">

        {/* Logo */}

        <div>

          <h2 className="text-lg font-bold text-indigo-600 flex items-center gap-2">
            🚀 PathPilot
          </h2>

          <p className="text-gray-500 text-sm mt-3">
            Guiding the next generation of tech talent with clarity and purpose.
          </p>

        </div>


        {/* Platform */}

        <div>

          <h3 className="font-semibold mb-4">
            Platform
          </h3>

          <ul className="space-y-2 text-gray-500 text-sm">

            <li>
              <Link to="/user/career-path">Career Paths</Link>
            </li>

            <li>
              <Link to="/user/resources">Resources</Link>
            </li>

            <li>
              <Link to="/user/progress">Progress</Link>
            </li>

          </ul>

        </div>


        {/* Company */}

        <div>

          <h3 className="font-semibold mb-4">
            Company
          </h3>

          <ul className="space-y-2 text-gray-500 text-sm">

            <li>
              <Link to="/user/about">About</Link>
            </li>

            <li>
              <Link to="/user/contact">Contact</Link>
            </li>

          </ul>

        </div>


        {/* Support */}

        <div>

          <h3 className="font-semibold mb-4">
            Support
          </h3>

          <ul className="space-y-2 text-gray-500 text-sm">

            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>

          </ul>

        </div>

      </div>


      {/* Bottom */}

      <div className="text-center text-gray-400 text-sm pb-6">
        © 2026 PathPilot. All rights reserved.
      </div>

    </footer>
  );
}