import { Route, Routes } from "react-router-dom";
//import Pages/halaman yang akan ditampilkan
import Home from "../pages/Home";
import DataSiswa from "../pages/DataSiswa";
import EditSiswa from "../pages/EditSiswa";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/datasiswa" element={<DataSiswa />} />
            <Route path="/edit-siswa/:id" element={<EditSiswa />} />
        </Routes>
    )
}