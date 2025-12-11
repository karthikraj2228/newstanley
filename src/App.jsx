import React from "react";
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout";
import Home from "./pages/Home";
import Autobiography from "./Pages/Autobiography";
import Contact from "./Pages/contact";
import Book from "./Pages/Book";
import Booklet from "./Pages/Booklet";
import Article from "./Pages/Article";
import Audio from "./Pages/Audio";
import Video from "./Pages/video";
import Littlefox from "./Pages/Littlefox";
import Fiveloaves from "./Pages/fiveloaves";
import Bibletresaure from "./Pages/Bibletresaure";
import Biblepearls from "./Pages/Biblepearls";
import Devotional from "./Pages/Devotional";
import Letter from "./Pages/Letter";
import LetterViewer from "./Pages/LetterViewer";
import Answer from "./Pages/Answer";
import Audio_ind from "./Pages/Audio_ind";
import Whatisstand from "./Pages/Whatisstand";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="Autobiography" element={<Autobiography />} />
          <Route path="contact" element={<Contact />} />
          <Route path="book" element={<Book />} />
          <Route path="booklet" element={<Booklet />} />
          <Route path="article" element={<Article />} />
          <Route path="audio" element={<Audio />} />
          <Route path="audio_ind" element={<Audio_ind />} />
          <Route path="video" element={<Video />} />
          <Route path="littlefox" element={<Littlefox />} />
          <Route path="fiveloaves" element={<Fiveloaves />} />
          <Route path="bibletresaure" element={<Bibletresaure />} />
          <Route path="biblepearls" element={<Biblepearls />} />
          <Route path="devotional" element={<Devotional />} />
          <Route path="letter" element={<Letter />} />
          <Route path="/letter-view" element={<LetterViewer />} />
          <Route path="answer" element={<Answer />} />
 
          <Route path="Whatisstand" element={<Whatisstand />} />
        </Route>
      </Routes>
    </Router>
  );
}
