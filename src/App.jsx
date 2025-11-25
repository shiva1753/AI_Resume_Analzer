import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./components/homepage";
import FeaturesSection from "./components/FeaturesSection";
import StepsSection from "./components/StepsSection";
import WhyChooseResumeLens from "./components/WhyChooseResumeLens";
import UploadResume from "./components/UploadResume";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import ResumeReport from "./components/ResumeReport";

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Landing Page */}
        <Route
          path="/"
          element={
            <>
              <HomePage />
              <FeaturesSection />
              <StepsSection />
              <WhyChooseResumeLens />
              <UploadResume />
              <FAQ />
              <Footer />
            </>
          }
        />

        {/* Report Page Route */}
        <Route path="/report" element={<ResumeReport />} />
      </Routes>
    </Router>
  );
}

export default App;
