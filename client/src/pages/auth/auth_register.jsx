import BackButton from "../../components/common/back_button";

export default function AuthRegister() {
  return (
    <>
<BackButton />
    <div className="min-h-screen grid md:grid-cols-2">

      {/* LEFT SIDE */}

      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex flex-col justify-center px-16">

        <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
          🚀 PathPilot
        </h1>

        <h2 className="text-4xl font-bold mb-6">
          Your journey to a tech career starts here.
        </h2>

        <p className="text-white/80 mb-8">
          Join our community of aspiring professionals and get access to
          personalized roadmaps and expert guidance.
        </p>

        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978"
          className="rounded-xl shadow-lg mb-8"
        />

        <div className="flex gap-10 text-sm">

          <div>
            <h3 className="text-xl font-bold">500+</h3>
            <p className="text-white/80">Career Paths</p>
          </div>

          <div>
            <h3 className="text-xl font-bold">10k+</h3>
            <p className="text-white/80">Students</p>
          </div>

        </div>

      </div>


      {/* RIGHT SIDE FORM */}

      <div className="flex items-center justify-center px-8 bg-gray-50">

        <div className="w-full max-w-md bg-white p-10 rounded-xl shadow">

          <h2 className="text-2xl font-bold mb-2">
            Create Your Account
          </h2>

          <p className="text-gray-500 mb-6 text-sm">
            Join our community of aspiring professionals
          </p>


          {/* FULL NAME */}

          <div className="mb-4">
            <label className="text-sm text-gray-600">
              Full Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              className="w-full border rounded-lg px-4 py-2 mt-1"
            />
          </div>


          {/* EMAIL */}

          <div className="mb-4">
            <label className="text-sm text-gray-600">
              Email Address
            </label>

            <input
              type="email"
              placeholder="name@company.com"
              className="w-full border rounded-lg px-4 py-2 mt-1"
            />
          </div>


          {/* PASSWORD */}

          <div className="mb-6">
            <label className="text-sm text-gray-600">
              Password
            </label>

            <input
              type="password"
              placeholder="********"
              className="w-full border rounded-lg px-4 py-2 mt-1"
            />

            <p className="text-xs text-gray-400 mt-1">
              Must be at least 8 characters long
            </p>
          </div>


          {/* SIGNUP BUTTON */}

          <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700">
            Sign Up
          </button>


          {/* DIVIDER */}

          <div className="text-center text-gray-400 text-sm my-6">
            Or register with
          </div>


          {/* GOOGLE */}

          <button className="w-full border py-3 rounded-lg flex items-center justify-center gap-3">

            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5"
            />

            Continue with Google

          </button>


          {/* LOGIN LINK */}

          <p className="text-center text-sm text-gray-500 mt-6">

            Already have an account?

            <a href="/login" className="text-indigo-600 ml-1">
              Login
            </a>

          </p>

        </div>

      </div>

    </div>
    </>
  );
}