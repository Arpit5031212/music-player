import { useState } from "react";

const SearchBox = () => {
  const [query, setQuery] = useState("");

  return (
    <div className="search-box">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="text"
        placeholder="Search..."
        className="w-full max-w-xl px-4 py-2 rounded bg-gray-800 text-white focus:outline-none"
      />
    </div>
  );
};

export default SearchBox;
