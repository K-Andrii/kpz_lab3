// спільні дані тегів (Flyweight)
class ElementType {
    constructor(tag, display, closing) {
        this.tag = tag;
        this.display = display;
        this.closing = closing;
    }
}

// фабрика для типів (кешування)
class TypeFactory {
    constructor() { this.types = {}; }
    get(tag, display, closing) {
        const key = `${tag}_${display}_${closing}`;
        if (!this.types[key]) {
            this.types[key] = new ElementType(tag, display, closing);
        }
        return this.types[key];
    }
}

const factory = new TypeFactory();
const elements = [];

// імітація обробки книги
const bookLines = [
    "The Tragedy of Romeo and Juliet", // h1
    "Scene I", // h2 (<20 chars)
    " Enter Sampson and Gregory.", // blockquote (starts with space)
    "The two servants of the Capulet family discuss the feud." // p
];

bookLines.forEach((line, index) => {
    let type;
    if (index === 0) type = factory.get('h1', 'block', 'double');
    else if (line.length < 20) type = factory.get('h2', 'block', 'double');
    else if (line.startsWith(' ')) type = factory.get('blockquote', 'block', 'double');
    else type = factory.get('p', 'block', 'double');

    //лише текст та посилання на спільний тип
    elements.push({ type, text: line });
});

console.log(`оброблено рядків: ${elements.length}`);
console.log(`використано унікальних об'єктів-типів: ${Object.keys(factory.types).length}`);
console.log("пам'ять зекономлена за рахунок спільного використання властивостей тегів.");