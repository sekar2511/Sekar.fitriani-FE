import { useEffect, useState } from "react";
import axios from "axios";
import { Modal } from "bootstrap";
import { Link } from "react-router-dom";

export default function DataSiswa() {
    const [siswa, setSiswa] = useState([]);

    const [name_siswa, setName] = useState("");
    const [alamat_siswa, setAlamat] = useState("");
    const [tanggal_siswa, setTanggal] = useState("");
    const [jurusan_siswa, setJurusan] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

   const fetchData = () => {
    axios.get("http://localhost:3000/api/siswa/")
        .then((res) => setSiswa(res.data))
        .catch((err) => console.error(err));
};

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("http://localhost:3000/api/siswa/", {
            name_siswa,
            alamat_siswa,
            tanggal_siswa,
            jurusan_siswa
        })
        .then(() => {
            clearForm();
            fetchData();
            closeModal("modalAdd");
        })
        .catch(() => alert("Gagal menyimpan data"));
    };

    const handleDelete = (kode) => {
        if (!window.confirm("Yakin ingin menghapus data?")) return;

        axios.delete(`http://localhost:3000/api/siswa/${kode}`)
            .then(() => fetchData())
            .catch((err) => console.error(err));
    };

    const clearForm = () => {
        setName("");
        setAlamat("");
        setTanggal("");
        setJurusan("");
    };

    const closeModal = (id) => {
        const modalEl = document.getElementById(id);
        const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
        modal.hide();

// Hapus backdrop yang bikin layar hitam
        document.body.classList.remove("modal-open");
        document.querySelectorAll(".modal-backdrop").forEach((el) => el.remove());
    };

    return (
        <>
            <div className="container mt-4 bg-primary-subtle">
                <div className="card">
                    <div className="card-body">
                        <button
                            type="button"
                            className="btn btn-primary col-12 mb-3"
                            data-bs-toggle="modal"
                            data-bs-target="#modalAdd"
                        >
                            Tambah Siswa
                        </button>

                        <table className="table">
                            <thead>
                                <tr>
                                    <th>NO</th>
                                    <th>Kode</th>
                                    <th>Nama</th>
                                    <th>Alamat</th>
                                    <th>Tanggal Lahir</th>
                                    <th>Jurusan</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {siswa.map((item, index) => (
                                    <tr key={item.kode}>
                                        <td>{index + 1}</td>
                                        <td>{item.kode}</td>
                                        <td>{item.name_siswa}</td>
                                        <td>{item.alamat_siswa}</td>
                                        <td>{item.tanggal_siswa?.split("T")[0]}</td>
                                        <td>{item.jurusan_siswa}</td>
                                        <td>
                                            <Link
                                                to={`/edit-siswa/${item.kode}`}
                                                className="btn btn-warning me-2"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                className="btn btn-danger"
                                                onClick={() => handleDelete(item.kode)}
                                            >
                                                Hapus
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                    </div>
                </div>
            </div>

            {/* MODAL ADD */}
            <div className="modal fade" id="modalAdd" tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Tambah Siswa Baru</h5>
                            <button className="btn-close" data-bs-dismiss="modal"></button>
                        </div>

                        <div className="modal-body">
                            <form onSubmit={handleSubmit}>
                                <InputForm
                                    name_siswa={name_siswa}
                                    alamat_siswa={alamat_siswa}
                                    tanggal_siswa={tanggal_siswa}
                                    jurusan_siswa={jurusan_siswa}
                                    setName={setName}
                                    setAlamat={setAlamat}
                                    setTanggal={setTanggal}
                                    setJurusan={setJurusan}
                                />

                                <button className="btn btn-primary col-12" type="submit">
                                    Simpan
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

function InputForm({ name_siswa, alamat_siswa, tanggal_siswa, jurusan_siswa, setName, setAlamat, setTanggal, setJurusan }) {
    return (
        <>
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
        </>
    );
}
