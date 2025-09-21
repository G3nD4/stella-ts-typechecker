"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typecheckProgram = void 0;
function crashWith(tag, msg) {
    var full = "".concat(tag, " \u2014 ").concat(msg);
    // Print and exit with failure to satisfy the homework requirement
    // (message must contain exactly one of the tags somewhere; we include it once)
    console.error(full);
    // ensure non-zero exit
    process.exitCode = 1;
    throw new Error(full);
}
function typeEquals(a, b) {
    if (a.type !== b.type)
        return false;
    switch (a.type) {
        case "TypeNat":
        case "TypeBool":
        case "TypeUnit":
        case "TypeTop":
        case "TypeBottom":
        case "TypeAuto":
            return true;
        case "TypeTuple":
            return (b.type === "TypeTuple" &&
                a.types.length === b.types.length &&
                a.types.every(function (t, i) { return typeEquals(t, b.types[i]); }));
        case "TypeFun":
            return (b.type === "TypeFun" &&
                a.parametersTypes.length === b.parametersTypes.length &&
                a.parametersTypes.every(function (t, i) {
                    return typeEquals(t, b.parametersTypes[i]);
                }) &&
                typeEquals(a.returnType, b.returnType));
        default:
            // Fallback: compare JSON as conservative option
            return JSON.stringify(a) === JSON.stringify(b);
    }
}
function typeToString(t) {
    switch (t.type) {
        case "TypeNat":
            return "nat";
        case "TypeBool":
            return "bool";
        case "TypeUnit":
            return "unit";
        case "TypeTuple":
            return "(".concat(t.types.map(typeToString).join(", "), ")");
        case "TypeFun":
            return "(".concat(t.parametersTypes
                .map(typeToString)
                .join(","), ") -> ").concat(typeToString(t.returnType));
        default:
            return JSON.stringify(t);
    }
}
function typecheckProgram(ast) {
    try {
        // Ensure main exists
        var hasMain = ast.declarations.some(function (d) { return d.type === "DeclFun" && d.name === "main"; });
        if (!hasMain)
            crashWith("ERROR_MISSING_MAIN", "program is missing `main` function");
        for (var _i = 0, _a = ast.declarations; _i < _a.length; _i++) {
            var decl = _a[_i];
            switch (decl.type) {
                case "DeclFun":
                    typecheckFunctionDecl(decl);
                    break;
                default:
                    // other declaration kinds are ignored for this homework
                    break;
            }
        }
    }
    catch (e) {
        // If crashWith already set exitCode and printed, rethrow to stop execution during compilation/runtime
        if (process.exitCode && process.exitCode !== 0)
            throw e;
        throw e;
    }
}
exports.typecheckProgram = typecheckProgram;
function typecheckFunctionDecl(decl) {
    console.log("Checking the function \"".concat(decl.name, "\"..."));
    // Homework assumes functions with exactly one parameter
    if (decl.parameters.length !== 1) {
        crashWith("ERROR_UNEXPECTED_TYPE_FOR_PARAMETER", "function ".concat(decl.name, " must have exactly one parameter"));
    }
    var param = decl.parameters[0];
    // If a parameter type is 'TypeAuto' in a parameter declaration of an anonymous function,
    // treat it as unexpected per spec for anonymous functions.
    if (param.paramType.type === "TypeAuto") {
        crashWith("ERROR_UNEXPECTED_TYPE_FOR_PARAMETER", "unexpected parameter type for function ".concat(decl.name));
    }
    var env = new Map();
    env.set(param.name, param.paramType);
    var bodyType = inferExprType(decl.returnValue, env);
    if (decl.returnType) {
        if (!typeEquals(bodyType, decl.returnType)) {
            crashWith("ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION", "return type mismatch in function ".concat(decl.name, ": expected ").concat(typeToString(decl.returnType), ", got ").concat(typeToString(bodyType)));
        }
    }
}
function inferExprType(expr, env) {
    switch (expr.type) {
        case "ConstBool":
            return { type: "TypeBool" };
        case "ConstInt":
            return { type: "TypeNat" };
        case "Unit":
            return { type: "TypeUnit" };
        case "Var": {
            var v = expr;
            var t = env.get(v.name);
            if (!t)
                crashWith("ERROR_UNDEFINED_VARIABLE", "undefined variable ".concat(v.name));
            return t;
        }
        case "If": {
            var node = expr;
            var condT = inferExprType(node.condition, env);
            if (condT.type !== "TypeBool")
                crashWith("ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION", "condition of if must be bool");
            var thenT = inferExprType(node.thenExpr, env);
            var elseT = inferExprType(node.elseExpr, env);
            if (!typeEquals(thenT, elseT))
                crashWith("ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION", "branches of if have different types");
            return thenT;
        }
        case "Abstraction": {
            var a = expr;
            if (a.parameters.length !== 1)
                crashWith("ERROR_UNEXPECTED_TYPE_FOR_PARAMETER", "anonymous function must have exactly one parameter");
            var p = a.parameters[0];
            if (p.paramType.type === "TypeAuto")
                crashWith("ERROR_UNEXPECTED_TYPE_FOR_PARAMETER", "unexpected type for parameter of anonymous function");
            var newEnv = new Map(env);
            newEnv.set(p.name, p.paramType);
            var returnT = inferExprType(a.returnValue, newEnv);
            var funType = {
                type: "TypeFun",
                parametersTypes: [p.paramType],
                returnType: returnT,
            };
            return funType;
        }
        case "Application": {
            var app = expr;
            var funT = inferExprType(app.function, env);
            if (funT.type !== "TypeFun")
                crashWith("ERROR_NOT_A_FUNCTION", "expected a function in application");
            if (app.arguments.length !== funT.parametersTypes.length)
                crashWith("ERROR_NOT_A_FUNCTION", "wrong number of arguments");
            for (var i = 0; i < app.arguments.length; i++) {
                var at = inferExprType(app.arguments[i], env);
                var pt = funT.parametersTypes[i];
                if (!typeEquals(at, pt))
                    crashWith("ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION", "argument ".concat(i, " type mismatch: expected ").concat(typeToString(pt), ", got ").concat(typeToString(at)));
            }
            return funT.returnType;
        }
        case "Tuple": {
            var tup = expr;
            var types = tup.exprs.map(function (e) { return inferExprType(e, env); });
            var t = { type: "TypeTuple", types: types };
            return t;
        }
        case "DotTuple": {
            var d = expr;
            var et = inferExprType(d.expr, env);
            if (et.type !== "TypeTuple")
                crashWith("ERROR_NOT_A_TUPLE", "dot-tuple on non-tuple expression");
            var idx = d.index;
            if (idx < 0 || idx >= et.types.length)
                crashWith("ERROR_UNEXPECTED_TUPLE", "tuple index out of range");
            return et.types[idx];
        }
        case "Let": {
            var l = expr;
            var newEnv = new Map(env);
            for (var _i = 0, _a = l.patternBindings; _i < _a.length; _i++) {
                var pb = _a[_i];
                handlePatternBinding(pb, newEnv);
            }
            return inferExprType(l.body, newEnv);
        }
        default:
            // For constructs not required by the homework we conservatively error
            crashWith("ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION", "type checking of '".concat(expr.type, "' not implemented"));
    }
}
function handlePatternBinding(pb, env) {
    var pat = pb.pattern;
    // Homework allows assuming patterns are just variables (PatternVar)
    if (pat.type === "PatternVar") {
        var pv = pat;
        var rhsT = inferExprType(pb.rhs, env);
        env.set(pv.name, rhsT);
        return;
    }
    crashWith("ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION", "only variable patterns are supported in let-bindings");
}
