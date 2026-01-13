import api from "../api/axios";
import "../auth.css";

export default function Register() {
  const submit = async (e) => {
    e.preventDefault();
    await api.post("/auth/register", {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.password.value,
    });
    window.location = "/login";
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Create Account</h2>

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Full Name</label>
            <input name="name" placeholder="Enter your full name" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input name="email" placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
            />
          </div>

          <button className="auth-btn">Register</button>
        </form>

        <div className="auth-footer">
          Already have an account? <a href="/login">Login</a>
        </div>
      </div>
    </div>
  );
}
