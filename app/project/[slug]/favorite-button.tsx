"use client";

<<<<<<< HEAD:app/project/[lay]/favorite-button.tsx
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
=======

import { useState } from "react";

export default function FavoriteButton() {
    const [isFavorited, setIsFavorited] = useState(false);

    return (
        <button
            type="button"
            className="mt-4 rounded border px-3 py-2"
            onClick={() => setIsFavorited((favorited) => !favorited)}
        >
            {isFavorited ? "Favorited" : "Add to favorites"}
        </button>
    );
>>>>>>> 864ac7ba4096e5c0bb73aa8d0d5ae570f6f79802:app/project/[slug]/favorite-button.tsx
}
