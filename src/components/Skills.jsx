import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaJava,
  FaDatabase,
} from "react-icons/fa";

const skills = [
  {
    icon: <FaHtml5 className="text-orange-500 text-5xl" />,
    name: "HTML",
    level: "95%",
  },
  {
    icon: <FaCss3Alt className="text-blue-500 text-5xl" />,
    name: "CSS",
    level: "90%",
  },
  {
    icon: <FaJsSquare className="text-yellow-400 text-5xl" />,
    name: "JavaScript",
    level: "85%",
  },
  {
    icon: <FaReact className="text-cyan-400 text-5xl" />,
    name: "React",
    level: "80%",
  },
  {
    icon: <FaJava className="text-red-500 text-5xl" />,
    name: "Java",
    level: "75%",
  },
  {
    icon: <FaDatabase className="text-green-500 text-5xl" />,
    name: "MySQL",
    level: "80%",
  },
];

function Skills() {
  return (
    <section id="skills" className="py-20 bg-[#070d18]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-4xl font-bold text-center mb-12">
          My <span className="text-cyan-400">Skills</span>
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-900 rounded-2xl p-6 shadow-lg hover:-translate-y-2 transition duration-300"
            >
              <div className="flex justify-center mb-4">
                {skill.icon}
              </div>

              <h3 className="text-xl font-semibold text-center">
                {skill.name}
              </h3>

              <p className="text-center text-gray-400 mt-2">
                {skill.level}
              </p>

              {/* Progress Bar */}
              <div className="w-full bg-slate-700 rounded-full h-2 mt-5">
                <div
                  className="bg-cyan-400 h-2 rounded-full"
                  style={{ width: skill.level }}
                ></div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;