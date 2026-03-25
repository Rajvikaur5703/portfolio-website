import React from "react";
import { ReactTyped } from "react-typed";

function Home() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">

        {/* LEFT SIDE */}
        <div className="col-md-6 text-center text-md-start">
          <h1 className="display-4 fw-bold">
            Hi, I'm Rajvi 👋
          </h1>

          <h3 className="text-muted">
            <ReactTyped
              strings={[
                "Frontend Developer",
                "React Developer",
                "MERN Stack Learner",
              ]}
              typeSpeed={50}
              backSpeed={30}
              loop
            />
          </h3>

          <p className="mt-3">
            I create modern, responsive, and user-friendly web applications
            using React and Bootstrap.
          </p>

          {/* BUTTONS */}
          <div className="mt-4">
            <a href="/resume.pdf" className="btn btn-primary me-2" download>
              Download Resume
            </a>

            <a href="#" className="btn btn-success me-2">
              Hire Me
            </a>

            <a href="https://github.com/Rajvikaur5703" className="btn btn-dark me-2">
              GitHub
            </a>

            <a href="www.linkedin.com/in/rajvi-kaur-palray-3770b8399" className="btn btn-info text-white">
              LinkedIn
            </a>
          </div>

          {/* SKILLS BADGES */}
          <div className="mt-4">
            <span className="badge bg-dark me-2 p-2">React</span>
            <span className="badge bg-secondary me-2 p-2">Bootstrap</span>
            <span className="badge bg-success me-2 p-2">JavaScript</span>
            <span className="badge bg-primary me-2 p-2">Node.js</span>
          </div>
        </div>

        {/* RIGHT SIDE (IMAGE) */}
        <div className="col-md-6 text-center mt-4 mt-md-0">
          <img
            src="/mypic1.jpeg"
            alt="profile"
            className="rounded-circle shadow border border-3 border-dark"
            style={{
              width: "280px",
              height: "280px",
              objectFit: "cover",
              objectPosition: "center"
            }}
          />
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="row text-center mt-5">
        <div className="col-md-4">
          <div className="card shadow p-3">
            <h3>10+</h3>
            <p>Projects</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h3>5+</h3>
            <p>Technologies</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h3>100%</h3>
            <p>Dedication</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;