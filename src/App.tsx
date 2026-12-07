import Navbar from "@/components/navbar";
import Home from "@/components/home";
import { CometCardDemo } from "@/components/card";
import About from "@/components/about";
import Footer from "@/components/footer";
import InteractiveCursor from "./components/cursor";
import { TextFlippingBoardDemo } from "./components/text-flipping";
import POForm from "./components/form";
import { ArticlePage } from "./components/ui/modals-article";
import POClosedPage from "./components/po-closed";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [loading, setLoading] = useState(true);
  const isDirectSubPage =
    window.location.pathname === "/po" ||
    window.location.pathname === "/po-closed" ||
    window.location.pathname.startsWith("/collection");

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      setLoading(false);
    }, 20000);

    if (isDirectSubPage) {
      setLoading(false);
      return;
    }

    const handleContinue = () => {
      setLoading(false);
    };

    window.addEventListener("click", handleContinue);
    window.addEventListener("wheel", handleContinue);
    window.addEventListener("touchmove", handleContinue);
    window.addEventListener("touchstart", handleContinue);

    return () => {
      clearTimeout(timer);

      window.removeEventListener("click", handleContinue);
      window.removeEventListener("wheel", handleContinue);
      window.removeEventListener("touchmove", handleContinue);
      window.removeEventListener("touchstart", handleContinue);
    };
  }, [loading, isDirectSubPage]);

  return (
    <BrowserRouter>
      <div>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="min-h-screen flex items-center justify-center bg-black">
              <TextFlippingBoardDemo />
            </div>
          </motion.div>
        )}

        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Routes>

              {/* HOME */}
              <Route
                path="/"
                element={
                  <div className="min-h-screen bg-black">
                    <Navbar />
                    <InteractiveCursor />

                    <div className="w-full">
                      <Home />
                      <About />
                      <CometCardDemo />
                      <Footer />
                    </div>
                  </div>
                }
              />

              {/* COLLECTION DETAIL PAGE */}
              <Route
                path="/collection/:id"
                element={<ArticlePage />}
              />

              {/* PO CLOSED NOTICE */}
              <Route
                path="/po-closed"
                element={<POClosedPage />}
              />

              {/* PO FORM */}
              <Route
                path="/po"
                element={
                  <div className="min-h-screen bg-black">
                    <div className="w-full">
                      <POForm />
                    </div>
                  </div>
                }
              />

            </Routes>
          </motion.div>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;
