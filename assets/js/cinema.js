const data = {
      aeon: {
        name: "AEON Mall Tanjung Barat Sinéfolis",
        img: "./assets/images/cinemas/Cinema 1.webp",
        address: "Jl. Raya Tanjung Barat No.163, Jakarta Selatan 12530",
        map: "./assets/images/Map/Aeon.png",
      },
      Agora: {
        name: "Agora Mall Sinéfolis",
        img: "./assets/images/cinemas/Cinema 2.webp",
        address: "Agora Mall Lt. 3 Jl. M H Thamrin No. 10, Kebon Melati, Kec. Tanah Abang, Jakarta Pusat 10230 Jakarta",
        map: "./assets/images/Map/Agora.png",
      },
      Arion: {
        name: "Arion  Sinéfolis",
        img: "./assets/images/cinemas/Cinema 3.webp",
        address: "Arion Plaza Lantai 4 Jln Pemuda Kav. 3-4 Rawamangun Jakarta Timur Jakarta",
        map: "./assets/images/Map/Arion.png",
      },
      Artha: {
        name: "Artha Gading Mall Sinéfolis",
        img: "./assets/images/cinemas/Cinema 4.webp",
        address: "Mall Artha Gading Lantai 6 Jl. Boulevard Artha Gading Jakarta Utara Jakarta",
        map: "./assets/images/Map/Artha.png",
      },
      Baywalk: {
        name: "Baywalk Pluit Mall Sinéfolis",
        img: "./assets/images/cinemas/Cinema 5.webp",
        address: "MAL BAYWALK PLUIT Jl. Pluit Karang Ayu Blok B1 Utara Jakarta Utara Jakarta",
        map: "./assets/images/Map/Baywalk.png",
      },
      Cijantung: {
        name: " Cijantung Sinéfolis",
        img: "./assets/images/cinemas/Cinema 6.webp",
        address: "MALL GRAHA CIJANTUNG Jl. Pendidikan 1 Kopassus Jakarta Timur Jakarta",
        map: "./assets/images/Map/Djantung.png",
      },
      Citra: {
        name: "Citra Experience Sinéfolis",
        img: "./assets/images/cinemas/Cinema 7.webp",
        address: "CITRA TOWERS KEMAYORAN Jl. Benyamin Sueb Kav A6 Kemayoran, Jakarta Pusat Jakarta",
        map: "./assets/images/Map/Citra.png",
      },
      Djakarta: {
        name: "Djakarta Sinéfolis",
        img: "./assets/images/cinemas/Cinema 8.webp",
        address: "DJAKARTA THEATHER Jl. MH Thamrin No. 9 Jakarta Pusat Jakarta",
        map: "./assets/images/Map/Djakarta.png",
      },
      Emporium: {
        name: "Emporium Sinéfolis",
        img: "./assets/images/cinemas/Cinema 9.webp",
        address: "EMPORIUM PLUIT Jl. Pluit Selatan Raya Jakarta Utara Jakarta",
        map: "./assets/images/Map/Emporium.png",
      },
      Gandaria: {
        name: "Gandaria City Sinéfolis",
        img: "./assets/images/cinemas/Cinema 10.webp",
        address: "GANDARIA CITY Jl. Sultan Iskandar Muda, Kebayoran Lama Jakarta Selatan Jakarta",
        map: "./assets/images/Map/Gandaria.png",
      },
      Paragon: {
        name: "Grand Paragon Sinéfolis",
        img: "./assets/images/cinemas/Cinema 11.webp",
        address: "GRAND PARAGON MALL Grand Paragon Mall Lt.3 Jln. Gajah Mada No. 126 Jakarta Barat Jakarta",
        map: "./assets/images/Map/Paragon.png",
      },
      Hollywood: {
        name: "Hollywood Sinéfolis",
        img: "./assets/images/cinemas/Cinema 12.webp",
        address: "HOLLYWOOD KC Jl. Gatot Subroto Kav 19 Jakarta Selatan Jakarta",
        map: "./assets/images/Map/Hollywood.png",
      },
      Kelapa: {
        name: "Kelapa Gading Sinéfolis",
        img: "./assets/images/cinemas/Cinema 13.webp",
        address: "MALL KELAPA GADING Jl. Boulevard Kelapa Gading Jakarta Utara Jakarta",
        map: "./assets/images/Map/Kelapa Gading.png",
      },
      Metropole: {
        name: "Metropole Sinéfolis",
        img: "./assets/images/cinemas/Cinema 14.webp",
        address: "METROPOLE Komplek Megaria Jl. Pegangsaan 21 Jakarta Pusat Jakarta",
        map: "./assets/images/Map/Metropole.png",
      },
      Senayan: {
        name: "Plaza Senayan Sinéfolis",
        img: "./assets/images/cinemas/Cinema 15.webp",
        address: "Plaza Senayan P 5 Jl. Asia Afrika No. 8 Gelora Tanah Abang, Jakarta Pusat 10270 Jakarta",
        map: "./assets/images/Map/Senayan.png",
      }
    };

    function openPopup(id) {
      const d = data[id];
      document.getElementById("popup-img").src = d.img;
      document.getElementById("popup-name").textContent = d.name;
      document.getElementById("popup-address").textContent = d.address;
      document.getElementById("popup-map").src = d.map;
      document.getElementById("popup").style.display = "flex";
    }

    function closePopup() {
      document.getElementById("popup").style.display = "none";
    }

    function filterCinemas() {
  const input = document.getElementById("cinemaSearch").value.toLowerCase();
  const cards = document.querySelectorAll(".cinema-card");
  let match = 0;

  cards.forEach(card => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const found = title.includes(input);
    card.style.display = found ? "block" : "none";
    if (found) match++;
  });

  document.getElementById("noResult").style.display = match === 0 ? "block" : "none";
}