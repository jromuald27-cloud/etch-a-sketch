const container = document.getElementById('grid-container');
for (let i = 0; i < 256; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    container.appendChild(square);

square.style.boxSizing = "border-box";
square.style.width = "50px";
square.style.height = "50px";
square.style.border = "1px solid black";
}

container.style.display = "flex";
container.style.flexWrap = "wrap";
container.style.width = "800px";
container.style.height = "800px";


