import React, { useEffect, useState } from "react";
import "./loader.css";

export default function Loader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHide(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`typing-loader-wrapper ${hide ? "loader-hide" : "loader-show"}`}>
      <div className="preloader">
        <div className="cssload-loading"><i></i><i></i><i></i><i></i></div>
      </div>
    </div>
  );
}
