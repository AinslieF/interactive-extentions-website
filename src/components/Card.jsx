import { useState } from "react";
import Toggle from "./Toggle";

function Card({ id, logo, name, description, isActive, onToggle, onRemove }) {
  const [isRemoveActive, setIsRemoveActive] = useState(false);

  function handleRemoveClick() {
    setIsRemoveActive(true); 
    onRemove();
  }

  return (
    <div className="card">
      <div className="card-top">
        {/* Extension logo */}
        <img src={logo} alt={name} className="logo" />

        <div className="card-text">
          <h2>{name}</h2>
          <p>{description}</p>
        </div>
      </div>

      <div className="card-actions">
        {/* Remove button */}
        <button
          className={`remove-btn ${isRemoveActive ? "active" : ""}`}
          onClick={handleRemoveClick}
        >
          Remove
        </button>

        {/* Toggle active/inactive */}
        <Toggle isActive={isActive} onToggle={onToggle} />
      </div>
    </div>
  );
}

export default Card;
