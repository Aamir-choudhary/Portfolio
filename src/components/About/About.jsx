import { Typewriter } from "react-simple-typewriter";
import Tilt from "react-parallax-tilt";
import aamirImage from "../../assets/logo.png";
function About() {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/*left side*/}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Aamir Rajput
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#3fabf8] leading-tight">
            <span className="text-white">I am a </span>
            <span className="text-[#3fabf8]">
              <Typewriter
                words={[
                  "Fullstack Developer",
                  ".Net Developer",
                  "UI/UX Designer",
                  "Coder",
                ]}
                loop={0} // 0 for infinite loop
                cursor // show cursor
                cursorStyle="|" // cursor style
                typeSpeed={100} // typing speed in ms
                deleteSpeed={50} // deleting speed in ms
                delaySpeed={2000} // delay before deleting
              />
            </span>
          </h3>
          {/* About Me Paragraph */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            I am a full-stack developer focused on building modern and scalable
            web applications. Skilled in React, HTML, CSS, JavaScript, and
            Tailwind for creating responsive and interactive front-end
            experiences. On the back-end, I develop RESTful APIs using .NET,
            leveraging Entity Framework Core and SQL Server to build efficient
            and maintainable solutions.
          </p>
          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1zhEQicymw1UCLWe4j8RnMGwR0KzDccDe/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105 relative group overflow-hidden"
            style={{
              background: "linear-gradient(90deg, #3fabf8, #3fabf8)",
              boxShadow: "0 0 1px #3fabf8, 0 0 1px #3fabf8, 0 0 20px #3fabf8",
              color: "white",
            }}
          >
            <span className="relative z-10 group-hover:text-[#3fabf8] transition-colors duration-300">
              DOWNLOAD CV
            </span>
            <span className="absolute inset-0 bg-[#050414] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></span>
          </a>
        </div>
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            // className="w-38 h-38 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 #3fabf8 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={aamirImage}
              alt="Aamir Rajput"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_5px_10px_#3fabf8]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
}

export default About;
