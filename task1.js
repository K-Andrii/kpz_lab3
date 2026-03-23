// базовий логер з кольорами
class Logger {
    log(msg) { console.log(`\x1b[32m%s\x1b[0m`, msg); } // зелений
    error(msg) { console.log(`\x1b[31m%s\x1b[0m`, msg); } // червоний
    warn(msg) { console.log(`\x1b[33m%s\x1b[0m`, msg); } // оранжевий
}

// запис у файл (імітація)
class FileWriter {
    write(text) { console.log(`записано у файл: ${text}`); }
    writeLine(text) { console.log(`записано рядок: ${text}\n`); }
}

// адаптер для логування у файл
class FileLoggerAdapter {
    constructor(writer) {
        this.writer = writer;
    }
    log(msg) { this.writer.write(`[LOG]: ${msg}`); }
    error(msg) { this.writer.writeLine(`[ERROR]: ${msg}`); }
    warn(msg) { this.writer.write(`[WARN]: ${msg}`); }
}

// перевірка
const writer = new FileWriter();
const adapter = new FileLoggerAdapter(writer);

adapter.log("система запущена");
adapter.error("критична помилка доступу");