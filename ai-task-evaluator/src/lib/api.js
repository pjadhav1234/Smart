import { supabase } from "./supabaseClient";

/**
 * Calls the Supabase Edge Function `evaluate-task`.
 * The function will also insert the evaluation row in DB.
 */
export async function evaluateTask(task) {
  const { data, error } = await supabase.functions.invoke("evaluate-task", {
    body: {
      taskId: task.id,
      title: task.title,
      code: task.code,
    },
  });

  if (error) {
    console.error("Error from evaluate-task function:", error);
    throw error;
  }
  return data;
}
