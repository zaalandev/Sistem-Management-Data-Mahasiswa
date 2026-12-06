// =====================================================================
// SISTEM MANAGEMENT DATA MAHASISWA (Aplikasi Console TypeScript)
// UAS Pemrograman Dasar - Kelompok 08 - T1C
// =====================================================================

// Mengimpor library readline-sync agar input pengguna dibaca secara sinkron (sync)
import { log } from "node:console";
import * as readlineSync from "readline-sync";

// =====================================================================
// BLOK 1 : TIPE DATA, KONSTANTA, DAN PENYIMPANAN DATA
// =====================================================================

// Mendefinisikan struktur (entitas) Mahasiswa beserta tipe data propertinya
interface Mahasiswa {
  nim: string;        // NIM mahasiswa (string), dipakai sebagai ID unik
  nama: string;       // Nama lengkap mahasiswa (string)
  prodi: string;      // Program studi mahasiswa (string)
  semester: number;   // Semester mahasiswa saat ini (number)
  ipk: number;        // Indeks Prestasi Kumulatif 0,00 - 4,00 (number)
}

// Konstanta (nilai tetap)
const BATAS_SEMESTER: number = 8;      // Jumlah semester normal program studi
const IPK_MAKSIMAL: number = 4;          // Batas atas IPK
const IPK_MINIMAL: number = 0;           // Batas bawah IPK



// =====================================================================
// BLOK 2 : FUNGSI BANTU (INPUT, VALIDASI, DAN PERHITUNGAN)
// =====================================================================

// Fungsi membaca input dari pengguna
function bacaInput(pesan: string): string {
  // Menampilkan pesan lalu membaca teks, trim() membuang spasi di awal dan akhir
  const teks: string = readlineSync.question(pesan).trim();
  // Mengembalikan teks hasil input
  return teks;
}

// Fungsi mengecek apakah teks kosong
function apakahKosong(teks: string): boolean {
  // Teks dianggap kosong jika panjangnya 0 atau hanya berisi spasi
  return teks.length === 0 || teks.trim() === "";
}

// Fungsi memvalidasi rentang IPK 0,00 - 4,00
function validasiRentangIPK(ipk: number): boolean {
  // Jika bukan angka (NaN), IPK tidak valid
  if (Number.isNaN(ipk)) {
    return false;
  }
  // Kondisi Jika IPK harus >= 0 DAN <= 4, serta tidak boleh tidak valid
  if (ipk >= IPK_MINIMAL && ipk <= IPK_MAKSIMAL && !Number.isNaN(ipk)) {
    return true;
  }
  // Di luar rentang berarti tidak valid
  return false;
}

// Fungsi Memvalidasi rentang Semester 1 - 8
function validasiSemester(semester: number): boolean {
  // Jika bukan angka (NaN), IPK tidak valid
  if (Number.isNaN(semester)){
    return false;
  }
  // Kondisi Jika Semester harus >= 1 DAN <= 8
  if (Number.isInteger(semester) && semester >= 1 && semester <= BATAS_SEMESTER) {
    return true;
  }
  // Di luar rentang berarti tidak valid
  return false;
}

// Fungsi Membulatkan IPK
function bulatkanIPK(ipk: number): number {
  return Math.round(ipk * 100) / 100;
}

// Fungsi Konversi Angka
function konversiAngka(teks: string): number {
  // Kondisi Jika Inputan Kosong
  if (apakahKosong(teks)) {
    return NaN; 
  }

  // Mengubah , menjadi . jika inputnya memakai ,
  return Number(teks.replace(",", "."));
}

// Fungsi menentukan jenis semester ganjil/genap
function tentukanJenisSemester(semester: number): string {
  // Sisa bagi 2 sama dengan 0 berarti semester genap
  if (semester % 2 === 0) {
    return "Genap";
  }
  // Selain itu semester ganjil
  return "Ganjil";
}


function formatSemester(semester: number): string {
  return semester + " ( " + tentukanJenisSemester(semester) + " )";
}

function cetakDetail(mahasiswa: Mahasiswa): void {
  console.log("NIM      :             " + mahasiswa.nim);
  console.log("Nama     :             " + mahasiswa.nama);
  console.log("Prodi    :             " + mahasiswa.prodi);
  console.log("Semester :             " + formatSemester(mahasiswa.semester));
  console.log("IPK      :             " + mahasiswa.ipk.toFixed(2)); 
}



