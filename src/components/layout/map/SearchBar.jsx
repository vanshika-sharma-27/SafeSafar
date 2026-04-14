import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (!query) return;
    onSearch(query);
  };

  return (
    <div className="flex gap-2 p-2">
      <input
        type="text"
        placeholder="Search location..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <button onClick={handleSearch} className="bg-blue-500 text-white px-4 rounded">
        Go
      </button>
    </div>
  );
}