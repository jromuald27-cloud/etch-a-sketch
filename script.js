const container = document.getElementById('grid-container');

const gridButton = document.getElementById('gridButton');

function newGrid(gridInput) {
    container.innerHTML = "";

    const totalSquares = gridInput * gridInput;
    const squareSize = 800 / gridInput;

    for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement('div');
    square.classList.add('square');

square.style.boxSizing = "border-box";
square.style.width = squareSize + "px";
square.style.height = squareSize + "px";
square.style.border = "1px solid black";

square.addEventListener('mouseover', changeColor);
    container.appendChild(square);

}
}

gridButton.addEventListener("click", () => {
   let gridInput = prompt("How many squares per side?");

    if (gridInput > 100) {
        alert("Please enter a number less than or equal to 100.");
        return;
    }

    newGrid(gridInput);
});



function changeColor(){
    this.style.backgroundColor = "blue";
}


container.style.display = "flex";
container.style.flexWrap = "wrap";
container.style.width = "800px";
container.style.height = "800px";


newGrid(16); // Initialize with a default grid size of 16x16