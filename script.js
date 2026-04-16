function show(id, btn) {
  document.querySelectorAll(".section").forEach(s => s.style.display = "none");
  document.getElementById(id).style.display = "block";

  document.querySelectorAll(".sidebar button").forEach(b => b.classList.remove("activeBtn"));
  if (btn) btn.classList.add("activeBtn");
}

/* HOME DASHBOARD */
function loadDashboard() {
  Promise.all([
    fetch("/getLost").then(res => res.json()),
    fetch("/getFound").then(res => res.json()),
    fetch("/matches").then(res => res.json())
  ])
  .then(([lost, found, match]) => {
    document.getElementById("totalLost").innerText = lost.length;
    document.getElementById("totalFound").innerText = found.length;
    document.getElementById("totalMatch").innerText = match.length;
  });
}

function goHome() {
  show("home");
  loadDashboard();

  document.querySelectorAll(".sidebar button").forEach(b => b.classList.remove("activeBtn"));
}

/* ADD LOST */
function addLost() {
  fetch("/addLost", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: lName.value,
      student: lStudent.value,
      item: lItem.value,
      place: lPlace.value
    })
  }).then(() => {
    lName.value = "";
    lStudent.value = "";
    lItem.value = "";
    lPlace.value = "";

    loadLost();
    show("viewLost");
  });
}

/* ADD FOUND */
function addFound() {
  fetch("/addFound", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: fName.value,
      student: fStudent.value,
      item: fItem.value,
      place: fPlace.value
    })
  }).then(() => {
    fName.value = "";
    fStudent.value = "";
    fItem.value = "";
    fPlace.value = "";

    loadFound();
    show("viewFound");
  });
}

/* LOAD LOST TABLE */
function loadLost() {
  fetch("/getLost")
    .then(res => res.json())
    .then(data => {
      lostList.innerHTML = "";

      data.forEach(i => {
        lostList.innerHTML += `
        <tr>
          <td>${i.name}</td>
          <td>${i.student}</td>
          <td>${i.item}</td>
          <td>${i.place}</td>
        </tr>`;
      });
    });
}

/* LOAD FOUND TABLE */
function loadFound() {
  fetch("/getFound")
    .then(res => res.json())
    .then(data => {
      foundList.innerHTML = "";

      data.forEach(i => {
        foundList.innerHTML += `
        <tr>
          <td>${i.name}</td>
          <td>${i.student}</td>
          <td>${i.item}</td>
          <td>${i.place}</td>
        </tr>`;
      });
    });
}

/* MATCHES */
function loadMatches() {
  fetch("/matches")
    .then(res => res.json())
    .then(data => {
      matchList.innerHTML = "";

      if (data.length === 0) {
        matchList.innerHTML = `<li class="no-result">No matches found</li>`;
        return;
      }

      data.forEach(m => {
        matchList.innerHTML += `
          <li>
            ${m.item} - ${m.place}
          </li>
        `;
      });

      loadLost();
      loadFound();
    });
}

/* SEARCH */
function searchItem() {
  const q = document.getElementById("searchInput").value;

  fetch("/search?q=" + q)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("result");
      list.innerHTML = "";

      if (data.length === 0) {
        list.innerHTML = `<li class="no-result">No items found</li>`;
        return;
      }

      data.forEach(i => {
        list.innerHTML += `
          <li>
            ${i.item} - ${i.place} (${i.name})
          </li>
        `;
      });
    });
}

/* DEFAULT LOAD */
window.onload = () => {
  show("home");
  loadDashboard();
};