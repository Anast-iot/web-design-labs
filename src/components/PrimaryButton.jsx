import "../styles/button.css";

function PrimaryButton({ children, variant = "solid", onClick }) {
  return (
    <button
      type="button"
      className={`primary-button primary-button--${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default PrimaryButton;
