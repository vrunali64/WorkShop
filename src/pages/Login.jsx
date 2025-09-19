import React, { useState } from "react";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Email validation
  const validateEmail = (email) => {
    const emailPattern = /\S+@\S+\.\S+/;
    return emailPattern.test(email);
  };

  // Password validation (min length 6)
  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;
    setEmailError("");
    setPasswordError("");
    setError("");

    // Email validation
    if (!formData.email) {
      setEmailError("Email is required.");
      valid = false;
    } else if (!validateEmail(formData.email)) {
      setEmailError("Please enter a valid email.");
      valid = false;
    }

    // Password validation
    if (!formData.password) {
      setPasswordError("Password is required.");
      valid = false;
    } else if (!validatePassword(formData.password)) {
      setPasswordError("Password must be at least 6 characters.");
      valid = false;
    }

    if (valid) {
      setError("");
      console.log("Logging in with:", formData);

      // Example API call (you can replace this with real authentication)
      // fetch('/api/login', { method: 'POST', body: JSON.stringify(formData) })
      //   .then(response => response.json())
      //   .then(data => { 
      //     if (data.success) {
      //       // Redirect to dashboard or home page
      //     } else {
      //       setError('Invalid credentials');
      //     }
      //   });
    } else {
      setError("Please fix the errors and try again.");
    }
  };

  return (
    <div className="login-container" style={styles.container}>
      <h2 style={styles.heading}>Login to Programming Hub</h2>
      <p style={styles.description}>
        Join Programming Hub to start your journey in learning top programming languages like Python, Java, C++, JavaScript, and more! Build the skills you need to succeed in the tech world.
      </p>
      <form onSubmit={handleSubmit} style={styles.form}>
        {error && <p style={styles.errorMessage}>{error}</p>}

        <div style={styles.inputGroup}>
          <label htmlFor="email" style={styles.label}>Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            style={styles.input}
          />
          {emailError && <div style={styles.errorMessage}>{emailError}</div>}
        </div>

        <div style={styles.inputGroup}>
          <label htmlFor="password" style={styles.label}>Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
            style={styles.input}
          />
          {passwordError && <div style={styles.errorMessage}>{passwordError}</div>}
        </div>

        <button type="submit" style={styles.submitButton}>Login</button>
      </form>

      <div style={styles.footerLinks}>
        <p style={styles.footerText}>
          Don't have an account?{" "}
          <a href="/register" style={styles.link}>Sign up here</a>
        </p>
        <p style={styles.footerText}>
          <a href="/forgot-password" style={styles.link}>Forgot your password?</a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "30px",
    backgroundColor: "#f7f7f7",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  },
  heading: {
    fontSize: "24px",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: "10px",
    color: "#2c3e50",
  },
  description: {
    fontSize: "16px",
    textAlign: "center",
    marginBottom: "20px",
    color: "#7f8c8d",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontSize: "14px",
    marginBottom: "5px",
    color: "#34495e",
  },
  input: {
    padding: "10px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    outline: "none",
    transition: "border-color 0.3s ease",
  },
  errorMessage: {
    color: "red",
    fontSize: "14px",
    marginBottom: "10px",
  },
  submitButton: {
    padding: "10px 0",
    fontSize: "16px",
    color: "#fff",
    backgroundColor: "#3498db",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  submitButtonHover: {
    backgroundColor: "#2980b9",
  },
  footerLinks: {
    marginTop: "20px",
    textAlign: "center",
  },
  footerText: {
    fontSize: "14px",
    color: "#7f8c8d",
  },
  link: {
    color: "#3498db",
    textDecoration: "none",
    fontWeight: "500",
  },
};

export default Login;
