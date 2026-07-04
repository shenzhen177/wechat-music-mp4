import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import Home from "@/pages/Home";
import Editor from "@/pages/Editor";
import ExportPage from "@/pages/ExportPage";
import Compose from "@/pages/Compose";
import DownloadSource from "@/pages/DownloadSource";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/editor" element={<Editor />} />
          <Route path="/export" element={<ExportPage />} />
          <Route path="/compose" element={<Compose />} />
          <Route path="/download" element={<DownloadSource />} />
        </Route>
      </Routes>
    </Router>
  );
}