// =====================================================================
// BLOK 3 : FITUR CRUD + SEARCH
// =====================================================================

// Create: menambah data mahasiswa baru ke dalam array
function tambahMahasiswa(data: Mahasiswa[]): void {
  console.log("\n --- Tambah Mahasiswa Baru ---");

  // Input NIM
  const nim: string = bacaInput("Masukkan NIM : ");

  // Cek NIM Di Array Apakah Sudah Ada (Menghindari Duplicate)
  const cekNIM: Mahasiswa | undefined = data.find((mahasiswa) => mahasiswa.nim === nim);

  // Kondisi Jika NIM Ada Di Array Mahasiswa (Duplicate)
  if (cekNIM !== undefined) { // undefined = yang belum memiliki nilai // null = nilai yang di sengaja null oleh pembuat
    console.log("NIM Sudah Terdaftar. Data Tidak Ditambahkan!");

  // Kondisi Jika NIM Tidak Ada Di Array Mahasiswa (Tidak Duplicate)
  } else {
    // Input Nama, Prodi, Semester Dan IPK
    const nama: string = bacaInput("Masukkan Nama : ");
    const prodi: string = bacaInput("Masukkan Prodi : ");
    const semesterString: string = bacaInput("Masukkan Semester (1 - " + BATAS_SEMESTER + ") : ");
    const ipkString: string = bacaInput("Masukkan IPK (0,00 - 4,00) : ");

    // Convert String ke Number (Semester Dan IPK)
    const semester: number = konversiAngka(semesterString);
    const ipk: number = konversiAngka(ipkString);

    // Cek Kondisi Data Valid Menggunakan boolean (Default: False)
    let dataValid: boolean = false;

    // Pengecekan Apakah Input Kosong / Tidak Sesuai
    if (!apakahKosong(nim) && !apakahKosong(nama) && !apakahKosong(prodi)){
      if (validasiSemester(semester) && validasiRentangIPK(ipk)){
        dataValid = true;
      }
    }

    // Kondisi Jika Data Valid (True)
    if (dataValid === true){
      const newData: Mahasiswa = {
        nim: nim,
        nama: nama,
        prodi: prodi,
        semester: semester,
        ipk: bulatkanIPK(ipk)
      };  

      data.push(newData);
      console.log("Data Mahasiswa Berhasil Ditambahkan.");
     
    // Kondisi Jika Data Tidak Valid (False)
    } else {
      console.log("Kesalahan Pada: data tidak boleh kosong / semester harus angka 1 - " + BATAS_SEMESTER + " / dan IPK harus angka 0,00 - 4,00.");
    }
  }
}

// Read: menampilkan seluruh data dan detail mahasiswa
function tampilMahasiswa(data: Mahasiswa[]): void {
  console.log("\n--- Daftar Mahasiswa ---");

  // Validasi Jika Data Didalam Array = kosong (Belum Ditambah Data mahasiswa)
  if(data.length === 0) {
      console.log("Belum ada data mahasiswa.")
      return;
  }

  for (let indeks: number = 0; indeks < data.length; indeks += 1) {
      const mahasiswa: Mahasiswa | undefined = data[indeks];

  if (mahasiswa !== undefined) {
      console.log(
        (indeks + 1) + ". " + mahasiswa.nim + " | " + mahasiswa.nama + " | " + mahasiswa.prodi + " | Semester: " + formatSemester(mahasiswa.semester) + " | IPK: " + mahasiswa.ipk.toFixed(2)
      );
    }
  }

  const nimDicari: string  = bacaInput ("\nMasukkan NIM mahasiswa yang ingin dilihat detailnya: ");

  const ditemukan: Mahasiswa | undefined = data.find((mahasiswa) => mahasiswa.nim === nimDicari);

  if (ditemukan !== undefined) {
      console.log("\n--- Detail Mahasiswa ---");
      cetakDetail(ditemukan);
  } else {
      console.log("Data Tidak Tersedia.");
  }
}

