function Button({ label, onClick, isActive, className = "" }) {
  return (
    <button
      className={`filter-btn ${className} ${isActive ? "active" : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;
