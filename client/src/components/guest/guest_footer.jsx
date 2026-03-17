export default function GuestFooter() {
  return (
    <footer className="bg-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-lg font-bold text-indigo-600">🚀 PathPilot</h2>
          <p className="text-sm mt-2">
            Guiding the next generation of tech talent with clarity and structure.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Platform</h3>
          <ul className="space-y-2 text-sm mt-2">
            <li>Career Paths</li>
            <li>Assessments</li>
            <li>Project Ideas</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Company</h3>
          <ul className="space-y-2 text-sm mt-2">
            <li>About</li>
            <li>Blog</li>
            <li>Careers</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Support</h3>
          <ul className="space-y-2 text-sm mt-2">
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms</li>
          </ul>
        </div>

      </div>
    </footer>
  );
}