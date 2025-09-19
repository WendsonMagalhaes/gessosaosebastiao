// Button.jsx
import "./Button.css";

function Button({
    variant = "blue",
    children,
    onClick,
    fontSize = "14px",
    padding = "10px 20px"
}) {
    return (
        <button
            className={`btn ${variant}`}
            onClick={onClick}
            style={{
                fontSize: `var(--btn-font-size, ${fontSize})`,
                padding: `var(--btn-padding, ${padding})`
            }}
        >
            {children}
        </button>
    );
}

export default Button;
