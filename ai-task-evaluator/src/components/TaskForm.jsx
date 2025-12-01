import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { evaluateTask } from "../lib/api";

export default function TaskForm({ session, onEvaluated }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    code: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userId = session?.user?.id;

      // Insert task row
      const { data: task, error: insertError } = await supabase
        .from("tasks")
        .insert({
          user_id: userId,
          title: form.title,
          description: form.description,
          code: form.code,
        })
        .select()
        .single();

      if (insertError) throw insertError;

      // Call AI via Edge Function
      await evaluateTask(task);

      setForm({ title: "", description: "", code: "" });
      onEvaluated?.();
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card shadow-sm border-0 p-3">
  <h5 className="fw-bold text-primary mb-3">
    <i className="bi bi-pencil-square me-2"></i>
    Submit a Coding Task
  </h5>

  <div className="mb-3">
    <label className="form-label fw-semibold">Task Title</label>
    <input
      className="form-control form-control-lg"
      name="title"
      required
      value={form.title}
      onChange={handleChange}
      placeholder="e.g. Two Sum Problem in JavaScript"
    />
  </div>

  <div className="mb-3">
    <label className="form-label fw-semibold">Task Description</label>
    <textarea
      className="form-control"
      name="description"
      rows={2}
      value={form.description}
      onChange={handleChange}
      placeholder="Short description about the coding task"
    />
  </div>

  <div className="mb-3">
    <label className="form-label fw-semibold">Your Code</label>
    <textarea
      className="form-control font-monospace"
      name="code"
      rows={8}
      required
      value={form.code}
      onChange={handleChange}
      placeholder="// Paste your solution code here..."
      style={{ background: "#f7f8fa" }}
    />
  </div>

  {error && <div className="alert alert-danger py-2">{error}</div>}

  <button className="btn btn-success btn-lg w-100" disabled={loading}>
    {loading ? (
      <>
        <span className="spinner-border spinner-border-sm me-2"></span>
        Evaluating...
      </>
    ) : (
      "Run AI Evaluation"
    )}
  </button>
</form>

  );
}
