import { useState } from "react";
import { useShowSearch } from "../hooks/useShowSearch";
import { useDebouncedValue } from "../hooks/useDebouncedValue";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 300);
  const { data, isLoading, isError, error } = useShowSearch(debouncedQuery);

  return (
    <section aria-labelledby="search-title">
      <div className="flex flex-col items-center mb-8">
        <h1 id="search-title" className="text-2xl font-bold mb-4">
          Search TV Shows
        </h1>

        <search>
          <label htmlFor="search-input" className="sr-only">
            Search TV Shows
          </label>
          <input
            id="search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shows..."
            className="border p-2 rounded w-180"
          />
        </search>
      </div>

      {isLoading && <p aria-live="polite">Loading...</p>}

      {isError && (
        <p className="text-red-600" role="alert">
          Error: {error.message}
        </p>
      )}

      {data && data.length > 0 && (
        <article aria-label="Search results">
          <h2 className="sr-only">Results</h2>
          <ul className="space-y-2">
            {data.map((result) => (
              <li key={result.show.id}>
                {result.show.name} - Rating:{" "}
                {result.show.rating.average ?? "N/A"}
              </li>
            ))}
          </ul>
        </article>
      )}

      {data && data.length === 0 && <p aria-live="polite">No results found</p>}
    </section>
  );
};

export default SearchPage;
