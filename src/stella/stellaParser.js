"use strict";
// @ts-nocheck
// Generated from stellaParser.g4 by ANTLR 4.12.0
// noinspection ES6UnusedImports,JSUnusedGlobalSymbols,JSUnusedLocalSymbols
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsEmptyContext = exports.DerefContext = exports.ApplicationContext = exports.IfContext = exports.TypeCastContext = exports.SubtractContext = exports.ConstTrueContext = exports.VariantContext = exports.ConstIntContext = exports.AbstractionContext = exports.ConstFalseContext = exports.SequenceContext = exports.ConstUnitContext = exports.NotEqualContext = exports.TerminatingSemicolonContext = exports.HeadContext = exports.TryCastAsContext = exports.TryCatchContext = exports.ListContext = exports.ConstMemoryContext = exports.MultiplyContext = exports.ThrowContext = exports.EqualContext = exports.GreaterThanContext = exports.DotRecordContext = exports.LessThanContext = exports.DivideContext = exports.TypeAbstractionContext = exports.VarContext = exports.IsZeroContext = exports.AddContext = exports.FoldContext = exports.ExprContext = exports.ParamDeclContext = exports.InlineAnnotationContext = exports.AnnotationContext = exports.DeclFunGenericContext = exports.DeclExceptionVariantContext = exports.DeclFunContext = exports.DeclExceptionTypeContext = exports.DeclTypeAliasContext = exports.DeclContext = exports.AnExtensionContext = exports.ExtensionContext = exports.LanguageCoreContext = exports.LanguageDeclContext = exports.ProgramContext = exports.Start_TypeContext = exports.Start_ExprContext = exports.Start_ProgramContext = void 0;
exports.TypeTupleContext = exports.StellatypeContext = exports.LabelledPatternContext = exports.PatternCastAsContext = exports.PatternUnitContext = exports.PatternFalseContext = exports.PatternSuccContext = exports.ParenthesisedPatternContext = exports.PatternVarContext = exports.PatternInlContext = exports.PatternTrueContext = exports.PatternInrContext = exports.PatternIntContext = exports.PatternAscContext = exports.PatternVariantContext = exports.PatternRecordContext = exports.PatternListContext = exports.PatternTupleContext = exports.PatternConsContext = exports.PatternContext = exports.MatchCaseContext = exports.BindingContext = exports.PatternBindingContext = exports.ConsListContext = exports.TupleContext = exports.AssignContext = exports.LetContext = exports.FixContext = exports.DotTupleContext = exports.RefContext = exports.UnfoldContext = exports.NatRecContext = exports.TypeAscContext = exports.PredContext = exports.TryWithContext = exports.LogicOrContext = exports.LetRecContext = exports.TypeApplicationContext = exports.LogicAndContext = exports.RecordContext = exports.TailContext = exports.ParenthesisedExprContext = exports.LogicNotContext = exports.MatchContext = exports.InrContext = exports.GreaterThanOrEqualContext = exports.InlContext = exports.SuccContext = exports.LessThanOrEqualContext = exports.PanicContext = void 0;
exports.VariantFieldTypeContext = exports.RecordFieldTypeContext = exports.TypeListContext = exports.TypeRecordContext = exports.TypeForAllContext = exports.TypeFunContext = exports.TypeParensContext = exports.TypeBottomContext = exports.TypeNatContext = exports.TypeUnitContext = exports.TypeVariantContext = exports.TypeVarContext = exports.TypeSumContext = exports.TypeAutoContext = exports.TypeRecContext = exports.TypeRefContext = exports.TypeBoolContext = exports.TypeTopContext = void 0;
var antlr4_1 = require("antlr4");
var stellaParser = /** @class */ (function (_super) {
    __extends(stellaParser, _super);
    function stellaParser(input) {
        var _this = _super.call(this, input) || this;
        _this._interp = new antlr4_1.ParserATNSimulator(_this, stellaParser._ATN, stellaParser.DecisionsToDFA, new antlr4_1.PredictionContextCache());
        return _this;
    }
    Object.defineProperty(stellaParser.prototype, "grammarFileName", {
        get: function () { return "stellaParser.g4"; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(stellaParser.prototype, "literalNames", {
        get: function () { return stellaParser.literalNames; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(stellaParser.prototype, "symbolicNames", {
        get: function () { return stellaParser.symbolicNames; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(stellaParser.prototype, "ruleNames", {
        get: function () { return stellaParser.ruleNames; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(stellaParser.prototype, "serializedATN", {
        get: function () { return stellaParser._serializedATN; },
        enumerable: false,
        configurable: true
    });
    stellaParser.prototype.createFailedPredicateException = function (predicate, message) {
        return new antlr4_1.FailedPredicateException(this, predicate, message);
    };
    // @RuleVersion(0)
    stellaParser.prototype.start_Program = function () {
        var localctx = new Start_ProgramContext(this, this._ctx, this.state);
        this.enterRule(localctx, 0, stellaParser.RULE_start_Program);
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 36;
                localctx._x = this.program();
                this.state = 37;
                this.match(stellaParser.EOF);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.start_Expr = function () {
        var localctx = new Start_ExprContext(this, this._ctx, this.state);
        this.enterRule(localctx, 2, stellaParser.RULE_start_Expr);
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 39;
                localctx._x = this.expr(0);
                this.state = 40;
                this.match(stellaParser.EOF);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.start_Type = function () {
        var localctx = new Start_TypeContext(this, this._ctx, this.state);
        this.enterRule(localctx, 4, stellaParser.RULE_start_Type);
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 42;
                localctx._x = this.stellatype(0);
                this.state = 43;
                this.match(stellaParser.EOF);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.program = function () {
        var localctx = new ProgramContext(this, this._ctx, this.state);
        this.enterRule(localctx, 6, stellaParser.RULE_program);
        var _la;
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 45;
                this.languageDecl();
                this.state = 49;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                while (_la === 41) {
                    {
                        {
                            this.state = 46;
                            localctx._extension = this.extension();
                            localctx._extensions.push(localctx._extension);
                        }
                    }
                    this.state = 51;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                }
                this.state = 55;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                while (((((_la - 44)) & ~0x1F) === 0 && ((1 << (_la - 44)) & 8650785) !== 0) || _la === 80) {
                    {
                        {
                            this.state = 52;
                            localctx._decl = this.decl();
                            localctx._decls.push(localctx._decl);
                        }
                    }
                    this.state = 57;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                }
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.languageDecl = function () {
        var localctx = new LanguageDeclContext(this, this._ctx, this.state);
        this.enterRule(localctx, 8, stellaParser.RULE_languageDecl);
        try {
            localctx = new LanguageCoreContext(this, localctx);
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 58;
                this.match(stellaParser.Surrogate_id_SYMB_50);
                this.state = 59;
                this.match(stellaParser.Surrogate_id_SYMB_38);
                this.state = 60;
                this.match(stellaParser.Surrogate_id_SYMB_1);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.extension = function () {
        var localctx = new ExtensionContext(this, this._ctx, this.state);
        this.enterRule(localctx, 10, stellaParser.RULE_extension);
        var _la;
        try {
            localctx = new AnExtensionContext(this, localctx);
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 62;
                this.match(stellaParser.Surrogate_id_SYMB_40);
                this.state = 63;
                this.match(stellaParser.Surrogate_id_SYMB_64);
                this.state = 64;
                localctx._ExtensionName = this.match(stellaParser.ExtensionName);
                localctx._extensionNames.push(localctx._ExtensionName);
                this.state = 69;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                while (_la === 1) {
                    {
                        {
                            this.state = 65;
                            this.match(stellaParser.Surrogate_id_SYMB_0);
                            this.state = 66;
                            localctx._ExtensionName = this.match(stellaParser.ExtensionName);
                            localctx._extensionNames.push(localctx._ExtensionName);
                        }
                    }
                    this.state = 71;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                }
                this.state = 72;
                this.match(stellaParser.Surrogate_id_SYMB_1);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.decl = function () {
        var localctx = new DeclContext(this, this._ctx, this.state);
        this.enterRule(localctx, 12, stellaParser.RULE_decl);
        var _la;
        try {
            this.state = 190;
            this._errHandler.sync(this);
            switch (this._interp.adaptivePredict(this._input, 18, this._ctx)) {
                case 1:
                    localctx = new DeclFunContext(this, localctx);
                    this.enterOuterAlt(localctx, 1);
                    {
                        this.state = 77;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        while (_la === 49) {
                            {
                                {
                                    this.state = 74;
                                    localctx._annotation = this.annotation();
                                    localctx._annotations.push(localctx._annotation);
                                }
                            }
                            this.state = 79;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                        }
                        this.state = 80;
                        this.match(stellaParser.Surrogate_id_SYMB_43);
                        this.state = 81;
                        localctx._name = this.match(stellaParser.StellaIdent);
                        this.state = 82;
                        this.match(stellaParser.Surrogate_id_SYMB_2);
                        this.state = 91;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        if (_la === 84) {
                            {
                                this.state = 83;
                                localctx._paramDecl = this.paramDecl();
                                localctx._paramDecls.push(localctx._paramDecl);
                                this.state = 88;
                                this._errHandler.sync(this);
                                _la = this._input.LA(1);
                                while (_la === 1) {
                                    {
                                        {
                                            this.state = 84;
                                            this.match(stellaParser.Surrogate_id_SYMB_0);
                                            this.state = 85;
                                            localctx._paramDecl = this.paramDecl();
                                            localctx._paramDecls.push(localctx._paramDecl);
                                        }
                                    }
                                    this.state = 90;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                }
                            }
                        }
                        this.state = 93;
                        this.match(stellaParser.Surrogate_id_SYMB_3);
                        this.state = 96;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        if (_la === 9) {
                            {
                                this.state = 94;
                                this.match(stellaParser.Surrogate_id_SYMB_8);
                                this.state = 95;
                                localctx._returnType = this.stellatype(0);
                            }
                        }
                        this.state = 107;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        if (_la === 60) {
                            {
                                this.state = 98;
                                this.match(stellaParser.Surrogate_id_SYMB_59);
                                this.state = 99;
                                localctx._stellatype = this.stellatype(0);
                                localctx._throwTypes.push(localctx._stellatype);
                                this.state = 104;
                                this._errHandler.sync(this);
                                _la = this._input.LA(1);
                                while (_la === 1) {
                                    {
                                        {
                                            this.state = 100;
                                            this.match(stellaParser.Surrogate_id_SYMB_0);
                                            this.state = 101;
                                            localctx._stellatype = this.stellatype(0);
                                            localctx._throwTypes.push(localctx._stellatype);
                                        }
                                    }
                                    this.state = 106;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                }
                            }
                        }
                        this.state = 109;
                        this.match(stellaParser.Surrogate_id_SYMB_4);
                        this.state = 113;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        while (((((_la - 44)) & ~0x1F) === 0 && ((1 << (_la - 44)) & 8650785) !== 0) || _la === 80) {
                            {
                                {
                                    this.state = 110;
                                    localctx._decl = this.decl();
                                    localctx._localDecls.push(localctx._decl);
                                }
                            }
                            this.state = 115;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                        }
                        this.state = 116;
                        this.match(stellaParser.Surrogate_id_SYMB_56);
                        this.state = 117;
                        localctx._returnExpr = this.expr(0);
                        this.state = 118;
                        this.match(stellaParser.Surrogate_id_SYMB_5);
                    }
                    break;
                case 2:
                    localctx = new DeclFunGenericContext(this, localctx);
                    this.enterOuterAlt(localctx, 2);
                    {
                        this.state = 123;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        while (_la === 49) {
                            {
                                {
                                    this.state = 120;
                                    localctx._annotation = this.annotation();
                                    localctx._annotations.push(localctx._annotation);
                                }
                            }
                            this.state = 125;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                        }
                        this.state = 126;
                        this.match(stellaParser.GENERIC);
                        this.state = 127;
                        this.match(stellaParser.Surrogate_id_SYMB_43);
                        this.state = 128;
                        localctx._name = this.match(stellaParser.StellaIdent);
                        this.state = 129;
                        this.match(stellaParser.Surrogate_id_SYMB_13);
                        this.state = 130;
                        localctx._StellaIdent = this.match(stellaParser.StellaIdent);
                        localctx._generics.push(localctx._StellaIdent);
                        this.state = 135;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        while (_la === 1) {
                            {
                                {
                                    this.state = 131;
                                    this.match(stellaParser.Surrogate_id_SYMB_0);
                                    this.state = 132;
                                    localctx._StellaIdent = this.match(stellaParser.StellaIdent);
                                    localctx._generics.push(localctx._StellaIdent);
                                }
                            }
                            this.state = 137;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                        }
                        this.state = 138;
                        this.match(stellaParser.Surrogate_id_SYMB_14);
                        this.state = 139;
                        this.match(stellaParser.Surrogate_id_SYMB_2);
                        this.state = 148;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        if (_la === 84) {
                            {
                                this.state = 140;
                                localctx._paramDecl = this.paramDecl();
                                localctx._paramDecls.push(localctx._paramDecl);
                                this.state = 145;
                                this._errHandler.sync(this);
                                _la = this._input.LA(1);
                                while (_la === 1) {
                                    {
                                        {
                                            this.state = 141;
                                            this.match(stellaParser.Surrogate_id_SYMB_0);
                                            this.state = 142;
                                            localctx._paramDecl = this.paramDecl();
                                            localctx._paramDecls.push(localctx._paramDecl);
                                        }
                                    }
                                    this.state = 147;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                }
                            }
                        }
                        this.state = 150;
                        this.match(stellaParser.Surrogate_id_SYMB_3);
                        this.state = 153;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        if (_la === 9) {
                            {
                                this.state = 151;
                                this.match(stellaParser.Surrogate_id_SYMB_8);
                                this.state = 152;
                                localctx._returnType = this.stellatype(0);
                            }
                        }
                        this.state = 164;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        if (_la === 60) {
                            {
                                this.state = 155;
                                this.match(stellaParser.Surrogate_id_SYMB_59);
                                this.state = 156;
                                localctx._stellatype = this.stellatype(0);
                                localctx._throwTypes.push(localctx._stellatype);
                                this.state = 161;
                                this._errHandler.sync(this);
                                _la = this._input.LA(1);
                                while (_la === 1) {
                                    {
                                        {
                                            this.state = 157;
                                            this.match(stellaParser.Surrogate_id_SYMB_0);
                                            this.state = 158;
                                            localctx._stellatype = this.stellatype(0);
                                            localctx._throwTypes.push(localctx._stellatype);
                                        }
                                    }
                                    this.state = 163;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                }
                            }
                        }
                        this.state = 166;
                        this.match(stellaParser.Surrogate_id_SYMB_4);
                        this.state = 170;
                        this._errHandler.sync(this);
                        _la = this._input.LA(1);
                        while (((((_la - 44)) & ~0x1F) === 0 && ((1 << (_la - 44)) & 8650785) !== 0) || _la === 80) {
                            {
                                {
                                    this.state = 167;
                                    localctx._decl = this.decl();
                                    localctx._localDecls.push(localctx._decl);
                                }
                            }
                            this.state = 172;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                        }
                        this.state = 173;
                        this.match(stellaParser.Surrogate_id_SYMB_56);
                        this.state = 174;
                        localctx._returnExpr = this.expr(0);
                        this.state = 175;
                        this.match(stellaParser.Surrogate_id_SYMB_5);
                    }
                    break;
                case 3:
                    localctx = new DeclTypeAliasContext(this, localctx);
                    this.enterOuterAlt(localctx, 3);
                    {
                        this.state = 177;
                        this.match(stellaParser.Surrogate_id_SYMB_61);
                        this.state = 178;
                        localctx._name = this.match(stellaParser.StellaIdent);
                        this.state = 179;
                        this.match(stellaParser.Surrogate_id_SYMB_6);
                        this.state = 180;
                        localctx._atype = this.stellatype(0);
                    }
                    break;
                case 4:
                    localctx = new DeclExceptionTypeContext(this, localctx);
                    this.enterOuterAlt(localctx, 4);
                    {
                        this.state = 181;
                        this.match(stellaParser.EXCEPTION);
                        this.state = 182;
                        this.match(stellaParser.Surrogate_id_SYMB_61);
                        this.state = 183;
                        this.match(stellaParser.Surrogate_id_SYMB_6);
                        this.state = 184;
                        localctx._exceptionType = this.stellatype(0);
                    }
                    break;
                case 5:
                    localctx = new DeclExceptionVariantContext(this, localctx);
                    this.enterOuterAlt(localctx, 5);
                    {
                        this.state = 185;
                        this.match(stellaParser.EXCEPTION);
                        this.state = 186;
                        this.match(stellaParser.VARIANT);
                        this.state = 187;
                        localctx._name = this.match(stellaParser.StellaIdent);
                        this.state = 188;
                        this.match(stellaParser.Surrogate_id_SYMB_7);
                        this.state = 189;
                        localctx._variantType = this.stellatype(0);
                    }
                    break;
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.annotation = function () {
        var localctx = new AnnotationContext(this, this._ctx, this.state);
        this.enterRule(localctx, 14, stellaParser.RULE_annotation);
        try {
            localctx = new InlineAnnotationContext(this, localctx);
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 192;
                this.match(stellaParser.Surrogate_id_SYMB_48);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.paramDecl = function () {
        var localctx = new ParamDeclContext(this, this._ctx, this.state);
        this.enterRule(localctx, 16, stellaParser.RULE_paramDecl);
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 194;
                localctx._name = this.match(stellaParser.StellaIdent);
                this.state = 195;
                this.match(stellaParser.Surrogate_id_SYMB_7);
                this.state = 196;
                localctx._paramType = this.stellatype(0);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.expr = function (_p) {
        if (_p === undefined) {
            _p = 0;
        }
        var _parentctx = this._ctx;
        var _parentState = this.state;
        var localctx = new ExprContext(this, this._ctx, _parentState);
        var _prevctx = localctx;
        var _startState = 18;
        this.enterRecursionRule(localctx, 18, stellaParser.RULE_expr, _p);
        var _la;
        try {
            var _alt = void 0;
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 452;
                this._errHandler.sync(this);
                switch (this._interp.adaptivePredict(this._input, 32, this._ctx)) {
                    case 1:
                        {
                            localctx = new ConstTrueContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 199;
                            this.match(stellaParser.Surrogate_id_SYMB_60);
                        }
                        break;
                    case 2:
                        {
                            localctx = new ConstFalseContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 200;
                            this.match(stellaParser.Surrogate_id_SYMB_41);
                        }
                        break;
                    case 3:
                        {
                            localctx = new ConstUnitContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 201;
                            this.match(stellaParser.Surrogate_id_SYMB_63);
                        }
                        break;
                    case 4:
                        {
                            localctx = new ConstIntContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 202;
                            localctx._n = this.match(stellaParser.INTEGER);
                        }
                        break;
                    case 5:
                        {
                            localctx = new ConstMemoryContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 203;
                            localctx._mem = this.match(stellaParser.MemoryAddress);
                        }
                        break;
                    case 6:
                        {
                            localctx = new VarContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 204;
                            localctx._name = this.match(stellaParser.StellaIdent);
                        }
                        break;
                    case 7:
                        {
                            localctx = new PanicContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 205;
                            this.match(stellaParser.PANIC);
                        }
                        break;
                    case 8:
                        {
                            localctx = new ThrowContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 206;
                            this.match(stellaParser.THROW);
                            this.state = 207;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 208;
                            localctx._expr_ = this.expr(0);
                            this.state = 209;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 9:
                        {
                            localctx = new TryCatchContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 211;
                            this.match(stellaParser.TRY);
                            this.state = 212;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 213;
                            localctx._tryExpr = this.expr(0);
                            this.state = 214;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                            this.state = 215;
                            this.match(stellaParser.CATCH);
                            this.state = 216;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 217;
                            localctx._pat = this.pattern(0);
                            this.state = 218;
                            this.match(stellaParser.Surrogate_id_SYMB_9);
                            this.state = 219;
                            localctx._fallbackExpr = this.expr(0);
                            this.state = 220;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 10:
                        {
                            localctx = new TryCastAsContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 222;
                            this.match(stellaParser.TRY);
                            this.state = 223;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 224;
                            localctx._tryExpr = this.expr(0);
                            this.state = 225;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                            this.state = 226;
                            this.match(stellaParser.CAST);
                            this.state = 227;
                            this.match(stellaParser.Surrogate_id_SYMB_36);
                            this.state = 228;
                            localctx._type_ = this.stellatype(0);
                            this.state = 229;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 230;
                            localctx._pattern_ = this.pattern(0);
                            this.state = 231;
                            this.match(stellaParser.Surrogate_id_SYMB_9);
                            this.state = 232;
                            localctx._expr_ = this.expr(0);
                            this.state = 233;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                            this.state = 234;
                            this.match(stellaParser.Surrogate_id_SYMB_64);
                            this.state = 235;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 236;
                            localctx._fallbackExpr = this.expr(0);
                            this.state = 237;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 11:
                        {
                            localctx = new TryWithContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 239;
                            this.match(stellaParser.TRY);
                            this.state = 240;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 241;
                            localctx._tryExpr = this.expr(0);
                            this.state = 242;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                            this.state = 243;
                            this.match(stellaParser.Surrogate_id_SYMB_64);
                            this.state = 244;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 245;
                            localctx._fallbackExpr = this.expr(0);
                            this.state = 246;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 12:
                        {
                            localctx = new InlContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 248;
                            this.match(stellaParser.Surrogate_id_SYMB_47);
                            this.state = 249;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 250;
                            localctx._expr_ = this.expr(0);
                            this.state = 251;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 13:
                        {
                            localctx = new InrContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 253;
                            this.match(stellaParser.Surrogate_id_SYMB_49);
                            this.state = 254;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 255;
                            localctx._expr_ = this.expr(0);
                            this.state = 256;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 14:
                        {
                            localctx = new ConsListContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 258;
                            this.match(stellaParser.Surrogate_id_SYMB_37);
                            this.state = 259;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 260;
                            localctx._head = this.expr(0);
                            this.state = 261;
                            this.match(stellaParser.Surrogate_id_SYMB_0);
                            this.state = 262;
                            localctx._tail = this.expr(0);
                            this.state = 263;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 15:
                        {
                            localctx = new HeadContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 265;
                            this.match(stellaParser.Surrogate_id_SYMB_26);
                            this.state = 266;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 267;
                            localctx._list = this.expr(0);
                            this.state = 268;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 16:
                        {
                            localctx = new IsEmptyContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 270;
                            this.match(stellaParser.Surrogate_id_SYMB_27);
                            this.state = 271;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 272;
                            localctx._list = this.expr(0);
                            this.state = 273;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 17:
                        {
                            localctx = new TailContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 275;
                            this.match(stellaParser.Surrogate_id_SYMB_28);
                            this.state = 276;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 277;
                            localctx._list = this.expr(0);
                            this.state = 278;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 18:
                        {
                            localctx = new SuccContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 280;
                            this.match(stellaParser.Surrogate_id_SYMB_57);
                            this.state = 281;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 282;
                            localctx._n = this.expr(0);
                            this.state = 283;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 19:
                        {
                            localctx = new LogicNotContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 285;
                            this.match(stellaParser.Surrogate_id_SYMB_54);
                            this.state = 286;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 287;
                            localctx._expr_ = this.expr(0);
                            this.state = 288;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 20:
                        {
                            localctx = new PredContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 290;
                            this.match(stellaParser.Surrogate_id_SYMB_29);
                            this.state = 291;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 292;
                            localctx._n = this.expr(0);
                            this.state = 293;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 21:
                        {
                            localctx = new IsZeroContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 295;
                            this.match(stellaParser.Surrogate_id_SYMB_30);
                            this.state = 296;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 297;
                            localctx._n = this.expr(0);
                            this.state = 298;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 22:
                        {
                            localctx = new FixContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 300;
                            this.match(stellaParser.Surrogate_id_SYMB_42);
                            this.state = 301;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 302;
                            localctx._expr_ = this.expr(0);
                            this.state = 303;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 23:
                        {
                            localctx = new NatRecContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 305;
                            this.match(stellaParser.Surrogate_id_SYMB_31);
                            this.state = 306;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 307;
                            localctx._n = this.expr(0);
                            this.state = 308;
                            this.match(stellaParser.Surrogate_id_SYMB_0);
                            this.state = 309;
                            localctx._initial = this.expr(0);
                            this.state = 310;
                            this.match(stellaParser.Surrogate_id_SYMB_0);
                            this.state = 311;
                            localctx._step = this.expr(0);
                            this.state = 312;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 24:
                        {
                            localctx = new FoldContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 314;
                            this.match(stellaParser.Surrogate_id_SYMB_44);
                            this.state = 315;
                            this.match(stellaParser.Surrogate_id_SYMB_13);
                            this.state = 316;
                            localctx._type_ = this.stellatype(0);
                            this.state = 317;
                            this.match(stellaParser.Surrogate_id_SYMB_14);
                            this.state = 318;
                            localctx._expr_ = this.expr(34);
                        }
                        break;
                    case 25:
                        {
                            localctx = new UnfoldContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 320;
                            this.match(stellaParser.Surrogate_id_SYMB_62);
                            this.state = 321;
                            this.match(stellaParser.Surrogate_id_SYMB_13);
                            this.state = 322;
                            localctx._type_ = this.stellatype(0);
                            this.state = 323;
                            this.match(stellaParser.Surrogate_id_SYMB_14);
                            this.state = 324;
                            localctx._expr_ = this.expr(33);
                        }
                        break;
                    case 26:
                        {
                            localctx = new RefContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 326;
                            this.match(stellaParser.REFERENCE);
                            this.state = 327;
                            localctx._expr_ = this.expr(27);
                        }
                        break;
                    case 27:
                        {
                            localctx = new DerefContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 328;
                            this.match(stellaParser.Surrogate_id_SYMB_23);
                            this.state = 329;
                            localctx._expr_ = this.expr(26);
                        }
                        break;
                    case 28:
                        {
                            localctx = new AbstractionContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 330;
                            this.match(stellaParser.Surrogate_id_SYMB_43);
                            this.state = 331;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 340;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if (_la === 84) {
                                {
                                    this.state = 332;
                                    localctx._paramDecl = this.paramDecl();
                                    localctx._paramDecls.push(localctx._paramDecl);
                                    this.state = 337;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                    while (_la === 1) {
                                        {
                                            {
                                                this.state = 333;
                                                this.match(stellaParser.Surrogate_id_SYMB_0);
                                                this.state = 334;
                                                localctx._paramDecl = this.paramDecl();
                                                localctx._paramDecls.push(localctx._paramDecl);
                                            }
                                        }
                                        this.state = 339;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                    }
                                }
                            }
                            this.state = 342;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                            this.state = 343;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 344;
                            this.match(stellaParser.Surrogate_id_SYMB_56);
                            this.state = 345;
                            localctx._returnExpr = this.expr(0);
                            this.state = 346;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 29:
                        {
                            localctx = new TupleContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 348;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 357;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 4177547304) !== 0) || ((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & 2767551553) !== 0) || ((((_la - 64)) & ~0x1F) === 0 && ((1 << (_la - 64)) & 13700865) !== 0)) {
                                {
                                    this.state = 349;
                                    localctx._expr = this.expr(0);
                                    localctx._exprs.push(localctx._expr);
                                    this.state = 354;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                    while (_la === 1) {
                                        {
                                            {
                                                this.state = 350;
                                                this.match(stellaParser.Surrogate_id_SYMB_0);
                                                this.state = 351;
                                                localctx._expr = this.expr(0);
                                                localctx._exprs.push(localctx._expr);
                                            }
                                        }
                                        this.state = 356;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                    }
                                }
                            }
                            this.state = 359;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 30:
                        {
                            localctx = new RecordContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 360;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 361;
                            localctx._binding = this.binding();
                            localctx._bindings.push(localctx._binding);
                            this.state = 366;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            while (_la === 1) {
                                {
                                    {
                                        this.state = 362;
                                        this.match(stellaParser.Surrogate_id_SYMB_0);
                                        this.state = 363;
                                        localctx._binding = this.binding();
                                        localctx._bindings.push(localctx._binding);
                                    }
                                }
                                this.state = 368;
                                this._errHandler.sync(this);
                                _la = this._input.LA(1);
                            }
                            this.state = 369;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 31:
                        {
                            localctx = new VariantContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 371;
                            this.match(stellaParser.Surrogate_id_SYMB_11);
                            this.state = 372;
                            localctx._label = this.match(stellaParser.StellaIdent);
                            this.state = 375;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if (_la === 7) {
                                {
                                    this.state = 373;
                                    this.match(stellaParser.Surrogate_id_SYMB_6);
                                    this.state = 374;
                                    localctx._rhs = this.expr(0);
                                }
                            }
                            this.state = 377;
                            this.match(stellaParser.Surrogate_id_SYMB_12);
                        }
                        break;
                    case 32:
                        {
                            localctx = new MatchContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 378;
                            this.match(stellaParser.Surrogate_id_SYMB_53);
                            this.state = 379;
                            localctx._expr_ = this.expr(0);
                            this.state = 380;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 389;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 20520) !== 0) || ((((_la - 38)) & ~0x1F) === 0 && ((1 << (_la - 38)) & 76551185) !== 0) || _la === 84 || _la === 87) {
                                {
                                    this.state = 381;
                                    localctx._matchCase = this.matchCase();
                                    localctx._cases.push(localctx._matchCase);
                                    this.state = 386;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                    while (_la === 11) {
                                        {
                                            {
                                                this.state = 382;
                                                this.match(stellaParser.Surrogate_id_SYMB_10);
                                                this.state = 383;
                                                localctx._matchCase = this.matchCase();
                                                localctx._cases.push(localctx._matchCase);
                                            }
                                        }
                                        this.state = 388;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                    }
                                }
                            }
                            this.state = 391;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 33:
                        {
                            localctx = new ListContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 393;
                            this.match(stellaParser.Surrogate_id_SYMB_13);
                            this.state = 402;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 4177547304) !== 0) || ((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & 2767551553) !== 0) || ((((_la - 64)) & ~0x1F) === 0 && ((1 << (_la - 64)) & 13700865) !== 0)) {
                                {
                                    this.state = 394;
                                    localctx._expr = this.expr(0);
                                    localctx._exprs.push(localctx._expr);
                                    this.state = 399;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                    while (_la === 1) {
                                        {
                                            {
                                                this.state = 395;
                                                this.match(stellaParser.Surrogate_id_SYMB_0);
                                                this.state = 396;
                                                localctx._expr = this.expr(0);
                                                localctx._exprs.push(localctx._expr);
                                            }
                                        }
                                        this.state = 401;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                    }
                                }
                            }
                            this.state = 404;
                            this.match(stellaParser.Surrogate_id_SYMB_14);
                        }
                        break;
                    case 34:
                        {
                            localctx = new IfContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 405;
                            this.match(stellaParser.Surrogate_id_SYMB_45);
                            this.state = 406;
                            localctx._condition = this.expr(0);
                            this.state = 407;
                            this.match(stellaParser.Surrogate_id_SYMB_58);
                            this.state = 408;
                            localctx._thenExpr = this.expr(0);
                            this.state = 409;
                            this.match(stellaParser.Surrogate_id_SYMB_39);
                            this.state = 410;
                            localctx._elseExpr = this.expr(7);
                        }
                        break;
                    case 35:
                        {
                            localctx = new LetContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 412;
                            this.match(stellaParser.Surrogate_id_SYMB_51);
                            this.state = 413;
                            localctx._patternBinding = this.patternBinding();
                            localctx._patternBindings.push(localctx._patternBinding);
                            this.state = 418;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            while (_la === 1) {
                                {
                                    {
                                        this.state = 414;
                                        this.match(stellaParser.Surrogate_id_SYMB_0);
                                        this.state = 415;
                                        localctx._patternBinding = this.patternBinding();
                                        localctx._patternBindings.push(localctx._patternBinding);
                                    }
                                }
                                this.state = 420;
                                this._errHandler.sync(this);
                                _la = this._input.LA(1);
                            }
                            this.state = 421;
                            this.match(stellaParser.Surrogate_id_SYMB_46);
                            this.state = 422;
                            localctx._body = this.expr(5);
                        }
                        break;
                    case 36:
                        {
                            localctx = new LetRecContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 424;
                            this.match(stellaParser.Surrogate_id_SYMB_52);
                            this.state = 425;
                            localctx._patternBinding = this.patternBinding();
                            localctx._patternBindings.push(localctx._patternBinding);
                            this.state = 430;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            while (_la === 1) {
                                {
                                    {
                                        this.state = 426;
                                        this.match(stellaParser.Surrogate_id_SYMB_0);
                                        this.state = 427;
                                        localctx._patternBinding = this.patternBinding();
                                        localctx._patternBindings.push(localctx._patternBinding);
                                    }
                                }
                                this.state = 432;
                                this._errHandler.sync(this);
                                _la = this._input.LA(1);
                            }
                            this.state = 433;
                            this.match(stellaParser.Surrogate_id_SYMB_46);
                            this.state = 434;
                            localctx._body = this.expr(4);
                        }
                        break;
                    case 37:
                        {
                            localctx = new TypeAbstractionContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 436;
                            this.match(stellaParser.GENERIC);
                            this.state = 437;
                            this.match(stellaParser.Surrogate_id_SYMB_13);
                            this.state = 438;
                            localctx._StellaIdent = this.match(stellaParser.StellaIdent);
                            localctx._generics.push(localctx._StellaIdent);
                            this.state = 443;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            while (_la === 1) {
                                {
                                    {
                                        this.state = 439;
                                        this.match(stellaParser.Surrogate_id_SYMB_0);
                                        this.state = 440;
                                        localctx._StellaIdent = this.match(stellaParser.StellaIdent);
                                        localctx._generics.push(localctx._StellaIdent);
                                    }
                                }
                                this.state = 445;
                                this._errHandler.sync(this);
                                _la = this._input.LA(1);
                            }
                            this.state = 446;
                            this.match(stellaParser.Surrogate_id_SYMB_14);
                            this.state = 447;
                            localctx._expr_ = this.expr(3);
                        }
                        break;
                    case 38:
                        {
                            localctx = new ParenthesisedExprContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 448;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 449;
                            localctx._expr_ = this.expr(0);
                            this.state = 450;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                }
                this._ctx.stop = this._input.LT(-1);
                this.state = 538;
                this._errHandler.sync(this);
                _alt = this._interp.adaptivePredict(this._input, 37, this._ctx);
                while (_alt !== 2 && _alt !== antlr4_1.ATN.INVALID_ALT_NUMBER) {
                    if (_alt === 1) {
                        if (this._parseListeners != null) {
                            this.triggerExitRuleEvent();
                        }
                        _prevctx = localctx;
                        {
                            this.state = 536;
                            this._errHandler.sync(this);
                            switch (this._interp.adaptivePredict(this._input, 36, this._ctx)) {
                                case 1:
                                    {
                                        localctx = new MultiplyContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 454;
                                        if (!(this.precpred(this._ctx, 30))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 30)");
                                        }
                                        this.state = 455;
                                        this.match(stellaParser.Surrogate_id_SYMB_23);
                                        this.state = 456;
                                        localctx._right = this.expr(31);
                                    }
                                    break;
                                case 2:
                                    {
                                        localctx = new DivideContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 457;
                                        if (!(this.precpred(this._ctx, 29))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 29)");
                                        }
                                        this.state = 458;
                                        this.match(stellaParser.Surrogate_id_SYMB_24);
                                        this.state = 459;
                                        localctx._right = this.expr(30);
                                    }
                                    break;
                                case 3:
                                    {
                                        localctx = new LogicAndContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 460;
                                        if (!(this.precpred(this._ctx, 28))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 28)");
                                        }
                                        this.state = 461;
                                        this.match(stellaParser.Surrogate_id_SYMB_35);
                                        this.state = 462;
                                        localctx._right = this.expr(29);
                                    }
                                    break;
                                case 4:
                                    {
                                        localctx = new AddContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 463;
                                        if (!(this.precpred(this._ctx, 25))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 25)");
                                        }
                                        this.state = 464;
                                        this.match(stellaParser.Surrogate_id_SYMB_21);
                                        this.state = 465;
                                        localctx._right = this.expr(26);
                                    }
                                    break;
                                case 5:
                                    {
                                        localctx = new SubtractContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 466;
                                        if (!(this.precpred(this._ctx, 24))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 24)");
                                        }
                                        this.state = 467;
                                        this.match(stellaParser.Surrogate_id_SYMB_22);
                                        this.state = 468;
                                        localctx._right = this.expr(25);
                                    }
                                    break;
                                case 6:
                                    {
                                        localctx = new LogicOrContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 469;
                                        if (!(this.precpred(this._ctx, 23))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 23)");
                                        }
                                        this.state = 470;
                                        this.match(stellaParser.Surrogate_id_SYMB_55);
                                        this.state = 471;
                                        localctx._right = this.expr(24);
                                    }
                                    break;
                                case 7:
                                    {
                                        localctx = new LessThanContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 472;
                                        if (!(this.precpred(this._ctx, 14))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 14)");
                                        }
                                        this.state = 473;
                                        this.match(stellaParser.Surrogate_id_SYMB_15);
                                        this.state = 474;
                                        localctx._right = this.expr(15);
                                    }
                                    break;
                                case 8:
                                    {
                                        localctx = new LessThanOrEqualContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 475;
                                        if (!(this.precpred(this._ctx, 13))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 13)");
                                        }
                                        this.state = 476;
                                        this.match(stellaParser.Surrogate_id_SYMB_16);
                                        this.state = 477;
                                        localctx._right = this.expr(14);
                                    }
                                    break;
                                case 9:
                                    {
                                        localctx = new GreaterThanContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 478;
                                        if (!(this.precpred(this._ctx, 12))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 12)");
                                        }
                                        this.state = 479;
                                        this.match(stellaParser.Surrogate_id_SYMB_17);
                                        this.state = 480;
                                        localctx._right = this.expr(13);
                                    }
                                    break;
                                case 10:
                                    {
                                        localctx = new GreaterThanOrEqualContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 481;
                                        if (!(this.precpred(this._ctx, 11))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 11)");
                                        }
                                        this.state = 482;
                                        this.match(stellaParser.Surrogate_id_SYMB_18);
                                        this.state = 483;
                                        localctx._right = this.expr(12);
                                    }
                                    break;
                                case 11:
                                    {
                                        localctx = new EqualContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 484;
                                        if (!(this.precpred(this._ctx, 10))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 10)");
                                        }
                                        this.state = 485;
                                        this.match(stellaParser.Surrogate_id_SYMB_19);
                                        this.state = 486;
                                        localctx._right = this.expr(11);
                                    }
                                    break;
                                case 12:
                                    {
                                        localctx = new NotEqualContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._left = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 487;
                                        if (!(this.precpred(this._ctx, 9))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 9)");
                                        }
                                        this.state = 488;
                                        this.match(stellaParser.Surrogate_id_SYMB_20);
                                        this.state = 489;
                                        localctx._right = this.expr(10);
                                    }
                                    break;
                                case 13:
                                    {
                                        localctx = new AssignContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._lhs = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 490;
                                        if (!(this.precpred(this._ctx, 8))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 8)");
                                        }
                                        this.state = 491;
                                        this.match(stellaParser.ASSIGN);
                                        this.state = 492;
                                        localctx._rhs = this.expr(9);
                                    }
                                    break;
                                case 14:
                                    {
                                        localctx = new SequenceContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._expr1 = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 493;
                                        if (!(this.precpred(this._ctx, 6))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 6)");
                                        }
                                        this.state = 494;
                                        this.match(stellaParser.Surrogate_id_SYMB_1);
                                        this.state = 495;
                                        localctx._expr2 = this.expr(7);
                                    }
                                    break;
                                case 15:
                                    {
                                        localctx = new DotRecordContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._expr_ = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 496;
                                        if (!(this.precpred(this._ctx, 59))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 59)");
                                        }
                                        this.state = 497;
                                        this.match(stellaParser.Surrogate_id_SYMB_25);
                                        this.state = 498;
                                        localctx._label = this.match(stellaParser.StellaIdent);
                                    }
                                    break;
                                case 16:
                                    {
                                        localctx = new DotTupleContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._expr_ = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 499;
                                        if (!(this.precpred(this._ctx, 58))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 58)");
                                        }
                                        this.state = 500;
                                        this.match(stellaParser.Surrogate_id_SYMB_25);
                                        this.state = 501;
                                        localctx._index = this.match(stellaParser.INTEGER);
                                    }
                                    break;
                                case 17:
                                    {
                                        localctx = new ApplicationContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._fun = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 502;
                                        if (!(this.precpred(this._ctx, 32))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 32)");
                                        }
                                        this.state = 503;
                                        this.match(stellaParser.Surrogate_id_SYMB_2);
                                        this.state = 512;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                        if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 4177547304) !== 0) || ((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & 2767551553) !== 0) || ((((_la - 64)) & ~0x1F) === 0 && ((1 << (_la - 64)) & 13700865) !== 0)) {
                                            {
                                                this.state = 504;
                                                localctx._expr = this.expr(0);
                                                localctx._args.push(localctx._expr);
                                                this.state = 509;
                                                this._errHandler.sync(this);
                                                _la = this._input.LA(1);
                                                while (_la === 1) {
                                                    {
                                                        {
                                                            this.state = 505;
                                                            this.match(stellaParser.Surrogate_id_SYMB_0);
                                                            this.state = 506;
                                                            localctx._expr = this.expr(0);
                                                            localctx._args.push(localctx._expr);
                                                        }
                                                    }
                                                    this.state = 511;
                                                    this._errHandler.sync(this);
                                                    _la = this._input.LA(1);
                                                }
                                            }
                                        }
                                        this.state = 514;
                                        this.match(stellaParser.Surrogate_id_SYMB_3);
                                    }
                                    break;
                                case 18:
                                    {
                                        localctx = new TypeApplicationContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._fun = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 515;
                                        if (!(this.precpred(this._ctx, 31))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 31)");
                                        }
                                        this.state = 516;
                                        this.match(stellaParser.Surrogate_id_SYMB_13);
                                        {
                                            this.state = 517;
                                            localctx._stellatype = this.stellatype(0);
                                            localctx._types.push(localctx._stellatype);
                                            this.state = 522;
                                            this._errHandler.sync(this);
                                            _la = this._input.LA(1);
                                            while (_la === 1) {
                                                {
                                                    {
                                                        this.state = 518;
                                                        this.match(stellaParser.Surrogate_id_SYMB_0);
                                                        this.state = 519;
                                                        localctx._stellatype = this.stellatype(0);
                                                        localctx._types.push(localctx._stellatype);
                                                    }
                                                }
                                                this.state = 524;
                                                this._errHandler.sync(this);
                                                _la = this._input.LA(1);
                                            }
                                        }
                                        this.state = 525;
                                        this.match(stellaParser.Surrogate_id_SYMB_14);
                                    }
                                    break;
                                case 19:
                                    {
                                        localctx = new TypeAscContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._expr_ = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 527;
                                        if (!(this.precpred(this._ctx, 22))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 22)");
                                        }
                                        this.state = 528;
                                        this.match(stellaParser.Surrogate_id_SYMB_36);
                                        this.state = 529;
                                        localctx._type_ = this.stellatype(0);
                                    }
                                    break;
                                case 20:
                                    {
                                        localctx = new TypeCastContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._expr_ = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 530;
                                        if (!(this.precpred(this._ctx, 21))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 21)");
                                        }
                                        this.state = 531;
                                        this.match(stellaParser.CAST);
                                        this.state = 532;
                                        this.match(stellaParser.Surrogate_id_SYMB_36);
                                        this.state = 533;
                                        localctx._type_ = this.stellatype(0);
                                    }
                                    break;
                                case 21:
                                    {
                                        localctx = new TerminatingSemicolonContext(this, new ExprContext(this, _parentctx, _parentState));
                                        localctx._expr_ = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_expr);
                                        this.state = 534;
                                        if (!(this.precpred(this._ctx, 1))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 1)");
                                        }
                                        this.state = 535;
                                        this.match(stellaParser.Surrogate_id_SYMB_1);
                                    }
                                    break;
                            }
                        }
                    }
                    this.state = 540;
                    this._errHandler.sync(this);
                    _alt = this._interp.adaptivePredict(this._input, 37, this._ctx);
                }
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(_parentctx);
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.patternBinding = function () {
        var localctx = new PatternBindingContext(this, this._ctx, this.state);
        this.enterRule(localctx, 20, stellaParser.RULE_patternBinding);
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 541;
                localctx._pat = this.pattern(0);
                this.state = 542;
                this.match(stellaParser.Surrogate_id_SYMB_6);
                this.state = 543;
                localctx._rhs = this.expr(0);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.binding = function () {
        var localctx = new BindingContext(this, this._ctx, this.state);
        this.enterRule(localctx, 22, stellaParser.RULE_binding);
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 545;
                localctx._name = this.match(stellaParser.StellaIdent);
                this.state = 546;
                this.match(stellaParser.Surrogate_id_SYMB_6);
                this.state = 547;
                localctx._rhs = this.expr(0);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.matchCase = function () {
        var localctx = new MatchCaseContext(this, this._ctx, this.state);
        this.enterRule(localctx, 24, stellaParser.RULE_matchCase);
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 549;
                localctx._pattern_ = this.pattern(0);
                this.state = 550;
                this.match(stellaParser.Surrogate_id_SYMB_9);
                this.state = 551;
                localctx._expr_ = this.expr(0);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.pattern = function (_p) {
        if (_p === undefined) {
            _p = 0;
        }
        var _parentctx = this._ctx;
        var _parentState = this.state;
        var localctx = new PatternContext(this, this._ctx, _parentState);
        var _prevctx = localctx;
        var _startState = 26;
        this.enterRecursionRule(localctx, 26, stellaParser.RULE_pattern, _p);
        var _la;
        try {
            var _alt = void 0;
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 628;
                this._errHandler.sync(this);
                switch (this._interp.adaptivePredict(this._input, 45, this._ctx)) {
                    case 1:
                        {
                            localctx = new PatternVariantContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 554;
                            this.match(stellaParser.Surrogate_id_SYMB_11);
                            this.state = 555;
                            localctx._label = this.match(stellaParser.StellaIdent);
                            this.state = 558;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if (_la === 7) {
                                {
                                    this.state = 556;
                                    this.match(stellaParser.Surrogate_id_SYMB_6);
                                    this.state = 557;
                                    localctx._pattern_ = this.pattern(0);
                                }
                            }
                            this.state = 560;
                            this.match(stellaParser.Surrogate_id_SYMB_12);
                        }
                        break;
                    case 2:
                        {
                            localctx = new PatternInlContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 561;
                            this.match(stellaParser.Surrogate_id_SYMB_47);
                            this.state = 562;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 563;
                            localctx._pattern_ = this.pattern(0);
                            this.state = 564;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 3:
                        {
                            localctx = new PatternInrContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 566;
                            this.match(stellaParser.Surrogate_id_SYMB_49);
                            this.state = 567;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 568;
                            localctx._pattern_ = this.pattern(0);
                            this.state = 569;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 4:
                        {
                            localctx = new PatternTupleContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 571;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 580;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 20520) !== 0) || ((((_la - 38)) & ~0x1F) === 0 && ((1 << (_la - 38)) & 76551185) !== 0) || _la === 84 || _la === 87) {
                                {
                                    this.state = 572;
                                    localctx._pattern = this.pattern(0);
                                    localctx._patterns.push(localctx._pattern);
                                    this.state = 577;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                    while (_la === 1) {
                                        {
                                            {
                                                this.state = 573;
                                                this.match(stellaParser.Surrogate_id_SYMB_0);
                                                this.state = 574;
                                                localctx._pattern = this.pattern(0);
                                                localctx._patterns.push(localctx._pattern);
                                            }
                                        }
                                        this.state = 579;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                    }
                                }
                            }
                            this.state = 582;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 5:
                        {
                            localctx = new PatternRecordContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 583;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 592;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if (_la === 84) {
                                {
                                    this.state = 584;
                                    localctx._labelledPattern = this.labelledPattern();
                                    localctx._patterns.push(localctx._labelledPattern);
                                    this.state = 589;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                    while (_la === 1) {
                                        {
                                            {
                                                this.state = 585;
                                                this.match(stellaParser.Surrogate_id_SYMB_0);
                                                this.state = 586;
                                                localctx._labelledPattern = this.labelledPattern();
                                                localctx._patterns.push(localctx._labelledPattern);
                                            }
                                        }
                                        this.state = 591;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                    }
                                }
                            }
                            this.state = 594;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 6:
                        {
                            localctx = new PatternListContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 595;
                            this.match(stellaParser.Surrogate_id_SYMB_13);
                            this.state = 604;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 20520) !== 0) || ((((_la - 38)) & ~0x1F) === 0 && ((1 << (_la - 38)) & 76551185) !== 0) || _la === 84 || _la === 87) {
                                {
                                    this.state = 596;
                                    localctx._pattern = this.pattern(0);
                                    localctx._patterns.push(localctx._pattern);
                                    this.state = 601;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                    while (_la === 1) {
                                        {
                                            {
                                                this.state = 597;
                                                this.match(stellaParser.Surrogate_id_SYMB_0);
                                                this.state = 598;
                                                localctx._pattern = this.pattern(0);
                                                localctx._patterns.push(localctx._pattern);
                                            }
                                        }
                                        this.state = 603;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                    }
                                }
                            }
                            this.state = 606;
                            this.match(stellaParser.Surrogate_id_SYMB_14);
                        }
                        break;
                    case 7:
                        {
                            localctx = new PatternConsContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 607;
                            this.match(stellaParser.Surrogate_id_SYMB_37);
                            this.state = 608;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 609;
                            localctx._head = this.pattern(0);
                            this.state = 610;
                            this.match(stellaParser.Surrogate_id_SYMB_0);
                            this.state = 611;
                            localctx._tail = this.pattern(0);
                            this.state = 612;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 8:
                        {
                            localctx = new PatternFalseContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 614;
                            this.match(stellaParser.Surrogate_id_SYMB_41);
                        }
                        break;
                    case 9:
                        {
                            localctx = new PatternTrueContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 615;
                            this.match(stellaParser.Surrogate_id_SYMB_60);
                        }
                        break;
                    case 10:
                        {
                            localctx = new PatternUnitContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 616;
                            this.match(stellaParser.Surrogate_id_SYMB_63);
                        }
                        break;
                    case 11:
                        {
                            localctx = new PatternIntContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 617;
                            localctx._n = this.match(stellaParser.INTEGER);
                        }
                        break;
                    case 12:
                        {
                            localctx = new PatternSuccContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 618;
                            this.match(stellaParser.Surrogate_id_SYMB_57);
                            this.state = 619;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 620;
                            localctx._pattern_ = this.pattern(0);
                            this.state = 621;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                    case 13:
                        {
                            localctx = new PatternVarContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 623;
                            localctx._name = this.match(stellaParser.StellaIdent);
                        }
                        break;
                    case 14:
                        {
                            localctx = new ParenthesisedPatternContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 624;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 625;
                            localctx._pattern_ = this.pattern(0);
                            this.state = 626;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                }
                this._ctx.stop = this._input.LT(-1);
                this.state = 639;
                this._errHandler.sync(this);
                _alt = this._interp.adaptivePredict(this._input, 47, this._ctx);
                while (_alt !== 2 && _alt !== antlr4_1.ATN.INVALID_ALT_NUMBER) {
                    if (_alt === 1) {
                        if (this._parseListeners != null) {
                            this.triggerExitRuleEvent();
                        }
                        _prevctx = localctx;
                        {
                            this.state = 637;
                            this._errHandler.sync(this);
                            switch (this._interp.adaptivePredict(this._input, 46, this._ctx)) {
                                case 1:
                                    {
                                        localctx = new PatternAscContext(this, new PatternContext(this, _parentctx, _parentState));
                                        localctx._pattern_ = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_pattern);
                                        this.state = 630;
                                        if (!(this.precpred(this._ctx, 3))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 3)");
                                        }
                                        this.state = 631;
                                        this.match(stellaParser.Surrogate_id_SYMB_36);
                                        this.state = 632;
                                        localctx._type_ = this.stellatype(0);
                                    }
                                    break;
                                case 2:
                                    {
                                        localctx = new PatternCastAsContext(this, new PatternContext(this, _parentctx, _parentState));
                                        localctx._pattern_ = _prevctx;
                                        this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_pattern);
                                        this.state = 633;
                                        if (!(this.precpred(this._ctx, 2))) {
                                            throw this.createFailedPredicateException("this.precpred(this._ctx, 2)");
                                        }
                                        this.state = 634;
                                        this.match(stellaParser.CAST);
                                        this.state = 635;
                                        this.match(stellaParser.Surrogate_id_SYMB_36);
                                        this.state = 636;
                                        localctx._type_ = this.stellatype(0);
                                    }
                                    break;
                            }
                        }
                    }
                    this.state = 641;
                    this._errHandler.sync(this);
                    _alt = this._interp.adaptivePredict(this._input, 47, this._ctx);
                }
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(_parentctx);
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.labelledPattern = function () {
        var localctx = new LabelledPatternContext(this, this._ctx, this.state);
        this.enterRule(localctx, 28, stellaParser.RULE_labelledPattern);
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 642;
                localctx._label = this.match(stellaParser.StellaIdent);
                this.state = 643;
                this.match(stellaParser.Surrogate_id_SYMB_6);
                this.state = 644;
                localctx._pattern_ = this.pattern(0);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.stellatype = function (_p) {
        if (_p === undefined) {
            _p = 0;
        }
        var _parentctx = this._ctx;
        var _parentState = this.state;
        var localctx = new StellatypeContext(this, this._ctx, _parentState);
        var _prevctx = localctx;
        var _startState = 30;
        this.enterRecursionRule(localctx, 30, stellaParser.RULE_stellatype, _p);
        var _la;
        try {
            var _alt = void 0;
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 727;
                this._errHandler.sync(this);
                switch (this._interp.adaptivePredict(this._input, 56, this._ctx)) {
                    case 1:
                        {
                            localctx = new TypeBoolContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 647;
                            this.match(stellaParser.Surrogate_id_SYMB_32);
                        }
                        break;
                    case 2:
                        {
                            localctx = new TypeNatContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 648;
                            this.match(stellaParser.Surrogate_id_SYMB_33);
                        }
                        break;
                    case 3:
                        {
                            localctx = new TypeRefContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 649;
                            this.match(stellaParser.REF_TYPE);
                            this.state = 650;
                            localctx._type_ = this.stellatype(15);
                        }
                        break;
                    case 4:
                        {
                            localctx = new TypeFunContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 651;
                            this.match(stellaParser.Surrogate_id_SYMB_43);
                            this.state = 652;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 661;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 20520) !== 0) || ((((_la - 33)) & ~0x1F) === 0 && ((1 << (_la - 33)) & 2055) !== 0) || ((((_la - 66)) & ~0x1F) === 0 && ((1 << (_la - 66)) & 309281) !== 0)) {
                                {
                                    this.state = 653;
                                    localctx._stellatype = this.stellatype(0);
                                    localctx._paramTypes.push(localctx._stellatype);
                                    this.state = 658;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                    while (_la === 1) {
                                        {
                                            {
                                                this.state = 654;
                                                this.match(stellaParser.Surrogate_id_SYMB_0);
                                                this.state = 655;
                                                localctx._stellatype = this.stellatype(0);
                                                localctx._paramTypes.push(localctx._stellatype);
                                            }
                                        }
                                        this.state = 660;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                    }
                                }
                            }
                            this.state = 663;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                            this.state = 664;
                            this.match(stellaParser.Surrogate_id_SYMB_8);
                            this.state = 665;
                            localctx._returnType = this.stellatype(13);
                        }
                        break;
                    case 5:
                        {
                            localctx = new TypeForAllContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 666;
                            this.match(stellaParser.FORALL);
                            this.state = 670;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            while (_la === 84) {
                                {
                                    {
                                        this.state = 667;
                                        localctx._StellaIdent = this.match(stellaParser.StellaIdent);
                                        localctx._types.push(localctx._StellaIdent);
                                    }
                                }
                                this.state = 672;
                                this._errHandler.sync(this);
                                _la = this._input.LA(1);
                            }
                            this.state = 673;
                            this.match(stellaParser.Surrogate_id_SYMB_25);
                            this.state = 674;
                            localctx._type_ = this.stellatype(12);
                        }
                        break;
                    case 6:
                        {
                            localctx = new TypeRecContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 675;
                            this.match(stellaParser.Surrogate_id_SYMB_65);
                            this.state = 676;
                            localctx._var_ = this.match(stellaParser.StellaIdent);
                            this.state = 677;
                            this.match(stellaParser.Surrogate_id_SYMB_25);
                            this.state = 678;
                            localctx._type_ = this.stellatype(11);
                        }
                        break;
                    case 7:
                        {
                            localctx = new TypeTupleContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 679;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 688;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 20520) !== 0) || ((((_la - 33)) & ~0x1F) === 0 && ((1 << (_la - 33)) & 2055) !== 0) || ((((_la - 66)) & ~0x1F) === 0 && ((1 << (_la - 66)) & 309281) !== 0)) {
                                {
                                    this.state = 680;
                                    localctx._stellatype = this.stellatype(0);
                                    localctx._types.push(localctx._stellatype);
                                    this.state = 685;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                    while (_la === 1) {
                                        {
                                            {
                                                this.state = 681;
                                                this.match(stellaParser.Surrogate_id_SYMB_0);
                                                this.state = 682;
                                                localctx._stellatype = this.stellatype(0);
                                                localctx._types.push(localctx._stellatype);
                                            }
                                        }
                                        this.state = 687;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                    }
                                }
                            }
                            this.state = 690;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 8:
                        {
                            localctx = new TypeRecordContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 691;
                            this.match(stellaParser.Surrogate_id_SYMB_4);
                            this.state = 692;
                            localctx._recordFieldType = this.recordFieldType();
                            localctx._fieldTypes.push(localctx._recordFieldType);
                            this.state = 697;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            while (_la === 1) {
                                {
                                    {
                                        this.state = 693;
                                        this.match(stellaParser.Surrogate_id_SYMB_0);
                                        this.state = 694;
                                        localctx._recordFieldType = this.recordFieldType();
                                        localctx._fieldTypes.push(localctx._recordFieldType);
                                    }
                                }
                                this.state = 699;
                                this._errHandler.sync(this);
                                _la = this._input.LA(1);
                            }
                            this.state = 700;
                            this.match(stellaParser.Surrogate_id_SYMB_5);
                        }
                        break;
                    case 9:
                        {
                            localctx = new TypeVariantContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 702;
                            this.match(stellaParser.Surrogate_id_SYMB_11);
                            this.state = 711;
                            this._errHandler.sync(this);
                            _la = this._input.LA(1);
                            if (_la === 84) {
                                {
                                    this.state = 703;
                                    localctx._variantFieldType = this.variantFieldType();
                                    localctx._fieldTypes.push(localctx._variantFieldType);
                                    this.state = 708;
                                    this._errHandler.sync(this);
                                    _la = this._input.LA(1);
                                    while (_la === 1) {
                                        {
                                            {
                                                this.state = 704;
                                                this.match(stellaParser.Surrogate_id_SYMB_0);
                                                this.state = 705;
                                                localctx._variantFieldType = this.variantFieldType();
                                                localctx._fieldTypes.push(localctx._variantFieldType);
                                            }
                                        }
                                        this.state = 710;
                                        this._errHandler.sync(this);
                                        _la = this._input.LA(1);
                                    }
                                }
                            }
                            this.state = 713;
                            this.match(stellaParser.Surrogate_id_SYMB_12);
                        }
                        break;
                    case 10:
                        {
                            localctx = new TypeListContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 714;
                            this.match(stellaParser.Surrogate_id_SYMB_13);
                            this.state = 715;
                            localctx._type_ = this.stellatype(0);
                            this.state = 716;
                            this.match(stellaParser.Surrogate_id_SYMB_14);
                        }
                        break;
                    case 11:
                        {
                            localctx = new TypeUnitContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 718;
                            this.match(stellaParser.Surrogate_id_SYMB_34);
                        }
                        break;
                    case 12:
                        {
                            localctx = new TypeTopContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 719;
                            this.match(stellaParser.TOP_TYPE);
                        }
                        break;
                    case 13:
                        {
                            localctx = new TypeBottomContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 720;
                            this.match(stellaParser.BOTTOM_TYPE);
                        }
                        break;
                    case 14:
                        {
                            localctx = new TypeAutoContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 721;
                            this.match(stellaParser.AUTO_TYPE);
                        }
                        break;
                    case 15:
                        {
                            localctx = new TypeVarContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 722;
                            localctx._name = this.match(stellaParser.StellaIdent);
                        }
                        break;
                    case 16:
                        {
                            localctx = new TypeParensContext(this, localctx);
                            this._ctx = localctx;
                            _prevctx = localctx;
                            this.state = 723;
                            this.match(stellaParser.Surrogate_id_SYMB_2);
                            this.state = 724;
                            localctx._type_ = this.stellatype(0);
                            this.state = 725;
                            this.match(stellaParser.Surrogate_id_SYMB_3);
                        }
                        break;
                }
                this._ctx.stop = this._input.LT(-1);
                this.state = 734;
                this._errHandler.sync(this);
                _alt = this._interp.adaptivePredict(this._input, 57, this._ctx);
                while (_alt !== 2 && _alt !== antlr4_1.ATN.INVALID_ALT_NUMBER) {
                    if (_alt === 1) {
                        if (this._parseListeners != null) {
                            this.triggerExitRuleEvent();
                        }
                        _prevctx = localctx;
                        {
                            {
                                localctx = new TypeSumContext(this, new StellatypeContext(this, _parentctx, _parentState));
                                localctx._left = _prevctx;
                                this.pushNewRecursionContext(localctx, _startState, stellaParser.RULE_stellatype);
                                this.state = 729;
                                if (!(this.precpred(this._ctx, 14))) {
                                    throw this.createFailedPredicateException("this.precpred(this._ctx, 14)");
                                }
                                this.state = 730;
                                this.match(stellaParser.Surrogate_id_SYMB_21);
                                this.state = 731;
                                localctx._right = this.stellatype(15);
                            }
                        }
                    }
                    this.state = 736;
                    this._errHandler.sync(this);
                    _alt = this._interp.adaptivePredict(this._input, 57, this._ctx);
                }
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(_parentctx);
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.recordFieldType = function () {
        var localctx = new RecordFieldTypeContext(this, this._ctx, this.state);
        this.enterRule(localctx, 32, stellaParser.RULE_recordFieldType);
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 737;
                localctx._label = this.match(stellaParser.StellaIdent);
                this.state = 738;
                this.match(stellaParser.Surrogate_id_SYMB_7);
                this.state = 739;
                localctx._type_ = this.stellatype(0);
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    // @RuleVersion(0)
    stellaParser.prototype.variantFieldType = function () {
        var localctx = new VariantFieldTypeContext(this, this._ctx, this.state);
        this.enterRule(localctx, 34, stellaParser.RULE_variantFieldType);
        var _la;
        try {
            this.enterOuterAlt(localctx, 1);
            {
                this.state = 741;
                localctx._label = this.match(stellaParser.StellaIdent);
                this.state = 744;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if (_la === 8) {
                    {
                        this.state = 742;
                        this.match(stellaParser.Surrogate_id_SYMB_7);
                        this.state = 743;
                        localctx._type_ = this.stellatype(0);
                    }
                }
            }
        }
        catch (re) {
            if (re instanceof antlr4_1.RecognitionException) {
                localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localctx;
    };
    stellaParser.prototype.sempred = function (localctx, ruleIndex, predIndex) {
        switch (ruleIndex) {
            case 9:
                return this.expr_sempred(localctx, predIndex);
            case 13:
                return this.pattern_sempred(localctx, predIndex);
            case 15:
                return this.stellatype_sempred(localctx, predIndex);
        }
        return true;
    };
    stellaParser.prototype.expr_sempred = function (localctx, predIndex) {
        switch (predIndex) {
            case 0:
                return this.precpred(this._ctx, 30);
            case 1:
                return this.precpred(this._ctx, 29);
            case 2:
                return this.precpred(this._ctx, 28);
            case 3:
                return this.precpred(this._ctx, 25);
            case 4:
                return this.precpred(this._ctx, 24);
            case 5:
                return this.precpred(this._ctx, 23);
            case 6:
                return this.precpred(this._ctx, 14);
            case 7:
                return this.precpred(this._ctx, 13);
            case 8:
                return this.precpred(this._ctx, 12);
            case 9:
                return this.precpred(this._ctx, 11);
            case 10:
                return this.precpred(this._ctx, 10);
            case 11:
                return this.precpred(this._ctx, 9);
            case 12:
                return this.precpred(this._ctx, 8);
            case 13:
                return this.precpred(this._ctx, 6);
            case 14:
                return this.precpred(this._ctx, 59);
            case 15:
                return this.precpred(this._ctx, 58);
            case 16:
                return this.precpred(this._ctx, 32);
            case 17:
                return this.precpred(this._ctx, 31);
            case 18:
                return this.precpred(this._ctx, 22);
            case 19:
                return this.precpred(this._ctx, 21);
            case 20:
                return this.precpred(this._ctx, 1);
        }
        return true;
    };
    stellaParser.prototype.pattern_sempred = function (localctx, predIndex) {
        switch (predIndex) {
            case 21:
                return this.precpred(this._ctx, 3);
            case 22:
                return this.precpred(this._ctx, 2);
        }
        return true;
    };
    stellaParser.prototype.stellatype_sempred = function (localctx, predIndex) {
        switch (predIndex) {
            case 23:
                return this.precpred(this._ctx, 14);
        }
        return true;
    };
    Object.defineProperty(stellaParser, "_ATN", {
        get: function () {
            if (!stellaParser.__ATN) {
                stellaParser.__ATN = new antlr4_1.ATNDeserializer().deserialize(stellaParser._serializedATN);
            }
            return stellaParser.__ATN;
        },
        enumerable: false,
        configurable: true
    });
    stellaParser.Surrogate_id_SYMB_0 = 1;
    stellaParser.Surrogate_id_SYMB_1 = 2;
    stellaParser.Surrogate_id_SYMB_2 = 3;
    stellaParser.Surrogate_id_SYMB_3 = 4;
    stellaParser.Surrogate_id_SYMB_4 = 5;
    stellaParser.Surrogate_id_SYMB_5 = 6;
    stellaParser.Surrogate_id_SYMB_6 = 7;
    stellaParser.Surrogate_id_SYMB_7 = 8;
    stellaParser.Surrogate_id_SYMB_8 = 9;
    stellaParser.Surrogate_id_SYMB_9 = 10;
    stellaParser.Surrogate_id_SYMB_10 = 11;
    stellaParser.Surrogate_id_SYMB_11 = 12;
    stellaParser.Surrogate_id_SYMB_12 = 13;
    stellaParser.Surrogate_id_SYMB_13 = 14;
    stellaParser.Surrogate_id_SYMB_14 = 15;
    stellaParser.Surrogate_id_SYMB_15 = 16;
    stellaParser.Surrogate_id_SYMB_16 = 17;
    stellaParser.Surrogate_id_SYMB_17 = 18;
    stellaParser.Surrogate_id_SYMB_18 = 19;
    stellaParser.Surrogate_id_SYMB_19 = 20;
    stellaParser.Surrogate_id_SYMB_20 = 21;
    stellaParser.Surrogate_id_SYMB_21 = 22;
    stellaParser.Surrogate_id_SYMB_22 = 23;
    stellaParser.Surrogate_id_SYMB_23 = 24;
    stellaParser.Surrogate_id_SYMB_24 = 25;
    stellaParser.Surrogate_id_SYMB_25 = 26;
    stellaParser.Surrogate_id_SYMB_26 = 27;
    stellaParser.Surrogate_id_SYMB_27 = 28;
    stellaParser.Surrogate_id_SYMB_28 = 29;
    stellaParser.Surrogate_id_SYMB_29 = 30;
    stellaParser.Surrogate_id_SYMB_30 = 31;
    stellaParser.Surrogate_id_SYMB_31 = 32;
    stellaParser.Surrogate_id_SYMB_32 = 33;
    stellaParser.Surrogate_id_SYMB_33 = 34;
    stellaParser.Surrogate_id_SYMB_34 = 35;
    stellaParser.Surrogate_id_SYMB_35 = 36;
    stellaParser.Surrogate_id_SYMB_36 = 37;
    stellaParser.Surrogate_id_SYMB_37 = 38;
    stellaParser.Surrogate_id_SYMB_38 = 39;
    stellaParser.Surrogate_id_SYMB_39 = 40;
    stellaParser.Surrogate_id_SYMB_40 = 41;
    stellaParser.Surrogate_id_SYMB_41 = 42;
    stellaParser.Surrogate_id_SYMB_42 = 43;
    stellaParser.Surrogate_id_SYMB_43 = 44;
    stellaParser.Surrogate_id_SYMB_44 = 45;
    stellaParser.Surrogate_id_SYMB_45 = 46;
    stellaParser.Surrogate_id_SYMB_46 = 47;
    stellaParser.Surrogate_id_SYMB_47 = 48;
    stellaParser.Surrogate_id_SYMB_48 = 49;
    stellaParser.Surrogate_id_SYMB_49 = 50;
    stellaParser.Surrogate_id_SYMB_50 = 51;
    stellaParser.Surrogate_id_SYMB_51 = 52;
    stellaParser.Surrogate_id_SYMB_52 = 53;
    stellaParser.Surrogate_id_SYMB_53 = 54;
    stellaParser.Surrogate_id_SYMB_54 = 55;
    stellaParser.Surrogate_id_SYMB_55 = 56;
    stellaParser.Surrogate_id_SYMB_56 = 57;
    stellaParser.Surrogate_id_SYMB_57 = 58;
    stellaParser.Surrogate_id_SYMB_58 = 59;
    stellaParser.Surrogate_id_SYMB_59 = 60;
    stellaParser.Surrogate_id_SYMB_60 = 61;
    stellaParser.Surrogate_id_SYMB_61 = 62;
    stellaParser.Surrogate_id_SYMB_62 = 63;
    stellaParser.Surrogate_id_SYMB_63 = 64;
    stellaParser.Surrogate_id_SYMB_64 = 65;
    stellaParser.Surrogate_id_SYMB_65 = 66;
    stellaParser.EXCEPTION = 67;
    stellaParser.VARIANT = 68;
    stellaParser.CAST = 69;
    stellaParser.ASSIGN = 70;
    stellaParser.REF_TYPE = 71;
    stellaParser.REFERENCE = 72;
    stellaParser.PANIC = 73;
    stellaParser.THROW = 74;
    stellaParser.TRY = 75;
    stellaParser.CATCH = 76;
    stellaParser.TOP_TYPE = 77;
    stellaParser.BOTTOM_TYPE = 78;
    stellaParser.AUTO_TYPE = 79;
    stellaParser.GENERIC = 80;
    stellaParser.FORALL = 81;
    stellaParser.COMMENT_antlr_builtin = 82;
    stellaParser.MULTICOMMENT_antlr_builtin = 83;
    stellaParser.StellaIdent = 84;
    stellaParser.ExtensionName = 85;
    stellaParser.MemoryAddress = 86;
    stellaParser.INTEGER = 87;
    stellaParser.WS = 88;
    stellaParser.ErrorToken = 89;
    stellaParser.EOF = antlr4_1.Token.EOF;
    stellaParser.RULE_start_Program = 0;
    stellaParser.RULE_start_Expr = 1;
    stellaParser.RULE_start_Type = 2;
    stellaParser.RULE_program = 3;
    stellaParser.RULE_languageDecl = 4;
    stellaParser.RULE_extension = 5;
    stellaParser.RULE_decl = 6;
    stellaParser.RULE_annotation = 7;
    stellaParser.RULE_paramDecl = 8;
    stellaParser.RULE_expr = 9;
    stellaParser.RULE_patternBinding = 10;
    stellaParser.RULE_binding = 11;
    stellaParser.RULE_matchCase = 12;
    stellaParser.RULE_pattern = 13;
    stellaParser.RULE_labelledPattern = 14;
    stellaParser.RULE_stellatype = 15;
    stellaParser.RULE_recordFieldType = 16;
    stellaParser.RULE_variantFieldType = 17;
    stellaParser.literalNames = [null, "','",
        "';'", "'('",
        "')'", "'{'",
        "'}'", "'='",
        "':'", "'->'",
        "'=>'", "'|'",
        "'<|'", "'|>'",
        "'['", "']'",
        "'<'", "'<='",
        "'>'", "'>='",
        "'=='", "'!='",
        "'+'", "'-'",
        "'*'", "'/'",
        "'.'", "'List::head'",
        "'List::isempty'",
        "'List::tail'",
        "'Nat::pred'",
        "'Nat::iszero'",
        "'Nat::rec'",
        "'Bool'", "'Nat'",
        "'Unit'", "'and'",
        "'as'", "'cons'",
        "'core'", "'else'",
        "'extend'",
        "'false'", "'fix'",
        "'fn'", "'fold'",
        "'if'", "'in'",
        "'inl'", "'inline'",
        "'inr'", "'language'",
        "'let'", "'letrec'",
        "'match'", "'not'",
        "'or'", "'return'",
        "'succ'", "'then'",
        "'throws'",
        "'true'", "'type'",
        "'unfold'",
        "'unit'", "'with'",
        "'\\u00C2\\u00B5'",
        "'exception'",
        "'variant'",
        "'cast'", "':='",
        "'&'", "'new'",
        "'panic!'",
        "'throw'", "'try'",
        "'catch'", "'Top'",
        "'Bot'", "'auto'",
        "'generic'",
        "'forall'"];
    stellaParser.symbolicNames = [null, "Surrogate_id_SYMB_0",
        "Surrogate_id_SYMB_1",
        "Surrogate_id_SYMB_2",
        "Surrogate_id_SYMB_3",
        "Surrogate_id_SYMB_4",
        "Surrogate_id_SYMB_5",
        "Surrogate_id_SYMB_6",
        "Surrogate_id_SYMB_7",
        "Surrogate_id_SYMB_8",
        "Surrogate_id_SYMB_9",
        "Surrogate_id_SYMB_10",
        "Surrogate_id_SYMB_11",
        "Surrogate_id_SYMB_12",
        "Surrogate_id_SYMB_13",
        "Surrogate_id_SYMB_14",
        "Surrogate_id_SYMB_15",
        "Surrogate_id_SYMB_16",
        "Surrogate_id_SYMB_17",
        "Surrogate_id_SYMB_18",
        "Surrogate_id_SYMB_19",
        "Surrogate_id_SYMB_20",
        "Surrogate_id_SYMB_21",
        "Surrogate_id_SYMB_22",
        "Surrogate_id_SYMB_23",
        "Surrogate_id_SYMB_24",
        "Surrogate_id_SYMB_25",
        "Surrogate_id_SYMB_26",
        "Surrogate_id_SYMB_27",
        "Surrogate_id_SYMB_28",
        "Surrogate_id_SYMB_29",
        "Surrogate_id_SYMB_30",
        "Surrogate_id_SYMB_31",
        "Surrogate_id_SYMB_32",
        "Surrogate_id_SYMB_33",
        "Surrogate_id_SYMB_34",
        "Surrogate_id_SYMB_35",
        "Surrogate_id_SYMB_36",
        "Surrogate_id_SYMB_37",
        "Surrogate_id_SYMB_38",
        "Surrogate_id_SYMB_39",
        "Surrogate_id_SYMB_40",
        "Surrogate_id_SYMB_41",
        "Surrogate_id_SYMB_42",
        "Surrogate_id_SYMB_43",
        "Surrogate_id_SYMB_44",
        "Surrogate_id_SYMB_45",
        "Surrogate_id_SYMB_46",
        "Surrogate_id_SYMB_47",
        "Surrogate_id_SYMB_48",
        "Surrogate_id_SYMB_49",
        "Surrogate_id_SYMB_50",
        "Surrogate_id_SYMB_51",
        "Surrogate_id_SYMB_52",
        "Surrogate_id_SYMB_53",
        "Surrogate_id_SYMB_54",
        "Surrogate_id_SYMB_55",
        "Surrogate_id_SYMB_56",
        "Surrogate_id_SYMB_57",
        "Surrogate_id_SYMB_58",
        "Surrogate_id_SYMB_59",
        "Surrogate_id_SYMB_60",
        "Surrogate_id_SYMB_61",
        "Surrogate_id_SYMB_62",
        "Surrogate_id_SYMB_63",
        "Surrogate_id_SYMB_64",
        "Surrogate_id_SYMB_65",
        "EXCEPTION",
        "VARIANT",
        "CAST", "ASSIGN",
        "REF_TYPE",
        "REFERENCE",
        "PANIC", "THROW",
        "TRY", "CATCH",
        "TOP_TYPE",
        "BOTTOM_TYPE",
        "AUTO_TYPE",
        "GENERIC",
        "FORALL", "COMMENT_antlr_builtin",
        "MULTICOMMENT_antlr_builtin",
        "StellaIdent",
        "ExtensionName",
        "MemoryAddress",
        "INTEGER",
        "WS", "ErrorToken"];
    // tslint:disable:no-trailing-whitespace
    stellaParser.ruleNames = [
        "start_Program", "start_Expr", "start_Type", "program", "languageDecl",
        "extension", "decl", "annotation", "paramDecl", "expr", "patternBinding",
        "binding", "matchCase", "pattern", "labelledPattern", "stellatype", "recordFieldType",
        "variantFieldType",
    ];
    stellaParser._serializedATN = [4, 1, 89, 747, 2, 0, 7, 0, 2,
        1, 7, 1, 2, 2, 7, 2, 2, 3, 7, 3, 2, 4, 7, 4, 2, 5, 7, 5, 2, 6, 7, 6, 2, 7, 7, 7, 2, 8, 7, 8, 2, 9, 7, 9, 2,
        10, 7, 10, 2, 11, 7, 11, 2, 12, 7, 12, 2, 13, 7, 13, 2, 14, 7, 14, 2, 15, 7, 15, 2, 16, 7, 16, 2, 17,
        7, 17, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 1, 3, 1, 3, 5, 3, 48, 8, 3, 10, 3, 12, 3, 51,
        9, 3, 1, 3, 5, 3, 54, 8, 3, 10, 3, 12, 3, 57, 9, 3, 1, 4, 1, 4, 1, 4, 1, 4, 1, 5, 1, 5, 1, 5, 1, 5, 1, 5,
        5, 5, 68, 8, 5, 10, 5, 12, 5, 71, 9, 5, 1, 5, 1, 5, 1, 6, 5, 6, 76, 8, 6, 10, 6, 12, 6, 79, 9, 6, 1, 6,
        1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 5, 6, 87, 8, 6, 10, 6, 12, 6, 90, 9, 6, 3, 6, 92, 8, 6, 1, 6, 1, 6, 1, 6,
        3, 6, 97, 8, 6, 1, 6, 1, 6, 1, 6, 1, 6, 5, 6, 103, 8, 6, 10, 6, 12, 6, 106, 9, 6, 3, 6, 108, 8, 6, 1,
        6, 1, 6, 5, 6, 112, 8, 6, 10, 6, 12, 6, 115, 9, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 5, 6, 122, 8, 6, 10,
        6, 12, 6, 125, 9, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 5, 6, 134, 8, 6, 10, 6, 12, 6, 137, 9,
        6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 5, 6, 144, 8, 6, 10, 6, 12, 6, 147, 9, 6, 3, 6, 149, 8, 6, 1, 6, 1, 6,
        1, 6, 3, 6, 154, 8, 6, 1, 6, 1, 6, 1, 6, 1, 6, 5, 6, 160, 8, 6, 10, 6, 12, 6, 163, 9, 6, 3, 6, 165, 8,
        6, 1, 6, 1, 6, 5, 6, 169, 8, 6, 10, 6, 12, 6, 172, 9, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6,
        1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 1, 6, 3, 6, 191, 8, 6, 1, 7, 1, 7, 1, 8, 1, 8, 1, 8, 1, 8,
        1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9,
        1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9,
        1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9,
        1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9,
        1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9,
        1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9,
        1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9,
        1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 5, 9, 336, 8, 9, 10, 9, 12, 9, 339, 9,
        9, 3, 9, 341, 8, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 5, 9, 353, 8, 9, 10, 9,
        12, 9, 356, 9, 9, 3, 9, 358, 8, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 5, 9, 365, 8, 9, 10, 9, 12, 9, 368,
        9, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 3, 9, 376, 8, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 5, 9,
        385, 8, 9, 10, 9, 12, 9, 388, 9, 9, 3, 9, 390, 8, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 5, 9, 398, 8,
        9, 10, 9, 12, 9, 401, 9, 9, 3, 9, 403, 8, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9,
        1, 9, 1, 9, 5, 9, 417, 8, 9, 10, 9, 12, 9, 420, 9, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 5, 9, 429,
        8, 9, 10, 9, 12, 9, 432, 9, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 5, 9, 442, 8, 9, 10, 9,
        12, 9, 445, 9, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 3, 9, 453, 8, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1,
        9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1,
        9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1,
        9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 5, 9, 508, 8, 9, 10, 9, 12, 9, 511,
        9, 9, 3, 9, 513, 8, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 5, 9, 521, 8, 9, 10, 9, 12, 9, 524, 9, 9, 1,
        9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 5, 9, 537, 8, 9, 10, 9, 12, 9, 540, 9, 9,
        1, 10, 1, 10, 1, 10, 1, 10, 1, 11, 1, 11, 1, 11, 1, 11, 1, 12, 1, 12, 1, 12, 1, 12, 1, 13, 1, 13, 1,
        13, 1, 13, 1, 13, 3, 13, 559, 8, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13,
        1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 5, 13, 576, 8, 13, 10, 13, 12, 13, 579, 9, 13, 3, 13, 581,
        8, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 5, 13, 588, 8, 13, 10, 13, 12, 13, 591, 9, 13, 3, 13, 593,
        8, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 5, 13, 600, 8, 13, 10, 13, 12, 13, 603, 9, 13, 3, 13, 605,
        8, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1,
        13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 1, 13, 3, 13, 629, 8, 13, 1, 13, 1, 13, 1, 13,
        1, 13, 1, 13, 1, 13, 1, 13, 5, 13, 638, 8, 13, 10, 13, 12, 13, 641, 9, 13, 1, 14, 1, 14, 1, 14, 1,
        14, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 5, 15, 657, 8, 15, 10, 15,
        12, 15, 660, 9, 15, 3, 15, 662, 8, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 5, 15, 669, 8, 15, 10,
        15, 12, 15, 672, 9, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 5, 15,
        684, 8, 15, 10, 15, 12, 15, 687, 9, 15, 3, 15, 689, 8, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 5,
        15, 696, 8, 15, 10, 15, 12, 15, 699, 9, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 5, 15, 707,
        8, 15, 10, 15, 12, 15, 710, 9, 15, 3, 15, 712, 8, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1,
        15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 1, 15, 3, 15, 728, 8, 15, 1, 15, 1, 15, 1, 15, 5, 15,
        733, 8, 15, 10, 15, 12, 15, 736, 9, 15, 1, 16, 1, 16, 1, 16, 1, 16, 1, 17, 1, 17, 1, 17, 3, 17, 745,
        8, 17, 1, 17, 0, 3, 18, 26, 30, 18, 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32,
        34, 0, 0, 871, 0, 36, 1, 0, 0, 0, 2, 39, 1, 0, 0, 0, 4, 42, 1, 0, 0, 0, 6, 45, 1, 0, 0, 0, 8, 58, 1, 0,
        0, 0, 10, 62, 1, 0, 0, 0, 12, 190, 1, 0, 0, 0, 14, 192, 1, 0, 0, 0, 16, 194, 1, 0, 0, 0, 18, 452, 1,
        0, 0, 0, 20, 541, 1, 0, 0, 0, 22, 545, 1, 0, 0, 0, 24, 549, 1, 0, 0, 0, 26, 628, 1, 0, 0, 0, 28, 642,
        1, 0, 0, 0, 30, 727, 1, 0, 0, 0, 32, 737, 1, 0, 0, 0, 34, 741, 1, 0, 0, 0, 36, 37, 3, 6, 3, 0, 37, 38,
        5, 0, 0, 1, 38, 1, 1, 0, 0, 0, 39, 40, 3, 18, 9, 0, 40, 41, 5, 0, 0, 1, 41, 3, 1, 0, 0, 0, 42, 43, 3,
        30, 15, 0, 43, 44, 5, 0, 0, 1, 44, 5, 1, 0, 0, 0, 45, 49, 3, 8, 4, 0, 46, 48, 3, 10, 5, 0, 47, 46, 1,
        0, 0, 0, 48, 51, 1, 0, 0, 0, 49, 47, 1, 0, 0, 0, 49, 50, 1, 0, 0, 0, 50, 55, 1, 0, 0, 0, 51, 49, 1, 0,
        0, 0, 52, 54, 3, 12, 6, 0, 53, 52, 1, 0, 0, 0, 54, 57, 1, 0, 0, 0, 55, 53, 1, 0, 0, 0, 55, 56, 1, 0,
        0, 0, 56, 7, 1, 0, 0, 0, 57, 55, 1, 0, 0, 0, 58, 59, 5, 51, 0, 0, 59, 60, 5, 39, 0, 0, 60, 61, 5, 2,
        0, 0, 61, 9, 1, 0, 0, 0, 62, 63, 5, 41, 0, 0, 63, 64, 5, 65, 0, 0, 64, 69, 5, 85, 0, 0, 65, 66, 5, 1,
        0, 0, 66, 68, 5, 85, 0, 0, 67, 65, 1, 0, 0, 0, 68, 71, 1, 0, 0, 0, 69, 67, 1, 0, 0, 0, 69, 70, 1, 0,
        0, 0, 70, 72, 1, 0, 0, 0, 71, 69, 1, 0, 0, 0, 72, 73, 5, 2, 0, 0, 73, 11, 1, 0, 0, 0, 74, 76, 3, 14,
        7, 0, 75, 74, 1, 0, 0, 0, 76, 79, 1, 0, 0, 0, 77, 75, 1, 0, 0, 0, 77, 78, 1, 0, 0, 0, 78, 80, 1, 0, 0,
        0, 79, 77, 1, 0, 0, 0, 80, 81, 5, 44, 0, 0, 81, 82, 5, 84, 0, 0, 82, 91, 5, 3, 0, 0, 83, 88, 3, 16,
        8, 0, 84, 85, 5, 1, 0, 0, 85, 87, 3, 16, 8, 0, 86, 84, 1, 0, 0, 0, 87, 90, 1, 0, 0, 0, 88, 86, 1, 0,
        0, 0, 88, 89, 1, 0, 0, 0, 89, 92, 1, 0, 0, 0, 90, 88, 1, 0, 0, 0, 91, 83, 1, 0, 0, 0, 91, 92, 1, 0, 0,
        0, 92, 93, 1, 0, 0, 0, 93, 96, 5, 4, 0, 0, 94, 95, 5, 9, 0, 0, 95, 97, 3, 30, 15, 0, 96, 94, 1, 0, 0,
        0, 96, 97, 1, 0, 0, 0, 97, 107, 1, 0, 0, 0, 98, 99, 5, 60, 0, 0, 99, 104, 3, 30, 15, 0, 100, 101,
        5, 1, 0, 0, 101, 103, 3, 30, 15, 0, 102, 100, 1, 0, 0, 0, 103, 106, 1, 0, 0, 0, 104, 102, 1, 0, 0,
        0, 104, 105, 1, 0, 0, 0, 105, 108, 1, 0, 0, 0, 106, 104, 1, 0, 0, 0, 107, 98, 1, 0, 0, 0, 107, 108,
        1, 0, 0, 0, 108, 109, 1, 0, 0, 0, 109, 113, 5, 5, 0, 0, 110, 112, 3, 12, 6, 0, 111, 110, 1, 0, 0,
        0, 112, 115, 1, 0, 0, 0, 113, 111, 1, 0, 0, 0, 113, 114, 1, 0, 0, 0, 114, 116, 1, 0, 0, 0, 115, 113,
        1, 0, 0, 0, 116, 117, 5, 57, 0, 0, 117, 118, 3, 18, 9, 0, 118, 119, 5, 6, 0, 0, 119, 191, 1, 0, 0,
        0, 120, 122, 3, 14, 7, 0, 121, 120, 1, 0, 0, 0, 122, 125, 1, 0, 0, 0, 123, 121, 1, 0, 0, 0, 123,
        124, 1, 0, 0, 0, 124, 126, 1, 0, 0, 0, 125, 123, 1, 0, 0, 0, 126, 127, 5, 80, 0, 0, 127, 128, 5,
        44, 0, 0, 128, 129, 5, 84, 0, 0, 129, 130, 5, 14, 0, 0, 130, 135, 5, 84, 0, 0, 131, 132, 5, 1, 0,
        0, 132, 134, 5, 84, 0, 0, 133, 131, 1, 0, 0, 0, 134, 137, 1, 0, 0, 0, 135, 133, 1, 0, 0, 0, 135,
        136, 1, 0, 0, 0, 136, 138, 1, 0, 0, 0, 137, 135, 1, 0, 0, 0, 138, 139, 5, 15, 0, 0, 139, 148, 5,
        3, 0, 0, 140, 145, 3, 16, 8, 0, 141, 142, 5, 1, 0, 0, 142, 144, 3, 16, 8, 0, 143, 141, 1, 0, 0, 0,
        144, 147, 1, 0, 0, 0, 145, 143, 1, 0, 0, 0, 145, 146, 1, 0, 0, 0, 146, 149, 1, 0, 0, 0, 147, 145,
        1, 0, 0, 0, 148, 140, 1, 0, 0, 0, 148, 149, 1, 0, 0, 0, 149, 150, 1, 0, 0, 0, 150, 153, 5, 4, 0, 0,
        151, 152, 5, 9, 0, 0, 152, 154, 3, 30, 15, 0, 153, 151, 1, 0, 0, 0, 153, 154, 1, 0, 0, 0, 154, 164,
        1, 0, 0, 0, 155, 156, 5, 60, 0, 0, 156, 161, 3, 30, 15, 0, 157, 158, 5, 1, 0, 0, 158, 160, 3, 30,
        15, 0, 159, 157, 1, 0, 0, 0, 160, 163, 1, 0, 0, 0, 161, 159, 1, 0, 0, 0, 161, 162, 1, 0, 0, 0, 162,
        165, 1, 0, 0, 0, 163, 161, 1, 0, 0, 0, 164, 155, 1, 0, 0, 0, 164, 165, 1, 0, 0, 0, 165, 166, 1, 0,
        0, 0, 166, 170, 5, 5, 0, 0, 167, 169, 3, 12, 6, 0, 168, 167, 1, 0, 0, 0, 169, 172, 1, 0, 0, 0, 170,
        168, 1, 0, 0, 0, 170, 171, 1, 0, 0, 0, 171, 173, 1, 0, 0, 0, 172, 170, 1, 0, 0, 0, 173, 174, 5, 57,
        0, 0, 174, 175, 3, 18, 9, 0, 175, 176, 5, 6, 0, 0, 176, 191, 1, 0, 0, 0, 177, 178, 5, 62, 0, 0, 178,
        179, 5, 84, 0, 0, 179, 180, 5, 7, 0, 0, 180, 191, 3, 30, 15, 0, 181, 182, 5, 67, 0, 0, 182, 183,
        5, 62, 0, 0, 183, 184, 5, 7, 0, 0, 184, 191, 3, 30, 15, 0, 185, 186, 5, 67, 0, 0, 186, 187, 5, 68,
        0, 0, 187, 188, 5, 84, 0, 0, 188, 189, 5, 8, 0, 0, 189, 191, 3, 30, 15, 0, 190, 77, 1, 0, 0, 0, 190,
        123, 1, 0, 0, 0, 190, 177, 1, 0, 0, 0, 190, 181, 1, 0, 0, 0, 190, 185, 1, 0, 0, 0, 191, 13, 1, 0,
        0, 0, 192, 193, 5, 49, 0, 0, 193, 15, 1, 0, 0, 0, 194, 195, 5, 84, 0, 0, 195, 196, 5, 8, 0, 0, 196,
        197, 3, 30, 15, 0, 197, 17, 1, 0, 0, 0, 198, 199, 6, 9, -1, 0, 199, 453, 5, 61, 0, 0, 200, 453,
        5, 42, 0, 0, 201, 453, 5, 64, 0, 0, 202, 453, 5, 87, 0, 0, 203, 453, 5, 86, 0, 0, 204, 453, 5, 84,
        0, 0, 205, 453, 5, 73, 0, 0, 206, 207, 5, 74, 0, 0, 207, 208, 5, 3, 0, 0, 208, 209, 3, 18, 9, 0,
        209, 210, 5, 4, 0, 0, 210, 453, 1, 0, 0, 0, 211, 212, 5, 75, 0, 0, 212, 213, 5, 5, 0, 0, 213, 214,
        3, 18, 9, 0, 214, 215, 5, 6, 0, 0, 215, 216, 5, 76, 0, 0, 216, 217, 5, 5, 0, 0, 217, 218, 3, 26,
        13, 0, 218, 219, 5, 10, 0, 0, 219, 220, 3, 18, 9, 0, 220, 221, 5, 6, 0, 0, 221, 453, 1, 0, 0, 0,
        222, 223, 5, 75, 0, 0, 223, 224, 5, 5, 0, 0, 224, 225, 3, 18, 9, 0, 225, 226, 5, 6, 0, 0, 226, 227,
        5, 69, 0, 0, 227, 228, 5, 37, 0, 0, 228, 229, 3, 30, 15, 0, 229, 230, 5, 5, 0, 0, 230, 231, 3, 26,
        13, 0, 231, 232, 5, 10, 0, 0, 232, 233, 3, 18, 9, 0, 233, 234, 5, 6, 0, 0, 234, 235, 5, 65, 0, 0,
        235, 236, 5, 5, 0, 0, 236, 237, 3, 18, 9, 0, 237, 238, 5, 6, 0, 0, 238, 453, 1, 0, 0, 0, 239, 240,
        5, 75, 0, 0, 240, 241, 5, 5, 0, 0, 241, 242, 3, 18, 9, 0, 242, 243, 5, 6, 0, 0, 243, 244, 5, 65,
        0, 0, 244, 245, 5, 5, 0, 0, 245, 246, 3, 18, 9, 0, 246, 247, 5, 6, 0, 0, 247, 453, 1, 0, 0, 0, 248,
        249, 5, 48, 0, 0, 249, 250, 5, 3, 0, 0, 250, 251, 3, 18, 9, 0, 251, 252, 5, 4, 0, 0, 252, 453, 1,
        0, 0, 0, 253, 254, 5, 50, 0, 0, 254, 255, 5, 3, 0, 0, 255, 256, 3, 18, 9, 0, 256, 257, 5, 4, 0, 0,
        257, 453, 1, 0, 0, 0, 258, 259, 5, 38, 0, 0, 259, 260, 5, 3, 0, 0, 260, 261, 3, 18, 9, 0, 261, 262,
        5, 1, 0, 0, 262, 263, 3, 18, 9, 0, 263, 264, 5, 4, 0, 0, 264, 453, 1, 0, 0, 0, 265, 266, 5, 27, 0,
        0, 266, 267, 5, 3, 0, 0, 267, 268, 3, 18, 9, 0, 268, 269, 5, 4, 0, 0, 269, 453, 1, 0, 0, 0, 270,
        271, 5, 28, 0, 0, 271, 272, 5, 3, 0, 0, 272, 273, 3, 18, 9, 0, 273, 274, 5, 4, 0, 0, 274, 453, 1,
        0, 0, 0, 275, 276, 5, 29, 0, 0, 276, 277, 5, 3, 0, 0, 277, 278, 3, 18, 9, 0, 278, 279, 5, 4, 0, 0,
        279, 453, 1, 0, 0, 0, 280, 281, 5, 58, 0, 0, 281, 282, 5, 3, 0, 0, 282, 283, 3, 18, 9, 0, 283, 284,
        5, 4, 0, 0, 284, 453, 1, 0, 0, 0, 285, 286, 5, 55, 0, 0, 286, 287, 5, 3, 0, 0, 287, 288, 3, 18, 9,
        0, 288, 289, 5, 4, 0, 0, 289, 453, 1, 0, 0, 0, 290, 291, 5, 30, 0, 0, 291, 292, 5, 3, 0, 0, 292,
        293, 3, 18, 9, 0, 293, 294, 5, 4, 0, 0, 294, 453, 1, 0, 0, 0, 295, 296, 5, 31, 0, 0, 296, 297, 5,
        3, 0, 0, 297, 298, 3, 18, 9, 0, 298, 299, 5, 4, 0, 0, 299, 453, 1, 0, 0, 0, 300, 301, 5, 43, 0, 0,
        301, 302, 5, 3, 0, 0, 302, 303, 3, 18, 9, 0, 303, 304, 5, 4, 0, 0, 304, 453, 1, 0, 0, 0, 305, 306,
        5, 32, 0, 0, 306, 307, 5, 3, 0, 0, 307, 308, 3, 18, 9, 0, 308, 309, 5, 1, 0, 0, 309, 310, 3, 18,
        9, 0, 310, 311, 5, 1, 0, 0, 311, 312, 3, 18, 9, 0, 312, 313, 5, 4, 0, 0, 313, 453, 1, 0, 0, 0, 314,
        315, 5, 45, 0, 0, 315, 316, 5, 14, 0, 0, 316, 317, 3, 30, 15, 0, 317, 318, 5, 15, 0, 0, 318, 319,
        3, 18, 9, 34, 319, 453, 1, 0, 0, 0, 320, 321, 5, 63, 0, 0, 321, 322, 5, 14, 0, 0, 322, 323, 3, 30,
        15, 0, 323, 324, 5, 15, 0, 0, 324, 325, 3, 18, 9, 33, 325, 453, 1, 0, 0, 0, 326, 327, 5, 72, 0,
        0, 327, 453, 3, 18, 9, 27, 328, 329, 5, 24, 0, 0, 329, 453, 3, 18, 9, 26, 330, 331, 5, 44, 0, 0,
        331, 340, 5, 3, 0, 0, 332, 337, 3, 16, 8, 0, 333, 334, 5, 1, 0, 0, 334, 336, 3, 16, 8, 0, 335, 333,
        1, 0, 0, 0, 336, 339, 1, 0, 0, 0, 337, 335, 1, 0, 0, 0, 337, 338, 1, 0, 0, 0, 338, 341, 1, 0, 0, 0,
        339, 337, 1, 0, 0, 0, 340, 332, 1, 0, 0, 0, 340, 341, 1, 0, 0, 0, 341, 342, 1, 0, 0, 0, 342, 343,
        5, 4, 0, 0, 343, 344, 5, 5, 0, 0, 344, 345, 5, 57, 0, 0, 345, 346, 3, 18, 9, 0, 346, 347, 5, 6, 0,
        0, 347, 453, 1, 0, 0, 0, 348, 357, 5, 5, 0, 0, 349, 354, 3, 18, 9, 0, 350, 351, 5, 1, 0, 0, 351,
        353, 3, 18, 9, 0, 352, 350, 1, 0, 0, 0, 353, 356, 1, 0, 0, 0, 354, 352, 1, 0, 0, 0, 354, 355, 1,
        0, 0, 0, 355, 358, 1, 0, 0, 0, 356, 354, 1, 0, 0, 0, 357, 349, 1, 0, 0, 0, 357, 358, 1, 0, 0, 0, 358,
        359, 1, 0, 0, 0, 359, 453, 5, 6, 0, 0, 360, 361, 5, 5, 0, 0, 361, 366, 3, 22, 11, 0, 362, 363, 5,
        1, 0, 0, 363, 365, 3, 22, 11, 0, 364, 362, 1, 0, 0, 0, 365, 368, 1, 0, 0, 0, 366, 364, 1, 0, 0, 0,
        366, 367, 1, 0, 0, 0, 367, 369, 1, 0, 0, 0, 368, 366, 1, 0, 0, 0, 369, 370, 5, 6, 0, 0, 370, 453,
        1, 0, 0, 0, 371, 372, 5, 12, 0, 0, 372, 375, 5, 84, 0, 0, 373, 374, 5, 7, 0, 0, 374, 376, 3, 18,
        9, 0, 375, 373, 1, 0, 0, 0, 375, 376, 1, 0, 0, 0, 376, 377, 1, 0, 0, 0, 377, 453, 5, 13, 0, 0, 378,
        379, 5, 54, 0, 0, 379, 380, 3, 18, 9, 0, 380, 389, 5, 5, 0, 0, 381, 386, 3, 24, 12, 0, 382, 383,
        5, 11, 0, 0, 383, 385, 3, 24, 12, 0, 384, 382, 1, 0, 0, 0, 385, 388, 1, 0, 0, 0, 386, 384, 1, 0,
        0, 0, 386, 387, 1, 0, 0, 0, 387, 390, 1, 0, 0, 0, 388, 386, 1, 0, 0, 0, 389, 381, 1, 0, 0, 0, 389,
        390, 1, 0, 0, 0, 390, 391, 1, 0, 0, 0, 391, 392, 5, 6, 0, 0, 392, 453, 1, 0, 0, 0, 393, 402, 5, 14,
        0, 0, 394, 399, 3, 18, 9, 0, 395, 396, 5, 1, 0, 0, 396, 398, 3, 18, 9, 0, 397, 395, 1, 0, 0, 0, 398,
        401, 1, 0, 0, 0, 399, 397, 1, 0, 0, 0, 399, 400, 1, 0, 0, 0, 400, 403, 1, 0, 0, 0, 401, 399, 1, 0,
        0, 0, 402, 394, 1, 0, 0, 0, 402, 403, 1, 0, 0, 0, 403, 404, 1, 0, 0, 0, 404, 453, 5, 15, 0, 0, 405,
        406, 5, 46, 0, 0, 406, 407, 3, 18, 9, 0, 407, 408, 5, 59, 0, 0, 408, 409, 3, 18, 9, 0, 409, 410,
        5, 40, 0, 0, 410, 411, 3, 18, 9, 7, 411, 453, 1, 0, 0, 0, 412, 413, 5, 52, 0, 0, 413, 418, 3, 20,
        10, 0, 414, 415, 5, 1, 0, 0, 415, 417, 3, 20, 10, 0, 416, 414, 1, 0, 0, 0, 417, 420, 1, 0, 0, 0,
        418, 416, 1, 0, 0, 0, 418, 419, 1, 0, 0, 0, 419, 421, 1, 0, 0, 0, 420, 418, 1, 0, 0, 0, 421, 422,
        5, 47, 0, 0, 422, 423, 3, 18, 9, 5, 423, 453, 1, 0, 0, 0, 424, 425, 5, 53, 0, 0, 425, 430, 3, 20,
        10, 0, 426, 427, 5, 1, 0, 0, 427, 429, 3, 20, 10, 0, 428, 426, 1, 0, 0, 0, 429, 432, 1, 0, 0, 0,
        430, 428, 1, 0, 0, 0, 430, 431, 1, 0, 0, 0, 431, 433, 1, 0, 0, 0, 432, 430, 1, 0, 0, 0, 433, 434,
        5, 47, 0, 0, 434, 435, 3, 18, 9, 4, 435, 453, 1, 0, 0, 0, 436, 437, 5, 80, 0, 0, 437, 438, 5, 14,
        0, 0, 438, 443, 5, 84, 0, 0, 439, 440, 5, 1, 0, 0, 440, 442, 5, 84, 0, 0, 441, 439, 1, 0, 0, 0, 442,
        445, 1, 0, 0, 0, 443, 441, 1, 0, 0, 0, 443, 444, 1, 0, 0, 0, 444, 446, 1, 0, 0, 0, 445, 443, 1, 0,
        0, 0, 446, 447, 5, 15, 0, 0, 447, 453, 3, 18, 9, 3, 448, 449, 5, 3, 0, 0, 449, 450, 3, 18, 9, 0,
        450, 451, 5, 4, 0, 0, 451, 453, 1, 0, 0, 0, 452, 198, 1, 0, 0, 0, 452, 200, 1, 0, 0, 0, 452, 201,
        1, 0, 0, 0, 452, 202, 1, 0, 0, 0, 452, 203, 1, 0, 0, 0, 452, 204, 1, 0, 0, 0, 452, 205, 1, 0, 0, 0,
        452, 206, 1, 0, 0, 0, 452, 211, 1, 0, 0, 0, 452, 222, 1, 0, 0, 0, 452, 239, 1, 0, 0, 0, 452, 248,
        1, 0, 0, 0, 452, 253, 1, 0, 0, 0, 452, 258, 1, 0, 0, 0, 452, 265, 1, 0, 0, 0, 452, 270, 1, 0, 0, 0,
        452, 275, 1, 0, 0, 0, 452, 280, 1, 0, 0, 0, 452, 285, 1, 0, 0, 0, 452, 290, 1, 0, 0, 0, 452, 295,
        1, 0, 0, 0, 452, 300, 1, 0, 0, 0, 452, 305, 1, 0, 0, 0, 452, 314, 1, 0, 0, 0, 452, 320, 1, 0, 0, 0,
        452, 326, 1, 0, 0, 0, 452, 328, 1, 0, 0, 0, 452, 330, 1, 0, 0, 0, 452, 348, 1, 0, 0, 0, 452, 360,
        1, 0, 0, 0, 452, 371, 1, 0, 0, 0, 452, 378, 1, 0, 0, 0, 452, 393, 1, 0, 0, 0, 452, 405, 1, 0, 0, 0,
        452, 412, 1, 0, 0, 0, 452, 424, 1, 0, 0, 0, 452, 436, 1, 0, 0, 0, 452, 448, 1, 0, 0, 0, 453, 538,
        1, 0, 0, 0, 454, 455, 10, 30, 0, 0, 455, 456, 5, 24, 0, 0, 456, 537, 3, 18, 9, 31, 457, 458, 10,
        29, 0, 0, 458, 459, 5, 25, 0, 0, 459, 537, 3, 18, 9, 30, 460, 461, 10, 28, 0, 0, 461, 462, 5, 36,
        0, 0, 462, 537, 3, 18, 9, 29, 463, 464, 10, 25, 0, 0, 464, 465, 5, 22, 0, 0, 465, 537, 3, 18, 9,
        26, 466, 467, 10, 24, 0, 0, 467, 468, 5, 23, 0, 0, 468, 537, 3, 18, 9, 25, 469, 470, 10, 23, 0,
        0, 470, 471, 5, 56, 0, 0, 471, 537, 3, 18, 9, 24, 472, 473, 10, 14, 0, 0, 473, 474, 5, 16, 0, 0,
        474, 537, 3, 18, 9, 15, 475, 476, 10, 13, 0, 0, 476, 477, 5, 17, 0, 0, 477, 537, 3, 18, 9, 14,
        478, 479, 10, 12, 0, 0, 479, 480, 5, 18, 0, 0, 480, 537, 3, 18, 9, 13, 481, 482, 10, 11, 0, 0,
        482, 483, 5, 19, 0, 0, 483, 537, 3, 18, 9, 12, 484, 485, 10, 10, 0, 0, 485, 486, 5, 20, 0, 0, 486,
        537, 3, 18, 9, 11, 487, 488, 10, 9, 0, 0, 488, 489, 5, 21, 0, 0, 489, 537, 3, 18, 9, 10, 490, 491,
        10, 8, 0, 0, 491, 492, 5, 70, 0, 0, 492, 537, 3, 18, 9, 9, 493, 494, 10, 6, 0, 0, 494, 495, 5, 2,
        0, 0, 495, 537, 3, 18, 9, 7, 496, 497, 10, 59, 0, 0, 497, 498, 5, 26, 0, 0, 498, 537, 5, 84, 0,
        0, 499, 500, 10, 58, 0, 0, 500, 501, 5, 26, 0, 0, 501, 537, 5, 87, 0, 0, 502, 503, 10, 32, 0, 0,
        503, 512, 5, 3, 0, 0, 504, 509, 3, 18, 9, 0, 505, 506, 5, 1, 0, 0, 506, 508, 3, 18, 9, 0, 507, 505,
        1, 0, 0, 0, 508, 511, 1, 0, 0, 0, 509, 507, 1, 0, 0, 0, 509, 510, 1, 0, 0, 0, 510, 513, 1, 0, 0, 0,
        511, 509, 1, 0, 0, 0, 512, 504, 1, 0, 0, 0, 512, 513, 1, 0, 0, 0, 513, 514, 1, 0, 0, 0, 514, 537,
        5, 4, 0, 0, 515, 516, 10, 31, 0, 0, 516, 517, 5, 14, 0, 0, 517, 522, 3, 30, 15, 0, 518, 519, 5,
        1, 0, 0, 519, 521, 3, 30, 15, 0, 520, 518, 1, 0, 0, 0, 521, 524, 1, 0, 0, 0, 522, 520, 1, 0, 0, 0,
        522, 523, 1, 0, 0, 0, 523, 525, 1, 0, 0, 0, 524, 522, 1, 0, 0, 0, 525, 526, 5, 15, 0, 0, 526, 537,
        1, 0, 0, 0, 527, 528, 10, 22, 0, 0, 528, 529, 5, 37, 0, 0, 529, 537, 3, 30, 15, 0, 530, 531, 10,
        21, 0, 0, 531, 532, 5, 69, 0, 0, 532, 533, 5, 37, 0, 0, 533, 537, 3, 30, 15, 0, 534, 535, 10, 1,
        0, 0, 535, 537, 5, 2, 0, 0, 536, 454, 1, 0, 0, 0, 536, 457, 1, 0, 0, 0, 536, 460, 1, 0, 0, 0, 536,
        463, 1, 0, 0, 0, 536, 466, 1, 0, 0, 0, 536, 469, 1, 0, 0, 0, 536, 472, 1, 0, 0, 0, 536, 475, 1, 0,
        0, 0, 536, 478, 1, 0, 0, 0, 536, 481, 1, 0, 0, 0, 536, 484, 1, 0, 0, 0, 536, 487, 1, 0, 0, 0, 536,
        490, 1, 0, 0, 0, 536, 493, 1, 0, 0, 0, 536, 496, 1, 0, 0, 0, 536, 499, 1, 0, 0, 0, 536, 502, 1, 0,
        0, 0, 536, 515, 1, 0, 0, 0, 536, 527, 1, 0, 0, 0, 536, 530, 1, 0, 0, 0, 536, 534, 1, 0, 0, 0, 537,
        540, 1, 0, 0, 0, 538, 536, 1, 0, 0, 0, 538, 539, 1, 0, 0, 0, 539, 19, 1, 0, 0, 0, 540, 538, 1, 0,
        0, 0, 541, 542, 3, 26, 13, 0, 542, 543, 5, 7, 0, 0, 543, 544, 3, 18, 9, 0, 544, 21, 1, 0, 0, 0, 545,
        546, 5, 84, 0, 0, 546, 547, 5, 7, 0, 0, 547, 548, 3, 18, 9, 0, 548, 23, 1, 0, 0, 0, 549, 550, 3,
        26, 13, 0, 550, 551, 5, 10, 0, 0, 551, 552, 3, 18, 9, 0, 552, 25, 1, 0, 0, 0, 553, 554, 6, 13, -1,
        0, 554, 555, 5, 12, 0, 0, 555, 558, 5, 84, 0, 0, 556, 557, 5, 7, 0, 0, 557, 559, 3, 26, 13, 0, 558,
        556, 1, 0, 0, 0, 558, 559, 1, 0, 0, 0, 559, 560, 1, 0, 0, 0, 560, 629, 5, 13, 0, 0, 561, 562, 5,
        48, 0, 0, 562, 563, 5, 3, 0, 0, 563, 564, 3, 26, 13, 0, 564, 565, 5, 4, 0, 0, 565, 629, 1, 0, 0,
        0, 566, 567, 5, 50, 0, 0, 567, 568, 5, 3, 0, 0, 568, 569, 3, 26, 13, 0, 569, 570, 5, 4, 0, 0, 570,
        629, 1, 0, 0, 0, 571, 580, 5, 5, 0, 0, 572, 577, 3, 26, 13, 0, 573, 574, 5, 1, 0, 0, 574, 576, 3,
        26, 13, 0, 575, 573, 1, 0, 0, 0, 576, 579, 1, 0, 0, 0, 577, 575, 1, 0, 0, 0, 577, 578, 1, 0, 0, 0,
        578, 581, 1, 0, 0, 0, 579, 577, 1, 0, 0, 0, 580, 572, 1, 0, 0, 0, 580, 581, 1, 0, 0, 0, 581, 582,
        1, 0, 0, 0, 582, 629, 5, 6, 0, 0, 583, 592, 5, 5, 0, 0, 584, 589, 3, 28, 14, 0, 585, 586, 5, 1, 0,
        0, 586, 588, 3, 28, 14, 0, 587, 585, 1, 0, 0, 0, 588, 591, 1, 0, 0, 0, 589, 587, 1, 0, 0, 0, 589,
        590, 1, 0, 0, 0, 590, 593, 1, 0, 0, 0, 591, 589, 1, 0, 0, 0, 592, 584, 1, 0, 0, 0, 592, 593, 1, 0,
        0, 0, 593, 594, 1, 0, 0, 0, 594, 629, 5, 6, 0, 0, 595, 604, 5, 14, 0, 0, 596, 601, 3, 26, 13, 0,
        597, 598, 5, 1, 0, 0, 598, 600, 3, 26, 13, 0, 599, 597, 1, 0, 0, 0, 600, 603, 1, 0, 0, 0, 601, 599,
        1, 0, 0, 0, 601, 602, 1, 0, 0, 0, 602, 605, 1, 0, 0, 0, 603, 601, 1, 0, 0, 0, 604, 596, 1, 0, 0, 0,
        604, 605, 1, 0, 0, 0, 605, 606, 1, 0, 0, 0, 606, 629, 5, 15, 0, 0, 607, 608, 5, 38, 0, 0, 608, 609,
        5, 3, 0, 0, 609, 610, 3, 26, 13, 0, 610, 611, 5, 1, 0, 0, 611, 612, 3, 26, 13, 0, 612, 613, 5, 4,
        0, 0, 613, 629, 1, 0, 0, 0, 614, 629, 5, 42, 0, 0, 615, 629, 5, 61, 0, 0, 616, 629, 5, 64, 0, 0,
        617, 629, 5, 87, 0, 0, 618, 619, 5, 58, 0, 0, 619, 620, 5, 3, 0, 0, 620, 621, 3, 26, 13, 0, 621,
        622, 5, 4, 0, 0, 622, 629, 1, 0, 0, 0, 623, 629, 5, 84, 0, 0, 624, 625, 5, 3, 0, 0, 625, 626, 3,
        26, 13, 0, 626, 627, 5, 4, 0, 0, 627, 629, 1, 0, 0, 0, 628, 553, 1, 0, 0, 0, 628, 561, 1, 0, 0, 0,
        628, 566, 1, 0, 0, 0, 628, 571, 1, 0, 0, 0, 628, 583, 1, 0, 0, 0, 628, 595, 1, 0, 0, 0, 628, 607,
        1, 0, 0, 0, 628, 614, 1, 0, 0, 0, 628, 615, 1, 0, 0, 0, 628, 616, 1, 0, 0, 0, 628, 617, 1, 0, 0, 0,
        628, 618, 1, 0, 0, 0, 628, 623, 1, 0, 0, 0, 628, 624, 1, 0, 0, 0, 629, 639, 1, 0, 0, 0, 630, 631,
        10, 3, 0, 0, 631, 632, 5, 37, 0, 0, 632, 638, 3, 30, 15, 0, 633, 634, 10, 2, 0, 0, 634, 635, 5,
        69, 0, 0, 635, 636, 5, 37, 0, 0, 636, 638, 3, 30, 15, 0, 637, 630, 1, 0, 0, 0, 637, 633, 1, 0, 0,
        0, 638, 641, 1, 0, 0, 0, 639, 637, 1, 0, 0, 0, 639, 640, 1, 0, 0, 0, 640, 27, 1, 0, 0, 0, 641, 639,
        1, 0, 0, 0, 642, 643, 5, 84, 0, 0, 643, 644, 5, 7, 0, 0, 644, 645, 3, 26, 13, 0, 645, 29, 1, 0, 0,
        0, 646, 647, 6, 15, -1, 0, 647, 728, 5, 33, 0, 0, 648, 728, 5, 34, 0, 0, 649, 650, 5, 71, 0, 0,
        650, 728, 3, 30, 15, 15, 651, 652, 5, 44, 0, 0, 652, 661, 5, 3, 0, 0, 653, 658, 3, 30, 15, 0, 654,
        655, 5, 1, 0, 0, 655, 657, 3, 30, 15, 0, 656, 654, 1, 0, 0, 0, 657, 660, 1, 0, 0, 0, 658, 656, 1,
        0, 0, 0, 658, 659, 1, 0, 0, 0, 659, 662, 1, 0, 0, 0, 660, 658, 1, 0, 0, 0, 661, 653, 1, 0, 0, 0, 661,
        662, 1, 0, 0, 0, 662, 663, 1, 0, 0, 0, 663, 664, 5, 4, 0, 0, 664, 665, 5, 9, 0, 0, 665, 728, 3, 30,
        15, 13, 666, 670, 5, 81, 0, 0, 667, 669, 5, 84, 0, 0, 668, 667, 1, 0, 0, 0, 669, 672, 1, 0, 0, 0,
        670, 668, 1, 0, 0, 0, 670, 671, 1, 0, 0, 0, 671, 673, 1, 0, 0, 0, 672, 670, 1, 0, 0, 0, 673, 674,
        5, 26, 0, 0, 674, 728, 3, 30, 15, 12, 675, 676, 5, 66, 0, 0, 676, 677, 5, 84, 0, 0, 677, 678, 5,
        26, 0, 0, 678, 728, 3, 30, 15, 11, 679, 688, 5, 5, 0, 0, 680, 685, 3, 30, 15, 0, 681, 682, 5, 1,
        0, 0, 682, 684, 3, 30, 15, 0, 683, 681, 1, 0, 0, 0, 684, 687, 1, 0, 0, 0, 685, 683, 1, 0, 0, 0, 685,
        686, 1, 0, 0, 0, 686, 689, 1, 0, 0, 0, 687, 685, 1, 0, 0, 0, 688, 680, 1, 0, 0, 0, 688, 689, 1, 0,
        0, 0, 689, 690, 1, 0, 0, 0, 690, 728, 5, 6, 0, 0, 691, 692, 5, 5, 0, 0, 692, 697, 3, 32, 16, 0, 693,
        694, 5, 1, 0, 0, 694, 696, 3, 32, 16, 0, 695, 693, 1, 0, 0, 0, 696, 699, 1, 0, 0, 0, 697, 695, 1,
        0, 0, 0, 697, 698, 1, 0, 0, 0, 698, 700, 1, 0, 0, 0, 699, 697, 1, 0, 0, 0, 700, 701, 5, 6, 0, 0, 701,
        728, 1, 0, 0, 0, 702, 711, 5, 12, 0, 0, 703, 708, 3, 34, 17, 0, 704, 705, 5, 1, 0, 0, 705, 707,
        3, 34, 17, 0, 706, 704, 1, 0, 0, 0, 707, 710, 1, 0, 0, 0, 708, 706, 1, 0, 0, 0, 708, 709, 1, 0, 0,
        0, 709, 712, 1, 0, 0, 0, 710, 708, 1, 0, 0, 0, 711, 703, 1, 0, 0, 0, 711, 712, 1, 0, 0, 0, 712, 713,
        1, 0, 0, 0, 713, 728, 5, 13, 0, 0, 714, 715, 5, 14, 0, 0, 715, 716, 3, 30, 15, 0, 716, 717, 5, 15,
        0, 0, 717, 728, 1, 0, 0, 0, 718, 728, 5, 35, 0, 0, 719, 728, 5, 77, 0, 0, 720, 728, 5, 78, 0, 0,
        721, 728, 5, 79, 0, 0, 722, 728, 5, 84, 0, 0, 723, 724, 5, 3, 0, 0, 724, 725, 3, 30, 15, 0, 725,
        726, 5, 4, 0, 0, 726, 728, 1, 0, 0, 0, 727, 646, 1, 0, 0, 0, 727, 648, 1, 0, 0, 0, 727, 649, 1, 0,
        0, 0, 727, 651, 1, 0, 0, 0, 727, 666, 1, 0, 0, 0, 727, 675, 1, 0, 0, 0, 727, 679, 1, 0, 0, 0, 727,
        691, 1, 0, 0, 0, 727, 702, 1, 0, 0, 0, 727, 714, 1, 0, 0, 0, 727, 718, 1, 0, 0, 0, 727, 719, 1, 0,
        0, 0, 727, 720, 1, 0, 0, 0, 727, 721, 1, 0, 0, 0, 727, 722, 1, 0, 0, 0, 727, 723, 1, 0, 0, 0, 728,
        734, 1, 0, 0, 0, 729, 730, 10, 14, 0, 0, 730, 731, 5, 22, 0, 0, 731, 733, 3, 30, 15, 15, 732, 729,
        1, 0, 0, 0, 733, 736, 1, 0, 0, 0, 734, 732, 1, 0, 0, 0, 734, 735, 1, 0, 0, 0, 735, 31, 1, 0, 0, 0,
        736, 734, 1, 0, 0, 0, 737, 738, 5, 84, 0, 0, 738, 739, 5, 8, 0, 0, 739, 740, 3, 30, 15, 0, 740,
        33, 1, 0, 0, 0, 741, 744, 5, 84, 0, 0, 742, 743, 5, 8, 0, 0, 743, 745, 3, 30, 15, 0, 744, 742, 1,
        0, 0, 0, 744, 745, 1, 0, 0, 0, 745, 35, 1, 0, 0, 0, 59, 49, 55, 69, 77, 88, 91, 96, 104, 107, 113,
        123, 135, 145, 148, 153, 161, 164, 170, 190, 337, 340, 354, 357, 366, 375, 386, 389, 399,
        402, 418, 430, 443, 452, 509, 512, 522, 536, 538, 558, 577, 580, 589, 592, 601, 604, 628,
        637, 639, 658, 661, 670, 685, 688, 697, 708, 711, 727, 734, 744];
    stellaParser.DecisionsToDFA = stellaParser._ATN.decisionToState.map(function (ds, index) { return new antlr4_1.DFA(ds, index); });
    return stellaParser;
}(antlr4_1.Parser));
exports.default = stellaParser;
var Start_ProgramContext = /** @class */ (function (_super) {
    __extends(Start_ProgramContext, _super);
    function Start_ProgramContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    Start_ProgramContext.prototype.EOF = function () {
        return this.getToken(stellaParser.EOF, 0);
    };
    Start_ProgramContext.prototype.program = function () {
        return this.getTypedRuleContext(ProgramContext, 0);
    };
    Object.defineProperty(Start_ProgramContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_start_Program;
        },
        enumerable: false,
        configurable: true
    });
    Start_ProgramContext.prototype.enterRule = function (listener) {
        if (listener.enterStart_Program) {
            listener.enterStart_Program(this);
        }
    };
    Start_ProgramContext.prototype.exitRule = function (listener) {
        if (listener.exitStart_Program) {
            listener.exitStart_Program(this);
        }
    };
    // @Override
    Start_ProgramContext.prototype.accept = function (visitor) {
        if (visitor.visitStart_Program) {
            return visitor.visitStart_Program(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return Start_ProgramContext;
}(antlr4_1.ParserRuleContext));
exports.Start_ProgramContext = Start_ProgramContext;
var Start_ExprContext = /** @class */ (function (_super) {
    __extends(Start_ExprContext, _super);
    function Start_ExprContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    Start_ExprContext.prototype.EOF = function () {
        return this.getToken(stellaParser.EOF, 0);
    };
    Start_ExprContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    Object.defineProperty(Start_ExprContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_start_Expr;
        },
        enumerable: false,
        configurable: true
    });
    Start_ExprContext.prototype.enterRule = function (listener) {
        if (listener.enterStart_Expr) {
            listener.enterStart_Expr(this);
        }
    };
    Start_ExprContext.prototype.exitRule = function (listener) {
        if (listener.exitStart_Expr) {
            listener.exitStart_Expr(this);
        }
    };
    // @Override
    Start_ExprContext.prototype.accept = function (visitor) {
        if (visitor.visitStart_Expr) {
            return visitor.visitStart_Expr(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return Start_ExprContext;
}(antlr4_1.ParserRuleContext));
exports.Start_ExprContext = Start_ExprContext;
var Start_TypeContext = /** @class */ (function (_super) {
    __extends(Start_TypeContext, _super);
    function Start_TypeContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    Start_TypeContext.prototype.EOF = function () {
        return this.getToken(stellaParser.EOF, 0);
    };
    Start_TypeContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    Object.defineProperty(Start_TypeContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_start_Type;
        },
        enumerable: false,
        configurable: true
    });
    Start_TypeContext.prototype.enterRule = function (listener) {
        if (listener.enterStart_Type) {
            listener.enterStart_Type(this);
        }
    };
    Start_TypeContext.prototype.exitRule = function (listener) {
        if (listener.exitStart_Type) {
            listener.exitStart_Type(this);
        }
    };
    // @Override
    Start_TypeContext.prototype.accept = function (visitor) {
        if (visitor.visitStart_Type) {
            return visitor.visitStart_Type(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return Start_TypeContext;
}(antlr4_1.ParserRuleContext));
exports.Start_TypeContext = Start_TypeContext;
var ProgramContext = /** @class */ (function (_super) {
    __extends(ProgramContext, _super);
    function ProgramContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this._extensions = [];
        _this._decls = [];
        _this.parser = parser;
        return _this;
    }
    ProgramContext.prototype.languageDecl = function () {
        return this.getTypedRuleContext(LanguageDeclContext, 0);
    };
    ProgramContext.prototype.extension_list = function () {
        return this.getTypedRuleContexts(ExtensionContext);
    };
    ProgramContext.prototype.extension = function (i) {
        return this.getTypedRuleContext(ExtensionContext, i);
    };
    ProgramContext.prototype.decl_list = function () {
        return this.getTypedRuleContexts(DeclContext);
    };
    ProgramContext.prototype.decl = function (i) {
        return this.getTypedRuleContext(DeclContext, i);
    };
    Object.defineProperty(ProgramContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_program;
        },
        enumerable: false,
        configurable: true
    });
    ProgramContext.prototype.enterRule = function (listener) {
        if (listener.enterProgram) {
            listener.enterProgram(this);
        }
    };
    ProgramContext.prototype.exitRule = function (listener) {
        if (listener.exitProgram) {
            listener.exitProgram(this);
        }
    };
    // @Override
    ProgramContext.prototype.accept = function (visitor) {
        if (visitor.visitProgram) {
            return visitor.visitProgram(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ProgramContext;
}(antlr4_1.ParserRuleContext));
exports.ProgramContext = ProgramContext;
var LanguageDeclContext = /** @class */ (function (_super) {
    __extends(LanguageDeclContext, _super);
    function LanguageDeclContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    Object.defineProperty(LanguageDeclContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_languageDecl;
        },
        enumerable: false,
        configurable: true
    });
    LanguageDeclContext.prototype.copyFrom = function (ctx) {
        _super.prototype.copyFrom.call(this, ctx);
    };
    return LanguageDeclContext;
}(antlr4_1.ParserRuleContext));
exports.LanguageDeclContext = LanguageDeclContext;
var LanguageCoreContext = /** @class */ (function (_super) {
    __extends(LanguageCoreContext, _super);
    function LanguageCoreContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    LanguageCoreContext.prototype.Surrogate_id_SYMB_50 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_50, 0);
    };
    LanguageCoreContext.prototype.Surrogate_id_SYMB_38 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_38, 0);
    };
    LanguageCoreContext.prototype.Surrogate_id_SYMB_1 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_1, 0);
    };
    LanguageCoreContext.prototype.enterRule = function (listener) {
        if (listener.enterLanguageCore) {
            listener.enterLanguageCore(this);
        }
    };
    LanguageCoreContext.prototype.exitRule = function (listener) {
        if (listener.exitLanguageCore) {
            listener.exitLanguageCore(this);
        }
    };
    // @Override
    LanguageCoreContext.prototype.accept = function (visitor) {
        if (visitor.visitLanguageCore) {
            return visitor.visitLanguageCore(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return LanguageCoreContext;
}(LanguageDeclContext));
exports.LanguageCoreContext = LanguageCoreContext;
var ExtensionContext = /** @class */ (function (_super) {
    __extends(ExtensionContext, _super);
    function ExtensionContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    Object.defineProperty(ExtensionContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_extension;
        },
        enumerable: false,
        configurable: true
    });
    ExtensionContext.prototype.copyFrom = function (ctx) {
        _super.prototype.copyFrom.call(this, ctx);
    };
    return ExtensionContext;
}(antlr4_1.ParserRuleContext));
exports.ExtensionContext = ExtensionContext;
var AnExtensionContext = /** @class */ (function (_super) {
    __extends(AnExtensionContext, _super);
    function AnExtensionContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._extensionNames = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    AnExtensionContext.prototype.Surrogate_id_SYMB_40 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_40, 0);
    };
    AnExtensionContext.prototype.Surrogate_id_SYMB_64 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_64, 0);
    };
    AnExtensionContext.prototype.Surrogate_id_SYMB_1 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_1, 0);
    };
    AnExtensionContext.prototype.ExtensionName_list = function () {
        return this.getTokens(stellaParser.ExtensionName);
    };
    AnExtensionContext.prototype.ExtensionName = function (i) {
        return this.getToken(stellaParser.ExtensionName, i);
    };
    AnExtensionContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    AnExtensionContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    AnExtensionContext.prototype.enterRule = function (listener) {
        if (listener.enterAnExtension) {
            listener.enterAnExtension(this);
        }
    };
    AnExtensionContext.prototype.exitRule = function (listener) {
        if (listener.exitAnExtension) {
            listener.exitAnExtension(this);
        }
    };
    // @Override
    AnExtensionContext.prototype.accept = function (visitor) {
        if (visitor.visitAnExtension) {
            return visitor.visitAnExtension(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return AnExtensionContext;
}(ExtensionContext));
exports.AnExtensionContext = AnExtensionContext;
var DeclContext = /** @class */ (function (_super) {
    __extends(DeclContext, _super);
    function DeclContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    Object.defineProperty(DeclContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_decl;
        },
        enumerable: false,
        configurable: true
    });
    DeclContext.prototype.copyFrom = function (ctx) {
        _super.prototype.copyFrom.call(this, ctx);
    };
    return DeclContext;
}(antlr4_1.ParserRuleContext));
exports.DeclContext = DeclContext;
var DeclTypeAliasContext = /** @class */ (function (_super) {
    __extends(DeclTypeAliasContext, _super);
    function DeclTypeAliasContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    DeclTypeAliasContext.prototype.Surrogate_id_SYMB_61 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_61, 0);
    };
    DeclTypeAliasContext.prototype.Surrogate_id_SYMB_6 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_6, 0);
    };
    DeclTypeAliasContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    DeclTypeAliasContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    DeclTypeAliasContext.prototype.enterRule = function (listener) {
        if (listener.enterDeclTypeAlias) {
            listener.enterDeclTypeAlias(this);
        }
    };
    DeclTypeAliasContext.prototype.exitRule = function (listener) {
        if (listener.exitDeclTypeAlias) {
            listener.exitDeclTypeAlias(this);
        }
    };
    // @Override
    DeclTypeAliasContext.prototype.accept = function (visitor) {
        if (visitor.visitDeclTypeAlias) {
            return visitor.visitDeclTypeAlias(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return DeclTypeAliasContext;
}(DeclContext));
exports.DeclTypeAliasContext = DeclTypeAliasContext;
var DeclExceptionTypeContext = /** @class */ (function (_super) {
    __extends(DeclExceptionTypeContext, _super);
    function DeclExceptionTypeContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    DeclExceptionTypeContext.prototype.EXCEPTION = function () {
        return this.getToken(stellaParser.EXCEPTION, 0);
    };
    DeclExceptionTypeContext.prototype.Surrogate_id_SYMB_61 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_61, 0);
    };
    DeclExceptionTypeContext.prototype.Surrogate_id_SYMB_6 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_6, 0);
    };
    DeclExceptionTypeContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    DeclExceptionTypeContext.prototype.enterRule = function (listener) {
        if (listener.enterDeclExceptionType) {
            listener.enterDeclExceptionType(this);
        }
    };
    DeclExceptionTypeContext.prototype.exitRule = function (listener) {
        if (listener.exitDeclExceptionType) {
            listener.exitDeclExceptionType(this);
        }
    };
    // @Override
    DeclExceptionTypeContext.prototype.accept = function (visitor) {
        if (visitor.visitDeclExceptionType) {
            return visitor.visitDeclExceptionType(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return DeclExceptionTypeContext;
}(DeclContext));
exports.DeclExceptionTypeContext = DeclExceptionTypeContext;
var DeclFunContext = /** @class */ (function (_super) {
    __extends(DeclFunContext, _super);
    function DeclFunContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._annotations = [];
        _this._paramDecls = [];
        _this._throwTypes = [];
        _this._localDecls = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    DeclFunContext.prototype.Surrogate_id_SYMB_43 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_43, 0);
    };
    DeclFunContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    DeclFunContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    DeclFunContext.prototype.Surrogate_id_SYMB_4 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, 0);
    };
    DeclFunContext.prototype.Surrogate_id_SYMB_56 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_56, 0);
    };
    DeclFunContext.prototype.Surrogate_id_SYMB_5 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, 0);
    };
    DeclFunContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    DeclFunContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    DeclFunContext.prototype.Surrogate_id_SYMB_8 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_8, 0);
    };
    DeclFunContext.prototype.Surrogate_id_SYMB_59 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_59, 0);
    };
    DeclFunContext.prototype.annotation_list = function () {
        return this.getTypedRuleContexts(AnnotationContext);
    };
    DeclFunContext.prototype.annotation = function (i) {
        return this.getTypedRuleContext(AnnotationContext, i);
    };
    DeclFunContext.prototype.paramDecl_list = function () {
        return this.getTypedRuleContexts(ParamDeclContext);
    };
    DeclFunContext.prototype.paramDecl = function (i) {
        return this.getTypedRuleContext(ParamDeclContext, i);
    };
    DeclFunContext.prototype.stellatype_list = function () {
        return this.getTypedRuleContexts(StellatypeContext);
    };
    DeclFunContext.prototype.stellatype = function (i) {
        return this.getTypedRuleContext(StellatypeContext, i);
    };
    DeclFunContext.prototype.decl_list = function () {
        return this.getTypedRuleContexts(DeclContext);
    };
    DeclFunContext.prototype.decl = function (i) {
        return this.getTypedRuleContext(DeclContext, i);
    };
    DeclFunContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    DeclFunContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    DeclFunContext.prototype.enterRule = function (listener) {
        if (listener.enterDeclFun) {
            listener.enterDeclFun(this);
        }
    };
    DeclFunContext.prototype.exitRule = function (listener) {
        if (listener.exitDeclFun) {
            listener.exitDeclFun(this);
        }
    };
    // @Override
    DeclFunContext.prototype.accept = function (visitor) {
        if (visitor.visitDeclFun) {
            return visitor.visitDeclFun(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return DeclFunContext;
}(DeclContext));
exports.DeclFunContext = DeclFunContext;
var DeclExceptionVariantContext = /** @class */ (function (_super) {
    __extends(DeclExceptionVariantContext, _super);
    function DeclExceptionVariantContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    DeclExceptionVariantContext.prototype.EXCEPTION = function () {
        return this.getToken(stellaParser.EXCEPTION, 0);
    };
    DeclExceptionVariantContext.prototype.VARIANT = function () {
        return this.getToken(stellaParser.VARIANT, 0);
    };
    DeclExceptionVariantContext.prototype.Surrogate_id_SYMB_7 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_7, 0);
    };
    DeclExceptionVariantContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    DeclExceptionVariantContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    DeclExceptionVariantContext.prototype.enterRule = function (listener) {
        if (listener.enterDeclExceptionVariant) {
            listener.enterDeclExceptionVariant(this);
        }
    };
    DeclExceptionVariantContext.prototype.exitRule = function (listener) {
        if (listener.exitDeclExceptionVariant) {
            listener.exitDeclExceptionVariant(this);
        }
    };
    // @Override
    DeclExceptionVariantContext.prototype.accept = function (visitor) {
        if (visitor.visitDeclExceptionVariant) {
            return visitor.visitDeclExceptionVariant(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return DeclExceptionVariantContext;
}(DeclContext));
exports.DeclExceptionVariantContext = DeclExceptionVariantContext;
var DeclFunGenericContext = /** @class */ (function (_super) {
    __extends(DeclFunGenericContext, _super);
    function DeclFunGenericContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._annotations = [];
        _this._generics = [];
        _this._paramDecls = [];
        _this._throwTypes = [];
        _this._localDecls = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    DeclFunGenericContext.prototype.GENERIC = function () {
        return this.getToken(stellaParser.GENERIC, 0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_43 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_43, 0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_13 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_13, 0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_14 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_14, 0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_4 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, 0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_56 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_56, 0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_5 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, 0);
    };
    DeclFunGenericContext.prototype.StellaIdent_list = function () {
        return this.getTokens(stellaParser.StellaIdent);
    };
    DeclFunGenericContext.prototype.StellaIdent = function (i) {
        return this.getToken(stellaParser.StellaIdent, i);
    };
    DeclFunGenericContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_8 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_8, 0);
    };
    DeclFunGenericContext.prototype.Surrogate_id_SYMB_59 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_59, 0);
    };
    DeclFunGenericContext.prototype.annotation_list = function () {
        return this.getTypedRuleContexts(AnnotationContext);
    };
    DeclFunGenericContext.prototype.annotation = function (i) {
        return this.getTypedRuleContext(AnnotationContext, i);
    };
    DeclFunGenericContext.prototype.paramDecl_list = function () {
        return this.getTypedRuleContexts(ParamDeclContext);
    };
    DeclFunGenericContext.prototype.paramDecl = function (i) {
        return this.getTypedRuleContext(ParamDeclContext, i);
    };
    DeclFunGenericContext.prototype.stellatype_list = function () {
        return this.getTypedRuleContexts(StellatypeContext);
    };
    DeclFunGenericContext.prototype.stellatype = function (i) {
        return this.getTypedRuleContext(StellatypeContext, i);
    };
    DeclFunGenericContext.prototype.decl_list = function () {
        return this.getTypedRuleContexts(DeclContext);
    };
    DeclFunGenericContext.prototype.decl = function (i) {
        return this.getTypedRuleContext(DeclContext, i);
    };
    DeclFunGenericContext.prototype.enterRule = function (listener) {
        if (listener.enterDeclFunGeneric) {
            listener.enterDeclFunGeneric(this);
        }
    };
    DeclFunGenericContext.prototype.exitRule = function (listener) {
        if (listener.exitDeclFunGeneric) {
            listener.exitDeclFunGeneric(this);
        }
    };
    // @Override
    DeclFunGenericContext.prototype.accept = function (visitor) {
        if (visitor.visitDeclFunGeneric) {
            return visitor.visitDeclFunGeneric(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return DeclFunGenericContext;
}(DeclContext));
exports.DeclFunGenericContext = DeclFunGenericContext;
var AnnotationContext = /** @class */ (function (_super) {
    __extends(AnnotationContext, _super);
    function AnnotationContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    Object.defineProperty(AnnotationContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_annotation;
        },
        enumerable: false,
        configurable: true
    });
    AnnotationContext.prototype.copyFrom = function (ctx) {
        _super.prototype.copyFrom.call(this, ctx);
    };
    return AnnotationContext;
}(antlr4_1.ParserRuleContext));
exports.AnnotationContext = AnnotationContext;
var InlineAnnotationContext = /** @class */ (function (_super) {
    __extends(InlineAnnotationContext, _super);
    function InlineAnnotationContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    InlineAnnotationContext.prototype.Surrogate_id_SYMB_48 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_48, 0);
    };
    InlineAnnotationContext.prototype.enterRule = function (listener) {
        if (listener.enterInlineAnnotation) {
            listener.enterInlineAnnotation(this);
        }
    };
    InlineAnnotationContext.prototype.exitRule = function (listener) {
        if (listener.exitInlineAnnotation) {
            listener.exitInlineAnnotation(this);
        }
    };
    // @Override
    InlineAnnotationContext.prototype.accept = function (visitor) {
        if (visitor.visitInlineAnnotation) {
            return visitor.visitInlineAnnotation(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return InlineAnnotationContext;
}(AnnotationContext));
exports.InlineAnnotationContext = InlineAnnotationContext;
var ParamDeclContext = /** @class */ (function (_super) {
    __extends(ParamDeclContext, _super);
    function ParamDeclContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    ParamDeclContext.prototype.Surrogate_id_SYMB_7 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_7, 0);
    };
    ParamDeclContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    ParamDeclContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    Object.defineProperty(ParamDeclContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_paramDecl;
        },
        enumerable: false,
        configurable: true
    });
    ParamDeclContext.prototype.enterRule = function (listener) {
        if (listener.enterParamDecl) {
            listener.enterParamDecl(this);
        }
    };
    ParamDeclContext.prototype.exitRule = function (listener) {
        if (listener.exitParamDecl) {
            listener.exitParamDecl(this);
        }
    };
    // @Override
    ParamDeclContext.prototype.accept = function (visitor) {
        if (visitor.visitParamDecl) {
            return visitor.visitParamDecl(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ParamDeclContext;
}(antlr4_1.ParserRuleContext));
exports.ParamDeclContext = ParamDeclContext;
var ExprContext = /** @class */ (function (_super) {
    __extends(ExprContext, _super);
    function ExprContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    Object.defineProperty(ExprContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_expr;
        },
        enumerable: false,
        configurable: true
    });
    ExprContext.prototype.copyFrom = function (ctx) {
        _super.prototype.copyFrom.call(this, ctx);
    };
    return ExprContext;
}(antlr4_1.ParserRuleContext));
exports.ExprContext = ExprContext;
var FoldContext = /** @class */ (function (_super) {
    __extends(FoldContext, _super);
    function FoldContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    FoldContext.prototype.Surrogate_id_SYMB_44 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_44, 0);
    };
    FoldContext.prototype.Surrogate_id_SYMB_13 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_13, 0);
    };
    FoldContext.prototype.Surrogate_id_SYMB_14 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_14, 0);
    };
    FoldContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    FoldContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    FoldContext.prototype.enterRule = function (listener) {
        if (listener.enterFold) {
            listener.enterFold(this);
        }
    };
    FoldContext.prototype.exitRule = function (listener) {
        if (listener.exitFold) {
            listener.exitFold(this);
        }
    };
    // @Override
    FoldContext.prototype.accept = function (visitor) {
        if (visitor.visitFold) {
            return visitor.visitFold(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return FoldContext;
}(ExprContext));
exports.FoldContext = FoldContext;
var AddContext = /** @class */ (function (_super) {
    __extends(AddContext, _super);
    function AddContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    AddContext.prototype.Surrogate_id_SYMB_21 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_21, 0);
    };
    AddContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    AddContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    AddContext.prototype.enterRule = function (listener) {
        if (listener.enterAdd) {
            listener.enterAdd(this);
        }
    };
    AddContext.prototype.exitRule = function (listener) {
        if (listener.exitAdd) {
            listener.exitAdd(this);
        }
    };
    // @Override
    AddContext.prototype.accept = function (visitor) {
        if (visitor.visitAdd) {
            return visitor.visitAdd(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return AddContext;
}(ExprContext));
exports.AddContext = AddContext;
var IsZeroContext = /** @class */ (function (_super) {
    __extends(IsZeroContext, _super);
    function IsZeroContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    IsZeroContext.prototype.Surrogate_id_SYMB_30 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_30, 0);
    };
    IsZeroContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    IsZeroContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    IsZeroContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    IsZeroContext.prototype.enterRule = function (listener) {
        if (listener.enterIsZero) {
            listener.enterIsZero(this);
        }
    };
    IsZeroContext.prototype.exitRule = function (listener) {
        if (listener.exitIsZero) {
            listener.exitIsZero(this);
        }
    };
    // @Override
    IsZeroContext.prototype.accept = function (visitor) {
        if (visitor.visitIsZero) {
            return visitor.visitIsZero(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return IsZeroContext;
}(ExprContext));
exports.IsZeroContext = IsZeroContext;
var VarContext = /** @class */ (function (_super) {
    __extends(VarContext, _super);
    function VarContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    VarContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    VarContext.prototype.enterRule = function (listener) {
        if (listener.enterVar) {
            listener.enterVar(this);
        }
    };
    VarContext.prototype.exitRule = function (listener) {
        if (listener.exitVar) {
            listener.exitVar(this);
        }
    };
    // @Override
    VarContext.prototype.accept = function (visitor) {
        if (visitor.visitVar) {
            return visitor.visitVar(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return VarContext;
}(ExprContext));
exports.VarContext = VarContext;
var TypeAbstractionContext = /** @class */ (function (_super) {
    __extends(TypeAbstractionContext, _super);
    function TypeAbstractionContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._generics = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeAbstractionContext.prototype.GENERIC = function () {
        return this.getToken(stellaParser.GENERIC, 0);
    };
    TypeAbstractionContext.prototype.Surrogate_id_SYMB_13 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_13, 0);
    };
    TypeAbstractionContext.prototype.Surrogate_id_SYMB_14 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_14, 0);
    };
    TypeAbstractionContext.prototype.StellaIdent_list = function () {
        return this.getTokens(stellaParser.StellaIdent);
    };
    TypeAbstractionContext.prototype.StellaIdent = function (i) {
        return this.getToken(stellaParser.StellaIdent, i);
    };
    TypeAbstractionContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    TypeAbstractionContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    TypeAbstractionContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    TypeAbstractionContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeAbstraction) {
            listener.enterTypeAbstraction(this);
        }
    };
    TypeAbstractionContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeAbstraction) {
            listener.exitTypeAbstraction(this);
        }
    };
    // @Override
    TypeAbstractionContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeAbstraction) {
            return visitor.visitTypeAbstraction(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeAbstractionContext;
}(ExprContext));
exports.TypeAbstractionContext = TypeAbstractionContext;
var DivideContext = /** @class */ (function (_super) {
    __extends(DivideContext, _super);
    function DivideContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    DivideContext.prototype.Surrogate_id_SYMB_24 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_24, 0);
    };
    DivideContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    DivideContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    DivideContext.prototype.enterRule = function (listener) {
        if (listener.enterDivide) {
            listener.enterDivide(this);
        }
    };
    DivideContext.prototype.exitRule = function (listener) {
        if (listener.exitDivide) {
            listener.exitDivide(this);
        }
    };
    // @Override
    DivideContext.prototype.accept = function (visitor) {
        if (visitor.visitDivide) {
            return visitor.visitDivide(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return DivideContext;
}(ExprContext));
exports.DivideContext = DivideContext;
var LessThanContext = /** @class */ (function (_super) {
    __extends(LessThanContext, _super);
    function LessThanContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    LessThanContext.prototype.Surrogate_id_SYMB_15 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_15, 0);
    };
    LessThanContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    LessThanContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    LessThanContext.prototype.enterRule = function (listener) {
        if (listener.enterLessThan) {
            listener.enterLessThan(this);
        }
    };
    LessThanContext.prototype.exitRule = function (listener) {
        if (listener.exitLessThan) {
            listener.exitLessThan(this);
        }
    };
    // @Override
    LessThanContext.prototype.accept = function (visitor) {
        if (visitor.visitLessThan) {
            return visitor.visitLessThan(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return LessThanContext;
}(ExprContext));
exports.LessThanContext = LessThanContext;
var DotRecordContext = /** @class */ (function (_super) {
    __extends(DotRecordContext, _super);
    function DotRecordContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    DotRecordContext.prototype.Surrogate_id_SYMB_25 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_25, 0);
    };
    DotRecordContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    DotRecordContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    DotRecordContext.prototype.enterRule = function (listener) {
        if (listener.enterDotRecord) {
            listener.enterDotRecord(this);
        }
    };
    DotRecordContext.prototype.exitRule = function (listener) {
        if (listener.exitDotRecord) {
            listener.exitDotRecord(this);
        }
    };
    // @Override
    DotRecordContext.prototype.accept = function (visitor) {
        if (visitor.visitDotRecord) {
            return visitor.visitDotRecord(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return DotRecordContext;
}(ExprContext));
exports.DotRecordContext = DotRecordContext;
var GreaterThanContext = /** @class */ (function (_super) {
    __extends(GreaterThanContext, _super);
    function GreaterThanContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    GreaterThanContext.prototype.Surrogate_id_SYMB_17 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_17, 0);
    };
    GreaterThanContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    GreaterThanContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    GreaterThanContext.prototype.enterRule = function (listener) {
        if (listener.enterGreaterThan) {
            listener.enterGreaterThan(this);
        }
    };
    GreaterThanContext.prototype.exitRule = function (listener) {
        if (listener.exitGreaterThan) {
            listener.exitGreaterThan(this);
        }
    };
    // @Override
    GreaterThanContext.prototype.accept = function (visitor) {
        if (visitor.visitGreaterThan) {
            return visitor.visitGreaterThan(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return GreaterThanContext;
}(ExprContext));
exports.GreaterThanContext = GreaterThanContext;
var EqualContext = /** @class */ (function (_super) {
    __extends(EqualContext, _super);
    function EqualContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    EqualContext.prototype.Surrogate_id_SYMB_19 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_19, 0);
    };
    EqualContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    EqualContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    EqualContext.prototype.enterRule = function (listener) {
        if (listener.enterEqual) {
            listener.enterEqual(this);
        }
    };
    EqualContext.prototype.exitRule = function (listener) {
        if (listener.exitEqual) {
            listener.exitEqual(this);
        }
    };
    // @Override
    EqualContext.prototype.accept = function (visitor) {
        if (visitor.visitEqual) {
            return visitor.visitEqual(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return EqualContext;
}(ExprContext));
exports.EqualContext = EqualContext;
var ThrowContext = /** @class */ (function (_super) {
    __extends(ThrowContext, _super);
    function ThrowContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ThrowContext.prototype.THROW = function () {
        return this.getToken(stellaParser.THROW, 0);
    };
    ThrowContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    ThrowContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    ThrowContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    ThrowContext.prototype.enterRule = function (listener) {
        if (listener.enterThrow) {
            listener.enterThrow(this);
        }
    };
    ThrowContext.prototype.exitRule = function (listener) {
        if (listener.exitThrow) {
            listener.exitThrow(this);
        }
    };
    // @Override
    ThrowContext.prototype.accept = function (visitor) {
        if (visitor.visitThrow) {
            return visitor.visitThrow(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ThrowContext;
}(ExprContext));
exports.ThrowContext = ThrowContext;
var MultiplyContext = /** @class */ (function (_super) {
    __extends(MultiplyContext, _super);
    function MultiplyContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    MultiplyContext.prototype.Surrogate_id_SYMB_23 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_23, 0);
    };
    MultiplyContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    MultiplyContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    MultiplyContext.prototype.enterRule = function (listener) {
        if (listener.enterMultiply) {
            listener.enterMultiply(this);
        }
    };
    MultiplyContext.prototype.exitRule = function (listener) {
        if (listener.exitMultiply) {
            listener.exitMultiply(this);
        }
    };
    // @Override
    MultiplyContext.prototype.accept = function (visitor) {
        if (visitor.visitMultiply) {
            return visitor.visitMultiply(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return MultiplyContext;
}(ExprContext));
exports.MultiplyContext = MultiplyContext;
var ConstMemoryContext = /** @class */ (function (_super) {
    __extends(ConstMemoryContext, _super);
    function ConstMemoryContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ConstMemoryContext.prototype.MemoryAddress = function () {
        return this.getToken(stellaParser.MemoryAddress, 0);
    };
    ConstMemoryContext.prototype.enterRule = function (listener) {
        if (listener.enterConstMemory) {
            listener.enterConstMemory(this);
        }
    };
    ConstMemoryContext.prototype.exitRule = function (listener) {
        if (listener.exitConstMemory) {
            listener.exitConstMemory(this);
        }
    };
    // @Override
    ConstMemoryContext.prototype.accept = function (visitor) {
        if (visitor.visitConstMemory) {
            return visitor.visitConstMemory(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ConstMemoryContext;
}(ExprContext));
exports.ConstMemoryContext = ConstMemoryContext;
var ListContext = /** @class */ (function (_super) {
    __extends(ListContext, _super);
    function ListContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._exprs = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ListContext.prototype.Surrogate_id_SYMB_13 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_13, 0);
    };
    ListContext.prototype.Surrogate_id_SYMB_14 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_14, 0);
    };
    ListContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    ListContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    ListContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    ListContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    ListContext.prototype.enterRule = function (listener) {
        if (listener.enterList) {
            listener.enterList(this);
        }
    };
    ListContext.prototype.exitRule = function (listener) {
        if (listener.exitList) {
            listener.exitList(this);
        }
    };
    // @Override
    ListContext.prototype.accept = function (visitor) {
        if (visitor.visitList) {
            return visitor.visitList(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ListContext;
}(ExprContext));
exports.ListContext = ListContext;
var TryCatchContext = /** @class */ (function (_super) {
    __extends(TryCatchContext, _super);
    function TryCatchContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TryCatchContext.prototype.TRY = function () {
        return this.getToken(stellaParser.TRY, 0);
    };
    TryCatchContext.prototype.Surrogate_id_SYMB_4_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_4);
    };
    TryCatchContext.prototype.Surrogate_id_SYMB_4 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, i);
    };
    TryCatchContext.prototype.Surrogate_id_SYMB_5_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_5);
    };
    TryCatchContext.prototype.Surrogate_id_SYMB_5 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, i);
    };
    TryCatchContext.prototype.CATCH = function () {
        return this.getToken(stellaParser.CATCH, 0);
    };
    TryCatchContext.prototype.Surrogate_id_SYMB_9 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_9, 0);
    };
    TryCatchContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    TryCatchContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    TryCatchContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    TryCatchContext.prototype.enterRule = function (listener) {
        if (listener.enterTryCatch) {
            listener.enterTryCatch(this);
        }
    };
    TryCatchContext.prototype.exitRule = function (listener) {
        if (listener.exitTryCatch) {
            listener.exitTryCatch(this);
        }
    };
    // @Override
    TryCatchContext.prototype.accept = function (visitor) {
        if (visitor.visitTryCatch) {
            return visitor.visitTryCatch(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TryCatchContext;
}(ExprContext));
exports.TryCatchContext = TryCatchContext;
var TryCastAsContext = /** @class */ (function (_super) {
    __extends(TryCastAsContext, _super);
    function TryCastAsContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TryCastAsContext.prototype.TRY = function () {
        return this.getToken(stellaParser.TRY, 0);
    };
    TryCastAsContext.prototype.Surrogate_id_SYMB_4_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_4);
    };
    TryCastAsContext.prototype.Surrogate_id_SYMB_4 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, i);
    };
    TryCastAsContext.prototype.Surrogate_id_SYMB_5_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_5);
    };
    TryCastAsContext.prototype.Surrogate_id_SYMB_5 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, i);
    };
    TryCastAsContext.prototype.CAST = function () {
        return this.getToken(stellaParser.CAST, 0);
    };
    TryCastAsContext.prototype.Surrogate_id_SYMB_36 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_36, 0);
    };
    TryCastAsContext.prototype.Surrogate_id_SYMB_9 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_9, 0);
    };
    TryCastAsContext.prototype.Surrogate_id_SYMB_64 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_64, 0);
    };
    TryCastAsContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    TryCastAsContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    TryCastAsContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    TryCastAsContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    TryCastAsContext.prototype.enterRule = function (listener) {
        if (listener.enterTryCastAs) {
            listener.enterTryCastAs(this);
        }
    };
    TryCastAsContext.prototype.exitRule = function (listener) {
        if (listener.exitTryCastAs) {
            listener.exitTryCastAs(this);
        }
    };
    // @Override
    TryCastAsContext.prototype.accept = function (visitor) {
        if (visitor.visitTryCastAs) {
            return visitor.visitTryCastAs(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TryCastAsContext;
}(ExprContext));
exports.TryCastAsContext = TryCastAsContext;
var HeadContext = /** @class */ (function (_super) {
    __extends(HeadContext, _super);
    function HeadContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    HeadContext.prototype.Surrogate_id_SYMB_26 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_26, 0);
    };
    HeadContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    HeadContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    HeadContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    HeadContext.prototype.enterRule = function (listener) {
        if (listener.enterHead) {
            listener.enterHead(this);
        }
    };
    HeadContext.prototype.exitRule = function (listener) {
        if (listener.exitHead) {
            listener.exitHead(this);
        }
    };
    // @Override
    HeadContext.prototype.accept = function (visitor) {
        if (visitor.visitHead) {
            return visitor.visitHead(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return HeadContext;
}(ExprContext));
exports.HeadContext = HeadContext;
var TerminatingSemicolonContext = /** @class */ (function (_super) {
    __extends(TerminatingSemicolonContext, _super);
    function TerminatingSemicolonContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TerminatingSemicolonContext.prototype.Surrogate_id_SYMB_1 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_1, 0);
    };
    TerminatingSemicolonContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    TerminatingSemicolonContext.prototype.enterRule = function (listener) {
        if (listener.enterTerminatingSemicolon) {
            listener.enterTerminatingSemicolon(this);
        }
    };
    TerminatingSemicolonContext.prototype.exitRule = function (listener) {
        if (listener.exitTerminatingSemicolon) {
            listener.exitTerminatingSemicolon(this);
        }
    };
    // @Override
    TerminatingSemicolonContext.prototype.accept = function (visitor) {
        if (visitor.visitTerminatingSemicolon) {
            return visitor.visitTerminatingSemicolon(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TerminatingSemicolonContext;
}(ExprContext));
exports.TerminatingSemicolonContext = TerminatingSemicolonContext;
var NotEqualContext = /** @class */ (function (_super) {
    __extends(NotEqualContext, _super);
    function NotEqualContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    NotEqualContext.prototype.Surrogate_id_SYMB_20 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_20, 0);
    };
    NotEqualContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    NotEqualContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    NotEqualContext.prototype.enterRule = function (listener) {
        if (listener.enterNotEqual) {
            listener.enterNotEqual(this);
        }
    };
    NotEqualContext.prototype.exitRule = function (listener) {
        if (listener.exitNotEqual) {
            listener.exitNotEqual(this);
        }
    };
    // @Override
    NotEqualContext.prototype.accept = function (visitor) {
        if (visitor.visitNotEqual) {
            return visitor.visitNotEqual(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return NotEqualContext;
}(ExprContext));
exports.NotEqualContext = NotEqualContext;
var ConstUnitContext = /** @class */ (function (_super) {
    __extends(ConstUnitContext, _super);
    function ConstUnitContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ConstUnitContext.prototype.Surrogate_id_SYMB_63 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_63, 0);
    };
    ConstUnitContext.prototype.enterRule = function (listener) {
        if (listener.enterConstUnit) {
            listener.enterConstUnit(this);
        }
    };
    ConstUnitContext.prototype.exitRule = function (listener) {
        if (listener.exitConstUnit) {
            listener.exitConstUnit(this);
        }
    };
    // @Override
    ConstUnitContext.prototype.accept = function (visitor) {
        if (visitor.visitConstUnit) {
            return visitor.visitConstUnit(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ConstUnitContext;
}(ExprContext));
exports.ConstUnitContext = ConstUnitContext;
var SequenceContext = /** @class */ (function (_super) {
    __extends(SequenceContext, _super);
    function SequenceContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    SequenceContext.prototype.Surrogate_id_SYMB_1 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_1, 0);
    };
    SequenceContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    SequenceContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    SequenceContext.prototype.enterRule = function (listener) {
        if (listener.enterSequence) {
            listener.enterSequence(this);
        }
    };
    SequenceContext.prototype.exitRule = function (listener) {
        if (listener.exitSequence) {
            listener.exitSequence(this);
        }
    };
    // @Override
    SequenceContext.prototype.accept = function (visitor) {
        if (visitor.visitSequence) {
            return visitor.visitSequence(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return SequenceContext;
}(ExprContext));
exports.SequenceContext = SequenceContext;
var ConstFalseContext = /** @class */ (function (_super) {
    __extends(ConstFalseContext, _super);
    function ConstFalseContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ConstFalseContext.prototype.Surrogate_id_SYMB_41 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_41, 0);
    };
    ConstFalseContext.prototype.enterRule = function (listener) {
        if (listener.enterConstFalse) {
            listener.enterConstFalse(this);
        }
    };
    ConstFalseContext.prototype.exitRule = function (listener) {
        if (listener.exitConstFalse) {
            listener.exitConstFalse(this);
        }
    };
    // @Override
    ConstFalseContext.prototype.accept = function (visitor) {
        if (visitor.visitConstFalse) {
            return visitor.visitConstFalse(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ConstFalseContext;
}(ExprContext));
exports.ConstFalseContext = ConstFalseContext;
var AbstractionContext = /** @class */ (function (_super) {
    __extends(AbstractionContext, _super);
    function AbstractionContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._paramDecls = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    AbstractionContext.prototype.Surrogate_id_SYMB_43 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_43, 0);
    };
    AbstractionContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    AbstractionContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    AbstractionContext.prototype.Surrogate_id_SYMB_4 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, 0);
    };
    AbstractionContext.prototype.Surrogate_id_SYMB_56 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_56, 0);
    };
    AbstractionContext.prototype.Surrogate_id_SYMB_5 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, 0);
    };
    AbstractionContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    AbstractionContext.prototype.paramDecl_list = function () {
        return this.getTypedRuleContexts(ParamDeclContext);
    };
    AbstractionContext.prototype.paramDecl = function (i) {
        return this.getTypedRuleContext(ParamDeclContext, i);
    };
    AbstractionContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    AbstractionContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    AbstractionContext.prototype.enterRule = function (listener) {
        if (listener.enterAbstraction) {
            listener.enterAbstraction(this);
        }
    };
    AbstractionContext.prototype.exitRule = function (listener) {
        if (listener.exitAbstraction) {
            listener.exitAbstraction(this);
        }
    };
    // @Override
    AbstractionContext.prototype.accept = function (visitor) {
        if (visitor.visitAbstraction) {
            return visitor.visitAbstraction(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return AbstractionContext;
}(ExprContext));
exports.AbstractionContext = AbstractionContext;
var ConstIntContext = /** @class */ (function (_super) {
    __extends(ConstIntContext, _super);
    function ConstIntContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ConstIntContext.prototype.INTEGER = function () {
        return this.getToken(stellaParser.INTEGER, 0);
    };
    ConstIntContext.prototype.enterRule = function (listener) {
        if (listener.enterConstInt) {
            listener.enterConstInt(this);
        }
    };
    ConstIntContext.prototype.exitRule = function (listener) {
        if (listener.exitConstInt) {
            listener.exitConstInt(this);
        }
    };
    // @Override
    ConstIntContext.prototype.accept = function (visitor) {
        if (visitor.visitConstInt) {
            return visitor.visitConstInt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ConstIntContext;
}(ExprContext));
exports.ConstIntContext = ConstIntContext;
var VariantContext = /** @class */ (function (_super) {
    __extends(VariantContext, _super);
    function VariantContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    VariantContext.prototype.Surrogate_id_SYMB_11 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_11, 0);
    };
    VariantContext.prototype.Surrogate_id_SYMB_12 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_12, 0);
    };
    VariantContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    VariantContext.prototype.Surrogate_id_SYMB_6 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_6, 0);
    };
    VariantContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    VariantContext.prototype.enterRule = function (listener) {
        if (listener.enterVariant) {
            listener.enterVariant(this);
        }
    };
    VariantContext.prototype.exitRule = function (listener) {
        if (listener.exitVariant) {
            listener.exitVariant(this);
        }
    };
    // @Override
    VariantContext.prototype.accept = function (visitor) {
        if (visitor.visitVariant) {
            return visitor.visitVariant(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return VariantContext;
}(ExprContext));
exports.VariantContext = VariantContext;
var ConstTrueContext = /** @class */ (function (_super) {
    __extends(ConstTrueContext, _super);
    function ConstTrueContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ConstTrueContext.prototype.Surrogate_id_SYMB_60 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_60, 0);
    };
    ConstTrueContext.prototype.enterRule = function (listener) {
        if (listener.enterConstTrue) {
            listener.enterConstTrue(this);
        }
    };
    ConstTrueContext.prototype.exitRule = function (listener) {
        if (listener.exitConstTrue) {
            listener.exitConstTrue(this);
        }
    };
    // @Override
    ConstTrueContext.prototype.accept = function (visitor) {
        if (visitor.visitConstTrue) {
            return visitor.visitConstTrue(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ConstTrueContext;
}(ExprContext));
exports.ConstTrueContext = ConstTrueContext;
var SubtractContext = /** @class */ (function (_super) {
    __extends(SubtractContext, _super);
    function SubtractContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    SubtractContext.prototype.Surrogate_id_SYMB_22 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_22, 0);
    };
    SubtractContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    SubtractContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    SubtractContext.prototype.enterRule = function (listener) {
        if (listener.enterSubtract) {
            listener.enterSubtract(this);
        }
    };
    SubtractContext.prototype.exitRule = function (listener) {
        if (listener.exitSubtract) {
            listener.exitSubtract(this);
        }
    };
    // @Override
    SubtractContext.prototype.accept = function (visitor) {
        if (visitor.visitSubtract) {
            return visitor.visitSubtract(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return SubtractContext;
}(ExprContext));
exports.SubtractContext = SubtractContext;
var TypeCastContext = /** @class */ (function (_super) {
    __extends(TypeCastContext, _super);
    function TypeCastContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeCastContext.prototype.CAST = function () {
        return this.getToken(stellaParser.CAST, 0);
    };
    TypeCastContext.prototype.Surrogate_id_SYMB_36 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_36, 0);
    };
    TypeCastContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    TypeCastContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    TypeCastContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeCast) {
            listener.enterTypeCast(this);
        }
    };
    TypeCastContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeCast) {
            listener.exitTypeCast(this);
        }
    };
    // @Override
    TypeCastContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeCast) {
            return visitor.visitTypeCast(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeCastContext;
}(ExprContext));
exports.TypeCastContext = TypeCastContext;
var IfContext = /** @class */ (function (_super) {
    __extends(IfContext, _super);
    function IfContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    IfContext.prototype.Surrogate_id_SYMB_45 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_45, 0);
    };
    IfContext.prototype.Surrogate_id_SYMB_58 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_58, 0);
    };
    IfContext.prototype.Surrogate_id_SYMB_39 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_39, 0);
    };
    IfContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    IfContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    IfContext.prototype.enterRule = function (listener) {
        if (listener.enterIf) {
            listener.enterIf(this);
        }
    };
    IfContext.prototype.exitRule = function (listener) {
        if (listener.exitIf) {
            listener.exitIf(this);
        }
    };
    // @Override
    IfContext.prototype.accept = function (visitor) {
        if (visitor.visitIf) {
            return visitor.visitIf(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return IfContext;
}(ExprContext));
exports.IfContext = IfContext;
var ApplicationContext = /** @class */ (function (_super) {
    __extends(ApplicationContext, _super);
    function ApplicationContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._args = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ApplicationContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    ApplicationContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    ApplicationContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    ApplicationContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    ApplicationContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    ApplicationContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    ApplicationContext.prototype.enterRule = function (listener) {
        if (listener.enterApplication) {
            listener.enterApplication(this);
        }
    };
    ApplicationContext.prototype.exitRule = function (listener) {
        if (listener.exitApplication) {
            listener.exitApplication(this);
        }
    };
    // @Override
    ApplicationContext.prototype.accept = function (visitor) {
        if (visitor.visitApplication) {
            return visitor.visitApplication(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ApplicationContext;
}(ExprContext));
exports.ApplicationContext = ApplicationContext;
var DerefContext = /** @class */ (function (_super) {
    __extends(DerefContext, _super);
    function DerefContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    DerefContext.prototype.Surrogate_id_SYMB_23 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_23, 0);
    };
    DerefContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    DerefContext.prototype.enterRule = function (listener) {
        if (listener.enterDeref) {
            listener.enterDeref(this);
        }
    };
    DerefContext.prototype.exitRule = function (listener) {
        if (listener.exitDeref) {
            listener.exitDeref(this);
        }
    };
    // @Override
    DerefContext.prototype.accept = function (visitor) {
        if (visitor.visitDeref) {
            return visitor.visitDeref(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return DerefContext;
}(ExprContext));
exports.DerefContext = DerefContext;
var IsEmptyContext = /** @class */ (function (_super) {
    __extends(IsEmptyContext, _super);
    function IsEmptyContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    IsEmptyContext.prototype.Surrogate_id_SYMB_27 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_27, 0);
    };
    IsEmptyContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    IsEmptyContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    IsEmptyContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    IsEmptyContext.prototype.enterRule = function (listener) {
        if (listener.enterIsEmpty) {
            listener.enterIsEmpty(this);
        }
    };
    IsEmptyContext.prototype.exitRule = function (listener) {
        if (listener.exitIsEmpty) {
            listener.exitIsEmpty(this);
        }
    };
    // @Override
    IsEmptyContext.prototype.accept = function (visitor) {
        if (visitor.visitIsEmpty) {
            return visitor.visitIsEmpty(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return IsEmptyContext;
}(ExprContext));
exports.IsEmptyContext = IsEmptyContext;
var PanicContext = /** @class */ (function (_super) {
    __extends(PanicContext, _super);
    function PanicContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PanicContext.prototype.PANIC = function () {
        return this.getToken(stellaParser.PANIC, 0);
    };
    PanicContext.prototype.enterRule = function (listener) {
        if (listener.enterPanic) {
            listener.enterPanic(this);
        }
    };
    PanicContext.prototype.exitRule = function (listener) {
        if (listener.exitPanic) {
            listener.exitPanic(this);
        }
    };
    // @Override
    PanicContext.prototype.accept = function (visitor) {
        if (visitor.visitPanic) {
            return visitor.visitPanic(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PanicContext;
}(ExprContext));
exports.PanicContext = PanicContext;
var LessThanOrEqualContext = /** @class */ (function (_super) {
    __extends(LessThanOrEqualContext, _super);
    function LessThanOrEqualContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    LessThanOrEqualContext.prototype.Surrogate_id_SYMB_16 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_16, 0);
    };
    LessThanOrEqualContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    LessThanOrEqualContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    LessThanOrEqualContext.prototype.enterRule = function (listener) {
        if (listener.enterLessThanOrEqual) {
            listener.enterLessThanOrEqual(this);
        }
    };
    LessThanOrEqualContext.prototype.exitRule = function (listener) {
        if (listener.exitLessThanOrEqual) {
            listener.exitLessThanOrEqual(this);
        }
    };
    // @Override
    LessThanOrEqualContext.prototype.accept = function (visitor) {
        if (visitor.visitLessThanOrEqual) {
            return visitor.visitLessThanOrEqual(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return LessThanOrEqualContext;
}(ExprContext));
exports.LessThanOrEqualContext = LessThanOrEqualContext;
var SuccContext = /** @class */ (function (_super) {
    __extends(SuccContext, _super);
    function SuccContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    SuccContext.prototype.Surrogate_id_SYMB_57 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_57, 0);
    };
    SuccContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    SuccContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    SuccContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    SuccContext.prototype.enterRule = function (listener) {
        if (listener.enterSucc) {
            listener.enterSucc(this);
        }
    };
    SuccContext.prototype.exitRule = function (listener) {
        if (listener.exitSucc) {
            listener.exitSucc(this);
        }
    };
    // @Override
    SuccContext.prototype.accept = function (visitor) {
        if (visitor.visitSucc) {
            return visitor.visitSucc(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return SuccContext;
}(ExprContext));
exports.SuccContext = SuccContext;
var InlContext = /** @class */ (function (_super) {
    __extends(InlContext, _super);
    function InlContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    InlContext.prototype.Surrogate_id_SYMB_47 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_47, 0);
    };
    InlContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    InlContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    InlContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    InlContext.prototype.enterRule = function (listener) {
        if (listener.enterInl) {
            listener.enterInl(this);
        }
    };
    InlContext.prototype.exitRule = function (listener) {
        if (listener.exitInl) {
            listener.exitInl(this);
        }
    };
    // @Override
    InlContext.prototype.accept = function (visitor) {
        if (visitor.visitInl) {
            return visitor.visitInl(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return InlContext;
}(ExprContext));
exports.InlContext = InlContext;
var GreaterThanOrEqualContext = /** @class */ (function (_super) {
    __extends(GreaterThanOrEqualContext, _super);
    function GreaterThanOrEqualContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    GreaterThanOrEqualContext.prototype.Surrogate_id_SYMB_18 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_18, 0);
    };
    GreaterThanOrEqualContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    GreaterThanOrEqualContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    GreaterThanOrEqualContext.prototype.enterRule = function (listener) {
        if (listener.enterGreaterThanOrEqual) {
            listener.enterGreaterThanOrEqual(this);
        }
    };
    GreaterThanOrEqualContext.prototype.exitRule = function (listener) {
        if (listener.exitGreaterThanOrEqual) {
            listener.exitGreaterThanOrEqual(this);
        }
    };
    // @Override
    GreaterThanOrEqualContext.prototype.accept = function (visitor) {
        if (visitor.visitGreaterThanOrEqual) {
            return visitor.visitGreaterThanOrEqual(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return GreaterThanOrEqualContext;
}(ExprContext));
exports.GreaterThanOrEqualContext = GreaterThanOrEqualContext;
var InrContext = /** @class */ (function (_super) {
    __extends(InrContext, _super);
    function InrContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    InrContext.prototype.Surrogate_id_SYMB_49 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_49, 0);
    };
    InrContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    InrContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    InrContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    InrContext.prototype.enterRule = function (listener) {
        if (listener.enterInr) {
            listener.enterInr(this);
        }
    };
    InrContext.prototype.exitRule = function (listener) {
        if (listener.exitInr) {
            listener.exitInr(this);
        }
    };
    // @Override
    InrContext.prototype.accept = function (visitor) {
        if (visitor.visitInr) {
            return visitor.visitInr(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return InrContext;
}(ExprContext));
exports.InrContext = InrContext;
var MatchContext = /** @class */ (function (_super) {
    __extends(MatchContext, _super);
    function MatchContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._cases = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    MatchContext.prototype.Surrogate_id_SYMB_53 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_53, 0);
    };
    MatchContext.prototype.Surrogate_id_SYMB_4 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, 0);
    };
    MatchContext.prototype.Surrogate_id_SYMB_5 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, 0);
    };
    MatchContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    MatchContext.prototype.matchCase_list = function () {
        return this.getTypedRuleContexts(MatchCaseContext);
    };
    MatchContext.prototype.matchCase = function (i) {
        return this.getTypedRuleContext(MatchCaseContext, i);
    };
    MatchContext.prototype.Surrogate_id_SYMB_10_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_10);
    };
    MatchContext.prototype.Surrogate_id_SYMB_10 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_10, i);
    };
    MatchContext.prototype.enterRule = function (listener) {
        if (listener.enterMatch) {
            listener.enterMatch(this);
        }
    };
    MatchContext.prototype.exitRule = function (listener) {
        if (listener.exitMatch) {
            listener.exitMatch(this);
        }
    };
    // @Override
    MatchContext.prototype.accept = function (visitor) {
        if (visitor.visitMatch) {
            return visitor.visitMatch(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return MatchContext;
}(ExprContext));
exports.MatchContext = MatchContext;
var LogicNotContext = /** @class */ (function (_super) {
    __extends(LogicNotContext, _super);
    function LogicNotContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    LogicNotContext.prototype.Surrogate_id_SYMB_54 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_54, 0);
    };
    LogicNotContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    LogicNotContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    LogicNotContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    LogicNotContext.prototype.enterRule = function (listener) {
        if (listener.enterLogicNot) {
            listener.enterLogicNot(this);
        }
    };
    LogicNotContext.prototype.exitRule = function (listener) {
        if (listener.exitLogicNot) {
            listener.exitLogicNot(this);
        }
    };
    // @Override
    LogicNotContext.prototype.accept = function (visitor) {
        if (visitor.visitLogicNot) {
            return visitor.visitLogicNot(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return LogicNotContext;
}(ExprContext));
exports.LogicNotContext = LogicNotContext;
var ParenthesisedExprContext = /** @class */ (function (_super) {
    __extends(ParenthesisedExprContext, _super);
    function ParenthesisedExprContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ParenthesisedExprContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    ParenthesisedExprContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    ParenthesisedExprContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    ParenthesisedExprContext.prototype.enterRule = function (listener) {
        if (listener.enterParenthesisedExpr) {
            listener.enterParenthesisedExpr(this);
        }
    };
    ParenthesisedExprContext.prototype.exitRule = function (listener) {
        if (listener.exitParenthesisedExpr) {
            listener.exitParenthesisedExpr(this);
        }
    };
    // @Override
    ParenthesisedExprContext.prototype.accept = function (visitor) {
        if (visitor.visitParenthesisedExpr) {
            return visitor.visitParenthesisedExpr(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ParenthesisedExprContext;
}(ExprContext));
exports.ParenthesisedExprContext = ParenthesisedExprContext;
var TailContext = /** @class */ (function (_super) {
    __extends(TailContext, _super);
    function TailContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TailContext.prototype.Surrogate_id_SYMB_28 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_28, 0);
    };
    TailContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    TailContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    TailContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    TailContext.prototype.enterRule = function (listener) {
        if (listener.enterTail) {
            listener.enterTail(this);
        }
    };
    TailContext.prototype.exitRule = function (listener) {
        if (listener.exitTail) {
            listener.exitTail(this);
        }
    };
    // @Override
    TailContext.prototype.accept = function (visitor) {
        if (visitor.visitTail) {
            return visitor.visitTail(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TailContext;
}(ExprContext));
exports.TailContext = TailContext;
var RecordContext = /** @class */ (function (_super) {
    __extends(RecordContext, _super);
    function RecordContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._bindings = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    RecordContext.prototype.Surrogate_id_SYMB_4 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, 0);
    };
    RecordContext.prototype.Surrogate_id_SYMB_5 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, 0);
    };
    RecordContext.prototype.binding_list = function () {
        return this.getTypedRuleContexts(BindingContext);
    };
    RecordContext.prototype.binding = function (i) {
        return this.getTypedRuleContext(BindingContext, i);
    };
    RecordContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    RecordContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    RecordContext.prototype.enterRule = function (listener) {
        if (listener.enterRecord) {
            listener.enterRecord(this);
        }
    };
    RecordContext.prototype.exitRule = function (listener) {
        if (listener.exitRecord) {
            listener.exitRecord(this);
        }
    };
    // @Override
    RecordContext.prototype.accept = function (visitor) {
        if (visitor.visitRecord) {
            return visitor.visitRecord(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return RecordContext;
}(ExprContext));
exports.RecordContext = RecordContext;
var LogicAndContext = /** @class */ (function (_super) {
    __extends(LogicAndContext, _super);
    function LogicAndContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    LogicAndContext.prototype.Surrogate_id_SYMB_35 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_35, 0);
    };
    LogicAndContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    LogicAndContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    LogicAndContext.prototype.enterRule = function (listener) {
        if (listener.enterLogicAnd) {
            listener.enterLogicAnd(this);
        }
    };
    LogicAndContext.prototype.exitRule = function (listener) {
        if (listener.exitLogicAnd) {
            listener.exitLogicAnd(this);
        }
    };
    // @Override
    LogicAndContext.prototype.accept = function (visitor) {
        if (visitor.visitLogicAnd) {
            return visitor.visitLogicAnd(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return LogicAndContext;
}(ExprContext));
exports.LogicAndContext = LogicAndContext;
var TypeApplicationContext = /** @class */ (function (_super) {
    __extends(TypeApplicationContext, _super);
    function TypeApplicationContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._types = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeApplicationContext.prototype.Surrogate_id_SYMB_13 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_13, 0);
    };
    TypeApplicationContext.prototype.Surrogate_id_SYMB_14 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_14, 0);
    };
    TypeApplicationContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    TypeApplicationContext.prototype.stellatype_list = function () {
        return this.getTypedRuleContexts(StellatypeContext);
    };
    TypeApplicationContext.prototype.stellatype = function (i) {
        return this.getTypedRuleContext(StellatypeContext, i);
    };
    TypeApplicationContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    TypeApplicationContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    TypeApplicationContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeApplication) {
            listener.enterTypeApplication(this);
        }
    };
    TypeApplicationContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeApplication) {
            listener.exitTypeApplication(this);
        }
    };
    // @Override
    TypeApplicationContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeApplication) {
            return visitor.visitTypeApplication(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeApplicationContext;
}(ExprContext));
exports.TypeApplicationContext = TypeApplicationContext;
var LetRecContext = /** @class */ (function (_super) {
    __extends(LetRecContext, _super);
    function LetRecContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._patternBindings = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    LetRecContext.prototype.Surrogate_id_SYMB_52 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_52, 0);
    };
    LetRecContext.prototype.Surrogate_id_SYMB_46 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_46, 0);
    };
    LetRecContext.prototype.patternBinding_list = function () {
        return this.getTypedRuleContexts(PatternBindingContext);
    };
    LetRecContext.prototype.patternBinding = function (i) {
        return this.getTypedRuleContext(PatternBindingContext, i);
    };
    LetRecContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    LetRecContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    LetRecContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    LetRecContext.prototype.enterRule = function (listener) {
        if (listener.enterLetRec) {
            listener.enterLetRec(this);
        }
    };
    LetRecContext.prototype.exitRule = function (listener) {
        if (listener.exitLetRec) {
            listener.exitLetRec(this);
        }
    };
    // @Override
    LetRecContext.prototype.accept = function (visitor) {
        if (visitor.visitLetRec) {
            return visitor.visitLetRec(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return LetRecContext;
}(ExprContext));
exports.LetRecContext = LetRecContext;
var LogicOrContext = /** @class */ (function (_super) {
    __extends(LogicOrContext, _super);
    function LogicOrContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    LogicOrContext.prototype.Surrogate_id_SYMB_55 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_55, 0);
    };
    LogicOrContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    LogicOrContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    LogicOrContext.prototype.enterRule = function (listener) {
        if (listener.enterLogicOr) {
            listener.enterLogicOr(this);
        }
    };
    LogicOrContext.prototype.exitRule = function (listener) {
        if (listener.exitLogicOr) {
            listener.exitLogicOr(this);
        }
    };
    // @Override
    LogicOrContext.prototype.accept = function (visitor) {
        if (visitor.visitLogicOr) {
            return visitor.visitLogicOr(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return LogicOrContext;
}(ExprContext));
exports.LogicOrContext = LogicOrContext;
var TryWithContext = /** @class */ (function (_super) {
    __extends(TryWithContext, _super);
    function TryWithContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TryWithContext.prototype.TRY = function () {
        return this.getToken(stellaParser.TRY, 0);
    };
    TryWithContext.prototype.Surrogate_id_SYMB_4_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_4);
    };
    TryWithContext.prototype.Surrogate_id_SYMB_4 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, i);
    };
    TryWithContext.prototype.Surrogate_id_SYMB_5_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_5);
    };
    TryWithContext.prototype.Surrogate_id_SYMB_5 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, i);
    };
    TryWithContext.prototype.Surrogate_id_SYMB_64 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_64, 0);
    };
    TryWithContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    TryWithContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    TryWithContext.prototype.enterRule = function (listener) {
        if (listener.enterTryWith) {
            listener.enterTryWith(this);
        }
    };
    TryWithContext.prototype.exitRule = function (listener) {
        if (listener.exitTryWith) {
            listener.exitTryWith(this);
        }
    };
    // @Override
    TryWithContext.prototype.accept = function (visitor) {
        if (visitor.visitTryWith) {
            return visitor.visitTryWith(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TryWithContext;
}(ExprContext));
exports.TryWithContext = TryWithContext;
var PredContext = /** @class */ (function (_super) {
    __extends(PredContext, _super);
    function PredContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PredContext.prototype.Surrogate_id_SYMB_29 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_29, 0);
    };
    PredContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    PredContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    PredContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    PredContext.prototype.enterRule = function (listener) {
        if (listener.enterPred) {
            listener.enterPred(this);
        }
    };
    PredContext.prototype.exitRule = function (listener) {
        if (listener.exitPred) {
            listener.exitPred(this);
        }
    };
    // @Override
    PredContext.prototype.accept = function (visitor) {
        if (visitor.visitPred) {
            return visitor.visitPred(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PredContext;
}(ExprContext));
exports.PredContext = PredContext;
var TypeAscContext = /** @class */ (function (_super) {
    __extends(TypeAscContext, _super);
    function TypeAscContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeAscContext.prototype.Surrogate_id_SYMB_36 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_36, 0);
    };
    TypeAscContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    TypeAscContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    TypeAscContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeAsc) {
            listener.enterTypeAsc(this);
        }
    };
    TypeAscContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeAsc) {
            listener.exitTypeAsc(this);
        }
    };
    // @Override
    TypeAscContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeAsc) {
            return visitor.visitTypeAsc(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeAscContext;
}(ExprContext));
exports.TypeAscContext = TypeAscContext;
var NatRecContext = /** @class */ (function (_super) {
    __extends(NatRecContext, _super);
    function NatRecContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    NatRecContext.prototype.Surrogate_id_SYMB_31 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_31, 0);
    };
    NatRecContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    NatRecContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    NatRecContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    NatRecContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    NatRecContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    NatRecContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    NatRecContext.prototype.enterRule = function (listener) {
        if (listener.enterNatRec) {
            listener.enterNatRec(this);
        }
    };
    NatRecContext.prototype.exitRule = function (listener) {
        if (listener.exitNatRec) {
            listener.exitNatRec(this);
        }
    };
    // @Override
    NatRecContext.prototype.accept = function (visitor) {
        if (visitor.visitNatRec) {
            return visitor.visitNatRec(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return NatRecContext;
}(ExprContext));
exports.NatRecContext = NatRecContext;
var UnfoldContext = /** @class */ (function (_super) {
    __extends(UnfoldContext, _super);
    function UnfoldContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    UnfoldContext.prototype.Surrogate_id_SYMB_62 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_62, 0);
    };
    UnfoldContext.prototype.Surrogate_id_SYMB_13 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_13, 0);
    };
    UnfoldContext.prototype.Surrogate_id_SYMB_14 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_14, 0);
    };
    UnfoldContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    UnfoldContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    UnfoldContext.prototype.enterRule = function (listener) {
        if (listener.enterUnfold) {
            listener.enterUnfold(this);
        }
    };
    UnfoldContext.prototype.exitRule = function (listener) {
        if (listener.exitUnfold) {
            listener.exitUnfold(this);
        }
    };
    // @Override
    UnfoldContext.prototype.accept = function (visitor) {
        if (visitor.visitUnfold) {
            return visitor.visitUnfold(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return UnfoldContext;
}(ExprContext));
exports.UnfoldContext = UnfoldContext;
var RefContext = /** @class */ (function (_super) {
    __extends(RefContext, _super);
    function RefContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    RefContext.prototype.REFERENCE = function () {
        return this.getToken(stellaParser.REFERENCE, 0);
    };
    RefContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    RefContext.prototype.enterRule = function (listener) {
        if (listener.enterRef) {
            listener.enterRef(this);
        }
    };
    RefContext.prototype.exitRule = function (listener) {
        if (listener.exitRef) {
            listener.exitRef(this);
        }
    };
    // @Override
    RefContext.prototype.accept = function (visitor) {
        if (visitor.visitRef) {
            return visitor.visitRef(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return RefContext;
}(ExprContext));
exports.RefContext = RefContext;
var DotTupleContext = /** @class */ (function (_super) {
    __extends(DotTupleContext, _super);
    function DotTupleContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    DotTupleContext.prototype.Surrogate_id_SYMB_25 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_25, 0);
    };
    DotTupleContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    DotTupleContext.prototype.INTEGER = function () {
        return this.getToken(stellaParser.INTEGER, 0);
    };
    DotTupleContext.prototype.enterRule = function (listener) {
        if (listener.enterDotTuple) {
            listener.enterDotTuple(this);
        }
    };
    DotTupleContext.prototype.exitRule = function (listener) {
        if (listener.exitDotTuple) {
            listener.exitDotTuple(this);
        }
    };
    // @Override
    DotTupleContext.prototype.accept = function (visitor) {
        if (visitor.visitDotTuple) {
            return visitor.visitDotTuple(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return DotTupleContext;
}(ExprContext));
exports.DotTupleContext = DotTupleContext;
var FixContext = /** @class */ (function (_super) {
    __extends(FixContext, _super);
    function FixContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    FixContext.prototype.Surrogate_id_SYMB_42 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_42, 0);
    };
    FixContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    FixContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    FixContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    FixContext.prototype.enterRule = function (listener) {
        if (listener.enterFix) {
            listener.enterFix(this);
        }
    };
    FixContext.prototype.exitRule = function (listener) {
        if (listener.exitFix) {
            listener.exitFix(this);
        }
    };
    // @Override
    FixContext.prototype.accept = function (visitor) {
        if (visitor.visitFix) {
            return visitor.visitFix(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return FixContext;
}(ExprContext));
exports.FixContext = FixContext;
var LetContext = /** @class */ (function (_super) {
    __extends(LetContext, _super);
    function LetContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._patternBindings = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    LetContext.prototype.Surrogate_id_SYMB_51 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_51, 0);
    };
    LetContext.prototype.Surrogate_id_SYMB_46 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_46, 0);
    };
    LetContext.prototype.patternBinding_list = function () {
        return this.getTypedRuleContexts(PatternBindingContext);
    };
    LetContext.prototype.patternBinding = function (i) {
        return this.getTypedRuleContext(PatternBindingContext, i);
    };
    LetContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    LetContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    LetContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    LetContext.prototype.enterRule = function (listener) {
        if (listener.enterLet) {
            listener.enterLet(this);
        }
    };
    LetContext.prototype.exitRule = function (listener) {
        if (listener.exitLet) {
            listener.exitLet(this);
        }
    };
    // @Override
    LetContext.prototype.accept = function (visitor) {
        if (visitor.visitLet) {
            return visitor.visitLet(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return LetContext;
}(ExprContext));
exports.LetContext = LetContext;
var AssignContext = /** @class */ (function (_super) {
    __extends(AssignContext, _super);
    function AssignContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    AssignContext.prototype.ASSIGN = function () {
        return this.getToken(stellaParser.ASSIGN, 0);
    };
    AssignContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    AssignContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    AssignContext.prototype.enterRule = function (listener) {
        if (listener.enterAssign) {
            listener.enterAssign(this);
        }
    };
    AssignContext.prototype.exitRule = function (listener) {
        if (listener.exitAssign) {
            listener.exitAssign(this);
        }
    };
    // @Override
    AssignContext.prototype.accept = function (visitor) {
        if (visitor.visitAssign) {
            return visitor.visitAssign(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return AssignContext;
}(ExprContext));
exports.AssignContext = AssignContext;
var TupleContext = /** @class */ (function (_super) {
    __extends(TupleContext, _super);
    function TupleContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._exprs = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TupleContext.prototype.Surrogate_id_SYMB_4 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, 0);
    };
    TupleContext.prototype.Surrogate_id_SYMB_5 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, 0);
    };
    TupleContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    TupleContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    TupleContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    TupleContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    TupleContext.prototype.enterRule = function (listener) {
        if (listener.enterTuple) {
            listener.enterTuple(this);
        }
    };
    TupleContext.prototype.exitRule = function (listener) {
        if (listener.exitTuple) {
            listener.exitTuple(this);
        }
    };
    // @Override
    TupleContext.prototype.accept = function (visitor) {
        if (visitor.visitTuple) {
            return visitor.visitTuple(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TupleContext;
}(ExprContext));
exports.TupleContext = TupleContext;
var ConsListContext = /** @class */ (function (_super) {
    __extends(ConsListContext, _super);
    function ConsListContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ConsListContext.prototype.Surrogate_id_SYMB_37 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_37, 0);
    };
    ConsListContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    ConsListContext.prototype.Surrogate_id_SYMB_0 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, 0);
    };
    ConsListContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    ConsListContext.prototype.expr_list = function () {
        return this.getTypedRuleContexts(ExprContext);
    };
    ConsListContext.prototype.expr = function (i) {
        return this.getTypedRuleContext(ExprContext, i);
    };
    ConsListContext.prototype.enterRule = function (listener) {
        if (listener.enterConsList) {
            listener.enterConsList(this);
        }
    };
    ConsListContext.prototype.exitRule = function (listener) {
        if (listener.exitConsList) {
            listener.exitConsList(this);
        }
    };
    // @Override
    ConsListContext.prototype.accept = function (visitor) {
        if (visitor.visitConsList) {
            return visitor.visitConsList(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ConsListContext;
}(ExprContext));
exports.ConsListContext = ConsListContext;
var PatternBindingContext = /** @class */ (function (_super) {
    __extends(PatternBindingContext, _super);
    function PatternBindingContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    PatternBindingContext.prototype.Surrogate_id_SYMB_6 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_6, 0);
    };
    PatternBindingContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    PatternBindingContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    Object.defineProperty(PatternBindingContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_patternBinding;
        },
        enumerable: false,
        configurable: true
    });
    PatternBindingContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternBinding) {
            listener.enterPatternBinding(this);
        }
    };
    PatternBindingContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternBinding) {
            listener.exitPatternBinding(this);
        }
    };
    // @Override
    PatternBindingContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternBinding) {
            return visitor.visitPatternBinding(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternBindingContext;
}(antlr4_1.ParserRuleContext));
exports.PatternBindingContext = PatternBindingContext;
var BindingContext = /** @class */ (function (_super) {
    __extends(BindingContext, _super);
    function BindingContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    BindingContext.prototype.Surrogate_id_SYMB_6 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_6, 0);
    };
    BindingContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    BindingContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    Object.defineProperty(BindingContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_binding;
        },
        enumerable: false,
        configurable: true
    });
    BindingContext.prototype.enterRule = function (listener) {
        if (listener.enterBinding) {
            listener.enterBinding(this);
        }
    };
    BindingContext.prototype.exitRule = function (listener) {
        if (listener.exitBinding) {
            listener.exitBinding(this);
        }
    };
    // @Override
    BindingContext.prototype.accept = function (visitor) {
        if (visitor.visitBinding) {
            return visitor.visitBinding(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return BindingContext;
}(antlr4_1.ParserRuleContext));
exports.BindingContext = BindingContext;
var MatchCaseContext = /** @class */ (function (_super) {
    __extends(MatchCaseContext, _super);
    function MatchCaseContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    MatchCaseContext.prototype.Surrogate_id_SYMB_9 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_9, 0);
    };
    MatchCaseContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    MatchCaseContext.prototype.expr = function () {
        return this.getTypedRuleContext(ExprContext, 0);
    };
    Object.defineProperty(MatchCaseContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_matchCase;
        },
        enumerable: false,
        configurable: true
    });
    MatchCaseContext.prototype.enterRule = function (listener) {
        if (listener.enterMatchCase) {
            listener.enterMatchCase(this);
        }
    };
    MatchCaseContext.prototype.exitRule = function (listener) {
        if (listener.exitMatchCase) {
            listener.exitMatchCase(this);
        }
    };
    // @Override
    MatchCaseContext.prototype.accept = function (visitor) {
        if (visitor.visitMatchCase) {
            return visitor.visitMatchCase(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return MatchCaseContext;
}(antlr4_1.ParserRuleContext));
exports.MatchCaseContext = MatchCaseContext;
var PatternContext = /** @class */ (function (_super) {
    __extends(PatternContext, _super);
    function PatternContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    Object.defineProperty(PatternContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_pattern;
        },
        enumerable: false,
        configurable: true
    });
    PatternContext.prototype.copyFrom = function (ctx) {
        _super.prototype.copyFrom.call(this, ctx);
    };
    return PatternContext;
}(antlr4_1.ParserRuleContext));
exports.PatternContext = PatternContext;
var PatternConsContext = /** @class */ (function (_super) {
    __extends(PatternConsContext, _super);
    function PatternConsContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternConsContext.prototype.Surrogate_id_SYMB_37 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_37, 0);
    };
    PatternConsContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    PatternConsContext.prototype.Surrogate_id_SYMB_0 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, 0);
    };
    PatternConsContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    PatternConsContext.prototype.pattern_list = function () {
        return this.getTypedRuleContexts(PatternContext);
    };
    PatternConsContext.prototype.pattern = function (i) {
        return this.getTypedRuleContext(PatternContext, i);
    };
    PatternConsContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternCons) {
            listener.enterPatternCons(this);
        }
    };
    PatternConsContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternCons) {
            listener.exitPatternCons(this);
        }
    };
    // @Override
    PatternConsContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternCons) {
            return visitor.visitPatternCons(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternConsContext;
}(PatternContext));
exports.PatternConsContext = PatternConsContext;
var PatternTupleContext = /** @class */ (function (_super) {
    __extends(PatternTupleContext, _super);
    function PatternTupleContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._patterns = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternTupleContext.prototype.Surrogate_id_SYMB_4 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, 0);
    };
    PatternTupleContext.prototype.Surrogate_id_SYMB_5 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, 0);
    };
    PatternTupleContext.prototype.pattern_list = function () {
        return this.getTypedRuleContexts(PatternContext);
    };
    PatternTupleContext.prototype.pattern = function (i) {
        return this.getTypedRuleContext(PatternContext, i);
    };
    PatternTupleContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    PatternTupleContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    PatternTupleContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternTuple) {
            listener.enterPatternTuple(this);
        }
    };
    PatternTupleContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternTuple) {
            listener.exitPatternTuple(this);
        }
    };
    // @Override
    PatternTupleContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternTuple) {
            return visitor.visitPatternTuple(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternTupleContext;
}(PatternContext));
exports.PatternTupleContext = PatternTupleContext;
var PatternListContext = /** @class */ (function (_super) {
    __extends(PatternListContext, _super);
    function PatternListContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._patterns = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternListContext.prototype.Surrogate_id_SYMB_13 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_13, 0);
    };
    PatternListContext.prototype.Surrogate_id_SYMB_14 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_14, 0);
    };
    PatternListContext.prototype.pattern_list = function () {
        return this.getTypedRuleContexts(PatternContext);
    };
    PatternListContext.prototype.pattern = function (i) {
        return this.getTypedRuleContext(PatternContext, i);
    };
    PatternListContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    PatternListContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    PatternListContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternList) {
            listener.enterPatternList(this);
        }
    };
    PatternListContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternList) {
            listener.exitPatternList(this);
        }
    };
    // @Override
    PatternListContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternList) {
            return visitor.visitPatternList(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternListContext;
}(PatternContext));
exports.PatternListContext = PatternListContext;
var PatternRecordContext = /** @class */ (function (_super) {
    __extends(PatternRecordContext, _super);
    function PatternRecordContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._patterns = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternRecordContext.prototype.Surrogate_id_SYMB_4 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, 0);
    };
    PatternRecordContext.prototype.Surrogate_id_SYMB_5 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, 0);
    };
    PatternRecordContext.prototype.labelledPattern_list = function () {
        return this.getTypedRuleContexts(LabelledPatternContext);
    };
    PatternRecordContext.prototype.labelledPattern = function (i) {
        return this.getTypedRuleContext(LabelledPatternContext, i);
    };
    PatternRecordContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    PatternRecordContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    PatternRecordContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternRecord) {
            listener.enterPatternRecord(this);
        }
    };
    PatternRecordContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternRecord) {
            listener.exitPatternRecord(this);
        }
    };
    // @Override
    PatternRecordContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternRecord) {
            return visitor.visitPatternRecord(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternRecordContext;
}(PatternContext));
exports.PatternRecordContext = PatternRecordContext;
var PatternVariantContext = /** @class */ (function (_super) {
    __extends(PatternVariantContext, _super);
    function PatternVariantContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternVariantContext.prototype.Surrogate_id_SYMB_11 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_11, 0);
    };
    PatternVariantContext.prototype.Surrogate_id_SYMB_12 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_12, 0);
    };
    PatternVariantContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    PatternVariantContext.prototype.Surrogate_id_SYMB_6 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_6, 0);
    };
    PatternVariantContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    PatternVariantContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternVariant) {
            listener.enterPatternVariant(this);
        }
    };
    PatternVariantContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternVariant) {
            listener.exitPatternVariant(this);
        }
    };
    // @Override
    PatternVariantContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternVariant) {
            return visitor.visitPatternVariant(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternVariantContext;
}(PatternContext));
exports.PatternVariantContext = PatternVariantContext;
var PatternAscContext = /** @class */ (function (_super) {
    __extends(PatternAscContext, _super);
    function PatternAscContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternAscContext.prototype.Surrogate_id_SYMB_36 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_36, 0);
    };
    PatternAscContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    PatternAscContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    PatternAscContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternAsc) {
            listener.enterPatternAsc(this);
        }
    };
    PatternAscContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternAsc) {
            listener.exitPatternAsc(this);
        }
    };
    // @Override
    PatternAscContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternAsc) {
            return visitor.visitPatternAsc(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternAscContext;
}(PatternContext));
exports.PatternAscContext = PatternAscContext;
var PatternIntContext = /** @class */ (function (_super) {
    __extends(PatternIntContext, _super);
    function PatternIntContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternIntContext.prototype.INTEGER = function () {
        return this.getToken(stellaParser.INTEGER, 0);
    };
    PatternIntContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternInt) {
            listener.enterPatternInt(this);
        }
    };
    PatternIntContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternInt) {
            listener.exitPatternInt(this);
        }
    };
    // @Override
    PatternIntContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternInt) {
            return visitor.visitPatternInt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternIntContext;
}(PatternContext));
exports.PatternIntContext = PatternIntContext;
var PatternInrContext = /** @class */ (function (_super) {
    __extends(PatternInrContext, _super);
    function PatternInrContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternInrContext.prototype.Surrogate_id_SYMB_49 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_49, 0);
    };
    PatternInrContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    PatternInrContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    PatternInrContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    PatternInrContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternInr) {
            listener.enterPatternInr(this);
        }
    };
    PatternInrContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternInr) {
            listener.exitPatternInr(this);
        }
    };
    // @Override
    PatternInrContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternInr) {
            return visitor.visitPatternInr(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternInrContext;
}(PatternContext));
exports.PatternInrContext = PatternInrContext;
var PatternTrueContext = /** @class */ (function (_super) {
    __extends(PatternTrueContext, _super);
    function PatternTrueContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternTrueContext.prototype.Surrogate_id_SYMB_60 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_60, 0);
    };
    PatternTrueContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternTrue) {
            listener.enterPatternTrue(this);
        }
    };
    PatternTrueContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternTrue) {
            listener.exitPatternTrue(this);
        }
    };
    // @Override
    PatternTrueContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternTrue) {
            return visitor.visitPatternTrue(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternTrueContext;
}(PatternContext));
exports.PatternTrueContext = PatternTrueContext;
var PatternInlContext = /** @class */ (function (_super) {
    __extends(PatternInlContext, _super);
    function PatternInlContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternInlContext.prototype.Surrogate_id_SYMB_47 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_47, 0);
    };
    PatternInlContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    PatternInlContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    PatternInlContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    PatternInlContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternInl) {
            listener.enterPatternInl(this);
        }
    };
    PatternInlContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternInl) {
            listener.exitPatternInl(this);
        }
    };
    // @Override
    PatternInlContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternInl) {
            return visitor.visitPatternInl(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternInlContext;
}(PatternContext));
exports.PatternInlContext = PatternInlContext;
var PatternVarContext = /** @class */ (function (_super) {
    __extends(PatternVarContext, _super);
    function PatternVarContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternVarContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    PatternVarContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternVar) {
            listener.enterPatternVar(this);
        }
    };
    PatternVarContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternVar) {
            listener.exitPatternVar(this);
        }
    };
    // @Override
    PatternVarContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternVar) {
            return visitor.visitPatternVar(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternVarContext;
}(PatternContext));
exports.PatternVarContext = PatternVarContext;
var ParenthesisedPatternContext = /** @class */ (function (_super) {
    __extends(ParenthesisedPatternContext, _super);
    function ParenthesisedPatternContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    ParenthesisedPatternContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    ParenthesisedPatternContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    ParenthesisedPatternContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    ParenthesisedPatternContext.prototype.enterRule = function (listener) {
        if (listener.enterParenthesisedPattern) {
            listener.enterParenthesisedPattern(this);
        }
    };
    ParenthesisedPatternContext.prototype.exitRule = function (listener) {
        if (listener.exitParenthesisedPattern) {
            listener.exitParenthesisedPattern(this);
        }
    };
    // @Override
    ParenthesisedPatternContext.prototype.accept = function (visitor) {
        if (visitor.visitParenthesisedPattern) {
            return visitor.visitParenthesisedPattern(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return ParenthesisedPatternContext;
}(PatternContext));
exports.ParenthesisedPatternContext = ParenthesisedPatternContext;
var PatternSuccContext = /** @class */ (function (_super) {
    __extends(PatternSuccContext, _super);
    function PatternSuccContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternSuccContext.prototype.Surrogate_id_SYMB_57 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_57, 0);
    };
    PatternSuccContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    PatternSuccContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    PatternSuccContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    PatternSuccContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternSucc) {
            listener.enterPatternSucc(this);
        }
    };
    PatternSuccContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternSucc) {
            listener.exitPatternSucc(this);
        }
    };
    // @Override
    PatternSuccContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternSucc) {
            return visitor.visitPatternSucc(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternSuccContext;
}(PatternContext));
exports.PatternSuccContext = PatternSuccContext;
var PatternFalseContext = /** @class */ (function (_super) {
    __extends(PatternFalseContext, _super);
    function PatternFalseContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternFalseContext.prototype.Surrogate_id_SYMB_41 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_41, 0);
    };
    PatternFalseContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternFalse) {
            listener.enterPatternFalse(this);
        }
    };
    PatternFalseContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternFalse) {
            listener.exitPatternFalse(this);
        }
    };
    // @Override
    PatternFalseContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternFalse) {
            return visitor.visitPatternFalse(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternFalseContext;
}(PatternContext));
exports.PatternFalseContext = PatternFalseContext;
var PatternUnitContext = /** @class */ (function (_super) {
    __extends(PatternUnitContext, _super);
    function PatternUnitContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternUnitContext.prototype.Surrogate_id_SYMB_63 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_63, 0);
    };
    PatternUnitContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternUnit) {
            listener.enterPatternUnit(this);
        }
    };
    PatternUnitContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternUnit) {
            listener.exitPatternUnit(this);
        }
    };
    // @Override
    PatternUnitContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternUnit) {
            return visitor.visitPatternUnit(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternUnitContext;
}(PatternContext));
exports.PatternUnitContext = PatternUnitContext;
var PatternCastAsContext = /** @class */ (function (_super) {
    __extends(PatternCastAsContext, _super);
    function PatternCastAsContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    PatternCastAsContext.prototype.CAST = function () {
        return this.getToken(stellaParser.CAST, 0);
    };
    PatternCastAsContext.prototype.Surrogate_id_SYMB_36 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_36, 0);
    };
    PatternCastAsContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    PatternCastAsContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    PatternCastAsContext.prototype.enterRule = function (listener) {
        if (listener.enterPatternCastAs) {
            listener.enterPatternCastAs(this);
        }
    };
    PatternCastAsContext.prototype.exitRule = function (listener) {
        if (listener.exitPatternCastAs) {
            listener.exitPatternCastAs(this);
        }
    };
    // @Override
    PatternCastAsContext.prototype.accept = function (visitor) {
        if (visitor.visitPatternCastAs) {
            return visitor.visitPatternCastAs(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return PatternCastAsContext;
}(PatternContext));
exports.PatternCastAsContext = PatternCastAsContext;
var LabelledPatternContext = /** @class */ (function (_super) {
    __extends(LabelledPatternContext, _super);
    function LabelledPatternContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    LabelledPatternContext.prototype.Surrogate_id_SYMB_6 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_6, 0);
    };
    LabelledPatternContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    LabelledPatternContext.prototype.pattern = function () {
        return this.getTypedRuleContext(PatternContext, 0);
    };
    Object.defineProperty(LabelledPatternContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_labelledPattern;
        },
        enumerable: false,
        configurable: true
    });
    LabelledPatternContext.prototype.enterRule = function (listener) {
        if (listener.enterLabelledPattern) {
            listener.enterLabelledPattern(this);
        }
    };
    LabelledPatternContext.prototype.exitRule = function (listener) {
        if (listener.exitLabelledPattern) {
            listener.exitLabelledPattern(this);
        }
    };
    // @Override
    LabelledPatternContext.prototype.accept = function (visitor) {
        if (visitor.visitLabelledPattern) {
            return visitor.visitLabelledPattern(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return LabelledPatternContext;
}(antlr4_1.ParserRuleContext));
exports.LabelledPatternContext = LabelledPatternContext;
var StellatypeContext = /** @class */ (function (_super) {
    __extends(StellatypeContext, _super);
    function StellatypeContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    Object.defineProperty(StellatypeContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_stellatype;
        },
        enumerable: false,
        configurable: true
    });
    StellatypeContext.prototype.copyFrom = function (ctx) {
        _super.prototype.copyFrom.call(this, ctx);
    };
    return StellatypeContext;
}(antlr4_1.ParserRuleContext));
exports.StellatypeContext = StellatypeContext;
var TypeTupleContext = /** @class */ (function (_super) {
    __extends(TypeTupleContext, _super);
    function TypeTupleContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._types = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeTupleContext.prototype.Surrogate_id_SYMB_4 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, 0);
    };
    TypeTupleContext.prototype.Surrogate_id_SYMB_5 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, 0);
    };
    TypeTupleContext.prototype.stellatype_list = function () {
        return this.getTypedRuleContexts(StellatypeContext);
    };
    TypeTupleContext.prototype.stellatype = function (i) {
        return this.getTypedRuleContext(StellatypeContext, i);
    };
    TypeTupleContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    TypeTupleContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    TypeTupleContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeTuple) {
            listener.enterTypeTuple(this);
        }
    };
    TypeTupleContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeTuple) {
            listener.exitTypeTuple(this);
        }
    };
    // @Override
    TypeTupleContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeTuple) {
            return visitor.visitTypeTuple(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeTupleContext;
}(StellatypeContext));
exports.TypeTupleContext = TypeTupleContext;
var TypeTopContext = /** @class */ (function (_super) {
    __extends(TypeTopContext, _super);
    function TypeTopContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeTopContext.prototype.TOP_TYPE = function () {
        return this.getToken(stellaParser.TOP_TYPE, 0);
    };
    TypeTopContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeTop) {
            listener.enterTypeTop(this);
        }
    };
    TypeTopContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeTop) {
            listener.exitTypeTop(this);
        }
    };
    // @Override
    TypeTopContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeTop) {
            return visitor.visitTypeTop(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeTopContext;
}(StellatypeContext));
exports.TypeTopContext = TypeTopContext;
var TypeBoolContext = /** @class */ (function (_super) {
    __extends(TypeBoolContext, _super);
    function TypeBoolContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeBoolContext.prototype.Surrogate_id_SYMB_32 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_32, 0);
    };
    TypeBoolContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeBool) {
            listener.enterTypeBool(this);
        }
    };
    TypeBoolContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeBool) {
            listener.exitTypeBool(this);
        }
    };
    // @Override
    TypeBoolContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeBool) {
            return visitor.visitTypeBool(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeBoolContext;
}(StellatypeContext));
exports.TypeBoolContext = TypeBoolContext;
var TypeRefContext = /** @class */ (function (_super) {
    __extends(TypeRefContext, _super);
    function TypeRefContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeRefContext.prototype.REF_TYPE = function () {
        return this.getToken(stellaParser.REF_TYPE, 0);
    };
    TypeRefContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    TypeRefContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeRef) {
            listener.enterTypeRef(this);
        }
    };
    TypeRefContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeRef) {
            listener.exitTypeRef(this);
        }
    };
    // @Override
    TypeRefContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeRef) {
            return visitor.visitTypeRef(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeRefContext;
}(StellatypeContext));
exports.TypeRefContext = TypeRefContext;
var TypeRecContext = /** @class */ (function (_super) {
    __extends(TypeRecContext, _super);
    function TypeRecContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeRecContext.prototype.Surrogate_id_SYMB_65 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_65, 0);
    };
    TypeRecContext.prototype.Surrogate_id_SYMB_25 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_25, 0);
    };
    TypeRecContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    TypeRecContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    TypeRecContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeRec) {
            listener.enterTypeRec(this);
        }
    };
    TypeRecContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeRec) {
            listener.exitTypeRec(this);
        }
    };
    // @Override
    TypeRecContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeRec) {
            return visitor.visitTypeRec(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeRecContext;
}(StellatypeContext));
exports.TypeRecContext = TypeRecContext;
var TypeAutoContext = /** @class */ (function (_super) {
    __extends(TypeAutoContext, _super);
    function TypeAutoContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeAutoContext.prototype.AUTO_TYPE = function () {
        return this.getToken(stellaParser.AUTO_TYPE, 0);
    };
    TypeAutoContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeAuto) {
            listener.enterTypeAuto(this);
        }
    };
    TypeAutoContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeAuto) {
            listener.exitTypeAuto(this);
        }
    };
    // @Override
    TypeAutoContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeAuto) {
            return visitor.visitTypeAuto(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeAutoContext;
}(StellatypeContext));
exports.TypeAutoContext = TypeAutoContext;
var TypeSumContext = /** @class */ (function (_super) {
    __extends(TypeSumContext, _super);
    function TypeSumContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeSumContext.prototype.Surrogate_id_SYMB_21 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_21, 0);
    };
    TypeSumContext.prototype.stellatype_list = function () {
        return this.getTypedRuleContexts(StellatypeContext);
    };
    TypeSumContext.prototype.stellatype = function (i) {
        return this.getTypedRuleContext(StellatypeContext, i);
    };
    TypeSumContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeSum) {
            listener.enterTypeSum(this);
        }
    };
    TypeSumContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeSum) {
            listener.exitTypeSum(this);
        }
    };
    // @Override
    TypeSumContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeSum) {
            return visitor.visitTypeSum(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeSumContext;
}(StellatypeContext));
exports.TypeSumContext = TypeSumContext;
var TypeVarContext = /** @class */ (function (_super) {
    __extends(TypeVarContext, _super);
    function TypeVarContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeVarContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    TypeVarContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeVar) {
            listener.enterTypeVar(this);
        }
    };
    TypeVarContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeVar) {
            listener.exitTypeVar(this);
        }
    };
    // @Override
    TypeVarContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeVar) {
            return visitor.visitTypeVar(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeVarContext;
}(StellatypeContext));
exports.TypeVarContext = TypeVarContext;
var TypeVariantContext = /** @class */ (function (_super) {
    __extends(TypeVariantContext, _super);
    function TypeVariantContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._fieldTypes = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeVariantContext.prototype.Surrogate_id_SYMB_11 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_11, 0);
    };
    TypeVariantContext.prototype.Surrogate_id_SYMB_12 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_12, 0);
    };
    TypeVariantContext.prototype.variantFieldType_list = function () {
        return this.getTypedRuleContexts(VariantFieldTypeContext);
    };
    TypeVariantContext.prototype.variantFieldType = function (i) {
        return this.getTypedRuleContext(VariantFieldTypeContext, i);
    };
    TypeVariantContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    TypeVariantContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    TypeVariantContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeVariant) {
            listener.enterTypeVariant(this);
        }
    };
    TypeVariantContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeVariant) {
            listener.exitTypeVariant(this);
        }
    };
    // @Override
    TypeVariantContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeVariant) {
            return visitor.visitTypeVariant(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeVariantContext;
}(StellatypeContext));
exports.TypeVariantContext = TypeVariantContext;
var TypeUnitContext = /** @class */ (function (_super) {
    __extends(TypeUnitContext, _super);
    function TypeUnitContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeUnitContext.prototype.Surrogate_id_SYMB_34 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_34, 0);
    };
    TypeUnitContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeUnit) {
            listener.enterTypeUnit(this);
        }
    };
    TypeUnitContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeUnit) {
            listener.exitTypeUnit(this);
        }
    };
    // @Override
    TypeUnitContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeUnit) {
            return visitor.visitTypeUnit(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeUnitContext;
}(StellatypeContext));
exports.TypeUnitContext = TypeUnitContext;
var TypeNatContext = /** @class */ (function (_super) {
    __extends(TypeNatContext, _super);
    function TypeNatContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeNatContext.prototype.Surrogate_id_SYMB_33 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_33, 0);
    };
    TypeNatContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeNat) {
            listener.enterTypeNat(this);
        }
    };
    TypeNatContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeNat) {
            listener.exitTypeNat(this);
        }
    };
    // @Override
    TypeNatContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeNat) {
            return visitor.visitTypeNat(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeNatContext;
}(StellatypeContext));
exports.TypeNatContext = TypeNatContext;
var TypeBottomContext = /** @class */ (function (_super) {
    __extends(TypeBottomContext, _super);
    function TypeBottomContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeBottomContext.prototype.BOTTOM_TYPE = function () {
        return this.getToken(stellaParser.BOTTOM_TYPE, 0);
    };
    TypeBottomContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeBottom) {
            listener.enterTypeBottom(this);
        }
    };
    TypeBottomContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeBottom) {
            listener.exitTypeBottom(this);
        }
    };
    // @Override
    TypeBottomContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeBottom) {
            return visitor.visitTypeBottom(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeBottomContext;
}(StellatypeContext));
exports.TypeBottomContext = TypeBottomContext;
var TypeParensContext = /** @class */ (function (_super) {
    __extends(TypeParensContext, _super);
    function TypeParensContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeParensContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    TypeParensContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    TypeParensContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    TypeParensContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeParens) {
            listener.enterTypeParens(this);
        }
    };
    TypeParensContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeParens) {
            listener.exitTypeParens(this);
        }
    };
    // @Override
    TypeParensContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeParens) {
            return visitor.visitTypeParens(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeParensContext;
}(StellatypeContext));
exports.TypeParensContext = TypeParensContext;
var TypeFunContext = /** @class */ (function (_super) {
    __extends(TypeFunContext, _super);
    function TypeFunContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._paramTypes = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeFunContext.prototype.Surrogate_id_SYMB_43 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_43, 0);
    };
    TypeFunContext.prototype.Surrogate_id_SYMB_2 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_2, 0);
    };
    TypeFunContext.prototype.Surrogate_id_SYMB_3 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_3, 0);
    };
    TypeFunContext.prototype.Surrogate_id_SYMB_8 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_8, 0);
    };
    TypeFunContext.prototype.stellatype_list = function () {
        return this.getTypedRuleContexts(StellatypeContext);
    };
    TypeFunContext.prototype.stellatype = function (i) {
        return this.getTypedRuleContext(StellatypeContext, i);
    };
    TypeFunContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    TypeFunContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    TypeFunContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeFun) {
            listener.enterTypeFun(this);
        }
    };
    TypeFunContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeFun) {
            listener.exitTypeFun(this);
        }
    };
    // @Override
    TypeFunContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeFun) {
            return visitor.visitTypeFun(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeFunContext;
}(StellatypeContext));
exports.TypeFunContext = TypeFunContext;
var TypeForAllContext = /** @class */ (function (_super) {
    __extends(TypeForAllContext, _super);
    function TypeForAllContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._types = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeForAllContext.prototype.FORALL = function () {
        return this.getToken(stellaParser.FORALL, 0);
    };
    TypeForAllContext.prototype.Surrogate_id_SYMB_25 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_25, 0);
    };
    TypeForAllContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    TypeForAllContext.prototype.StellaIdent_list = function () {
        return this.getTokens(stellaParser.StellaIdent);
    };
    TypeForAllContext.prototype.StellaIdent = function (i) {
        return this.getToken(stellaParser.StellaIdent, i);
    };
    TypeForAllContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeForAll) {
            listener.enterTypeForAll(this);
        }
    };
    TypeForAllContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeForAll) {
            listener.exitTypeForAll(this);
        }
    };
    // @Override
    TypeForAllContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeForAll) {
            return visitor.visitTypeForAll(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeForAllContext;
}(StellatypeContext));
exports.TypeForAllContext = TypeForAllContext;
var TypeRecordContext = /** @class */ (function (_super) {
    __extends(TypeRecordContext, _super);
    function TypeRecordContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _this._fieldTypes = [];
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeRecordContext.prototype.Surrogate_id_SYMB_4 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_4, 0);
    };
    TypeRecordContext.prototype.Surrogate_id_SYMB_5 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_5, 0);
    };
    TypeRecordContext.prototype.recordFieldType_list = function () {
        return this.getTypedRuleContexts(RecordFieldTypeContext);
    };
    TypeRecordContext.prototype.recordFieldType = function (i) {
        return this.getTypedRuleContext(RecordFieldTypeContext, i);
    };
    TypeRecordContext.prototype.Surrogate_id_SYMB_0_list = function () {
        return this.getTokens(stellaParser.Surrogate_id_SYMB_0);
    };
    TypeRecordContext.prototype.Surrogate_id_SYMB_0 = function (i) {
        return this.getToken(stellaParser.Surrogate_id_SYMB_0, i);
    };
    TypeRecordContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeRecord) {
            listener.enterTypeRecord(this);
        }
    };
    TypeRecordContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeRecord) {
            listener.exitTypeRecord(this);
        }
    };
    // @Override
    TypeRecordContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeRecord) {
            return visitor.visitTypeRecord(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeRecordContext;
}(StellatypeContext));
exports.TypeRecordContext = TypeRecordContext;
var TypeListContext = /** @class */ (function (_super) {
    __extends(TypeListContext, _super);
    function TypeListContext(parser, ctx) {
        var _this = _super.call(this, parser, ctx.parentCtx, ctx.invokingState) || this;
        _super.prototype.copyFrom.call(_this, ctx);
        return _this;
    }
    TypeListContext.prototype.Surrogate_id_SYMB_13 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_13, 0);
    };
    TypeListContext.prototype.Surrogate_id_SYMB_14 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_14, 0);
    };
    TypeListContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    TypeListContext.prototype.enterRule = function (listener) {
        if (listener.enterTypeList) {
            listener.enterTypeList(this);
        }
    };
    TypeListContext.prototype.exitRule = function (listener) {
        if (listener.exitTypeList) {
            listener.exitTypeList(this);
        }
    };
    // @Override
    TypeListContext.prototype.accept = function (visitor) {
        if (visitor.visitTypeList) {
            return visitor.visitTypeList(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return TypeListContext;
}(StellatypeContext));
exports.TypeListContext = TypeListContext;
var RecordFieldTypeContext = /** @class */ (function (_super) {
    __extends(RecordFieldTypeContext, _super);
    function RecordFieldTypeContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    RecordFieldTypeContext.prototype.Surrogate_id_SYMB_7 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_7, 0);
    };
    RecordFieldTypeContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    RecordFieldTypeContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    Object.defineProperty(RecordFieldTypeContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_recordFieldType;
        },
        enumerable: false,
        configurable: true
    });
    RecordFieldTypeContext.prototype.enterRule = function (listener) {
        if (listener.enterRecordFieldType) {
            listener.enterRecordFieldType(this);
        }
    };
    RecordFieldTypeContext.prototype.exitRule = function (listener) {
        if (listener.exitRecordFieldType) {
            listener.exitRecordFieldType(this);
        }
    };
    // @Override
    RecordFieldTypeContext.prototype.accept = function (visitor) {
        if (visitor.visitRecordFieldType) {
            return visitor.visitRecordFieldType(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return RecordFieldTypeContext;
}(antlr4_1.ParserRuleContext));
exports.RecordFieldTypeContext = RecordFieldTypeContext;
var VariantFieldTypeContext = /** @class */ (function (_super) {
    __extends(VariantFieldTypeContext, _super);
    function VariantFieldTypeContext(parser, parent, invokingState) {
        var _this = _super.call(this, parent, invokingState) || this;
        _this.parser = parser;
        return _this;
    }
    VariantFieldTypeContext.prototype.StellaIdent = function () {
        return this.getToken(stellaParser.StellaIdent, 0);
    };
    VariantFieldTypeContext.prototype.Surrogate_id_SYMB_7 = function () {
        return this.getToken(stellaParser.Surrogate_id_SYMB_7, 0);
    };
    VariantFieldTypeContext.prototype.stellatype = function () {
        return this.getTypedRuleContext(StellatypeContext, 0);
    };
    Object.defineProperty(VariantFieldTypeContext.prototype, "ruleIndex", {
        get: function () {
            return stellaParser.RULE_variantFieldType;
        },
        enumerable: false,
        configurable: true
    });
    VariantFieldTypeContext.prototype.enterRule = function (listener) {
        if (listener.enterVariantFieldType) {
            listener.enterVariantFieldType(this);
        }
    };
    VariantFieldTypeContext.prototype.exitRule = function (listener) {
        if (listener.exitVariantFieldType) {
            listener.exitVariantFieldType(this);
        }
    };
    // @Override
    VariantFieldTypeContext.prototype.accept = function (visitor) {
        if (visitor.visitVariantFieldType) {
            return visitor.visitVariantFieldType(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    };
    return VariantFieldTypeContext;
}(antlr4_1.ParserRuleContext));
exports.VariantFieldTypeContext = VariantFieldTypeContext;
