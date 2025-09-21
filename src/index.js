"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var antlr4_1 = require("antlr4");
var stellaLexer_1 = require("./stella/stellaLexer");
var stellaParser_1 = require("./stella/stellaParser");
var visitors_1 = require("./visitors");
var typechecker_1 = require("./typechecker");
var inputStream;
if (process.argv.length === 2) {
    // Read from stdin using CharStream's fromStream method
    // Note: This block must be async if you want to await fromStream
    // For simplicity, we use sync read here
    var data = require("fs").readFileSync(0, "utf-8");
    inputStream = new antlr4_1.CharStream(data);
}
else if (process.argv.length === 3) {
    inputStream = new antlr4_1.FileStream(process.argv[2]);
}
else {
    throw "Usage: node index.js [path/to/file.stella]";
}
var lexer = new stellaLexer_1.default(inputStream);
var tokenStream = new antlr4_1.CommonTokenStream(lexer);
var parser = new stellaParser_1.default(tokenStream);
// The entry point for parsing is a "program"
var program = parser.program();
var t = new visitors_1.AstTransformer();
var ast = t.visitProgram(program);
// console.log(JSON.stringify(ast, (k, v) => v ?? null, 4));
(0, typechecker_1.typecheckProgram)(ast);
// console.log(new PrettyPrinter().visitProgram(program));
