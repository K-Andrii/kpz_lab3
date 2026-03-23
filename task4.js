// реалізовано базовий читач тексту
class SmartTextReader {
    read(content) {
        return content.split('\n').map(line => line.split(''));
    }
}

// додано проксі з логуванням результатів
class SmartTextChecker {
    constructor(reader) { this.reader = reader; }
    read(content) {
        console.log("відкрито файл...");
        const data = this.reader.read(content);
        console.log(`успішно прочитано рядків: ${data.length}`);

        let totalChars = 0;
        data.forEach(line => totalChars += line.length);
        console.log(`загальна кількість символів: ${totalChars}`);

        console.log("закрито файл.");
        return data;
    }
}

// створено проксі з обмеженням доступу за регуляркою
class SmartTextReaderLocker {
    constructor(reader, pattern) {
        this.reader = reader;
        this.regex = new RegExp(pattern);
    }
    read(filename, content) {
        if (this.regex.test(filename)) {
            console.log("Access denied! Цей файл заблоковано.");
            return null;
        }
        return this.reader.read(content);
    }
}

// запуск перевірки
const baseReader = new SmartTextReader();
const checker = new SmartTextChecker(baseReader);
const locker = new SmartTextReaderLocker(checker, "secret");

console.log("--- спроба прочитати звичайний файл ---");
locker.read("notes.txt", "hello\nworld");

console.log("\n--- спроба прочитати секретний файл ---");
locker.read("secret_passwords.txt", "12345");