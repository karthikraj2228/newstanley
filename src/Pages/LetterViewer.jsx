import { useSearchParams } from "react-router-dom";
import React from "react";
const LetterViewer = () => {
  const [searchParams] = useSearchParams();
  const src = searchParams.get("src"); // full URL

  return (
    
    <div className="container py-4">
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

<section className="section-bg-two mt-4">
        <div className="container">
          <div className="tw-py-9 tw-px-8">
            <div className="row gy-4">
                 <h3 className="mb-3">Letter Viewer</h3>
              {src ? (
          <iframe
            src={src}
            style={{
              width: "100%",
               height: "100vh",
              border: "none",
              borderRadius: "10px"
            }}
            title="Letter Viewer"
          />
        ) : (
          <p className="text-danger">Invalid file link.</p>
        )}

               
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default LetterViewer;
