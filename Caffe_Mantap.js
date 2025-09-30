// Data menu sederhana dengan harga
const cafe = {
  title: "Caffe Mantap",
  subtitle: "Nikmati kopi dengan cita rasa istimewa",
  menu: [
    { name: "Espresso", price: 15000 },
    { name: "Cappuccino", price: 20000 },
    { name: "Latte", price: 18000 },
    { name: "Caramel Macchiato", price: 21000 }
  ]
};

// Array untuk menyimpan pesanan
let orders = [];

// Tampilkan judul dan menu
document.getElementById("cafeTitle").textContent = cafe.title;
document.getElementById("cafeSubtitle").textContent = cafe.subtitle;
const menuDiv = document.getElementById("menuDisplay");
cafe.menu.forEach(item => {
  const div = document.createElement("div");
  div.className = "menu-item";
  div.textContent = `${item.name} - Rp${item.price}`;
  menuDiv.appendChild(div);
});

// Fungsi sederhana untuk pesanan
function addOrder(itemName) {
  const menuItem = cafe.menu.find(m => m.name === itemName);
  if (menuItem) {
    orders.push(menuItem);
    alert(`${menuItem.name} ditambahkan ke pesanan.`);
  }
}

function showOrders() {
  const summary = document.getElementById("orderSummary");
  if (orders.length === 0) {
    summary.innerHTML = "<p>Belum ada pesanan.</p>";
  } else {
    let total = 0;
    let list = orders.map(o => {
      total += o.price;
      return `<li>${o.name} - Rp${o.price}</li>`;
    }).join("");
    summary.innerHTML = `<h4>Daftar Pesanan:</h4><ul>${list}</ul><p><b>Total: Rp${total}</b></p>`;
  }
}

function clearOrders() {
  orders = [];
  document.getElementById("orderSummary").innerHTML = "<p>Pesanan sudah dihapus.</p>";
}

// Agar tombol HTML tetap berfungsi
const cafeSystem = { addOrder, showOrders, clearOrders };
