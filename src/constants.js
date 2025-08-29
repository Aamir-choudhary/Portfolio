// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import figmaLogo from './assets/tech_logo/figma.png';
import csharpLogo from './assets/tech_logo/csharp.png';
import MvcLogo from './assets/tech_logo/MVC.png';
import SqlLogo from './assets/tech_logo/SQL.png';
import DotNetLogo from './assets/tech_logo/DotNet.png';
import EFLogo from './assets/tech_logo/EF.png';
import SwaggerLogo from './assets/tech_logo/Swager.png';
 
 

// Education Section Logo's
import cbse from './assets/education_logo/cbse.png';
import ignou from './assets/education_logo/ignou.png';
 

// Project Section Logo's
import Dice from './assets/Project/Dice.png'
import Bmi from './assets/Project/Bmi.png'
import Counter from './assets/Project/Counter.png'
import Brand from './assets/Project/Brand.png'
import Login from './assets/Project/Login.png'
import Contect from './assets/Project/Contect.png'

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
       {name : 'DotNet' ,logo: DotNetLogo},
       {name : 'MVC', logo : MvcLogo},
       {name : 'EF Core',logo : EFLogo},
       {name : 'SQL server', logo: SqlLogo},
      { name: 'Firebase', logo: firebaseLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Figma', logo: figmaLogo },
      { name: 'Swagger', logo: SwaggerLogo },
    ],
  },
];

 
  
  export const education = [
    {
      id: 0,
      img: ignou,
      school: "INDRA GANDHI OPEN UNIVERSITY",
      date: "January  2023 - January 2026",
      grade: "",
      desc: "I am currently pursuing my Bachelor’s degree (BCA) in Computer Applications from IGNOU. During my studies, I have gained a strong foundation in programming and computer science concepts. I have studied courses such as Data Structures, C, C++, and Java, and also worked on projects that enhanced my coding and problem-solving skills. My experience at IGNOU has helped me develop technical abilities and a passion for software development.",
      degree: "Bachelor of Computer Application (BCA)",
    },
    {
      id: 1,
      img: cbse,
      school: "CENTRAL BOARD OF SECONDARY EDUCATION",
      date: "Apr 2021 - March 2022",
      grade: "70%",
      desc: "I completed my Class 12 education from Government Boys Senior Secondary School No-2, under the CBSE board, with a focus on Economics. This helped me build a strong academic foundation and develop analytical skills that support my higher studies in computer applications.",
      degree: "Class(XII) - Arts With Economics",
    },
    {
      id: 2,
      img: cbse,
      school: "CENTRAL BOARD OF SECONDARY EDUCATION",
      date: "Apr 2019 - March 2020",
      grade: "75%",
      desc: "I completed my Class 10 education from Government Boys Senior Secondary School No-2, under the CBSE board. This provided me with a strong academic base and prepared me for higher education.",
      degree: "CBSE(X) - With All Subjects",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Login & Signup Page",
      description:
        "A modern and responsive Authentication UI with Login and Signup pages. It includes email/password authentication, “Remember me” option, and social logins (Google & Apple), designed with a clean and minimal interface.",
      image: Login,
      tags: ["HTML", "CSS", "JavaScript", "React JS","NPM", "Validation","material ui"],
      github: "https://github.com/Aamir-choudhary/Login_Signup_page.git",
      webapp: "#",
    },
    {
      id: 1,
      title: "BMI Calculator",
      description:
        "A simple and user-friendly BMI Calculator built with HTML, CSS, and JavaScript.Enter your details (age, weight, height) and instantly get your BMI along with health status (Underweight, Normal, Overweight, or Obese) in a clean and responsive interface",
      image: Bmi,
      tags: ["React JS", "HTML", "CSS", "JavaScript","Component css"],
      github: "https://github.com/Aamir-choudhary/BMI_Calculator.git",
     webapp: "#",
    },
    {
      id: 2,
      title: "Dice Game",
      description:
        "🎲 An engaging Dice Game built with React.js. Players pick a number and roll the dice—correct guesses earn points, wrong guesses deduct 2 points. Features include real-time score updates, reset option, and simple game rules with a clean React-based UI.",
      image: Dice,
      tags: ["React JS", "HTML", "CSS", "JavaScript","Component css"],
      github: "https://github.com/Aamir-choudhary/Dice_Game.git",
      webapp: "#",
    },
    {
      id: 3,
      title: "Contect us Page",
      description:
        "📞 A modern Contact Us page built with React.js. It features multiple contact options (support chat, call, and email form) along with a responsive design and a clean UI to enhance user interaction.",
      image: Contect ,
      tags: ["React JS","HTML", "CSS", "JavaScript", "NPM", "Validation"],
      github: "https://github.com/Aamir-choudhary/Contect_us_page.git",
      webapp: "#",
    },
    {
      id: 4,
      title: "Brand",
      description:
        "👟 A sleek and modern Nike Landing Page built with React.js. It showcases product highlights with a clean UI, “Shop Now” call-to-action, category filter, and external store links (Amazon, Flipkart) for a seamless shopping experience.",
      image: Brand,
      tags: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
      github: "#",
      webapp: "#",
    },
    {
      id: 5,
      title: "Counter",
      description:
        "🔢 Interactive Counter App built with React.js A simple yet stylish counter app featuring increment, decrement, and reset functionality with a clean card-based UI and gradient background.",
      image: Counter,
      tags: ["HTML", "CSS", "JavaScript", "React js","Component css"],
      github: "https://github.com/Aamir-choudhary/Counter.git",
      webapp: "#",
    },
     
  ];  