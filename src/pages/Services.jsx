import React from "react";

function Services() {
  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h2 className="display-4 font-weight-bold">Our Services</h2>
        <p className="lead text-muted">
          At <strong>Programming Hub</strong>,At Programming Hub, we offer a variety of educational services to help individuals and organizations become proficient in the world of programming and technology. Whether you're just starting out in coding or are looking to level up your career, we have tailored solutions
           designed to suit your needs. Here's an overview of the core services we provide:</p>
      </div>

      <div className="row">
        <div className="col-md-4 mb-5 d-flex justify-content-center">
          <div className="card shadow-lg p-3 text-center" style={{ maxWidth: '300px' }}>
            <img
              src="/imgs/web.jpg"
              alt="Web Development"
              className="card-img-top img-fluid mb-3"
            />
            <div className="card-body">
              <h4 className="card-title text-primary">Web Development</h4>
              <p className="card-text text-muted">
                Learn to create dynamic websites with HTML, CSS, JavaScript, React, and more. Perfect for building a strong web development foundation.
              </p>
              <button className="btn btn-outline-primary">Learn More</button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-5 d-flex justify-content-center">
          <div className="card shadow-lg p-3 text-center" style={{ maxWidth: '300px' }}>
            <img
              src="/imgs/mob.jpg"
              alt="Mobile Apps"
              className="card-img-top img-fluid mb-3"
            />
            <div className="card-body">
              <h4 className="card-title text-success">Mobile App Development</h4>
              <p className="card-text text-muted">
                Master mobile app creation using Flutter, React Native, and other tools for both iOS and Android platforms.
              </p>
              <button className="btn btn-outline-success">Learn More</button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-5 d-flex justify-content-center">
          <div className="card shadow-lg p-3 text-center" style={{ maxWidth: '300px' }}>
            <img
              src="/imgs/clo.jpg"
              alt="Cloud Solutions"
              className="card-img-top img-fluid mb-3"
            />
            <div className="card-body">
              <h4 className="card-title text-warning">Cloud Development</h4>
              <p className="card-text text-muted">
                Get hands-on experience with AWS, Google Cloud, and Azure to build scalable cloud solutions and deploy secure applications.
              </p>
              <button className="btn btn-outline-warning">Learn More</button>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-4 mb-5 d-flex justify-content-center">
          <div className="card shadow-lg p-3 text-center" style={{ maxWidth: '300px' }}>
            <img
              src="/imgs/ui.png"
              alt="UI/UX Design"
              className="card-img-top img-fluid mb-3"
            />
            <div className="card-body">
              <h4 className="card-title text-danger">UI/UX Design</h4>
              <p className="card-text text-muted">
                Learn to design user-centric interfaces that are not only functional but also visually stunning and intuitive.
              </p>
              <button className="btn btn-outline-danger">Learn More</button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-5 d-flex justify-content-center">
          <div className="card shadow-lg p-3 text-center" style={{ maxWidth: '300px' }}>
            <img
              src="/imgs/data.jpg"
              alt="Data Science"
              className="card-img-top img-fluid mb-3"
            />
            <div className="card-body">
              <h4 className="card-title text-info">Data Science</h4>
              <p className="card-text text-muted">
                Dive into data science with hands-on experience in data analysis, machine learning, and AI using Python and R.
              </p>
              <button className="btn btn-outline-info">Learn More</button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-5 d-flex justify-content-center">
          <div className="card shadow-lg p-3 text-center" style={{ maxWidth: '300px' }}>
            <img
              src="/imgs/coa.jpg"
              alt="Mentorship"
              className="card-img-top img-fluid mb-3"
            />
            <div className="card-body">
              <h4 className="card-title text-dark">Mentorship & Coaching</h4>
              <p className="card-text text-muted">
                Receive personalized guidance from seasoned mentors to advance your career, solve coding challenges, and sharpen your skills.
              </p>
              <button className="btn btn-outline-dark">Learn More</button>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-5">
        <button className="btn btn-success btn-lg">Explore All Courses</button>
      </div>
    </div>
  );
}

export default Services;

