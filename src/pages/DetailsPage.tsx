import { useParams, useNavigate } from "react-router-dom";
import { useShowDetails, useFavorites } from "../hooks";
import { Loader } from "../components";

export const DetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const showId = Number(id);
  const { data: show, isLoading } = useShowDetails(showId);
  const { toggleFavorite, isFavorite } = useFavorites();

  if (isLoading) {
    return <Loader />;
  }

  // ** Virtually impossible to fall into this case
  // ** by the fact that the api is always going to return something on the ID search
  // ** putting it here as a sagefugard for the typing

  if (!show) {
    return (
      <section className="text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Show not found</h1>
        <button
          onClick={() => navigate("/")}
          className="text-blue-600 hover:underline"
        >
          Back to search
        </button>
      </section>
    );
  }

  const favorited = isFavorite(show.id);

  return (
    <section aria-labelledby="show-title" className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb">
        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 hover:underline mb-4 inline-block"
        >
          ← Back to search
        </button>
      </nav>

      <article className="bg-white rounded-lg shadow overflow-hidden mt-4">
        <div className="md:flex">
          <div className="md:w-80 shrink-0 flex items-center bg-white p-4">
            {show.image ? (
              <img
                src={show.image.original}
                alt={`${show.name} poster`}
                className="w-full h-full object-contain rounded-lg"
              />
            ) : (
              <div className="w-full h-96 bg-gray-200 flex items-center justify-center rounded-lg">
                <span className="text-gray-500">No image</span>
              </div>
            )}
          </div>

          <div className="p-6 flex-1">
            <header className="flex justify-between items-start">
              <h1 id="show-title" className="text-3xl font-bold">
                {show.name}
              </h1>
              <button
                onClick={() => toggleFavorite(show)}
                aria-label={
                  favorited
                    ? `Remove ${show.name} from favorites`
                    : `Add ${show.name} to favorites`
                }
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                {favorited ? (
                  <span className="text-red-500 text-2xl">♥</span>
                ) : (
                  <span className="text-gray-400 text-2xl">♡</span>
                )}
              </button>
            </header>

            <dl className="mt-4 space-y-2">
              <div>
                <dt className="inline font-semibold">Rating: </dt>
                <dd className="inline">{show.rating.average ?? "N/A"}</dd>
              </div>
              <div>
                <dt className="inline font-semibold">Genres: </dt>
                <dd className="inline">
                  {show.genres.length > 0 ? show.genres.join(", ") : "N/A"}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold">Status: </dt>
                <dd className="inline">{show.status}</dd>
              </div>
              <div>
                <dt className="inline font-semibold">Schedule: </dt>
                <dd className="inline">
                  {show.schedule.days.length > 0
                    ? `${show.schedule.days.join(", ")} at ${
                        show.schedule.time || "TBA"
                      }`
                    : "N/A"}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold">Network: </dt>
                <dd className="inline">{show.network?.name ?? "N/A"}</dd>
              </div>
              {show.premiered && (
                <div>
                  <dt className="inline font-semibold">Premiered: </dt>
                  <dd className="inline">{show.premiered}</dd>
                </div>
              )}
            </dl>

            {show.summary && (
              <section aria-labelledby="summary-title" className="mt-6">
                <h2 id="summary-title" className="font-semibold text-lg mb-2">
                  Summary
                </h2>
                <div
                  className="text-gray-700"
                  dangerouslySetInnerHTML={{ __html: show.summary }}
                />
              </section>
            )}
          </div>
        </div>
      </article>
    </section>
  );
};
