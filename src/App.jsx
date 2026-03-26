import "./index.css";
import profile from "./assets/Profile.jpeg";
const App = () => {
  // Dynamic Data
  const developers = [
    {
      name: "Irshad Ullah",
      profession: "Frontend Developer",
      experience: 2,
      skills: ["HTML", "CSS", "JavaScript", "React"],
     

    },
    {
      name: "Ali Khan",
      profession: "Full Stack Developer",
      experience: 3,
      skills: ["Node.js", "React", "MongoDB"],
   
    },
    {
      name: "Sara Ahmed",
      profession: "UI/UX Designer",
      experience: 1,
      skills: ["Figma", "Adobe XD", "CSS"],

    }
  ];

  return (
    <>
      <h1 style={{ textAlign: "center", color: "indigo" }}>
        Developer Profiles
      </h1>

      <div className="container">
        {developers.map((dev, index) => (
          <div className="profile-card" key={index}>
            
          <img  className="profile" src={profile} alt="" />

            <h2 className="profile-name">{dev.name}</h2>

            <p>
              Profession: {dev.profession}
            </p>

            <p>
              Experience: {dev.experience} years
            </p>

            <h3>Skills</h3>
            <ul className="skills-list">
              {dev.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>

            <button
              className="contact-button"
              style={{
                backgroundColor: "black",
                color: "white",
                width: "100%",
                padding: "15px 8px",
                border: "none",
                cursor: "pointer",
                borderRadius: "5px",

                
              }}
            >
              Contact
            </button>

          </div>
        ))}
      </div>
    </>
  );
};

export default App;