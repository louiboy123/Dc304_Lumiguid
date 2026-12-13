"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      onClick={() => setIsFavorite((favorite) => !favorite)}
      className="mt-4 rounded border px-3 py-2"
    >
      {isFavorite ? "Favorited" : "Favorite"}
    </button>
  );
}
