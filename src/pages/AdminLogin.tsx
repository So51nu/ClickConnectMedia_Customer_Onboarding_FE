import React, { useState } from "react";
import { api } from "../services/api";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    if (!username || !password) {
      alert("Please enter both username and password");
      return;
    }
    setLoading(true);
    try {
      const res = await api.post("/api/admin/login/", { username, password });
      localStorage.setItem("admin_access", res.data.access);
      window.location.href = "/admin/submissions";
    } catch (err: any) {
      alert("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.loginCard}>
        <div style={styles.headerArea}>
          <div style={styles.logoCircle}>CCM</div>
          <h2 style={styles.title}>Admin Portal</h2>
          <p style={styles.subtitle}>Sign in to manage client applications</p>
        </div>

        <form onSubmit={login} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            style={{
              ...styles.loginBtn,
              ...(loading ? styles.loginBtnDisabled : {})
            }}
          >
            {loading ? "Authenticating..." : "Login"}
          </button>
        </form>

        <footer style={styles.footer}>
          <p>© 2026 Click Connect Media Pvt. Ltd.</p>
        </footer>
      </div>
    </div>
  );
}

// FULLY RESPONSIVE GUI STYLES
const styles: { [key: string]: React.CSSProperties } = {
  pageWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    width: "100vw",
    backgroundColor: "#f0f4f8", // Modern soft background
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    margin: 0,
    padding: "20px",
    boxSizing: "border-box",
  },
  loginCard: {
    width: "100%",
    maxWidth: "420px", // Limits width on Desktop
    backgroundColor: "#ffffff",
    padding: "40px 30px",
    borderRadius: "16px",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    border: "1px solid #e2e8f0",
    boxSizing: "border-box",
  },
  headerArea: {
    textAlign: "center",
    marginBottom: "30px",
  },
  logoCircle: {
    width: "60px",
    height: "60px",
    backgroundColor: "#1e237e",
    color: "white",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px",
    fontSize: "18px",
    fontWeight: "bold",
    boxShadow: "0 4px 6px rgba(30, 35, 126, 0.3)",
  },
  title: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#1e237e",
    margin: "0 0 5px 0",
  },
  subtitle: {
    fontSize: "14px",
    color: "#64748b",
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#475569",
    marginLeft: "2px",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "16px", // 16px prevents iOS zoom on focus
    outline: "none",
    boxSizing: "border-box",
    transition: "all 0.2s ease",
  },
  loginBtn: {
    marginTop: "10px",
    width: "100%",
    padding: "14px",
    backgroundColor: "#1e237e",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "background 0.2s ease",
  },
  loginBtnDisabled: {
    backgroundColor: "#94a3b8",
    cursor: "not-allowed",
  },
  footer: {
    marginTop: "30px",
    textAlign: "center",
    fontSize: "11px",
    color: "#94a3b8",
    letterSpacing: "0.5px",
  }
};