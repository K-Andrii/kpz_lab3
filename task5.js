// базовий вузол
class LightNode {
    get outerHTML() { return ""; }
}

// текстовий вузол (тільки текст)
class LightTextNode extends LightNode {
    constructor(text) { super(); this.text = text; }
    get outerHTML() { return this.text; }
}

// елементний вузол (тег)
class LightElementNode extends LightNode {
    constructor(tag, display, closing, classes = []) {
        super();
        this.tag = tag;
        this.display = display;
        this.closing = closing;
        this.classes = classes;
        this.children = [];
    }

    add(node) { this.children.push(node); }

    get innerHTML() {
        return this.children.map(c => c.outerHTML).join('');
    }

    get outerHTML() {
        const cls = this.classes.length ? ` class="${this.classes.join(' ')}"` : '';
        const open = `<${this.tag}${cls}>`;
        if (this.closing === 'single') return open;
        return `${open}${this.innerHTML}</${this.tag}>`;
    }
}

// побудовано структуру списку
const table = new LightElementNode('table', 'block', 'double');
const tr = new LightElementNode('tr', 'block', 'double');
const td = new LightElementNode('td', 'inline', 'double', ['cell']);

td.add(new LightTextNode("Item: Gauss Rifle"));
tr.add(td);
table.add(tr);

console.log("результат верстки:");
console.log(table.outerHTML);