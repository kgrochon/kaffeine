import { forwardRef } from "react";

interface NavButtonProps {
  name: string;
  isSelected: boolean;
  onClick: () => void;
}

const NavButton = forwardRef<HTMLButtonElement, NavButtonProps>(
  ({ name, isSelected, onClick }, ref) => {
    return (
      <button
        ref={ref}
        className={`nav-button ${isSelected ? "button-selected" : ""}`}
        onClick={onClick}
      >
        <div className="nav-div">{name}</div>
      </button>
    );
  }
);

export default NavButton;
