import { FaFacebookF, FaEnvelope } from "react-icons/fa";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-[#070d18] pt-24"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div>
          <p className="text-cyan-400 text-xl mb-3">Hello, I'm</p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Aprilrey <br />
            <span className="text-cyan-400">Roda</span>
          </h1>

          <h2 className="text-2xl text-gray-300 mt-4">
            Aspiring Java Developer
          </h2>

          <p className="text-gray-400 mt-6 leading-8 max-w-lg">
            I'm a BS Information Technology student at Cavite State University,
            based in Bacoor City, Cavite. I'm building my Java and MySQL
            skills, and I also create websites with HTML, CSS, JavaScript, and React.
          </p>

          {/* Contact Button */}
          <div className="mt-8">
            <a
              href="#contact"
              className="inline-block border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white px-6 py-3 rounded-lg transition"
            >
              Contact Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-8 text-2xl">
            <a
              href="https://www.facebook.com/profile.php?id=61574288417992"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="mailto:aprilreyroda@gmail.com"
              className="hover:text-cyan-400 transition"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 bg-cyan-500 rounded-full blur-3xl opacity-30"></div>

            {/* Profile Image */}
            <img
              src={profile}
              alt="Profile"
              className="relative w-80 md:w-96 rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;