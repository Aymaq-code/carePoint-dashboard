import { Search as SearchIcon } from "lucide-react";

export default function SearchBar() {
  return (
    <label className="searchBar">
      <SearchIcon aria-hidden="true" className="" />
      <input
        className=""
        type="search"
        aria-label="Search patients and appointments"
        placeholder="Search patients, appointments..."
      />
    </label>
  );
}