// Update: mengubah data mahasiswa berdasarkan NIM
function ubahMahasiswa(data: Mahasiswa[]): void {
  console.log("\n--- Ubah Data Mahasiswa ---");

  // Input NIM mahasiswa yang ingin diubah
  const nim: string = bacaInput("Masukkan NIM mahasiswa yang ingin diubah: ");

  // Cari NIM di dalam array (findIndex), hasil -1 berarti tidak ada
  const indeks: number = data.findIndex((mahasiswa) => mahasiswa.nim === nim);

  // Mengambil data lama berdasarkan indeks (bisa undefined menurut TypeScript)
  const lama: Mahasiswa | undefined = data[indeks];

  // NIM ditemukan? Tidak -> pesan lalu kembali ke menu utama
  if (indeks === -1 || lama === undefined) {
    console.log("Data mahasiswa tidak ditemukan.");
    return;
  }

  // Ya -> tampilkan data mahasiswa yang lama
  console.log("\nData lama:");
  cetakDetail(lama);

  // Input informasi baru (Enter = pertahankan data lama)
  console.log("\nMasukkan data baru (tekan Enter untuk mempertahankan data lama)");
  const inputNama: string = bacaInput("Nama baru          : ");
  const inputProdi: string = bacaInput("Program studi baru: ");
  const inputSemester: string = bacaInput("Semester baru (1-" + BATAS_SEMESTER + "): ");
  const inputIpk: string = bacaInput("IPK baru (0,00-4,00): ");

  // Awalnya semua nilai baru = nilai lama; diganti hanya jika pengguna mengisi
  let namaBaru: string = lama.nama;
  let prodiBaru: string = lama.prodi;
  let semesterBaru: number = lama.semester;
  let ipkBaru: number = lama.ipk;

  if (inputNama !== "") {
    namaBaru = inputNama;
  }
  if (inputProdi !== "") {
    prodiBaru = inputProdi;
  }
  if (inputSemester !== "") {
    semesterBaru = konversiAngka(inputSemester);
  }
  if (inputIpk !== "") {
    ipkBaru = konversiAngka(inputIpk);
  }

  // Semua input baru valid?
  if (validasiSemester(semesterBaru) && validasiRentangIPK(ipkBaru)) {
    // Ya -> ganti informasi lama dengan informasi baru pada array (NIM tetap)
    data[indeks] = {
      nim: lama.nim,
      nama: namaBaru,
      prodi: prodiBaru,
      semester: semesterBaru,
      ipk: bulatkanIPK(ipkBaru),
    };
    console.log("Data mahasiswa berhasil diperbarui.");
  } else {
    // Tidak -> pesan kesalahan validasi, data tidak diubah
    console.log("Kesalahan validasi: semester harus angka 1-" + BATAS_SEMESTER + " dan IPK harus angka 0,00 - 4,00. Data tidak diubah.");
  }
}

// Delete: menghapus data mahasiswa berdasarkan NIM dengan konfirmasi
function hapusMahasiswa(data: Mahasiswa[]): void {
  console.log("\n--- Hapus Mahasiswa ---");

  // Input NIM mahasiswa yang ingin dihapus
  const nim: string = bacaInput("Masukkan NIM mahasiswa yang ingin dihapus: ");

  // Cari NIM di dalam array (findIndex), hasil -1 berarti tidak ada
  const indeks: number = data.findIndex((mahasiswa) => mahasiswa.nim === nim);
  const ditemukan: boolean = indeks !== -1;
  const target: Mahasiswa | undefined = data[indeks];

  // NIM ditemukan? Tidak (logika !) -> pesan lalu kembali ke menu utama
  if (!ditemukan || target === undefined) {
    console.log("Data mahasiswa tidak ditemukan.");
    return;
  }

  // Ya -> tampilkan informasi mahasiswa yang akan dihapus
  console.log("\nData yang akan dihapus:");
  cetakDetail(target);

  // Input konfirmasi hapus (Y/N)
  const konfirmasi: string = bacaInput("\nYakin ingin menghapus data ini? (Y/N): ").toUpperCase();

  // Konfirmasi = Y ? (&& ditemukan sebagai pengaman agar splice tidak pernah memakai indeks -1)
  if (konfirmasi === "Y" && ditemukan) {
    // Ya -> hapus data dari array dengan splice
    data.splice(indeks, 1);
    console.log("Data mahasiswa berhasil dihapus.");
  } else {
    // Tidak -> penghapusan dibatalkan
    console.log("Penghapusan dibatalkan, data tetap tersimpan.");
  }
}

