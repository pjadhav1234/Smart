// INTENTIONALLY BAD, not used in main app.
// Example of inefficient / wrong code that you can show before/after with AI help.

export async function veryBadApiCall() {
  try {
    const res = await fetch("https://example.com/does-not-exist");
    const data = await res.json();
    console.log("DATA!!!!", data);
    // no return, no error handling
  } catch (e) {
    console.log("errrr", e);
  }
}
