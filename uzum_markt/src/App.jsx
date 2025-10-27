import { Route, Routes} from "react-router-dom";
import Cards from "./pages/Cards";
import Header from "./components/header";
import BannerSwiper from "./components/bennerSwiper";

function App() {
  return (<div>
    <Header/>
    <Routes>
      <Route path="" element={<BannerSwiper />}/>
      <Route path="/cards" element={<Cards/>}/>
    </Routes>
  </div>);
}

export default App;
