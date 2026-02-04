const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.post("/proxy", async (req, res) => {
  let { url } = req.body;
  if (!url.startsWith("http")) url = "https://" + url;

  try {
    const r = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    res.send(await r.text());
  } catch {
    res.send("<h1 style='color:#ff2fd0'>ACCESS FAILED</h1>");
  }
});

app.listen(process.env.PORT || 3000);
