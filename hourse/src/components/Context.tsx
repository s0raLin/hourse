import { Routes, Route } from "react-router-dom";
import HomePage from "../views/HomePage";
import ProjectPage from "../views/ProjectPage";
import SocialPage from "../views/SocialPage";
import AllPage from "../views/AllPage";

export default function Context() {
  return (
    <div className="flex flex-col h-full gap-4 p-4 rounded-lg bg-base-200">
      <Routes>
        <Route path="/home" element={<HomePage />} />
        <Route path="/project" element={<ProjectPage />} />
        <Route path="/social" element={<SocialPage />} />
        <Route path="/all" element={<AllPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </div>
  );
}
