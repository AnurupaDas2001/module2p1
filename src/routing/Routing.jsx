import { BrowserRouter, Routes, Route } from "react-router-dom";
import Weather from "../components/Weather";

const Routing = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Weather />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;
