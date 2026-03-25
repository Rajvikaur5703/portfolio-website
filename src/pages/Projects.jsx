import React from "react";

function Projects() {
  const projectList = [
    {
      title: "Portfolio Website",
      desc: "React portfolio with routing and Bootstrap UI",
      tech: ["React", "Bootstrap"],
      img: "/portfolio.png",
      github: "#",
      status: "Completed",
    },
    {
      title: "Todo App",
      desc: "CRUD app using JavaScript",
      tech: ["HTML","CSS", "JavaScript"],
      img: "/todolist.png",
      github: "https://github.com/Rajvikaur5703/To-Do-List-Project",
      status: "Completed",
    },
    
    {
      title: "Daily Expenses Tracker",
      desc: "A PHP-based web application to track daily expenses, manage budgets and view spending history",
      tech: ["PHP", "MySQL", "CSS", "HTML","JavaScript"],
      img: "/dailyexpense.png",
      github: "https://github.com/Rajvikaur5703/DailyExpensesTracker",
      status: "Completed",
    },
    {
      title: "Office Management System",
      desc: "MERN stack project with admin dashboard (In Progress)",
      tech: ["MongoDB", "Express", "React", "Node"],
      img: "https://via.placeholder.com/300",
      github: "https://github.com/Rajvikaur5703/office-management-system",
      status: "In Progress",
    },
  ];

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">My Projects</h2>

      <div className="row">
        {projectList.map((project, index) => (
          <div className="col-md-4" key={index}>
            <div className="card shadow mb-4 h-100">

              {/* IMAGE */}
              <img
                src={project.img}
                className="card-img-top"
                alt="project"
              />

              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{project.title}</h5>

                <p className="card-text">{project.desc}</p>

                {/* STATUS BADGE */}
                <div className="mb-2">
                  {project.status === "In Progress" ? (
                    <span className="badge bg-warning text-dark">
                      🚧 In Progress
                    </span>
                  ) : (
                    <span className="badge bg-success">
                      ✅ Completed
                    </span>
                  )}
                </div>

                {/* TECH BADGES */}
                <div className="mb-3">
                  {project.tech.map((t, i) => (
                    <span key={i} className="badge bg-dark me-1">
                      {t}
                    </span>
                  ))}
                </div>

                {/* BUTTONS */}
                <div className="mt-auto">
                  <a href={project.github} className="btn btn-dark w-100">
                    View Code
                  </a>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;