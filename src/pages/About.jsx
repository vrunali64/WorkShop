import React from "react";
  // You can create a separate CSS file for styling

function About() {
  return (
    <div className="about-page">
      <div className="about-header">
        <div className="about-content">
          <div className="about-img-container">
            <img
              src="imgs/about.gif"
              alt="About Us"
              className="about-img"
            />
          </div>
          <div className="about-text">
            <h2 className="about-title">About Us</h2>
            <p className="about-description">
              Welcome to <strong>Programmin Hub</strong>, the ultimate platform for mastering programming languages! Our mission is to make learning programming languages easy, accessible, and enjoyable—all in one place.
            </p>
            <p className="about-description">
              We believe that learning to code should be simple, flexible, and tailored to your needs. Whether you're a beginner just getting started or an experienced developer looking to expand your skill set, our platform offers comprehensive, step-by-step courses in all the major programming languages, from Python and JavaScript to C++, Java, and beyond.
            </p>
            <p className="about-description">
              All-in-One Platform: Learn multiple languages without the hassle of switching between different tools or platforms. CodeMaster provides everything you need in one cohesive space, including tutorials, practice exercises, quizzes, and coding challenges.
            </p>
            <button className="btn-learn-more">Learn More</button>
          </div>
        </div>
      </div>

      <div className="about-mission-vision-values">
        <div className="about-card">
          <h4 className="card-title">Our Mission</h4>
          <p className="card-description">
            To empower individuals to become proficient coders by providing a comprehensive, user-friendly platform that offers accessible, high-quality programming education.
          </p>
        </div>
        <div className="about-card">
          <h4 className="card-title">Our Vision</h4>
          <p className="card-description">
            To create a global community of learners, developers, and innovators who are equipped with the coding skills to drive change and build the future.
          </p>
        </div>
        <div className="about-card">
          <h4 className="card-title">Our Values</h4>
          <p className="card-description">
            We believe learning should be available to everyone. We’re committed to making coding education affordable, easy to understand, and accessible from any device, anywhere in the world.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;

