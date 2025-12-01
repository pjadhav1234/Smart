export default function Loader({ full = false }) {
  const content = (
    <div className="d-flex justify-content-center align-items-center py-4">
      <div className="spinner-border me-2" role="status" />
      <span>Loading...</span>
    </div>
  );

  if (full) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "60vh" }}
      >
        {content}
      </div>
    );
  }
  return content;
}
