import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css';
import HomeView from "./views/HomeView";
import Subpage from "./views/Subpage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element = {<HomeView />} />
        <Route path="/sub1" element = {<Subpage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
