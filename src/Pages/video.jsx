// Book.jsx
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import ReactPaginate from "react-paginate";
import { FaBookOpen } from "react-icons/fa";
 
const API_BASE = "https://app.stanleyonbible.in/api/video";
const PAGE_SIZE = 20; // items per page

const Video = () => {
  const [books, setBooks] = useState([]); // full list
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0); // 0-based index

  // Debounce search (300ms)
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim().toLowerCase());
      setCurrentPage(0);
    }, 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  // Fetch
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const resp = await axios.get(API_BASE);
        const payload = resp.data && (resp.data.data ?? resp.data);
        setBooks(Array.isArray(payload) ? payload : []);
        console.log("Fetched books:", payload);
      } catch (err) {
        console.error("Fetch books error", err);
        setError("Failed to load videos. Please check network or API.");
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  // Filter: include VideoTitle and PostDetails keys (and fallbacks)
  const filteredBooks = useMemo(() => {
    if (!debouncedSearch) return books;
    const q = debouncedSearch;
    return books.filter((b) => {
      const title = (
        b.title ??
        b.name ??
        b.BookTitle ??
        b.VideoTitle ?? ""
      ).toString().toLowerCase();
      const desc = (
        b.description ??
        b.details ??
        b.desc ??
        b.PostDetails ??
        ""
      ).toString().toLowerCase();
      return title.includes(q) || desc.includes(q);
    });
  }, [books, debouncedSearch]);

  // Pagination
  const pageCount = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));
  const offset = currentPage * PAGE_SIZE;
  const currentItems = filteredBooks.slice(offset, offset + PAGE_SIZE);

  const handlePageClick = ({ selected }) => setCurrentPage(selected);

  return (
    <div>
      <section className="breadcrumb section-bg-two mb-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h1 className="mb-0 splitTextStyleOne text-capitalize">Videos</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <div className="container mt-4">
        <div className="row g-2 align-items-end">
          <div className="col-md-12">
            <div className="d-flex justify-content-end">
              <input
                type="search"
                placeholder="Search Video..."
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
            <div className="row gy-4 align-items-stretch">
              {loading && (
                <div className="col-12 text-center py-5">
                  <div>Loading Videos...</div>
                </div>
              )}

              {error && (
                <div className="col-12 text-center py-5 text-danger">
                  <div>{error}</div>
                </div>
              )}

              {!loading && !error && currentItems.length === 0 && (
                <div className="col-12 text-center py-5">
                  <div>No Videos found.</div>
                </div>
              )}

              {/* cards: use col-md-4 d-flex so cards stretch */}
              {currentItems.map((book, idx) => (
                <div
                  className="col-md-4 mb-3 d-flex"
                  key={book.id ?? idx}
                >
                  <div className="card w-100 h-100 d-flex flex-column">
                    {/* image - full width */}
                    <img
                      src={book.image ?? "/assets/images/site/default_book.jpg"}
                      alt={book.name ?? "Video"}
                      className="card-img-top"
                      style={{
                        width: "100%",
                        height: 180,
                        objectFit: "cover",
                      }}
                    />

                    <div className="card-body d-flex flex-column">
                      {/* Serial number overall (optional) */}
                      <h5 className="card-title mb-2">
                        {offset + idx + 1}. {book.VideoTitle ?? book.title ?? "No Title"}
                      </h5>

                    <div
  className="card-text mb-3 desc-box"
  dangerouslySetInnerHTML={{
    __html: book.PostDetails || "No description available.",
  }}
/>


                      {/* push button to bottom */}
                      <div className="mt-auto">
                        <a
                          href={book.VideoURL ?? "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-main d-inline-flex align-items-center justify-content-center rounded-pill"
                        >
                          <FaBookOpen className="me-2" />
                          Watch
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

export default Video;
