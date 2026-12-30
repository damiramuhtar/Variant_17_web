function show(word) {
  const days = typeof DAYS === "undefined" ? "" : `<p>Ұзақтығы: ${DAYS} күн</p>`;
  document.querySelector("#list").innerHTML = findRoutes(word).map(t =>
    `<article class="room"><h3>${t.name}</h3><p>${t.price} ₸</p>${days}</article>`).join("");
}
document.querySelector("#search").oninput = e => show(e.target.value);
show("");
