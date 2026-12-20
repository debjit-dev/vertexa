export default function Loading() {
  return (
    <section
      className="section"
      aria-busy="true"
      aria-live="polite"
      style={{ minHeight: "50vh", display: "flex", alignItems: "center" }}
    >
      <div className="container center">
        <p className="lead" style={{ margin: 0 }}>
          Loading Vertexa…
        </p>
      </div>
    </section>
  );
}
