import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function UserEnroll() {

  const navigate = useNavigate();
  const location = useLocation();

  const courseTitle = location.state?.title || "New Career Path";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});



  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };


  const validateForm = () => {

    let newErrors = {};

    if (form.name.trim() === "") {
      newErrors.name = "Full name is required";
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (form.email.trim() === "") {
      newErrors.email = "Email is required";
    } 
    else if (!emailPattern.test(form.email)) {
      newErrors.email = "Enter valid email address";
    }

    const phonePattern = /^[0-9]{10}$/;

    if (form.phone !== "" && !phonePattern.test(form.phone)) {
      newErrors.phone = "Enter valid 10 digit phone number";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };


  const handleSubmit = (e) => {

    e.preventDefault();

    if (validateForm()) {

      alert("Enrollment Successful!");

      navigate("/user/progress");

    }

  };



  return (

    <div className="bg-[#f8f9fc] min-h-screen py-20 px-6">

      <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-12">


        {/* TITLE */}

        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Enroll in Course
        </h1>

        <p className="text-gray-500 mb-10">
          Complete your enrollment to start your professional learning journey.
        </p>



        {/* SELECTED PATH */}

        <div className="bg-indigo-50 border border-indigo-100 rounded-3xl p-8 mb-10 text-center">

          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
            Selected Career Path
          </span>

          <h2 className="text-2xl font-bold text-indigo-600 mt-2">
            {courseTitle}
          </h2>

        </div>



        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >


          <div className="grid md:grid-cols-2 gap-8">


            {/* NAME */}

            <div>

              <label className="text-xs font-bold text-gray-400 uppercase block mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Ram Kurmi"
                value={form.name}
                onChange={handleChange}
                className="w-full bg-gray-50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-200"
              />

              <p className="text-red-500 text-xs mt-1">
                {errors.name}
              </p>

            </div>



            {/* PHONE */}

            <div>

              <label className="text-xs font-bold text-gray-400 uppercase block mb-2">
                Phone Number
              </label>

              <input
                type="text"
                name="phone"
                placeholder="9876543210"
                value={form.phone}
                onChange={handleChange}
                className="w-full bg-gray-50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-200"
              />

              <p className="text-red-500 text-xs mt-1">
                {errors.phone}
              </p>

            </div>

          </div>



          {/* EMAIL */}

          <div>

            <label className="text-xs font-bold text-gray-400 uppercase block mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="ram@example.com"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-gray-50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-200"
            />

            <p className="text-red-500 text-xs mt-1">
              {errors.email}
            </p>

          </div>



          {/* BUTTONS */}

          <div className="flex flex-col md:flex-row gap-4 pt-6">

            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 rounded-2xl shadow-lg transition"
            >
              Confirm Enrollment
            </button>


            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-10 py-5 rounded-2xl border border-gray-200 font-bold text-gray-400 hover:bg-gray-50"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}