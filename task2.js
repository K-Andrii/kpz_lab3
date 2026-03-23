class Hero {
    constructor(name) {
        this.name = name;
        this.power = 10;
    }
    getInfo() {
        return `${this.name} [сила: ${this.power}]`;
    }
}

// конкретні класи героїв
class Warrior extends Hero { constructor(name) { super(name); this.power = 50; } }
class Mage extends Hero { constructor(name) { super(name); this.power = 20; } }

// базовий декоратор для шмоток
class InventoryDecorator {
    constructor(hero) { this.hero = hero; }
    getInfo() { return this.hero.getInfo(); }
}

// додано артефакт "Нічна зоря"
class NightStarDecorator extends InventoryDecorator {
    getInfo() { return super.getInfo() + " + Артефакт 'Нічна зоря' (+30 ваги)"; }
}

// додано екзоскелет
class ExoskeletonDecorator extends InventoryDecorator {
    getInfo() { return super.getInfo() + " + Екзоскелет 'Воля' (+100 захисту)"; }
}

// запуск: на героя начіплено кілька предметів одночасно
let stalker = new Warrior("Мічений");
stalker = new NightStarDecorator(stalker);
stalker = new ExoskeletonDecorator(stalker);

console.log(stalker.getInfo());