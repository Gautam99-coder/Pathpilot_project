import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../components/common/back_button";

export default function AuthLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "gautam@gmail.com" && password === "123456") {
      navigate("/user/home");
    }

    else if (email === "ram@gmail.com" && password === "123456") {
      navigate("/admin/dashboard");
    }

    else {
      alert("Invalid credentials");
    }
  };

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


        {/* RIGHT SIDE LOGIN FORM */}

        <div className="flex items-center justify-center px-8 bg-gray-50">

          <form
            onSubmit={handleLogin}
            className="w-full max-w-md bg-white p-10 rounded-xl shadow"
          >

            <h2 className="text-2xl font-bold mb-2">
              Welcome Back
            </h2>

            <p className="text-gray-500 mb-6 text-sm">
              Enter your credentials to access your account
            </p>


            {/* EMAIL */}

            <div className="mb-4">
              <label className="text-sm text-gray-600">
                Email Address
              </label>

              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />
            </div>


            {/* PASSWORD */}

            <div className="mb-4">

              <div className="flex justify-between text-sm">

                <label className="text-gray-600">
                  Password
                </label>

                <a href="#" className="text-indigo-600">
                  Forgot Password?
                </a>

              </div>

              <input
                type="password"
                placeholder="******"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />

            </div>


            {/* REMEMBER */}

            <div className="flex items-center gap-2 mb-6 text-sm">

              <input type="checkbox" />

              <span className="text-gray-600">
                Remember me for 30 days
              </span>

            </div>


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700"
            >
              Login
            </button>


            {/* DIVIDER */}

            <div className="text-center text-gray-400 text-sm my-6">
              Or continue with
            </div>


            {/* GOOGLE LOGIN */}

            <button
              type="button"
              className="w-full border py-3 rounded-lg flex items-center justify-center gap-3"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                className="w-5"
              />
              Continue with Google
            </button>


            {/* SIGNUP */}

            <p className="text-center text-sm text-gray-500 mt-6">
              Don't have an account?
              <a href="/register" className="text-indigo-600 ml-1">
                Sign Up
              </a>
            </p>

          </form>

        </div>

      </div>
    </>
  );
}