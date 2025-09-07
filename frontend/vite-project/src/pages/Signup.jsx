import React, { useState } from "react";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("freelancer");
  const [error, setError] = useState("");
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f5f5f5",
      padding: "20px"
    },
    formContainer: {
      backgroundColor: "white",
      padding: "40px",
      borderRadius: "10px",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      width: "100%",
      maxWidth: "450px"
    },
    title: {
      textAlign: "center",
      marginBottom: "30px",
      color: "#333",
      fontSize: "28px",
      fontWeight: "600"
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "20px"
    },
    inputGroup: {
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    },
    label: {
      fontSize: "14px",
      fontWeight: "500",
      color: "#555",
      marginBottom: "4px"
    },
    input: {
      padding: "12px 16px",
      border: "1px solid #ddd",
      borderRadius: "6px",
      fontSize: "16px",
      outline: "none",
      transition: "border-color 0.2s"
    },
    roleGroup: {
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    },
    roleLegend: {
      fontSize: "14px",
      fontWeight: "500",
      color: "#555",
      marginBottom: "8px"
    },
    radioGroup: {
      display: "flex",
      gap: "20px"
    },
    radioLabel: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      cursor: "pointer",
      fontSize: "14px",
      color: "#555"
    },
    radioInput: {
      margin: 0,
      cursor: "pointer"
    },
    error: {
      color: "#dc3545",
      fontSize: "14px",
      textAlign: "center",
      margin: "0"
    },
    button: {
      backgroundColor: isButtonHovered ? "#5F9EA0" : "#87CEEB",
      color: "white",
      padding: "12px 24px",
      border: "none",
      borderRadius: "6px",
      fontSize: "16px",
      fontWeight: "500",
      cursor: "pointer",
      transition: "background-color 0.2s",
      marginTop: "10px"
    },
    loginLink: {
      marginTop: "25px",
      textAlign: "center"
    },
    link: {
      color: "#007bff",
      textDecoration: "none",
      fontWeight: "600"
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    // Basic validation
    if (!fullName.trim()) {
      setError("Full name is required");
      return;
    }
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      console.log("Attempting signup with:", { fullName, email, role });
      
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ fullName, email, password, role }),
      });
      
      console.log("Response status:", res.status);
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        console.log("Error data:", errorData);
        
        if (res.status === 400) {
          if (errorData.message && errorData.message.includes("already exists")) {
            setError("Email already exists");
          } else if (errorData.message && errorData.message.includes("required")) {
            setError("All fields are required");
          } else if (errorData.message && errorData.message.includes("6 characters")) {
            setError("Password must be at least 6 characters");
          } else {
            setError(errorData.message || "Invalid input data");
          }
        } else if (res.status === 500) {
          setError("Server error. Please try again later.");
        } else {
          setError("Signup failed. Please try again.");
        }
        return;
      }
      
      const data = await res.json();
      console.log("Signup successful:", data);
      
      // Show success message briefly before redirecting
      setError(""); // Clear any previous errors
      alert("Account created successfully! Please log in.");
      window.location.href = "/login";
    } catch (err) {
      console.error("Signup error:", err);
      setError("Network error. Please check your connection.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h2 style={styles.title}>Create Account</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              style={styles.input}
              placeholder="Enter your full name"
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
              placeholder="Enter your email"
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
              style={styles.input}
              placeholder="Enter your password"
            />
          </div>
          <div style={styles.roleGroup}>
            <legend style={styles.roleLegend}>Role</legend>
            <div style={styles.radioGroup}>
              <label style={styles.radioLabel}>
                <input
                  type="radio"
                  name="role"
                  value="freelancer"
                  checked={role === "freelancer"}
                  onChange={(e) => setRole(e.target.value)}
                  style={styles.radioInput}
                />
                Freelancer
              </label>
              <label style={styles.radioLabel}>
                <input
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={role === "recruiter"}
                  onChange={(e) => setRole(e.target.value)}
                  style={styles.radioInput}
                />
                Recruiter
              </label>
            </div>
          </div>
          {error && <p style={styles.error}>{error}</p>}
          <button
            type="submit"
            style={styles.button}
            onMouseEnter={() => setIsButtonHovered(true)}
            onMouseLeave={() => setIsButtonHovered(false)}
          >
            Sign Up
          </button>
        </form>
        <div style={styles.loginLink}>
          <p>
            Already have an account?{" "}
            <a href="/login" style={styles.link}>
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;


