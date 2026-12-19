import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BrandProvider } from "./BrandContext";
import Layout from "./Layout";
import Home from "./pages/Home";
import ServiceDetail from "./pages/ServiceDetail";
import Portfolio from "./pages/Portfolio";
import Financing from "./pages/Financing";
import Locations from "./pages/Locations";
import Book from "./pages/Book";
import MatrixDemo from "./matrix/MatrixDemo";
import MatrixProposal from "./matrix/MatrixProposal";

function UsRoofingScope() {
  return (
    <BrandProvider>
      <Layout />
    </BrandProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Isolated Matrix Building Waterproofing routes — outside US roofing BrandProvider & Layout */}
        <Route path="matrix" element={<MatrixDemo />} />
        <Route path="demo/matrix" element={<MatrixDemo />} />
        <Route path="matrix/proposal" element={<MatrixProposal />} />
        <Route path="proposal/matrix" element={<MatrixProposal />} />

        <Route element={<UsRoofingScope />}>
          <Route index element={<Home />} />
          <Route path="services/:serviceId" element={<ServiceDetail />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="financing" element={<Financing />} />
          <Route path="locations" element={<Locations />} />
          <Route path="book" element={<Book />} />
          <Route path=":slug" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
