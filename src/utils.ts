import {
  Program,
  DeclFun,
  ParamDecl,
  Type,
  DeclExceptionType,
  DeclExceptionVariant,
} from "./ast";

export const globalFunctions: Map<string, DeclFun> = new Map();
export let declaredExceptionType: Type | undefined = undefined;
export const exceptionVariants: Map<string, Type> = new Map();

export function registerFunctions(ast: Program) {
  // populate the globalFunctions map with all top-level function declarations
  globalFunctions.clear();
  declaredExceptionType = undefined;
  exceptionVariants.clear();

  for (const decl of ast.declarations) {
    if (decl.type === "DeclFun") {
      globalFunctions.set(decl.name, decl);
    } else if (decl.type === "DeclExceptionType") {
      const d = decl as DeclExceptionType;
      declaredExceptionType = d.exceptionType;
    } else if (decl.type === "DeclExceptionVariant") {
      const d = decl as DeclExceptionVariant;
      exceptionVariants.set(d.name, d.variantType);
    }
  }

  if (exceptionVariants.size > 0 && !declaredExceptionType) {
    const fieldTypes = Array.from(exceptionVariants.entries()).map(
      ([name, type]) => ({
        type: "VariantFieldType",
        label: name,
        fieldType: type,
      })
    );
    declaredExceptionType = { type: "TypeVariant", fieldTypes } as any;
  }
}

export function registerParam(param: ParamDecl, env: Map<string, Type>) {
  let name: string = param.name;
  if (name.endsWith(":")) {
    name = name.slice(0, -1); // Remove the trailing colon (it is there for some reason idk)
  }
  env.set(name, param.paramType);
}

export function typeToString(t: Type): string {
  switch (t.type) {
    case "TypeNat":
      return "nat";
    case "TypeBool":
      return "bool";
    case "TypeUnit":
      return "unit";
    case "TypeTuple":
      return `(${t.types.map(typeToString).join(", ")})`;
    case "TypeFun":
      return `(${t.parametersTypes
        .map(typeToString)
        .join(",")}) -> ${typeToString(t.returnType)}`;
    default:
      return JSON.stringify(t);
  }
}

export function crashWith(tag: string, msg: string): never {
  const full = `An error occurred during typechecking!\nType Error Tag: [${tag}]\n${msg}`;
  console.error(full);
  process.exit(1);
}

export function log(message: string, object: any): void {
  console.log(message + ":\n");
  console.log(JSON.stringify(object, (k, v) => v ?? null, 4));
}
