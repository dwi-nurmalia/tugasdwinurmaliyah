function showMessage(message){
  alert(message);
}

/* SCROLL SECTION */

function scrollToSection(id){
  document.getElementById(id).scrollIntoView({
    behavior:"smooth"
  });
}

/* SEARCH PRODUCT */

function searchProduct(){

  let keyword = document
    .querySelector(".search-box input")
    .value
    .toLowerCase();

  /* FASHION */
  if(
    keyword.includes("fashion") ||
    keyword.includes("kaos") ||
    keyword.includes("hoodie") ||
    keyword.includes("jaket")
  ){
    scrollToSection("kategori");
    openModal("fashionModal");
  }

  /* ELEKTRONIK */
  else if(
    keyword.includes("elektronik") ||
    keyword.includes("laptop") ||
    keyword.includes("smartphone") ||
    keyword.includes("headphone")
  ){
    scrollToSection("kategori");
    openModal("elektronikModal");
  }

  /* DEKORASI */
  else if(
    keyword.includes("dekorasi") ||
    keyword.includes("sofa") ||
    keyword.includes("lampu")
  ){
    scrollToSection("kategori");
    openModal("dekorasiModal");
  }

  /* KECANTIKAN */
  else if(
    keyword.includes("kecantikan") ||
    keyword.includes("skincare") ||
    keyword.includes("lipstik")
  ){
    scrollToSection("kategori");
    openModal("cantikModal");
  }

  /* OLAHRAGA */
  else if(
    keyword.includes("olahraga") ||
    keyword.includes("sepatu") ||
    keyword.includes("dumbbell")
  ){
    scrollToSection("kategori");
    openModal("sportModal");
  }

  /* LAINNYA */
  else if(
    keyword.includes("lainnya") ||
    keyword.includes("mainan") ||
    keyword.includes("souvenir")
  ){
    scrollToSection("kategori");
    openModal("lainnyaModal");
  }

  /* PRODUK */
  else if(
    keyword.includes("tas")
  ){
    scrollToSection("keranjang");
  }

  else if(
    keyword.includes("jam")
  ){
    scrollToSection("produk");
  }

  else{
    alert("Produk tidak ditemukan");
  }

}

/* MODAL */

function openModal(id){
  document.getElementById(id).style.display = "block";
}

function closeModal(id){
  document.getElementById(id).style.display = "none";
}
function sendMessage(){

  let input = document.getElementById("userInput");

  let text = input.value.trim();

  if(text === "") return;

  let chatBox =
    document.getElementById("chatMessages");

  chatBox.innerHTML +=
  `<div class="user-message">${text}</div>`;

  let reply = "Maaf saya belum mengerti.";

  let msg = text.toLowerCase();

  if(
    msg.includes("halo") ||
    msg.includes("hai")
  ){
    reply =
    "Halo 👋 Selamat datang di Tokoku.";
  }

  else if(
    msg.includes("produk")
  ){
    reply =
    "Silakan lihat bagian Produk Terbaru untuk melihat produk kami.";
  }

  else if(
    msg.includes("fashion")
  ){
    reply =
    "Kategori Fashion berisi Kaos, Hoodie, Jaket dan lainnya.";
  }

  else if(
    msg.includes("elektronik")
  ){
    reply =
    "Kami menyediakan Smartphone, Laptop, Smartwatch dan Headphone.";
  }

  else if(
    msg.includes("harga")
  ){
    reply =
    "Harga produk dapat dilihat pada bagian Produk Terbaru.";
  }

  else if(
    msg.includes("pengiriman")
  ){
    reply =
    "Pengiriman dilakukan 1-3 hari kerja.";
  }

  else if(
    msg.includes("pembayaran")
  ){
    reply =
    "Kami menerima Transfer Bank, E-Wallet dan COD.";
  }

  setTimeout(() => {

    chatBox.innerHTML +=
    `<div class="bot-message">${reply}</div>`;

    chatBox.scrollTop =
    chatBox.scrollHeight;

  },500);

  input.value = "";

}