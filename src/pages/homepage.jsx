import { Route, Routes } from "react-router-dom";
import Header from "../component/header";
import Women from "./women";
import Men from "./men";
import ViewAll from "./viewall";
import UpHeader from "../component/upHeader";
import DownFooter from "../component/downFooter";
import ProductDetails from "./productDetails";
import SecondHeader from "../component/secondHeader";
import InterHome from "./interHome";
import Footer from "../component/footer";
import WebAppPage from "./webAppPage";

export default function HomePage() {
  

  return (
    <>
      <div className="w-full min-h-screen ">
        <UpHeader />
        <div>
          <Header />
        </div>
        <div >
          <Routes>
            <Route path="/" element={<InterHome />
            } />
            <Route path="/women" element={<Women />} />
            <Route path="/men" element={<Men />} />

            <Route path="/viewAll" element={<ViewAll />} />
            <Route path="/viewall/newin/:category" element={<ViewAll />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/appDownload" element={<WebAppPage />} />
          </Routes>
        </div>
        <div>
          <Footer />
        </div>
        <div>
          <DownFooter />

        </div>

      </div>
    </>
  );
}   