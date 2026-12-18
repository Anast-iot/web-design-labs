import "../styles/loader.css";

// Простий компонент спіннера під час очікування відповіді від API
function Loader() {
  return (
    <div className="loader-wrap" role="status" aria-label="Loading">
      <div className="loader" />
    </div>
  );
}

export default Loader;