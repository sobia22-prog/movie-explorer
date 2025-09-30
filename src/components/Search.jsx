function Search({ search, setSearch }) {
  return (
    <div className="search">
      <div>
        <img src="/search.svg" alt="Search" />
        <input
          type="text"
          value={search}
          placeholder="Search for movies..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>
  );
}

export default Search;
