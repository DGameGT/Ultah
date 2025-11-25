function showMoreMessage() {
    var extraMessage = document.getElementById("extraMessage");
    var extraImage = document.getElementById("extraImage");
    var extraVideo = document.getElementById("extraVideo");
    
    if (extraMessage.style.display === "none") {
        extraMessage.style.display = "block"; // Menampilkan pesan tambahan
        extraImage.style.display = "block"; // Menampilkan gambar
        extraVideo.style.display = "block";
    } else {
        extraMessage.style.display = "none"; // Menyembunyikan pesan tambahan
        extraImage.style.display = "none"; // Menyembunyikan gambar
        extraVideo.style.display = "none";
    }
}