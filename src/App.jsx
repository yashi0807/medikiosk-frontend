import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Language from "./pages/Language";
import Registration from "./pages/Registration";
import Consent from "./pages/Consent";
import PatientMode from "./pages/PatientMode";
import History from "./pages/History";
import Documents from "./pages/Documents";
import Summary from "./pages/Summary";
import Done from "./pages/Done";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorReview from "./pages/DoctorReview";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/language" element={<Language />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/consent" element={<Consent />} />
        <Route path="/patient-mode" element={<PatientMode />} />
        <Route path="/history" element={<History />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/summary" element={<Summary />} />
        <Route path="/done" element={<Done />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/doctor/review/:id" element={<DoctorReview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;