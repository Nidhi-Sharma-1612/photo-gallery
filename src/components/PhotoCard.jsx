export default function PhotoCard({ photo, favourites, dispatch }) {
  const isFavourite = favourites.includes(photo.id);

  return (
    <div className="bg-white shadow rounded overflow-hidden">
      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-48 object-cover"
      />

      <div className="flex justify-between items-center p-3">
        <p className="font-medium">{photo.author}</p>

        <button
          onClick={() =>
            dispatch({
              type: "TOGGLE_FAVOURITE",
              payload: photo.id,
            })
          }
          className="text-xl"
        >
          {isFavourite ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}
