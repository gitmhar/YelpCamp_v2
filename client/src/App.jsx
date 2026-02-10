import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import { ThemeProvider } from "@emotion/react";
import CssBaseline from "@mui/material/CssBaseline";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import CampgroundIndex from "./pages/campground/CampgroundIndex";
import CampgroundShow from "./pages/campground/CampgroundShow";
import NewCampground from "./pages/campground/NewCampground";
import CampgroundEdit from "./pages/campground/CampgroundEdit";
import Registration from "./pages/user/Registration";
import Login from "./pages/user/Login";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <main>
      <BrowserRouter>
        <CssBaseline />
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            {/* Authentication */}
            <Route path="/registration" element={<Registration />} />
            <Route path="/login" element={<Login />} />
            {/* Campgrounds Pages*/}
            <Route path="campgrounds" element={<CampgroundIndex />} />
            <Route path="/campgrounds/:id" element={<CampgroundShow />} />
            <Route path="new-campgrounds" element={<NewCampground />} />
            <Route path="/campgrounds/:id/edit" element={<CampgroundEdit />} />

            {/* Catch-all route for 404 errors! */}
            <Route path="/not-found" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </main>
  );
}

export default App;
