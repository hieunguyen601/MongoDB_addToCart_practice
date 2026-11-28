import Home from "./Home";
import "./App.css";
import { Route, Routes } from "react-router";
import Checkout from "./Checkout";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </>
  );
}

export default App;
