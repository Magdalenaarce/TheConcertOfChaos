import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Observatory from "./pages/Observatory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/observatory" element={<Observatory />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
