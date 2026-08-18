import { FiSearch } from "react-icons/fi";
import "./SearchBar.css";

// Search input for filtering cars by name, brand or model.
const SearchBar = ({ value, onChange }) => {
  return (
    <div className="de-search-bar">
      <FiSearch className="de-search-icon" />
      <input
        type="text"
        placeholder="Search by name, brand or model..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search cars"
      />
    </div>
  );
};

export default SearchBar;
