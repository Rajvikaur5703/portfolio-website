import React from "react";

function About() {
  return (
    <div className="container mt-4">

      {/* TITLE */}
      <h2 className="text-center mb-4">About Me</h2>

      {/* INTRO CARD */}
      <div className="card shadow p-4 mb-4">
        <p className="mb-0">
          I'm a passionate Frontend Developer who loves building modern,
          responsive, and user-friendly web applications. I enjoy learning new
          technologies and improving my skills every day.
        </p>
      </div>

      {/* HIGHLIGHTS */}
      <div className="row text-center mb-4">
        <div className="col-md-4">
          <div className="card shadow p-3">
            <h5>🎓 Education</h5>
            <p className="mb-0">BCA / Computer Science</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h5>💼 Experience</h5>
            <p className="mb-0">Fresher / Projects Based</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h5>🎯 Interests</h5>
            <p className="mb-0">Web Development, UI Design</p>
          </div>
        </div>
      </div>

      {/* SKILLS */}
      <h4 className="mb-3">Skills</h4>

      <div className="card shadow p-4 mb-4">
        <div className="d-flex flex-wrap gap-2">
          <span className="badge bg-dark p-2">HTML</span>
          <span className="badge bg-secondary p-2">CSS</span>
          <span className="badge bg-success p-2">JavaScript</span>
          <span className="badge bg-primary p-2">React.js</span>
          <span className="badge bg-warning text-dark p-2">Bootstrap</span>
          <span className="badge bg-info text-dark p-2">Node.js</span>
        </div>
      </div>

      {/* EXTRA SECTION */}
      <h4 className="mb-3">What I Do</h4>

      <div className="row">
        <div className="col-md-6">
          <div className="card shadow p-3 mb-3">
            <h6>💻 Web Development</h6>
            <p className="mb-0">
              Build responsive websites using React and Bootstrap.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow p-3 mb-3">
            <h6>⚡ Fast Learning</h6>
            <p className="mb-0">
              Always exploring new tools and technologies.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default About;