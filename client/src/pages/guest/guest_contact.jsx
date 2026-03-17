import React, { useState } from "react";
import GuestNavbar from "../../components/guest/GuestNavbar";
import GuestFooter from "../../components/guest/GuestFooter";

const GuestContact = () => {

  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <>
      <GuestNavbar />

      <section className="bg-gray-50 min-h-screen py-16 px-6 md:px-16">

        {/* Heading */}
        <div className="max-w-6xl mx-auto mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Contact Support
          </h1>

          <p className="text-gray-500 max-w-xl">
            Have questions about a career path or need help with the platform?
            Our team is here to guide you.
          </p>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-sm border p-8">

            <h2 className="text-lg font-semibold text-gray-700 mb-6">
              Send us a message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="John Doe"
                  className="border rounded-lg p-3 w-full"
                />

                <input
                  type="email"
                  placeholder="john@example.com"
                  className="border rounded-lg p-3 w-full"
                />
              </div>

              <input
                type="text"
                placeholder="How can we help?"
                className="border rounded-lg p-3 w-full"
              />

              <textarea
                rows="4"
                placeholder="Tell us more about your inquiry..."
                className="border rounded-lg p-3 w-full"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
              >
                Send Message
              </button>

            </form>
          </div>

          {/* Right Side Info */}
          <div className="space-y-6">

            <div className="bg-white border rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-700">
                Email Support
              </h3>

              <p className="text-gray-500 text-sm">
                Response within 24 hours.
              </p>

              <p className="text-indigo-600 text-sm font-medium">
                support@pathpilot.io
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-700">
                Follow Us
              </h3>

              <p className="text-gray-500 text-sm mb-2">
                Join our community for daily tips.
              </p>

              <div className="flex gap-4 text-gray-500 text-lg">
                🐦 💻 🔗
              </div>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-700">
                Office Location
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                123 Innovation Way, Suite 500 <br />
                San Francisco, CA 94105 <br />
                United States
              </p>
            </div>

          </div>
        </div>

      </section>

      <GuestFooter />

      {/* Success Popup */}
      {showPopup && (
        <div className="fixed top-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          Message Sent Successfully ✅
        </div>
      )}

    </>
  );
};

export default GuestContact;