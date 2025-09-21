import type {
  DeclFun,
  Program,
  Expr,
  Type,
  Tuple as TupleNode,
  Var,
  Abstraction,
  Application,
  Inl,
  Inr,
  List as ListNode,
  If,
  Let,
  PatternVar,
  TypeFun,
  TypeTuple,
  TypeList,
  TypeUnit,
  TypeBool,
  TypeNat,
  DotTuple,
  Pattern,
} from "./ast";
import {
  crashWith,
  globalFunctions,
  registerFunctions,
  registerParam,
  typeToString,
  declaredExceptionType,
} from "./utils";

function typeEquals(a: Type, b: Type): boolean {
  if (a.type !== b.type) return false;
  switch (a.type) {
    case "TypeNat":
    case "TypeBool":
    case "TypeUnit":
    case "TypeTop":
    case "TypeBottom":
      return true;
    case "TypeTuple":
      return (
        b.type === "TypeTuple" &&
        a.types.length === b.types.length &&
        a.types.every((t, i) => typeEquals(t, b.types[i]))
      );
    case "TypeFun":
      return (
        b.type === "TypeFun" &&
        a.parametersTypes.length === b.parametersTypes.length &&
        a.parametersTypes.every((t, i) =>
          typeEquals(t, b.parametersTypes[i])
        ) &&
        typeEquals(a.returnType, b.returnType)
      );
    default:
      return JSON.stringify(a) === JSON.stringify(b);
  }
}

function formatVariantType(variantType: any): string {
  const fields = variantType.fieldTypes
    .map((f: any) =>
      f.fieldType ? `${f.label} : ${typeToString(f.fieldType)}` : f.label
    )
    .join(", ");
  return `<| ${fields} |>`;
}

function formatVariantExpression(variant: any): string {
  if (variant.expr) {
    return `<| ${variant.label} = ${formatExpressionValue(variant.expr)} |>`;
  } else {
    return `<| ${variant.label} |>`;
  }
}

function formatExpressionValue(expr: any): string {
  switch (expr.type) {
    case "ConstInt":
      return expr.value.toString();
    case "ConstBool":
      return expr.value.toString();
    case "Unit":
      return "unit";
    case "Var":
      return expr.name;
    case "Succ":
      return "succ(...)";
    case "Abstraction":
      if (expr.parameters && expr.parameters.length > 0) {
        const params = expr.parameters
          .map((p: any) => `${p.name} : ${typeToString(p.paramType)}`)
          .join(", ");
        return `fn (${params})\n{\n  return ...\n}`;
      }
      return "fn (...) { return ... }";
    default:
      return "...";
  }
}

export function typecheckProgram(ast: Program, expectedType?: Type) {
  const hasMain = ast.declarations.some(
    (d) => d.type === "DeclFun" && d.name === "main"
  );
  if (!hasMain)
    crashWith(
      "ERROR_MISSING_MAIN",
      "main function is not found in the program"
    );

  // Register global functions for cross-reference checks
  registerFunctions(ast);

  for (const decl of ast.declarations) {
    if (decl.type == "DeclFun") {
      typecheckFunctionDecl(decl, expectedType);
    }
  }
}

function typecheckFunctionDecl(decl: DeclFun, expectedType?: Type) {
  console.log(`Checking function: "${decl.name}"`);
  // Functions have exactly one parameter (from week 2)
  if (decl.parameters.length !== 1) {
    crashWith("NOT SUPPOSED TO HAPPEN", `Functions have exactly one parameter`);
  }

  const param = decl.parameters[0];
  const env: Map<string, Type> = new Map();
  // Add all functions from globalFunctions to the environment
  for (const [funcName, funcDecl] of globalFunctions) {
    env.set(funcName, {
      type: "TypeFun",
      parametersTypes: funcDecl.parameters.map((p) => p.paramType),
      returnType: funcDecl.returnType ?? ({ type: "TypeUnit" } as TypeUnit),
    } as TypeFun);
  }

  registerParam(param, env);

  const bodyType = inferExprType(
    decl.returnValue,
    env,
    decl.returnType ?? expectedType
  );

  // If the declared return type and the body are functions =>
  // crash with parameter type mismatch with a specific tag.
  if (decl.returnType && decl.returnType.type === "TypeFun") {
    if (bodyType.type === "TypeFun") {
      const expectedParam = decl.returnType.parametersTypes[0];
      const actualParam = bodyType.parametersTypes[0];
      if (!typeEquals(expectedParam, actualParam)) {
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_PARAMETER",
          `parameter type mismatch: expected ${typeToString(
            expectedParam
          )}, got ${typeToString(actualParam)}`
        );
      }
    }
  }

  if (decl.returnType) {
    if (!typeEquals(bodyType, decl.returnType)) {
      crashWith(
        "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
        `return type mismatch in function ${decl.name}: expected ${typeToString(
          decl.returnType
        )}, got ${typeToString(bodyType)}`
      );
    }
  }
}