// Search: mencari mahasiswa berdasarkan kata kunci dan filter
function cariMahasiswa(data: Mahasiswa[]): void {
  console.log("\n--- Cari Mahasiswa ---");

  // Input kata kunci (NIM atau nama mahasiswa)
  const kataKunciAsli: string = bacaInput("Masukkan kata kunci (NIM atau nama): ");

  // Input filter program studi atau semester (boleh dikosongkan)
  const filterAsli: string = bacaInput("Filter program studi atau semester (Enter = tanpa filter): ");

  // Persiapan: huruf kecil semua agar tidak membedakan huruf besar/kecil, dan hasil = []
  const kataKunci: string = kataKunciAsli.toLowerCase();
  const filter: string = filterAsli.toLowerCase();
  const hasil: Mahasiswa[] = [];

  // Perulangan forEach: memeriksa setiap elemen array
  data.forEach((mahasiswa) => {
    // NIM atau nama mengandung kata kunci
    const cocokKataKunci: boolean =
      mahasiswa.nim.toLowerCase().includes(kataKunci) || mahasiswa.nama.toLowerCase().includes(kataKunci);

    // Sesuai filter: kosong (tanpa filter), atau prodi mengandung filter, atau semester sama
    const cocokFilter: boolean =
      filter === "" || mahasiswa.prodi.toLowerCase().includes(filter) || String(mahasiswa.semester) === filter;

    // NIM atau nama mengandung kata kunci DAN sesuai filter?
    if (cocokKataKunci && cocokFilter) {
      hasil.push(mahasiswa);
    }
  });

  // hasil.length > 0 ?
  if (hasil.length > 0) {
    // Ya -> tampilkan data hasil pencarian dan jumlahnya
    console.log("\nDitemukan " + hasil.length + " data mahasiswa:");
    hasil.forEach((mahasiswa, indeks) => {
      console.log("\n" + (indeks + 1) + ".");
      cetakDetail(mahasiswa);
    });
    console.log("\nJumlah hasil pencarian: " + hasil.length);
  } else {
    // Tidak -> pesan data tidak tersedia
    console.log("Data mahasiswa tidak tersedia.");
  }
}



// =====================================================================
// BLOK 4 : MENU UTAMA 
// =====================================================================

// Fungsi menampilkan daftar menu (tanpa parameter, tanpa return / void)
function tampilMenu(): void {
  console.log("\n===== SISTEM MANAGEMENT DATA MAHASISWA =====");
  console.log("1. Tambah Mahasiswa");
  console.log("2. Tampilkan Mahasiswa");
  console.log("3. Ubah Data Mahasiswa");
  console.log("4. Hapus Mahasiswa");
  console.log("5. Cari Mahasiswa");
  console.log("0. Keluar");
  console.log("============================================");
}

// Fungsi utama yang menjalankan aplikasi (tanpa parameter, void)
function main(): void {
  // Membuat array kosong untuk menyimpan data mahasiswa
  const mahasiswa: Mahasiswa[] = [];

  // Variabel boolean sebagai kondisi pengulangan menu, nilainya berubah sehingga memakai let
  let isRunning: boolean = true;

  // Perulangan while: menu terus tampil selama isRunning bernilai true
  while (isRunning === true) {
    // Menampilkan menu utama
    tampilMenu();

    // Meminta pengguna memasukkan pilihan menu
    const pilihan: string = bacaInput("Masukkan pilihan menu: ");

    // Memeriksa pilihan pengguna dengan switch
    switch (pilihan) {
      case "1":
        // Menjalankan fitur Create
        tambahMahasiswa(mahasiswa);
        break;
      case "2":
        // Menjalankan fitur Read
        tampilMahasiswa(mahasiswa);
        break;
      case "3":
        // Menjalankan fitur Update
        ubahMahasiswa(mahasiswa);
        break;
      case "4":
        // Menjalankan fitur Delete
        hapusMahasiswa(mahasiswa);
        break;
      case "5":
        // Menjalankan fitur Search
        cariMahasiswa(mahasiswa);
        break;
      case "0":
        // Keluar: mengubah isRunning menjadi false agar perulangan berhenti
        isRunning = false;
        break;
      default:
        // Pilihan di luar menu ditangani dengan pesan kesalahan
        console.log("Pilihan menu tidak valid. Silakan pilih 0 sampai 5.");
        break;
    }
  }

  // Setelah perulangan berhenti, tampilkan pesan program selesai
  console.log("Program telah selesai. Terima kasih.");
}

// Memanggil fungsi utama untuk memulai aplikasi
main();
