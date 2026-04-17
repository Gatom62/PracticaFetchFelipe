import React from "react";

const RickAndMortyCard = ({ character }) => {
  return (
    <article
      tabIndex={0}
      className="group mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-white/40 bg-white/65 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex h-72 items-center justify-center bg-slate-200">
        <img
          className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
          src={character.image}
          alt={character.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src =
              "https://via.placeholder.com/420x420?text=Imagen+no+disponible";
          }}
        />
      </div>
      <div className="space-y-3 p-4 text-left">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl font-semibold leading-tight text-gray-900">
            {character.name}
          </h2>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-sm 
            ${
              character.status === "Alive"
                ? "bg-green-100 text-green-800"
                : character.status === "Dead"
                  ? "bg-red-100 text-red-800"
                  : "bg-gray-100 text-gray-800"
            }`}
          >
            {character.status}
          </span>
        </div>

        <div className="grid gap-2 text-sm text-slate-600">
          <p className="rounded-full bg-slate-100/75 px-3 py-2">
            <span className="font-bold text-slate-800">Species:</span>{" "}
            {character.species}
          </p>
          <p className="rounded-full bg-slate-100/75 px-3 py-2">
            <span className="font-bold text-slate-800">Gender:</span>{" "}
            {character.gender}
          </p>
          <p className="rounded-full bg-slate-100/75 px-3 py-2">
            <span className="font-bold text-slate-800">Origin:</span>{" "}
            {character.origin?.name}
          </p>
          <p className="rounded-full bg-slate-100/75 px-3 py-2">
            <span className="font-bold text-slate-800">Location:</span>{" "}
            {character.location?.name}
          </p>
        </div>
      </div>
    </article>
  );
};

export default RickAndMortyCard;
