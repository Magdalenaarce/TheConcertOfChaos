import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Observatory from "./pages/Observatory";
import Tower from "./pages/Tower";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/observatory" element={<Observatory />} />
        <Route path="/tower" element={<Tower />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
