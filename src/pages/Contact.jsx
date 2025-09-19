import React, { useState } from "react";

function Contact() {
  // State to store form values and errors
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Validate form fields
  const validateForm = () => {
    let formErrors = {};
    let isValid = true;

    // Name validation (alphabetic and required)
    if (!formData.name.trim()) {
      formErrors.name = "Name is required.";
      isValid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
      formErrors.name = "Name must contain only letters.";
      isValid = false;
    }

    // Email validation (required and valid email format)
    if (!formData.email.trim()) {
      formErrors.email = "Email is required.";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      formErrors.email = "Please enter a valid email address.";
      isValid = false;
    }

    // Mobile validation (numeric and required, minimum length)
    if (!formData.mobile.trim()) {
      formErrors.mobile = "Mobile number is required.";
      isValid = false;
    } else if (!/^\d{10}$/.test(formData.mobile.trim())) {
      formErrors.mobile = "Please enter a valid 10-digit mobile number.";
      isValid = false;
    }

    // Message validation (required)
    if (!formData.message.trim()) {
      formErrors.message = "Message is required.";
      isValid = false;
    }

    setErrors(formErrors);
    return isValid;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Form is valid, handle form submission (e.g., sending to a server)
      console.log("Form submitted successfully", formData);
    }
  };

  return (
    <div className="contact-container" style={styles.container}>
      <div className="row align-items-center" style={styles.row}>
        <div className="col-lg-6" style={styles.imageContainer}>
          <img
            src="imgs/contact2.webp"
            alt="Contact Us"
            className="img-fluid shadow"
            style={styles.image}
          />
        </div>
        <div className="col-lg-6" style={styles.formContainer}>
          <h2 style={styles.header}>Get in Touch</h2>
          <p style={styles.subHeader}>
            We'd love to hear from you! Send us your message and we'll get back
            to you as soon as possible.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3" style={styles.inputGroup}>
              <label htmlFor="name" style={styles.label}>
                Name
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                placeholder="Enter your name"
                style={styles.input}
                value={formData.name}
                onChange={handleChange}
                autoComplete="off"
              />
              {errors.name && <div style={styles.error}>{errors.name}</div>}
            </div>

            <div className="mb-3" style={styles.inputGroup}>
              <label htmlFor="email" style={styles.label}>
                Email
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                placeholder="Enter your email"
                style={styles.input}
                value={formData.email}
                onChange={handleChange}
                autoComplete="off"
              />
              {errors.email && <div style={styles.error}>{errors.email}</div>}
            </div>

            <div className="mb-3" style={styles.inputGroup}>
              <label htmlFor="mob" style={styles.label}>
                Mobile Number
              </label>
              <input
                type="text"
                className="form-control"
                id="mob"
                name="mobile"
                placeholder="Enter mobile number"
                style={styles.input}
                value={formData.mobile}
                onChange={handleChange}
                autoComplete="off"
              />
              {errors.mobile && <div style={styles.error}>{errors.mobile}</div>}
            </div>

            <div className="mb-3" style={styles.inputGroup}>
              <label htmlFor="message" style={styles.label}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="form-control"
                placeholder="Write your message"
                style={styles.textarea}
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              {errors.message && <div style={styles.error}>{errors.message}</div>}
            </div>

            <div style={styles.buttonContainer}>
              <button type="submit" className="btn btn-primary" style={styles.submitButton}>
                Send Message
              </button>
              <button
                type="button"
                className="btn btn-secondary ms-2"
                style={styles.clearButton}
                onClick={() => setFormData({ name: "", email: "", mobile: "", message: "" })}
              >
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "50px 15px",
    backgroundColor: "#A7C7E7", // Pastel Blue Background Color
    minHeight: "100vh",
  },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  imageContainer: {
    textAlign: "center",
    padding: "0 15px",
  },
  image: {
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    maxWidth: "100%",
    height: "auto",
  },
  formContainer: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
  },
  header: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#333",
    marginBottom: "15px",
    textAlign: "center",
  },
  subHeader: {
    fontSize: "16px",
    color: "#555",
    textAlign: "center",
    marginBottom: "25px",
  },
  inputGroup: {
    marginBottom: "20px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#333",
    marginBottom: "8px",
  },
  input: {
    padding: "12px",
    fontSize: "14px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    width: "100%",
    transition: "border-color 0.3s ease",
  },
  textarea: {
    padding: "12px",
    fontSize: "14px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    width: "100%",
    height: "150px",
    transition: "border-color 0.3s ease",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginTop: "20px",
  },
  submitButton: {
    padding: "12px 25px",
    backgroundColor: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "16px",
    transition: "background-color 0.3s ease",
  },
  clearButton: {
    padding: "12px 25px",
    backgroundColor: "#ccc",
    color: "#333",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "16px",
    transition: "background-color 0.3s ease",
  },
};

export default Contact;
