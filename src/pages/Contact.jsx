import React from "react";

function Contact() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-5">Contact Me</h2>

      <div className="row">

        {/* LEFT SIDE - INFO */}
        <div className="col-md-5 mb-4">
          <div className="card shadow p-4 h-100">
            <h4 className="mb-3">Get in Touch</h4>

            <p>
              Feel free to reach out for collaborations, projects, or just a friendly chat 😊
            </p>

            <hr />

            <p><strong>Email:</strong> kaurrajvi123@gmail.com</p>
            <p><strong>Location:</strong> India</p>

            <div className="mt-3">
              <a href="https://github.com/Rajvikaur5703" className="btn btn-dark me-2">
                GitHub
              </a>

              <a href="www.linkedin.com/in/rajvi-kaur-palray-3770b8399" className="btn btn-info text-white">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="col-md-7">
          <div className="card shadow p-4">
            <form>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                  />
                </div>
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Subject"
                />
              </div>

              <div className="mb-3">
                <textarea
                  rows="4"
                  className="form-control"
                  placeholder="Your Message"
                ></textarea>
              </div>

              <button className="btn btn-primary w-100">
                Send Message
              </button>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Contact;