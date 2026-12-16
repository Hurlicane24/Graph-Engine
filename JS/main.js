const sandbox = document.getElementById("sandbox");
const palette = document.getElementById("palette");
const clientBottom = sandbox.clientTop;
const clientRight = sandbox.clientLeft;
//Get palette vertex element for cloning
const paletteVertex = document.querySelector('#palette .vertex');

//Size of vertex
const SIZE = 46;

const graph = new Graph();

//Allow dropping on the sandbox
sandbox.addEventListener("dragover", (e) => {e.preventDefault();});

//Handle drop event
const field = document.getElementById("field");

sandbox.addEventListener('drop', (e) => {
    e.preventDefault();

    const r = field.getBoundingClientRect();
    const fx = Math.min(Math.max((e.clientX - r.left) / r.width,  0), 1);
    const fy = Math.min(Math.max((e.clientY - r.top)  / r.height, 0), 1);

    const vertex = document.createElement('div');
    vertex.className = 'vertex';
    vertex.style.left = (fx * 100) + '%';
    vertex.style.top  = (fy * 100) + '%';

    const ID = graph.addVertex();
    vertex.dataset.id = ID;

    field.appendChild(vertex);
});

//Make drag image have transparent background
paletteVertex.addEventListener('dragstart', (e) => {
    const ghost = paletteVertex.cloneNode(true);
    ghost.style.position = 'absolute';
    ghost.style.top = '-1000px';
    ghost.style.left = '-1000px';
    ghost.style.margin = '0';
    document.body.appendChild(ghost);

    e.dataTransfer.setDragImage(ghost, ghost.offsetWidth / 2, ghost.offsetHeight / 2);
    setTimeout(() => ghost.remove(), 0);
});