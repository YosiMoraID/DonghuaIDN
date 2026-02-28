import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import BookmarksPage from "@/react-app/pages/Bookmarks";
import BrowsePage from "@/react-app/pages/Browse";
import SearchPage from "@/react-app/pages/Search";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/bookmarks" element={<BookmarksPage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/genre/:genre" element={<BrowsePage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </Router>
  );
}
