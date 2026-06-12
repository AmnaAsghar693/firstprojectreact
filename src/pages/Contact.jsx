import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Contact <span className="text-violet-600">Me</span>
          </h1>

          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Have a project idea or want to work together? Feel free to 
            contact me anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="space-y-6">

            <div className="bg-white border border-gray-200 rounded-3xl p-8 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-violet-100 text-violet-600 p-4 rounded-2xl">
                <Mail size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Email</h3>
                <p className="text-gray-600 mt-1">amnarukhsar693@gmail.com</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-3xl p-8 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-violet-100 text-violet-600 p-4 rounded-2xl">
                <Phone size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Phone</h3>
                <p className="text-gray-600 mt-1">+92 3299104922</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-3xl p-8 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-violet-100 text-violet-600 p-4 rounded-2xl">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Location</h3>
                <p className="text-gray-600 mt-1">Punjab, Pakistan</p>
              </div>
            </div>

            {/* Extra Info Box */}
            <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 border border-violet-100 rounded-3xl p-8 mt-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Let's Build Something Amazing
              </h3>
              <p className="text-gray-600 leading-relaxed">
                I'm available for freelance projects, website development, 
                UI/UX design, and frontend development work.
              </p>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-white border border-gray-200 rounded-3xl p-10 shadow-sm">

            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Send a Message
            </h2>

            <form className="space-y-6">

              <div>
                <label className="block mb-2 text-gray-700 font-medium">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-gray-50 border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-700 font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-gray-50 border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-700 font-medium">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Project discussion"
                  className="w-full bg-gray-50 border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-700 font-medium">
                  Message
                </label>
                <textarea
                  rows="6"
                  placeholder="Write your message here..."
                  className="w-full bg-gray-50 border border-gray-300 rounded-3xl px-5 py-4 outline-none resize-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-violet-600 hover:bg-violet-700 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-violet-500/30 hover:shadow-xl"
              >
                <Send size={20} />
                Send Message
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}