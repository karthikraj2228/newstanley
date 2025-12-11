import React, { useState } from "react";
import Christianlife from "../Answerpage/Christianlife";
import Christiandoctrine from "../Answerpage/Christiandoctrine";
import Sociallife from "../Answerpage/Sociallife";
import Christian_Ministry from "../Answerpage/Christian_Ministry";
import Marriage from "../Answerpage/Marriage";
import HolySpirt from "../Answerpage/HolySpirt";
import TheChruch from "../Answerpage/TheChruch";

const Answer = () => {
  const [activeTab, setActiveTab] = useState("christianlife");

  return (
    <div id="smooth-content">
      <section className="breadcrumb section-bg-two mb-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h1 className="mb-0 splitTextStyleOne text-capitalize">Answer</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="privacy-policy py-120">
        <div className="container">
          <div className="row gy-5">
            {/* LEFT SIDE TABS */}
            <div className="col-md-4">
              <div className="tw-py-13 tw-px-7 bg-neutral-100">
                {/* 👇 THIS WRAPPER BRINGS BACK YOUR BLUE ACTIVE STYLE */}
                <div
                  className="nav flex-column nav-pills active-bg-white-border-primary"
                  id="v-pills-tab"
                  role="tablist"
                  aria-orientation="vertical"
                >
                  <button
                    className={`nav-link tw-px-8 tw-py-5 w-100 tw-rounded-md fw-semibold text-start 
                      ${activeTab === "christianlife" ? "active" : ""}`}
                    onClick={() => setActiveTab("christianlife")}
                  >
                    CHRISTIAN LIFE
                  </button>

                  <button
                    className={`nav-link tw-px-8 tw-py-5 w-100 tw-rounded-md fw-semibold text-start
                      ${activeTab === "christiandoctrine" ? "active" : ""}`}
                    onClick={() => setActiveTab("christiandoctrine")}
                  >
                    CHRISTIAN DOCTRINE
                  </button>

                  <button
                    className={`nav-link tw-px-8 tw-py-5 w-100 tw-rounded-md fw-semibold text-start
                      ${activeTab === "holyspirit" ? "active" : ""}`}
                    onClick={() => setActiveTab("holyspirit")}
                  >
                    HOLY SPIRIT & GIFTS
                  </button>

                  <button
                    className={`nav-link tw-px-8 tw-py-5 w-100 tw-rounded-md fw-semibold text-start
                      ${activeTab === "church" ? "active" : ""}`}
                    onClick={() => setActiveTab("church")}
                  >
                    THE CHURCH
                  </button>

                  <button
                    className={`nav-link tw-px-8 tw-py-5 w-100 tw-rounded-md fw-semibold text-start
                      ${activeTab === "ministry" ? "active" : ""}`}
                    onClick={() => setActiveTab("ministry")}
                  >
                    CHRISTIAN MINISTRY
                  </button>

                  <button
                    className={`nav-link tw-px-8 tw-py-5 w-100 tw-rounded-md fw-semibold text-start
                      ${activeTab === "marriage" ? "active" : ""}`}
                    onClick={() => setActiveTab("marriage")}
                  >
                    MARRIAGE
                  </button>

                  <button
                    className={`nav-link tw-px-8 tw-py-5 w-100 tw-rounded-md fw-semibold text-start
                      ${activeTab === "sociallife" ? "active" : ""}`}
                    onClick={() => setActiveTab("sociallife")}
                  >
                    SOCIAL LIFE
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE CONTENT */}
            <div className="col-md-8  ">
              {activeTab === "christianlife" && <Christianlife />}
              {activeTab === "christiandoctrine" && <Christiandoctrine />}
              {activeTab === "holyspirit" && <HolySpirt />}
              {activeTab === "church" && <TheChruch />}
              {activeTab === "ministry" && <Christian_Ministry />}
              {activeTab === "marriage" && <Marriage />}
              {activeTab === "sociallife" && <Sociallife />}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Answer;
