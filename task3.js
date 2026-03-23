//різні способи малювання
class VectorRenderer {
    render(name) { console.log(`фігура ${name} намальована як вектор (лінії)`); }
}

class RasterRenderer {
    render(name) { console.log(`фігура ${name} намальована як растр (пікселі)`); }
}

// створено міст між фігурою та рендером
class Shape {
    constructor(renderer) { this.renderer = renderer; }
}

class Circle extends Shape {
    draw() { this.renderer.render("Коло"); }
}

class Square extends Shape {
    draw() { this.renderer.render("Квадрат"); }
}

// перевірка: фігура малюється обраним двигуном
const vectorSquare = new Square(new VectorRenderer());
const rasterCircle = new Circle(new RasterRenderer());

vectorSquare.draw();
rasterCircle.draw();