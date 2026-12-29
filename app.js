const el = id => document.getElementById(id);

function fillSelect(id, key) {
  [...new Set(CARS.map(c => c[key]))].forEach(v => el(id).add(new Option(v, v)));
}

function render() {
  const q = el("search").value.trim().toLowerCase();
  const brand = el("brand").value, fuel = el("fuel").value, sort = el("sort").value;
  const list = CARS.filter(c =>
    `${c.marka} ${c.model}`.toLowerCase().includes(q) &&
    (!brand || c.marka === brand) &&
    (!fuel || c.yoqilgi === fuel));
  if (sort) list.sort((a, b) => sort === "asc" ? a.narx - b.narx : b.narx - a.narx);

  el("count").textContent = list.length
    ? `Topildi: ${list.length} ta`
    : "Hech narsa topilmadi. Filtrlarni o‘zgartirib ko‘ring.";

  el("cars").innerHTML = list.map(c => `
    <article class="car">
      <div class="pic">${c.rasm ? `<img src="${c.rasm}" alt="${c.marka} ${c.model}">` : "🚗"}</div>
      <div class="info">
        <h3>${c.marka} ${c.model}</h3>
        <p>${c.yil}-yil, ${c.yoqilgi}, ${c.quti}</p>
        <p class="price">$${c.narx.toLocaleString("en-US")}</p>
        <button class="order" data-model="${c.marka} ${c.model}">Buyurtma berish</button>
      </div>
    </article>`).join("");
}

fillSelect("brand", "marka");
fillSelect("fuel", "yoqilgi");
["search", "brand", "fuel", "sort"].forEach(id => el(id).addEventListener("input", render));
el("year").textContent = new Date().getFullYear();
render();
