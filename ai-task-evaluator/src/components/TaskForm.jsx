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
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
        <label className="form-label">Task Title</label>
        <input
          className="form-control"
          name="title"
          required
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Two Sum Problem in JavaScript"
        />
      </div>
      <div className="mb-2">
        <label className="form-label">Task Description</label>
        <textarea
          className="form-control"
          name="description"
          rows={2}
          value={form.description}
          onChange={handleChange}
          placeholder="Short description of the coding task"
        />
      </div>
      <div className="mb-2">
        <label className="form-label">Your Solution Code</label>
        <textarea
          className="form-control font-monospace"
          name="code"
          rows={6}
          required
          value={form.code}
          onChange={handleChange}
          placeholder="// Paste your code here..."
        />
      </div>
      {error && <div className="alert alert-danger py-1 small">{error}</div>}
      <button className="btn btn-success" disabled={loading}>
        {loading ? "Evaluating..." : "Run AI Evaluation"}
      </button>
    </form>
  );
}
