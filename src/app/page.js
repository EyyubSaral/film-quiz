"use client";
import { useState } from "react";

export default function Home() {
  const [filmArr, setFilmArr] = useState([]);
  const [name, setName] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setFilmArr((prev) => [...prev, { name, year, genre, time }]);
    setName("");
    setYear("");
    setGenre("");
    setTime("");
  };

  const handleDelete = (index) => {
    const filteredFilms = filmArr.filter((_,i) => i !== index);
    setFilmArr(filteredFilms);
  };

  return (
    <div className="min-h-screen bg-amber-100 flex flex-col items-center py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-6 flex flex-col gap-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Add Film
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="name" className="text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Name"
              className="bg-gray-200 rounded px-3 py-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="year" className="text-sm font-medium text-gray-700">
              Year
            </label>
            <input
              type="number"
              id="year"
              placeholder="Year"
              className="bg-gray-200 rounded px-3 py-2"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="genre"
              className="text-sm font-medium text-gray-700"
            >
              Genre
            </label>
            <input
              type="text"
              id="genre"
              placeholder="Genre"
              className="bg-gray-200 rounded px-3 py-2"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="time" className="text-sm font-medium text-gray-700">
              Time
            </label>
            <input
              type="number"
              id="time"
              placeholder="Time"
              className="bg-gray-200 rounded px-3 py-2"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded mt-4"
        >
          Add
        </button>
      </form>

      <div className="mt-8 w-full max-w-2xl space-y-4">
        {filmArr.map((film, index) => (
          <div
            key={index}
            className="bg-white rounded shadow-md p-4 flex flex-col md:flex-row justify-between items-start md:items-center"
          >
            <div className="text-gray-800">
              <strong>{film.name}</strong> ({film.year})<br />
              <span className="text-sm text-gray-600">
                {film.genre} - {film.time} mins
              </span>
            </div>

            <button
              onClick={() => handleDelete(index)}
              className="bg-red-500 rounded p-1 active:scale-95 hover:scale-105"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
