// Book.jsx
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import ReactPaginate from "react-paginate";
import { FaBookOpen } from "react-icons/fa";
const API_BASE = "https://app.stanleyonbible.in/api/booklets";
const PAGE_SIZE = 20; // items per page

const Booklet = () => {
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
        console.log("Fetching books from URL:", url);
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
                <h1 className="mb-0 splitTextStyleOne text-capitalize">Booklets</h1>
                <p>All through my ministerial years I have been writing, mostly to edify God’s people. This is in line with my basic calling as a Bible Teacher. Whatever I wrote from 1971 to 2003 was published by the Blessing Youth Mission (BYM) which I led as its CEO for those 33 years. Since my retirement in 2003 from BYM, I am publishing, whatever I write, on my own. Most of my Books and Booklets are available on this website for free downloading. If you need the hard copy of any these books, please contact me at the address on the CONTACT US page.

Be Blessed!</p>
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
  onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
  style={{
    transition: "0.3s ease",
  }}
  className={`btn rounded-pill fw-bold ${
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
                onClick={() => handleLanguageClick(4)}
                className={`btn rounded-pill fw-bold ${language === 4 ? "btn-success" : "btn-primary"}`}
              >
                Tamil
              </button>
              <button
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
  style={{
    transition: "0.3s ease",
  }}
                onClick={() => handleLanguageClick(5)}
                className={`btn rounded-pill fw-bold  ${language === 5 ? "btn-success" : "btn-primary"}`}
              >
                English
              </button>
              <button
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
  style={{
    transition: "0.3s ease",
  }}
                onClick={() => handleLanguageClick(6)}
                className={`btn rounded-pill fw-bold ${language === 6 ? "btn-success" : "btn-primary"}`}
              >
                Other Language
              </button>
            </div>
          </div>

          <div className="col-md-6">
            <div className="d-flex justify-content-end">
              <input
                type="search"
                placeholder="Search booklets..."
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
                  <div>Loading booklets...</div>
                </div>
              )}

              {error && (
                <div className="col-12 text-center py-5 text-danger">
                  <div>{error}</div>
                </div>
              )}

              {!loading && !error && currentItems.length === 0 && (
                <div className="col-12 text-center py-5">
                  <div>No books found.</div>
                </div>
              )}

              {currentItems.map((book, idx) => (
                <div className="col-12" key={book.id ?? idx}>
                  <div className="bg-white tw-rounded-lg p-3 common-shadow-thirteen  bg-hover-app-landing group group-item text-center animation-item tw-transition tw-duration-200 h-100">
                    <div className="row align-items-center group-hover-text-white">
                      <div className="col-md-3 mb-2 text-center ">
                        <img
                          src={book.image   ?? "/assets/images/site/default_book.jpg"}
                          alt={book.name ?? "Book"}
                          className="tw-w-full tw-h-auto"
                          style={{ maxHeight: 180, objectFit: "contain" }}
                        />
                      </div>
                      <div className="col-md-9 text-start d-flex flex-column justify-content-center align-items-center">
                        <h3 className="tw-mb-2">{book.name ??  "Untitled Book"}   </h3>
                     
                        <p><FaBookOpen size={24} /> {book.lang === 4 ? 'Tamil' : book.lang === 5 ? 'English' : 'Others'}</p>
                         
                        
                        <div className="tw-mb-3"
                                dangerouslySetInnerHTML={{ __html: book.details ?? "No description available."  }}>
                        </div> 
                        {/* <div className="btn btn-danger text-white text-center">
                            <a href={book.Pdf ?? "#"}
                            target="_blank"
                            className="text-white"
                            rel="noopener noreferrer">View</a>

                        </div> */}
                        <a href={book.Pdf ?? "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover--translate-y-1 active--translate-y-scale-9 btn button--stroke d-lg-flex d-none align-items-center justify-content-center tw-gap-5 group active--translate-y-2 px-xxl-5 px-xl-4 px-3 tw-py-405 fw-medium rounded-pill btn-main hover-style-one common-shadow-inset-one"
                            data-block="button">
                            <span className="button__flair"></span>
                            <span className="button__label">Read & Download</span>
                        </a>
                        {/* <div className="d-flex gap-2">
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
                        </div> */}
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
                  pageRangeDisplayed={5} // show up to 5 page buttons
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

export default Booklet;
