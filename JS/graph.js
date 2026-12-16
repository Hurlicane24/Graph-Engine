class Graph {
    #order = 0;
    #size = 0;
    #vertices = [];
    #adjacencyList = new Map();
    #adjacencyMatrix = [];
    #ID = 0;

    constructor() {

    }

    resizeAdjacencyMatrix() {
        const newMatrix = Array(this.#order**2).fill(0)
        let curIndex = 0;
        for(let i = 0; i < (this.#order - 1)**2; i++) {
            if(curIndex % (this.#order - 1) == 0) {
                curIndex++;
            }
            newMatrix[curIndex] = this.#adjacencyMatrix[i];
            curIndex++;
        }
        this.#adjacencyMatrix = newMatrix;
    }

    addVertex() {
        const vertex = this.#ID++;
        this.#order++;
        this.#vertices.push(vertex);
        this.#adjacencyList.set(vertex, []);  
        this.resizeAdjacencyMatrix(); 
        return vertex;
    }
}
