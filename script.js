function pesan() {
    let nama = document.getElementById("nama").value;
    let alamat = document.getElementById("alamat").value;
    let output = document.getElementById("output");

    if (nama === "" || alamat === "") {
        output.innerHTML = "⚠️ Isi data dulu ya!";
        output.style.color = "red";
        return;
    }

    output.innerHTML = "✅ Terima kasih " + nama + ", tim kami akan datang ke " + alamat;
    output.style.color = "green";
}

/* ANIMASI SCROLL */
window.addEventListener("scroll", function () {
    let elements = document.querySelectorAll(".fade");

    elements.forEach(function (el) {
        let position = el.getBoundingClientRect().top;
        let screen = window.innerHeight;

        if (position < screen - 100) {
            el.classList.add("show");
        }
    });
});