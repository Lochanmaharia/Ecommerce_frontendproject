import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">

      {/* 🔥 TITLE */}
      <div className="text-center mb-14">
        <h1 className="text-3xl md:text-5xl font-bold">
          Contact{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Us
          </span>
        </h1>

        <p className="text-gray-600 mt-4 max-w-xl mx-auto leading-relaxed">
          Have questions or need help? Our team is here to assist you.
          Send us a message and we’ll respond quickly.
        </p>
      </div>

      {/* 🔥 MAIN GRID */}
      <div className="grid md:grid-cols-2 gap-12 items-start">

        {/* 🧾 FORM */}
        <form className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-6">

          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            ></textarea>
          </div>

          <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:opacity-90 transition shadow-md hover:shadow-lg">
            Send Message 🚀
          </button>

        </form>

        {/* 📍 CONTACT INFO */}
        <div className="space-y-6">

          <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition">
            <MapPin className="text-blue-600 mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Address</h3>
              <p className="text-gray-600 text-sm">
                123 Main Street, New York, USA
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition">
            <Phone className="text-blue-600 mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Phone</h3>
              <p className="text-gray-600 text-sm">
                +1 234 567 890
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition">
            <Mail className="text-blue-600 mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Email</h3>
              <p className="text-gray-600 text-sm">
                support@shopease.com
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* 🔥 EXTRA CTA */}
      <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-10 text-center">

        <h2 className="text-2xl md:text-3xl font-bold">
          Need instant help?
        </h2>

        <p className="mt-3 text-sm md:text-base text-gray-100">
          Reach out to our support team anytime.
        </p>

        <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">
          Contact Support
        </button>

      </div>

    </section>
  );
}