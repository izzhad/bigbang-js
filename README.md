# BIG BANG Array Generator (JavaScript / Node.js)

This script generates an array from 1 to 100 with the rules:

- Multiples of 3 → `"BIG"`
- Multiples of 5 → `"BANG"`
- Multiples of both 3 and 5 → `"BIGBANG"`
- Other numbers → string form (e.g. `"1"`, `"2"`)

The result is saved to `output.json`.

---

## Requirements
- [Node.js](https://nodejs.org/) installed on your laptop

---

## How to Run

1. Clone/download this repo  
2. Open a terminal in the repo folder  
3. Run the script:

```bash
node bigbang.js
```

4. You’ll see `output.json` generated with the full array.

---

## Example Output

First 15 items:

```json
[
  "1",
  "2",
  "BIG",
  "4",
  "BANG",
  "BIG",
  "7",
  "8",
  "BIG",
  "BANG",
  "11",
  "BIG",
  "13",
  "14",
  "BIGBANG"
]

