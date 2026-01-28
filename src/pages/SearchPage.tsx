import { useShowSearch, useDebouncedValue } from "../hooks";
import { Pagination, ShowList } from "../components";
import { useSearchParams } from "react-router-dom";

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams("");
  const query = searchParams.get("q") ?? "";
  const debouncedQuery = useDebouncedValue(query, 500);
  const { data, isLoading, isError, error } = useShowSearch(debouncedQuery);
  const shouldRenderList = data && data.length > 0;
  const shouldRenderEmptyState = data && data.length === 0;

  const setQuery = (value: string): void => {
    setSearchParams(value ? { q: value } : {});
  };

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

      {shouldRenderEmptyState && <p aria-live="polite">No results found</p>}

      {shouldRenderList && (
        <section aria-label="Search results">
          <h2 className="sr-only">Results</h2>
          <ShowList shows={data.map((result) => result.show)} />
          {/* ** Assuming a logic from API, the next Pagination logic is proposed, more details in DECISIONS.md */}
          <Pagination
            currentPage={1}
            isPreviousDisabled={true}
            isNextDisabled={true}
            onNext={() => console.log("Next clicked")}
            onPrevious={() => console.log("Previous clicked")}
          />
        </section>
      )}
    </section>
  );
};
