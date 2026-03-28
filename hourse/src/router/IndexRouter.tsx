import { HashRouter, Route, Routes } from "react-router-dom";
import MainPage from "../views/MainPage";

export default function IndexRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/*" element={<MainPage />} />
      </Routes>
    </HashRouter>
  );
}
