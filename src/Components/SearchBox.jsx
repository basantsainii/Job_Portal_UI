import { useNavigate, useSearchParams } from "react-router-dom";
import React from "react";

function SearchBox({ SetClass, searchButton }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const query = params.get("q") || "";

  function submit(event) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("q").trim();
    navigate(
      value
        ? "/search-job?" + new URLSearchParams({ q: value })
        : "/search-job",
    );
  }

  return (
    <>
      <form
        role="search"
        onSubmit={submit}
        className={`${SetClass ? SetClass : "mt-5 p-2 px-4 w-full max-w-md mx-auto md:mx-0 shadow-md rounded-full bg-white "} flex items-center`}
      >
        <i className="fa-solid fa-magnifying-glass text-gray-500"></i>
        <input
          type="search"
          name="q"
          key={query}
          defaultValue={query}
          aria-label="Search jobs"
          className="min-w-0 flex-grow px-2 text-sm md:text-base bg-inherit"
          placeholder="Search by Skills, Company, or Job Title"
        />
        <input
          type="submit"
          value="Search"
          className={`bg-yellow-500 text-white font-medium rounded-full px-2 py-1 text-xs sm:text-sm hover:scale-105 transition ${searchButton ? searchButton : ""}`}
        />
      </form>
    </>
  );
}

export default SearchBox;
