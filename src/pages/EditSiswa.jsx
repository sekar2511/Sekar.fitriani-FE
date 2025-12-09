import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditSiswa() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    const [name_siswa, setName] = useState("");
    const [alamat_siswa, setAlamat] = useState("");
    const [tanggal_siswa, setTanggal] = useState("");
    const [jurusan_siswa, setJurusan] = useState("");

    useEffect(() => {
        axios
            .get(`http://localhost:3000/api/siswa/${id}`)
            .then((res) => {
                const data = res.data; // atau res.data.data sesuai backend
                setName(data.name_siswa);
                setAlamat(data.alamat_siswa);
                setTanggal(data.tanggal_siswa.split("T")[0]);
                setJurusan(data.jurusan_siswa);
            })
            .catch(() => alert("Gagal mengambil data siswa"))
            .finally(() => setLoading(false));
    }, [id]);

    const handleUpdate = (e) => {
        e.preventDefault();


        axios
            .put(`http://localhost:3000/api/siswa/${id}`, {
                name_siswa,
                alamat_siswa,
                tanggal_siswa,
                jurusan_siswa
            })
            .then(() => {
                alert("Berhasil menyimpan perubahan!");
                navigate("/datasiswa");
            })
            .catch(() => alert("Gagal update data!"));
    };

    if (loading) return <h3 className="text-center mt-5">Loading...</h3>;

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Edit Siswa</h2>
            <form onSubmit={handleUpdate}>
                <div className="form-floating mb-2">
                    <input type="text" className="form-control" value={name_siswa} onChange={(e) => setName(e.target.value)} />
                    <label>Nama siswa</label>
                </div>
                <div className="form-floating mb-2">
                    <input type="text" className="form-control" value={alamat_siswa} onChange={(e) => setAlamat(e.target.value)} />
                    <label>Alamat</label>
                </div>
                <div className="form-floating mb-2">
                    <input type="date" className="form-control" value={tanggal_siswa} onChange={(e) => setTanggal(e.target.value)} />
                    <label>Tanggal Lahir</label>
                </div>
                <div className="form-floating mb-2">
                    <input type="text" className="form-control" value={jurusan_siswa} onChange={(e) => setJurusan(e.target.value)} />
                    <label>Jurusan</label>
                </div>
                <button className="btn btn-primary col-12 mt-2">Simpan Perubahan</button>
            </form>
        </div>
    );
}




