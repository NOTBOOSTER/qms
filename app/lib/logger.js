const nodeColors = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  dim: "\x1b[2m",
};

const browserColors = {
  red: "color: #E63946; font-weight: bold;",
  green: "color: #2A9D8F; font-weight: bold;",
  yellow: "color: #E9C46A; font-weight: bold;",
  blue: "color: #457B9D; font-weight: bold;",
  magenta: "color: #8338EC; font-weight: bold;",
  cyan: "color: #00B4D8; font-weight: bold;",
  dim: "color: #6c757d;",
};

const isBrowser = typeof window !== "undefined";
const isProduction = process.env.NODE_ENV === "production";

export class Logger {
  constructor(context) {
    this.context = context;
  }

  log(message, ...args) {
    this.print("INFO", message, ...args);
  }

  info(message, ...args) {
    this.print("INFO", message, ...args);
  }

  success(message, ...args) {
    this.print("SUCCESS", message, ...args);
  }

  wait(message, ...args) {
    this.print("WAIT", message, ...args);
  }

  warn(message, ...args) {
    this.print("WARN", message, ...args);
  }

  error(message, ...args) {
    this.print("ERROR", message, ...args);
  }

  debug(message, ...args) {
    if (isProduction) return;
    this.print("DEBUG", message, ...args);
  }

  print(level, message, ...args) {
    const timestamp = new Date().toLocaleTimeString();
    const levelTag = `[${level}]`.padEnd(9, " ");
    const contextTag = `[${this.context}]`;

    if (isBrowser) {
      this.printBrowser(level, levelTag, timestamp, contextTag, message, args);
    } else {
      this.printNode(level, levelTag, timestamp, contextTag, message, args);
    }
  }

  printNode(level, levelTag, timestamp, contextTag, message, args) {
    const { reset, red, green, yellow, blue, magenta, cyan, dim } = nodeColors;

    let color = reset;
    if (level === "SUCCESS") color = green;
    if (level === "WAIT") color = blue;
    if (level === "WARN") color = yellow;
    if (level === "ERROR") color = red;
    if (level === "DEBUG") color = magenta;

    console.log(
      `${color}${levelTag}${reset}`,
      `${dim}${timestamp}${reset}`,
      `${cyan}${contextTag}${reset}`,
      message,
      ...(args.length ? args : [])
    );
  }

  printBrowser(level, levelTag, timestamp, contextTag, message, args) {
    const { red, green, yellow, blue, magenta, cyan, dim } = browserColors;

    let levelColor = "";
    if (level === "SUCCESS") levelColor = green;
    if (level === "WAIT") levelColor = blue;
    if (level === "WARN") levelColor = yellow;
    if (level === "ERROR") levelColor = red;
    if (level === "DEBUG") levelColor = magenta;

    console.log(
      `%c${levelTag}%c${timestamp} %c${contextTag}`,
      levelColor,
      dim,
      cyan,
      message,
      ...args
    );
  }
}

export default Logger;
