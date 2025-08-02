// components/Button.jsx
const Button = ({ onClick, label, variant = "primary", disabled = false }) => {
  const baseStyles =
    "rounded-md px-6 py-2 font-semibold transition-all duration-200";

  const variants = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    success: "bg-green-600 text-white hover:bg-green-700",
    danger: "bg-red-500 text-white hover:bg-red-600",
    outline:
      "border border-gray-400 text-black dark:text-white hover:border-blue-300",
    disabled: "bg-gray-500 text-white cursor-not-allowed",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${
        disabled ? variants.disabled : variants[variant]
      }`}
    >
      {label}
    </button>
  );
};

export default Button;
