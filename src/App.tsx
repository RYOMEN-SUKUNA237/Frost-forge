import { Routes, Route } from "react-router-dom";
import { Navbar, Footer } from "./components/Layout";
import LandingPage from "./pages/LandingPage";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={
          <>
            <Navbar />
            <main className="flex-grow">
              <LandingPage />
            </main>
            <Footer />
          </>
        } />
      </Routes>
    </div>
  );
}
