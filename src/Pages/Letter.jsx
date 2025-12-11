// Book.jsx
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import ReactPaginate from "react-paginate";
import { FaBookOpen } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";

 
 
const API_BASE = "https://app.stanleyonbible.in/api/myletter";
const PAGE_SIZE = 20; // items per page

const Letter = () => {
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
  const [pageRange, setPageRange] = useState(() =>
    typeof window !== "undefined" ? (window.innerWidth < 576 ? 1 : 5) : 5
  );

  const pageCount = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));
  const offset = currentPage * PAGE_SIZE;
  const currentItems = filteredBooks.slice(offset, offset + PAGE_SIZE);

  const handlePageClick = ({ selected }) => setCurrentPage(selected);

  return (
   <div>
      <section className="breadcrumb section-bg-two mb-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="text-center">
                <h1 className="mb-0 splitTextStyleOne text-capitalize">Letter</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Language buttons + Search */}
      <div className="container mt-4">
        <div className="row g-2 align-items-center">
          <div className="col-md-6">
             
          </div>

          <div className="col-md-6">
            <div className="d-flex justify-content-end">
              <input
                type="search"
                placeholder="Search Letters..."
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
                  <div>Loading Letters...</div>
                </div>
              )}

              {error && (
                <div className="col-12 text-center py-5 text-danger">
                  <div>{error}</div>
                </div>
              )}

              {!loading && !error && currentItems.length === 0 && (
                <div className="col-12 text-center py-5">
                  <div>No Letters found.</div>
                </div>
              )}

              <div className="col-12">
  <div className="row fw-bold border-bottom py-2">
    <div className="col-2  col-md-1">S.No</div>
    <div className="col-3 col-md-2">Date</div>
    <div className="col-4 col-md-6">Title</div>
    <div className="col-3 col-md-3 text-center">View</div>
  </div>
</div>


              {currentItems.map((book, idx) => (
  <div className="col-12" key={book.id ?? idx}>
    <div className="row py-2 border-bottom align-items-center">
      
      {/* S.No */}
      <div className="col-2  col-md-1">
        {offset + idx + 1}
      </div>

      {/* Date */}
      <div className="col-3 col-md-2">
        {book.date ?? "—"}
      </div>

      {/* Title */}
      <div className="col-4 col-md-6">
        {book.name ?? "No Title"}
      </div>

      {/* View button */}
      {/* <div className="col-2 col-md-3 text-center">
         
       <Link to={`/letter-view?src=${encodeURIComponent(book.file)}`}
  className="btn btn-primary p-2 rounded-pill d-inline-flex align-items-center"
>
  <FaBookOpen className="me-2" />
  View
</Link>
      </div> */}
       <div className="col-3 col-md-3 text-center">
        <Link
          to={`/letter-view?src=${encodeURIComponent(book.file)}`}
          className="
            btn btn-primary p-2 px-3 rounded-pill
            d-inline-flex align-items-center justify-content-center
            text-nowrap
          "
        >
          {/* <FaBookOpen className="me-2" /> */}
          View
        </Link>
      </div>

    </div>
  </div>
))}


              {/* react-paginate */}
              <div className="col-12 d-flex justify-content-center mt-4 p-0">
                <ReactPaginate
                  previousLabel={"<"}
                  nextLabel={">"}
                  breakLabel={"..."}
                  pageCount={pageCount}
                  marginPagesDisplayed={1}
                  pageRangeDisplayed={pageRange}     // show up to 5 page buttons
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

export default Letter;
