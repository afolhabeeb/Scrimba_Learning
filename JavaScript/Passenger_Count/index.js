// document.getElementById("count-el").innerText = 7;

let countEl = document.getElementById("count-el");
let count = 0;

let saveEl = document.getElementById("save-el");
function increment() {
    count += 1;
    countEl.textContent = count;
}

function save() {
    let totalCount = count + " - ";
    saveEl.textContent += totalCount;

    countEl.textContent = 0;
    count = 0;
}

count = 0;
countEl.textContent = 0; // Reset the counter to 0