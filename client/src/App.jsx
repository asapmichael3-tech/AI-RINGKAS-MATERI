import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Summarizer from "./pages/Summarizer";
import Explain from "./pages/Explain";
import Quiz from "./pages/Quiz";
import Translate from "./pages/Translate";
import Chat from "./pages/Chat";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/summarizer" element={<Summarizer />} />
        <Route path="/explain" element={<Explain />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/translate" element={<Translate />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </>
  );
}

export default App;