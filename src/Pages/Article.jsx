// Book.jsx
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import ReactPaginate from "react-paginate";
import { FaBookOpen } from "react-icons/fa";
const API_BASE = "https://app.stanleyonbible.in/api/general_articles";
const PAGE_SIZE = 20; // items per page

const Article = () => {
  const [books, setBooks] = useState([]); // full list returned from server (for selected language)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // UI state
  const [language, setLanguage] = useState(null); // null = all, 1 = Tamil, 2 = English, 3 = Other
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0); // react-paginate uses 0-based index

  // Debounce search input (300ms)
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim().toLowerCase());
      setCurrentPage(0); // reset to first page when search changes
    }, 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  // Reset page when language changes
  useEffect(() => {
    setCurrentPage(0);
  }, [language]);

  // Fetch books when component mounts or language changes
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);

      try {
        let url = API_BASE;
        if (language) {
          url += `?Language=${language}`;
        }
        const resp = await axios.get(url);
        console.log("Fetched books:", resp.data);

        // handle common shapes
        const payload = resp.data && (resp.data.data ?? resp.data);
        if (Array.isArray(payload)) {
          setBooks(payload);
        } else {
          const extracted = resp.data?.data ?? [];
          setBooks(Array.isArray(extracted) ? extracted : []);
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
      const title = (b.title ?? b.name ?? b.BookTitle ?? "").toString().toLowerCase();
      const desc = (b.description ?? b.details ?? b.desc ?? "").toString().toLowerCase();
      return title.includes(q) || desc.includes(q);
    });
  }, [books, debouncedSearch]);

  // Pagination calculations
  const pageCount = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));
  const offset = currentPage * PAGE_SIZE;
  const currentItems = filteredBooks.slice(offset, offset + PAGE_SIZE);

  const handlePageClick = ({ selected }) => {
    setCurrentPage(selected);
    // window.scrollTo({ top: 0, behavior: "smooth" }); // optional: scroll top on page change
  };

  // Handler: language change (null = all)
  const handleLanguageClick = (lang) => {
    setLanguage(lang);
    setSearchTerm("");
    setCurrentPage(0);
  };
// Pagination
  const [pageRange, setPageRange] = useState(() =>
    typeof window !== "undefined" ? (window.innerWidth < 576 ? 1 : 5) : 5
  );
//   const getDownloadUrl = (book) => {
//     return book.download_url ?? book.FilePath ?? book.file ?? book.file_url ?? book.url ?? "";
//   };

  return (
    <div>
      <section className="breadcrumb section-bg-two mb-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="text-center">
                <h1 className="mb-0 splitTextStyleOne text-capitalize">Article</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Language buttons + Search */}
      <div className="container mt-4">
        <div className="row g-2 align-items-center">
          <div className="col-md-6 ">
            <div className="d-flex flex-wrap gap-2 justify-content-start">
             
              <button
  onClick={() => handleLanguageClick(null)}
  onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
  style={{
    transition: "0.3s ease",
  }}
  className={`btn rounded-pill fw-bold pt-2 pb-2 ps-3 pe-3 ${
    language === null ? "btn-success" : "btn-primary"
  }`}
>
  All
</button>

              <button
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
  style={{
    transition: "0.3s ease",
  }}
                onClick={() => handleLanguageClick(1)}
                className={`btn rounded-pill fw-bold pt-2 pb-2 ps-3 pe-3 ${language === 1 ? "btn-success" : "btn-primary"}`}
              >
                Tamil
              </button>
              <button
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
  style={{
    transition: "0.3s ease",
  }}
                onClick={() => handleLanguageClick(2)}
                className={`btn rounded-pill fw-bold pt-2 pb-2 ps-3 pe-3  ${language === 2 ? "btn-success" : "btn-primary"}`}
              >
                English
              </button>
              <button
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
  style={{
    transition: "0.3s ease",
  }}
                onClick={() => handleLanguageClick(3)}
                className={`btn rounded-pill fw-bold pt-2 pb-2 ps-3 pe-3 ${language === 3 ? "btn-success" : "btn-primary"}`}
              >
                Other Language
              </button>
            </div>
          </div>

          <div className="col-md-6">
            <div className="d-flex justify-content-end">
              <input
                type="search"
                placeholder="Search Articles..."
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
                  <div>Loading Articles...</div>
                </div>
              )}

              {error && (
                <div className="col-12 text-center py-5 text-danger">
                  <div>{error}</div>
                </div>
              )}

              {!loading && !error && currentItems.length === 0 && (
                <div className="col-12 text-center py-5">
                  <div>No Articles found.</div>
                </div>
              )}

             {currentItems.map((book, idx) => (
  <div className="col-12" key={book.id ?? idx}>
    <div className="bg-white tw-rounded-lg p-3 common-shadow-thirteen bg-hover-app-landing group group-item text-center animation-item tw-transition tw-duration-200 h-100">
      <div className="row align-items-center group-hover-text-white">
        
        <div
          className="
            col-md-12 mb-2
            d-flex
            flex-column flex-md-row
            justify-content-between
            align-items-center
            text-center text-md-start
            gap-2
          "
        >
          <p className="mb-0">
            {idx + 1}. {book.name ?? 'name'}
          </p>

          <a
            href={book.pdf ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="
              hover--translate-y-1 active--translate-y-scale-9
              btn button--stroke
              d-flex align-items-center justify-content-center
              tw-gap-5 group active--translate-y-2
              px-3 py-2 px-md-4 py-md-3 px-lg-5 py-lg-3
              fw-medium rounded-pill
              btn-main hover-style-one
              common-shadow-inset-one
              text-nowrap
            "
          >
            <span className="button__flair"></span>
            <span className="button__label">Read & Download</span>
          </a>

        </div>

      </div>
    </div>
  </div>
))}


              {/* react-paginate */}
              <div className="col-12 d-flex justify-content-center mt-4">
                <ReactPaginate
                  previousLabel={"Prev"}
                  nextLabel={"Next"}
                  breakLabel={"..."}
                  pageCount={pageCount}
                  marginPagesDisplayed={1}
                  pageRangeDisplayed={pageRange} // show up to 5 page buttons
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

export default Article;
