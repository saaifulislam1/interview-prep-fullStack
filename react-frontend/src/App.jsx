// app.jsx
import { Link, Route, Routes } from "react-router-dom";
import Search from "./pages/Search";
import SimpleForm from "./pages/SimpleForm";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <nav className="bg-white shadow p-4 flex gap-4">
        <Link to="/" className="text-blue-600 hover:underline">
          Home
        </Link>
        <Link to="/search" className="text-blue-600 hover:underline">
          Debouce Search
        </Link>
        <Link to="/simple-form" className="text-blue-600 hover:underline">
        Simple Form
        </Link>
      </nav>

      <main className="w-full mx-auto p-4">
        <Routes>
          <Route path="/search" element={<Search />} />
          <Route path="/simple-form" element={<SimpleForm />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
