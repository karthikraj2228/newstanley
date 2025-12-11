// Book.jsx
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";

const API_BASE = "https://app.stanleyonbible.in/api/books";
const PAGE_SIZE = 6; // number of items to show per "page" on Load More

const Book = () => {
  const [books, setBooks] = useState([]); // full list returned from server (for selected language)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // UI state
  const [language, setLanguage] = useState(null); // null = all, 1 = Tamil, 2 = English, 3 = Other
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Debounce search input (300ms)
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm.trim().toLowerCase()), 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  // Fetch books when component mounts or language changes
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      setVisibleCount(PAGE_SIZE);

      try {
        // Build URL with language param when selected
        let url = API_BASE;
        if (language) {
          // API expects ?Language=1 (1,2,3)
          url += `?Language=${language}`;
        }

        const resp = await axios.get(url);
        // Inspect response shape — adjust if payload wrapper exists (e.g., resp.data.data)
        const payload = resp.data && (resp.data.data ?? resp.data); // try common shapes
        // assume payload is an array of book objects
        if (!Array.isArray(payload)) {
          // if API returns object with pagination etc, extract relevant array
          // e.g., { data: [...], meta: {...} }
          const extracted = resp.data?.data ?? [];
          setBooks(Array.isArray(extracted) ? extracted : []);
        } else {
          setBooks(payload);
        }
      } catch (err) {
        console.error("Fetch books error", err);
        setError("Failed to load books. Please check network or API.");
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [language]);

  // Client-side filtered list: filter by debounced search term
  const filteredBooks = useMemo(() => {
    if (!debouncedSearch) return books;
    const q = debouncedSearch;
    return books.filter((b) => {
      // Try common fields: title, name, description
      const s =
        (b.title ?? b.name ?? b.BookTitle ?? "")
          .toString()
          .toLowerCase() +
        " " +
        (b.description ?? b.desc ?? b.BookDescription ?? "").toString().toLowerCase();
      return s.includes(q);
    });
  }, [books, debouncedSearch]);

  // Visible page (simple Load more)
  const visibleBooks = filteredBooks.slice(0, visibleCount);

  // Handler: language change (null = all)
  const handleLanguageClick = (lang) => {
    // lang may be null or 1/2/3
    setLanguage(lang);
    setSearchTerm("");
    // visibleCount reset handled in useEffect when fetching
  };

  // Download click: attempt to use fields like download_url, FilePath, or File
  const getDownloadUrl = (book) => {
    // adjust to the actual key your API returns
    return book.download_url ?? book.FilePath ?? book.file ?? book.file_url ?? "";
  };

  return (
    <div>
      <section className="breadcrumb section-bg-two mb-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="text-center">
                <h1 className="mb-0 splitTextStyleOne text-capitalize">Books</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Language buttons + Search */}
      <div className="container mt-4">
        <div className="row g-2 align-items-center">
          <div className="col-md-6">
            <div className="d-flex flex-wrap gap-2 justify-content-start">
              <button
                onClick={() => handleLanguageClick(null)}
                className={`btn ${language === null ? "btn-success" : "btn-primary"}`}
              >
                All
              </button>
              <button
                onClick={() => handleLanguageClick(1)}
                className={`btn ${language === 1 ? "btn-success" : "btn-primary"}`}
              >
                Tamil
              </button>
              <button
                onClick={() => handleLanguageClick(2)}
                className={`btn ${language === 2 ? "btn-success" : "btn-primary"}`}
              >
                English
              </button>
              <button
                onClick={() => handleLanguageClick(3)}
                className={`btn ${language === 3 ? "btn-success" : "btn-primary"}`}
              >
                Other Language
              </button>
            </div>
          </div>

          <div className="col-md-6">
            <div className="d-flex justify-content-end">
              <input
                type="search"
                placeholder="Search books..."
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
              {loading && (
                <div className="col-12 text-center py-5">
                  <div>Loading books...</div>
                </div>
              )}

              {error && (
                <div className="col-12 text-center py-5 text-danger">
                  <div>{error}</div>
                </div>
              )}

              {!loading && !error && visibleBooks.length === 0 && (
                <div className="col-12 text-center py-5">
                  <div>No books found.</div>
                </div>
              )}

              {visibleBooks.map((book, idx) => (
                <div className="col-12" key={book.id ?? idx}>
                  <div className="bg-white tw-rounded-lg tw-py-15 tw-px-5 common-shadow-thirteen bg-hover-app-landing group group-item text-center animation-item tw-transition tw-duration-200 h-100">
                    <div className="row align-items-center">
                      <div className="col-md-4 text-center">
                        {/* adjust image field name */}
                        <img
                          src={book.image ?? book.Thumbnail ?? "/assets/images/books/book1.jpg"}
                          alt={book.name ?? "Book"}
                          className="tw-w-full tw-h-auto"
                          style={{ maxHeight: 180, objectFit: "contain" }}
                        />
                      </div>
                      <div className="col-md-8 text-start group-hover-text-white">
                        <h3 className="tw-mb-2">{book.name ?? book.name ?? "Untitled Book"}</h3>
                        <p className="tw-mb-3">
                          {book.details ??
                            book.details ??
                            book.details ??
                            "No description available."}
                        </p>
                        <div className="d-flex gap-2">
                          {/* If API gives a direct download/file path, use it. Otherwise modify as needed */}
                          {getDownloadUrl(book) ? (
                            <a
                              href={getDownloadUrl(book)}
                              className="btn btn-primary"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Download
                            </a>
                          ) : (
                            <a
                              href={book.url ?? "#"}
                              className="btn btn-outline-primary"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View
                            </a>
                          )}

                          {/* Example additional action */}
                          {book.price && <div className="btn btn-light">₹ {book.price}</div>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Load more */}
              {!loading && filteredBooks.length > visibleCount && (
                <div className="col-12 text-center mt-4">
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
                  >
                    Load more
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Book;
