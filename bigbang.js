const fs = require("fs");

function buildArray() {
  const arr = [];
  for (let n = 1; n <= 100; n++) {
    if (n % 15 === 0) {
      arr.push("BIGBANG");
    } else if (n % 3 === 0) {
      arr.push("BIG");
    } else if (n % 5 === 0) {
      arr.push("BANG");
    } else {
      arr.push(String(n));
    }
  }
  return arr;
}

function main() {
  const result = buildArray();
  fs.writeFileSync("output.json", JSON.stringify(result, null, 2));
  console.log("✅ Wrote output.json with", result.length, "items.");
}

main();
