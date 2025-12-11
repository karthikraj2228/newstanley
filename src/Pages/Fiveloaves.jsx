// Littlefox.jsx
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import ReactPaginate from "react-paginate";
import { FaBookOpen } from "react-icons/fa";

const LOCAL_JSON = "/assets/json/five_loaves_two_fish.json"; // public/assets/json/littlefox.json
const PAGE_SIZE = 20;

const Fiveloaves = () => {
  const [books, setBooks] = useState([]); // loaded list
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [language, setLanguage] = useState(1); // null=all, 1,2 etc.
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  // debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim().toLowerCase());
      setCurrentPage(0);
    }, 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  // reset page when language changes
  useEffect(() => setCurrentPage(0), [language]);

  // fetch local JSON once on mount
  useEffect(() => {
    const fetchLocalJson = async () => {
      setLoading(true);
      setError(null);
      try {
        const resp = await axios.get(LOCAL_JSON);
        console.log("Loaded JSON from", LOCAL_JSON, resp.status);
        const payload = resp.data;
        if (Array.isArray(payload)) setBooks(payload);
        else setBooks(Array.isArray(payload?.data) ? payload.data : []);
      } catch (err) {
        console.error("Failed to load local JSON", err);
        setError("Failed to load Five Loaves & Two Fish from local JSON.");
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };
    fetchLocalJson();
  }, []);

  // filtered by language + search
  const filteredBooks = useMemo(() => {
    let list = books;

    // language filter (explicit null check)
    if (language !== null && language !== undefined) {
      list = list.filter((it) => {
        const langField = it.language ?? it.Language ?? it.lang ?? null;
        // coerce both sides to Number for robust comparison (string "1" -> 1)
        return langField !== null && Number(langField) === Number(language);
      });
    }

    // search filter
    if (!debouncedSearch) return list;
    const q = debouncedSearch;
    return list.filter((b) => {
      const title = (b.title ?? b.name ?? b.BookTitle ?? b.VideoTitle ?? "").toString().toLowerCase();
      const desc = (b.description ?? b.details ?? b.PostDetails ?? b.desc ?? "").toString().toLowerCase();
      return title.includes(q) || desc.includes(q);
    });
  }, [books, language, debouncedSearch]);

  // pagination
  const pageCount = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));
  const offset = currentPage * PAGE_SIZE;
  const currentItems = filteredBooks.slice(offset, offset + PAGE_SIZE);

  const handlePageClick = ({ selected }) => setCurrentPage(selected);
  const handleLanguageClick = (lang) => {
    // pass null for all, otherwise number 1,2...
    setLanguage(lang);
    setSearchTerm("");
    setCurrentPage(0);
  };

  return (
    <div>
      {/* breadcrumb/header */}
      <section className="breadcrumb section-bg-two mb-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h1 className="mb-0 splitTextStyleOne text-capitalize">Five Loaves & Two Fish</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Language buttons + Search */}
      <div className="container mt-4">
        <div className="row g-2 align-items-center">
          <div className="col-md-6">
            <div className="d-flex flex-wrap gap-2 justify-content-start">
              {/* <button
                onClick={() => handleLanguageClick(null)}
                className={`btn rounded-pill fw-bold ${language === null ? "btn-success" : "btn-primary"}`}
              >
                All
              </button> */}

              <button
                onClick={() => handleLanguageClick(1)}
                className={`btn rounded-pill fw-bold ${Number(language) === 1 ? "btn-success" : "btn-primary"}`}
              >
                English
              </button>

              <button
                onClick={() => handleLanguageClick(2)}
                className={`btn rounded-pill fw-bold ${Number(language) === 2 ? "btn-success" : "btn-primary"}`}
              >
                Tamil
              </button>
            </div>
          </div>

          <div className="col-md-6">
            <div className="d-flex justify-content-end">
              <input
                type="search"
                placeholder="Search Five Loaves & Two Fish..."
                className="form-control"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ maxWidth: 360 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="section-bg-two mt-4">
        <div className="container">
          <div className="tw-py-9 tw-px-8">
            <div className="row gy-4">
              {loading && <div className="col-12 text-center py-5">Loading Five Loaves & Two Fish...</div>}
              {error && <div className="col-12 text-center py-5 text-danger">{error}</div>}
              {!loading && !error && currentItems.length === 0 && <div className="col-12 text-center py-5">No Five Loaves & Two Fish found.</div>}

              {currentItems.map((book, idx) => (
                <div className="col-12" key={book.id ?? idx}>
                  <div className="bg-white tw-rounded-lg p-3 common-shadow-thirteen bg-hover-app-landing group group-item text-center animation-item tw-transition tw-duration-200 h-100">
                    <div className="row align-items-center group-hover-text-white">
                      {/* <div className="col-md-12 mb-2 d-flex justify-content-between align-items-center"> */}
                      <div className="col-md-12 mb-2 d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">

                        <p className="mb-0">{offset + idx + 1}. {book.title ?? book.name ?? "No title"} </p>
                        {/* <a
                          href={book.outline ?? book.pdf ?? book.file ?? "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary d-inline-flex align-items-center rounded-pill"
                        > */}
                        <a
  href={book.outline ?? book.pdf ?? book.file ?? "#"}
  target="_blank"
  rel="noopener noreferrer"
  className="btn btn-primary d-inline-flex align-items-center rounded-pill flex-shrink-0 justify-content-center"
>

                          <FaBookOpen className="me-2" />
                          OUTLINES
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="col-12 d-flex justify-content-center mt-4">
                <ReactPaginate
                  previousLabel={"Prev"}
                  nextLabel={"Next"}
                  breakLabel={"..."}
                  pageCount={pageCount}
                  marginPagesDisplayed={1}
                  pageRangeDisplayed={5}
                  onPageChange={handlePageClick}
                  forcePage={currentPage}
                  containerClassName={"pagination"}
                  pageClassName={"page-item"}
                  pageLinkClassName={"page-link"}
                  previousClassName={"page-item"}
                  previousLinkClassName={"page-link"}
                  nextClassName={"page-item"}
                  nextLinkClassName={"page-link"}
                  breakClassName={"page-item"}
                  breakLinkClassName={"page-link"}
                  activeClassName={"active"}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Fiveloaves;