function inferExprType(
  expr: Expr,
  env: Map<string, Type>,
  expectedType?: Type
): Type {
  switch (expr.type) {
    case "ConstBool":
      return { type: "TypeBool" } as TypeBool;
    case "ConstInt":
      return { type: "TypeNat" } as TypeNat;
    case "Unit":
      return { type: "TypeUnit" } as TypeUnit;
    case "Var": {
      const v = expr as Var;
      const t = env.get(v.name);
      if (!t)
        crashWith("ERROR_UNDEFINED_VARIABLE", `undefined variable ${v.name}`);
      return t;
    }
    case "If": {
      const node = expr as If;
      const condType = inferExprType(node.condition, env, undefined);
      if (condType.type !== "TypeBool")
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "condition of if must be bool"
        );
      const thenType = inferExprType(node.thenExpr, env, expectedType);
      const elseType = inferExprType(node.elseExpr, env, expectedType);
      if (!typeEquals(thenType, elseType))
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "branches of if have different types"
        );
      return thenType;
    }
    case "Succ": {
      const s = expr as any;
      const t = inferExprType(s.expr, env);
      if (t.type !== "TypeNat")
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "argument of succ must be nat"
        );
      return { type: "TypeNat" } as TypeNat;
    }
    case "Sequence": {
      // expect left op type is unit
      const seq: any = expr;
      const t1 = inferExprType(seq.expr1, env, { type: "TypeUnit" } as any);
      if (t1.type !== "TypeUnit")
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "first expression of a sequence must be unit"
        );
      // return type is return type of second
      return inferExprType(seq.expr2, env, expectedType);
    }
    case "NatPred": {
      const p = expr as any;
      const t = inferExprType(p.expr, env);
      if (t.type !== "TypeNat")
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "argument of pred must be nat"
        );
      return { type: "TypeNat" } as TypeNat;
    }
    case "NatIsZero": {
      const z = expr as any;
      const t = inferExprType(z.expr, env);
      if (t.type !== "TypeNat")
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "argument of iszero must be nat"
        );
      return { type: "TypeBool" } as TypeBool;
    }
    case "Abstraction": {
      const abstraction = expr as Abstraction;
      // If we expect function, firstly check parameter types
      // to report parameter type mismatch before going deeper
      if (expectedType && expectedType.type === "TypeFun") {
        const exp = expectedType as TypeFun;
        if (abstraction.parameters.length !== exp.parametersTypes.length) {
          crashWith(
            "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
            "anonymous function parameter count mismatch"
          );
        }
        for (let i = 0; i < abstraction.parameters.length; i++) {
          const declaredParam = abstraction.parameters[i].paramType;
          const expectedParam = exp.parametersTypes[i];
          if (!typeEquals(declaredParam, expectedParam)) {
            crashWith(
              "ERROR_UNEXPECTED_TYPE_FOR_PARAMETER",
              `parameter type mismatch: expected ${typeToString(
                expectedParam
              )}, got ${typeToString(declaredParam)}`
            );
          }
        }
      }

      // Not expecting function => anonymous function is unexpected
      if (expectedType && expectedType.type !== "TypeFun") {
        crashWith(
          "ERROR_UNEXPECTED_LAMBDA",
          "unexpected anonymous function where a non-function type is expected"
        );
      }

      // Register all parameters in the new environment (however each of them has only 1 param)
      const newEnv = new Map(env);
      for (const p of abstraction.parameters) {
        registerParam(p, newEnv);
      }

      const returnType = inferExprType(
        abstraction.returnValue,
        newEnv,
        expectedType && expectedType.type === "TypeFun"
          ? (expectedType as TypeFun).returnType
          : undefined
      );
      const parametersTypes = abstraction.parameters.map((p) => p.paramType);
      const funType: TypeFun = {
        type: "TypeFun",
        parametersTypes,
        returnType: returnType,
      };
      return funType;
    }
    case "TypeAscription": {
      const typeAscription: any = expr;
      const ascribed: Type = typeAscription.ascribedType;
      if (
        typeAscription.expr.type === "Inl" ||
        typeAscription.expr.type === "Inr"
      ) {
        if (ascribed.type !== "TypeSum") {
          crashWith(
            "ERROR_UNEXPECTED_INJECTION",
            "injection into non-sum type"
          );
        }
        const innerType = inferExprType(typeAscription.expr.expr, env);
        if (typeAscription.expr.type === "Inl") {
          if (!typeEquals(innerType, (ascribed as any).left)) {
            crashWith(
              "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
              "inl payload does not match sum left type"
            );
          }
        } else {
          if (!typeEquals(innerType, (ascribed as any).right)) {
            crashWith(
              "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
              "inr payload does not match sum right type"
            );
          }
        }
        return ascribed;
      }

      if (
        typeAscription.expr.type === "List" ||
        typeAscription.expr.type === "Cons"
      ) {
        if (ascribed.type !== "TypeList") {
          crashWith(
            "ERROR_UNEXPECTED_LIST",
            "list expression where non-list type expected"
          );
        }
        const actual = inferExprType(typeAscription.expr, env);
        if (!typeEquals(actual, ascribed)) {
          crashWith(
            "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
            "list literal does not match ascribed list type"
          );
        }
        return ascribed;
      }

      if (typeAscription.expr.type === "Variant") {
        if (ascribed.type !== "TypeVariant") {
          crashWith(
            "ERROR_UNEXPECTED_VARIANT",
            "variant expression where non-variant type expected"
          );
        }
        const actual = inferExprType(typeAscription.expr, env, ascribed);
        if (!typeEquals(actual, ascribed)) {
          crashWith(
            "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
            "variant expression does not match ascribed variant type"
          );
        }
        return ascribed;
      }

      const inferred = inferExprType(typeAscription.expr, env);
      if (!typeEquals(inferred, ascribed)) {
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "expression does not match ascribed type"
        );
      }
      return ascribed;
    }
    case "Application": {
      const app = expr as Application;
      const fun = inferExprType(app.function, env);
      if (fun.type !== "TypeFun") {
        crashWith("ERROR_NOT_A_FUNCTION", "expected a function in application");
      }
      // We assume that we have exactly 1 parameter, however not so hard to check
      if (app.arguments.length !== fun.parametersTypes.length) {
        crashWith("ERROR_NOT_A_FUNCTION", "wrong number of arguments");
      }
      // Go through each argument and check its type
      for (let i = 0; i < app.arguments.length; i++) {
        const applicationType = inferExprType(
          app.arguments[i],
          env,
          fun.parametersTypes[i]
        );
        const parameterType = fun.parametersTypes[i];
        if (!typeEquals(applicationType, parameterType))
          crashWith(
            "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
            `argument ${i} type mismatch: expected ${typeToString(
              parameterType
            )}, got ${typeToString(applicationType)}`
          );
      }
      return fun.returnType;
    }
    case "Inl": {
      if (!expectedType) {
        crashWith(
          "ERROR_AMBIGUOUS_SUM_TYPE",
          "inl without a target sum type is ambiguous"
        );
      }
      if (expectedType.type !== "TypeSum") {
        crashWith(
          "ERROR_UNEXPECTED_INJECTION",
          "injection encountered where non-sum type is expected"
        );
      }
      const payloadT = inferExprType(
        (expr as Inl).expr,
        env,
        (expectedType as any).left
      );
      if (!typeEquals(payloadT, (expectedType as any).left)) {
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "inl payload does not match left type of the expected sum"
        );
      }
      return expectedType;
    }
    case "Inr": {
      if (!expectedType) {
        crashWith(
          "ERROR_AMBIGUOUS_SUM_TYPE",
          "inr without a target sum type is ambiguous"
        );
      }
      if (expectedType.type !== "TypeSum") {
        crashWith(
          "ERROR_UNEXPECTED_INJECTION",
          "injection encountered where non-sum type is expected"
        );
      }
      const payloadT = inferExprType(
        (expr as Inr).expr,
        env,
        (expectedType as any).right
      );
      if (!typeEquals(payloadT, (expectedType as any).right)) {
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "inr payload does not match right type of the expected sum"
        );
      }
      return expectedType;
    }
    case "List": {
      const lst = expr as ListNode;
      if (lst.exprs.length === 0) {
        // Empty list => infer type from context
        if (!expectedType) {
          crashWith(
            "ERROR_AMBIGUOUS_LIST_TYPE",
            "empty list literal has ambiguous element type"
          );
        }
        if (expectedType.type !== "TypeList") {
          crashWith(
            "ERROR_UNEXPECTED_LIST",
            "list expression where non-list type expected"
          );
        }
        return expectedType as TypeList;
      }
      if (expectedType && expectedType.type !== "TypeList") {
        crashWith(
          "ERROR_UNEXPECTED_LIST",
          "list expression where non-list type expected"
        );
      }
      const types = lst.exprs.map((e) => inferExprType(e, env));
      // ensure all elements have same type
      for (let i = 1; i < types.length; i++) {
        if (!typeEquals(types[i], types[0])) {
          crashWith(
            "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
            "list elements have different types"
          );
        }
      }
      return { type: "TypeList", elementType: types[0] } as TypeList;
    }
    case "Cons": {
      const cons = expr as any;
      if (expectedType && expectedType.type !== "TypeList") {
        crashWith(
          "ERROR_UNEXPECTED_LIST",
          "list expression where non-list type expected"
        );
      }
      const headT = inferExprType(cons.head, env);
      const tailT = inferExprType(cons.tail, env);
      if (tailT.type !== "TypeList")
        crashWith("ERROR_NOT_A_LIST", "tail of cons is not a list");
      if (!typeEquals(headT, (tailT as any).elementType))
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "cons head type does not match list element type"
        );
      return tailT;
    }
    case "ListHead": {
      const n = expr as any;
      const t = inferExprType(n.expr, env);
      if (t.type !== "TypeList")
        crashWith("ERROR_NOT_A_LIST", "List::head applied to non-list");
      return (t as any).elementType;
    }
    case "ListTail": {
      const n = expr as any;
      const t = inferExprType(n.expr, env);
      if (t.type !== "TypeList")
        crashWith("ERROR_NOT_A_LIST", "List::tail applied to non-list");
      return t;
    }
    case "ListIsEmpty": {
      const n = expr as any;
      const t = inferExprType(n.expr, env);
      if (t.type !== "TypeList")
        crashWith("ERROR_NOT_A_LIST", "List::isempty applied to non-list");
      return { type: "TypeBool" } as TypeBool;
    }
    case "Tuple": {
      const tup = expr as TupleNode;
      if (expectedType && expectedType.type !== "TypeTuple") {
        crashWith(
          "ERROR_UNEXPECTED_TUPLE",
          "unexpected tuple where non-tuple type is expected"
        );
      }
      const types = tup.exprs.map((e) => inferExprType(e, env));
      const t: TypeTuple = { type: "TypeTuple", types };
      return t;
    }
    case "DotTuple": {
      const d = expr as DotTuple;
      const et = inferExprType(d.expr, env);
      if (et.type !== "TypeTuple")
        crashWith("ERROR_NOT_A_TUPLE", "dot-tuple on non-tuple expression");
      const idx = d.index;
      if (idx < 1 || idx > et.types.length) {
        const tupleName =
          (d.expr as any).type === "Var" ? (d.expr as any).name : "--no name--";
        crashWith(
          "ERROR_TUPLE_INDEX_OUT_OF_BOUNDS",
          `unexpected access to component number ${idx} in a tuple ${tupleName}`
        );
      }
      return et.types[idx - 1];
    }
    case "Record": {
      const r: any = expr;
      const fieldTypes = r.bindings.map((b: any) => ({
        type: "RecordFieldType",
        label: b.name,
        fieldType: inferExprType(b.expr, env),
      }));
      return { type: "TypeRecord", fieldTypes } as any;
    }
    case "Variant": {
      const v: any = expr;
      if (!expectedType) {
        crashWith(
          "ERROR_AMBIGUOUS_VARIANT_TYPE",
          "type inference for variants is not supported"
        );
      }
      if (expectedType.type !== "TypeVariant") {
        crashWith(
          "ERROR_UNEXPECTED_VARIANT",
          `expected an expression of a non-variant type:\n${typeToString(
            expectedType
          )}\nbut got a variant:\n${formatVariantExpression(v)}`
        );
      }
      const expectedVariant = expectedType as any;
      const field = expectedVariant.fieldTypes.find(
        (f: any) => f.label === v.label
      );
      if (!field) {
        crashWith(
          "ERROR_UNEXPECTED_VARIANT_LABEL",
          `unexpected label:\n${
            v.label
          }\nfor a variant type:\n${formatVariantType(
            expectedVariant
          )}\nin variant expression:\n${formatVariantExpression(v)}`
        );
      }

      if (v.expr) {
        if (!field.fieldType) {
          crashWith(
            "ERROR_UNEXPECTED_DATA_FOR_NULLARY_LABEL",
            `expected a nullary label ${v.label}`
          );
        }
        // check payload type
        const payloadT = inferExprType(v.expr, env, field.fieldType);
        if (!typeEquals(payloadT, field.fieldType)) {
          crashWith(
            "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
            `expected type\n  ${typeToString(
              field.fieldType
            )}\nbut got\n  ${typeToString(
              payloadT
            )}\nwhen typechecking the expression\n  ${formatVariantExpression(
              v
            )}`
          );
        }
      } else if (field.fieldType) {
        crashWith(
          "ERROR_MISSING_DATA_FOR_LABEL",
          `expected a unary label:\n${
            v.label
          }\nwith associated value of type:\n${typeToString(field.fieldType)}`
        );
      }
      return expectedType;
    }
    case "DotRecord": {
      const dr: any = expr;
      const rt = inferExprType(dr.expr, env);
      if (rt.type !== "TypeRecord")
        crashWith("ERROR_NOT_A_RECORD", "dot-record on non-record expression");
      const f = rt.fieldTypes.find((f: any) => f.label === dr.label);
      if (!f)
        crashWith(
          "ERROR_UNEXPECTED_FIELD_ACCESS",
          `field '${dr.label}' is not present in the record`
        );
      return f.fieldType;
    }
    case "Fix": {
      // Fix: expect fn(T) -> T, return T
      const inner = inferExprType((expr as any).expr, env);
      if (inner.type !== "TypeFun" || inner.parametersTypes.length !== 1)
        crashWith(
          "ERROR_NOT_A_FUNCTION",
          `expected a function type but got:\n${typeToString(
            inner
          )}\nfor the expression:\n${formatExpressionValue(
            (expr as any).expr
          )}\n\nin the expression:\nfix(${formatExpressionValue(
            (expr as any).expr
          )})`
        );
      if (!typeEquals(inner.parametersTypes[0], inner.returnType)) {
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "Fix expects a function of type fn(T) -> T"
        );
      }
      return inner.returnType;
    }
    case "Reference": {
      const t = inferExprType((expr as any).expr, env);
      return { type: "TypeRef", referredType: t } as any;
    }
    case "Dereference": {
      const expectedRefType = expectedType
        ? ({ type: "TypeRef", referredType: expectedType } as any)
        : undefined;
      const t = inferExprType((expr as any).expr, env, expectedRefType);
      if (t.type !== "TypeRef")
        crashWith("ERROR_NOT_A_REFERENCE", "cannot dereference non-reference");
      return (t as any).referredType;
    }
    case "Assignment": {
      const lhsT = inferExprType((expr as any).lhs, env);
      if (lhsT.type !== "TypeRef")
        crashWith("ERROR_NOT_A_REFERENCE", "cannot assign to non-reference");
      const rhsT = inferExprType(
        (expr as any).rhs,
        env,
        (lhsT as any).referredType
      );
      if (!typeEquals(rhsT, (lhsT as any).referredType))
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "assigned expression type does not match reference type"
        );
      return { type: "TypeUnit" } as any;
    }
    case "ConstMemory": {
      if (!expectedType)
        crashWith(
          "ERROR_AMBIGUOUS_REFERENCE_TYPE",
          "bare memory address without expected reference type"
        );
      if (expectedType.type !== "TypeRef")
        crashWith(
          "ERROR_UNEXPECTED_MEMORY_ADDRESS",
          "memory address literal where non-reference expected"
        );
      return expectedType;
    }
    case "Panic": {
      if (!expectedType)
        crashWith(
          "ERROR_AMBIGUOUS_PANIC_TYPE",
          "panic without expected type is ambiguous"
        );
      return expectedType;
    }
    case "Throw": {
      if (!declaredExceptionType)
        crashWith(
          "ERROR_EXCEPTION_TYPE_NOT_DECLARED",
          "exception type not declared"
        );
      if (!expectedType)
        crashWith(
          "ERROR_AMBIGUOUS_THROW_TYPE",
          "throw expression type cannot be inferred without context"
        );
      const payload = (expr as any).expr;
      const payloadT = inferExprType(payload, env, undefined);
      if (declaredExceptionType.type === "TypeVariant") {
        if (payload.type !== "Variant") {
          crashWith(
            "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
            `expected type\n  ${typeToString(
              declaredExceptionType
            )}\nbut got\n  ${typeToString(
              payloadT
            )}\nwhen typechecking the expression\n  ${formatExpressionValue(
              payload
            )}`
          );
        }
        const dv = declaredExceptionType as any;
        const pv = payload as any;
        const field = dv.fieldTypes.find((f: any) => f.label === pv.label);
        if (!field) {
          crashWith(
            "ERROR_UNEXPECTED_VARIANT_LABEL",
            `unexpected variant labels\n  ${
              pv.label
            }\nfor an expected variant type\n  ${formatVariantType({
              fieldTypes: [],
            })}\nin the variant type\n  ${formatVariantExpression(pv)}`
          );
        }
        // If field exists and has a type, check payload inner type
        if (field.fieldType) {
          const innerT = inferExprType(pv.expr, env, field.fieldType);
          if (!typeEquals(innerT, field.fieldType)) {
            crashWith(
              "ERROR_UNEXPECTED_SUBTYPE",
              `expected a subtype of\n  ${typeToString(
                field.fieldType
              )}\nbut got\n  ${typeToString(
                innerT
              )}\nwhen typechecking expression\n  ${formatExpressionValue(
                pv.expr
              )}`
            );
          }
        }
      } else if (declaredExceptionType.type === "TypeRecord") {
        // payload must be a record and contain all required fields
        if (payloadT.type !== "TypeRecord") {
          crashWith(
            "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
            `expected type\n  ${typeToString(
              declaredExceptionType
            )}\nbut got\n  ${typeToString(
              payloadT
            )}\nwhen typechecking the expression\n  ${formatExpressionValue(
              payload
            )}`
          );
        }
        const rec = declaredExceptionType as any;
        const actual = payloadT as any;
        const missing = rec.fieldTypes
          .filter(
            (f: any) =>
              !actual.fieldTypes.some((af: any) => af.label === f.label)
          )
          .map((f: any) => f.label);
        if (missing.length > 0) {
          crashWith(
            "ERROR_MISSING_RECORD_FIELDS",
            `missing fields\n  ${missing.join(
              "\n  "
            )}\nfor an expected record type\n  \n${typeToString(
              declaredExceptionType
            )}\n\nin the record\n  \n${formatExpressionValue(payload)}`
          );
        }
      } else {
        if (!typeEquals(payloadT, declaredExceptionType)) {
          crashWith(
            "ERROR_UNEXPECTED_SUBTYPE",
            `expected a subtype of\n  ${typeToString(
              declaredExceptionType
            )}\nbut got\n  ${typeToString(
              payloadT
            )}\nwhen typechecking expression\n  ${formatExpressionValue(
              payload
            )}`
          );
        }
      }
      return expectedType;
    }
    case "TryWith": {
      if (!declaredExceptionType)
        crashWith(
          "ERROR_EXCEPTION_TYPE_NOT_DECLARED",
          "exception type not declared"
        );
      const tryT = inferExprType((expr as any).tryExpr, env, expectedType);
      const fallbackT = inferExprType((expr as any).fallbackExpr, env, tryT);
      if (!typeEquals(tryT, fallbackT))
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "try-with branches must have the same type"
        );
      return tryT;
    }
    case "TryCatch": {
      if (!declaredExceptionType)
        crashWith(
          "ERROR_EXCEPTION_TYPE_NOT_DECLARED",
          "exception type not declared"
        );
      const tryCatch: any = expr;
      const localEnv = new Map(env);
      if (tryCatch.pattern && tryCatch.pattern.type === "PatternVar") {
        localEnv.set(tryCatch.pattern.name, declaredExceptionType as any);
      } else if (tryCatch.pattern) {
        crashWith(
          "ERROR_UNEXPECTED_PATTERN_FOR_TYPE",
          "only variable pattern is supported"
        );
      }
      const tryType = inferExprType(tryCatch.tryExpr, env, expectedType);
      const fallbackType = inferExprType(
        tryCatch.fallbackExpr,
        localEnv,
        tryType
      );
      if (!typeEquals(tryType, fallbackType))
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "try-catch branches must have the same type"
        );
      return tryType;
    }
    case "Let": {
      const l = expr as Let;
      const newEnv = new Map(env);
      for (const pb of l.patternBindings) {
        const pat = pb.pattern as Pattern;
        // "For #let-bindings extension: Let, APatternBinding, PatternVar (you may assume that all patterns are just variables)"
        if ((pat as any).type === "PatternVar") {
          const pv = pat as PatternVar;
          const rhsT = inferExprType(pb.rhs, env);
          newEnv.set(pv.name, rhsT);
          continue;
        }
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "only variable patterns are supported in let-bindings"
        );
      }
      return inferExprType(l.body, newEnv, expectedType);
    }
    case "Match": {
      const m = expr as any;
      const scrutineeType = inferExprType(m.expr, env, undefined);
      const cases = m.cases as any[];
      if (!cases || cases.length === 0) {
        crashWith("ERROR_ILLEGAL_EMPTY_MATCHING", "empty match is illegal");
      }

      const checkPattern = (
        pattern: any,
        t: Type,
        accEnv: Map<string, Type>
      ) => {
        switch (pattern.type) {
          case "PatternVar": {
            const name = (pattern as PatternVar).name;
            accEnv.set(name, t);
            return;
          }
          case "PatternInl": {
            if (t.type !== "TypeSum")
              crashWith(
                "ERROR_UNEXPECTED_PATTERN_FOR_TYPE",
                "PatternInl used for non-sum type"
              );
            checkPattern(pattern.pattern, (t as any).left, accEnv);
            return;
          }
          case "PatternInr": {
            if (t.type !== "TypeSum")
              crashWith(
                "ERROR_UNEXPECTED_PATTERN_FOR_TYPE",
                "PatternInr used for non-sum type"
              );
            checkPattern(pattern.pattern, (t as any).right, accEnv);
            return;
          }
          case "PatternList": {
            if (t.type !== "TypeList")
              crashWith(
                "ERROR_UNEXPECTED_PATTERN_FOR_TYPE",
                "empty list pattern for non-list type"
              );
            const elems = pattern.patterns ?? [];
            if (elems.length === 0) return; // это []
            crashWith(
              "ERROR_UNEXPECTED_PATTERN_FOR_TYPE",
              "non-empty list literal pattern is not supported"
            );
          }
          case "PatternCons": {
            if (t.type !== "TypeList")
              crashWith(
                "ERROR_UNEXPECTED_PATTERN_FOR_TYPE",
                "cons pattern for non-list type"
              );
            checkPattern(pattern.head, (t as any).elementType, accEnv);
            checkPattern(pattern.tail, t, accEnv);
            return;
          }
          case "PatternVariant": {
            if (t.type !== "TypeVariant")
              crashWith(
                "ERROR_UNEXPECTED_PATTERN_FOR_TYPE",
                "variant pattern for non-variant type"
              );
            const variantType = t as any;
            const field = variantType.fieldTypes.find(
              (f: any) => f.label === pattern.label
            );
            if (!field) {
              crashWith(
                "ERROR_UNEXPECTED_PATTERN_FOR_TYPE",
                `variant pattern label '${pattern.label}' not found in variant type`
              );
            }
            if (pattern.pattern) {
              if (!field.fieldType) {
                crashWith(
                  "ERROR_UNEXPECTED_NON_NULLARY_VARIANT_PATTERN",
                  `expected a pattern for nullary label:\n${
                    pattern.label
                  }\nfor a variant of type:\n${formatVariantType(
                    variantType
                  )}\nin pattern:\n${formatVariantExpression({
                    label: pattern.label,
                    expr: pattern.pattern,
                  })}`
                );
              }
              checkPattern(pattern.pattern, field.fieldType, accEnv);
            } else {
              if (field.fieldType) {
                crashWith(
                  "ERROR_UNEXPECTED_NULLARY_VARIANT_PATTERN",
                  `expected a pattern for non-nullary label:\n${
                    pattern.label
                  }\nfor a variant of type:\n${formatVariantType(
                    variantType
                  )}\nin pattern:\n<| ${pattern.label} |>`
                );
              }
            }
            return;
          }
          default:
            crashWith(
              "ERROR_UNEXPECTED_PATTERN_FOR_TYPE",
              `unsupported pattern ${pattern.type} for type`
            );
        }
      };

      const ensureExhaustive = () => {
        if (scrutineeType.type === "TypeSum") {
          const hasInl = cases.some(
            (c) =>
              c.pattern.type === "PatternInl" || c.pattern.type === "PatternVar"
          );
          const hasInr = cases.some(
            (c) =>
              c.pattern.type === "PatternInr" || c.pattern.type === "PatternVar"
          );
          if (!(hasInl && hasInr)) {
            crashWith(
              "ERROR_NONEXHAUSTIVE_MATCH_PATTERNS",
              "non-exhaustive sum match: need inl and inr"
            );
          }
        } else if (scrutineeType.type === "TypeList") {
          const hasEmpty =
            cases.some(
              (c) =>
                c.pattern.type === "PatternList" &&
                (c.pattern.patterns ?? []).length === 0
            ) || cases.some((c) => c.pattern.type === "PatternVar");
          const hasCons =
            cases.some((c) => c.pattern.type === "PatternCons") ||
            cases.some((c) => c.pattern.type === "PatternVar");
          if (!(hasEmpty && hasCons)) {
            crashWith(
              "ERROR_NONEXHAUSTIVE_MATCH_PATTERNS",
              "non-exhaustive list match: need [] and (::) patterns"
            );
          }
        } else if (scrutineeType.type === "TypeVariant") {
          const variantType = scrutineeType as any;
          const coveredLabels = new Set<string>();
          for (const cs of cases) {
            if (cs.pattern.type === "PatternVariant") {
              coveredLabels.add(cs.pattern.label);
            } else if (cs.pattern.type === "PatternVar") {
              return;
            }
          }
          for (const field of variantType.fieldTypes) {
            if (!coveredLabels.has(field.label)) {
              crashWith(
                "ERROR_NONEXHAUSTIVE_MATCH_PATTERNS",
                `non-exhaustive variant match: missing pattern for label '${field.label}'`
              );
            }
          }
        } else {
          crashWith(
            "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
            "match is only required for sum types, lists, and variants"
          );
        }
      };

      const resultTypes: Type[] = [];
      for (const cs of cases) {
        const localEnv = new Map(env);
        checkPattern(cs.pattern, scrutineeType, localEnv);
        const branchType = inferExprType(cs.expr, localEnv, expectedType);
        resultTypes.push(branchType);
      }

      ensureExhaustive();
      for (let i = 1; i < resultTypes.length; i++) {
        if (!typeEquals(resultTypes[i], resultTypes[0])) {
          crashWith(
            "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
            "all match branches must have the same type"
          );
        }
      }
      return resultTypes[0];
    }
    case "NatRec":
      // n must be a natural number
      if (inferExprType(expr.n, env).type !== "TypeNat") {
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "argument of Nat::rec must be nat"
        );
      }

      const stepReturnType = inferExprType(expr.initial, env, undefined);

      // expected type: fn(Nat) -> (fn(T) -> T) where T = type of initial
      const expectedStepType: TypeFun = {
        type: "TypeFun",
        parametersTypes: [{ type: "TypeNat" } as Type],
        returnType: {
          type: "TypeFun",
          parametersTypes: [stepReturnType],
          returnType: stepReturnType,
        },
      };

      const actualStepType = inferExprType(expr.step, env, undefined);
      if (!typeEquals(actualStepType, expectedStepType)) {
        crashWith(
          "ERROR_UNEXPECTED_TYPE_FOR_EXPRESSION",
          "argument of step in Nat::rec must be of type fn(Nat) -> (fn(T) -> T)"
        );
      }
      return stepReturnType;
    default:
      // not implemented
      crashWith(
        "NOT_IMPLEMENTED_ERROR",
        `type checking of '${expr.type}' not implemented`
      );
  }
}
