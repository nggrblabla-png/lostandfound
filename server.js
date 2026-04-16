const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

function read(file) {
  if (!fs.existsSync(file)) return [];

  let lines = fs.readFileSync(file, "utf-8").split("\n");
  let data = [];

  for (let i = 0; i < lines.length; i += 4) {
    if (lines[i]) {
      data.push({
        name: lines[i],
        student: lines[i + 1],
        item: lines[i + 2],
        place: lines[i + 3]
      });
    }
  }

  return data;
}

function write(file, data) {
  let text = "";

  data.forEach(i => {
    text += i.name + "\n" + i.student + "\n" + i.item + "\n" + i.place + "\n";
  });

  fs.writeFileSync(file, text);
}

/* ADD LOST */
app.post("/addLost", (req, res) => {
  let data = read("lost.txt");

  if (!req.body.name || !req.body.student || !req.body.item || !req.body.place) {
    return res.json({ error: "empty" });
  }

  if (data.length >= 20) {
    return res.json({ error: "limit" });
  }

  data.push(req.body);
  write("lost.txt", data);

  res.json({ success: true });
});

/* ADD FOUND */
app.post("/addFound", (req, res) => {
  let data = read("found.txt");

  if (!req.body.name || !req.body.student || !req.body.item || !req.body.place) {
    return res.json({ error: "empty" });
  }

  if (data.length >= 20) {
    return res.json({ error: "limit" });
  }

  data.push(req.body);
  write("found.txt", data);

  res.json({ success: true });
});

/* GET DATA */
app.get("/getLost", (req, res) => res.json(read("lost.txt")));
app.get("/getFound", (req, res) => res.json(read("found.txt")));

/* MATCHES + AUTO DELETE */
app.get("/matches", (req, res) => {
  let lost = read("lost.txt");
  let found = read("found.txt");

  let newLost = [];
  let newFound = [...found];
  let matches = [];

  lost.forEach(l => {
    let i = newFound.findIndex(f =>
      l.item.toLowerCase() === f.item.toLowerCase() &&
      l.place.toLowerCase() === f.place.toLowerCase()
    );

    if (i !== -1) {
      matches.push({
        item: l.item,
        place: l.place,
        name: l.name
      });

      newFound.splice(i, 1);
    } else {
      newLost.push(l);
    }
  });

  write("lost.txt", newLost);
  write("found.txt", newFound);

  res.json(matches);
});

/* SEARCH */
app.get("/search", (req, res) => {
  let q = (req.query.q || "").toLowerCase();

  let data = [
    ...read("lost.txt"),
    ...read("found.txt")
  ];

  let result = data.filter(i =>
    i.item.toLowerCase().includes(q)
  );

  res.json(result);
});

/* SERVER */
app.listen(3000, () => console.log("running"));