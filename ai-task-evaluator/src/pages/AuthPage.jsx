import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import Loader from "../components/Loader";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let res;
      if (isLogin) {
        res = await supabase.auth.signInWithPassword(form);
      } else {
        res = await supabase.auth.signUp(form);
      }
      if (res.error) setError(res.error.message);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader full />;

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh", background: "#f5f7fb" }}>
      <div className="col-11 col-md-6 col-lg-4">
        <div className="card shadow border-0 rounded-3">
          <div className="card-body p-4">

            {/* TITLE */}
            <h3 className="text-center fw-bold mb-4 text-primary">
              {isLogin ? "Welcome Back 👋" : "Create an Account"}
            </h3>

            {/* FORM */}
            <form onSubmit={handleSubmit}>

              {/* EMAIL */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <i className="bi bi-envelope-fill text-muted"></i>
                  </span>
                  <input
                    className="form-control"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <i className="bi bi-lock-fill text-muted"></i>
                  </span>
                  <input
                    className="form-control"
                    name="password"
                    type="password"
                    required
                    value={form.password}
                    onChange={handleChange}
                    placeholder="******"
                  />
                </div>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="alert alert-danger py-2 small text-center">
                  {error}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button className="btn btn-primary w-100 py-2 fw-semibold">
                {isLogin ? "Login" : "Create Account"}
              </button>
            </form>

            {/* SWITCH LOGIN/SIGNUP */}
            <p className="text-center mt-3 mb-0">
              {isLogin ? "New to the platform?" : "Already have an account?"}{" "}
              <button
                type="button"
                className="btn btn-link p-0 fw-semibold"
                onClick={() => setIsLogin((v) => !v)}
              >
                {isLogin ? "Sign Up" : "Login"}
              </button>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}
