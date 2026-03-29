import { Routes, Route } from "react-router-dom";
import HomePage from "../views/Home/HomePage";
import ProjectPage from "../views/Project/ProjectPage";
import SocialPage from "../views/Social/SocialPage";
import AllPage from "../views/All/AllPage";
import { context } from "./Context";

export default function Context() {
  return (
    <div className={context}>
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

