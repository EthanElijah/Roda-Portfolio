import {
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-20 bg-[#070d18]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center mb-12">
          Contact <span className="text-cyan-400">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Email */}
          <div className="bg-slate-900 rounded-2xl p-8 text-center hover:-translate-y-2 transition duration-300">
            <FaEnvelope className="text-4xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Email</h3>

            <a
              href="mailto:aprilreyroda@gmail.com"
              className="text-gray-400 hover:text-cyan-400"
            >
              aprilreyroda@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div className="bg-slate-900 rounded-2xl p-8 text-center hover:-translate-y-2 transition duration-300">
            <FaPhoneAlt className="text-4xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Phone</h3>

            <p className="text-gray-400">
              +63 912 345 6789
            </p>
          </div>

          {/* Facebook */}
          <div className="bg-slate-900 rounded-2xl p-8 text-center hover:-translate-y-2 transition duration-300">
            <FaFacebookF className="text-4xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Facebook</h3>

            <a
              href="https://www.facebook.com/profile.php?id=61574288417992"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400"
            >
              Ethan Elijah
            </a>
          </div>

          {/* Location */}
          <div className="bg-slate-900 rounded-2xl p-8 text-center hover:-translate-y-2 transition duration-300">
            <FaMapMarkerAlt className="text-4xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Location</h3>

            <p className="text-gray-400">
              Bacoor City, Cavite
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;