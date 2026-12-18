import "../styles/controls.css";

function Select({ label, options, ...rest }) {
  return (
    <label className="select">
      <span className="select__label">{label}</span>
      <select className="select__field" {...rest}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default Select;