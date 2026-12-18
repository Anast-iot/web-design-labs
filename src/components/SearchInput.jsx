import "../styles/controls.css";

function SearchInput({ placeholder = "Search...", ...rest }) {
  return (
    <input
      className="search-input"
      type="search"
      placeholder={placeholder}
      {...rest}
    />
  );
}

export default SearchInput;