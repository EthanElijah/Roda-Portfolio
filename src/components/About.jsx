import {
  FaBirthdayCake,
  FaMapMarkerAlt,
  FaUniversity,
  FaHeart,
} from "react-icons/fa";
import profile from "../assets/profile.jpg";

function About() {
  return (
    <section id="about" className="py-20 bg-[#0b1220]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center mb-12">
          About <span className="text-cyan-400">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side - Image */}
          <div className="flex justify-center">
            <img
              src={profile}
              alt="Profile"
              className="w-80 rounded-2xl shadow-lg"
            />
          </div>

          {/* Right Side */}
          <div>

            <h3 className="text-3xl font-semibold mb-4">
              BS Information Technology Student
            </h3>

            <p className="text-gray-300 leading-8 mb-6">
              I am currently studying Bachelor of Science in Information
              Technology. I enjoy building websites, learning new
              programming languages, and creating projects that improve my
              skills as a future Java developer.
            </p>

            <p className="text-gray-400 leading-8">
              I believe that continuous learning and hands-on experience are
              the keys to becoming a successful developer. Every project I
              create helps me grow both technically and creatively.
            </p>

            {/* Information Cards */}

            <div className="grid grid-cols-2 gap-6 mt-10">

              <div className="flex items-center gap-3">
                <FaBirthdayCake className="text-cyan-400 text-3xl" />
                <div>
                  <h4 className="font-semibold">Birthday</h4>
                  <p className="text-gray-400">April 12, 2006</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-cyan-400 text-3xl" />
                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-gray-400">Bacoor City, Cavite</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaUniversity className="text-cyan-400 text-3xl" />
                <div>
                  <h4 className="font-semibold">Education</h4>
                  <p className="text-gray-400">
                    Cavite State University
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaHeart className="text-cyan-400 text-3xl" />
                <div>
                  <h4 className="font-semibold">Interest</h4>
                  <p className="text-gray-400">
                    Coding, UI Design
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;