import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
      maxWidth: "400px"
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
      transition: "border-color 0.2s",
      ":focus": {
        borderColor: "#007bff"
      }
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
    registerLink: {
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
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      
      if (!res.ok) {
        setError("Invalid credentials");
        return;
      }
      
      const data = await res.json();
      localStorage.setItem("user", JSON.stringify(data));
      window.location.href = "/home";
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h2 style={styles.title}>Log in</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={styles.input}
            />
          </div>
          {error && <p style={styles.error}>{error}</p>}
          <button 
            type="submit" 
            style={styles.button}
            onMouseEnter={() => setIsButtonHovered(true)}
            onMouseLeave={() => setIsButtonHovered(false)}
          >
            Log in
          </button>
        </form>
        <div style={styles.registerLink}>
          <p>
            Don't have an account yet?{" "}
            <a 
              href="/signup" 
              style={styles.link}
            >
              Register now
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;


