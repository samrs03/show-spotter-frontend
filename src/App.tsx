import { useState } from "react";
import { useShowSearch } from "./hooks/useShowSearch";
import { useDebouncedValue } from "./hooks";

function App() {
  const [query, setQuery] = useState<string>("");
  const debouncedQuery = useDebouncedValue<string>(query);
  const { data, isLoading, isError, error } = useShowSearch(debouncedQuery);

  return (
    <div className="p-4">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar show..."
        className="border p-2 rounded"
      />

      {isLoading && <p>Cargando...</p>}

      {isError && <p>Error: {error.message}</p>}

      {data && (
        <ul className="mt-4">
          {data.map((result) => (
            <li key={result.show.id}>
              {result.show.name} - Rating: {result.show.rating.average ?? "N/A"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
