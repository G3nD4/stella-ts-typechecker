import { CommonTokenStream, CharStream, FileStream } from "antlr4";
import StellaLexer from "./stella/stellaLexer";
import StellaParser from "./stella/stellaParser";
import { AstTransformer } from "./visitors";
import { typecheckProgram } from "./typechecker";
import { PrettyPrinter } from "./pretty-printer";

let inputStream: CharStream;

if (process.argv.length === 2) {
  // Read from stdin using CharStream's fromStream method
  // Note: This block must be async if you want to await fromStream
  // For simplicity, we use sync read here
  const data = require("fs").readFileSync(0, "utf-8");
  inputStream = new CharStream(data);
} else if (process.argv.length === 3) {
  inputStream = new FileStream(process.argv[2]);
} else {
  throw "Usage: node index.js [path/to/file.stella]";
}

const lexer = new StellaLexer(inputStream);
const tokenStream = new CommonTokenStream(lexer);
const parser = new StellaParser(tokenStream);

// The entry point for parsing is a "program"
const program = parser.program();

const t = new AstTransformer();
const ast = t.visitProgram(program);
// console.log(JSON.stringify(ast, (k, v) => v ?? null, 4));
typecheckProgram(ast);
// console.log(new PrettyPrinter().visitProgram(program));
