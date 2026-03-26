function SearchBar({ search, setSearch }) {
    return (
        <input
        className="input w-full"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />
    );
}

export default SearchBar;