import api from "../api/axios";
import "../auth.css";

export default function Login() {
  const submit = async (e) => {
    e.preventDefault();
    const res = await api.post("/auth/login", {
      email: e.target.email.value,
      password: e.target.password.value,
    });
    localStorage.setItem("token", res.data.token);
    window.location = "/dashboard";
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Login</h2>

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email</label>
            <input name="email" placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
            />
          </div>

          <button className="auth-btn">Login</button>
        </form>

        <div className="auth-footer">
          Don’t have an account? <a href="/register">Register</a>
        </div>
      </div>
    </div>
  );
}
