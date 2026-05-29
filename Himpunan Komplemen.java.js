// Mengubah input teks mentah menjadi array yang bersih
function ubahInputKeArray(input) {
    return input
        .split(",")
        .map(item => item.trim())
        .filter(item => item !== "");
}

// Menghapus elemen duplikat di dalam array
function hapusDuplikat(array) {
    return [...new Set(array)];
}

// Format array menjadi output notasi kurung kurawal khas himpunan {}
function formatHimpunan(array) {
    if (array.length === 0) {
        return "{ }";
    }
    return "{ " + array.join(", ") + " }";
}

// FUNGSI UTAMA: MENGHITUNG KOMPLEMEN A
function hitungKomplemen() {
    const inputS = document.getElementById("himpunanS").value;
    const inputA = document.getElementById("himpunanA").value;

    let semesta = ubahInputKeArray(inputS);
    let himpunanA = ubahInputKeArray(inputA);

    semesta = hapusDuplikat(semesta);
    himpunanA = hapusDuplikat(himpunanA);

    // Validasi input awal
    if (semesta.length === 0) {
        document.getElementById("hasil").innerHTML = "Gagal: Himpunan Semesta (S) wajib diisi!";
        document.getElementById("pembahasan").innerHTML = "Silakan input elemen semesta pembicaraan terlebih dahulu.";
        return;
    }

    // Melakukan filter komplemen: cari elemen di Semesta yang TIDAK ada di Himpunan A
    let hasilKomplemen = semesta.filter(anggota => !himpunanA.includes(anggota));

    // Menampilkan visualisasi hasil teks ke DOM HTML
    document.getElementById("hasil").innerHTML = "Aᶜ = " + formatHimpunan(hasilKomplemen);

    // Membangun Uraian Langkah Pembahasan Matematis
    let pembahasanHTML = "";
    pembahasanHTML += `<p><strong>Diketahui:</strong></p>`;
    pembahasanHTML += `<p>Semesta S = ${formatHimpunan(semesta)}</p>`;
    pembahasanHTML += `<p>Himpunan A = ${formatHimpunan(himpunanA)}</p>`;
    pembahasanHTML += `<p style="margin-top:10px;"><strong>Langkah Analisis Elemen Semesta:</strong></p>`;

    semesta.forEach(anggota => {
        if (!himpunanA.includes(anggota)) {
            pembahasanHTML += `<p>✓ Anggota <strong>${anggota}</strong> berada di S dan tidak terdaftar di A → <span style='color:#00f2fe;'>Masuk Aᶜ</span></p>`;
        } else {
            pembahasanHTML += `<p>✗ Anggota <strong>${anggota}</strong> ada di S tetapi juga ada di dalam A → <span style='color:#ff007f;'>Dieliminasi</span></p>`;
        }
    });

    pembahasanHTML += `<p style="margin-top:12px;"><strong>Kesimpulan Akhir:</strong> Maka, didapatkan wilayah komplemen dari A (Aᶜ) adalah <strong>${formatHimpunan(hasilKomplemen)}</strong>.</p>`;
    
    document.getElementById("pembahasan").innerHTML = pembahasanHTML;

    // Memperbarui grafis Diagram Venn
    tampilkanVisualisasiKomplemen(semesta, himpunanA, hasilKomplemen);
}

// Menangani manipulasi class CSS untuk diagram Venn interaktif
function tampilkanVisualisasiKomplemen(semesta, himpunanA, hasil) {
    const vennContainer = document.getElementById("vennContainer");
    const circleA = document.getElementById("circleA");
    const areaA = document.getElementById("areaA");
    const areaS = document.getElementById("areaS");

    // Mengaktifkan efek glow/pencahayaan galaxy pada luar lingkaran (Semesta)
    vennContainer.classList.add("highlight-complement");
    // Meredupkan area dalam lingkaran A karena bukan daerah komplemen
    circleA.classList.add("darkened");

    // Tulis data elemen ke diagram
    areaA.innerHTML = formatHimpunan(himpunanA);
    areaS.innerHTML = formatHimpunan(semesta) + " | Aᶜ = " + formatHimpunan(hasil);
}

// RESET FORM & DIAGRAM KE KONDISI AWAL
function resetForm() {
    document.getElementById("himpunanS").value = "";
    document.getElementById("himpunanA").value = "";
    document.getElementById("hasil").innerHTML = "Hasil akan muncul di sini.";
    document.getElementById("pembahasan").innerHTML = "Pembahasan akan muncul setelah kamu menekan tombol hitung.";
    
    const vennContainer = document.getElementById("vennContainer");
    const circleA = document.getElementById("circleA");
    
    vennContainer.classList.remove("highlight-complement");
    circleA.classList.remove("darkened");
    
    document.getElementById("areaA").innerHTML = "";
    document.getElementById("areaS").innerHTML = "";
}

// FUNGSI DINAMIS UNTUK MEMERIKSA JAWABAN 10 SOAL LATIHAN
function cekJawaban(nomorSoal, namaInput) {
    const pilihan = document.getElementsByName(namaInput);
    let nilaiTerpilih = "";
    
    // Mencari opsi mana yang dipilih oleh pengguna
    for (let i = 0; i < pilihan.length; i++) {
        if (pilihan[i].checked) {
            nilaiTerpilih = pilihan[i].value;
            break;
        }
    }

    // Mengambil elemen feedback spesifik berdasarkan id nomor soal
    const feedback = document.getElementById("fb" + nomorSoal);
    feedback.style.display = "block";

    if (nilaiTerpilih === "benar") {
        feedback.style.backgroundColor = "rgba(0, 242, 254, 0.2)";
        feedback.style.color = "#00f2fe";
        feedback.style.border = "1px solid #00f2fe";
        feedback.innerHTML = `🎉 Selamat, Fakhrul! Jawabanmu untuk Soal ${nomorSoal} BENAR dan TEPAT.`;
    } else if (nilaiTerpilih === "") {
        feedback.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
        feedback.style.color = "white";
        feedback.style.border = "1px solid white";
        feedback.innerHTML = "Harap pilih salah satu opsi jawaban terlebih dahulu sebelum melakukan periksa jawaban!";
    } else {
        feedback.style.backgroundColor = "rgba(255, 0, 127, 0.2)";
        feedback.style.color = "#ff007f";
        feedback.style.border = "1px solid #ff007f";
        feedback.innerHTML = `❌ Jawabanmu untuk Soal ${nomorSoal} belum tepat. Silakan mencoba lagi, analisis kembali elemen semestanya!`;
    }
}