// INTENTIONALLY BAD CODE
// Ugly UI, bad naming, no accessibility.

export default function BrokenButton(props) {
  const click = () => {
    alert("this button does nothing useful lol");
  };

  return (
    <div style={{ padding: "3px", border: "1px solid red" }}>
      <button onClick={click} style={{ background: "yellow", color: "red" }}>
        click me pls!!!
      </button>
    </div>
  );
}
