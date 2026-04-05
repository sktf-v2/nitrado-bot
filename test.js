import fetch from "node-fetch";
import "dotenv/config";

const url = "https://api.nitrado.net/services";

fetch(url, {
  headers: {
    Authorization: `Bearer ${process.env.NITRADO_TOKEN}`
  }
})
  .then(res => res.json())
  .then(json => {
    console.log(JSON.stringify(json, null, 2));
  })
  .catch(err => console.error(err));
