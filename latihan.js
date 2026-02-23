// Fungsi untuk menulis ke console + halaman web
function tulis(teks) {
  console.log(teks); // tetap muncul di console
  document.getElementById("output").innerHTML += teks + "<br>";
}

// LANGKAH 1: Membuat Class Mobil
class Mobil {
  constructor(merek, warna, tahun) {
    this.merek = merek;
    this.warna = warna;
    this.tahun = tahun;
  }

  nyalakanMesin() {
    return Mesin mobil ${this.merek} dinyalakan!;
  }

  matikanMesin() {
    return Mesin mobil ${this.merek} dimatikan!;
  }

  tampilkanInfo() {
    return `
      <strong>Info Mobil:</strong><br>
      Merek : ${this.merek}<br>
      Warna : ${this.warna}<br>
      Tahun : ${this.tahun}<br>
    `;
  }
}

// LANGKAH 5: Membuat Objek dari Class
tulis("--- Membuat Objek Mobil Pertama ---");
const mobilBudi = new Mobil("Toyota Avanza", "Merah", 2022);

tulis("--- Membuat Objek Mobil Kedua ---");
const mobilAni = new Mobil("Honda Brio", "Kuning", 2023);

// LANGKAH 6: Mengakses Atribut dan Metode
tulis("--- Mengakses Properti dan Metode mobilBudi ---");
tulis(Warna mobil Budi adalah: ${mobilBudi.warna});
tulis(mobilBudi.nyalakanMesin());
tulis(mobilBudi.tampilkanInfo());

tulis("--- Mengakses Properti dan Metode mobilAni ---");
tulis(Merek mobil Ani adalah: ${mobilAni.merek});
tulis(mobilAni.tampilkanInfo());