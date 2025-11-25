var firebaseConfig = {
    apiKey: "YOUR-KEY",
    authDomain: "YOUR-PROJECT.firebaseapp.com",
    projectId: "YOUR-PROJECT",
};

firebase.initializeApp(firebaseConfig);
var db = firebase.firestore();

let cart = [];

function loadMenu() {
    db.collection("menu").onSnapshot(snapshot => {
        let html = "";
        snapshot.forEach(doc => {
            let m = doc.data();
            html += `
                <div>
                    <img src="${m.gambar}">
                    <h3>${m.nama}</h3>
                    <p>Rp ${m.harga}</p>
                    <button onclick='addToCart(${JSON.stringify(m)})'>Tambah</button>
                </div>
            `;
        });
        document.getElementById("menu").innerHTML = html;
    });
}

function addToCart(item) {
    cart.push(item);
    renderCart();
}

function renderCart() {
    let html = "";
    let total = 0;

    cart.forEach(i => {
        html += `<li>${i.nama} - Rp ${i.harga}</li>`;
        total += Number(i.harga);
    });

    document.getElementById("cart").innerHTML = html;
    document.getElementById("total").innerText = total;
}

function sendOrder() {
    let meja = document.getElementById("tableNumber").value;
    if (!meja) {
        alert("Nomor meja belum diisi!");
        return;
    }

    db.collection("pesanan").add({
        meja: meja,
        items: cart,
        status: "pending",
        waktu: Date.now()
    });

    alert("Pesanan dikirim!");
    cart = [];
    renderCart();
}

loadMenu();
