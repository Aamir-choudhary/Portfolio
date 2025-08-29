import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useEffect, useState } from "react";
function Navbar() {
  const [isopen, setisopen] = useState(false);
  const [isScrolled, setisScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(false);

  //Smooth scroll function
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setisopen(false);

    // Scroll to section
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handlescroll = () => {
      setisScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handlescroll);
    return () => window.removeEventListener("scroll", handlescroll);
  }, []);
  const menuItems = [
    { id: "about", lable: "About" },
    { id: "skills", lable: "Skills" },
    { id: "projects", lable: "Projects" },
    { id: "education", lable: "Education" },
    { id: "contect", lable: "Contect" },
  ];
  return (
    <nav
      className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] 
     ${
       isScrolled
         ? "bg-[#050414] bg-opacity-50 backdrop-blur-md shadow-md"
         : "bg-transparent"
     }`}
    >
      {/*Logo*/}
      <div className="text-white py-5 flex justify-between items-center">
        <div className="text-lg font-semibold cursor-pointer">
          <span className="text-[#3fabf8]">&lt;</span>
          <span className="text-white">Aamir</span>
          <span className="text-[#3fabf8]">/</span>
          <span className="text-white">Rajput</span>
          <span className="text-[#3fabf8]">&gt;</span>
        </div>
        {/*Destop Menu*/}

        <ul className="hidden md:flex space-x-8 text-gray-300">
          {menuItems.map((items) => (
            <li
              key={items.id}
              className={`cursor-pointer hover:text-[#3fabf8] ${
                activeSection === items.id ? "text-[#3fabf8]" : ""
              }`}
            >
              <button onClick={() => handleMenuItemClick(items.id)}>
                {" "}
                {items.lable}
              </button>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex space-x-4">
          <a
            href="https://github.com/Aamir-choudhary"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#3fabf8]"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/aamir-rajput-242905278/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#3fabf8]"
          >
            <FaLinkedin size={24} />
          </a>
        </div>
        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          {isopen ? (
            <FiX
              className="text-3xl text-[#3fabf8] cursor-pointer"
              onClick={() => setisopen(false)}
            />
          ) : (
            <FiMenu
              className="text-3xl text-[#3fabf8] cursor-pointer"
              onClick={() => setisopen(true)}
            />
          )}
        </div>
      </div>
      {isopen && (
        <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414] bg-opacity-50 backdrop-filter backdrop-blur-lg z-50 rounded-lg shadow-lg md:hidden">
          <ul className="flex flex-col items-center space-y-4 py-4 text-gray-300">
            {menuItems.map((items) => (
              <li
                key={items.id}
                className={`cursor-pointer hover:text-[#3fabf8] ${
                  activeSection === items.id ? "text-[#3fabf8]" : ""
                }`}
              >
                <button onClick={() => handleMenuItemClick(items.id)}>
                  {items.lable}
                </button>
              </li>
            ))}
            <div className="flex space-x-4">
              <a
                href="https://github.com/codingmastr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white"
              >
                <FaGithub size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/tarun-kaushik-553b441a4"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
