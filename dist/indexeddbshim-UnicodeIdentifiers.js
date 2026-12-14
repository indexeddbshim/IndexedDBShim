/*! indexeddbshim - v19.0.10 - 12/14/2026 */

(function (factory) {
  typeof define === 'function' && define.amd ? define(factory) :
  factory();
})((function () { 'use strict';

  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _assertThisInitialized(e) {
    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
  }
  function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
      var i = n[a](c),
        u = i.value;
    } catch (n) {
      return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
  }
  function _asyncToGenerator(n) {
    return function () {
      var t = this,
        e = arguments;
      return new Promise(function (r, o) {
        var a = n.apply(t, e);
        function _next(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
        }
        function _throw(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
        }
        _next(void 0);
      });
    };
  }
  function _callSuper(e, c, p) {
    return c = _getPrototypeOf(c), _possibleConstructorReturn(e, _isNativeReflectConstruct() ? Reflect.construct(c, p || [], _getPrototypeOf(e).constructor) : c.apply(e, p));
  }
  function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties(r, t) {
    for (var o = 0; o < t.length; o++) {
      var i = t[o];
      i.enumerable = i.enumerable || false, i.configurable = true, "value" in i && (i.writable = true), Object.defineProperty(r, _toPropertyKey(i.key), i);
    }
  }
  function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
      writable: false
    }), e;
  }
  function _createForOfIteratorHelper(e, t) {
    var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
    if (!n) {
      if (Array.isArray(e) || (n = _unsupportedIterableToArray(e)) || t) {
        n && (e = n);
        var o = 0,
          F = function () {};
        return {
          s: F,
          n: function () {
            return o >= e.length ? {
              done: true
            } : {
              done: false,
              value: e[o++]
            };
          },
          e: function (r) {
            throw r;
          },
          f: F
        };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var a,
      i,
      u = true;
    return {
      s: function () {
        n = n.call(e);
      },
      n: function () {
        u = true;
        var r = n.next();
        return r.done ? {
          done: true
        } : {
          value: r.value,
          done: u = false
        };
      },
      e: function (r) {
        a = true, i = r;
      },
      f: function () {
        try {
          if (!u && null != n.return) {
            var r = n.return();
            if (Object(r) !== r) throw TypeError("iterator result is not an object");
          }
        } finally {
          if (a) throw i;
        }
      }
    };
  }
  function _defineAccessor(e, r, n, t) {
    var c = {
      configurable: true,
      enumerable: true
    };
    return c[e] = t, Object.defineProperty(r, n, c);
  }
  function _defineProperty(r, t, o) {
    return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, {
      value: o,
      enumerable: true,
      configurable: true,
      writable: true
    }) : r[t] = o, r;
  }
  function _getPrototypeOf(t) {
    return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
      return t.__proto__ || Object.getPrototypeOf(t);
    }, _getPrototypeOf(t);
  }
  function _inherits(t, r) {
    if ("function" != typeof r && null !== r) throw new TypeError("Super expression must either be null or a function");
    t.prototype = Object.create(r && r.prototype, {
      constructor: {
        value: t,
        writable: true,
        configurable: true
      }
    }), Object.defineProperty(t, "prototype", {
      writable: false
    }), r && _setPrototypeOf(t, r);
  }
  function _isNativeReflectConstruct() {
    try {
      var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
    } catch (t) {}
    return (_isNativeReflectConstruct = function () {
      return !!t;
    })();
  }
  function _iterableToArray(r) {
    var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
    if (null != e) {
      for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value);
      return o;
    }
  }
  function _iterableToArrayLimit(r, t) {
    var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
    if (null != e) {
      var l,
        n,
        i,
        a,
        u = [],
        o = true,
        f = false;
      try {
        if (i = (e = e.call(r)).next, 0 === t) {
          if (Object(e) !== e) return;
          o = !1;
        } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0);
      } catch (r) {
        f = true, n = r;
      } finally {
        try {
          if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return;
        } finally {
          if (f) throw n;
        }
      }
      return u;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(r) {
    for (var t = 1; t < arguments.length; t++) {
      var o = null != arguments[t] ? arguments[t] : {};
      t % 2 ? ownKeys(Object(o), true).forEach(function (t) {
        _defineProperty(r, t, o[t]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) {
        Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e));
      });
    }
    return r;
  }
  function _possibleConstructorReturn(t, e) {
    if (e && ("object" == typeof e || "function" == typeof e)) return e;
    if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized(t);
  }
  function _regenerator() {
    /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
    var r,
      e,
      o = "function" == typeof Symbol ? Symbol : {},
      n = o.iterator || "@@iterator",
      a = o.toStringTag || "@@toStringTag";
    function i(o, n, a, i) {
      var u = n && n.prototype instanceof Generator ? n : Generator,
        f = Object.create(u.prototype);
      return _regeneratorDefine(f, "_invoke", function (t, o, n) {
        var a,
          i,
          u,
          f = 0,
          p = n || [],
          y = false,
          G = {
            p: 0,
            n: 0,
            v: r,
            a: l,
            f: l.bind(r, 4),
            d: function (t, e) {
              return a = t, i = 0, u = r, G.n = e, c;
            }
          };
        function l(t, o) {
          for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) {
            var n,
              a = p[e],
              l = G.p,
              F = a[2];
            t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0));
          }
          if (n || t > 1) return c;
          throw y = true, o;
        }
        return function (n, p, F) {
          if (f > 1) throw TypeError("Generator is already running");
          for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) {
            a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u);
            try {
              if (f = 2, a) {
                if (i || (n = "next"), e = a[n]) {
                  if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object");
                  if (!e.done) return e;
                  u = e.value, i < 2 && (i = 0);
                } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1);
                a = r;
              } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break;
            } catch (t) {
              a = r, i = 1, u = t;
            } finally {
              f = 1;
            }
          }
          return {
            value: e,
            done: y
          };
        };
      }(o, a, i), true), f;
    }
    var c = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    e = Object.getPrototypeOf;
    var u = [][n] ? e(e([][n]())) : (_regeneratorDefine(e = {}, n, function () {
        return this;
      }), e),
      f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u);
    function p(r) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine(f), _regeneratorDefine(f, a, "Generator"), _regeneratorDefine(f, n, function () {
      return this;
    }), _regeneratorDefine(f, "toString", function () {
      return "[object Generator]";
    }), (_regenerator = function () {
      return {
        w: i,
        m: p
      };
    })();
  }
  function _regeneratorDefine(e, r, n, t) {
    var i = Object.defineProperty;
    try {
      i({}, "", {});
    } catch (e) {
      i = 0;
    }
    _regeneratorDefine = function (e, r, n, t) {
      function o(r, n) {
        _regeneratorDefine(e, r, function (e) {
          return this._invoke(r, n, e);
        });
      }
      r ? i ? i(e, r, {
        value: n,
        enumerable: !t,
        configurable: !t,
        writable: !t
      }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine(e, r, n, t);
  }
  function _setPrototypeOf(t, e) {
    return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
      return t.__proto__ = e, t;
    }, _setPrototypeOf(t, e);
  }
  function _slicedToArray(e, i) {
    return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest();
  }
  function _taggedTemplateLiteral(e, t) {
    return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, {
      raw: {
        value: Object.freeze(t)
      }
    }));
  }
  function _toConsumableArray(t) {
    var m = _iterableToArray(t);
    return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread();
  }
  function _toPrimitive(t, e) {
    if ("object" != typeof t && "function" != typeof t || !t) return t;
    for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
    throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
  }
  function _toPropertyKey(r) {
    var o = _toPrimitive(r, "string");
    return "symbol" == typeof o ? o : o + "";
  }
  function _typeof(o) {
    "@babel/helpers - typeof";

    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
      return typeof o;
    } : function (o) {
      return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
  }
  function _unsupportedIterableToArray(t, e) {
    if (t) {
      if ("string" == typeof t) return _arrayLikeToArray(t, e);
      var o = {}.toString.call(t).slice(8, -1);
      return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0;
    }
  }

  var _templateObject$1, _templateObject2$1;
  // ID_Start (includes Other_ID_Start)
  var UnicodeIDStart = String.raw(_templateObject$1 || (_templateObject$1 = _taggedTemplateLiteral(["(?:[$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF30-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC03-\uDC37\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDF00-\uDF19]|\uD806[\uDCA0-\uDCDF\uDCFF\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50\uDF93-\uDF9F\uDFE0]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00\uDC01]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1]|\uD87E[\uDC00-\uDE1D])"], ["(?:[$A-Z_a-z\\xAA\\xB5\\xBA\\xC0-\\xD6\\xD8-\\xF6\\xF8-\\u02C1\\u02C6-\\u02D1\\u02E0-\\u02E4\\u02EC\\u02EE\\u0370-\\u0374\\u0376\\u0377\\u037A-\\u037D\\u037F\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03F5\\u03F7-\\u0481\\u048A-\\u052F\\u0531-\\u0556\\u0559\\u0561-\\u0587\\u05D0-\\u05EA\\u05F0-\\u05F2\\u0620-\\u064A\\u066E\\u066F\\u0671-\\u06D3\\u06D5\\u06E5\\u06E6\\u06EE\\u06EF\\u06FA-\\u06FC\\u06FF\\u0710\\u0712-\\u072F\\u074D-\\u07A5\\u07B1\\u07CA-\\u07EA\\u07F4\\u07F5\\u07FA\\u0800-\\u0815\\u081A\\u0824\\u0828\\u0840-\\u0858\\u08A0-\\u08B4\\u08B6-\\u08BD\\u0904-\\u0939\\u093D\\u0950\\u0958-\\u0961\\u0971-\\u0980\\u0985-\\u098C\\u098F\\u0990\\u0993-\\u09A8\\u09AA-\\u09B0\\u09B2\\u09B6-\\u09B9\\u09BD\\u09CE\\u09DC\\u09DD\\u09DF-\\u09E1\\u09F0\\u09F1\\u0A05-\\u0A0A\\u0A0F\\u0A10\\u0A13-\\u0A28\\u0A2A-\\u0A30\\u0A32\\u0A33\\u0A35\\u0A36\\u0A38\\u0A39\\u0A59-\\u0A5C\\u0A5E\\u0A72-\\u0A74\\u0A85-\\u0A8D\\u0A8F-\\u0A91\\u0A93-\\u0AA8\\u0AAA-\\u0AB0\\u0AB2\\u0AB3\\u0AB5-\\u0AB9\\u0ABD\\u0AD0\\u0AE0\\u0AE1\\u0AF9\\u0B05-\\u0B0C\\u0B0F\\u0B10\\u0B13-\\u0B28\\u0B2A-\\u0B30\\u0B32\\u0B33\\u0B35-\\u0B39\\u0B3D\\u0B5C\\u0B5D\\u0B5F-\\u0B61\\u0B71\\u0B83\\u0B85-\\u0B8A\\u0B8E-\\u0B90\\u0B92-\\u0B95\\u0B99\\u0B9A\\u0B9C\\u0B9E\\u0B9F\\u0BA3\\u0BA4\\u0BA8-\\u0BAA\\u0BAE-\\u0BB9\\u0BD0\\u0C05-\\u0C0C\\u0C0E-\\u0C10\\u0C12-\\u0C28\\u0C2A-\\u0C39\\u0C3D\\u0C58-\\u0C5A\\u0C60\\u0C61\\u0C80\\u0C85-\\u0C8C\\u0C8E-\\u0C90\\u0C92-\\u0CA8\\u0CAA-\\u0CB3\\u0CB5-\\u0CB9\\u0CBD\\u0CDE\\u0CE0\\u0CE1\\u0CF1\\u0CF2\\u0D05-\\u0D0C\\u0D0E-\\u0D10\\u0D12-\\u0D3A\\u0D3D\\u0D4E\\u0D54-\\u0D56\\u0D5F-\\u0D61\\u0D7A-\\u0D7F\\u0D85-\\u0D96\\u0D9A-\\u0DB1\\u0DB3-\\u0DBB\\u0DBD\\u0DC0-\\u0DC6\\u0E01-\\u0E30\\u0E32\\u0E33\\u0E40-\\u0E46\\u0E81\\u0E82\\u0E84\\u0E87\\u0E88\\u0E8A\\u0E8D\\u0E94-\\u0E97\\u0E99-\\u0E9F\\u0EA1-\\u0EA3\\u0EA5\\u0EA7\\u0EAA\\u0EAB\\u0EAD-\\u0EB0\\u0EB2\\u0EB3\\u0EBD\\u0EC0-\\u0EC4\\u0EC6\\u0EDC-\\u0EDF\\u0F00\\u0F40-\\u0F47\\u0F49-\\u0F6C\\u0F88-\\u0F8C\\u1000-\\u102A\\u103F\\u1050-\\u1055\\u105A-\\u105D\\u1061\\u1065\\u1066\\u106E-\\u1070\\u1075-\\u1081\\u108E\\u10A0-\\u10C5\\u10C7\\u10CD\\u10D0-\\u10FA\\u10FC-\\u1248\\u124A-\\u124D\\u1250-\\u1256\\u1258\\u125A-\\u125D\\u1260-\\u1288\\u128A-\\u128D\\u1290-\\u12B0\\u12B2-\\u12B5\\u12B8-\\u12BE\\u12C0\\u12C2-\\u12C5\\u12C8-\\u12D6\\u12D8-\\u1310\\u1312-\\u1315\\u1318-\\u135A\\u1380-\\u138F\\u13A0-\\u13F5\\u13F8-\\u13FD\\u1401-\\u166C\\u166F-\\u167F\\u1681-\\u169A\\u16A0-\\u16EA\\u16EE-\\u16F8\\u1700-\\u170C\\u170E-\\u1711\\u1720-\\u1731\\u1740-\\u1751\\u1760-\\u176C\\u176E-\\u1770\\u1780-\\u17B3\\u17D7\\u17DC\\u1820-\\u1877\\u1880-\\u18A8\\u18AA\\u18B0-\\u18F5\\u1900-\\u191E\\u1950-\\u196D\\u1970-\\u1974\\u1980-\\u19AB\\u19B0-\\u19C9\\u1A00-\\u1A16\\u1A20-\\u1A54\\u1AA7\\u1B05-\\u1B33\\u1B45-\\u1B4B\\u1B83-\\u1BA0\\u1BAE\\u1BAF\\u1BBA-\\u1BE5\\u1C00-\\u1C23\\u1C4D-\\u1C4F\\u1C5A-\\u1C7D\\u1C80-\\u1C88\\u1CE9-\\u1CEC\\u1CEE-\\u1CF1\\u1CF5\\u1CF6\\u1D00-\\u1DBF\\u1E00-\\u1F15\\u1F18-\\u1F1D\\u1F20-\\u1F45\\u1F48-\\u1F4D\\u1F50-\\u1F57\\u1F59\\u1F5B\\u1F5D\\u1F5F-\\u1F7D\\u1F80-\\u1FB4\\u1FB6-\\u1FBC\\u1FBE\\u1FC2-\\u1FC4\\u1FC6-\\u1FCC\\u1FD0-\\u1FD3\\u1FD6-\\u1FDB\\u1FE0-\\u1FEC\\u1FF2-\\u1FF4\\u1FF6-\\u1FFC\\u2071\\u207F\\u2090-\\u209C\\u2102\\u2107\\u210A-\\u2113\\u2115\\u2118-\\u211D\\u2124\\u2126\\u2128\\u212A-\\u2139\\u213C-\\u213F\\u2145-\\u2149\\u214E\\u2160-\\u2188\\u2C00-\\u2C2E\\u2C30-\\u2C5E\\u2C60-\\u2CE4\\u2CEB-\\u2CEE\\u2CF2\\u2CF3\\u2D00-\\u2D25\\u2D27\\u2D2D\\u2D30-\\u2D67\\u2D6F\\u2D80-\\u2D96\\u2DA0-\\u2DA6\\u2DA8-\\u2DAE\\u2DB0-\\u2DB6\\u2DB8-\\u2DBE\\u2DC0-\\u2DC6\\u2DC8-\\u2DCE\\u2DD0-\\u2DD6\\u2DD8-\\u2DDE\\u3005-\\u3007\\u3021-\\u3029\\u3031-\\u3035\\u3038-\\u303C\\u3041-\\u3096\\u309B-\\u309F\\u30A1-\\u30FA\\u30FC-\\u30FF\\u3105-\\u312D\\u3131-\\u318E\\u31A0-\\u31BA\\u31F0-\\u31FF\\u3400-\\u4DB5\\u4E00-\\u9FD5\\uA000-\\uA48C\\uA4D0-\\uA4FD\\uA500-\\uA60C\\uA610-\\uA61F\\uA62A\\uA62B\\uA640-\\uA66E\\uA67F-\\uA69D\\uA6A0-\\uA6EF\\uA717-\\uA71F\\uA722-\\uA788\\uA78B-\\uA7AE\\uA7B0-\\uA7B7\\uA7F7-\\uA801\\uA803-\\uA805\\uA807-\\uA80A\\uA80C-\\uA822\\uA840-\\uA873\\uA882-\\uA8B3\\uA8F2-\\uA8F7\\uA8FB\\uA8FD\\uA90A-\\uA925\\uA930-\\uA946\\uA960-\\uA97C\\uA984-\\uA9B2\\uA9CF\\uA9E0-\\uA9E4\\uA9E6-\\uA9EF\\uA9FA-\\uA9FE\\uAA00-\\uAA28\\uAA40-\\uAA42\\uAA44-\\uAA4B\\uAA60-\\uAA76\\uAA7A\\uAA7E-\\uAAAF\\uAAB1\\uAAB5\\uAAB6\\uAAB9-\\uAABD\\uAAC0\\uAAC2\\uAADB-\\uAADD\\uAAE0-\\uAAEA\\uAAF2-\\uAAF4\\uAB01-\\uAB06\\uAB09-\\uAB0E\\uAB11-\\uAB16\\uAB20-\\uAB26\\uAB28-\\uAB2E\\uAB30-\\uAB5A\\uAB5C-\\uAB65\\uAB70-\\uABE2\\uAC00-\\uD7A3\\uD7B0-\\uD7C6\\uD7CB-\\uD7FB\\uF900-\\uFA6D\\uFA70-\\uFAD9\\uFB00-\\uFB06\\uFB13-\\uFB17\\uFB1D\\uFB1F-\\uFB28\\uFB2A-\\uFB36\\uFB38-\\uFB3C\\uFB3E\\uFB40\\uFB41\\uFB43\\uFB44\\uFB46-\\uFBB1\\uFBD3-\\uFD3D\\uFD50-\\uFD8F\\uFD92-\\uFDC7\\uFDF0-\\uFDFB\\uFE70-\\uFE74\\uFE76-\\uFEFC\\uFF21-\\uFF3A\\uFF41-\\uFF5A\\uFF66-\\uFFBE\\uFFC2-\\uFFC7\\uFFCA-\\uFFCF\\uFFD2-\\uFFD7\\uFFDA-\\uFFDC]|\\uD800[\\uDC00-\\uDC0B\\uDC0D-\\uDC26\\uDC28-\\uDC3A\\uDC3C\\uDC3D\\uDC3F-\\uDC4D\\uDC50-\\uDC5D\\uDC80-\\uDCFA\\uDD40-\\uDD74\\uDE80-\\uDE9C\\uDEA0-\\uDED0\\uDF00-\\uDF1F\\uDF30-\\uDF4A\\uDF50-\\uDF75\\uDF80-\\uDF9D\\uDFA0-\\uDFC3\\uDFC8-\\uDFCF\\uDFD1-\\uDFD5]|\\uD801[\\uDC00-\\uDC9D\\uDCB0-\\uDCD3\\uDCD8-\\uDCFB\\uDD00-\\uDD27\\uDD30-\\uDD63\\uDE00-\\uDF36\\uDF40-\\uDF55\\uDF60-\\uDF67]|\\uD802[\\uDC00-\\uDC05\\uDC08\\uDC0A-\\uDC35\\uDC37\\uDC38\\uDC3C\\uDC3F-\\uDC55\\uDC60-\\uDC76\\uDC80-\\uDC9E\\uDCE0-\\uDCF2\\uDCF4\\uDCF5\\uDD00-\\uDD15\\uDD20-\\uDD39\\uDD80-\\uDDB7\\uDDBE\\uDDBF\\uDE00\\uDE10-\\uDE13\\uDE15-\\uDE17\\uDE19-\\uDE33\\uDE60-\\uDE7C\\uDE80-\\uDE9C\\uDEC0-\\uDEC7\\uDEC9-\\uDEE4\\uDF00-\\uDF35\\uDF40-\\uDF55\\uDF60-\\uDF72\\uDF80-\\uDF91]|\\uD803[\\uDC00-\\uDC48\\uDC80-\\uDCB2\\uDCC0-\\uDCF2]|\\uD804[\\uDC03-\\uDC37\\uDC83-\\uDCAF\\uDCD0-\\uDCE8\\uDD03-\\uDD26\\uDD50-\\uDD72\\uDD76\\uDD83-\\uDDB2\\uDDC1-\\uDDC4\\uDDDA\\uDDDC\\uDE00-\\uDE11\\uDE13-\\uDE2B\\uDE80-\\uDE86\\uDE88\\uDE8A-\\uDE8D\\uDE8F-\\uDE9D\\uDE9F-\\uDEA8\\uDEB0-\\uDEDE\\uDF05-\\uDF0C\\uDF0F\\uDF10\\uDF13-\\uDF28\\uDF2A-\\uDF30\\uDF32\\uDF33\\uDF35-\\uDF39\\uDF3D\\uDF50\\uDF5D-\\uDF61]|\\uD805[\\uDC00-\\uDC34\\uDC47-\\uDC4A\\uDC80-\\uDCAF\\uDCC4\\uDCC5\\uDCC7\\uDD80-\\uDDAE\\uDDD8-\\uDDDB\\uDE00-\\uDE2F\\uDE44\\uDE80-\\uDEAA\\uDF00-\\uDF19]|\\uD806[\\uDCA0-\\uDCDF\\uDCFF\\uDEC0-\\uDEF8]|\\uD807[\\uDC00-\\uDC08\\uDC0A-\\uDC2E\\uDC40\\uDC72-\\uDC8F]|\\uD808[\\uDC00-\\uDF99]|\\uD809[\\uDC00-\\uDC6E\\uDC80-\\uDD43]|[\\uD80C\\uD81C-\\uD820\\uD840-\\uD868\\uD86A-\\uD86C\\uD86F-\\uD872][\\uDC00-\\uDFFF]|\\uD80D[\\uDC00-\\uDC2E]|\\uD811[\\uDC00-\\uDE46]|\\uD81A[\\uDC00-\\uDE38\\uDE40-\\uDE5E\\uDED0-\\uDEED\\uDF00-\\uDF2F\\uDF40-\\uDF43\\uDF63-\\uDF77\\uDF7D-\\uDF8F]|\\uD81B[\\uDF00-\\uDF44\\uDF50\\uDF93-\\uDF9F\\uDFE0]|\\uD821[\\uDC00-\\uDFEC]|\\uD822[\\uDC00-\\uDEF2]|\\uD82C[\\uDC00\\uDC01]|\\uD82F[\\uDC00-\\uDC6A\\uDC70-\\uDC7C\\uDC80-\\uDC88\\uDC90-\\uDC99]|\\uD835[\\uDC00-\\uDC54\\uDC56-\\uDC9C\\uDC9E\\uDC9F\\uDCA2\\uDCA5\\uDCA6\\uDCA9-\\uDCAC\\uDCAE-\\uDCB9\\uDCBB\\uDCBD-\\uDCC3\\uDCC5-\\uDD05\\uDD07-\\uDD0A\\uDD0D-\\uDD14\\uDD16-\\uDD1C\\uDD1E-\\uDD39\\uDD3B-\\uDD3E\\uDD40-\\uDD44\\uDD46\\uDD4A-\\uDD50\\uDD52-\\uDEA5\\uDEA8-\\uDEC0\\uDEC2-\\uDEDA\\uDEDC-\\uDEFA\\uDEFC-\\uDF14\\uDF16-\\uDF34\\uDF36-\\uDF4E\\uDF50-\\uDF6E\\uDF70-\\uDF88\\uDF8A-\\uDFA8\\uDFAA-\\uDFC2\\uDFC4-\\uDFCB]|\\uD83A[\\uDC00-\\uDCC4\\uDD00-\\uDD43]|\\uD83B[\\uDE00-\\uDE03\\uDE05-\\uDE1F\\uDE21\\uDE22\\uDE24\\uDE27\\uDE29-\\uDE32\\uDE34-\\uDE37\\uDE39\\uDE3B\\uDE42\\uDE47\\uDE49\\uDE4B\\uDE4D-\\uDE4F\\uDE51\\uDE52\\uDE54\\uDE57\\uDE59\\uDE5B\\uDE5D\\uDE5F\\uDE61\\uDE62\\uDE64\\uDE67-\\uDE6A\\uDE6C-\\uDE72\\uDE74-\\uDE77\\uDE79-\\uDE7C\\uDE7E\\uDE80-\\uDE89\\uDE8B-\\uDE9B\\uDEA1-\\uDEA3\\uDEA5-\\uDEA9\\uDEAB-\\uDEBB]|\\uD869[\\uDC00-\\uDED6\\uDF00-\\uDFFF]|\\uD86D[\\uDC00-\\uDF34\\uDF40-\\uDFFF]|\\uD86E[\\uDC00-\\uDC1D\\uDC20-\\uDFFF]|\\uD873[\\uDC00-\\uDEA1]|\\uD87E[\\uDC00-\\uDE1D])"])));

  // ID_Continue (includes Other_ID_Continue)
  var UnicodeIDContinue = String.raw(_templateObject2$1 || (_templateObject2$1 = _taggedTemplateLiteral(["(?:[$0-9A-Z_a-z\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u08A0-\u08B4\u08B6-\u08BD\u08D4-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D01-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C88\u1CD0-\u1CD2\u1CD4-\u1CF6\u1CF8\u1CF9\u1D00-\u1DF5\u1DFB-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF30-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC00-\uDC46\uDC66-\uDC6F\uDC7F-\uDCBA\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDCA-\uDDCC\uDDD0-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3C-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB7\uDEC0-\uDEC9\uDF00-\uDF19\uDF1D-\uDF2B\uDF30-\uDF39]|\uD806[\uDCA0-\uDCE9\uDCFF\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50-\uDF7E\uDF8F-\uDF9F\uDFE0]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00\uDC01]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4A\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1]|\uD87E[\uDC00-\uDE1D]|\uDB40[\uDD00-\uDDEF])"], ["(?:[$0-9A-Z_a-z\\xAA\\xB5\\xB7\\xBA\\xC0-\\xD6\\xD8-\\xF6\\xF8-\\u02C1\\u02C6-\\u02D1\\u02E0-\\u02E4\\u02EC\\u02EE\\u0300-\\u0374\\u0376\\u0377\\u037A-\\u037D\\u037F\\u0386-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03F5\\u03F7-\\u0481\\u0483-\\u0487\\u048A-\\u052F\\u0531-\\u0556\\u0559\\u0561-\\u0587\\u0591-\\u05BD\\u05BF\\u05C1\\u05C2\\u05C4\\u05C5\\u05C7\\u05D0-\\u05EA\\u05F0-\\u05F2\\u0610-\\u061A\\u0620-\\u0669\\u066E-\\u06D3\\u06D5-\\u06DC\\u06DF-\\u06E8\\u06EA-\\u06FC\\u06FF\\u0710-\\u074A\\u074D-\\u07B1\\u07C0-\\u07F5\\u07FA\\u0800-\\u082D\\u0840-\\u085B\\u08A0-\\u08B4\\u08B6-\\u08BD\\u08D4-\\u08E1\\u08E3-\\u0963\\u0966-\\u096F\\u0971-\\u0983\\u0985-\\u098C\\u098F\\u0990\\u0993-\\u09A8\\u09AA-\\u09B0\\u09B2\\u09B6-\\u09B9\\u09BC-\\u09C4\\u09C7\\u09C8\\u09CB-\\u09CE\\u09D7\\u09DC\\u09DD\\u09DF-\\u09E3\\u09E6-\\u09F1\\u0A01-\\u0A03\\u0A05-\\u0A0A\\u0A0F\\u0A10\\u0A13-\\u0A28\\u0A2A-\\u0A30\\u0A32\\u0A33\\u0A35\\u0A36\\u0A38\\u0A39\\u0A3C\\u0A3E-\\u0A42\\u0A47\\u0A48\\u0A4B-\\u0A4D\\u0A51\\u0A59-\\u0A5C\\u0A5E\\u0A66-\\u0A75\\u0A81-\\u0A83\\u0A85-\\u0A8D\\u0A8F-\\u0A91\\u0A93-\\u0AA8\\u0AAA-\\u0AB0\\u0AB2\\u0AB3\\u0AB5-\\u0AB9\\u0ABC-\\u0AC5\\u0AC7-\\u0AC9\\u0ACB-\\u0ACD\\u0AD0\\u0AE0-\\u0AE3\\u0AE6-\\u0AEF\\u0AF9\\u0B01-\\u0B03\\u0B05-\\u0B0C\\u0B0F\\u0B10\\u0B13-\\u0B28\\u0B2A-\\u0B30\\u0B32\\u0B33\\u0B35-\\u0B39\\u0B3C-\\u0B44\\u0B47\\u0B48\\u0B4B-\\u0B4D\\u0B56\\u0B57\\u0B5C\\u0B5D\\u0B5F-\\u0B63\\u0B66-\\u0B6F\\u0B71\\u0B82\\u0B83\\u0B85-\\u0B8A\\u0B8E-\\u0B90\\u0B92-\\u0B95\\u0B99\\u0B9A\\u0B9C\\u0B9E\\u0B9F\\u0BA3\\u0BA4\\u0BA8-\\u0BAA\\u0BAE-\\u0BB9\\u0BBE-\\u0BC2\\u0BC6-\\u0BC8\\u0BCA-\\u0BCD\\u0BD0\\u0BD7\\u0BE6-\\u0BEF\\u0C00-\\u0C03\\u0C05-\\u0C0C\\u0C0E-\\u0C10\\u0C12-\\u0C28\\u0C2A-\\u0C39\\u0C3D-\\u0C44\\u0C46-\\u0C48\\u0C4A-\\u0C4D\\u0C55\\u0C56\\u0C58-\\u0C5A\\u0C60-\\u0C63\\u0C66-\\u0C6F\\u0C80-\\u0C83\\u0C85-\\u0C8C\\u0C8E-\\u0C90\\u0C92-\\u0CA8\\u0CAA-\\u0CB3\\u0CB5-\\u0CB9\\u0CBC-\\u0CC4\\u0CC6-\\u0CC8\\u0CCA-\\u0CCD\\u0CD5\\u0CD6\\u0CDE\\u0CE0-\\u0CE3\\u0CE6-\\u0CEF\\u0CF1\\u0CF2\\u0D01-\\u0D03\\u0D05-\\u0D0C\\u0D0E-\\u0D10\\u0D12-\\u0D3A\\u0D3D-\\u0D44\\u0D46-\\u0D48\\u0D4A-\\u0D4E\\u0D54-\\u0D57\\u0D5F-\\u0D63\\u0D66-\\u0D6F\\u0D7A-\\u0D7F\\u0D82\\u0D83\\u0D85-\\u0D96\\u0D9A-\\u0DB1\\u0DB3-\\u0DBB\\u0DBD\\u0DC0-\\u0DC6\\u0DCA\\u0DCF-\\u0DD4\\u0DD6\\u0DD8-\\u0DDF\\u0DE6-\\u0DEF\\u0DF2\\u0DF3\\u0E01-\\u0E3A\\u0E40-\\u0E4E\\u0E50-\\u0E59\\u0E81\\u0E82\\u0E84\\u0E87\\u0E88\\u0E8A\\u0E8D\\u0E94-\\u0E97\\u0E99-\\u0E9F\\u0EA1-\\u0EA3\\u0EA5\\u0EA7\\u0EAA\\u0EAB\\u0EAD-\\u0EB9\\u0EBB-\\u0EBD\\u0EC0-\\u0EC4\\u0EC6\\u0EC8-\\u0ECD\\u0ED0-\\u0ED9\\u0EDC-\\u0EDF\\u0F00\\u0F18\\u0F19\\u0F20-\\u0F29\\u0F35\\u0F37\\u0F39\\u0F3E-\\u0F47\\u0F49-\\u0F6C\\u0F71-\\u0F84\\u0F86-\\u0F97\\u0F99-\\u0FBC\\u0FC6\\u1000-\\u1049\\u1050-\\u109D\\u10A0-\\u10C5\\u10C7\\u10CD\\u10D0-\\u10FA\\u10FC-\\u1248\\u124A-\\u124D\\u1250-\\u1256\\u1258\\u125A-\\u125D\\u1260-\\u1288\\u128A-\\u128D\\u1290-\\u12B0\\u12B2-\\u12B5\\u12B8-\\u12BE\\u12C0\\u12C2-\\u12C5\\u12C8-\\u12D6\\u12D8-\\u1310\\u1312-\\u1315\\u1318-\\u135A\\u135D-\\u135F\\u1369-\\u1371\\u1380-\\u138F\\u13A0-\\u13F5\\u13F8-\\u13FD\\u1401-\\u166C\\u166F-\\u167F\\u1681-\\u169A\\u16A0-\\u16EA\\u16EE-\\u16F8\\u1700-\\u170C\\u170E-\\u1714\\u1720-\\u1734\\u1740-\\u1753\\u1760-\\u176C\\u176E-\\u1770\\u1772\\u1773\\u1780-\\u17D3\\u17D7\\u17DC\\u17DD\\u17E0-\\u17E9\\u180B-\\u180D\\u1810-\\u1819\\u1820-\\u1877\\u1880-\\u18AA\\u18B0-\\u18F5\\u1900-\\u191E\\u1920-\\u192B\\u1930-\\u193B\\u1946-\\u196D\\u1970-\\u1974\\u1980-\\u19AB\\u19B0-\\u19C9\\u19D0-\\u19DA\\u1A00-\\u1A1B\\u1A20-\\u1A5E\\u1A60-\\u1A7C\\u1A7F-\\u1A89\\u1A90-\\u1A99\\u1AA7\\u1AB0-\\u1ABD\\u1B00-\\u1B4B\\u1B50-\\u1B59\\u1B6B-\\u1B73\\u1B80-\\u1BF3\\u1C00-\\u1C37\\u1C40-\\u1C49\\u1C4D-\\u1C7D\\u1C80-\\u1C88\\u1CD0-\\u1CD2\\u1CD4-\\u1CF6\\u1CF8\\u1CF9\\u1D00-\\u1DF5\\u1DFB-\\u1F15\\u1F18-\\u1F1D\\u1F20-\\u1F45\\u1F48-\\u1F4D\\u1F50-\\u1F57\\u1F59\\u1F5B\\u1F5D\\u1F5F-\\u1F7D\\u1F80-\\u1FB4\\u1FB6-\\u1FBC\\u1FBE\\u1FC2-\\u1FC4\\u1FC6-\\u1FCC\\u1FD0-\\u1FD3\\u1FD6-\\u1FDB\\u1FE0-\\u1FEC\\u1FF2-\\u1FF4\\u1FF6-\\u1FFC\\u200C\\u200D\\u203F\\u2040\\u2054\\u2071\\u207F\\u2090-\\u209C\\u20D0-\\u20DC\\u20E1\\u20E5-\\u20F0\\u2102\\u2107\\u210A-\\u2113\\u2115\\u2118-\\u211D\\u2124\\u2126\\u2128\\u212A-\\u2139\\u213C-\\u213F\\u2145-\\u2149\\u214E\\u2160-\\u2188\\u2C00-\\u2C2E\\u2C30-\\u2C5E\\u2C60-\\u2CE4\\u2CEB-\\u2CF3\\u2D00-\\u2D25\\u2D27\\u2D2D\\u2D30-\\u2D67\\u2D6F\\u2D7F-\\u2D96\\u2DA0-\\u2DA6\\u2DA8-\\u2DAE\\u2DB0-\\u2DB6\\u2DB8-\\u2DBE\\u2DC0-\\u2DC6\\u2DC8-\\u2DCE\\u2DD0-\\u2DD6\\u2DD8-\\u2DDE\\u2DE0-\\u2DFF\\u3005-\\u3007\\u3021-\\u302F\\u3031-\\u3035\\u3038-\\u303C\\u3041-\\u3096\\u3099-\\u309F\\u30A1-\\u30FA\\u30FC-\\u30FF\\u3105-\\u312D\\u3131-\\u318E\\u31A0-\\u31BA\\u31F0-\\u31FF\\u3400-\\u4DB5\\u4E00-\\u9FD5\\uA000-\\uA48C\\uA4D0-\\uA4FD\\uA500-\\uA60C\\uA610-\\uA62B\\uA640-\\uA66F\\uA674-\\uA67D\\uA67F-\\uA6F1\\uA717-\\uA71F\\uA722-\\uA788\\uA78B-\\uA7AE\\uA7B0-\\uA7B7\\uA7F7-\\uA827\\uA840-\\uA873\\uA880-\\uA8C5\\uA8D0-\\uA8D9\\uA8E0-\\uA8F7\\uA8FB\\uA8FD\\uA900-\\uA92D\\uA930-\\uA953\\uA960-\\uA97C\\uA980-\\uA9C0\\uA9CF-\\uA9D9\\uA9E0-\\uA9FE\\uAA00-\\uAA36\\uAA40-\\uAA4D\\uAA50-\\uAA59\\uAA60-\\uAA76\\uAA7A-\\uAAC2\\uAADB-\\uAADD\\uAAE0-\\uAAEF\\uAAF2-\\uAAF6\\uAB01-\\uAB06\\uAB09-\\uAB0E\\uAB11-\\uAB16\\uAB20-\\uAB26\\uAB28-\\uAB2E\\uAB30-\\uAB5A\\uAB5C-\\uAB65\\uAB70-\\uABEA\\uABEC\\uABED\\uABF0-\\uABF9\\uAC00-\\uD7A3\\uD7B0-\\uD7C6\\uD7CB-\\uD7FB\\uF900-\\uFA6D\\uFA70-\\uFAD9\\uFB00-\\uFB06\\uFB13-\\uFB17\\uFB1D-\\uFB28\\uFB2A-\\uFB36\\uFB38-\\uFB3C\\uFB3E\\uFB40\\uFB41\\uFB43\\uFB44\\uFB46-\\uFBB1\\uFBD3-\\uFD3D\\uFD50-\\uFD8F\\uFD92-\\uFDC7\\uFDF0-\\uFDFB\\uFE00-\\uFE0F\\uFE20-\\uFE2F\\uFE33\\uFE34\\uFE4D-\\uFE4F\\uFE70-\\uFE74\\uFE76-\\uFEFC\\uFF10-\\uFF19\\uFF21-\\uFF3A\\uFF3F\\uFF41-\\uFF5A\\uFF66-\\uFFBE\\uFFC2-\\uFFC7\\uFFCA-\\uFFCF\\uFFD2-\\uFFD7\\uFFDA-\\uFFDC]|\\uD800[\\uDC00-\\uDC0B\\uDC0D-\\uDC26\\uDC28-\\uDC3A\\uDC3C\\uDC3D\\uDC3F-\\uDC4D\\uDC50-\\uDC5D\\uDC80-\\uDCFA\\uDD40-\\uDD74\\uDDFD\\uDE80-\\uDE9C\\uDEA0-\\uDED0\\uDEE0\\uDF00-\\uDF1F\\uDF30-\\uDF4A\\uDF50-\\uDF7A\\uDF80-\\uDF9D\\uDFA0-\\uDFC3\\uDFC8-\\uDFCF\\uDFD1-\\uDFD5]|\\uD801[\\uDC00-\\uDC9D\\uDCA0-\\uDCA9\\uDCB0-\\uDCD3\\uDCD8-\\uDCFB\\uDD00-\\uDD27\\uDD30-\\uDD63\\uDE00-\\uDF36\\uDF40-\\uDF55\\uDF60-\\uDF67]|\\uD802[\\uDC00-\\uDC05\\uDC08\\uDC0A-\\uDC35\\uDC37\\uDC38\\uDC3C\\uDC3F-\\uDC55\\uDC60-\\uDC76\\uDC80-\\uDC9E\\uDCE0-\\uDCF2\\uDCF4\\uDCF5\\uDD00-\\uDD15\\uDD20-\\uDD39\\uDD80-\\uDDB7\\uDDBE\\uDDBF\\uDE00-\\uDE03\\uDE05\\uDE06\\uDE0C-\\uDE13\\uDE15-\\uDE17\\uDE19-\\uDE33\\uDE38-\\uDE3A\\uDE3F\\uDE60-\\uDE7C\\uDE80-\\uDE9C\\uDEC0-\\uDEC7\\uDEC9-\\uDEE6\\uDF00-\\uDF35\\uDF40-\\uDF55\\uDF60-\\uDF72\\uDF80-\\uDF91]|\\uD803[\\uDC00-\\uDC48\\uDC80-\\uDCB2\\uDCC0-\\uDCF2]|\\uD804[\\uDC00-\\uDC46\\uDC66-\\uDC6F\\uDC7F-\\uDCBA\\uDCD0-\\uDCE8\\uDCF0-\\uDCF9\\uDD00-\\uDD34\\uDD36-\\uDD3F\\uDD50-\\uDD73\\uDD76\\uDD80-\\uDDC4\\uDDCA-\\uDDCC\\uDDD0-\\uDDDA\\uDDDC\\uDE00-\\uDE11\\uDE13-\\uDE37\\uDE3E\\uDE80-\\uDE86\\uDE88\\uDE8A-\\uDE8D\\uDE8F-\\uDE9D\\uDE9F-\\uDEA8\\uDEB0-\\uDEEA\\uDEF0-\\uDEF9\\uDF00-\\uDF03\\uDF05-\\uDF0C\\uDF0F\\uDF10\\uDF13-\\uDF28\\uDF2A-\\uDF30\\uDF32\\uDF33\\uDF35-\\uDF39\\uDF3C-\\uDF44\\uDF47\\uDF48\\uDF4B-\\uDF4D\\uDF50\\uDF57\\uDF5D-\\uDF63\\uDF66-\\uDF6C\\uDF70-\\uDF74]|\\uD805[\\uDC00-\\uDC4A\\uDC50-\\uDC59\\uDC80-\\uDCC5\\uDCC7\\uDCD0-\\uDCD9\\uDD80-\\uDDB5\\uDDB8-\\uDDC0\\uDDD8-\\uDDDD\\uDE00-\\uDE40\\uDE44\\uDE50-\\uDE59\\uDE80-\\uDEB7\\uDEC0-\\uDEC9\\uDF00-\\uDF19\\uDF1D-\\uDF2B\\uDF30-\\uDF39]|\\uD806[\\uDCA0-\\uDCE9\\uDCFF\\uDEC0-\\uDEF8]|\\uD807[\\uDC00-\\uDC08\\uDC0A-\\uDC36\\uDC38-\\uDC40\\uDC50-\\uDC59\\uDC72-\\uDC8F\\uDC92-\\uDCA7\\uDCA9-\\uDCB6]|\\uD808[\\uDC00-\\uDF99]|\\uD809[\\uDC00-\\uDC6E\\uDC80-\\uDD43]|[\\uD80C\\uD81C-\\uD820\\uD840-\\uD868\\uD86A-\\uD86C\\uD86F-\\uD872][\\uDC00-\\uDFFF]|\\uD80D[\\uDC00-\\uDC2E]|\\uD811[\\uDC00-\\uDE46]|\\uD81A[\\uDC00-\\uDE38\\uDE40-\\uDE5E\\uDE60-\\uDE69\\uDED0-\\uDEED\\uDEF0-\\uDEF4\\uDF00-\\uDF36\\uDF40-\\uDF43\\uDF50-\\uDF59\\uDF63-\\uDF77\\uDF7D-\\uDF8F]|\\uD81B[\\uDF00-\\uDF44\\uDF50-\\uDF7E\\uDF8F-\\uDF9F\\uDFE0]|\\uD821[\\uDC00-\\uDFEC]|\\uD822[\\uDC00-\\uDEF2]|\\uD82C[\\uDC00\\uDC01]|\\uD82F[\\uDC00-\\uDC6A\\uDC70-\\uDC7C\\uDC80-\\uDC88\\uDC90-\\uDC99\\uDC9D\\uDC9E]|\\uD834[\\uDD65-\\uDD69\\uDD6D-\\uDD72\\uDD7B-\\uDD82\\uDD85-\\uDD8B\\uDDAA-\\uDDAD\\uDE42-\\uDE44]|\\uD835[\\uDC00-\\uDC54\\uDC56-\\uDC9C\\uDC9E\\uDC9F\\uDCA2\\uDCA5\\uDCA6\\uDCA9-\\uDCAC\\uDCAE-\\uDCB9\\uDCBB\\uDCBD-\\uDCC3\\uDCC5-\\uDD05\\uDD07-\\uDD0A\\uDD0D-\\uDD14\\uDD16-\\uDD1C\\uDD1E-\\uDD39\\uDD3B-\\uDD3E\\uDD40-\\uDD44\\uDD46\\uDD4A-\\uDD50\\uDD52-\\uDEA5\\uDEA8-\\uDEC0\\uDEC2-\\uDEDA\\uDEDC-\\uDEFA\\uDEFC-\\uDF14\\uDF16-\\uDF34\\uDF36-\\uDF4E\\uDF50-\\uDF6E\\uDF70-\\uDF88\\uDF8A-\\uDFA8\\uDFAA-\\uDFC2\\uDFC4-\\uDFCB\\uDFCE-\\uDFFF]|\\uD836[\\uDE00-\\uDE36\\uDE3B-\\uDE6C\\uDE75\\uDE84\\uDE9B-\\uDE9F\\uDEA1-\\uDEAF]|\\uD838[\\uDC00-\\uDC06\\uDC08-\\uDC18\\uDC1B-\\uDC21\\uDC23\\uDC24\\uDC26-\\uDC2A]|\\uD83A[\\uDC00-\\uDCC4\\uDCD0-\\uDCD6\\uDD00-\\uDD4A\\uDD50-\\uDD59]|\\uD83B[\\uDE00-\\uDE03\\uDE05-\\uDE1F\\uDE21\\uDE22\\uDE24\\uDE27\\uDE29-\\uDE32\\uDE34-\\uDE37\\uDE39\\uDE3B\\uDE42\\uDE47\\uDE49\\uDE4B\\uDE4D-\\uDE4F\\uDE51\\uDE52\\uDE54\\uDE57\\uDE59\\uDE5B\\uDE5D\\uDE5F\\uDE61\\uDE62\\uDE64\\uDE67-\\uDE6A\\uDE6C-\\uDE72\\uDE74-\\uDE77\\uDE79-\\uDE7C\\uDE7E\\uDE80-\\uDE89\\uDE8B-\\uDE9B\\uDEA1-\\uDEA3\\uDEA5-\\uDEA9\\uDEAB-\\uDEBB]|\\uD869[\\uDC00-\\uDED6\\uDF00-\\uDFFF]|\\uD86D[\\uDC00-\\uDF34\\uDF40-\\uDFFF]|\\uD86E[\\uDC00-\\uDC1D\\uDC20-\\uDFFF]|\\uD873[\\uDC00-\\uDEA1]|\\uD87E[\\uDC00-\\uDE1D]|\\uDB40[\\uDD00-\\uDDEF])"])));

  var UnicodeIdentifiers = /*#__PURE__*/Object.freeze({
    __proto__: null,
    UnicodeIDContinue: UnicodeIDContinue,
    UnicodeIDStart: UnicodeIDStart
  });

  /* eslint-disable no-restricted-syntax -- Instanceof checks */
  /* eslint-disable unicorn/no-this-assignment -- TS */

  /**
   * @typedef {number} Integer
   */

  /**
   * @callback InvokeCurrentListeners
   * @param {AllListeners} listeners
   * @param {EventWithProps} eventCopy
   * @param {string} type
   * @param {boolean} [checkOnListeners]
   * @returns {boolean}
   */

  /**
   * @typedef {{
   *   defaultSync?: boolean,
   *   extraProperties?: string[],
   *   legacyOutputDidListenersThrowFlag?: boolean
   * }} CustomOptions
   */

  /**
   * @typedef {(
   *   type: string, listener: Listener|{handleEvent: Listener}, options?: boolean|ListenerOptions
   * ) => void} AddOrRemoveListenerMethod
   */
  /**
   * @typedef {(
   *   type: string, listener: Listener|{handleEvent: Listener}, options?: boolean|ListenerOptions
   * ) => boolean} HasListenerMethod
   */

  /**
   * @typedef {{
   *   _defaultSync?: boolean,
   *   _extraProperties?: string[],
   *   _legacyOutputDidListenersThrowCheck?: boolean,
   *   _earlyListeners?: AllListeners,
   *   _listeners?: AllListeners,
   *   _lateListeners?: AllListeners,
   *   _defaultListeners?: AllListeners,
   *   _parent?: EventTargetInstance|null,
   *   __getParent?: () => EventTargetInstance|null,
   *   tryCatch: (evt: EventWithProps, cb: () => void) => void,
   *   triggerErrorEvent: (err: unknown, evt: EventWithProps) => void,
   *   invokeCurrentListeners: InvokeCurrentListeners,
   *   dispatchEvent: (e: EventWithProps) => boolean,
   *   _dispatchEvent: (e: EventWithProps, setTarget: boolean) => boolean,
   *   __setOptions: (customOptions?: CustomOptions) => void,
   *   addEventListener: AddOrRemoveListenerMethod,
   *   removeEventListener: AddOrRemoveListenerMethod,
   *   hasEventListener: HasListenerMethod,
   *   addEarlyEventListener: AddOrRemoveListenerMethod,
   *   removeEarlyEventListener: AddOrRemoveListenerMethod,
   *   hasEarlyEventListener: HasListenerMethod,
   *   addLateEventListener: AddOrRemoveListenerMethod,
   *   removeLateEventListener: AddOrRemoveListenerMethod,
   *   hasLateEventListener: HasListenerMethod,
   *   addDefaultEventListener: AddOrRemoveListenerMethod,
   *   removeDefaultEventListener: AddOrRemoveListenerMethod,
   *   hasDefaultEventListener: HasListenerMethod,
   *   [key: string]: any
   * }} EventTargetInstance
   */
  /**
   * @typedef {{
   *   __legacyOutputDidListenersThrowError?: unknown,
   *   target?: EventTargetInstance,
   *   composed?: boolean,
   *   currentTarget?: EventTargetInstance|null,
   *   eventPhase?: 0|1|2|3
   *   defaultPrevented?: boolean,
   *   type?: string,
   *   bubbles?: boolean,
   *   cancelable?: boolean,
   *   isTrusted?: boolean,
   *   timeStamp?: Integer,
   *   initEvent?: (type: string, bubbles: boolean, cancelable: boolean) => void,
   *   preventDefault?: () => void,
   *   composedPath?: () => void,
   *   detail?: any,
   *   initCustomEvent?: (
   *     type: string, canBubble: boolean, cancelable: boolean,
   *     detail: any
   *   ) => void,
   *   [key: string]: any
   * }} EventWithProps
   */

  // Todo: Switch to ES6 classes

  /** @type {{NONE: 0, CAPTURING_PHASE: 1, AT_TARGET: 2, BUBBLING_PHASE: 3}} */
  var phases = {
    NONE: 0,
    CAPTURING_PHASE: 1,
    AT_TARGET: 2,
    BUBBLING_PHASE: 3
  };
  var ShimDOMException$1 = typeof DOMException === 'undefined'
  // Todo: Better polyfill (if even needed here)
  /* eslint-disable no-shadow -- Polyfill */
  /* c8 ignore start -- Only reachable when the global `DOMException` is absent, which it never is in this project's test environment (Node always provides it) */
  // eslint-disable-next-line @stylistic/operator-linebreak -- TS/JSDoc needs
  ?
  /**
   * @param {string} msg
   * @param {string} name
   * @returns {Error}
   */
  function DOMException(msg, name) {
    // No need for `toString` as same as for `Error`
    /* eslint-enable no-shadow -- Polyfill */
    var err = new Error(msg);
    Object.defineProperty(err, 'name', {
      value: name,
      writable: true,
      configurable: true
    });
    return err;
  }
  /* c8 ignore stop */ : DOMException;

  /** @type {WeakMap<object, EventWithProps>} */
  var ev = new WeakMap();
  /** @type {WeakMap<object, EventWithProps>} */
  var evCfg = new WeakMap();

  /**
   * Retrieves the internal config bag for an event known to have already
   * been registered in `evCfg` (i.e., not the very first, possibly-unset
   * lookup on an incoming event).
   * @param {object} key
   * @returns {EventWithProps}
   */
  function getEvCfg(key) {
    return /** @type {EventWithProps} */evCfg.get(key);
  }

  // Todo: Set _ev argument outside of this function

  /**
   * Defines own-property getters on `instance` for each named prop, each
   *   preferring `_evCfg`'s own value (e.g. set by `initEvent`), falling
   *   back to whatever the wrapped `_ev` (a real native event, or another
   *   `Event` this one is copying, per `copyEvent`) has, and finally a
   *   spec-shaped default. Shared by `Event`'s own base properties and, via
   *   its own extra call, `CustomEvent`'s `detail`/`initCustomEvent` --
   *   factored out so neither needs any special-casing of the other to know
   *   which extra properties to define.
   * @param {EventWithProps} instance
   * @param {string[]} props
   * @param {EventWithProps} _evCfg
   * @param {EventWithProps} _ev
   * @returns {void}
   */
  function definePassthroughProps(instance, props, _evCfg, _ev) {
    Object.defineProperties(instance, props.reduce(function (obj, pr) {
      var prop =
      /**
       * @type {"type"|"bubbles"|"cancelable"|"isTrusted"|
       *   "timeStamp"|"initEvent"|"composedPath"|"composed"|
       *   "detail"|"initCustomEvent"
       * }
       */
      pr;
      obj[prop] = {
        configurable: true,
        get: function get() {
          return Object.hasOwn(_evCfg, prop) ? _evCfg[prop] : Reflect.has(_ev, prop) ? _ev[prop] : ['bubbles', 'cancelable', 'composed'].includes(prop) ? false
          /* c8 ignore next -- Every prop this is ever called with ('type'/'bubbles'/'cancelable'/'timeStamp'/'composed'/'detail') always ends up set on `_evCfg` or `_ev` by the time it's read, so this is unreachable */ : undefined;
        }
      };
      return obj;
    }, /** @type {PropertyDescriptorMap} */{}));
  }

  /**
   * A single, shared getter function (not a fresh closure per instance,
   *   unlike the rest of the passthrough props): idlharness.js's own
   *   `[LegacyUnforgeable]`-attribute check expects the *same* getter
   *   function reference across every instance's own `isTrusted` property
   *   descriptor (real browsers back this with a shared native accessor over
   *   an internal slot). Still installed as an *own* property per instance
   *   (see `initEventInternal`, below) -- not on the prototype -- since
   *   `[LegacyUnforgeable]` also requires it be defined directly on each
   *   instance (undeletable/unshadowable there), which idlharness.js checks
   *   for via `Object.getOwnPropertyDescriptor(new Event(...), "isTrusted")`.
   * @this {EventWithProps}
   * @throws {TypeError}
   * @returns {boolean}
   */
  function getIsTrusted() {
    if (!(this instanceof ShimEvent)) {
      throw new TypeError('Illegal invocation');
    }
    var _evCfg = getEvCfg(this);
    var _ev = /** @type {EventWithProps} */ /** @type {EventWithProps} */ev.get(this);
    return Boolean(Object.hasOwn(_evCfg, 'isTrusted')
    /* c8 ignore next -- Nothing currently sets `_evCfg.isTrusted` (see the commented-out assignment above); kept for when/if it's revived */ ? _evCfg.isTrusted : Reflect.has(_ev, 'isTrusted') && _ev.isTrusted);
  }

  /**
   * The shared setup behind `Event`'s own constructor: populates the
   *   WeakMap-backed internal state and defines the base `Event` own-
   *   property getters on `instance`. Kept as a plain, reusable function
   *   (not just inlined into the constructor) so
   *   `CustomEvent.prototype.initCustomEvent` -- which, per the legacy DOM
   *   Level 3 `initEvent`-family API, must remain callable *after*
   *   construction to reinitialize an existing instance, not only from
   *   within the constructor -- can re-run this directly on an existing
   *   instance without trying to re-invoke a class constructor (illegal
   *   outside of `new`/`super()`).
   * @param {EventWithProps} instance
   * @param {string} type
   * @param {EventInit} [evInit]
   * @param {EventWithProps} [_ev]
   * @returns {void}
   */
  function initEventInternal(instance, type, evInit, _ev) {
    evInit || (evInit = {});
    _ev || (_ev = {});

    /** @type {EventWithProps} */
    var _evCfg = {};
    if ('composed' in evInit) {
      _evCfg.composed = evInit.composed;
    }

    // _evCfg.isTrusted = true; // We are not always using this for user-created events
    // Per spec, a `DOMHighResTimeStamp` (`performance.now()`-based, where
    //   available) rather than a wall-clock `Date`-based one.
    _evCfg.timeStamp = typeof performance !== 'undefined' && typeof performance.now === 'function' ? performance.now() : Date.now();
    ev.set(instance, _ev);
    evCfg.set(instance, _evCfg);
    /** @type {(type: string, bubbles?: boolean, cancelable?: boolean) => void} */
    instance.initEvent(type, evInit.bubbles, evInit.cancelable);
    ['target', 'currentTarget', 'eventPhase', 'defaultPrevented'].forEach(function (pr) {
      var prop = /** @type {"target"|"currentTarget"|"eventPhase"|"defaultPrevented"} */
      pr;
      Object.defineProperty(instance, prop, {
        configurable: true,
        get: function get() {
          return (/* prop in _evCfg && */_evCfg[prop] !== undefined) ? _evCfg[prop] : Reflect.has(_ev, prop) ? _ev[prop] :
          // Defaults
          prop === 'eventPhase' ? 0 : prop === 'defaultPrevented' ? false : null;
        }
      });
    });
    Object.defineProperties(instance, {
      // `[LegacyUnforgeable]` per spec: a real, shared getter function
      //   (see `getIsTrusted`, above), but still installed as an *own*
      //   property of each instance rather than the prototype.
      isTrusted: {
        enumerable: true,
        configurable: false,
        get: getIsTrusted
      },
      // Legacy alias of `.target`.
      srcElement: {
        configurable: true,
        get: function get() {
          return instance.target;
        }
      },
      // Legacy alias of `.defaultPrevented`/`.preventDefault()`; not
      //   backed by `_evCfg` like the rest since it's derived, not stored.
      returnValue: {
        enumerable: true,
        configurable: true,
        get: function get() {
          return !instance.defaultPrevented;
        },
        set: function set(val) {
          if (val === false) {
            /** @type {() => void} */instance.preventDefault();
          }
        }
      }
    });
    definePassthroughProps(instance, [
    // Event
    'type', 'bubbles', 'cancelable',
    // Defaults to false
    'timeStamp',
    // `initEvent` deliberately excluded: it's an *operation*, not a data
    //   attribute -- shadowing it here (the same way `type`/`bubbles`/
    //   etc. legitimately need to reflect a wrapped/copied event) would
    //   permanently replace the real, callable prototype method with a
    //   plain data getter (returning `undefined` for any event not
    //   wrapping a native one with its own `initEvent`), breaking both
    //   re-callability and idlharness's "operation" conformance checks.
    // `isTrusted` deliberately excluded too: idlharness.js's own
    //   "attribute exists on prototype" checks expect the *same*
    //   getter function reference for every instance (matching a real
    //   `[LegacyUnforgeable]` accessor backed by an internal slot), not
    //   a fresh own-property closure per instance -- see the shared
    //   `ShimEventProto.isTrusted` accessor defined below instead.
    // Other event properties (not used by our code)
    'composed'], _evCfg, _ev);
  }

  /* eslint-disable no-shadow -- Polyfilling */
  /**
   * We use an adapter class rather than a proxy not only for compatibility
   * but also since we have to clone native event properties anyways in order
   * to properly set `target`, etc.
   * The regular DOM method `dispatchEvent` won't work with this polyfill as
   * it expects a native event.
   */
  var Event = /*#__PURE__*/_createClass(/* eslint-enable no-shadow -- Polyfilling */
  /**
   * @param {string} type
   */
  function Event(type) {
    _classCallCheck(this, Event);
    // eslint-disable-next-line consistent-this -- TS constructors can't use `@this`
    var me = /** @type {EventWithProps} */ /** @type {unknown} */this;
    // @ts-expect-error Symbol not part of the string index signature
    me[Symbol.toStringTag] = 'Event';
    me.toString = function () {
      return '[object Event]';
    };
    // For WebIDL checks of function's `length`, we check `arguments` for the optional arguments
    // eslint-disable-next-line prefer-rest-params -- Don't want to change signature
    var _arguments = Array.prototype.slice.call(arguments),
      evInit = _arguments[1],
      _ev = _arguments[2];
    if (!arguments.length) {
      throw new TypeError("Failed to construct 'Event': 1 argument required, but only 0 present.");
    }
    // WebIDL coerces `type` to a `DOMString`: a `type` with a custom
    //   `toString`/`Symbol.toPrimitive` that throws must have that
    //   error propagate out of the constructor.
    type = String(type);
    initEventInternal(me, type, evInit, _ev);
  });
  var ShimEvent = Event;

  // Named function expressions (rather than anonymous ones assigned via
  //   member-expression `=`, which per spec never get an inferred `.name`)
  //   so `.name` matches the WebIDL operation identifier, e.g. for
  //   `idlharness.js`'s "property has wrong .name" checks.

  // A real class's own declared shape doesn't include methods added to its
  //   `.prototype` afterward (unlike the plain-function `.prototype` this
  //   used to be, which TS treats far more loosely) -- assigning through
  //   this untyped alias, rather than `ShimEvent.prototype` directly, keeps
  //   that dynamic-augmentation pattern working without a `@ts-expect-error`
  //   on every single line below.

  var ShimEventProto = /** @type {Record<PropertyKey, unknown>} */ /** @type {unknown} */ShimEvent.prototype;

  /** @this {EventWithProps} */
  ShimEventProto.preventDefault = function preventDefault() {
    if (!(this instanceof ShimEvent)) {
      throw new TypeError('Illegal invocation');
    }
    var _ev = /** @type {EventWithProps} */ /** @type {EventWithProps} */ev.get(this);
    var _evCfg = getEvCfg(this);
    if (this.cancelable && !_evCfg._passive) {
      _evCfg.defaultPrevented = true;
      if (typeof _ev.preventDefault === 'function') {
        // Prevent any predefined defaults
        _ev.preventDefault();
      }
    }
  };

  /**
   * Per spec, returns the empty list once dispatch has finished (or hasn't
   *   started); while an event is actively being dispatched, returns the
   *   full target-to-root propagation path computed once up front by
   *   `_dispatchEvent` (see there), regardless of which phase dispatch is
   *   currently in.
   * @this {EventWithProps}
   * @returns {EventTargetInstance[]}
   */
  ShimEventProto.composedPath = function composedPath() {
    if (!(this instanceof ShimEvent)) {
      throw new TypeError('Illegal invocation');
    }
    var _evCfg = getEvCfg(this);
    if (!_evCfg._dispatchFlag || !_evCfg._path) {
      return [];
    }
    return _toConsumableArray(_evCfg._path);
  };

  /** @this {EventWithProps} */
  ShimEventProto.stopImmediatePropagation = function stopImmediatePropagation() {
    var _evCfg = getEvCfg(this);
    _evCfg._stopImmediatePropagation = true;
  };

  /** @this {EventWithProps} */
  ShimEventProto.stopPropagation = function stopPropagation() {
    var _evCfg = getEvCfg(this);
    _evCfg._stopPropagation = true;
  };

  /**
   * @param {string} type
   * @param {boolean} [bubbles]
   * @param {boolean} [cancelable]
   * @this {EventWithProps}
   */
  ShimEventProto.initEvent = function initEvent(type) {
    var bubbles = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    var cancelable = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    // WebIDL's optional args (defaulted here) keep `.length` at 1, matching real browsers
    var _evCfg = getEvCfg(this);
    if (_evCfg._dispatched) {
      return;
    }
    Object.defineProperties(this, {
      type: {
        enumerable: true,
        configurable: true,
        get: function get() {
          return type;
        }
      },
      bubbles: {
        enumerable: true,
        configurable: true,
        get: function get() {
          return bubbles;
        }
      },
      cancelable: {
        enumerable: true,
        configurable: true,
        get: function get() {
          return cancelable;
        }
      }
    });
    _evCfg.type = type;
    if (bubbles !== undefined) {
      _evCfg.bubbles = bubbles;
    }
    if (cancelable !== undefined) {
      _evCfg.cancelable = cancelable;
    }
  };

  // These attribute getters exist on the prototype only so idlharness-style
  //   interface checks find them there (matching real DOM implementations,
  //   where these are shared prototype accessors, not per-instance ones);
  //   accessing one directly on the prototype itself (rather than a real
  //   instance, which shadows these with the working per-instance getters
  //   set up in the constructor above) throws, same as a real browser's
  //   native accessor would for an unbound `this`. Each throw-stub's `.name`
  //   is set explicitly to `"get " + prop` since `{get () {...}}` -- a
  //   literal `get` key, not `get`-shorthand syntax -- names the function
  //   `"get"`, not `"get " + prop`.
  ['type', 'target', 'currentTarget', 'eventPhase', 'defaultPrevented', 'bubbles', 'cancelable', 'timeStamp', 'composed'].forEach(function (prop) {
    var get = function get() {
      throw new TypeError('Illegal invocation');
    };
    Object.defineProperty(get, 'name', {
      value: 'get ' + prop,
      configurable: true
    });
    Object.defineProperty(ShimEvent.prototype, prop, {
      enumerable: true,
      configurable: true,
      get: get
    });
  });
  {
    var get = function get() {
      throw new TypeError('Illegal invocation');
    };
    // Setters are always spec'd with one formal parameter, so `.length`
    //   must be 1 even though this throws unconditionally.
    /**
     * @param {boolean} _val
     */
    // eslint-disable-next-line no-unused-vars -- Needed for `.length`
    var set = function set(_val) {
      throw new TypeError('Illegal invocation');
    };
    Object.defineProperty(get, 'name', {
      value: 'get returnValue',
      configurable: true
    });
    Object.defineProperty(set, 'name', {
      value: 'set returnValue',
      configurable: true
    });
    Object.defineProperty(ShimEvent.prototype, 'returnValue', {
      enumerable: true,
      configurable: true,
      get: get,
      set: set
    });
  }
  ['NONE', 'CAPTURING_PHASE', 'AT_TARGET', 'BUBBLING_PHASE'].forEach(function (prop, i) {
    Object.defineProperty(ShimEvent, prop, {
      enumerable: true,
      writable: false,
      value: i
    });
    Object.defineProperty(ShimEvent.prototype, prop, {
      writable: false,
      value: i
    });
  });
  // @ts-expect-error Not part of the class body itself
  ShimEvent[Symbol.toStringTag] = 'Function';
  ShimEventProto[Symbol.toStringTag] = 'EventPrototype';
  // A real class's own `.prototype` is already non-writable/non-configurable
  //   per spec, so no explicit freeze is needed here.

  /* eslint-disable no-shadow -- Polyfill */
  /**
   * `CustomEvent extends Event` via a real `class`: `super()`'s call into
   *   `Event`'s own constructor already gives this the correct prototype
   *   chain (`CustomEvent.prototype.__proto__ === Event.prototype`) and
   *   `new.target` propagation for any further subclass.
   */
  var CustomEvent = /*#__PURE__*/function (_Event) {
    /* eslint-enable no-shadow -- Polyfill */
    /**
     * @param {string} type
     */
    function CustomEvent(type) {
      var _this;
      _classCallCheck(this, CustomEvent);
      // eslint-disable-next-line prefer-const, prefer-rest-params -- Keep signature
      var _arguments2 = Array.prototype.slice.call(arguments),
        evInit = _arguments2[1],
        _ev = _arguments2[2];
      // @ts-expect-error Casting doesn't work
      _this = _callSuper(this, CustomEvent, [type, evInit, _ev]);
      // eslint-disable-next-line consistent-this -- TS constructors can't use `@this`
      var me =
      /** @type {EventWithProps} */
      /** @type {unknown} */
      _this;
      // @ts-expect-error Symbol not part of the string index signature
      me[Symbol.toStringTag] = 'CustomEvent';
      me.toString = function () {
        return '[object CustomEvent]';
      };
      evInit || (evInit = {});
      // @ts-ignore
      me.initCustomEvent(type, evInit.bubbles, evInit.cancelable, 'detail' in evInit ? evInit.detail : null);
      return _this;
    }
    _inherits(CustomEvent, _Event);
    return _createClass(CustomEvent);
  }(Event);
  var ShimCustomEvent = CustomEvent;
  var ShimCustomEventProto = /** @type {Record<PropertyKey, unknown>} */ /** @type {unknown} */ShimCustomEvent.prototype;
  /**
   * @param {string} type
   * @param {boolean} [bubbles]
   * @param {boolean} [cancelable]
   * @param {unknown} [detail]
   * @this {EventWithProps}
   */
  ShimCustomEventProto.initCustomEvent = function initCustomEvent(type) {
    var bubbles = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    var cancelable = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    var detail = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : null;
    // WebIDL's optional args (defaulted here) keep `.length` at 1
    if (!(this instanceof ShimCustomEvent)) {
      throw new TypeError('Illegal invocation');
    }
    var _evCfg = getEvCfg(this);
    if (_evCfg._dispatched) {
      return;
    }

    // @ts-expect-error `detail` isn't part of `EventInit`, only used internally here
    // eslint-disable-next-line prefer-rest-params -- Keep signature
    initEventInternal(this, type, {
      bubbles: bubbles,
      cancelable: cancelable,
      detail: detail
    }, arguments[4]);
    if (detail !== undefined) {
      _evCfg.detail = detail;
    }
    // `initCustomEvent` deliberately excluded -- see the matching comment
    //   in `initEventInternal` for `initEvent`, above; the same reasoning
    //   applies here.
    definePassthroughProps(this, ['detail'], _evCfg, /** @type {EventWithProps} */ev.get(this));
  };
  // @ts-expect-error Not part of the class body itself
  ShimCustomEvent[Symbol.toStringTag] = 'Function';
  ShimCustomEventProto[Symbol.toStringTag] = 'CustomEventPrototype';
  {
    var _get = function _get() {
      throw new TypeError('Illegal invocation');
    };
    Object.defineProperty(_get, 'name', {
      value: 'get detail',
      configurable: true
    });
    Object.defineProperty(ShimCustomEvent.prototype, 'detail', {
      enumerable: true,
      configurable: true,
      get: _get
    });
  }
  // A real class's own `.prototype` is already non-writable/non-configurable
  //   per spec, so no explicit freeze is needed here.

  /**
   *
   * @param {EventWithProps} e
   * @returns {EventWithProps}
   */
  function copyEvent(e) {
    var bubbles = e.bubbles,
      cancelable = e.cancelable,
      detail = e.detail,
      type = e.type;
    if ('detail' in e) {
      // @ts-expect-error Casting doesn't work
      return new ShimCustomEvent(type, {
        bubbles: bubbles,
        cancelable: cancelable,
        detail: detail
      }, e);
    }
    // @ts-expect-error Casting doesn't work
    return new ShimEvent(type, {
      bubbles: bubbles,
      cancelable: cancelable
    }, e);
  }

  /**
   * @typedef {object} ListenerOptions
   * @property {boolean} [once] Remove listener after invoking once
   * @property {boolean} [passive] Don't allow `preventDefault`
   * @property {boolean} [capture] Use `_children` and set `eventPhase`
   * @property {AbortSignal} [signal] Remove the listener when this aborts
   */

  /**
   * @typedef {object} ListenerAndOptions
   * @property {Listener} listener
   * @property {ListenerOptions} options
   */

  /**
   * @typedef {object} ListenerInfo
   * @property {ListenerAndOptions[]} listenersByTypeOptions
   * @property {ListenerOptions} options
   * @property {ListenerAndOptions[]} listenersByType
   */

  /**
   * @callback Listener
   * @param {EventWithProps} e
   * @returns {boolean|void}
   */

  /**
   * Keys are event types.
   * @typedef {{[key: string]: Listener[]}} Listeners
   */

  /**
   * @typedef {{
   *   [type: string]: ListenerAndOptions[]
   * }} AllListeners
   */

  /**
   * Per spec, two `addEventListener`/`removeEventListener` calls refer to
   *   the *same* listener registration if and only if their `type`,
   *   `listener`, and `capture` all match -- `passive`/`once`/`signal` play
   *   no part in that identity (they're just per-registration behavior
   *   flags). The non-standard early/late/default listener variants
   *   (IndexedDBShim's own extension, not part of any spec) keep the
   *   original full-options-equality behavior instead, via `captureOnly`.
   * @param {ListenerOptions} a
   * @param {ListenerOptions} b
   * @param {boolean} captureOnly
   * @returns {boolean}
   */
  function optionsMatch(a, b, captureOnly) {
    if (captureOnly) {
      return Boolean(a.capture) === Boolean(b.capture);
    }
    return JSON.stringify(a) === JSON.stringify(b);
  }

  /**
   *
   * @param {AllListeners} listeners
   * @param {string} type
   * @param {boolean|ListenerOptions} options
   * @param {boolean} captureOnly
   * @returns {ListenerInfo}
   */
  function getListenersOptions(listeners, type, options, captureOnly) {
    var listenersByType = listeners[type];
    if (listenersByType === undefined) {
      listeners[type] = listenersByType = [];
    }
    var opts = typeof options === 'boolean' ? {
      capture: options
    } : options || {};
    var listenersByTypeOptions = listenersByType.filter(function (obj) {
      return optionsMatch(opts, obj.options, captureOnly);
    });
    return {
      listenersByTypeOptions: listenersByTypeOptions,
      options: opts,
      listenersByType: listenersByType
    };
  }
  var methods = {
    /**
     * @param {AllListeners} listeners
     * @param {Listener} listener
     * @param {string} type
     * @param {boolean|ListenerOptions} options
     * @param {boolean} captureOnly
     * @returns {void}
     */
    addListener: function addListener(listeners, listener, type, options, captureOnly) {
      var listenersOptions = getListenersOptions(listeners, type, options, captureOnly);
      var listenersByTypeOptions = listenersOptions.listenersByTypeOptions;
      options = listenersOptions.options;
      var listenersByType = listenersOptions.listenersByType;
      if (listenersByTypeOptions.some(function (l) {
        return l.listener === listener;
      })) {
        return;
      }
      listenersByType.push({
        listener: listener,
        options: options
      });
    },
    /**
     * @param {AllListeners} listeners
     * @param {Listener} listener
     * @param {string} type
     * @param {boolean|ListenerOptions} options
     * @param {boolean} captureOnly
     * @returns {void}
     */
    removeListener: function removeListener(listeners, listener, type, options, captureOnly) {
      var listenersOptions = getListenersOptions(listeners, type, options, captureOnly);
      var listenersByType = listenersOptions.listenersByType;
      listenersByType.some(function (l, i) {
        if (l.listener === listener && optionsMatch(listenersOptions.options, l.options, captureOnly)) {
          listenersByType.splice(i, 1);
          if (!listenersByType.length) {
            delete listeners[type];
          }
          return true;
        }
        return false;
      });
    },
    /**
     *
     * @param {AllListeners} listeners
     * @param {Listener} listener
     * @param {string} type
     * @param {boolean|ListenerOptions} options
     * @param {boolean} captureOnly
     * @returns {boolean}
     */
    hasListener: function hasListener(listeners, listener, type, options, captureOnly) {
      var listenersOptions = getListenersOptions(listeners, type, options, captureOnly);
      var listenersByTypeOptions = listenersOptions.listenersByTypeOptions;
      return listenersByTypeOptions.some(function (l) {
        return l.listener === listener;
      });
    }
  };

  /* eslint-disable no-shadow -- Polyfill */
  /**
   * A real, constructible, subclassable `EventTarget`: `new EventTarget()`
   *   works directly, and so does `class Foo extends EventTarget {}` (its
   *   `super()` call runs this same constructor body, with `new.target` set
   *   to `Foo`, which is all a plain, non-`class` base needs to support
   *   subclassing correctly -- the engine already gives `this` the
   *   subclass's own prototype).
   */
  var EventTarget = /*#__PURE__*/_createClass(/* eslint-enable no-shadow -- Polyfill */
  /**
   * Per WebIDL (`constructor();`), this takes no arguments -- declaring a
   *   formal parameter here (even an optional one) would give
   *   `EventTarget.length` the wrong value for idlharness.js's own
   *   "interface object length" check. `EventTargetFactory.createInstance`
   *   (the only place custom, non-standard per-instance options are
   *   actually used) never calls this constructor at all -- it borrows
   *   this class's `.prototype` directly for its own separate function --
   *   so there's no internal caller that needs to pass options through
   *   here either.
   */
  function EventTarget() {
    _classCallCheck(this, EventTarget);
    // eslint-disable-next-line consistent-this -- TS constructors can't use `@this`
    var me = /** @type {EventTargetInstance} */ /** @type {unknown} */this;
    me.__setOptions();
  });
  /**
   * @typedef {"addEarlyEventListener"|"removeEarlyEventListener"|"hasEarlyEventListener"
   *   |"addEventListener"|"removeEventListener"|"hasEventListener"
   *   |"addLateEventListener"|"removeLateEventListener"|"hasLateEventListener"
   *   |"addDefaultEventListener"|"removeDefaultEventListener"|"hasDefaultEventListener"
   * } ListenerName
   */
  Object.assign(EventTarget.prototype, ['Early', '', 'Late', 'Default'].reduce(function (/** @type {{[key: string]: Function}} */
  obj, listenerType) {
    ['add', 'remove', 'has'].forEach(function (method) {
      var mainMethod = /** @type {ListenerName} */method + listenerType + 'EventListener';
      /**
       * @param {string} type
       * @param {Listener|{handleEvent: Listener}} listener
       * @this {EventTargetInstance}
       * @returns {boolean|void}
       */
      obj[mainMethod] = function (type, listener) {
        var _this2 = this;
        if (!(this instanceof EventTarget)) {
          throw new TypeError('Illegal invocation');
        }
        if (arguments.length < 2) {
          throw new TypeError('2 or more arguments required');
        }
        if (typeof type !== 'string') {
          // @ts-expect-error It's ok to construct
          throw new ShimDOMException$1('UNSPECIFIED_EVENT_TYPE_ERR', 'UNSPECIFIED_EVENT_TYPE_ERR');
        }
        // eslint-disable-next-line prefer-rest-params -- Keep signature
        var options = arguments[2]; // We keep the listener `length` as per WebIDL
        try {
          // `listener` is nullable per WebIDL (`EventListener?`), and
          //   the `in` operator throws for a `null`/non-object RHS,
          //   so only look for `handleEvent` on an actual object.
          // As per code such as the following, handleEvent may throw,
          //  but is uncaught
          // https://github.com/web-platform-tests/wpt/blob/master/IndexedDB/fire-error-event-exception.html#L54-L56
          if (listener && _typeof(listener) === 'object' && 'handleEvent' in listener && listener.handleEvent.bind) {
            listener = listener.handleEvent.bind(listener);
          }
        } catch (err) {
          // eslint-disable-next-line no-console -- Feedback to user
          console.log('Uncaught `handleEvent` error', err);
        }
        var arrStr = /** @type {"_earlyListeners"|"_listeners"|"_lateListeners"|"_defaultListeners"} */
        '_' + listenerType.toLowerCase() + (listenerType === '' ? 'l' : 'L') + 'isteners';
        if (!Object.hasOwn(this, arrStr)) {
          Object.defineProperty(this, arrStr, {
            value: {}
          });
        }
        var meth = /** @type {"addListener"|"removeListener"|"hasListener"} */
        method + 'Listener';
        // Per spec, only `capture` distinguishes one standard listener
        //   registration from another (`passive`/`once`/`signal` don't);
        //   the non-standard early/late/default variants keep comparing
        //   the full options object instead -- see `optionsMatch`.
        var captureOnly = listenerType === '';
        var finalOptions = options;
        if (captureOnly && method === 'add') {
          // Per spec, `addEventListener`'s options argument is
          //   converted to a full `AddEventListenerOptions` dictionary
          //   -- reading `capture`/`once`/`passive` (and `signal`, if
          //   present) off it -- the moment the call is made,
          //   regardless of whether all of those values end up used
          //   (e.g. `passive`/`once` aren't part of the identity
          //   comparison above, but a getter on them must still be
          //   observed to have run). `removeEventListener`/
          //   `hasEventListener` only accept `EventListenerOptions`
          //   (just `capture`), so they're deliberately excluded here.
          var rawOptions = typeof options === 'boolean' ? {
            capture: options
          } : options || {};
          finalOptions = /** @type {ListenerOptions} */{
            capture: Boolean(rawOptions.capture),
            once: Boolean(rawOptions.once),
            passive: Boolean(rawOptions.passive)
          };
          if ('signal' in rawOptions) {
            finalOptions.signal = rawOptions.signal;
          }
        }
        if (method === 'add' && finalOptions && _typeof(finalOptions) === 'object' && 'signal' in finalOptions) {
          var _finalOptions = finalOptions,
            signal = _finalOptions.signal;
          // `AddEventListenerOptions.signal` is a non-nullable `AbortSignal`
          //   per WebIDL, so converting `null` (or anything else that
          //   isn't a real `AbortSignal`) throws, matching a real
          //   browser's dictionary-member type conversion. Duck-typed
          //   rather than `instanceof AbortSignal`: a caller's signal
          //   may come from a different realm than this module's own
          //   (e.g. constructed inside a `vm` sandbox), whose
          //   `AbortSignal` is a distinct class with its own separate
          //   identity, failing a same-realm `instanceof` check
          //   despite being a perfectly genuine signal.
          if (!signal || _typeof(signal) !== 'object' || typeof signal.aborted !== 'boolean' || typeof signal.addEventListener !== 'function') {
            throw new TypeError("Failed to convert value to 'AbortSignal'.");
          }
          if (signal.aborted) {
            return undefined;
          }
          var removeMethod = /** @type {"removeEventListener"|"removeEarlyEventListener"|"removeLateEventListener"|"removeDefaultEventListener"} */
          'remove' + listenerType + 'EventListener';
          signal.addEventListener('abort', function () {
            _this2[removeMethod](type, listener, finalOptions);
          }, {
            once: true
          });
        }
        return methods[meth](/** @type {AllListeners} */this[arrStr], /** @type {Listener} */listener, type, finalOptions, captureOnly);
      };
      // Assigned via a computed (`obj[mainMethod] = ...`) member
      // expression, so per spec it never gets an inferred `.name` --
      // matters for idlharness.js's "property has wrong .name" checks on
      // e.g. `addEventListener`/`removeEventListener`.
      Object.defineProperty(obj[mainMethod], 'name', {
        value: mainMethod,
        configurable: true
      });
    });
    return obj;
  }, {}));
  Object.assign(EventTarget.prototype, {
    _legacyOutputDidListenersThrowCheck: undefined,
    /**
     * @param {CustomOptions} [customOptions]
     * @this {EventTargetInstance}
     * @returns {void}
     */
    __setOptions: function __setOptions(customOptions) {
      customOptions || (customOptions = {});
      // Todo: Make into event properties?
      this._defaultSync = customOptions.defaultSync;
      this._extraProperties = customOptions.extraProperties || [];
      if (customOptions.legacyOutputDidListenersThrowFlag) {
        // IndexedDB
        this._legacyOutputDidListenersThrowCheck = true;
        this._extraProperties.push('__legacyOutputDidListenersThrowError');
      }
    },
    /**
     * @param {EventWithProps} e
     * @this {EventTargetInstance & {
     *   _dispatchEvent: (e: EventWithProps, setTarget: boolean) => boolean,
     * }}
     * @returns {boolean}
     */
    dispatchEvent: function dispatchEvent(e) {
      return this._dispatchEvent(e, true);
    },
    /**
     * @param {EventWithProps} e
     * @param {boolean} setTarget
     * @this {EventTargetInstance}
     * @returns {boolean}
     */
    _dispatchEvent: function _dispatchEvent(e, setTarget) {
      var _this3 = this;
      ['early', '', 'late', 'default'].forEach(function (listenerType) {
        var arrStr = /** @type {"_earlyListeners"|"_listeners"|"_lateListeners"|"_defaultListeners"} */
        '_' + listenerType + (listenerType === '' ? 'l' : 'L') + 'isteners';
        if (!Object.hasOwn(_this3, arrStr)) {
          Object.defineProperty(_this3, arrStr, {
            value: {}
          });
        }
      });
      var _evCfg = evCfg.get(e);
      if (_evCfg && setTarget && _evCfg._dispatched) {
        // @ts-expect-error It's ok to construct
        throw new ShimDOMException$1('The object is in an invalid state.', 'InvalidStateError');
      }

      /** @type {EventWithProps} */
      var eventCopy;
      if (_evCfg) {
        eventCopy = e;
      } else {
        eventCopy = copyEvent(e);
        _evCfg = getEvCfg(eventCopy);
        _evCfg._dispatched = true;

        /** @type {string[]} */
        this._extraProperties.forEach(function (prop) {
          if (Reflect.has(e, prop)) {
            /** @type {PropertyDescriptorMap} */eventCopy[prop] = /** @type {PropertyDescriptorMap} */e[prop]; // Todo: Put internal to `ShimEvent`?
          }
        });
      }
      var _eventCopy = eventCopy,
        rawType = _eventCopy.type;
      var type = /** @type {string} */rawType;
      var cfg = getEvCfg(eventCopy);

      /**
       * @returns {EventTargetInstance}
       */
      function getTarget() {
        return /** @type {EventTargetInstance} */eventCopy.target;
      }

      /**
       *
       * @returns {void}
       */
      function finishEventDispatch() {
        cfg.eventPhase = phases.NONE;
        cfg.currentTarget = null;
        cfg._dispatchFlag = false;
        delete cfg._children;
      }
      /**
       *
       * @returns {void}
       */
      function invokeDefaults() {
        // Ignore stopPropagation from defaults
        cfg._stopImmediatePropagation = undefined;
        cfg._stopPropagation = undefined;
        // We check here for whether we should invoke since may have changed since timeout (if late listener prevented default)
        if (!eventCopy.defaultPrevented || !cfg.cancelable) {
          // 2nd check should be redundant
          cfg.eventPhase = phases.AT_TARGET; // Temporarily set before we invoke default listeners
          getTarget().invokeCurrentListeners(/** @type {AllListeners} */getTarget()._defaultListeners, eventCopy, type);
        }
        finishEventDispatch();
      }
      var continueEventDispatch = function continueEventDispatch() {
        // Ignore stop propagation of user now
        cfg._stopImmediatePropagation = undefined;
        cfg._stopPropagation = undefined;
        if (!_this3._defaultSync) {
          setTimeout(invokeDefaults, 0);
        } else {
          invokeDefaults();
        }
        cfg.eventPhase = phases.AT_TARGET; // Temporarily set before we invoke late listeners
        // Sync default might have stopped
        if (!cfg._stopPropagation) {
          cfg._stopImmediatePropagation = undefined;
          cfg._stopPropagation = undefined;
          // We could allow stopPropagation by only executing upon (cfg._stopPropagation)
          getTarget().invokeCurrentListeners(/** @type {AllListeners} */getTarget()._lateListeners, eventCopy, type);
        }
        finishEventDispatch();
        return !eventCopy.defaultPrevented;
      };
      if (setTarget) {
        cfg.target = this;
      }
      switch ('eventPhase' in eventCopy && eventCopy.eventPhase) {
        case phases.CAPTURING_PHASE:
          {
            if (cfg._stopPropagation) {
              return continueEventDispatch();
            }
            this.invokeCurrentListeners(/** @type {AllListeners} */this._listeners, eventCopy, type);
            var child = cfg._children && cfg._children.length && cfg._children.pop();
            if (!child || child === eventCopy.target) {
              cfg.eventPhase = phases.AT_TARGET;
            }
            if (child) {
              child._defaultSync = this._defaultSync;
            }
            /* c8 ignore next -- `cfg._children` always has exactly as many entries as remaining capturing-phase steps (built from the same walk that starts this phase), so `child` is never falsy here; the `|| this` fallback is defensive only */
            return (child || this)._dispatchEvent(eventCopy, false);
          }
        case phases.AT_TARGET:
          if (cfg._stopPropagation) {
            return continueEventDispatch();
          }
          this.invokeCurrentListeners(/** @type {AllListeners} */this._listeners, eventCopy, type, true);
          if (!cfg.bubbles) {
            return continueEventDispatch();
          }
          cfg.eventPhase = phases.BUBBLING_PHASE;
          return this._dispatchEvent(eventCopy, false);
        case phases.BUBBLING_PHASE:
          {
            if (cfg._stopPropagation) {
              return continueEventDispatch();
            }
            var parent = this.__getParent && this.__getParent();
            if (!parent) {
              return continueEventDispatch();
            }
            parent.invokeCurrentListeners(/** @type {AllListeners} */parent._listeners, eventCopy, type, true);
            parent._defaultSync = this._defaultSync;
            return parent._dispatchEvent(eventCopy, false);
          }
        case phases.NONE:
        default:
          {
            // The full target-to-root path, computed once up front (used
            //   by `composedPath()`) -- kept separate from `cfg._children`
            //   below, which is consumed as a stack while walking back
            //   down during the capturing phase.
            /* eslint-disable consistent-this -- Readability */
            /** @type {EventTargetInstance[]} */
            var path = [this];
            /** @type {EventTargetInstance|null} */
            var pathNode = this;
            /* eslint-enable consistent-this -- Readability */
            while (pathNode.__getParent && (pathNode = pathNode.__getParent()) !== null) {
              path.push(pathNode);
            }
            cfg._path = path;
            cfg._dispatchFlag = true;
            cfg.eventPhase = phases.AT_TARGET; // Temporarily set before we invoke early listeners
            this.invokeCurrentListeners(/** @type {AllListeners} */this._earlyListeners, eventCopy, type);
            if (!('__getParent' in this)) {
              cfg.eventPhase = phases.AT_TARGET;
              return this._dispatchEvent(eventCopy, false);
            }

            /* eslint-disable consistent-this -- Readability */
            /** @type {EventTargetInstance|null} */
            var par = this;
            var root_ = this;
            /* eslint-enable consistent-this -- Readability */
            while (par.__getParent && (par = par.__getParent()) !== null) {
              if (!cfg._children) {
                cfg._children = [];
              }
              cfg._children.push(root_);
              root_ = par;
            }
            root_._defaultSync = this._defaultSync;
            cfg.eventPhase = phases.CAPTURING_PHASE;
            return root_._dispatchEvent(eventCopy, false);
          }
      }
    },
    /**
     * @param {AllListeners} listeners
     * @param {EventWithProps} eventCopy
     * @param {string} type
     * @param {boolean} [checkOnListeners]
     * @this {EventTargetInstance}
     * @returns {boolean}
     */
    invokeCurrentListeners: function invokeCurrentListeners(listeners, eventCopy, type, checkOnListeners) {
      var _this4 = this;
      var _evCfg = getEvCfg(eventCopy);
      _evCfg.currentTarget = this;

      // `captureOnly` is irrelevant here: only `listOpts.listenersByType`
      //   (the full, unfiltered list for this type) is used below, never
      //   the options-filtered `listenersByTypeOptions`.
      var listOpts = getListenersOptions(listeners, type, {}, false);
      var liveListenersByType = listOpts.listenersByType;
      // eslint-disable-next-line unicorn/prefer-spread -- Performance?
      var listenersByType = liveListenersByType.concat();
      var dummyIPos = listenersByType.length ? 1 : 0;

      // eslint-disable-next-line unicorn/no-unused-array-method-return -- Shortcircuiting
      listenersByType.some(function (listenerObj, i) {
        if (_evCfg._stopImmediatePropagation) {
          return true;
        }
        // A listener removed by an earlier callback in this same pass
        //   (e.g. via an aborted `signal`, or a plain `removeEventListener`
        //   call from within a sibling listener) must not be invoked,
        //   even though it was still present in the snapshot taken at
        //   the start of this pass.
        if (!liveListenersByType.includes(listenerObj)) {
          return false;
        }
        var onListener = checkOnListeners ? _this4['on' + type] : null;
        if (i === dummyIPos && typeof onListener === 'function') {
          // We don't splice this in as could be overwritten; executes here per
          //    https://html.spec.whatwg.org/multipage/webappapis.html#event-handler-attributes:event-handlers-14
          _this4.tryCatch(eventCopy, function () {
            var ret = onListener.call(eventCopy.currentTarget, eventCopy);
            if (ret === false) {
              /** @type {() => void} */eventCopy.preventDefault();
            }
          });
        }
        var options = listenerObj.options;
        var once = options.once,
          passive = options.passive,
          capture = options.capture;
        _evCfg._passive = passive;
        if (capture && eventCopy.target !== eventCopy.currentTarget && eventCopy.eventPhase === phases.CAPTURING_PHASE || eventCopy.eventPhase === phases.AT_TARGET || !capture && eventCopy.target !== eventCopy.currentTarget && eventCopy.eventPhase === phases.BUBBLING_PHASE) {
          var listener = listenerObj.listener;
          // Per spec, a `once` listener is removed *before* it's
          //   invoked, not after: a reentrant dispatch from within the
          //   listener itself (e.g. dispatching the same event type
          //   again synchronously) must not see it as still registered.
          if (once) {
            _this4.removeEventListener(type, listener, options);
          }
          _this4.tryCatch(eventCopy, function () {
            listener.call(eventCopy.currentTarget, eventCopy);
          });
        }
        return false;
      });
      this.tryCatch(eventCopy, function () {
        var onListener = checkOnListeners ? _this4['on' + type] : null;
        if (typeof onListener === 'function' && listenersByType.length < 2) {
          var ret = onListener.call(eventCopy.currentTarget, eventCopy); // Won't have executed if too short
          if (ret === false) {
            /** @type {() => void} */eventCopy.preventDefault();
          }
        }
      });
      return !eventCopy.defaultPrevented;
    },
    /* eslint-disable promise/prefer-await-to-callbacks -- Try-catch */
    /**
     * @param {EventWithProps} evt
     * @param {() => void} cb
     * @returns {void}
     */
    tryCatch: function tryCatch(evt, cb) {
      /* eslint-enable promise/prefer-await-to-callbacks -- Try-catch */
      try {
        // Per MDN: Exceptions thrown by event handlers are reported
        //    as uncaught exceptions; the event handlers run on a nested
        //    callstack: they block the caller until they complete, but
        //    exceptions do not propagate to the caller.
        // eslint-disable-next-line promise/prefer-await-to-callbacks --  Try-catch
        cb();
      } catch (err) {
        this.triggerErrorEvent(err, evt);
      }
    },
    /**
     * @param {unknown} err
     * @param {EventWithProps} evt
     * @returns {void}
     */
    triggerErrorEvent: function triggerErrorEvent(err, evt) {
      var error = typeof err === 'string' ? new Error('Uncaught exception: ' + err) : err;
      var triggerGlobalErrorEvent;
      var useNodeImpl = false;
      if (typeof window === 'undefined' || typeof ErrorEvent === 'undefined' || window && (typeof window === "undefined" ? "undefined" : _typeof(window)) === 'object' && !window.dispatchEvent) {
        useNodeImpl = true;
        triggerGlobalErrorEvent = function triggerGlobalErrorEvent() {
          setTimeout(function () {
            // Node won't be able to catch in this way if we throw in the main thread
            // console.log(err); // Should we auto-log for user?
            throw error; // Let user listen to `process.on('uncaughtException', (err) => {});`
          }, 0);
        };
      } else {
        triggerGlobalErrorEvent = function triggerGlobalErrorEvent() {
          // See https://developer.mozilla.org/en-US/docs/Web/API/GlobalEventHandlers/onerror
          //     and https://github.com/w3c/IndexedDB/issues/49

          // Note that a regular Event will properly trigger
          //     `window.addEventListener('error')` handlers, but it will not trigger
          //     `window.onerror` as per https://html.spec.whatwg.org/multipage/webappapis.html#handler-onerror
          // Note also that the following line won't handle `window.addEventListener` handlers
          //        if (window.onerror) window.onerror(error.message, err.fileName, err.lineNumber, error.columnNumber, error);

          // `ErrorEvent` properly triggers `window.onerror` and `window.addEventListener('error')` handlers
          var errEv = new ErrorEvent('error', {
            error: err,
            message: /** @type {Error} */error.message || '',
            // We can't get the actually useful user's values!
            filename: /** @type {Error & {fileName: string}} */error.fileName || '',
            lineno: /** @type {Error & {lineNumber: Integer}} */error.lineNumber || 0,
            colno: /** @type {Error & {columnNumber: Integer}} */error.columnNumber || 0
          });
          window.dispatchEvent(errEv);
          // console.log(err); // Should we auto-log for user?
        };
      }

      // Todo: This really should always run here but as we can't set the global
      //     `window` (e.g., using jsdom) since `setGlobalVars` becomes unable to
      //     shim `indexedDB` in such a case currently (apparently due to
      //     <https://github.com/axemclion/IndexedDBShim/issues/280>), we can't
      //     avoid the above Node implementation (which, while providing some
      //     fallback mechanism, is unstable)
      if (!useNodeImpl || !this._legacyOutputDidListenersThrowCheck) {
        triggerGlobalErrorEvent();
      }

      // See https://dom.spec.whatwg.org/#concept-event-listener-inner-invoke and
      //    https://github.com/w3c/IndexedDB/issues/140 (also https://github.com/w3c/IndexedDB/issues/49 )
      if (this._legacyOutputDidListenersThrowCheck) {
        evt.__legacyOutputDidListenersThrowError = error;
      }
    }
  });
  // @ts-expect-error Not part of the class body itself
  EventTarget.prototype[Symbol.toStringTag] = 'EventTargetPrototype';
  // A real class's own `.prototype` is already non-writable/non-configurable
  //   per spec, so no explicit freeze is needed here (unlike `ShimEvent`/
  //   `ShimCustomEvent`, which remain plain functions for now).

  var ShimEventTarget = EventTarget;
  var EventTargetFactory = {
    /**
     * @param {CustomOptions} [customOptions]
     * @returns {EventTarget}
     */
    createInstance: function createInstance(customOptions) {
      /* eslint-disable func-name-matching -- Shim vs. Polyfill */
      /* eslint-disable no-shadow -- Polyfill */
      /**
       * @class
       * @this {EventTargetInstance}
       */
      var ET = function EventTarget() {
        /* eslint-enable no-shadow -- Polyfill */
        /* eslint-enable func-name-matching -- Shim vs. Polyfill */
        this.__setOptions(customOptions);
      };
      ET.prototype = ShimEventTarget.prototype;
      // @ts-expect-error Casting doesn't work
      return new ET();
    }
  };
  EventTarget.ShimEvent = ShimEvent;
  EventTarget.ShimCustomEvent = ShimCustomEvent;
  EventTarget.ShimDOMException = ShimDOMException$1;
  EventTarget.ShimEventTarget = EventTarget;
  EventTarget.EventTargetFactory = EventTargetFactory;

  /**
   * @typedef {T[keyof T]} ValueOf<T>
   * @template T
   */

  /**
   * @typedef {{unlink: (path: string, cb: import('fs').NoParamCallback) => void}} FSApi
   */

  /**
   * @typedef {{
   *   DEBUG: boolean,
   *   cacheDatabaseInstances: boolean,
   *   autoName: boolean,
   *   fullIDLSupport: boolean,
   *   checkOrigin: boolean,
   *   cursorPreloadPackSize: number,
   *   UnicodeIDStart: string,
   *   UnicodeIDContinue: string,
   *   registerSCA: (
   *     preset: import('typeson').Preset
   *   ) => import('typeson').Preset,
   *   avoidAutoShim: boolean,
   *   win: {
   *     openDatabase: (name: string, version: string, displayName: string, estimatedSize: number) =>
   *       import('websql-configurable/lib/websql/WebSQLDatabase.js').default
   *   },
   *   DEFAULT_DB_SIZE: number,
   *   useSQLiteIndexes: boolean,
   *   fs: FSApi,
   *   addNonIDBGlobals: boolean,
   *   replaceNonIDBGlobals: boolean,
   *   escapeDatabaseName: (name: string) => string,
   *   unescapeDatabaseName: (name: string) => string,
   *   databaseCharacterEscapeList: string|false,
   *   databaseNameLengthLimit: number|false,
   *   escapeNFDForDatabaseNames: boolean,
   *   addSQLiteExtension: boolean,
   *   memoryDatabase: string|null|undefined,
   *   deleteDatabaseFiles: boolean,
   *   databaseBasePath: string,
   *   sysDatabaseBasePath: string,
   *   sqlBusyTimeout: number,
   *   sqlTrace: () => void,
   *   sqlProfile: () => void,
   *   sqlMemoryQuota: number,
   *   escapeNULForSQLiteStatements: boolean,
   *   createIndexes: boolean
   * }} ConfigValues
   */

  /**
   * @typedef {ValueOf<ConfigValues>} ConfigValue
   */

  /** @type {{[key: string]: ConfigValue}} */
  var map = {};
  var CFG = /** @type {ConfigValues} */{};

  /**
   * @typedef {keyof ConfigValues} KeyofConfigValues
   */

  /**
   * @typedef {KeyofConfigValues[]} Config
   */

  /** @type {Config} */
  // eslint-disable-next-line unicorn/no-top-level-side-effects -- Would be good
  [
  // Boolean for verbose reporting
  'DEBUG',
  // Effectively defaults to false (ignored unless `true`)

  // Boolean (effectively defaults to true) on whether to cache WebSQL
  //  `openDatabase` instances
  'cacheDatabaseInstances',
  // Boolean on whether to auto-name databases (based on an
  //   auto-increment) when the empty string is supplied; useful with
  //   `memoryDatabase`; defaults to `false` which means the empty string
  //   will be used as the (valid) database name
  'autoName',
  // Determines whether the slow-performing `Object.setPrototypeOf`
  //    calls required for full WebIDL compliance will be used. Probably
  //    only needed for testing or environments where full introspection
  //    on class relationships is required; see
  //    https://stackoverflow.com/questions/41927589/rationales-consequences-of-webidl-class-inheritance-requirements
  'fullIDLSupport',
  // Effectively defaults to false (ignored unless `true`)

  // Boolean on whether to perform origin checks in `IDBFactory` methods
  // Effectively defaults to `true` (must be set to `false` to cancel checks)
  'checkOrigin',
  // Used by `IDBCursor` continue methods for number of records to cache;
  //  Defaults to 100
  'cursorPreloadPackSize',
  // See optional API (`shimIndexedDB.__setUnicodeIdentifiers`);
  //    or just use the Unicode builds which invoke this method
  //    automatically using the large, fully spec-compliant, regular
  //    expression strings of `src/UnicodeIdentifiers.js`)
  // In the non-Unicode builds, defaults to /[$A-Z_a-z]/
  'UnicodeIDStart',
  // In the non-Unicode builds, defaults to /[$0-9A-Z_a-z]/
  'UnicodeIDContinue',
  // Used by Sca.js for optional restructuring of typeson-registry
  //   Structured Cloning Algorithm; should only be needed for ensuring data
  //   created in 3.* versions of IndexedDBShim continue to work; see the
  //   library `typeson-registry-sca-reverter` to get a function to do this
  'registerSCA',
  // BROWSER-SPECIFIC CONFIG
  'avoidAutoShim',
  // Where WebSQL is detected but where `indexedDB` is
  //    missing or poor support is known (non-Chrome Android or
  //    non-Safari iOS9), the shim will be auto-applied without
  //   `shimIndexedDB.__useShim()`. Set this to `true` to avoid forcing
  //    the shim for such cases.

  // -----------SQL CONFIG----------
  // Object (`window` in the browser) on which there may be an
  //  `openDatabase` method (if any) for WebSQL. (The browser
  //  throws if attempting to call `openDatabase` without the window
  //  so this is why the config doesn't just allow the function.)
  // Defaults to `window` or `self` in browser builds or
  //  a singleton object with the `openDatabase` method set to
  //  the "websql" package in Node.
  'win',
  // For internal `openDatabase` calls made by `IDBFactory` methods;
  //  per the WebSQL spec, "User agents are expected to use the display name
  //  and the estimated database size to optimize the user experience.
  //  For example, a user agent could use the estimated size to suggest an
  //  initial quota to the user. This allows a site that is aware that it
  //  will try to use hundreds of megabytes to declare this upfront, instead
  //  of the user agent prompting the user for permission to increase the
  //  quota every five megabytes."
  // Defaults to (4 * 1024 * 1024) or (25 * 1024 * 1024) in Safari
  'DEFAULT_DB_SIZE',
  // Whether to create indexes on SQLite tables (and also whether to try
  //   dropping)
  // Effectively defaults to `false` (ignored unless `true`)
  'useSQLiteIndexes',
  // NODE-IMPINGING SETTINGS (created for sake of limitations in Node
  //    or desktop file system implementation but applied by default in
  //    browser for parity)

  // File system module with `unlink` to remove deleted database files
  'fs',
  // Used when setting global shims to determine whether to try to add
  //   other globals shimmed by the library (`ShimDOMException`,
  //   `ShimDOMStringList`, `ShimEvent`, `ShimCustomEvent`, `ShimEventTarget`)
  // Effectively defaults to `false` (ignored unless `true`)
  'addNonIDBGlobals',
  // Used when setting global shims to determine whether to try to overwrite
  //   other globals shimmed by the library (`DOMException`, `DOMStringList`,
  //   `Event`, `CustomEvent`, `EventTarget`)
  // Effectively defaults to `false` (ignored unless `true`)
  'replaceNonIDBGlobals',
  // Overcoming limitations with node-sqlite3/storing database name on
  //   file systems
  // https://en.wikipedia.org/wiki/Filename#Reserved_characters_and_words
  // Defaults to prefixing database with `D_`, escaping
  //   `databaseCharacterEscapeList`, escaping NUL, and
  //   escaping upper case letters, as well as enforcing
  //   `databaseNameLengthLimit`
  'escapeDatabaseName',
  // Not used internally; usable as a convenience method
  'unescapeDatabaseName',
  // Defaults to global regex representing the following
  //   (characters nevertheless commonly reserved in modern,
  //   Unicode-supporting systems): 0x00-0x1F 0x7F " * / : < > ? \ |
  'databaseCharacterEscapeList',
  // Defaults to 254 (shortest typical modern file length limit)
  'databaseNameLengthLimit',
  // Boolean defaulting to true on whether to escape NFD-escaping
  //   characters to avoid clashes on MacOS which performs NFD on files
  'escapeNFDForDatabaseNames',
  // Boolean on whether to add the `.sqlite` extension to file names;
  //   defaults to `true`
  'addSQLiteExtension',
  // Various types of in-memory databases that can auto-delete
  ['memoryDatabase',
  /**
   * `null`/`undefined` are accepted (and left unvalidated against the
   *   regex below) specifically so this can be reset back to its
   *   unset/disabled state after being set: unlike other `CFG`
   *   boolean-ish switches (e.g. `sqlMemoryQuota`, which is checked
   *   with a falsy `if (CFG.sqlMemoryQuota)`), `memoryDatabase`'s own
   *   usage sites check `typeof CFG.memoryDatabase === 'string'`, so
   *   even the empty string counts as "on" (it's a distinct, valid
   *   in-memory mode of its own -- an unnamed private temporary
   *   database -- not an "off" state). Without this, once set to any
   *   string there would be no value passable back through this same
   *   validator that turns `useMemoryDatabase` false again.
   * @param {string|null|undefined} val
   * @throws {TypeError}
   * @returns {void}
   */
  function (val) {
    if (val === null || val === undefined) {
      return;
    }
    if (!/^(?::memory:|file::memory:(\?(?:[\0-"\$-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*)?(#(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*)?)?$/.test(/** @type {string} */val)) {
      throw new TypeError('`memoryDatabase` must be `null`/`undefined` (to reset it to disabled), the empty string, ' + '":memory:", or a "file::memory:[?queryString][#hash] URL".');
    }
  }],
  // NODE-SPECIFIC CONFIG
  // Boolean on whether to delete the database file itself after
  //   `deleteDatabase`; defaults to `true` as the database will be empty
  'deleteDatabaseFiles', 'databaseBasePath', 'sysDatabaseBasePath',
  // NODE-SPECIFIC WEBSQL CONFIG
  'sqlBusyTimeout',
  // Defaults to 1000
  'sqlTrace',
  // Callback not used by default
  'sqlProfile',
  // Callback not used by default
  // Defaults to true except in Node builds where we can preserve literal NUL with better-sqlite3
  'escapeNULForSQLiteStatements', 'sqlMemoryQuota', 'createIndexes'].forEach(function (prop) {
    /** @type {(val: ConfigValue) => void} */
    var validator;
    if (Array.isArray(prop)) {
      var _prop = prop;
      var _prop2 = _slicedToArray(_prop, 2);
      prop = _prop2[0];
      validator = _prop2[1];
    }
    Object.defineProperty(CFG, prop, {
      get: function get() {
        return map[prop];
      },
      set: function set(val) {
        if (validator) {
          validator(val);
        }
        map[prop] = val;
      }
    });
  });

  // @ts-nocheck

  var regex = /[\xC0-\xC5\xC7-\xCF\xD1-\xD6\xD9-\xDD\xE0-\xE5\xE7-\xEF\xF1-\xF6\xF9-\xFD\xFF-\u010F\u0112-\u0125\u0128-\u0130\u0134-\u0137\u0139-\u013E\u0143-\u0148\u014C-\u0151\u0154-\u0165\u0168-\u017E\u01A0\u01A1\u01AF\u01B0\u01CD-\u01DC\u01DE-\u01E3\u01E6-\u01F0\u01F4\u01F5\u01F8-\u021B\u021E\u021F\u0226-\u0233\u0344\u0385\u0386\u0388-\u038A\u038C\u038E-\u0390\u03AA-\u03B0\u03CA-\u03CE\u03D3\u03D4\u0400\u0401\u0403\u0407\u040C-\u040E\u0419\u0439\u0450\u0451\u0453\u0457\u045C-\u045E\u0476\u0477\u04C1\u04C2\u04D0-\u04D3\u04D6\u04D7\u04DA-\u04DF\u04E2-\u04E7\u04EA-\u04F5\u04F8\u04F9\u0622-\u0626\u06C0\u06C2\u06D3\u0929\u0931\u0934\u0958-\u095F\u09CB\u09CC\u09DC\u09DD\u09DF\u0A33\u0A36\u0A59-\u0A5B\u0A5E\u0B48\u0B4B\u0B4C\u0B5C\u0B5D\u0B94\u0BCA-\u0BCC\u0C48\u0CC0\u0CC7\u0CC8\u0CCA\u0CCB\u0D4A-\u0D4C\u0DDA\u0DDC-\u0DDE\u0F43\u0F4D\u0F52\u0F57\u0F5C\u0F69\u0F73\u0F75\u0F76\u0F78\u0F81\u0F93\u0F9D\u0FA2\u0FA7\u0FAC\u0FB9\u1026\u1B06\u1B08\u1B0A\u1B0C\u1B0E\u1B12\u1B3B\u1B3D\u1B40\u1B41\u1B43\u1E00-\u1E99\u1E9B\u1EA0-\u1EF9\u1F00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FC1-\u1FC4\u1FC6-\u1FD3\u1FD6-\u1FDB\u1FDD-\u1FEE\u1FF2-\u1FF4\u1FF6-\u1FFC\u212B\u219A\u219B\u21AE\u21CD-\u21CF\u2204\u2209\u220C\u2224\u2226\u2241\u2244\u2247\u2249\u2260\u2262\u226D-\u2271\u2274\u2275\u2278\u2279\u2280\u2281\u2284\u2285\u2288\u2289\u22AC-\u22AF\u22E0-\u22E3\u22EA-\u22ED\u2ADC\u304C\u304E\u3050\u3052\u3054\u3056\u3058\u305A\u305C\u305E\u3060\u3062\u3065\u3067\u3069\u3070\u3071\u3073\u3074\u3076\u3077\u3079\u307A\u307C\u307D\u3094\u309E\u30AC\u30AE\u30B0\u30B2\u30B4\u30B6\u30B8\u30BA\u30BC\u30BE\u30C0\u30C2\u30C5\u30C7\u30C9\u30D0\u30D1\u30D3\u30D4\u30D6\u30D7\u30D9\u30DA\u30DC\u30DD\u30F4\u30F7-\u30FA\u30FE\uAC00-\uD7A3\uFB1D\uFB1F\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFB4E]|\uD801[\uDDC9\uDDE4]|\uD804[\uDC9A\uDC9C\uDCAB\uDD2E\uDD2F\uDF4B\uDF4C\uDF83\uDF85\uDF8E\uDF91\uDFC5\uDFC7\uDFC8]|\uD805[\uDCBB\uDCBC\uDCBE\uDDBA\uDDBB]|\uD806\uDD38|\uD818[\uDD21-\uDD28]|\uD81B[\uDD68-\uDD6A]|\uD834[\uDD5E-\uDD64\uDDBB-\uDDC0]/;

  /**
   * @typedef {number} Integer
   */

  /**
   * @param {string} arg
   * @returns {string}
   */
  function escapeUnmatchedSurrogates(arg) {
    // https://stackoverflow.com/a/6701665/271577
    return arg.replaceAll(/((?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])))(?!(?:(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))|(^|(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))((?:(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))/g, function (_, unmatchedHighSurrogate, precedingLow, unmatchedLowSurrogate) {
      // Could add a corresponding surrogate for compatibility with `node-sqlite3`: https://bugs.python.org/issue12569 and https://stackoverflow.com/a/6701665/271577
      //   but Chrome having problems
      return unmatchedHighSurrogate ? '^2' + unmatchedHighSurrogate.codePointAt().toString(16).padStart(4, '0') : (precedingLow || '') + '^3' + unmatchedLowSurrogate.codePointAt().toString(16).padStart(4, '0');
    });
  }

  /**
   * @param {string} arg
   * @returns {string}
   */
  function escapeNameForSQLiteIdentifier(arg) {
    // https://stackoverflow.com/a/6701665/271577
    return '_' +
    // Prevent empty string
    escapeUnmatchedSurrogates(arg.replaceAll('^', '^^') // Escape our escape
    // https://www.sqlite.org/src/tktview?name=57c971fc74
    .replaceAll('\0', '^0')
    // We need to avoid identifiers being treated as duplicates based on SQLite's ASCII-only case-insensitive table and column names
    // (For SQL in general, however, see https://stackoverflow.com/a/17215009/271577
    // See also https://www.sqlite.org/faq.html#q18 re: Unicode (non-ASCII) case-insensitive not working
    .replaceAll(/([A-Z])/g, '^$1'));
  }

  /**
   * The escaping of unmatched surrogates was needed by Chrome but not Node.
   * @param {string} arg
   * @returns {string}
   */
  function escapeSQLiteStatement(arg) {
    var escaped = arg.replaceAll('^', '^^');
    return escapeUnmatchedSurrogates(CFG.escapeNULForSQLiteStatements === false ? escaped : escaped.replaceAll('\0', '^0'));
  }

  /**
   * @param {string} arg
   * @returns {string}
   */
  function unescapeSQLiteResponse(arg) {
    var unescaped = unescapeUnmatchedSurrogates(arg);
    if (CFG.escapeNULForSQLiteStatements === false) {
      return unescaped.replaceAll('^^', '^');
    }
    return unescaped.replaceAll(/(\^+)0/g, function (_, esc) {
      return esc.length % 2 ? esc.slice(1) + '\0' : _;
    }).replaceAll('^^', '^');
  }

  /**
   * @param {string} arg
   * @returns {string}
   */
  function sqlEscape(arg) {
    // https://www.sqlite.org/lang_keywords.html
    // https://stackoverflow.com/a/6701665/271577
    // There is no need to escape ', `, or [], as
    //   we should always be within double quotes
    // NUL should have already been stripped
    return arg.replaceAll('"', '""');
  }

  /**
   * @param {string} arg
   * @returns {string}
   */
  function sqlQuote(arg) {
    return '"' + sqlEscape(arg) + '"';
  }

  /**
   * @param {string} db
   * @throws {Error}
   * @returns {string}
   */
  function escapeDatabaseNameForSQLAndFiles(db) {
    if (CFG.escapeDatabaseName) {
      // We at least ensure NUL is escaped by default, but we need to still
      //   handle empty string and possibly also length (potentially
      //   throwing if too long), escaping casing (including Unicode?),
      //   and escaping special characters depending on file system
      return CFG.escapeDatabaseName(escapeSQLiteStatement(db));
    }
    db = 'D' + escapeNameForSQLiteIdentifier(db);
    if (CFG.escapeNFDForDatabaseNames !== false) {
      // ES6 copying of regex with different flags
      db = db.replaceAll(new RegExp(regex, 'gu'), function (expandable) {
        return '^4' + /** @type {Integer} */expandable.codePointAt(0).toString(16).padStart(6, '0');
      });
    }
    if (CFG.databaseCharacterEscapeList !== false) {
      db = db.replace(CFG.databaseCharacterEscapeList ? new RegExp(CFG.databaseCharacterEscapeList, 'gu') : /[\0-\x1F"\*\/:<>\?\\\|\x7F]/g,
      // eslint-disable-line no-control-regex -- Controls needed
      function (n0) {
        // eslint-disable-next-line unicorn/prefer-code-point -- Switch to `codePointAt`?
        return '^1' + n0.charCodeAt(0).toString(16).padStart(2, '0');
      });
    }
    if (CFG.databaseNameLengthLimit !== false && db.length >= (CFG.databaseNameLengthLimit || 254) - (CFG.addSQLiteExtension !== false ? 7 /* '.sqlite'.length */ : 0)) {
      throw new Error('Unexpectedly long database name supplied; length limit required for Node compatibility; passed length: ' + db.length + '; length limit setting: ' + (CFG.databaseNameLengthLimit || 254) + '.');
    }
    return db + (CFG.addSQLiteExtension !== false ? '.sqlite' : ''); // Shouldn't have quoting (do we even need NUL/case escaping here?)
  }

  /**
   * @param {string} arg
   * @returns {string}
   */
  function unescapeUnmatchedSurrogates(arg) {
    return arg.replaceAll(/(\^+)3(d[0-9a-f]{3})/g, function (_, esc, lowSurr) {
      return esc.length % 2 ? esc.slice(1) + String.fromCodePoint(Number.parseInt(lowSurr, 16)) : _;
    }).replaceAll(/(\^+)2(d[0-9a-f]{3})/g, function (_, esc, highSurr) {
      return esc.length % 2 ? esc.slice(1) + String.fromCodePoint(Number.parseInt(highSurr, 16)) : _;
    });
  }

  /**
   * @param {string} store
   * @returns {string}
   */
  function escapeStoreNameForSQL(store) {
    return sqlQuote('S' + escapeNameForSQLiteIdentifier(store));
  }

  /**
   * @param {string} index
   * @returns {string}
   */
  function escapeIndexNameForSQL(index) {
    return sqlQuote('I' + escapeNameForSQLiteIdentifier(index));
  }

  /**
   * @param {string} index
   * @returns {string}
   */
  function escapeIndexNameForSQLKeyColumn(index) {
    return 'I' + escapeNameForSQLiteIdentifier(index);
  }

  /**
   * @todo Didn't need to escape `%`. Do we still need this escape?
   * @param {string} str
   * @returns {string}
   */
  function sqlLIKEEscape(str) {
    // https://www.sqlite.org/lang_expr.html#like
    return str.replaceAll('^', '^^');
  }

  /**
   * Minimal replacement for `path.join(base, name)` covering our only use case:
   *   `name` is always a bare file name (no separators and no `.`/`..`), and
   *   `base` is a directory path expected to be absolute and normalized (an
   *   empty string means the current working directory). Unlike `path.join`,
   *   this performs no `.`/`..` resolution. It reuses the separator style of
   *   `base` (backslash only when `base` uses backslashes and no forward
   *   slashes, i.e. a Windows path), otherwise `/`; Node's `fs`, SQLite, and
   *   `websql-configurable` accept either separator on Windows regardless.
   *   Avoiding `node:path` keeps browser bundles free of a path polyfill.
   * @param {string} base
   * @param {string} name
   * @returns {string}
   */
  function joinPath(base, name) {
    if (!base) {
      return name;
    }
    var sep = base.includes('\\') && !base.includes('/') ? '\\' : '/';
    return base.replace(/[\/\\]+$/, '') + sep + name;
  }

  /* eslint-disable jsdoc/valid-types -- Bug */
  /**
   * @typedef {{[Symbol.hasInstance]: (value: unknown) => boolean}} AnyClass
   */
  /* eslint-enable jsdoc/valid-types -- Bug */

  // Babel doesn't seem to provide a means of using the `instanceof` operator with Symbol.hasInstance (yet?)
  /**
   *
   * @param {AnyValue} obj
   * @param {AnyClass} Clss
   * @returns {boolean}
   */
  function instanceOf(obj, Clss) {
    return Clss[Symbol.hasInstance](obj);
  }

  /**
   *
   * @param {AnyValue} obj
   * @returns {obj is object}
   */
  function isObj(obj) {
    return obj !== null && _typeof(obj) === 'object';
  }

  /**
   *
   * @param {AnyValue} obj
   * @returns {boolean}
   */
  function isDate(obj) {
    return isObj(obj) && 'getDate' in obj && typeof obj.getDate === 'function';
  }

  /**
   *
   * @param {AnyValue} obj
   * @returns {boolean}
   */
  function isBlob(obj) {
    return isObj(obj) && 'size' in obj && typeof obj.size === 'number' && 'slice' in obj && typeof obj.slice === 'function' && !('lastModified' in obj);
  }

  /**
   *
   * @param {AnyValue} obj
   * @returns {boolean}
   */
  function isFile(obj) {
    return isObj(obj) && 'name' in obj && typeof obj.name === 'string' && 'slice' in obj && typeof obj.slice === 'function' && 'lastModified' in obj;
  }

  /**
   *
   * @param {AnyValue} obj
   * @returns {boolean}
   */
  function isBinary(obj) {
    return isObj(obj) && 'byteLength' in obj && typeof obj.byteLength === 'number' && ('slice' in obj && typeof obj.slice === 'function' ||
    // `TypedArray` (view on buffer) or `ArrayBuffer`
    'getFloat64' in obj && typeof obj.getFloat64 === 'function' // `DataView` (view on buffer)
    );
  }

  /**
   *
   * @param {AnyValue} obj
   * @returns {obj is Iterable<unknown>}
   */
  function isIterable(obj) {
    return isObj(obj) &&
    // eslint-disable-next-line unicorn/no-computed-property-existence-check -- May not be "own"
    Symbol.iterator in obj && typeof obj[Symbol.iterator] === 'function';
  }

  /**
   *
   * @param {object} obj
   * @param {string[]} props
   * @returns {void}
   */
  function defineOuterInterface(obj, props) {
    props.forEach(function (prop) {
      var o = _defineAccessor("set", _defineAccessor("get", {}, prop, function () {
        throw new TypeError('Illegal invocation');
      }), prop, function (val) {
        throw new TypeError('Illegal invocation');
      });
      var desc = /** @type {PropertyDescriptor} */
      Object.getOwnPropertyDescriptor(o, prop);
      Object.defineProperty(obj, prop, desc);
    });
  }

  /**
   *
   * @param {object} obj
   * @param {string[]} props
   * @returns {void}
   */
  function defineReadonlyOuterInterface(obj, props) {
    props.forEach(function (prop) {
      var o = _defineAccessor("get", {}, prop, function () {
        throw new TypeError('Illegal invocation');
      });
      var desc = /** @type {PropertyDescriptor} */
      Object.getOwnPropertyDescriptor(o, prop);
      Object.defineProperty(obj, prop, desc);
    });
  }

  /**
   *
   * @param {object} obj
   * @param {string[]} listeners
   * @returns {void}
   */
  function defineListenerProperties(obj, listeners) {
    listeners = typeof listeners === 'string' ? [listeners] : listeners;
    listeners.forEach(function (listener) {
      var o = _defineAccessor("set", _defineAccessor("get", {}, listener, function () {
        return Reflect.get(obj, '__' + listener);
      }), listener, function (val) {
        Reflect.set(obj, '__' + listener, val);
      });
      var desc = /** @type {PropertyDescriptor} */
      Object.getOwnPropertyDescriptor(o, listener);
      // desc.enumerable = true; // Default
      // desc.configurable = true; // Default // Needed by support.js in W3C IndexedDB tests (for openListeners)
      Object.defineProperty(obj, listener, desc);
    });
    listeners.forEach(function (l) {
      Reflect.set(obj, l, null);
    });
  }

  /**
   *
   * @param {object} obj
   * @param {string|string[]} props
   * @param {null|{
   *   [key: string]: unknown
   * }} getter
   * @returns {void}
   */
  function defineReadonlyProperties(obj, props) {
    var getter = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
    props = typeof props === 'string' ? [props] : props;
    props.forEach(function (prop) {
      var o;
      if (getter && Object.hasOwn(getter, prop)) {
        o = getter[prop];
      } else {
        Object.defineProperty(obj, '__' + prop, {
          enumerable: false,
          configurable: false,
          writable: true
        });
        // We must resort to this to get "get <name>" as
        //   the function `name` for proper IDL
        o = _defineAccessor("get", {}, prop, function () {
          return this['__' + prop];
        });
      }
      var desc = /** @type {PropertyDescriptor} */
      Object.getOwnPropertyDescriptor(o, prop);
      // desc.enumerable = true; // Default
      // desc.configurable = true; // Default
      Object.defineProperty(obj, prop, desc);
    });
  }

  /**
   * `X.prototype.method = function (...) {}` (an assignment to a
   * `MemberExpression`, as used throughout this codebase for IDB
   * interface operations) does not get its `name` inferred by the
   * engine the way object-literal method shorthand or a plain variable
   * assignment would, so it is left as `''`. Per Web IDL, an operation's
   * function object must have its `name` set to the operation's
   * identifier, so call this once all of an interface's own-property
   * operations have been assigned onto its prototype (or, for static
   * operations, onto the constructor itself) to patch any still-empty
   * names in place.
   * @param {object} obj
   * @returns {void}
   */
  function setOperationNames(obj) {
    Object.getOwnPropertyNames(obj).forEach(function (key) {
      if (key === 'constructor') {
        return;
      }
      var desc = /** @type {PropertyDescriptor} */
      Object.getOwnPropertyDescriptor(obj, key);
      if (typeof desc.value === 'function' && desc.value.name === '') {
        Object.defineProperty(desc.value, 'name', {
          value: key,
          configurable: true
        });
      }
    });
  }

  /**
   *
   * @param {string} item
   * @returns {boolean}
   */
  function isIdentifier(item) {
    // For load-time and run-time performance, we don't provide the complete regular
    //   expression for identifiers, but these can be passed in, using the expressions
    //   found at https://gist.github.com/brettz9/b4cd6821d990daa023b2e604de371407
    // ID_Start (includes Other_ID_Start)
    var UnicodeIDStart = CFG.UnicodeIDStart || '[$A-Z_a-z]';
    // ID_Continue (includes Other_ID_Continue)
    var UnicodeIDContinue = CFG.UnicodeIDContinue || '[$0-9A-Z_a-z]';
    var IdentifierStart = '(?:' + UnicodeIDStart + '|[$_])';
    var IdentifierPart = '(?:' + UnicodeIDContinue + "|[$_\u200C\u200D])";
    return new RegExp('^' + IdentifierStart + IdentifierPart + '*$', 'u').test(item);
  }

  /**
   *
   * @param {string|string[]} keyPathString
   * @returns {boolean}
   */
  function isValidKeyPathString(keyPathString) {
    return typeof keyPathString === 'string' && (keyPathString === '' || isIdentifier(keyPathString) || keyPathString.split('.').every(function (pathComponent) {
      return isIdentifier(pathComponent);
    }));
  }

  /**
   *
   * @param {string|string[]} keyPath
   * @returns {boolean}
   */
  function isValidKeyPath(keyPath) {
    return isValidKeyPathString(keyPath) || Array.isArray(keyPath) && Boolean(keyPath.length) &&
    // Convert array from sparse to dense https://www.2ality.com/2012/06/dense-arrays.html
    // See also https://heycam.github.io/webidl/#idl-DOMString
    _toConsumableArray(keyPath).every(function (pathComponent) {
      return isValidKeyPathString(pathComponent);
    });
  }

  /**
   * @param {number} number
   * @param {"unsigned long long"|"unsigned long"} type
   * @throws {Error|TypeError}
   * @returns {number}
   */
  function enforceRange(number, type) {
    number = Math.floor(Number(number));
    var max, min;
    switch (type) {
      case 'unsigned long long':
        {
          max = 0x1FFFFFFFFFFFFF; // 2^53 - 1
          min = 0;
          break;
        }
      case 'unsigned long':
        {
          max = 0xFFFFFFFF; // 2^32 - 1
          min = 0;
          break;
        }
      default:
        throw new Error('Unrecognized type supplied to enforceRange');
    }
    if (!Number.isFinite(number) || number > max || number < min) {
      throw new TypeError('Invalid range: ' + number);
    }
    return number;
  }

  /**
   * @typedef {unknown} AnyValue
   */

  /**
   * @param {AnyValue} v
   * @param {boolean} [treatNullAs]
   * @returns {string}
   */
  function convertToDOMString(v, treatNullAs) {
    return v === null && treatNullAs ? '' : ToString(v);
  }

  /**
   * @param {AnyValue} o
   * @returns {string}
   */
  function ToString(o) {
    // Todo: See `es-abstract/es7`
    // `String()` will not throw with Symbols, but the unchecked `+ ''`
    //   coercion deliberately does (Web IDL requires converting a symbol
    //   to `DOMString` to throw a `TypeError`); the assertion only tells
    //   the compiler to allow the coercion it cannot model.
    return '' + (/** @type {string} */o); // eslint-disable-line no-implicit-coercion -- Need to throw with symbols
  }

  /**
   *
   * @param {AnyValue} val
   * @returns {string|string[]}
   */
  function convertToSequenceDOMString(val) {
    // Per <https://heycam.github.io/webidl/#idl-sequence>, converting to a sequence works with iterables
    if (isIterable(val)) {
      // We don't want conversion to array to convert primitives
      // Per <https://heycam.github.io/webidl/#es-DOMString>, converting to a `DOMString` to be via `ToString`: https://tc39.github.io/ecma262/#sec-tostring
      return _toConsumableArray(val).map(function (item) {
        return ToString(item);
      });
    }
    return ToString(val);
  }

  /**
   * @param {AnyValue} v
   * @returns {v is null|undefined}
   */
  function isNullish(v) {
    return v === null || v === undefined;
  }

  /**
   * Cursor/request continuation chains can call each other synchronously
   * (e.g. walking a large prefetched buffer, or advancing many interleaved
   * cursors in one transaction) which, for large enough record counts, can
   * exceed the JS engine's call stack ("Maximum call stack size exceeded").
   *
   * This can't be fixed by deferring continuations to a microtask/macrotask:
   * the transaction machinery synchronously checks (once the current call
   * stack unwinds) whether there are any pending requests left in order to
   * decide it's safe to commit; deferring a continuation opens a real gap in
   * which that check runs first and the transaction completes prematurely,
   * with the deferred continuation then acting on an already-finished
   * transaction (a hang, since it can never resolve).
   *
   * Instead, this implements a true trampoline: the first call starts a
   * synchronous work queue and drains it in a flat loop; any call made while
   * already draining (i.e. a continuation triggering another continuation)
   * is simply appended to that same queue and returns immediately instead of
   * recursing. This keeps everything synchronous (so no completion-check
   * race is introduced) while preventing the call stack from growing with
   * each successive continuation.
   */
  var continuationState = {
    /** @type {Array<() => void>|null} */
    queue: null
  };

  /**
   * @param {() => void} fn
   * @returns {void}
   */
  function runContinuationSafely(fn) {
    if (continuationState.queue) {
      continuationState.queue.push(fn);
      return;
    }
    var queue = [fn];
    continuationState.queue = queue;
    try {
      while (queue.length) {
        var next = /** @type {() => void} */queue.shift();
        next();
      }
    } finally {
      // Ensure a thrown exception can't leave the queue permanently
      // stuck (which would silently swallow all future continuations).
      continuationState.queue = null;
    }
  }

  /**
   * @typedef {Error} DebuggingError
   */

  /**
   * @typedef {Event & {
   *   __legacyOutputDidListenersThrowError?: boolean,
   *   debug?: DebuggingError|null
   * }} EventFull
   */

  /**
   *
   * @param {string} type
   * @param {DebuggingError|null} [debug]
   * @param {EventInit} [evInit]
   * @returns {EventFull}
   */
  function createEvent(type, debug, evInit) {
    // @ts-expect-error It's ok
    var ev = /** @type {EventFull} */new ShimEvent(type, evInit);
    ev.debug = debug;
    return ev;
  }

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  // We don't add within polyfill repo as might not always be the desired implementation
  Object.defineProperty(ShimEvent, Symbol.hasInstance, {
    /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */
    value:
    /**
     * @param {unknown} obj
     * @returns {boolean}
     */
    function value(obj) {
      return isObj(obj) && 'target' in obj && 'bubbles' in obj && typeof obj.bubbles === 'boolean';
    }
  });

  var readonlyProperties$7 = ['oldVersion', 'newVersion'];

  /**
   * @typedef {number} Integer
   */

  /**
   * @typedef {globalThis.Event & {
   *   __eventInitDict: {oldVersion?: Integer, newVersion?: Integer|null}
   * }} IDBVersionChangeEventFull
   */

  /**
   * `extends ShimEvent` via a real `class`, now that `Event` (`ShimEvent`)
   *   is itself a real, constructible class in `eventtargeter` -- the old
   *   `ShimEvent.call(this, type)` + `Object.create(ShimEvent.prototype)`
   *   pattern this used to use is illegal for a real class constructor
   *   (only callable via `new`/`super()`).
   */
  var IDBVersionChangeEvent = /*#__PURE__*/function (_ShimEvent) {
    /**
     * @param {string} type
     */
    function IDBVersionChangeEvent(type /* , eventInitDict */) {
      var _this;
      _classCallCheck(this, IDBVersionChangeEvent);
      // eventInitDict is a IDBVersionChangeEventInit (but is not defined as a global)
      _this = _callSuper(this, IDBVersionChangeEvent, [type]);
      var me =
      /** @type {IDBVersionChangeEventFull} */
      /** @type {unknown} */
      _this;
      // @ts-expect-error It's ok
      me[Symbol.toStringTag] = 'IDBVersionChangeEvent';
      me.toString = function () {
        return '[object IDBVersionChangeEvent]';
      };
      // eslint-disable-next-line prefer-rest-params -- API
      me.__eventInitDict = arguments[1] || {};
      return _this;
    }
    _inherits(IDBVersionChangeEvent, _ShimEvent);
    return _createClass(IDBVersionChangeEvent);
  }(ShimEvent); // @ts-expect-error Not part of the class body itself
  IDBVersionChangeEvent.prototype[Symbol.toStringTag] = 'IDBVersionChangeEventPrototype';

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  readonlyProperties$7.forEach(function (prop) {
    // Ensure for proper interface testing that "get <name>" is the function name
    var o = _defineAccessor("get", {}, prop, function () {
      if (!(this instanceof IDBVersionChangeEvent)) {
        throw new TypeError('Illegal invocation');
      }
      var me = /** @type {IDBVersionChangeEventFull} */ /** @type {unknown} */this;
      return me.__eventInitDict && me.__eventInitDict[(/** @type {keyof IDBVersionChangeEventFull['__eventInitDict']} */prop)] || (prop === 'oldVersion' ? 0 : null);
    });
    var desc = /** @type {PropertyDescriptor} */
    Object.getOwnPropertyDescriptor(o, prop);
    // desc.enumerable = true; // Default
    // desc.configurable = true; // Default
    Object.defineProperty(IDBVersionChangeEvent.prototype, prop, desc);
  });
  Object.defineProperty(IDBVersionChangeEvent, Symbol.hasInstance, {
    value:
    /**
     * @param {unknown} obj
     * @returns {boolean}
     */
    function value(obj) {
      return isObj(obj) && 'oldVersion' in obj && 'defaultPrevented' in obj && typeof obj.defaultPrevented === 'boolean';
    }
  });

  /**
   * Creates a native DOMException, for browsers that support it.
   * @param {string} name
   * @param {string} message
   * @returns {DOMException}
   */
  function createNativeDOMException(name, message) {
    // @ts-expect-error It's ok
    // eslint-disable-next-line new-cap -- Ok
    return new DOMException.prototype.constructor(message, /* c8 ignore next -- Defensive fallback; every call site in this codebase always supplies a `name` */
    name || 'DOMException');
  }

  // From web-platform-tests testharness.js name_code_map (though not in new spec)

  /**
   * @typedef {"IndexSizeError"|"HierarchyRequestError"|"WrongDocumentError"|
   * "InvalidCharacterError"|"NoModificationAllowedError"|"NotFoundError"|
   * "NotSupportedError"|"InUseAttributeError"|"InvalidStateError"|
   * "SyntaxError"|"InvalidModificationError"|"NamespaceError"|
   * "InvalidAccessError"|"TypeMismatchError"|"SecurityError"|
   * "NetworkError"|"AbortError"|"URLMismatchError"|"QuotaExceededError"|
   * "TimeoutError"|"InvalidNodeTypeError"|"DataCloneError"|"EncodingError"|
   * "NotReadableError"|"UnknownError"|"ConstraintError"|"DataError"|
   * "TransactionInactiveError"|"ReadOnlyError"|"VersionError"|
   * "OperationError"|"NotAllowedError"} Code
   */

  var codes = {
    IndexSizeError: 1,
    HierarchyRequestError: 3,
    WrongDocumentError: 4,
    InvalidCharacterError: 5,
    NoModificationAllowedError: 7,
    NotFoundError: 8,
    NotSupportedError: 9,
    InUseAttributeError: 10,
    InvalidStateError: 11,
    SyntaxError: 12,
    InvalidModificationError: 13,
    NamespaceError: 14,
    InvalidAccessError: 15,
    TypeMismatchError: 17,
    SecurityError: 18,
    NetworkError: 19,
    AbortError: 20,
    URLMismatchError: 21,
    QuotaExceededError: 22,
    TimeoutError: 23,
    InvalidNodeTypeError: 24,
    DataCloneError: 25,
    EncodingError: 0,
    NotReadableError: 0,
    UnknownError: 0,
    ConstraintError: 0,
    DataError: 0,
    TransactionInactiveError: 0,
    ReadOnlyError: 0,
    VersionError: 0,
    OperationError: 0,
    NotAllowedError: 0
  };

  /**
   * @typedef {"INDEX_SIZE_ERR"|"DOMSTRING_SIZE_ERR"|"HIERARCHY_REQUEST_ERR"|
   * "WRONG_DOCUMENT_ERR"|"INVALID_CHARACTER_ERR"|"NO_DATA_ALLOWED_ERR"|
   * "NO_MODIFICATION_ALLOWED_ERR"|"NOT_FOUND_ERR"|"NOT_SUPPORTED_ERR"|
   * "INUSE_ATTRIBUTE_ERR"|"INVALID_STATE_ERR"|"SYNTAX_ERR"|
   * "INVALID_MODIFICATION_ERR"|"NAMESPACE_ERR"|"INVALID_ACCESS_ERR"|
   * "VALIDATION_ERR"|"TYPE_MISMATCH_ERR"|"SECURITY_ERR"|"NETWORK_ERR"|
   * "ABORT_ERR"|"URL_MISMATCH_ERR"|"QUOTA_EXCEEDED_ERR"|"TIMEOUT_ERR"|
   * "INVALID_NODE_TYPE_ERR"|"DATA_CLONE_ERR"} LegacyCode
   */

  var legacyCodes = {
    INDEX_SIZE_ERR: 1,
    DOMSTRING_SIZE_ERR: 2,
    HIERARCHY_REQUEST_ERR: 3,
    WRONG_DOCUMENT_ERR: 4,
    INVALID_CHARACTER_ERR: 5,
    NO_DATA_ALLOWED_ERR: 6,
    NO_MODIFICATION_ALLOWED_ERR: 7,
    NOT_FOUND_ERR: 8,
    NOT_SUPPORTED_ERR: 9,
    INUSE_ATTRIBUTE_ERR: 10,
    INVALID_STATE_ERR: 11,
    SYNTAX_ERR: 12,
    INVALID_MODIFICATION_ERR: 13,
    NAMESPACE_ERR: 14,
    INVALID_ACCESS_ERR: 15,
    VALIDATION_ERR: 16,
    TYPE_MISMATCH_ERR: 17,
    SECURITY_ERR: 18,
    NETWORK_ERR: 19,
    ABORT_ERR: 20,
    URL_MISMATCH_ERR: 21,
    QUOTA_EXCEEDED_ERR: 22,
    TIMEOUT_ERR: 23,
    INVALID_NODE_TYPE_ERR: 24,
    DATA_CLONE_ERR: 25
  };

  /**
   * @typedef {globalThis.DOMException & {
   *   _code: number,
   *   _name: string|Code|LegacyCode,
   *   _message: string
   * }} DOMExceptionFull
   */

  /**
   *
   * @returns {typeof DOMException}
   */
  function createNonNativeDOMExceptionClass() {
    /**
     * @class
     * @param {string|undefined} message
     * @param {Code|LegacyCode} name
     * @this {DOMExceptionFull}
     * @returns {void}
     */
    function DOMException(message, name) {
      // const err = Error.prototype.constructor.call(this, message); // Any use to this? Won't set this.message
      // @ts-expect-error It's ok
      this[Symbol.toStringTag] = 'DOMException';
      this._code = Object.hasOwn(codes, name) ? codes[(/** @type {Code} */name)] : legacyCodes[(/** @type {LegacyCode} */name)] || 0;
      this._name = name || 'Error';
      // We avoid `String()` in this next line as it converts Symbols
      this._message = message === undefined ? '' : '' + message; // eslint-disable-line no-implicit-coercion -- Don't convert symbols
      Object.defineProperty(this, 'code', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: this._code
      });
      if (name !== undefined) {
        Object.defineProperty(this, 'name', {
          configurable: true,
          enumerable: true,
          writable: true,
          value: this._name
        });
      }
      if (message !== undefined) {
        Object.defineProperty(this, 'message', {
          configurable: true,
          enumerable: false,
          writable: true,
          value: this._message
        });
      }
    }

    // Necessary for W3C tests which complains if `DOMException` has properties on its "own" prototype

    // class DummyDOMException extends Error {}; // Sometimes causing problems in Node
    /* eslint-disable func-name-matching -- See above */
    /**
     * @class
     */
    var DummyDOMException = function DOMException() {/* */};
    /* eslint-enable func-name-matching -- See above */
    DummyDOMException.prototype = Object.create(Error.prototype); // Intended for subclassing
    /** @type {const} */
    ['name', 'message'].forEach(function (prop) {
      Object.defineProperty(DummyDOMException.prototype, prop, {
        enumerable: true,
        /**
         * @this {DOMException}
         * @returns {string}
         */
        get: function get() {
          if (!(this instanceof DOMException ||
          // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
          // @ts-ignore Just checking; needed under some TS versions
          this instanceof DummyDOMException ||
          // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
          // @ts-ignore Just checking; needed under some TS versions
          this instanceof Error)) {
            throw new TypeError('Illegal invocation');
          }
          var me = /** @type {DOMExceptionFull} */ /** @type {unknown} */this;
          return me[prop === 'name' ? '_name' : '_message'];
        }
      });
    });
    // DOMException uses the same `toString` as `Error`
    Object.defineProperty(DummyDOMException.prototype, 'code', {
      configurable: true,
      enumerable: true,
      get: function get() {
        throw new TypeError('Illegal invocation');
      }
    });
    // @ts-expect-error It's ok
    DOMException.prototype = new DummyDOMException();
    DOMException.prototype[Symbol.toStringTag] = 'DOMExceptionPrototype';
    Object.defineProperty(DOMException, 'prototype', {
      writable: false
    });
    var keys = Object.keys(codes);

    /** @type {(keyof typeof codes)[]} */
    keys.forEach(function (codeName) {
      Object.defineProperty(DOMException.prototype, codeName, {
        enumerable: true,
        configurable: false,
        value: codes[codeName]
      });
      Object.defineProperty(DOMException, codeName, {
        enumerable: true,
        configurable: false,
        value: codes[codeName]
      });
    });
    /** @type {(keyof typeof legacyCodes)[]} */
    Object.keys(legacyCodes).forEach(function (codeName) {
      Object.defineProperty(DOMException.prototype, codeName, {
        enumerable: true,
        configurable: false,
        value: legacyCodes[codeName]
      });
      Object.defineProperty(DOMException, codeName, {
        enumerable: true,
        configurable: false,
        value: legacyCodes[codeName]
      });
    });
    Object.defineProperty(DOMException.prototype, 'constructor', {
      writable: true,
      configurable: true,
      enumerable: false,
      value: DOMException
    });

    // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
    // @ts-ignore We don't need all its properties; needed under some TS versions
    return DOMException;
  }
  var ShimNonNativeDOMException = createNonNativeDOMExceptionClass();

  /**
   * Creates a generic Error object.
   * @param {string} name
   * @param {string} message
   * @returns {Error}
   */
  function createNonNativeDOMException(name, message) {
    // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
    // @ts-ignore It's ok; needed under some TS versions
    return new ShimNonNativeDOMException(message, name);
  }

  /**
   * @typedef {{
   *   message: string
   * }} ErrorLike
   */

  /**
   * Logs detailed error information to the console.
   * @param {string} name
   * @param {string} message
   * @param {string|ErrorLike|boolean|null} [error]
   * @returns {void}
   */
  function logError(name, message, error) {
    if (!CFG.DEBUG) {
      return;
    }
    var msg = error && _typeof(error) === 'object' && error.message ? error.message : (/** @type {string} */error);

    /* c8 ignore next -- Defensive fallback for an environment lacking `console.error` */
    var method = typeof console.error === 'function' ? 'error' : 'log';
    console[method](name + ': ' + message + '. ' + (msg || ''));
    if (console.trace) {
      console.trace();
    }
  }

  /**
   * @param {unknown} obj
   * @returns {boolean}
   */
  function isErrorOrDOMErrorOrDOMException(obj) {
    // We don't use util.isObj here as mutual dependency causing problems in Babel with browser
    return _typeof(obj) === 'object' && obj !== null && 'name' in obj && typeof obj.name === 'string';
  }

  /**
   * Finds the error argument.  This is useful because some WebSQL callbacks
   * pass the error as the first argument, and some pass it as the second
   * argument.
   * @param {unknown[]} args
   * @returns {unknown}
   */
  function findError(args) {
    var err;
    if (args) {
      if (args.length === 1) {
        return args[0];
      }
      var _iterator = _createForOfIteratorHelper(args),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var arg = _step.value;
          if (isErrorOrDOMErrorOrDOMException(arg)) {
            return arg;
          }
          if (_typeof(arg) === 'object' && arg !== null && 'message' in arg && typeof arg.message === 'string') {
            err = arg;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    return err;
  }

  /**
   * The `websql-configurable` driver never constructs a real, spec-conformant
   *   `SQLError` (with a required numeric `.code`) -- errors it reports are
   *   always plain `Error`s from the underlying SQL driver, so `.code` is
   *   optional here and, in practice, always `undefined` today (the `case 4`/
   *   `case 7` branches below are effectively unreachable pending upstream
   *   support for surfacing a real error code).
   * @param {Error & {code?: number|string}} webSQLErr
   * @returns {(DOMException|Error) & {
   *   sqlError: Error & {code?: number|string}
   * }|QuotaExceededError}
   */
  function webSQLErrback(webSQLErr) {
    var name,
      message,
      useQuotaExceededError = false;
    if (webSQLErr.code === 4 || webSQLErr.code === 'SQLITE_FULL') {
      // SQLError.QUOTA_ERR or better-sqlite3 SQLITE_FULL
      name = 'QuotaExceededError';
      message = 'The operation failed because there was not enough ' + 'remaining storage space, or the storage quota was reached ' + 'and the user declined to give more space to the database.';
      if (typeof QuotaExceededError !== 'undefined') {
        useQuotaExceededError = true;
      }
    } else {
      switch (webSQLErr.code) {
        /*
        // Should a WebSQL timeout treat as IndexedDB `TransactionInactiveError` or `UnknownError`?
        case 7: { // SQLError.TIMEOUT_ERR
            // All transaction errors abort later, so no need to mark inactive
            name = 'TransactionInactiveError';
            message = 'A request was placed against a transaction which is currently not active, or which is finished (Internal SQL Timeout).';
            break;
        }
        */
        default:
          {
            name = 'UnknownError';
            message = 'The operation failed for reasons unrelated to the database itself and not covered by any other errors.';
            break;
          }
      }
    }
    message += ' (' + webSQLErr.message + ')--(' + webSQLErr.code + ')';
    if (useQuotaExceededError) {
      return new QuotaExceededError(message);
    }
    var err =
    /**
     * @type {(Error | DOMException) & {
     *   sqlError: Error & {code?: number|string}
     * }}
     */
    createDOMException(name, message);
    err.sqlError = webSQLErr;
    return err;
  }
  var test,
    useNativeDOMException = false;

  // Test whether we can use the browser's native DOMException class
  try {
    test = createNativeDOMException('test name', 'test message');
    if (isErrorOrDOMErrorOrDOMException(test) && test.name === 'test name' && test.message === 'test message') {
      // Native DOMException works as expected
      useNativeDOMException = true;
    }
  } catch (err) {}
  var createDOMException = useNativeDOMException
  // eslint-disable-next-line @stylistic/operator-linebreak -- Need JSDoc
  ?
  /**
   * @param {string} name
   * @param {string} message
   * @param {ErrorLike} [error]
   * @returns {DOMException}
   */
  function (name, message, error) {
    logError(name, message, error);
    return createNativeDOMException(name, message);
  }
  // eslint-disable-next-line @stylistic/operator-linebreak -- Need JSDoc
  :
  /**
   * @param {string} name
   * @param {string} message
   * @param {ErrorLike} [error]
   * @returns {Error}
   */
  function (name, message, error) {
    logError(name, message, error);
    return createNonNativeDOMException(name, message);
  };
  var ShimDOMException = useNativeDOMException ? DOMException : ShimNonNativeDOMException;

  var listeners$2 = ['onsuccess', 'onerror'];
  var readonlyProperties$6 = ['source', 'transaction', 'readyState'];
  var doneFlagGetters = ['result', 'error'];

  /**
   * The IDBRequest Object that is returns for all async calls.
   * @see https://dvcs.w3.org/hg/IndexedDB/raw-file/tip/Overview.html#request-api
   * @class
   * @throws {TypeError}
   */
  function IDBRequest() {
    throw new TypeError('Illegal constructor');
  }

  /**
   * @typedef {IDBRequest & EventTarget & import('eventtargeter').EventTargetInstance & {
   *   transaction: import('./IDBTransaction.js').IDBTransactionFull,
   *   __done: boolean,
   *   __result: unknown,
   *   __error: null|DOMException|Error,
   *   __source: null|import('./IDBDatabase.js').IDBDatabaseFull|
   *     import('./IDBObjectStore.js').IDBObjectStoreFull|
   *     import('./IDBIndex.js').IDBIndexFull,
   *   __transaction: undefined|null|
   *     import('./IDBTransaction.js').IDBTransactionFull,
   *   addLateEventListener: (ev: string, listener: (e: Event & {
   *     __legacyOutputDidListenersThrowError: boolean
   *   }) => void) => void
   *   addDefaultEventListener: (ev: string, listener: (e: Event & {
   *     __legacyOutputDidListenersThrowError: boolean
   *   }) => void) => void
   * }} IDBRequestFull
   */

  /* eslint-disable func-name-matching -- Polyfill */
  /**
   * @class
   * @this {IDBRequestFull}
   */
  IDBRequest.__super = function IDBRequest() {
    var _this = this;
    // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
    // @ts-ignore It's ok
    this[Symbol.toStringTag] = 'IDBRequest';
    // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
    // @ts-ignore Part of `ShimEventTarget`
    this.__setOptions({
      legacyOutputDidListenersThrowFlag: true // Event hook for IndexedB
    });
    doneFlagGetters.forEach(function (prop) {
      Object.defineProperties(_this, _defineProperty(_defineProperty({}, '__' + prop, {
        enumerable: false,
        configurable: false,
        writable: true
      }), prop, {
        enumerable: true,
        configurable: true,
        get: function get() {
          if (!this.__done) {
            throw createDOMException('InvalidStateError', "Can't get " + prop + '; the request is still pending.');
          }
          return this['__' + prop];
        }
      }));
    });
    defineReadonlyProperties(this, readonlyProperties$6, {
      readyState: {
        /**
         * @returns {"done"|"pending"}
         */
        get readyState() {
          var me = /** @type {IDBRequestFull} */ /** @type {unknown} */this;
          return me.__done ? 'done' : 'pending';
        }
      }
    });
    defineListenerProperties(this, listeners$2);
    this.__result = undefined;
    this.__error = this.__source = this.__transaction = null;
    this.__done = false;
  };
  /* eslint-enable func-name-matching -- Polyfill */

  /**
   * @returns {IDBRequestFull}
   */
  IDBRequest.__createInstance = function () {
    // @ts-expect-error Casting this causes other errors
    return new IDBRequest.__super();
  };

  // @ts-expect-error It's ok
  IDBRequest.prototype = EventTargetFactory.createInstance({
    extraProperties: ['debug']
  });
  IDBRequest.prototype[Symbol.toStringTag] = 'IDBRequestPrototype';

  /**
   * @this {IDBRequestFull}
   * @returns {import('./IDBTransaction.js').IDBTransactionFull|null|undefined}
   */
  IDBRequest.prototype.__getParent = function () {
    return this.toString() === '[object IDBOpenDBRequest]' ? null : this.__transaction;
  };

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  // Illegal invocations
  defineReadonlyOuterInterface(IDBRequest.prototype, readonlyProperties$6);
  defineReadonlyOuterInterface(IDBRequest.prototype, doneFlagGetters);
  defineOuterInterface(IDBRequest.prototype, listeners$2);
  Object.defineProperty(IDBRequest.prototype, 'constructor', {
    enumerable: false,
    writable: true,
    configurable: true,
    value: IDBRequest
  });
  IDBRequest.__super.prototype = IDBRequest.prototype;
  Object.defineProperty(IDBRequest, 'prototype', {
    writable: false
  });
  /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

  var openListeners = ['onblocked', 'onupgradeneeded'];

  /**
   * @typedef {IDBRequestFull & IDBOpenDBRequest} IDBOpenDBRequestFull
   */

  /**
   * The IDBOpenDBRequest called when a database is opened.
   * @class
   * @throws {TypeError}
   */
  function IDBOpenDBRequest() {
    throw new TypeError('Illegal constructor');
  }

  // @ts-expect-error It's ok
  IDBOpenDBRequest.prototype = Object.create(IDBRequest.prototype);

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  Object.defineProperty(IDBOpenDBRequest.prototype, 'constructor', {
    enumerable: false,
    writable: true,
    configurable: true,
    value: IDBOpenDBRequest
  });
  /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

  var IDBOpenDBRequestAlias = IDBOpenDBRequest;
  /**
   * @returns {IDBRequestFull & IDBOpenDBRequest}
   */
  IDBOpenDBRequest.__createInstance = function () {
    /**
     * @class
     * @this {IDBOpenDBRequestFull}
     */
    function IDBOpenDBRequest() {
      IDBRequest.__super.call(this);

      // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
      // @ts-ignore It's ok
      this[Symbol.toStringTag] = 'IDBOpenDBRequest';
      // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
      // @ts-ignore It's ok
      this.__setOptions({
        legacyOutputDidListenersThrowFlag: true,
        // Event hook for IndexedB
        extraProperties: ['oldVersion', 'newVersion', 'debug']
      }); // Ensure EventTarget preserves our properties
      defineListenerProperties(this, openListeners);
    }
    IDBOpenDBRequest.prototype = IDBOpenDBRequestAlias.prototype;

    // @ts-expect-error It's ok
    return new IDBOpenDBRequest();
  };

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  defineOuterInterface(IDBOpenDBRequest.prototype, openListeners);
  IDBOpenDBRequest.prototype[Symbol.toStringTag] = 'IDBOpenDBRequestPrototype';
  Object.defineProperty(IDBOpenDBRequest, 'prototype', {
    writable: false
  });

  /* eslint-disable promise/prefer-await-to-callbacks -- Needed for API */
  /* eslint-disable promise/catch-or-return, n/callback-return,
      promise/always-return -- Not needed */
  // Since [immediate](https://github.com/calvinmetcalf/immediate) is
  //   not doing the trick for our WebSQL transactions (at least in Node),
  //   we are forced to make the promises run fully synchronously.

  /* eslint-disable jsdoc/reject-any-type -- Truly arbitrary */
  /**
   * @typedef {any} ArbitraryValue
   */
  /* eslint-enable jsdoc/reject-any-type -- Truly arbitrary */

  /**
   * @callback Resolve
   * @param {ArbitraryValue} val
   * @returns {void}
   */
  /**
   * @callback Reject
   * @param {ArbitraryValue} reason
   * @returns {void}
   */
  /**
   * @callback Settle
   * @returns {void}
   */

  /**
   * @callback ResolveReject
   * @param {Resolve} resolve
   * @param {Reject} reject
   * @returns {void}
   */

  /**
   * @callback OnFulfilled
   * @param {ArbitraryValue} resolve
   * @returns {void}
   */

  /**
   * @typedef {[(Settle|Resolve)[], (Settle|Reject)[]]} Callbacks
   */

  /**
   *
   * @param {PromiseLike<ArbitraryValue>} p
   * @returns {boolean}
   */
  function isPromise(p) {
    return p && typeof p.then === 'function';
  }
  /**
   *
   * @param {PromiseLike<ArbitraryValue>} prom
   * @param {(err: Error) => void} reject
   * @returns {void}
   */
  function addReject(prom, reject) {
    // Use this style for sake of non-Promise thenables (e.g., jQuery Deferred)
    prom.then(null, reject);
  }

  // States
  var PENDING = 2,
    FULFILLED = 0,
    // We later abuse these as array indices
    REJECTED = 1;

  /**
   *
   */
  var SyncPromise = /*#__PURE__*/function () {
    /**
     * @param {(
     *   resolve: (value: ArbitraryValue | PromiseLike<ArbitraryValue>) => void,
     *   reject: (reason?: ArbitraryValue) => void
     * ) => void} fn
     */
    function SyncPromise(fn) {
      var _this = this;
      _classCallCheck(this, SyncPromise);
      // Value, this will be set to either a resolved value or rejected reason
      _defineProperty(this, "v", 0);
      // State of the promise
      this.s = PENDING;
      // Callbacks c[0] is fulfillment and c[1] contains rejection callbacks
      /** @type {Callbacks|null} */
      this.c = [[], []];
      /**
       *
       * @param {ArbitraryValue} val
       * @param {0|1} state
       * @returns {void}
       */
      var transist = function transist(val, state) {
        _this.v = val;
        _this.s = state;

        // console.log('state', state);
        /** @type {Callbacks} */
        _this.c[state].forEach(function (func) {
          func(val);
        });
        // Release memory, but if no handlers have been added, as we
        //   assume that we will resolve/reject (truly) synchronously
        //   and thus we avoid flagging checks about whether we've
        //   already resolved/rejected.
        if (/** @type {Callbacks} */_this.c[state].length) {
          _this.c = null;
        }
      };

      /** @type {Resolve} */
      var _resolve = function resolve(val) {
        if (!_this.c) ; else if (isPromise(val)) {
          addReject(val.then(_resolve), _reject);
        } else {
          transist(val, FULFILLED);
        }
      };

      /** @type {Reject} */
      var _reject = function reject(reason) {
        if (!_this.c) ; else if (isPromise(reason)) {
          addReject(reason.then(_reject), _reject);
        } else {
          transist(reason, REJECTED);
        }
      };
      try {
        fn(_resolve, _reject);
      } catch (err) {
        _reject(err);
      }
    }

    /* eslint-disable unicorn/no-thenable -- Promise API */
    /**
     * @param {((value: ArbitraryValue) => ArbitraryValue)|null|undefined} [cb]
     * @param {(reason: ArbitraryValue) => PromiseLike<never>} [errBack]
     * @returns {SyncPromise}
     */
    return _createClass(SyncPromise, [{
      key: "then",
      value: function then(cb, errBack) {
        var _this2 = this;
        /* eslint-enable unicorn/no-thenable -- Promise API */
        return new SyncPromise(/** @type {ResolveReject} */
        function (resolve, reject) {
          var rej = typeof errBack === 'function' ? errBack : reject;

          /** @type {Settle} */
          var settle = function settle() {
            try {
              resolve(cb ? cb(_this2.v) : _this2.v);
            } catch (e) {
              rej(e);
            }
          };
          if (_this2.s === FULFILLED) {
            settle();
          } else if (_this2.s === REJECTED) {
            rej(_this2.v);
          } else {
            /** @type {Callbacks} */_this2.c[FULFILLED].push(settle);
            /** @type {Callbacks} */
            _this2.c[REJECTED].push(rej);
          }
        });
      }

      /**
       * @param {(reason: ArbitraryValue) => PromiseLike<never>|null|undefined} cb
       * @returns {SyncPromise}
       */
    }, {
      key: "catch",
      value: function _catch(cb) {
        var _this3 = this;
        return new SyncPromise(/** @type {ResolveReject} */
        function (resolve, reject) {
          /**
           * @returns {void}
           */
          var settle = function settle() {
            try {
              resolve(cb(_this3.v));
            } catch (e) {
              reject(e);
            }
          };
          if (_this3.s === REJECTED) {
            settle();
          } else if (_this3.s === FULFILLED) {
            resolve(_this3.v);
          } else {
            /** @type {Callbacks} */_this3.c[REJECTED].push(settle);
            /** @type {Callbacks} */
            _this3.c[FULFILLED].push(resolve);
          }
        });
      }
    }], [{
      key: "all",
      value:
      /**
       * @param {unknown[]|[]} promises
       * @returns {SyncPromise}
       */
      function all(promises) {
        return new SyncPromise(/** @type {ResolveReject} */
        function (resolve, reject) {
          var l = promises.length;
          /** @type {ArbitraryValue[]} */
          var newPromises = [];
          if (!l) {
            resolve(newPromises);
            return;
          }
          promises.forEach(function (p, i) {
            if (isPromise(/** @type {PromiseLike<ArbitraryValue>} */p)) {
              addReject(/** @type {PromiseLike<ArbitraryValue>} */p.then(/** @type {OnFulfilled} */
              function (res) {
                newPromises[i] = res;
                --l;
                if (!l) {
                  resolve(newPromises);
                }
              }), reject);
            } else {
              newPromises[i] = p;
              --l;
              if (!l) {
                resolve(promises);
              }
            }
          });
        });
      }

      /**
       * @param {unknown[]|[]} promises
       * @returns {SyncPromise}
       */
    }, {
      key: "race",
      value: function race(promises) {
        var resolved = false;
        return new SyncPromise(/** @type {ResolveReject} */
        function (resolve, reject) {
          // eslint-disable-next-line @stylistic/max-len -- Long
          // eslint-disable-next-line unicorn/no-unused-array-method-return -- Shortcuts
          promises.some(function (p) {
            if (isPromise(/** @type {PromiseLike<ArbitraryValue>} */p)) {
              addReject(/** @type {PromiseLike<ArbitraryValue>} */p.then(/** @type {OnFulfilled} */
              function (res) {
                if (resolved) {
                  return;
                }
                resolve(res);
                resolved = true;
              }), reject);
              return false;
            }
            resolve(p);
            resolved = true;
            return true;
          });
        });
      }

      /**
       * @param {ArbitraryValue} val
       * @returns {SyncPromise}
       */
    }, {
      key: "resolve",
      value: function resolve(val) {
        return new SyncPromise(/** @type {ResolveReject} */
        function (resolve) {
          resolve(val);
        });
      }

      /**
       * @param {ArbitraryValue} val
       * @returns {SyncPromise}
       */
    }, {
      key: "reject",
      value: function reject(val) {
        return new SyncPromise(/** @type {ResolveReject} */
        function (resolve, reject) {
          reject(val);
        });
      }
    }]);
  }();

  /**
   * Compares two keys.
   * @param {import('./Key.js').Key|null|undefined} first
   * @param {import('./Key.js').Key|null|undefined} second
   * @returns {0|1|-1}
   */
  function cmp(first, second) {
    var encodedKey1 = /** @type {string} */_encode(first);
    var encodedKey2 = /** @type {string} */_encode(second);
    var result = encodedKey1 > encodedKey2 ? 1 : encodedKey1 === encodedKey2 ? 0 : -1;
    if (CFG.DEBUG) {
      // verify that the keys encoded correctly
      var decodedKey1 = _decode(encodedKey1);
      var decodedKey2 = _decode(encodedKey2);
      if (_typeof(first) === 'object') {
        first = JSON.stringify(first);
        decodedKey1 = JSON.stringify(decodedKey1);
      }
      if (_typeof(second) === 'object') {
        second = JSON.stringify(second);
        decodedKey2 = JSON.stringify(decodedKey2);
      }

      // Encoding/decoding mismatches are usually due to a loss of
      //   floating-point precision
      if (decodedKey1 !== first) {
        console.warn(first + ' was incorrectly encoded as ' + decodedKey1);
      }
      if (decodedKey2 !== second) {
        console.warn(second + ' was incorrectly encoded as ' + decodedKey2);
      }
    }
    return result;
  }

  var _templateObject, _templateObject2;
  /**
   * @param {unknown[]} arr
   * @param {number} index
   * @param {unknown} val
   * @returns {void}
   */
  var setArrayValue = function setArrayValue(arr, index, val) {
    if (Reflect.has(Array.prototype, index)) {
      Object.defineProperty(arr, index, {
        value: val,
        enumerable: true,
        writable: true,
        configurable: true
      });
    } else {
      arr[index] = val;
    }
  };
  /**
   * @param {unknown[]} arr
   * @param {unknown} val
   * @returns {void}
   */
  var safePush = function safePush(arr, val) {
    return setArrayValue(arr, arr.length, val);
  };

  /**
   * @typedef {NodeJS.TypedArray|DataView} ArrayBufferView
   */

  /**
   * @typedef {ArrayBufferView|ArrayBuffer} BufferSource
   */

  /**
   * @typedef {"number"|"date"|"string"|"binary"|"array"} KeyType
   */

  /**
   * @typedef {import('websql-configurable/lib/websql/WebSQLTransaction.js').default} WebSQLTransaction
   */

  /**
   * @typedef {unknown} Value
   */

  /**
   * @typedef {IDBValidKey} Key
   */

  /**
   * @typedef {KeyPath[]} KeyPathArray
   */
  /**
   * @typedef {string|KeyPathArray} KeyPath
   */

  /**
   * @typedef {object} KeyValueObject
   * @property {KeyType|"NaN"|"null"|"undefined"|"boolean"|"object"|"symbol"|
   *   "function"|"bigint"} type If not `KeyType`, indicates invalid value
   * @property {Value} [value]
   * @property {boolean} [invalid]
   * @property {string} [message]
   * @todo Specify acceptable `value` more precisely
   */

  /**
   * @typedef {number|string|Date|ArrayBuffer} ValueTypePrimitive
   */
  /**
   * @typedef {ValueType[]} ValueTypeArray
   */
  /**
   * @typedef {ValueTypePrimitive|ValueTypeArray} ValueType
   */

  /**
   * Encodes the keys based on their types. This is required to maintain collations
   * We leave space for future keys.
   * @type {{[key: string]: Integer|string}}
   */
  var keyTypeToEncodedChar = {
    invalid: 100,
    number: 200,
    date: 300,
    string: 400,
    binary: 500,
    array: 600
  };

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  var keyTypes = /** @type {(KeyType|"invalid")[]} */Object.keys(keyTypeToEncodedChar);
  keyTypes.forEach(function (k) {
    keyTypeToEncodedChar[k] = String.fromCodePoint(/** @type {number} */keyTypeToEncodedChar[k]);
  });
  /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

  var encodedCharToKeyType = keyTypes.reduce(function (o, k) {
    o[keyTypeToEncodedChar[k]] = k;
    return o;
  }, /** @type {{[key: string]: KeyType|"invalid"}} */{});

  /**
   * The sign values for numbers, ordered from least to greatest.
   *  - "negativeInfinity": Sorts below all other values.
   *  - "bigNegative": Negative values less than or equal to negative one.
   *  - "smallNegative": Negative values between negative one and zero, noninclusive.
   *  - "smallPositive": Positive values between zero and one, including zero but not one.
   *  - "largePositive": Positive values greater than or equal to one.
   *  - "positiveInfinity": Sorts above all other values.
   */
  var signValues = ['negativeInfinity', 'bigNegative', 'smallNegative', 'smallPositive', 'bigPositive', 'positiveInfinity'];

  /**
   * @type {{
   *   [key: string]: {
   *     encode(param: unknown, inArray?: boolean): string,
   *     decode(param: string, inArray?: boolean): ValueType|undefined
   *   }
   * }}
   */
  var types = {
    invalid: {
      /**
       * @returns {string}
       */
      encode: function encode() {
        return keyTypeToEncodedChar.invalid + '-';
      },
      /**
       * @returns {undefined}
       */
      decode: function decode() {
        return undefined;
      }
    },
    // Numbers are represented in a lexically sortable base-32 sign-exponent-mantissa
    // notation.
    //
    // sign: takes a value between zero and five, inclusive. Represents infinite cases
    //     and the signs of both the exponent and the fractional part of the number.
    // exponent: padded to two base-32 digits, represented by the 32's compliment in the
    //     "smallPositive" and "bigNegative" cases to ensure proper lexical sorting.
    // mantissa: also called the fractional part. Normed 11-digit base-32 representation.
    //     Represented by the 32's compliment in the "smallNegative" and "bigNegative"
    //     cases to ensure proper lexical sorting.
    number: {
      // The encode step checks for six numeric cases and generates 14-digit encoded
      // sign-exponent-mantissa strings.
      /**
       * @param {number} key
       * @returns {string}
       */
      encode: function encode(key) {
        var key32 = key === Number.MIN_VALUE
        // Mocha test `IDBFactory/cmp-spec.js` exposed problem for some
        //   Node (and Chrome) versions with `Number.MIN_VALUE` being treated
        //   as 0
        // https://stackoverflow.com/questions/43305403/number-min-value-and-tostring
        ? '0.' + '0'.repeat(214) + '2' : Math.abs(key).toString(32);
        // Get the index of the decimal.
        var decimalIndex = key32.indexOf('.');
        // Remove the decimal.
        key32 = decimalIndex !== -1 ? key32.replace('.', '') : key32;
        // Get the index of the first significant digit.
        var significantDigitIndex = key32.search(/(?:[\0-\/1-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/);
        // Truncate leading zeros.
        key32 = key32.slice(significantDigitIndex);
        var sign, exponent, mantissa;

        // Finite cases:
        if (Number.isFinite(Number(key))) {
          // Negative cases:
          if (key < 0) {
            // Negative exponent case:
            if (key > -1) {
              sign = signValues.indexOf('smallNegative');
              exponent = padBase32Exponent(significantDigitIndex);
              // Non-negative exponent case:
            } else {
              sign = signValues.indexOf('bigNegative');
              exponent = flipBase32(padBase32Exponent(decimalIndex !== -1 ? decimalIndex : key32.length));
            }
            mantissa = flipBase32(padBase32Mantissa(key32));
            // Non-negative cases:
            // Negative exponent case:
          } else if (key < 1) {
            sign = signValues.indexOf('smallPositive');
            exponent = flipBase32(padBase32Exponent(significantDigitIndex));
            mantissa = padBase32Mantissa(key32);
            // Non-negative exponent case:
          } else {
            sign = signValues.indexOf('bigPositive');
            exponent = padBase32Exponent(decimalIndex !== -1 ? decimalIndex : key32.length);
            mantissa = padBase32Mantissa(key32);
          }
          // Infinite cases:
        } else {
          exponent = zeros(2);
          mantissa = zeros(11);
          sign = signValues.indexOf(key > 0 ? 'positiveInfinity' : 'negativeInfinity');
        }
        return keyTypeToEncodedChar.number + '-' + sign + exponent + mantissa;
      },
      // The decode step must interpret the sign, reflip values encoded as the 32's complements,
      // apply signs to the exponent and mantissa, do the base-32 power operation, and return
      // the original JavaScript number values.
      /**
       * @param {string} key
       * @returns {number}
       */
      decode: function decode(key) {
        var sign = Number(key.slice(2, 3));
        var exponent = key.slice(3, 5);
        var mantissa = key.slice(5, 16);
        switch (signValues[sign]) {
          case 'negativeInfinity':
            return -Infinity;
          case 'positiveInfinity':
            return Infinity;
          case 'bigPositive':
            return pow32(mantissa, exponent);
          case 'smallPositive':
            exponent = negate(flipBase32(exponent));
            return pow32(mantissa, exponent);
          case 'smallNegative':
            exponent = negate(exponent);
            mantissa = flipBase32(mantissa);
            return -pow32(mantissa, exponent);
          case 'bigNegative':
            exponent = flipBase32(exponent);
            mantissa = flipBase32(mantissa);
            return -pow32(mantissa, exponent);
          default:
            throw new Error('Invalid number.');
        }
      }
    },
    // Strings are encoded as JSON strings (with quotes and unicode characters escaped).
    //
    // If the strings are in an array, then some extra encoding is done to make sorting work correctly:
    // Since we can't force all strings to be the same length, we need to ensure that characters line-up properly
    // for sorting, while also accounting for the extra characters that are added when the array itself is encoded as JSON.
    // To do this, each character of the string is prepended with a dash ("-"), and a space is added to the end of the string.
    // This effectively doubles the size of every string, but it ensures that when two arrays of strings are compared,
    // the indexes of each string's characters line up with each other.
    string: {
      /**
       * @param {string} key
       * @param {boolean} [inArray]
       * @returns {string}
       */
      encode: function encode(key, inArray) {
        if (inArray) {
          // prepend each character with a dash, and append a space to the end
          key = key.replaceAll(/((?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))/g, '-$1') + ' ';
        }
        return keyTypeToEncodedChar.string + '-' + key;
      },
      /**
       * @param {string} key
       * @param {boolean} [inArray]
       * @returns {string}
       */
      decode: function decode(key, inArray) {
        key = key.slice(2);
        if (inArray) {
          // remove the space at the end, and the dash before each character
          key = key.slice(0, -1).replaceAll(/-((?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))/g, '$1');
        }
        return key;
      }
    },
    // Arrays are encoded as JSON strings.
    // An extra, value is added to each array during encoding to make
    //  empty arrays sort correctly.
    array: {
      /**
       * @param {ValueTypeArray} key
       * @returns {string}
       */
      encode: function encode(key) {
        /** @type {(string|null)[]} */
        var encoded = [];
        var _iterator = _createForOfIteratorHelper(key.entries()),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var _step$value = _slicedToArray(_step.value, 2),
              i = _step$value[0],
              item = _step$value[1];
            var encodedItem = _encode(item, true); // encode the array item
            setArrayValue(encoded, i, encodedItem);
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        safePush(encoded, keyTypeToEncodedChar.invalid + '-'); // append an extra item, so empty arrays sort correctly
        var encodedKey = JSON.stringify(encoded);
        if (CFG.escapeNULForSQLiteStatements === false) {
          encodedKey = encodedKey.replaceAll(String.raw(_templateObject || (_templateObject = _taggedTemplateLiteral(["\0"], ["\\u0000"]))), '\0');
        }
        return keyTypeToEncodedChar.array + '-' + encodedKey;
      },
      /**
       * @param {string} key
       * @returns {ValueTypeArray}
       */
      decode: function decode(key) {
        var decodedKey = key.slice(2);
        if (CFG.escapeNULForSQLiteStatements === false) {
          decodedKey = decodedKey.replaceAll('\0', String.raw(_templateObject2 || (_templateObject2 = _taggedTemplateLiteral(["\0"], ["\\u0000"]))));
        }
        var decoded = JSON.parse(decodedKey);
        decoded.pop(); // remove the extra item
        for (var i = 0; i < decoded.length; i++) {
          var item = decoded[i];
          var decodedItem = _decode(item, true); // decode the item
          setArrayValue(decoded, i, decodedItem);
        }
        return decoded;
      }
    },
    // Dates are encoded as ISO 8601 strings, in UTC time zone.
    date: {
      /**
       * @param {Date} key
       * @returns {string}
       */
      encode: function encode(key) {
        return keyTypeToEncodedChar.date + '-' + key.toJSON();
      },
      /**
       * @param {string} key
       * @returns {Date}
       */
      decode: function decode(key) {
        return new Date(key.slice(2));
      }
    },
    binary: {
      // `ArrayBuffer`/Views on buffers (`TypedArray` or `DataView`)
      /**
       * @param {BufferSource} key
       * @returns {string}
       */
      encode: function encode(key) {
        return keyTypeToEncodedChar.binary + '-' + (key.byteLength ? _toConsumableArray(getCopyBytesHeldByBufferSource(key)).map(function (b) {
          return String(b).padStart(3, '0');
        }) // e.g., '255,005,254,000,001,033'
        : '');
      },
      /**
       * @param {string} key
       * @returns {ArrayBuffer}
       */
      decode: function decode(key) {
        // Set the entries in buffer's [[ArrayBufferData]] to those in `value`
        var k = key.slice(2);
        var arr = k.length ? k.split(',').map(Number) : [];
        var buffer = new ArrayBuffer(arr.length);
        var uint8 = new Uint8Array(buffer);
        uint8.set(arr);
        return buffer;
      }
    }
  };

  /**
   * Return a padded base-32 exponent value.
   * @param {number} n
   * @returns {string}
   */
  function padBase32Exponent(n) {
    var exp = n.toString(32);
    return exp.length === 1 ? '0' + exp : exp;
  }

  /**
   * Return a padded base-32 mantissa.
   * @param {string} s
   * @returns {string}
   */
  function padBase32Mantissa(s) {
    return (s + zeros(11)).slice(0, 11);
  }

  /**
   * Flips each digit of a base-32 encoded string.
   * @param {string} encoded
   * @returns {string}
   */
  function flipBase32(encoded) {
    var flipped = '';
    var _iterator2 = _createForOfIteratorHelper(encoded),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var ch = _step2.value;
        flipped += (31 - Number.parseInt(ch, 32)).toString(32);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    return flipped;
  }

  /**
   * Base-32 power function.
   * RESEARCH: This function does not precisely decode floats because it performs
   * floating point arithmetic to recover values. But can the original values be
   * recovered exactly?
   * Someone may have already figured out a good way to store JavaScript floats as
   * binary strings and convert back. Barring a better method, however, one route
   * may be to generate decimal strings that `parseFloat` decodes predictably.
   * @param {string} mantissa
   * @param {string} exponent
   * @returns {number}
   */
  function pow32(mantissa, exponent) {
    var exp = Number.parseInt(exponent, 32);
    if (exp < 0) {
      return roundToPrecision(Number.parseInt(mantissa, 32) * Math.pow(32, exp - 10));
    }
    if (exp < 11) {
      var whole = mantissa.slice(0, exp);
      var wholeNum = Number.parseInt(whole, 32);
      var fraction = mantissa.slice(exp);
      var fractionNum = Number.parseInt(fraction, 32) * Math.pow(32, exp - 11);
      return roundToPrecision(wholeNum + fractionNum);
    }
    var expansion = mantissa + zeros(exp - 11);
    return Number.parseInt(expansion, 32);
  }

  /**
   * @typedef {number} Float
   */

  /**
   * @param {Float} num
   * @param {Float} [precision]
   * @returns {Float}
   */
  function roundToPrecision(num) {
    var precision = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 16;
    return Number(num.toPrecision(precision));
  }

  /**
   * Returns a string of n zeros.
   * @param {number} n
   * @returns {string}
   */
  function zeros(n) {
    return '0'.repeat(n);
  }

  /**
   * Negates numeric strings.
   * @param {string} s
   * @returns {string}
   */
  function negate(s) {
    return '-' + s;
  }

  /**
   * @param {Value} key
   * @returns {KeyType|"invalid"}
   */
  function getKeyType(key) {
    if (Array.isArray(key)) {
      return 'array';
    }
    if (isDate(key)) {
      return 'date';
    }
    if (isBinary(key)) {
      return 'binary';
    }
    var keyType = _typeof(key);
    return ['string', 'number'].includes(keyType) ? (/** @type {"string"|"number"} */keyType) : 'invalid';
  }

  /**
   * Keys must be strings, numbers (besides `NaN`), Dates (if value is not
   *   `NaN`), binary objects or Arrays.
   * @param {Value} input The key input
   * @param {Value[]|null|undefined} [seen] An array of already seen keys
   * @returns {KeyValueObject}
   */
  function convertValueToKey(input, seen) {
    return convertValueToKeyValueDecoded(input, seen, false, true);
  }

  /**
   * Currently not in use.
   * @param {Value} input
   * @returns {KeyValueObject}
   */
  function convertValueToMultiEntryKey(input) {
    return convertValueToKeyValueDecoded(input, null, true, true);
  }

  /**
   * @param {BufferSource|ArrayBufferLike} buffer
   * @returns {boolean}
   */
  function isBufferDetached(buffer) {
    // Use the standard property if available
    // @ts-expect-error - More recent API
    if (typeof buffer.detached === 'boolean') {
      // @ts-expect-error - More recent API
      return buffer.detached;
    }
    /* c8 ignore next 14 -- Older browsers */

    // Fallback check via byteLength and constructor test
    if (buffer.byteLength !== 0) {
      return false;
    }
    try {
      // @ts-expect-error Ok
      // eslint-disable-next-line no-new -- Throwaway
      new Uint8Array(buffer);
      return false;
    } catch (_unused) {
      return true;
    }
  }

  /**
   *
   * @param {BufferSource} O
   * @throws {TypeError}
   * @see https://heycam.github.io/webidl/#ref-for-dfn-get-buffer-source-copy-2
   * @returns {Uint8Array}
   */
  function getCopyBytesHeldByBufferSource(O) {
    var offset = 0;
    var length;
    if (ArrayBuffer.isView(O)) {
      // Has [[ViewedArrayBuffer]] internal slot
      offset = O.byteOffset; // [[ByteOffset]] (will also throw as desired if detached)
      length = O.byteLength; // [[ByteLength]] (will also throw as desired if detached)
    } else {
      length = O.byteLength; // [[ArrayBufferByteLength]] on ArrayBuffer (will also throw as desired if detached)
    }
    var arrayBuffer = ArrayBuffer.isView(O) ? O.buffer : O;
    if (isBufferDetached(arrayBuffer)) {
      throw new TypeError('Could not copy the bytes held by a buffer source as the buffer was detached.');
    }

    // const octets = new Uint8Array(input);
    // const octets = types.binary.decode(types.binary.encode(input));
    return new Uint8Array(
    // Should allow DataView
    /** @type {ArrayBuffer} */
    'buffer' in O && O.buffer || O, offset, length);
  }

  /**
   * Shortcut utility to avoid returning full keys from `convertValueToKey`
   *   and subsequent need to process in calling code unless `fullKeys` is
   *   set; may throw.
   * @param {Value} input
   * @param {Value[]|null} [seen]
   * @param {boolean} [multiEntry]
   * @param {boolean} [fullKeys]
   * @throws {TypeError} See `getCopyBytesHeldByBufferSource`
   * @todo Document other allowable `input`
   * @returns {KeyValueObject}
   */
  function convertValueToKeyValueDecoded(input, seen, multiEntry, fullKeys) {
    seen || (seen = []);
    if (seen.includes(input)) {
      return {
        type: 'array',
        invalid: true,
        message: 'An array key cannot be circular'
      };
    }
    var type = getKeyType(input);
    var ret = {
      type: type,
      value: input
    };
    switch (type) {
      case 'number':
        {
          if (Number.isNaN(input)) {
            // List as 'NaN' type for convenience of consumers in reporting errors
            return {
              type: 'NaN',
              invalid: true
            };
          }

          // https://github.com/w3c/IndexedDB/issues/375
          // https://github.com/w3c/IndexedDB/pull/386
          if (Object.is(input, -0)) {
            return {
              type: type,
              value: 0
            };
          }
          return /** @type {{type: KeyType; value: Value}} */ret;
        }
      case 'string':
        {
          return /** @type {{type: KeyType; value: Value}} */ret;
        }
      case 'binary':
        {
          // Get a copy of the bytes held by the buffer source
          // https://heycam.github.io/webidl/#ref-for-dfn-get-buffer-source-copy-2
          // A detached buffer/view can't be read -- the engine itself throws
          //   (e.g. "Cannot perform Construct on a detached ArrayBuffer")
          //   rather than us being able to detect this up front, so treat any
          //   such failure the same as any other invalid key rather than
          //   letting that native error escape uncaught.
          var octets;
          try {
            octets = getCopyBytesHeldByBufferSource(/** @type {BufferSource} */input);
          } catch (_unused2) {
            return {
              type: type,
              invalid: true,
              message: 'Could not read the buffer source (it may be detached)'
            };
          }
          return {
            type: 'binary',
            value: octets
          };
        }
      case 'array':
        {
          // May throw (from binary)
          var arr = /** @type {unknown[]} */input;
          var len = arr.length;
          safePush(seen, input);

          /** @type {(KeyValueObject|Value)[]} */
          var keys = [];
          var _loop = function _loop() {
              // We cannot iterate here with array extras as we must ensure sparse arrays are invalidated
              if (!multiEntry && !Object.hasOwn(arr, i)) {
                return {
                  v: {
                    type: type,
                    invalid: true,
                    message: 'Does not have own index property'
                  }
                };
              }
              try {
                var entry = arr[i];
                var key = convertValueToKeyValueDecoded(entry, seen, false, fullKeys); // Though steps do not list rethrowing, the next is returnifabrupt when not multiEntry
                if (key.invalid) {
                  if (multiEntry) {
                    return 0; // continue
                  }
                  return {
                    v: {
                      type: type,
                      invalid: true,
                      message: 'Bad array entry value-to-key conversion'
                    }
                  };
                }
                if (!multiEntry || !fullKeys && keys.every(function (k) {
                  return cmp(/** @type {Key} */k, /** @type {Key} */key.value) !== 0;
                }) ||
                // `keys` holds full `{type, value}` objects here (see
                //   `safePush` below), so -- like the sibling branch
                //   above -- `cmp` (which expects raw `Value`s, not
                //   decoded key objects) must compare their `.value`s,
                //   not the wrapper objects themselves.
                fullKeys && keys.every(function (k) {
                  return cmp(/** @type {Key} */ /** @type {KeyValueObject} */k.value, /** @type {Key} */key.value) !== 0;
                })) {
                  safePush(keys, fullKeys ? key : key.value);
                }
              } catch (err) {
                if (!multiEntry) {
                  throw err;
                }
              }
            },
            _ret;
          for (var i = 0; i < len; i++) {
            _ret = _loop();
            if (_ret === 0) continue;
            if (_ret) return _ret.v;
          }
          return {
            type: type,
            value: keys
          };
        }
      case 'date':
        {
          var date = /** @type {Date} */input;
          if (!Number.isNaN(date.getTime())) {
            return {
              type: type,
              value: fullKeys ? date.getTime() : new Date(date)
            };
          }
          return {
            type: type,
            invalid: true,
            message: 'Not a valid date'
          };
          // Falls through
        }
      case 'invalid':
      default:
        {
          // Other `typeof` types which are not valid keys:
          //    'undefined', 'boolean', 'object' (including `null`), 'symbol', 'function'
          var _type = input === null ? 'null' : _typeof(input); // Convert `null` for convenience of consumers in reporting errors
          return {
            type: _type,
            invalid: true,
            message: 'Not a valid key; type ' + _type
          };
        }
    }
  }

  /**
   *
   * @param {Value} key
   * @param {boolean} [fullKeys]
   * @returns {KeyValueObject}
   * @todo Document other allowable `key`?
   */
  function convertValueToMultiEntryKeyDecoded(key, fullKeys) {
    return convertValueToKeyValueDecoded(key, null, true, fullKeys);
  }

  /**
   * An internal utility.
   * @param {Value} input
   * @param {Value[]|null|undefined} [seen]
   * @throws {DOMException} `DataError`
   * @returns {KeyValueObject}
   */
  function convertValueToKeyRethrowingAndIfInvalid(input, seen) {
    var key = convertValueToKey(input, seen);
    if (key.invalid) {
      throw createDOMException('DataError', key.message || 'Not a valid key; type: ' + key.type);
    }
    return key;
  }

  /**
   *
   * @param {Value} value
   * @param {KeyPath} keyPath
   * @param {boolean} multiEntry
   * @returns {KeyValueObject|KeyPathEvaluateValue}
   * @todo Document other possible return?
   */
  function extractKeyFromValueUsingKeyPath(value, keyPath, multiEntry) {
    return extractKeyValueDecodedFromValueUsingKeyPath(value, keyPath, multiEntry, true);
  }
  /**
   * Not currently in use.
   * @param {Value} value
   * @param {KeyPath} keyPath
   * @param {boolean} multiEntry
   * @returns {KeyPathEvaluateValue}
   */
  function evaluateKeyPathOnValue(value, keyPath, multiEntry) {
    return evaluateKeyPathOnValueToDecodedValue(value, keyPath);
  }

  /**
   * May throw, return `{failure: true}` (e.g., non-object on keyPath resolution)
   *    or `{invalid: true}` (e.g., `NaN`).
   * @param {Value} value
   * @param {KeyPath} keyPath
   * @param {boolean} [multiEntry]
   * @param {boolean} [fullKeys]
   * @returns {KeyValueObject|KeyPathEvaluateValue}
   * @todo Document other possible return?
   */
  function extractKeyValueDecodedFromValueUsingKeyPath(value, keyPath, multiEntry, fullKeys) {
    var r = evaluateKeyPathOnValueToDecodedValue(value, keyPath);
    if (r.failure) {
      return r;
    }
    return !multiEntry ? convertValueToKeyValueDecoded(r.value, null, false, fullKeys) : convertValueToMultiEntryKeyDecoded(r.value, fullKeys);
  }

  /**
   * Unused?
   * @typedef {object} KeyPathEvaluateFailure
   * @property {boolean} failure
   */

  /**
   * @typedef {KeyPathEvaluateValueValue[]} KeyPathEvaluateValueValueArray
   */

  /**
   * @typedef {undefined|number|string|Date|object|KeyPathEvaluateValueValueArray} KeyPathEvaluateValueValue
   */

  /**
   * @typedef {object} KeyPathEvaluateValue
   * @property {KeyPathEvaluateValueValue} [value]
   * @property {boolean} [failure]
   */

  /**
   * Returns the value of an inline key based on a key path (wrapped in an
   *   object with key `value`) or `{failure: true}`
   * @param {Value} value
   * @param {KeyPath} keyPath
   * @param {boolean} [multiEntry]
   * @param {boolean} [fullKeys]
   * @returns {KeyPathEvaluateValue}
   */
  function evaluateKeyPathOnValueToDecodedValue(value, keyPath, multiEntry, fullKeys) {
    if (Array.isArray(keyPath)) {
      /** @type {KeyPathEvaluateValueValueArray} */
      var result = [];
      return keyPath.some(function (item) {
        var key = evaluateKeyPathOnValueToDecodedValue(value, item);
        if (key.failure) {
          return true;
        }
        safePush(result, key.value);
        return false;
      }) ? {
        failure: true
      } : {
        value: result
      };
    }
    if (keyPath === '') {
      return {
        value: (/** @type {KeyPathEvaluateValueValue} */value)
      };
    }
    var identifiers = keyPath.split('.');
    return identifiers.some(function (idntfr) {
      if (idntfr === 'length' && (typeof value === 'string' || Array.isArray(value))) {
        value = value.length;
      } else if (isBlob(value)) {
        switch (idntfr) {
          case 'size':
          case 'type':
            value = /** @type {Blob} */value[idntfr];
            break;
        }
      } else if (isFile(value)) {
        switch (idntfr) {
          case 'name':
          case 'lastModified':
            value = /** @type {File} */value[idntfr];
            break;
          case 'lastModifiedDate':
            value = new Date(/** @type {File} */value.lastModified);
            break;
        }
      } else if (!isObj(value) || !Object.hasOwn(value, idntfr)) {
        return true;
      } else {
        value = /** @type {{[key: string]: KeyPathEvaluateValueValue}} */value[idntfr];
        return value === undefined;
      }
      return false;
    }) ? {
      failure: true
    } : {
      value: (/** @type {KeyPathEvaluateValueValue} */value)
    };
  }

  /**
   * Sets the inline key value.
   * @param {{[key: string]: Value}} value
   * @param {Key} key
   * @param {string} keyPath
   * @returns {void}
   */
  function injectKeyIntoValueUsingKeyPath(value, key, keyPath) {
    var identifiers = keyPath.split('.');
    var last = identifiers.pop();
    identifiers.forEach(function (identifier) {
      var hop = Object.hasOwn(value, identifier);
      if (!hop) {
        Object.defineProperty(value, identifier, {
          value: {},
          enumerable: true,
          writable: true,
          configurable: true
        });
      }
      value = /** @type {{[key: string]: Value}} */value[identifier];
    });
    Object.defineProperty(value, /** @type {string} */last, {
      value: key,
      enumerable: true,
      writable: true,
      configurable: true
    }); // key is already a `keyValue` in our processing so no need to convert
  }

  /**
   *
   * @param {Value} value
   * @param {string} keyPath
   * @see https://github.com/w3c/IndexedDB/pull/146
   * @returns {boolean}
   */
  function checkKeyCouldBeInjectedIntoValue(value, keyPath) {
    var identifiers = keyPath.split('.');
    identifiers.pop();
    var _iterator3 = _createForOfIteratorHelper(identifiers),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var identifier = _step3.value;
        if (!isObj(value)) {
          return false;
        }
        var hop = Object.hasOwn(value, identifier);
        if (!hop) {
          return true;
        }
        value = /** @type {{[key: string]: Value}} */value[identifier];
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    return isObj(value);
  }

  /**
   *
   * @param {Key} key
   * @param {import('./IDBKeyRange.js').IDBKeyRangeFull} range
   * @param {boolean} [checkCached]
   * @returns {boolean}
   */
  function isKeyInRange(key, range, checkCached) {
    var lowerMatch = range.lower === undefined;
    var upperMatch = range.upper === undefined;
    var encodedKey = _encode(key, true);
    var lower = checkCached ? range.__lowerCached : _encode(range.lower, true);
    var upper = checkCached ? range.__upperCached : _encode(range.upper, true);
    if (!lowerMatch && (range.lowerOpen && encodedKey !== null && lower !== null && encodedKey > lower || !range.lowerOpen && (!encodedKey && !lower || encodedKey !== null && lower !== null && encodedKey >= lower))) {
      lowerMatch = true;
    }
    if (!upperMatch && (range.upperOpen && encodedKey !== null && upper !== null && encodedKey < upper || !range.upperOpen && (!encodedKey && !upper || encodedKey !== null && upper !== null && encodedKey <= upper))) {
      upperMatch = true;
    }
    return lowerMatch && upperMatch;
  }

  /**
   * Determines whether an index entry matches a multi-entry key value.
   * @param {string} encodedEntry     The entry value (already encoded)
   * @param {string} encodedKey       The full index key (already encoded)
   * @returns {boolean}
   */
  function isMultiEntryMatch(encodedEntry, encodedKey) {
    var keyType = encodedCharToKeyType[encodedKey.slice(0, 1)];
    return keyType === 'array' ? encodedKey.indexOf(encodedEntry) > 1 : encodedKey === encodedEntry;
  }

  /**
   *
   * @param {Key} keyEntry
   * @param {import('./IDBKeyRange.js').IDBKeyRangeFull|undefined} range
   * @returns {Key[]}
   */
  function findMultiEntryMatches(keyEntry, range) {
    /** @type {Key[]} */
    var matches = [];
    if (Array.isArray(keyEntry)) {
      var _iterator4 = _createForOfIteratorHelper(keyEntry),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var key = _step4.value;
          if (Array.isArray(key)) {
            if (range && range.lower === range.upper) {
              continue;
            }
            if (key.length === 1) {
              key = key[0];
            } else {
              var nested = findMultiEntryMatches(key, range);
              if (nested.length > 0) {
                safePush(matches, key);
              }
              continue;
            }
          }
          if (isNullish(range) || isKeyInRange(key, range, true)) {
            safePush(matches, key);
          }
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
    } else if (isNullish(range) || isKeyInRange(keyEntry, range, true)) {
      safePush(matches, keyEntry);
    }
    return matches;
  }

  /**
   * Not currently in use but keeping for spec parity.
   * @param {KeyValueObject} key
   * @throws {Error} Upon a "bad key"
   * @returns {ValueType}
   */
  function convertKeyToValue(key) {
    var type = key.type,
      value = key.value;
    switch (type) {
      case 'number':
      case 'string':
        {
          return /** @type {number|string} */value;
        }
      case 'array':
        {
          /** @type {ValueType[]} */
          var array = [];
          var arrValue = /** @type {KeyValueObject[]} */value;
          var len = arrValue.length;
          var index = 0;
          while (index < len) {
            var entry = convertKeyToValue(arrValue[index]);
            setArrayValue(array, index, entry);
            index++;
          }
          return array;
        }
      case 'date':
        {
          return new Date(/** @type {number} */value);
        }
      case 'binary':
        {
          var binValue = /** @type {Uint8Array} */value;
          var _len = binValue.length;
          var buffer = new ArrayBuffer(_len);
          // Set the entries in buffer's [[ArrayBufferData]] to those in `value`
          var uint8 = new Uint8Array(buffer, binValue.byteOffset || 0, binValue.byteLength);
          uint8.set(binValue);
          return buffer;
        }
      default:
        throw new Error('Bad key');
    }
  }

  /**
   *
   * @param {Value} key
   * @param {boolean} [inArray]
   * @returns {string|null}
   */
  function _encode(key, inArray) {
    // Bad keys like `null`, `object`, `boolean`, 'function', 'symbol' should not be passed here due to prior validation
    if (key === undefined) {
      return null;
    }
    // array, date, number, string, binary (should already have detected "invalid")
    return types[getKeyType(key)].encode(key, inArray);
  }

  /**
   *
   * @param {string|null} key
   * @param {boolean} [inArray]
   * @throws {Error} Invalid number
   * @returns {undefined|ValueType}
   */
  function _decode(key, inArray) {
    return typeof key !== 'string' ? undefined : types[encodedCharToKeyType[key.slice(0, 1)]].decode(key, inArray);
  }

  /**
   *
   * @param {Value} key
   * @param {boolean} [inArray]
   * @returns {undefined|ValueType}
   */
  function roundTrip(key, inArray) {
    return _decode(_encode(key, inArray), inArray);
  }
  var MAX_ALLOWED_CURRENT_NUMBER = 9007199254740992; // 2 ^ 53 (Also equal to `Number.MAX_SAFE_INTEGER + 1`)

  /**
   * @typedef {number} Integer
   */

  /**
   * @callback CurrentNumberCallback
   * @param {Integer} cn The current number
   * @returns {void}
   */

  /**
   * @callback SQLFailureCallback
   * @param {DOMException|Error} exception
   * @returns {void}
   */

  /**
   *
   * @param {WebSQLTransaction} tx
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {CurrentNumberCallback} func
   * @param {SQLFailureCallback} sqlFailCb
   * @returns {void}
   */
  function getCurrentNumber(tx, store, func, sqlFailCb) {
    tx.executeSql('SELECT "currNum" FROM __sys__ WHERE "name" = ?', [escapeSQLiteStatement(store.__currentName)], function (tx, data) {
      if (data.rows.length !== 1) {
        func(1);
      } else {
        func(/** @type {{currNum: number}} */data.rows.item(0).currNum);
      }
    }, function (tx, error) {
      sqlFailCb(createDOMException('DataError', 'Could not get the auto increment value for key', error));
      return false;
    });
  }

  /**
   *
   * @param {WebSQLTransaction} tx
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {Integer} num
   * @param {CurrentNumberCallback} successCb
   * @param {SQLFailureCallback} failCb
   * @returns {void}
   */
  function assignCurrentNumber(tx, store, num, successCb, failCb) {
    var sql = 'UPDATE __sys__ SET "currNum" = ? WHERE "name" = ?';
    var sqlValues = [num, escapeSQLiteStatement(store.__currentName)];
    if (CFG.DEBUG) {
      console.log(sql, sqlValues);
    }
    tx.executeSql(sql, sqlValues, function () {
      successCb(num);
    }, function (tx, err) {
      failCb(createDOMException('UnknownError', 'Could not set the auto increment value for key', err));
      return false;
    });
  }

  /**
   * Bump up the auto-inc counter if the key path-resolved value is valid
   *   (greater than old value and >=1) OR if a manually passed in key is
   *   valid (numeric and >= 1) and >= any primaryKey.
   * @param {WebSQLTransaction} tx
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {Integer} num
   * @param {CurrentNumberCallback} successCb
   * @param {SQLFailureCallback} failCb
   * @returns {void}
   */
  function setCurrentNumber(tx, store, num, successCb, failCb) {
    // Since incrementing by one has no effect in JavaScript on this unsafe
    //   max (`MAX_ALLOWED_CURRENT_NUMBER + 1 === MAX_ALLOWED_CURRENT_NUMBER`
    //   in IEEE 754 double precision), we represent the max as a number
    //   incremented by two instead -- computed as a single `+ 2` rather
    //   than two chained `+ 1`s, as the latter *also* rounds back to the
    //   original value (each addition independently hits the same
    //   unrepresentable `+ 1` and rounds down, so the two `+ 1`s don't
    //   compose into a `+ 2`).
    //   The getting of the current number is never returned to the user and
    //   is only used in safe comparisons, so it is safe for us to represent
    //   it in this manner
    num += num === MAX_ALLOWED_CURRENT_NUMBER ? 2 : 1;
    return assignCurrentNumber(tx, store, num, successCb, failCb);
  }

  /**
   * @callback KeyForStoreCallback
   * @param {"failure"|null} arg1
   * @param {Integer} [arg2]
   * @param {Integer} [arg3]
   * @returns {void}
   */

  /**
   *
   * @param {WebSQLTransaction} tx
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {KeyForStoreCallback} cb
   * @param {SQLFailureCallback} sqlFailCb
   * @returns {void}
   */
  function generateKeyForStore(tx, store, cb, sqlFailCb) {
    getCurrentNumber(tx, store, function (key) {
      if (key > MAX_ALLOWED_CURRENT_NUMBER) {
        // 2 ^ 53 (See <https://github.com/w3c/IndexedDB/issues/147>)
        cb('failure');
        return;
      }
      // Increment current number by 1 (we cannot leverage SQLite's
      //  autoincrement (and decrement when not needed), as decrementing
      //  will be overwritten/ignored upon the next insert)
      setCurrentNumber(tx, store, key, function () {
        cb(null, key, key);
      }, sqlFailCb);
    }, sqlFailCb);
  }

  // Fractional or numbers exceeding the max do not get changed in the result
  //     per https://github.com/w3c/IndexedDB/issues/147
  //     so we do not return a key
  /**
   *
   * @param {WebSQLTransaction} tx
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {Key} key
   * @param {(num?: Integer) => void} successCb
   * @param {SQLFailureCallback} sqlFailCb
   * @returns {void}
   */
  function possiblyUpdateKeyGenerator(tx, store, key, successCb, sqlFailCb) {
    // Per https://github.com/w3c/IndexedDB/issues/147 , non-finite numbers
    //   (or numbers larger than the max) are now to have the explicit effect of
    //   setting the current number (up to the max), so we do not optimize them
    //   out here
    if (typeof key !== 'number' || key < 1) {
      // Optimize with no need to get the current number
      // Auto-increment attempted with a bad key;
      //   we are not to change the current number, but the steps don't call for failure
      // Numbers < 1 are optimized out as they will never be greater than the current number which must be at least 1
      successCb();
    } else {
      // If auto-increment and the keyPath item is a valid numeric key, get the old auto-increment to compare if the new is higher
      //  to determine which to use and whether to update the current number
      getCurrentNumber(tx, store, function (cn) {
        var value = Math.floor(Math.min(key, MAX_ALLOWED_CURRENT_NUMBER));
        var useNewKeyForAutoInc = value >= cn;
        if (useNewKeyForAutoInc) {
          setCurrentNumber(tx, store, value, function () {
            successCb(cn); // Supply old current number in case needs to be reverted
          }, sqlFailCb);
        } else {
          // Not updated
          successCb();
        }
      }, sqlFailCb);
    }
  }

  var Key = /*#__PURE__*/Object.freeze({
    __proto__: null,
    assignCurrentNumber: assignCurrentNumber,
    checkKeyCouldBeInjectedIntoValue: checkKeyCouldBeInjectedIntoValue,
    convertKeyToValue: convertKeyToValue,
    convertValueToKey: convertValueToKey,
    convertValueToKeyRethrowingAndIfInvalid: convertValueToKeyRethrowingAndIfInvalid,
    convertValueToKeyValueDecoded: convertValueToKeyValueDecoded,
    convertValueToMultiEntryKey: convertValueToMultiEntryKey,
    convertValueToMultiEntryKeyDecoded: convertValueToMultiEntryKeyDecoded,
    decode: _decode,
    encode: _encode,
    evaluateKeyPathOnValue: evaluateKeyPathOnValue,
    extractKeyFromValueUsingKeyPath: extractKeyFromValueUsingKeyPath,
    extractKeyValueDecodedFromValueUsingKeyPath: extractKeyValueDecodedFromValueUsingKeyPath,
    findMultiEntryMatches: findMultiEntryMatches,
    generateKeyForStore: generateKeyForStore,
    injectKeyIntoValueUsingKeyPath: injectKeyIntoValueUsingKeyPath,
    isKeyInRange: isKeyInRange,
    isMultiEntryMatch: isMultiEntryMatch,
    possiblyUpdateKeyGenerator: possiblyUpdateKeyGenerator,
    roundTrip: roundTrip
  });

  var readonlyProperties$5 = /** @type {const} */['lower', 'upper', 'lowerOpen', 'upperOpen'];

  /**
   * @typedef {globalThis.IDBKeyRange & {
   *   __lower: import('./Key.js').Key|undefined,
   *   __upper: import('./Key.js').Key|undefined,
   *   __lowerCached: string|null|false,
   *   __upperCached: string|null|false,
   *   __lowerOpen: boolean,
   *   __upperOpen: boolean,
   * }} IDBKeyRangeFull
   */

  /**
   * The IndexedDB KeyRange object.
   * @see https://dvcs.w3.org/hg/IndexedDB/raw-file/tip/Overview.html#dfn-key-range
   * @throws {TypeError}
   * @class
   */
  function IDBKeyRange() {
    throw new TypeError('Illegal constructor');
  }
  var IDBKeyRangeAlias = IDBKeyRange;

  /**
   * @param {import('./Key.js').Value} lower
   * @param {import('./Key.js').Value} upper
   * @param {boolean} lowerOpen
   * @param {boolean} upperOpen
   * @returns {import('./IDBKeyRange.js').IDBKeyRangeFull}
   */
  IDBKeyRange.__createInstance = function (lower, upper, lowerOpen, upperOpen) {
    /**
     * @class
     * @this {IDBKeyRangeFull}
     * @throws {DOMException|Error}
     */
    function IDBKeyRange() {
      // @ts-expect-error Should be ok
      this[Symbol.toStringTag] = 'IDBKeyRange';
      if (lower === undefined && upper === undefined) {
        throw createDOMException('DataError', 'Both arguments to the key range method cannot be undefined');
      }
      var lowerConverted, upperConverted;
      if (lower !== undefined) {
        lowerConverted = roundTrip(lower); // Todo: does this make the "conversions" redundant
        convertValueToKeyRethrowingAndIfInvalid(lower);
      }
      if (upper !== undefined) {
        upperConverted = roundTrip(upper); // Todo: does this make the "conversions" redundant
        convertValueToKeyRethrowingAndIfInvalid(upper);
      }
      if (lower !== undefined && upper !== undefined && lower !== upper) {
        if (/** @type {string} */_encode(lower) > (/** @type {string} */_encode(upper))) {
          throw createDOMException('DataError', '`lower` must not be greater than `upper` argument in `bound()` call.');
        }
      }
      this.__lower = lowerConverted;
      this.__upper = upperConverted;
      this.__lowerOpen = Boolean(lowerOpen);
      this.__upperOpen = Boolean(upperOpen);
    }
    IDBKeyRange.prototype = IDBKeyRangeAlias.prototype;

    // @ts-expect-error Properties added by `defineProperty/ies`
    return new IDBKeyRange();
  };

  /**
   * @param {import('./Key.js').Key} key
   * @this {IDBKeyRangeFull}
   * @returns {boolean}
   */
  IDBKeyRange.prototype.includes = function (key) {
    // We can't do a regular instanceof check as it will create a loop given our hasInstance implementation
    if (!isObj(this) || typeof this.__lowerOpen !== 'boolean') {
      throw new TypeError('Illegal invocation');
    }
    if (!arguments.length) {
      throw new TypeError('IDBKeyRange.includes requires a key argument');
    }
    convertValueToKeyRethrowingAndIfInvalid(key);
    return isKeyInRange(key, this);
  };

  /**
   * @param {import('./Key.js').Value} value
   * @returns {import('./IDBKeyRange.js').IDBKeyRangeFull}
   */
  IDBKeyRange.only = function (value) {
    if (!arguments.length) {
      throw new TypeError('IDBKeyRange.only requires a value argument');
    }
    return IDBKeyRange.__createInstance(value, value, false, false);
  };

  /**
   * @param {import('./Key.js').Value} value
   * @returns {globalThis.IDBKeyRange}
   */
  IDBKeyRange.lowerBound = function (value /* , open */) {
    if (!arguments.length) {
      throw new TypeError('IDBKeyRange.lowerBound requires a value argument');
    }
    // eslint-disable-next-line prefer-rest-params -- API
    return IDBKeyRange.__createInstance(value, undefined, arguments[1], true);
  };

  /**
   * @param {import('./Key.js').Value} value
   * @returns {globalThis.IDBKeyRange}
   */
  IDBKeyRange.upperBound = function (value /* , open */) {
    if (!arguments.length) {
      throw new TypeError('IDBKeyRange.upperBound requires a value argument');
    }
    // eslint-disable-next-line prefer-rest-params -- API
    return IDBKeyRange.__createInstance(undefined, value, true, arguments[1]);
  };

  /**
   * @param {import('./Key.js').Value} lower
   * @param {import('./Key.js').Value} upper
   * @returns {globalThis.IDBKeyRange}
   */
  IDBKeyRange.bound = function (lower, upper /* , lowerOpen, upperOpen */) {
    if (arguments.length <= 1) {
      throw new TypeError('IDBKeyRange.bound requires lower and upper arguments');
    }
    // eslint-disable-next-line prefer-rest-params -- API
    return IDBKeyRange.__createInstance(lower, upper, arguments[2], arguments[3]);
  };
  IDBKeyRange.prototype[Symbol.toStringTag] = 'IDBKeyRangePrototype';

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  setOperationNames(IDBKeyRange.prototype);
  setOperationNames(IDBKeyRange);
  readonlyProperties$5.forEach(function (prop) {
    Object.defineProperty(IDBKeyRange.prototype, '__' + prop, {
      enumerable: false,
      configurable: false,
      writable: true
    });
    // Ensure for proper interface testing that "get <name>" is the function name
    var o = _defineAccessor("get", {}, prop, function () {
      // We can't do a regular instanceof check as it will create a loop given our hasInstance implementation
      if (!isObj(this) || typeof this.__lowerOpen !== 'boolean') {
        throw new TypeError('Illegal invocation');
      }
      return this['__' + prop];
    });
    var desc = /** @type {PropertyDescriptor} */
    Object.getOwnPropertyDescriptor(o, prop);
    // desc.enumerable = true; // Default
    // desc.configurable = true; // Default
    Object.defineProperty(IDBKeyRange.prototype, prop, desc);
  });
  Object.defineProperties(IDBKeyRange, _defineProperty(_defineProperty({}, Symbol.hasInstance, {
    value:
    /**
     * @param {object} obj
     * @returns {boolean}
     */
    function value(obj) {
      return isObj(obj) && 'upper' in obj && 'lowerOpen' in obj && typeof obj.lowerOpen === 'boolean';
    }
  }), "prototype", {
    writable: false
  }));

  /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

  /**
   * @param {IDBKeyRangeFull|undefined} range
   * @param {string} quotedKeyColumnName
   * @param {string[]} sql
   * @param {string[]} sqlValues
   * @param {boolean} [addAnd]
   * @param {boolean} [checkCached]
   * @returns {void}
   */
  function setSQLForKeyRange(range, quotedKeyColumnName, sql, sqlValues, addAnd, checkCached) {
    if (!(range && (range.lower !== undefined || range.upper !== undefined))) {
      return;
    }
    if (addAnd) {
      sql.push('AND');
    }
    var encodedLowerKey, encodedUpperKey;
    var hasLower = range.lower !== undefined;
    var hasUpper = range.upper !== undefined;
    if (hasLower) {
      encodedLowerKey = checkCached ? range.__lowerCached : _encode(range.lower);
    }
    if (hasUpper) {
      encodedUpperKey = checkCached ? range.__upperCached : _encode(range.upper);
    }
    if (hasLower) {
      sqlValues.push(escapeSQLiteStatement(/** @type {string} */encodedLowerKey));
      if (hasUpper && encodedLowerKey === encodedUpperKey && !range.lowerOpen && !range.upperOpen) {
        sql.push(quotedKeyColumnName, '=', '?');
        return;
      }
      sql.push(quotedKeyColumnName, range.lowerOpen ? '>' : '>=', '?');
    }
    if (hasLower && hasUpper) {
      sql.push('AND');
    }
    if (!hasUpper) {
      return;
    }
    sql.push(quotedKeyColumnName, range.upperOpen ? '<' : '<=', '?');
    sqlValues.push(escapeSQLiteStatement(/** @type {string} */encodedUpperKey));
  }

  /**
   * @param {import('./Key.js').Value} value
   * @param {boolean} [nullDisallowed]
   * @throws {DOMException}
   * @returns {import('./IDBKeyRange.js').IDBKeyRangeFull|undefined}
   */
  function convertValueToKeyRange(value, nullDisallowed) {
    if (instanceOf(value, IDBKeyRange)) {
      // We still need to validate IDBKeyRange-like objects (the above check is based on loose duck-typing)
      var range = /** @type {IDBKeyRangeFull} */value;
      return range.toString() !== '[object IDBKeyRange]' ? IDBKeyRange.__createInstance(range.lower, range.upper, range.lowerOpen, range.upperOpen) : range;
    }
    if (isNullish(value)) {
      if (nullDisallowed) {
        throw createDOMException('DataError', 'No key or range was specified');
      }
      return undefined; // Represents unbounded
    }
    convertValueToKeyRethrowingAndIfInvalid(value);
    return IDBKeyRange.only(value);
  }

  /**
   * @typedef {number} Integer
   */

  /**
   * @typedef {{
   *   _items: string[],
   *   _length: Integer,
   *   [key: number]: string,
   *   addIndexes: () => void,
   *   sortList: () => string[],
   *   push: (item: string) => void,
   *   clone: () => DOMStringListFull,
   *   contains: (str: string) => boolean,
   *   indexOf: (str: string) => Integer,
   *   splice: (index: Integer, howmany: Integer, ...args: string[]) => void
   *   length: Integer
   * }} DOMStringListFull
   */

  var cleanInterface = false;
  var testObject = {
    test: true
  };
  // Test whether Object.defineProperty really works.
  if (Object.defineProperty) {
    try {
      Object.defineProperty(testObject, 'test', {
        enumerable: false
      });
      if (testObject.test) {
        cleanInterface = true;
      }
      /* c8 ignore start -- Defensive fallback for an engine with a broken `Object.defineProperty` */
    } catch (err) {
      // Object.defineProperty does not work as intended.
    }
    /* c8 ignore stop -- Defensive fallback for an engine with a broken `Object.defineProperty` */
  }

  /**
   * Shim the DOMStringList object.
   * @throws {TypeError}
   * @class
   */
  /**
   * @this {DOMStringListFull}
   * @returns {never}
   */
  var DOMStringList = function DOMStringList() {
    /** @type {string[]} */
    this._items = [];
    /** @type {Integer} */
    this._length = 0;
    throw new TypeError('Illegal constructor');
  };

  // @ts-expect-error It's ok
  DOMStringList.prototype = _defineProperty(_defineProperty({
    constructor: DOMStringList,
    // Interface.
    /**
     * @param {string} str
     * @this {DOMStringListFull}
     * @returns {boolean}
     */
    contains: function contains(str) {
      if (!arguments.length) {
        throw new TypeError('DOMStringList.contains must be supplied a value');
      }
      return this._items.includes(str);
    },
    /**
     * @param {number} key
     * @this {DOMStringListFull}
     * @returns {string|null}
     */
    item: function item(key) {
      if (!arguments.length) {
        throw new TypeError('DOMStringList.item must be supplied a value');
      }
      if (key < 0 || key >= this.length ||
      // eslint-disable-next-line unicorn/prefer-number-is-safe-integer -- We want all
      !Number.isInteger(key)) {
        return null;
      }
      return this._items[key];
    },
    // Helpers. Should only be used internally.
    /**
     * @this {DOMStringListFull}
     * @returns {DOMStringListFull}
     */
    clone: function clone() {
      var stringList = DOMStringList.__createInstance();
      stringList._items = this._items.slice();
      stringList._length = this.length;
      stringList.addIndexes();
      return stringList;
    },
    /**
     * @this {DOMStringListFull}
     * @returns {void}
     */
    addIndexes: function addIndexes() {
      for (var i = 0; i < this._items.length; i++) {
        this[i] = this._items[i];
      }
    },
    /**
     * @this {DOMStringListFull}
     * @returns {string[]}
     */
    sortList: function sortList() {
      // https://w3c.github.io/IndexedDB/#sorted-list
      // https://tc39.github.io/ecma262/#sec-abstract-relational-comparison
      // eslint-disable-next-line unicorn/require-array-sort-compare -- IndexedDB requires code unit comparison (default behavior)
      this._items.sort();
      this.addIndexes();
      return this._items;
    },
    /**
     * @this {DOMStringListFull}
     * @param {(value: string, i: Integer, arr: string[]) => void} cb
     * @param {object} thisArg
     * @returns {void}
     */
    forEach: function forEach(cb, thisArg) {
      // eslint-disable-next-line unicorn/no-array-callback-reference, unicorn/no-array-method-this-argument -- Convenient
      this._items.forEach(cb, thisArg);
    },
    /**
     * @this {DOMStringListFull}
     * @template T
     * @param {(value: string, i: Integer, arr: string[]) => T} cb
     * @param {object} thisArg
     * @returns {T[]}
     */
    map: function map(cb, thisArg) {
      // eslint-disable-next-line unicorn/no-array-callback-reference, unicorn/no-array-method-this-argument -- Convenient
      return this._items.map(cb, thisArg);
    },
    /**
     * @param {string} str
     * @this {DOMStringListFull}
     * @returns {Integer}
     */
    indexOf: function indexOf(str) {
      return this._items.indexOf(str);
    },
    /**
     * @param {string} item
     * @this {DOMStringListFull}
     * @returns {void}
     */
    push: function push(item) {
      this._items.push(item);
      this._length++;
      this.sortList();
    },
    /**
     * @param {[index: Integer, howmany: Integer, ...args: string[]]} args
     * @this {DOMStringListFull}
     * @returns {void}
     */
    splice: function splice() {
      var _this$_items;
      (_this$_items = this._items).splice.apply(_this$_items, arguments);
      this._length = this._items.length;
      for (var i in this) {
        if (i === String(Math.trunc(Number(i)))) {
          delete this[i];
        }
      }
      this.sortList();
    }
  }, Symbol.toStringTag, 'DOMStringListPrototype'), Symbol.iterator, /*#__PURE__*/_regenerator().m(function _callee() {
    var i;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          i = 0;
        case 1:
          if (!(i < this._items.length)) {
            _context.n = 3;
            break;
          }
          _context.n = 2;
          return this._items[i++];
        case 2:
          _context.n = 1;
          break;
        case 3:
          return _context.a(2);
      }
    }, _callee, this);
  }));

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  Object.defineProperty(DOMStringList, Symbol.hasInstance, {
    /**
     * @param {unknown} obj
     * @returns {boolean}
     */
    value: function value(obj) {
      return Object.prototype.toString.call(obj) === 'DOMStringListPrototype';
    }
  });
  var DOMStringListAlias = DOMStringList;
  Object.defineProperty(DOMStringList, '__createInstance', {
    /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */
    /**
     * @returns {DOMStringListFull}
     */
    value: function value() {
      /**
       * @class
       * @this {DOMStringListFull}
       */
      var DOMStringList = function DOMStringList() {
        this.toString = function () {
          return '[object DOMStringList]';
        };
        // Internal functions on the prototype have been made non-enumerable below.
        Object.defineProperty(this, 'length', {
          enumerable: true,
          /**
           * @this {DOMStringListFull}
           * @returns {Integer}
           */
          get: function get() {
            return this._length;
          }
        });
        this._items = /** @type {string[]} */[];
        this._length = 0;
      };
      DOMStringList.prototype = DOMStringListAlias.prototype;
      // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
      // @ts-ignore It's ok; needed under some TS versions
      return /** @type {DOMStringListFull} */new DOMStringList();
    }
  });
  if (cleanInterface) {
    Object.defineProperty(DOMStringList, 'prototype', {
      writable: false
    });
    var nonenumerableReadonly = ['addIndexes', 'sortList', 'forEach', 'map', 'indexOf', 'push', 'splice', 'constructor', '__createInstance'];
    nonenumerableReadonly.forEach(function (nonenumerableReadonly) {
      Object.defineProperty(DOMStringList.prototype, nonenumerableReadonly, {
        enumerable: false
      });
    });

    // Illegal invocations
    Object.defineProperty(DOMStringList.prototype, 'length', {
      configurable: true,
      enumerable: true,
      get: function get() {
        throw new TypeError('Illegal invocation');
      }
    });
    var nonenumerableWritable = ['_items', '_length'];
    nonenumerableWritable.forEach(function (nonenumerableWritable) {
      Object.defineProperty(DOMStringList.prototype, nonenumerableWritable, {
        enumerable: false,
        writable: true
      });
    });
  }

  var uniqueID = 0;
  var activeTransactions = new Set();
  var listeners$1 = ['onabort', 'oncomplete', 'onerror'];
  var readonlyProperties$4 = ['objectStoreNames', 'mode', 'durability', 'db', 'error'];

  /**
   * @typedef {number} Integer
   */

  /**
   * @typedef {{
   *   op: SQLCallback,
   *   args: unknown[],
   *   req: import('./IDBRequest.js').IDBRequestFull|null
   * }} RequestInfo
   */

  /**
   * @typedef {EventTarget & {
   *   mode: "readonly"|"readwrite"|"versionchange",
   *   durability: "default"|"strict"|"relaxed",
   *   db: import('./IDBDatabase.js').IDBDatabaseFull,
   *   on__abort: () => void,
   *   on__complete: () => void,
   *   on__beforecomplete: (ev: Event & {
   *     complete: () => void
   *   }) => void,
   *   on__preabort: () => void,
   *   __abortTransaction: (err: Error|DOMException|null) => void,
   *   __executeRequests: () => void,
   *   __tx: import('websql-configurable/lib/websql/WebSQLTransaction.js').default,
   *   __id: Integer,
   *   __active: boolean,
   *   __handlerActive: boolean,
   *   __running: boolean,
   *   __errored: boolean,
   *   __committed: boolean,
   *   __requests: RequestInfo[],
   *   __db: import('./IDBDatabase.js').IDBDatabaseFull,
   *   __mode: string,
   *   __durability: string,
   *   __error: null|DOMException|Error,
   *   __objectStoreNames: import('./DOMStringList.js').DOMStringListFull,
   *   __storeHandles: {
   *     [key: string]: import('./IDBObjectStore.js').IDBObjectStoreFull
   *   },
   *   __requestsFinished: boolean,
   *   __transFinishedCb: (err: boolean, cb: ((bool?: boolean) => void)) => void,
   *   __callTransFinishedCb: (err: boolean, cb: ((bool?: boolean) => void)) => void,
   *   __usesStandardDriver: () => boolean,
   *   __transactionEndCallback: (() => void)|undefined,
   *   __transactionFinished: boolean,
   *   __completed: boolean,
   *   __transFinishedCbFired: boolean,
   *   __internal: boolean,
   *   __abortFinished: boolean,
   *   __createRequest: (
   *     source: import('./IDBDatabase.js').IDBDatabaseFull|
   *       import('./IDBObjectStore.js').IDBObjectStoreFull|
   *       import('./IDBIndex.js').IDBIndexFull|
   *       import('./IDBCursor.js').IDBCursorFull
   *   ) => import('./IDBRequest.js').IDBRequestFull,
   *   __pushToQueue: (
   *     request: import('./IDBRequest.js').IDBRequestFull|null,
   *     callback: SQLCallback,
   *     args?: unknown[]
   *   ) => void,
   *   __assertActive: () => void,
   *   commit: () => void,
   *   __addNonRequestToTransactionQueue: (
   *     callback: SQLCallback,
   *     args?: unknown[]
   *   ) => void
   *   __addToTransactionQueue: (
   *     callback: SQLCallback,
   *     args: unknown[]|undefined,
   *     source: import('./IDBDatabase.js').IDBDatabaseFull|
   *       import('./IDBObjectStore.js').IDBObjectStoreFull|
   *       import('./IDBIndex.js').IDBIndexFull|
   *       import('./IDBCursor.js').IDBCursorFull
   *   ) => import('./IDBRequest.js').IDBRequestFull
   *   __assertWritable: () => void,
   * }} IDBTransactionFull
   */

  /**
   * @param {IDBTransactionFull} tx
   * @returns {void}
   */
  function releaseFinishedTransaction(tx) {
    var pos = tx.db.__transactions.indexOf(tx);
    if (pos !== -1) {
      tx.db.__transactions.splice(pos, 1);
    }
    if (tx.db.__closePending) {
      tx.db.close();
    }
    tx.__transactionEndCallback = undefined;
    tx.__requests = [];
  }

  /**
   * The IndexedDB Transaction.
   * @see https://dvcs.w3.org/hg/IndexedDB/raw-file/tip/Overview.html#idl-def-IDBTransaction
   * @class
   * @throws {TypeError}
   */
  function IDBTransaction() {
    throw new TypeError('Illegal constructor');
  }
  var IDBTransactionAlias = IDBTransaction;
  /**
   * @param {import('./IDBDatabase.js').IDBDatabaseFull} db
   * @param {import('./DOMStringList.js').DOMStringListFull} storeNames
   * @param {string} mode
   * @param {string} [durability]
   * @returns {IDBTransactionFull}
   */
  IDBTransaction.__createInstance = function (db, storeNames, mode) {
    var durability = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'default';
    /**
     * @class
     * @this {IDBTransactionFull}
     */
    function IDBTransaction() {
      var _this = this;
      var me = this;
      // @ts-expect-error It's ok
      me[Symbol.toStringTag] = 'IDBTransaction';
      defineReadonlyProperties(me, readonlyProperties$4);
      // eslint-disable-next-line unicorn/no-top-level-assignment-in-function -- Debugging only
      me.__id = ++uniqueID; // for debugging simultaneous transactions
      me.__active = true;
      // Tracks the spec's "active" flag for the purpose of validating new
      //   requests/`commit()`: true only during the initial synchronous
      //   script that created the transaction and during each dispatched
      //   request's synchronous `success`/`error` handler. Deliberately
      //   kept separate from `__active` above, which additionally (and
      //   permanently, once false) signals that request-queue processing
      //   has stopped -- `executeNextRequest` relies on that to know
      //   whether it's still safe to finish the transaction normally.
      me.__handlerActive = true;
      me.__running = false;
      me.__errored = false;
      me.__committed = false;
      me.__requests = [];
      me.__objectStoreNames = storeNames;
      me.__mode = mode;
      me.__durability = durability;
      me.__db = db;
      activeTransactions.add(me);
      me.__error = null;
      // @ts-expect-error Part of `ShimEventTarget`
      me.__setOptions({
        legacyOutputDidListenersThrowFlag: true // Event hook for IndexedB
      });
      readonlyProperties$4.forEach(function (readonlyProp) {
        Object.defineProperty(_this, readonlyProp, {
          configurable: true
        });
      });
      defineListenerProperties(this, listeners$1);
      me.__storeHandles = Object.create(null);

      // Kick off the transaction as soon as all synchronous code is done
      setTimeout(function () {
        me.__executeRequests();
      }, 0);
    }
    IDBTransaction.prototype = IDBTransactionAlias.prototype;

    // @ts-expect-error It's ok
    return new IDBTransaction();
  };

  // @ts-expect-error It's ok
  IDBTransaction.prototype = EventTargetFactory.createInstance({
    defaultSync: true,
    // Ensure EventTarget preserves our properties
    extraProperties: ['complete']
  });

  /**
   *
   * @param {boolean} err
   * @param {(bool: boolean) => void} cb
   * @returns {void}
   */
  IDBTransaction.prototype.__transFinishedCb = function (err, cb) {
    cb(Boolean(err));
  };

  /**
   * A standard (3-argument) `transaction()`/`readTransaction()` implementation
   *   (browser WebSQL, `cordova-plugin-sqlite-2`, etc.) never invokes the
   *   non-standard 4th callback that installs the real `__transFinishedCb`,
   *   and finalizes its own underlying SQL transaction synchronously, as soon
   *   as it sees no further `executeSql` call already in flight or queued --
   *   with no way for it to know a JS-level continuation (e.g. an
   *   `await`-deferred follow-up request) is still coming. Detected via
   *   arity, checking whichever of the two methods this transaction's own
   *   mode actually uses.
   * @this {IDBTransactionFull}
   * @returns {boolean}
   */
  IDBTransaction.prototype.__usesStandardDriver = function () {
    var me = this;
    var dbConn = me.db && me.db.__db;
    var dbMethodName = me.mode === 'readonly' ? 'readTransaction' : 'transaction';
    var supportsNonstandardTransCb = Boolean(dbConn && typeof dbConn[dbMethodName] === 'function' && dbConn[dbMethodName].length >= 4);
    return !supportsNonstandardTransCb;
  };

  /**
   * In Node, the real (SQL-commit-capable) `__transFinishedCb` is only
   * installed once the underlying WebSQL driver's own SQL-queue-idle check
   * has fired at least once for this transaction (asynchronously, via the
   * `nonstandardTransCb` passed to `db.transaction`/`.readTransaction`).
   * Since our own request processing can now finish synchronously (e.g., a
   * trivial upgrade using a synchronous SQL driver), it is possible to reach
   * transaction completion here before that has happened, in which case
   * `__transFinishedCb` is still the non-committing default above. Calling
   * that default directly would silently skip the actual SQL commit and
   * leave the underlying WebSQL transaction "running" forever, hanging any
   * later transaction on that same database connection. So, if the real
   * callback isn't installed yet, defer and retry until it is.
   * @this {IDBTransactionFull}
   * @param {boolean} err
   * @param {(bool?: boolean) => void} cb
   * @returns {void}
   */
  IDBTransaction.prototype.__callTransFinishedCb = function (err, cb) {
    var me = this;
    if (me.__completed || me.__transFinishedCbFired) {
      // Either this transaction's `nonstandardTransCb` installation (see
      //   `__executeRequests`) already found `__transactionEndCallback` set
      //   and fired `__transFinishedCb` itself in the meantime -- a race with
      //   this call's own (possibly `setTimeout`-deferred) retry below -- or
      //   this same call already fired it on an earlier retry. Either way,
      //   don't fire a second commit/rollback for the same transaction.
      //   `__transFinishedCbFired` is checked in addition to `__completed`
      //   because `__completed` isn't set until the resulting SQL commit/
      //   rollback round trip actually finishes, which is too late to stop
      //   the other side from *also* firing while that's still in flight.
      return;
    }
    if (me.__transFinishedCb === IDBTransaction.prototype.__transFinishedCb) {
      // Waiting here for the non-standard 4th callback to install the real
      //  `__transFinishedCb` would defer forever on a standard driver, which
      //  never invokes it -- call the default instead (the driver auto-commits
      //  on its own).
      if (me.__usesStandardDriver()) {
        me.__transFinishedCbFired = true;
        me.__transFinishedCb(err, cb);
        return;
      }
      setTimeout(function () {
        me.__callTransFinishedCb(err, cb);
      }, 0);
      return;
    }
    me.__transFinishedCbFired = true;
    me.__transFinishedCb(err, cb);
  };
  /**
   * @this {IDBTransactionFull}
   * @returns {void}
   */
  IDBTransaction.prototype.__executeRequests = function () {
    var me = this;
    /* c8 ignore start -- Dead code: `__executeRequests` has exactly one caller (a single `setTimeout` scheduled once per transaction), so `me.__running` can never already be `true` when this function starts. */
    if (me.__running) {
      if (CFG.DEBUG) {
        console.log('Looks like the request set is already running', me.mode);
      }
      return;
    }
    /* c8 ignore stop -- see comment above */

    // The synchronous script that created this transaction (and
    //   synchronously queued whatever requests it wanted to) has now
    //   definitely returned control to the event loop -- this callback was
    //   itself deferred via `setTimeout(..., 0)` for exactly that reason.
    //   So the transaction's initial "active" window closes here, until the
    //   first dispatched request's handler (see `success`/`error` below)
    //   reopens it.
    me.__handlerActive = false;
    me.__running = true;
    me.db.__db[me.mode === 'readonly' ? 'readTransaction' : 'transaction'](
    // `readTransaction` is optimized, at least in `node-websql`
    function executeRequests(tx) {
      me.__tx = tx;
      var isStandardDriver = me.__usesStandardDriver();
      /** @type {RequestInfo} */
      var q,
        i = -1;

      // On a standard driver, `keepAliveAndWait` issues a SQL query, which
      //   is a macrotask. Otherwise it issues ten microtasks.
      var keepAliveAttempts = isStandardDriver ? 1 : 10;

      /**
       * A continuation that must still be able to observe the
       *   transaction as safe to extend (e.g., re-checking whether an
       *   `await`-based follow-up request has arrived yet, or giving a
       *   same-tick microtask scheduled from a handler a chance to run
       *   first) can normally just be deferred via `queueMicrotask`.
       *   That alone isn't safe on a standard (3-argument) driver,
       *   though: it finalizes its own underlying SQL transaction
       *   synchronously, as soon as it sees no further `executeSql`
       *   call already in flight or queued, and a microtask hop by
       *   itself never issues one -- so the driver already considers
       *   the transaction done by the time the deferred continuation
       *   runs, silently dropping whatever it tries to do next. Issuing
       *   a harmless `SELECT 1` instead keeps the driver's own queue
       *   non-empty across that same gap, at the cost of a real SQL
       *   round trip; Node's driver doesn't need this since its real
       *   commit/rollback is already deferred separately, via
       *   `nonstandardTransCb`.
       * @param {() => void} cb
       * @returns {void}
       */
      function keepAliveAndWait(cb) {
        if (!isStandardDriver) {
          queueMicrotask(cb);
          return;
        }
        /* c8 ignore start -- Browser-only path: in every automated test environment (Node's websql-configurable/better-sqlite3 driver, and the fake/mock drivers modeled after it) `__usesStandardDriver()` is always `false` (they support the 4-arg `nonstandardTransCb` signature), so `isStandardDriver` is never `true` and this branch is never reached. Only a real standard (3-arg) WebSQL driver, as found in an actual browser, would exercise it. */
        try {
          tx.executeSql('SELECT 1', [], function () {
            cb();
          }, function () {
            cb();
            return false; // Don't roll back the transaction over a keep-alive no-op
          });
        } catch (err) {
          // The driver has already finalized the transaction (or otherwise
          //   rejected the call) -- nothing left to hold open. We explicitly
          //   abort the transaction here.
          me.__abortTransaction(/** @type {Error|DOMException} */err);
        }
        /* c8 ignore stop -- see comment above */
      }

      /**
       * @typedef {unknown} IDBRequestResult
       */

      /**
       * @param {IDBRequestResult} [result]
       * @param {import('./IDBRequest.js').IDBRequestFull} [req]
       * @returns {void}
       */
      function success(result, req) {
        /* c8 ignore start -- Defensive: only reached if the transaction was independently errored/finished by a concurrent path (e.g. a driver-level failure or explicit `abort()`) racing with this request's own in-flight SQL success callback; not reliably reproducible without directly manipulating the SQL driver's callback timing. */
        if (me.__errored || me.__requestsFinished) {
          // We've already called "onerror", "onabort", or thrown within the transaction, so don't do it again.
          return;
        }
        /* c8 ignore stop -- see comment above */
        if (req) {
          q.req = req; // Need to do this in case of cursors
        }
        /* c8 ignore start -- Dead code: `launchQueuedOp` only ever passes `success` as a callback in the branch where `q.req` is already truthy, and a falsy `req` param here leaves `q.req` unchanged, so `q.req` can't be falsy at this point. */
        if (!q.req) {
          return;
        }
        /* c8 ignore stop -- see comment above */
        /* c8 ignore start -- Defensive: only reached if the SQL driver invoked this request's success callback more than once for the same queued op; not reliably reproducible without directly manipulating the SQL driver. */
        if (q.req.__done) {
          // Avoid continuing with aborted requests
          return;
        }
        /* c8 ignore stop -- see comment above */
        q.req.__done = true;
        q.req.__result = result;
        q.req.__error = null;
        me.__active = true;
        me.__handlerActive = true;
        var e = createEvent('success');
        q.req.dispatchEvent(e);
        // Do not set __active or __handlerActive flags to false yet:
        //   https://github.com/w3c/IndexedDB/issues/87 -- a follow-up
        //   request queued from an `await`-based continuation of this
        //   one (a microtask, not a further synchronous call within
        //   this handler) must still pass `__assertActive`'s check of
        //   both flags. `checkQueueEntry` (see `executeNextRequest`)
        //   is what actually resets `__handlerActive`, once it's
        //   confirmed (across its own bounded microtask wait) that no
        //   such continuation queued anything.
        /* c8 ignore start -- Deliberately not tested: throwing from a request's `onsuccess` handler to exercise this branch would surface as an uncaught error through this test suite's `window.onerror` shim, which (per `retention-spec.js`'s `assertLater` comment) can trigger unbounded recursion here; not safe to trigger directly. */
        if (e.__legacyOutputDidListenersThrowError) {
          logError('Error', 'An error occurred in a success handler attached to request chain', e.__legacyOutputDidListenersThrowError); // We do nothing else with this error as per spec
          if (!me.__committed) {
            // An explicit `commit()` locks in the commit, so errors thrown afterward must not abort it
            // me.__active = false;
            me.__abortTransaction(createDOMException('AbortError', 'A request was aborted (in user handler after success).'));
            return;
          }
        }
        /* c8 ignore stop -- see comment above */
        runContinuationSafely(advanceAfterDispatch);
      }

      /**
       * @param {[
       *   tx: import('websql-configurable/lib/websql/WebSQLTransaction.js').default|DOMException|Error,
       *   err?: Error & {code?: number}
       * ]} args
       * @returns {void}
       */
      function error() {
        /* c8 ignore start -- Defensive: only reached if the transaction was independently errored/finished by a concurrent path racing with this request's own in-flight SQL error callback; not reliably reproducible without directly manipulating the SQL driver's callback timing. */
        if (me.__errored || me.__requestsFinished) {
          // We've already called "onerror", "onabort", or thrown within
          //  the transaction, so don't do it again.
          return;
        }
        /* c8 ignore stop -- see comment above */
        /* c8 ignore start -- Defensive: only reached if the SQL driver invoked this request's error callback more than once, or after its success callback already ran; not reliably reproducible without directly manipulating the SQL driver. */
        if (q.req && q.req.__done) {
          // Avoid continuing with aborted requests
          return;
        }
        /* c8 ignore stop -- see comment above */
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        var err = /** @type {Error|DOMException} */findError(args);
        if (!q.req) {
          me.__abortTransaction(err);
          return;
        }

        // Fire an error event for the current IDBRequest
        q.req.__done = true;
        q.req.__error = err;
        q.req.__result = undefined; // Must be undefined if an error per `result` getter
        q.req.addLateEventListener('error',
        /**
         * @param {Event & {__legacyOutputDidListenersThrowError: boolean}} e
         * @returns {void}
         */
        function (e) {
          if (e.cancelable && e.defaultPrevented && !e.__legacyOutputDidListenersThrowError) {
            advanceAfterDispatch();
          }
        });
        q.req.addDefaultEventListener('error', function () {
          /* c8 ignore start -- Defensive: this default listener is skipped entirely by `eventtargeter` whenever the event was `preventDefault()`-ed (the only case in which the shared `q` variable above could have already advanced to a different, non-request queue entry by the time a default listener runs); not reachable via the public API under normal (synchronous) dispatch. */
          if (!q.req) {
            return;
          }
          /* c8 ignore stop -- see comment above */
          me.__abortTransaction(q.req.__error);
        });
        me.__active = true;
        me.__handlerActive = true;
        var e = createEvent('error', err, {
          bubbles: true,
          cancelable: true
        });
        q.req.dispatchEvent(e);
        // Do not set __active or __handlerActive flags to false yet --
        //   see the matching comment in `success`, above.
        /* c8 ignore start -- Deliberately not tested: throwing from a request's `onerror` handler to exercise this branch would surface as an uncaught error through this test suite's `window.onerror` shim, which (per `retention-spec.js`'s `assertLater` comment) can trigger unbounded recursion here; not safe to trigger directly. */
        if (!e.__legacyOutputDidListenersThrowError) {
          return;
        }
        logError('Error', 'An error occurred in an error handler attached to request chain', e.__legacyOutputDidListenersThrowError); // We do nothing else with this error as per spec
        e.preventDefault(); // Prevent 'error' default as steps indicate we should abort with `AbortError` even without cancellation
        if (me.__committed) {
          // An explicit `commit()` locks in the commit, so errors thrown afterward must not abort it
          runContinuationSafely(advanceAfterDispatch);
          return;
        }
        me.__abortTransaction(createDOMException('AbortError', 'A request was aborted (in user handler after error).'));
        /* c8 ignore stop -- see comment above */
      }

      /**
       * Sets up `q` for the current queue index and, for a genuine
       *   request (not one of our internal non-request queue entries),
       *   deactivates the transaction for the duration of its
       *   (possibly async) work. Returns `false` if there's nothing to
       *   do (an already-aborted request).
       * @returns {boolean}
       */
      function prepareNextRequest() {
        q = me.__requests[i];
        if (!q.req) {
          // Non-standard, non-`IDBRequest` queue entries (e.g.
          //   the internal `onupgradeneeded` dispatch op in
          //   `IDBFactory.js`) dispatch straight to user code
          //   without going through `success`/`error` below --
          //   unlike those, they never restore `__active`/
          //   `__handlerActive` to `true` before doing so, so
          //   they rely on the flags being left as they are
          //   (not reset here).
          return true;
        }
        /* c8 ignore start -- Defensive: reaching this queue entry via the normal advancement path after it was independently marked `__done` (e.g. by `__abortTransaction`'s own separate, async per-request error dispatch) requires a narrow race between that async cleanup and this synchronous advancement; not reliably reproducible without directly manipulating that timing. */
        if (q.req.__done) {
          // Avoid continuing with aborted requests
          return false;
        }
        /* c8 ignore stop -- see comment above */
        // We're now handing off to (possibly async) work for
        //   this request, so the transaction is no longer active
        //   until its own `success`/`error` dispatch (below)
        //   sets these flags again -- a check that happens to
        //   run during this gap (e.g. `commit()` called from an
        //   unrelated `setTimeout`) must see the transaction as
        //   inactive, per spec.
        me.__active = false;
        me.__handlerActive = false;
        return true;
      }

      /**
       * @returns {void}
       */
      function launchQueuedOp() {
        try {
          if (!q.req) {
            q.op(tx, q.args, function () {
              return runContinuationSafely(executeNextRequest);
            }, error);
            return;
          }
          q.op(tx, q.args, success, error, executeNextRequest);
          /* c8 ignore start -- Defensive: `q.op` (the SQL driver callback) is expected to report failures via its own `error`/`failure` callback argument rather than throwing synchronously; not reliably reproducible without directly forcing the driver to throw. */
        } catch (e) {
          error(/** @type {Error} */e);
        }
        /* c8 ignore stop -- see comment above */
      }

      /**
       * @returns {void}
       */
      function runQueuedRequest() {
        /* c8 ignore start -- Defensive: only reached if `prepareNextRequest` returns `false` (see its own ignore comment above for why that's not reliably reproducible). */
        if (!prepareNextRequest()) {
          return;
        }
        /* c8 ignore stop -- see comment above */
        launchQueuedOp();
      }

      /**
       * A request's `success`/`error` event fires (and any `await`-based
       *   continuation watching it resolves) before this check runs, since
       *   that dispatch happens synchronously above, one call frame up.
       *   If such a continuation queues a follow-up request, it does so
       *   from a microtask -- so if the JS-level queue is merely found
       *   empty here, that doesn't yet mean no more work is coming, only
       *   that none has been queued *yet*. Re-check across a small, bounded
       *   number of further turns (see `keepAliveAndWait`, letting a typical
       *   `await` chain like `await store.put(...); await store.get(...)`
       *   catch up) before finally concluding the transaction is genuinely done.
       *   Applies to `readonly` transactions too, not just `readwrite`/
       *   `versionchange`: a `readonly` transaction's `complete` event
       *   can otherwise fire synchronously, immediately after its last
       *   request's `success` handler returns -- before an `await`-based
       *   consumer of that same handler (e.g. one that resolves a
       *   promise from within `onsuccess` and only attaches `oncomplete`
       *   afterward) ever gets a turn to run, so it can miss `complete`
       *   afterward) ever gets a turn to run, so it can miss `complete`
       *   entirely. On a non-standard driver, `readonly` requests don't hold
       *   a real SQL transaction open, so there's no file-lock/connection
       *   collision risk. On a standard driver, the wait now issues real SQL
       *   inside the read transaction, so this does carry a slight risk.
       * @param {number} attemptsLeft
       * @returns {void}
       */
      function checkQueueEntry(attemptsLeft) {
        /* c8 ignore start -- Defensive: only reached if the transaction is independently errored/finished (e.g. an explicit `abort()`) during this function's keep-alive polling wait; not reliably reproducible without a contrived timing race. */
        if (me.__errored || me.__requestsFinished) {
          return;
        }
        /* c8 ignore stop -- see comment above */
        if (i < me.__requests.length) {
          runQueuedRequest();
          return;
        }
        if (attemptsLeft <= 0) {
          // All requests in the transaction are done
          me.__requests = [];
          if (me.__active) {
            requestsFinished();
          }
          return;
        }
        keepAliveAndWait(function () {
          checkQueueEntry(attemptsLeft - 1);
        });
      }

      /**
       * @returns {void}
       */
      function executeNextRequest() {
        /* c8 ignore start -- Defensive: only reached if the transaction was independently errored/finished by a concurrent path racing with this continuation; not reliably reproducible without a contrived timing race. */
        if (me.__errored || me.__requestsFinished) {
          // We've already called "onerror", "onabort", or thrown within the transaction, so don't do it again.
          return;
        }
        /* c8 ignore stop -- see comment above */
        i++;
        if (i >= me.__requests.length) {
          checkQueueEntry(keepAliveAttempts);
          return;
        }
        runQueuedRequest();
      }

      /**
       * Same as `executeNextRequest`, but used specifically as the
       *   continuation from a request's own `success`/`error` dispatch
       *   (see call sites above): gives same-tick microtasks scheduled
       *   from within that handler (e.g. a plain
       *   `Promise.resolve().then(...)`) a chance to run -- and still
       *   observe the transaction as active -- before we deactivate it
       *   again for the next queued request, per
       *   https://github.com/w3c/IndexedDB/issues/87.
       *
       *   This is safe for `readonly` transactions too only because
       *   `__executeRequests` now passes a `nonstandardTransCb` to
       *   `readTransaction()` (matching `.transaction()`) and
       *   `requestsFinished` defers `readonly` completion through
       *   `__transactionEndCallback`/`__callTransFinishedCb` the same
       *   way `readwrite` already did: the WebSQL driver's
       *   "optimized" `readTransaction` path used to finalize the
       *   underlying transaction as soon as no further `executeSql`
       *   call was already in flight or queued, which -- before that
       *   fix -- meant even a microtask-long gap here would let the
       *   driver consider the transaction done, silently dropping
       *   every subsequent queued request (never firing
       *   `success`/`error` for it at all).
       * @returns {void}
       */
      function advanceAfterDispatch() {
        /* c8 ignore start -- Defensive: only reached if the transaction was independently errored/finished by a concurrent path racing with this continuation; not reliably reproducible without a contrived timing race. */
        if (me.__errored || me.__requestsFinished) {
          return;
        }
        /* c8 ignore stop -- see comment above */
        i++;
        if (i >= me.__requests.length) {
          checkQueueEntry(keepAliveAttempts);
          return;
        }
        keepAliveAndWait(function () {
          /* c8 ignore start -- Defensive: only reached if the transaction was independently errored/finished (or the next request's preparation failed) by a concurrent path racing with this continuation; not reliably reproducible without a contrived timing race. */
          if (me.__errored || me.__requestsFinished || !prepareNextRequest()) {
            return;
          }
          /* c8 ignore stop -- see comment above */
          launchQueuedOp();
        });
      }
      executeNextRequest();
    }, function webSQLError(webSQLErr) {
      /* c8 ignore start -- Dead code: the underlying websql-configurable driver's `_onTransactionComplete` always passes either `null` or a genuine `Error`/`DOMException` as this callback's argument, never the literal value `true`, under any driver used by the test suite. */
      // @ts-expect-error It's ok
      if (webSQLErr === true) {
        // Not a genuine SQL error
        return;
      }
      /* c8 ignore stop -- see comment above */
      var err = webSQLErrback(/** @type {Error & {code?: number}} */webSQLErr);
      me.__abortTransaction(err);
    }, function () {
      // For Node, we don't need to try running here as we can keep
      //   the transaction running long enough to rollback (in the
      //   next (non-standard) callback for this transaction call)
      if (me.__transFinishedCb !== IDBTransaction.prototype.__transFinishedCb) {
        // Node
        return;
      }
      /* c8 ignore start -- Defensive: reaching this callback before `requestsFinished` has already set `__transactionEndCallback` (or finished) would require the underlying driver's own "queue empty" signal to race ahead of this codebase's own request-completion tracking; not observed (nor reliably reproducible) in this test suite, where the latter always wins. */
      if (!me.__transactionEndCallback && !me.__requestsFinished) {
        me.__transactionFinished = true;
        return;
      }
      /* c8 ignore stop -- see comment above */
      /* c8 ignore start -- Dead code in practice: by the time this callback runs, `requestsFinished` has always already set `__transactionEndCallback` (per the guard above), and `__completed`/`__transFinishedCbFired` are always already set true by `requestsFinished`'s own `__callTransFinishedCb` call, so this guard always returns early and the fall-through body below is never reached; not reliably reproducible without a contrived timing race. */
      if (!me.__transactionEndCallback || me.__completed || me.__transFinishedCbFired) {
        return;
      }
      me.__transFinishedCbFired = true;
      me.__transFinishedCb(me.__errored, me.__transactionEndCallback);
      /* c8 ignore stop -- see comment above */
    }, function (currentTask, err, done, rollback, commit) {
      /* c8 ignore start -- Defensive: `err` here would mean the underlying WebSQL/SQLite driver reported a genuine unhandled SQL error bubbling out of this transaction's own executed statements -- every `executeSql` error callback in this codebase already handles/reports its own errors (returning `false`), so this is not reliably reproducible without mocking the SQL layer. */
      if (err) {
        return true;
      }
      /* c8 ignore stop -- see comment above */
      // `readonly` transactions never hold a real SQL transaction open
      //   (see `WebSQLTransaction`'s constructor skipping `BEGIN;` for
      //   them), so there's no commit/rollback round trip to defer --
      //   `done` itself is the "genuinely finished" signal for them,
      //   called synchronously once `requestsFinished` (via
      //   `__callTransFinishedCb`) confirms no further request is
      //   coming.
      me.__transFinishedCb = currentTask.readOnly ? function (err, cb) {
        done(err);
        if (cb) {
          cb();
        }
      } : function (err, cb) {
        if (err) {
          rollback(err, cb);
        } else {
          commit(cb);
        }
      };
      // Guarded by `__transFinishedCbFired`, not just `__completed`: this
      //   installation can race `IDBTransaction.prototype.__callTransFinishedCb`'s
      //   own `setTimeout` retry (see there) -- both watch for
      //   `__transFinishedCb` to become installed and `__transactionEndCallback`
      //   to become set, and either could observe both conditions first.
      //   `__completed` alone isn't set until the resulting SQL commit/rollback
      //   round trip actually finishes, which is too late to prevent the other
      //   side from *also* firing in the meantime.
      if (me.__transactionEndCallback && !me.__completed && !me.__transFinishedCbFired) {
        me.__transFinishedCbFired = true;
        me.__transFinishedCb(me.__errored, me.__transactionEndCallback);
      }
      return false;
    });

    /**
     * @returns {void}
     */
    function requestsFinished() {
      me.__active = false;
      me.__handlerActive = false;
      me.__requestsFinished = true;

      /**
       * @throws {Error}
       * @returns {void}
       */
      function complete() {
        me.__completed = true;
        /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG`. */
        if (CFG.DEBUG) {
          console.log('Transaction completed');
        }
        var evt = createEvent('complete');
        try {
          me.__internal = true;
          me.dispatchEvent(evt);
          me.__internal = false;
          me.dispatchEvent(createEvent('__complete'));
          /* c8 ignore start -- Deliberately not tested: throwing from an `oncomplete`/`__complete` handler to exercise this branch would surface as an uncaught error through this test suite's `window.onerror` shim, which (per `retention-spec.js`'s `assertLater` comment) can trigger unbounded recursion here; not safe to trigger directly. */
        } catch (e) {
          me.__internal = false;
          // An error occurred in the "oncomplete" handler.
          // It's too late to call "onerror" or "onabort". Throw a global error instead.
          // (this may seem odd/bad, but it's how all native IndexedDB implementations work)
          me.__errored = true;
          throw e;
          /* c8 ignore stop -- see comment above */
        } finally {
          activeTransactions.delete(me);
          me.__storeHandles = Object.create(null);
          releaseFinishedTransaction(me);
        }
      }
      if (me.mode === 'readwrite' || me.mode === 'readonly') {
        /* c8 ignore start -- Dead code in practice: `__transactionFinished` is only ever set by the driver-queue-idle-races-ahead scenario described above (also `c8 ignore`d there), which is not observed in this test suite. */
        if (me.__transactionFinished) {
          complete();
          return;
        }
        /* c8 ignore stop -- see comment above */
        me.__transactionEndCallback = complete;
        // The underlying SQL driver's own "queue empty" check
        //   (`nonstandardTransCb`, above) typically already ran and
        //   installed the real `__transFinishedCb` *before* this point --
        //   it fires synchronously once the last SQL batch's results are
        //   processed, whereas `requestsFinished` can now be reached only
        //   after `checkQueueEntry`'s bounded microtask wait, i.e. later.
        //   When that happens, its check for `me.__transactionEndCallback`
        //   (not yet set at that earlier time) finds nothing to do and
        //   just returns, so nothing else will ever re-trigger the actual
        //   commit unless this explicitly does so now. For `readonly`,
        //   `__transFinishedCb` (installed by the `nonstandardTransCb`
        //   passed to `readTransaction()`, above) just calls the WebSQL
        //   driver's own `done` -- there's no real commit/rollback SQL
        //   step for a `readonly` transaction.
        me.__callTransFinishedCb(me.__errored, complete);
        return;
      }
      var ev = /** @type {Event & {complete: () => void}} */
      createEvent('__beforecomplete');
      ev.complete = complete;
      me.dispatchEvent(ev);
    }
  };

  /**
   * Creates a new IDBRequest for the transaction.
   * NOTE: The transaction is not queued until you call {@link IDBTransaction#__pushToQueue}.
   * @param {import('./IDBDatabase.js').IDBDatabaseFull} source
   * @this {IDBTransactionFull}
   * @returns {IDBRequest}
   */
  IDBTransaction.prototype.__createRequest = function (source) {
    var me = this;
    var request = IDBRequest.__createInstance();
    /* c8 ignore next -- Defensive: every call site (via `__addToTransactionQueue` or directly) always passes an explicit `source`, so the `me.db` fallback is not reachable via the public API. */
    request.__source = source !== undefined ? source : me.db;
    request.__transaction = me;
    return request;
  };

  /**
   * @typedef {(
   *   tx: import('websql-configurable/lib/websql/WebSQLTransaction.js').default,
   *   args: unknown[],
   *   success: (result?: unknown, req?: import('./IDBRequest.js').IDBRequestFull) => void,
   *   error: (
   *     tx: import('websql-configurable/lib/websql/WebSQLTransaction.js').default|Error|DOMException,
   *     err?: Error & {code?: number}
   *   ) => void,
   *   executeNextRequest?: () => void
   * ) => void} SQLCallback
   */

  /**
   * Adds a callback function to the transaction queue.
   * @param {SQLCallback} callback
   * @param {unknown[]} args
   * @param {import('./IDBDatabase.js').IDBDatabaseFull|
   *   import('./IDBObjectStore.js').IDBObjectStoreFull|
   *   import('./IDBIndex.js').IDBIndexFull} source
   * @this {IDBTransactionFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBTransaction.prototype.__addToTransactionQueue = function (callback, args, source) {
    var request = this.__createRequest(source);
    this.__pushToQueue(request, callback, args);
    return request;
  };

  /**
   * Adds a callback function to the transaction queue without generating a
   *   request.
   * @param {SQLCallback} callback
   * @param {unknown[]} args
   * @this {IDBTransactionFull}
   * @returns {void}
   */
  IDBTransaction.prototype.__addNonRequestToTransactionQueue = function (callback, args) {
    this.__pushToQueue(null, callback, args);
  };

  /**
   * Adds an IDBRequest to the transaction queue.
   * @param {import('./IDBRequest.js').IDBRequestFull|null} request
   * @param {SQLCallback} callback
   * @param {unknown[]} args
   * @this {IDBTransactionFull}
   * @returns {void}
   */
  IDBTransaction.prototype.__pushToQueue = function (request, callback, args) {
    this.__assertActive();
    this.__requests.push({
      op: callback,
      args: args,
      req: request
    });
  };

  /**
   * @throws {DOMException}
   * @this {IDBTransactionFull}
   * @returns {void}
   */
  IDBTransaction.prototype.__assertActive = function () {
    /* c8 ignore start -- Defensive: every call site (via `__addToTransactionQueue`/`__addNonRequestToTransactionQueue`) either already performed the static `IDBTransaction.__assertActive(tx)` check synchronously just beforehand, or queues against a transaction just created fresh (necessarily active), so this redundant instance-level check is not reachable via the public API. */
    if (!this.__active || !this.__handlerActive || this.__committed) {
      throw createDOMException('TransactionInactiveError', 'A request was placed against a transaction which is currently not active, or which is finished');
    }
    /* c8 ignore stop -- see comment above */
  };

  /**
   * @throws {DOMException}
   * @this {IDBTransactionFull}
   * @returns {void}
   */
  IDBTransaction.prototype.__assertWritable = function () {
    if (this.mode === 'readonly') {
      throw createDOMException('ReadOnlyError', 'The transaction is read only');
    }
  };

  /* c8 ignore start -- Dead code: this instance method has no callers anywhere in src/ (confirmed via grep); every real call site uses the static `IDBTransaction.__assertVersionChange(tx)` directly instead. */
  /**
   * @this {IDBTransactionFull}
   * @returns {void}
   */
  IDBTransaction.prototype.__assertVersionChange = function () {
    IDBTransaction.__assertVersionChange(this);
  };
  /* c8 ignore stop -- see comment above */

  /**
   * Returns the specified object store.
   * @param {string} objectStoreName
   * @this {IDBTransactionFull}
   * @returns {IDBObjectStore}
   */
  IDBTransaction.prototype.objectStore = function (objectStoreName) {
    var me = this;
    if (!(me instanceof IDBTransaction)) {
      throw new TypeError('Illegal invocation');
    }
    if (arguments.length === 0) {
      throw new TypeError('No object store name was specified');
    }
    IDBTransaction.__assertNotFinished(me);
    if (me.__objectStoreNames.indexOf(objectStoreName) === -1) {
      // eslint-disable-line unicorn/prefer-includes -- Not supported
      throw createDOMException('NotFoundError', objectStoreName + ' is not participating in this transaction');
    }
    var store = me.db.__objectStores[objectStoreName];
    /* c8 ignore start -- Defensive: `me.__objectStoreNames` (checked just above) and `me.db.__objectStores` are always kept in sync by every code path that adds/renames/removes a store, so a name that passes the participation check above should always also be found here; not reliably reproducible via the public API. */
    if (!store) {
      throw createDOMException('NotFoundError', objectStoreName + ' does not exist in ' + me.db.name);
    }
    /* c8 ignore stop -- see comment above */

    if (!Object.hasOwn(me.__storeHandles, objectStoreName) ||
    // These latter conditions are to allow store
    //   recreation to create new clone object
    me.__storeHandles[objectStoreName].__pendingDelete || me.__storeHandles[objectStoreName].__deleted) {
      me.__storeHandles[objectStoreName] = IDBObjectStore.__clone(store, me);
    }
    return me.__storeHandles[objectStoreName];
  };

  /**
   *
   * @param {Error|DOMException|null} err
   * @this {IDBTransactionFull}
   * @returns {void}
   */
  IDBTransaction.prototype.__abortTransaction = function (err) {
    var me = this;
    logError('Error', 'An error occurred in a transaction', err);
    /* c8 ignore start -- Defensive re-entrancy guard: only reached if `__abortTransaction` is invoked a second time on the same transaction after `__errored` is already `true` (e.g. two independent internal error paths racing); not reliably reproducible without a contrived timing race. */
    if (me.__errored) {
      // We've already called "onerror", "onabort", or thrown, so don't do it again.
      return;
    }
    /* c8 ignore stop -- see comment above */
    me.__errored = true;
    if (me.mode === 'versionchange') {
      // Steps for aborting an upgrade transaction
      me.db.__version = me.db.__oldVersion;
      me.db.__objectStoreNames = me.db.__oldObjectStoreNames;
      me.__objectStoreNames = me.db.__oldObjectStoreNames;
      Object.values(me.db.__objectStores).concat(Object.values(me.__storeHandles)).forEach(function (store) {
        // Store was already created so we restore to name before the rename
        if ('__pendingName' in store && me.db.__oldObjectStoreNames.indexOf(/** @type {string} */store.__pendingName) > -1 // eslint-disable-line unicorn/prefer-includes -- Not supported
        ) {
          store.__name = store.__originalName;
        }
        store.__indexNames = store.__oldIndexNames;
        delete store.__pendingDelete;
        Object.values(store.__indexes).concat(Object.values(store.__indexHandles)).forEach(function (index) {
          // Index was already created so we restore to name before the rename
          if ('__pendingName' in index && store.__oldIndexNames.indexOf(/** @type {string} */index.__pendingName) > -1 // eslint-disable-line unicorn/prefer-includes -- Not supported
          ) {
            index.__name = index.__originalName;
          }
          delete index.__pendingDelete;
        });
      });
    }
    me.__active = false; // Setting here and in requestsFinished for https://github.com/w3c/IndexedDB/issues/87
    activeTransactions.delete(me);
    if (err !== null) {
      me.__error = err;
    }

    /* c8 ignore start -- Defense in depth: `err` is only ever `null` here via `IDBTransaction.prototype.abort`'s own `__abortTransaction(null)` call, which now checks `__requestsFinished` itself first and throws `InvalidStateError` synchronously before ever reaching this point -- so this guard should not see a non-null `err` in practice. */
    if (me.__requestsFinished && err !== null) {
      // The transaction has already completed, so we can't call "onerror" or "onabort".
      // So throw the error instead.
      setTimeout(function () {
        throw err;
      }, 0);
    }
    /* c8 ignore stop -- see comment above */

    /**
     * @param {import('websql-configurable/lib/websql/WebSQLTransaction.js').default|null} [tx]
     * @param {import('websql-configurable/lib/websql/WebSQLResultSet.js').default|(Error & {code?: number})|{code: 0}} [errOrResult]
     * @returns {void}
     */
    function abort(tx, errOrResult) {
      if (!tx) {
        /* c8 ignore next -- Debug-only log; only reached via the no-op `abort()` calls below (rare paths), and requires `CFG.DEBUG` to have any effect anyway. */
        if (CFG.DEBUG) {
          console.log('Rollback not possible due to missing transaction', me);
        }
        /* c8 ignore start -- Defensive: the underlying WebSQL/SQLite driver erroring on the manual `ROLLBACK` executed below (with a result object exposing a numeric `code`) is not reliably reproducible without mocking the SQL layer. */
      } else if (errOrResult && 'code' in errOrResult && typeof errOrResult.code === 'number') {
        if (CFG.DEBUG) {
          console.log('Rollback erred; feature is probably not supported as per WebSQL', me);
        }
        /* c8 ignore stop -- see comment above */
        /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG`. */
      } else if (CFG.DEBUG) {
        console.log('Rollback succeeded', me);
      }
      me.dispatchEvent(createEvent('__preabort'));
      me.__requests.filter(function (q, i, arr) {
        // eslint-disable-line promise/no-promise-in-callback -- Sync promise
        return q.req && !q.req.__done && [i, -1].includes(arr.map(function (q) {
          return q.req;
        }).lastIndexOf(q.req));
      }).reduce(function (promises, q) {
        // We reduce to a chain of promises to be queued in order, so we cannot
        //  use `Promise.all`, and I'm unsure whether `setTimeout` currently
        //  behaves first-in-first-out with the same timeout so we could
        //  just use a `forEach`.
        return promises.then(function () {
          /* c8 ignore start -- Dead code: the preceding `.filter()` only keeps entries with a truthy `q.req`, and nothing ever resets `q.req` back to a falsy value afterward, so this invariant can't actually be violated. */
          if (!q.req) {
            throw new Error('Missing request');
          }
          /* c8 ignore stop -- see comment above */
          q.req.__done = true;
          q.req.__result = undefined;
          q.req.__error = createDOMException('AbortError', 'A request was aborted (an unfinished request).');
          var reqEvt = createEvent('error', q.req.__error, {
            bubbles: true,
            cancelable: true
          });
          return new SyncPromise(/** @type {(resolve: (value?: unknown) => void) => void} */
          function (resolve) {
            setTimeout(function () {
              /* c8 ignore start -- Dead code: same invariant as above -- `q.req` was already confirmed truthy by the outer `.filter()` and is never reset. */
              if (!q.req) {
                throw new Error('Missing request');
              }
              /* c8 ignore stop -- see comment above */
              q.req.dispatchEvent(reqEvt); // No need to catch errors
              resolve();
            }, 0);
          });
        });
      }, SyncPromise.resolve(undefined)).then(function () {
        // Also works when there are no pending requests
        var evt = createEvent('abort', err, {
          bubbles: true,
          cancelable: false
        });
        setTimeout(function () {
          me.__abortFinished = true;
          me.dispatchEvent(evt);
          me.__storeHandles = Object.create(null);
          me.dispatchEvent(createEvent('__abort'));
          releaseFinishedTransaction(me);
        }, 0);
        return undefined;
        /* c8 ignore start -- Diagnostic safety net: nothing in the preceding promise chain normally rejects (the only throws it could catch are the dead invariant-violation checks above), so this handler is not reachable in practice. */
      }).catch(function (err) {
        console.log('Abort error');
        throw err;
      });
      /* c8 ignore stop -- see comment above */
    }
    me.__transFinishedCb(true, function (rollback) {
      if (rollback && me.__tx) {
        // Not supported in standard SQL (and WebSQL errors should
        //   rollback automatically), but for Node.js, etc., we give chance for
        //   manual aborts which would otherwise not work.
        if (me.mode === 'readwrite') {
          /* c8 ignore start -- Dead code in practice: `__transactionFinished` is only ever set by the driver-queue-idle-races-ahead scenario described earlier in this file (also `c8 ignore`d there), which is not observed in this test suite. */
          if (me.__transactionFinished) {
            abort();
            return;
          }
          /* c8 ignore stop -- see comment above */
          me.__transactionEndCallback = abort;
          return;
        }
        try {
          me.__tx.executeSql('ROLLBACK', [], abort, /** @type {import('websql-configurable/lib/websql/WebSQLTransaction.js').SqlErrorCallback} */abort); // Not working in some circumstances, even in Node
          /* c8 ignore start -- Defensive: the underlying WebSQL/SQLite driver throwing synchronously on `ROLLBACK` is not reliably reproducible without mocking the SQL layer. */
        } catch (err) {
          // Browser errs when transaction has ended and since it most likely already erred here,
          //   we call to abort
          abort();
        }
        /* c8 ignore stop -- see comment above */
      } else {
        abort(null, {
          code: 0
        });
      }
    });
  };

  /**
   * @this {IDBTransactionFull}
   * @returns {void}
   */
  IDBTransaction.prototype.abort = function () {
    var me = this;
    if (!(me instanceof IDBTransaction)) {
      throw new TypeError('Illegal invocation');
    }
    /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG`. */
    if (CFG.DEBUG) {
      console.log('The transaction was aborted', me);
    }
    IDBTransaction.__assertNotFinished(me);
    if (me.__committed) {
      throw createDOMException('InvalidStateError', 'The transaction has already been committed');
    }
    if (me.__requestsFinished) {
      // All requests have already finished and the transaction is
      //   auto-committing (the async SQL commit round trip just hasn't
      //   resolved yet) -- too late to abort per spec, even though
      //   `__committed` itself isn't set until that round trip actually
      //   finishes.
      throw createDOMException('InvalidStateError', 'The transaction is already committing');
    }
    me.__abortTransaction(null);
  };

  /**
   * @see https://www.w3.org/TR/IndexedDB/#dom-idbtransaction-commit
   * @this {IDBTransactionFull}
   * @returns {void}
   */
  IDBTransaction.prototype.commit = function () {
    var me = this;
    if (!(me instanceof IDBTransaction)) {
      throw new TypeError('Illegal invocation');
    }
    if (!me.__active || !me.__handlerActive || me.__committed) {
      throw createDOMException('InvalidStateError', 'Failed to execute \'commit\' on \'IDBTransaction\': The transaction is not active.');
    }
    /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG`. */
    if (CFG.DEBUG) {
      console.log('The transaction was explicitly committed', me);
    }
    me.__committed = true;
  };
  IDBTransaction.prototype[Symbol.toStringTag] = 'IDBTransactionPrototype';

  /**
   *
   * @param {IDBTransactionFull|null|undefined} tx
   * @returns {void}
   */
  IDBTransaction.__assertVersionChange = function (tx) {
    if (!tx || tx.mode !== 'versionchange') {
      throw createDOMException('InvalidStateError', 'Not a version transaction');
    }
  };
  /**
   *
   * @param {IDBTransactionFull|null} tx
   * @throws {DOMException}
   * @returns {void}
   */
  IDBTransaction.__assertNotVersionChange = function (tx) {
    if (tx && tx.mode === 'versionchange') {
      throw createDOMException('InvalidStateError', 'Cannot be called during a version transaction');
    }
  };

  /**
   *
   * @param {IDBTransactionFull|null|undefined} tx
   * @throws {DOMException}
   * @returns {void}
   */
  IDBTransaction.__assertNotFinished = function (tx) {
    if (!tx || tx.__completed || tx.__abortFinished || tx.__errored) {
      throw createDOMException('InvalidStateError', 'Transaction finished by commit or abort');
    }
  };

  // object store methods behave differently: see https://github.com/w3c/IndexedDB/issues/192
  /* c8 ignore start -- Dead code: this function has no callers anywhere in src/ (confirmed via grep); object store methods use `IDBTransaction.__assertActive`/`__assertNotFinished` directly instead. */
  /**
   *
   * @param {IDBTransactionFull} tx
   * @returns {void}
   */
  IDBTransaction.__assertNotFinishedObjectStoreMethod = function (tx) {
    try {
      IDBTransaction.__assertNotFinished(tx);
    } catch (err) {
      if (tx && !tx.__completed && !tx.__abortFinished) {
        throw createDOMException('TransactionInactiveError', 'A request was placed against a transaction which is currently not active, or which is finished');
      }
      throw err;
    }
  };
  /* c8 ignore stop -- see comment above */

  /**
   *
   * @param {IDBTransactionFull|null|undefined} tx
   * @throws {DOMException}
   * @returns {void}
   */
  IDBTransaction.__assertActive = function (tx) {
    if (!tx || !tx.__active || !tx.__handlerActive || tx.__committed) {
      throw createDOMException('TransactionInactiveError', 'A request was placed against a transaction which is currently not active, or which is finished');
    }
  };

  /**
   * Used by our `EventTarget.prototype` library to implement bubbling/capturing.
   * @this {IDBTransactionFull}
   * @returns {import('./IDBDatabase.js').IDBDatabaseFull}
   */
  IDBTransaction.prototype.__getParent = function () {
    return this.db;
  };

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  defineOuterInterface(IDBTransaction.prototype, listeners$1);
  defineReadonlyOuterInterface(IDBTransaction.prototype, readonlyProperties$4);
  setOperationNames(IDBTransaction.prototype);
  Object.defineProperty(IDBTransaction.prototype, 'constructor', {
    enumerable: false,
    writable: true,
    configurable: true,
    value: IDBTransaction
  });
  Object.defineProperty(IDBTransaction, 'prototype', {
    writable: false
  });
  /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

  IDBTransaction.activeTransactions = activeTransactions;

  var TypesonPromise = /*#__PURE__*/_createClass(function TypesonPromise(e) {
    _classCallCheck(this, TypesonPromise);
    this.p = new Promise(e);
  });
  TypesonPromise.__typeson__type__ = "TypesonPromise", "undefined" != typeof Symbol && Object.defineProperty(TypesonPromise.prototype, Symbol.toStringTag, {
    get: function get() {
      return "TypesonPromise";
    }
  }), TypesonPromise.prototype.then = function (e, t) {
    var _this = this;
    return new TypesonPromise(function (r, n) {
      _this.p.then(function (t) {
        r(e ? e(t) : t);
      }).catch(function (e) {
        return t ? t(e) : Promise.reject(e);
      }).then(r, n);
    });
  }, TypesonPromise.prototype.catch = function (e) {
    return this.then(void 0, e);
  }, TypesonPromise.resolve = function (e) {
    return new TypesonPromise(function (t) {
      t(e);
    });
  }, TypesonPromise.reject = function (e) {
    return new TypesonPromise(function (t, r) {
      r(e);
    });
  }, TypesonPromise.all = function (e) {
    return new TypesonPromise(function (t, r) {
      Promise.all(e.map(function (e) {
        return e !== null && e !== void 0 && e.constructor && "__typeson__type__" in e.constructor && "TypesonPromise" === e.constructor.__typeson__type__ ? e.p : e;
      })).then(t, r);
    });
  }, TypesonPromise.race = function (e) {
    return new TypesonPromise(function (t, r) {
      Promise.race(e.map(function (e) {
        return e !== null && e !== void 0 && e.constructor && "__typeson__type__" in e.constructor && "TypesonPromise" === e.constructor.__typeson__type__ ? e.p : e;
      })).then(t, r);
    });
  }, TypesonPromise.allSettled = function (e) {
    return new TypesonPromise(function (t, r) {
      Promise.allSettled(e.map(function (e) {
        return e !== null && e !== void 0 && e.constructor && "__typeson__type__" in e.constructor && "TypesonPromise" === e.constructor.__typeson__type__ ? e.p : e;
      })).then(t, r);
    });
  };
  var e = Object.hasOwn,
    t = Object.getPrototypeOf;
  function isThenable(e, t) {
    return isObject(e) && "function" == typeof e.then && (true || "function" == typeof e.catch);
  }
  function toStringTag(e) {
    return Object.prototype.toString.call(e).slice(8, -1);
  }
  function hasConstructorOf(r, n) {
    if (!r || "object" != _typeof(r)) return false;
    var o = t(r);
    if (!o) return null === n;
    var a = e(o, "constructor") && o.constructor;
    return "function" != typeof a ? null === n : n === a || null !== n && Function.prototype.toString.call(a) === Function.prototype.toString.call(n) || "function" == typeof n && "string" == typeof a.__typeson__type__ && a.__typeson__type__ === n.__typeson__type__;
  }
  function isPlainObject(e) {
    return !(!e || "Object" !== toStringTag(e)) && (!t(e) || hasConstructorOf(e, Object));
  }
  function isUserObject(e) {
    if (!e || "Object" !== toStringTag(e)) return false;
    var r = t(e);
    return !r || hasConstructorOf(e, Object) || isUserObject(r);
  }
  function isObject(e) {
    return null !== e && "object" == _typeof(e);
  }
  function escapeKeyPathComponent(e) {
    return e.replaceAll("''", "''''").replace(/^$/, "''").replaceAll("~", "~0").replaceAll(".", "~1");
  }
  function unescapeKeyPathComponent(e) {
    return e.replaceAll("~1", ".").replaceAll("~0", "~").replace(/^''$/, "").replaceAll("''''", "''");
  }
  function getByKeyPath(t, r, n) {
    if ("" === r) return t;
    if (null === t || "object" != _typeof(t)) throw new TypeError("Unexpected non-object type");
    var o = r.indexOf("."),
      a = unescapeKeyPathComponent(-1 === o ? r : r.slice(0, o));
    if (e(t, a)) {
      if (-1 !== o) {
        var _e = t[a];
        return void 0 === _e ? void 0 : getByKeyPath(_e, r.slice(o + 1));
      }
      return t[a];
    }
  }
  function setAtKeyPath(t, r, n, o) {
    if ("" === r) return n;
    var a = t,
      s = r;
    for (;;) {
      if (!a || "object" != _typeof(a)) throw new TypeError("Unexpected non-object type");
      var _r = s.indexOf("."),
        _i = unescapeKeyPathComponent(-1 === _r ? s : s.slice(0, _r));
      if ("__proto__" === _i) throw new TypeError("Invalid property");
      if (-1 === _r) return a[_i] = n, t;
      if (!e(a, _i)) throw new TypeError("Invalid property");
      a = a[_i], s = s.slice(_r + 1);
    }
  }
  function getJSONType(e) {
    return null === e ? "null" : Array.isArray(e) ? "array" : _typeof(e);
  }
  /**
   * @file Typeson - JSON with types.
   * @license The MIT License (MIT)
   * @copyright (c) 2016-2018 David Fahlander, Brett Zamir
   */
  var r = Object.keys,
    n = Object.hasOwn,
    o = Array.isArray,
    a = ["type", "replaced", "iterateIn", "iterateUnsetNumeric", "iterateSymbols", "addLength"];
  function setOwnEnumerable(e, t, r) {
    Object.defineProperty(e, t, {
      configurable: true,
      enumerable: true,
      value: r,
      writable: true
    });
  }
  var s = ["asyncIterator", "hasInstance", "isConcatSpreadable", "iterator", "match", "matchAll", "replace", "search", "species", "split", "toPrimitive", "toStringTag", "unscopables"];
  function nestedPathsFirst(e, t) {
    var _e$keypath$match, _t$keypath$match;
    if ("" === e.keypath) return -1;
    var r = (_e$keypath$match = e.keypath.match(/\./g)) !== null && _e$keypath$match !== void 0 ? _e$keypath$match : 0,
      n = (_t$keypath$match = t.keypath.match(/\./g)) !== null && _t$keypath$match !== void 0 ? _t$keypath$match : 0;
    return r && (r = r.length), n && (n = n.length), r > n ? -1 : r < n ? 1 : e.keypath < t.keypath ? -1 : e.keypath > t.keypath ? 1 : 0;
  }
  var Typeson = /*#__PURE__*/function () {
    function Typeson(e) {
      var _this2 = this;
      _classCallCheck(this, Typeson);
      this.options = e, this.plainObjectReplacers = [], this.nonplainObjectReplacers = [], this.revivers = {}, this.types = {}, this.symbolsByName = Object.create(null), this.symbolsByValue = new Map();
      var t = e === null || e === void 0 ? void 0 : e.symbols;
      t && Object.entries(t).forEach(function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          e = _ref2[0],
          t = _ref2[1];
        if ("symbol" != _typeof(t)) throw new TypeError("Non-symbol value supplied for `symbols` entry: " + e);
        _this2.symbolsByName[e] = t, _this2.symbolsByValue.set(t, e);
      });
    }
    return _createClass(Typeson, [{
      key: "stringify",
      value: function stringify(e, t, r, n) {
        n = _objectSpread2(_objectSpread2(_objectSpread2({}, this.options), n), {}, {
          stringification: true
        });
        var a = this.encapsulate(e, null, n);
        return o(a) ? JSON.stringify(a[0], t, r) : a.then(function (e) {
          return JSON.stringify(e, t, r);
        });
      }
    }, {
      key: "stringifySync",
      value: function stringifySync(e, t, r, n) {
        return this.stringify(e, t, r, _objectSpread2(_objectSpread2({
          throwOnBadSyncType: true
        }, n), {}, {
          sync: true
        }));
      }
    }, {
      key: "stringifyAsync",
      value: function stringifyAsync(e, t, r, n) {
        return this.stringify(e, t, r, _objectSpread2(_objectSpread2({
          throwOnBadSyncType: true
        }, n), {}, {
          sync: false
        }));
      }
    }, {
      key: "parse",
      value: function parse(e, t, r) {
        return r = _objectSpread2(_objectSpread2(_objectSpread2({}, this.options), r), {}, {
          parse: true
        }), this.revive(JSON.parse(e, t), r);
      }
    }, {
      key: "parseSync",
      value: function parseSync(e, t, r) {
        return this.parse(e, t, _objectSpread2(_objectSpread2({
          throwOnBadSyncType: true
        }, r), {}, {
          sync: true
        }));
      }
    }, {
      key: "parseAsync",
      value: function parseAsync(e, t, r) {
        return this.parse(e, t, _objectSpread2(_objectSpread2({
          throwOnBadSyncType: true
        }, r), {}, {
          sync: false
        }));
      }
    }, {
      key: "specialTypeNames",
      value: function specialTypeNames(e, t) {
        var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
        return this.encapsulate(e, t, _objectSpread2(_objectSpread2({}, r), {}, {
          returnTypeNames: true
        }));
      }
    }, {
      key: "rootTypeName",
      value: function rootTypeName(e, t) {
        var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
        return this.encapsulate(e, t, _objectSpread2(_objectSpread2({}, r), {}, {
          iterateNone: true
        }));
      }
    }, {
      key: "encapsulate",
      value: function encapsulate(e, t, i) {
        var _this3 = this;
        var c = _objectSpread2(_objectSpread2({
            sync: true
          }, this.options), i),
          l = c.sync,
          u = {},
          y = {},
          p = [],
          f = [],
          m = [],
          d = !("cyclic" in c) || c.cyclic,
          h = c.encapsulateObserver,
          g = c.encapsulateError,
          finish = function finish(e) {
            var t = Object.values(u);
            if (c.iterateNone) return t.length ? t[0] : getJSONType(e);
            if (c.returnTypeNames) return !!t.length && _toConsumableArray(new Set(t));
            var r = Object.keys(y).length > 0,
              o = isObject(e) && (n(e, "$types") || n(e, "$symbolKeys"));
            return r || t.length ? (!o && e && isPlainObject(e) ? t.length && (e.$types = u) : e = {
              $: e,
              $types: {
                $: u
              }
            }, r && (e.$symbolKeys = y)) : o && (e = {
              $: e,
              $types: true
            }), e;
          },
          _checkPromises = /*#__PURE__*/function () {
            var _checkPromises2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(e, t) {
              var r;
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.n) {
                  case 0:
                    _context2.n = 1;
                    return Promise.all(t.map(function (e) {
                      return e[1].p;
                    }));
                  case 1:
                    r = _context2.v;
                    _context2.n = 2;
                    return Promise.all(r.map(/*#__PURE__*/function () {
                      var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(r) {
                        var n, _t$splice, _t$splice2, o, _o, a, s, i, c, l, u, y, p, _t, _t2, _t3, _t4;
                        return _regenerator().w(function (_context) {
                          while (1) switch (_context.n) {
                            case 0:
                              n = [], _t$splice = t.splice(0, 1), _t$splice2 = _slicedToArray(_t$splice, 1), o = _t$splice2[0], _o = _slicedToArray(o, 7), a = _o[0], s = _o[2], i = _o[3], c = _o[4], l = _o[5], u = _o[6], y = _encapsulate2(a, r, s, i, n, true, u), p = hasConstructorOf(y, TypesonPromise);
                              if (!(a && p)) {
                                _context.n = 2;
                                break;
                              }
                              _t2 = setOwnEnumerable;
                              _t3 = c;
                              _t4 = l;
                              _context.n = 1;
                              return y.p;
                            case 1:
                              _t2(_t3, _t4, _context.v);
                              _t = _checkPromises(e, n);
                              _context.n = 3;
                              break;
                            case 2:
                              _t = (a ? setOwnEnumerable(c, l, y) : e = p ? y.p : y, _checkPromises(e, n));
                            case 3:
                              return _context.a(2, _t);
                          }
                        }, _callee);
                      }));
                      return function (_x3) {
                        return _ref3.apply(this, arguments);
                      };
                    }()));
                  case 2:
                    return _context2.a(2, e);
                }
              }, _callee2);
            }));
            function checkPromises(_x, _x2) {
              return _checkPromises2.apply(this, arguments);
            }
            return checkPromises;
          }(),
          _adaptBuiltinStateObjectProperties = function _adaptBuiltinStateObjectProperties(e, t, r) {
            Object.assign(e, t);
            var n = a.map(function (t) {
              var r = e[t];
              return delete e[t], r;
            });
            r(), a.forEach(function (t, r) {
              e[t] = n[r];
            });
          },
          _encapsulate2 = function _encapsulate(e, t, a, i, l, m, d) {
            var b,
              v = {};
            var w = h ? function (r) {
                var _ref4;
                var n = (_ref4 = d !== null && d !== void 0 ? d : i.type) !== null && _ref4 !== void 0 ? _ref4 : getJSONType(t);
                h(Object.assign(r !== null && r !== void 0 ? r : v, {
                  keypath: e,
                  value: t,
                  cyclic: a,
                  stateObj: i,
                  promisesData: l,
                  resolvingTypesonPromise: m,
                  awaitingTypesonPromise: hasConstructorOf(t, TypesonPromise)
                }, {
                  type: n
                }));
              } : null,
              getEncapsulatedValue = function getEncapsulatedValue(e, t, r) {
                try {
                  return {
                    value: _encapsulate2(e, t[r], Boolean(a), i, l, m)
                  };
                } catch (n) {
                  var _ref5;
                  if (!g) throw n;
                  var _o2 = (_ref5 = d !== null && d !== void 0 ? d : i.type) !== null && _ref5 !== void 0 ? _ref5 : getJSONType(t),
                    _a = g({
                      keypath: e,
                      error: n,
                      parent: t,
                      key: r,
                      stateObj: i,
                      type: _o2
                    });
                  if (!_a) throw n;
                  if ("substitute" in _a) return {
                    value: _a.substitute,
                    substitute: true
                  };
                  if (_a.ignore) return;
                  throw n;
                }
              };
            if (["string", "boolean", "number", "undefined"].includes(_typeof(t))) return void 0 === t || t === 1 / 0 || 0 === t || t === -1 / 0 || Number.isNaN(t) ? (b = i.replaced ? t : replace(e, t, i, l, false, m, w), b !== t && (v = {
              replaced: b
            })) : b = t, w && w(), b;
            if (null === t) return w && w(), t;
            if (a && t && "object" == _typeof(t) && !i.iterateIn && !i.iterateUnsetNumeric) {
              var _r2 = p.indexOf(t);
              if (-1 !== _r2) return u[e] = "#", w && w({
                cyclicKeypath: f[_r2]
              }), "#" + f[_r2];
              true === a && (p.push(t), f.push(e));
            }
            var O = isPlainObject(t),
              T = o(t),
              A = (O || T) && (!_this3.plainObjectReplacers.length || i.replaced) || i.iterateIn ? t : replace(e, t, i, l, O || T, null, w);
            var S;
            if (A !== t ? (b = A, v = {
              replaced: A
            }) : "" === e && hasConstructorOf(t, TypesonPromise) ? (l.push([e, t, a, i, void 0, void 0, i.type]), b = t) : T && "object" !== i.iterateIn || "array" === i.iterateIn ? (S = new Array(t.length), v = {
              clone: S
            }) : !O && ("object" != _typeof(t) || "toJSON" in t || hasConstructorOf(t, TypesonPromise) || hasConstructorOf(t, Promise) || hasConstructorOf(t, ArrayBuffer)) && "object" !== i.iterateIn ? b = t : (S = {}, i.addLength && (S.length = t.length), v = {
              clone: S
            }), w && w(), c.iterateNone) return S !== null && S !== void 0 ? S : b;
            if (!S) return b;
            if (i.iterateIn) {
              var _loop = function _loop(_r3) {
                var o = {
                  ownKeys: n(t, _r3)
                };
                _adaptBuiltinStateObjectProperties(i, o, function () {
                  var n = e + (e ? "." : "") + escapeKeyPathComponent(_r3),
                    o = getEncapsulatedValue(n, t, _r3),
                    s = o && o.value;
                  hasConstructorOf(s, TypesonPromise) ? l.push([n, s, Boolean(a), i, S, _r3, i.type]) : o && (void 0 !== s || "substitute" in o) && setOwnEnumerable(S, _r3, s);
                });
              };
              for (var _r3 in t) {
                _loop(_r3);
              }
              w && w({
                endIterateIn: true,
                end: true
              });
            } else r(t).forEach(function (r) {
              var n = e + (e ? "." : "") + escapeKeyPathComponent(r);
              _adaptBuiltinStateObjectProperties(i, {
                ownKeys: true
              }, function () {
                var e = getEncapsulatedValue(n, t, r),
                  o = e && e.value;
                hasConstructorOf(o, TypesonPromise) ? l.push([n, o, Boolean(a), i, S, r, i.type]) : e && (void 0 !== o || "substitute" in e) && setOwnEnumerable(S, r, o);
              });
            }), w && w({
              endIterateOwn: true,
              end: true
            }), (i.iterateSymbols || c.iterateSymbols) && (Object.getOwnPropertySymbols(t).filter(function (e) {
              return Object.prototype.propertyIsEnumerable.call(t, e);
            }).forEach(function (r) {
              var _y$e;
              var n = function resolveSymbolIdentity(e, t) {
                var r = Symbol.keyFor(e);
                if (void 0 !== r) return {
                  for: r
                };
                var n = s.find(function (t) {
                  return Symbol[t] === e;
                });
                if (n) return {
                  wellKnown: n
                };
                var o = t.get(e);
                return void 0 !== o ? {
                  registered: o
                } : null;
              }(r, _this3.symbolsByValue);
              if (!n) {
                if (c.throwOnUnregisteredSymbol) throw new TypeError("Cannot serialize a Symbol-keyed property whose Symbol has no portable identity (not global, not well-known, and not in the `symbols` option): " + String(r));
                return;
              }
              var o = (_y$e = y[e]) !== null && _y$e !== void 0 ? _y$e : y[e] = [],
                u = {
                  key: n
                };
              o.push(u);
              var p = o.length - 1,
                f = "$symbolKeys.".concat(escapeKeyPathComponent(e), ".").concat(String(p), ".value"),
                m = {
                  value: t[r]
                };
              _adaptBuiltinStateObjectProperties(i, {
                ownKeys: true
              }, function () {
                var e = getEncapsulatedValue(f, m, "value"),
                  t = e && e.value;
                hasConstructorOf(t, TypesonPromise) ? l.push([f, t, Boolean(a), i, u, "value", i.type]) : e && (void 0 !== t || "substitute" in e) && setOwnEnumerable(u, "value", t);
              });
            }), w && w({
              endIterateSymbols: true,
              end: true
            }));
            if (i.iterateUnsetNumeric) {
              var _r4 = t.length;
              var _loop2 = function _loop2(_n) {
                if (_n in t) return 1; // continue
                var r = "".concat(e).concat(e ? "." : "").concat(String(_n));
                _adaptBuiltinStateObjectProperties(i, {
                  ownKeys: false
                }, function () {
                  var e = _encapsulate2(r, void 0, Boolean(a), i, l, m);
                  hasConstructorOf(e, TypesonPromise) ? l.push([r, e, Boolean(a), i, S, _n, i.type]) : void 0 !== e && setOwnEnumerable(S, _n, e);
                });
              };
              for (var _n = 0; _n < _r4; _n++) {
                if (_loop2(_n)) continue;
              }
              w && w({
                endIterateUnsetNumeric: true,
                end: true
              });
            }
            return S;
          },
          replace = function replace(e, t, r, n, o, a, s) {
            var i = o ? _this3.plainObjectReplacers : _this3.nonplainObjectReplacers;
            var c = i.length;
            for (; c--;) {
              var _o3 = i[c];
              if (_o3.test(t, r)) {
                var _i2 = _o3.type;
                if (Object.hasOwn(_this3.revivers, _i2)) {
                  var _t5 = u[e];
                  u[e] = _t5 ? [_i2].concat(_t5) : _i2;
                }
                if (Object.assign(r, {
                  type: _i2,
                  replaced: true
                }), (l || !_o3.replaceAsync) && !_o3.replace) return s && s({
                  typeDetected: true
                }), _encapsulate2(e, t, d && "readonly", r, n, a, _i2);
                var _c = void 0;
                if (s && s({
                  replacing: true
                }), l || !_o3.replaceAsync) {
                  if (void 0 === _o3.replace) throw new TypeError("Missing replacer");
                  _c = _o3.replace(t, r);
                } else _c = _o3.replaceAsync(t, r);
                return _encapsulate2(e, _c, d && "readonly", r, n, a, _i2);
              }
            }
            return t;
          },
          b = _encapsulate2("", e, d, t !== null && t !== void 0 ? t : {}, m);
        if (m.length) return l && c.throwOnBadSyncType ? function () {
          throw new TypeError("Sync method requested but async result obtained");
        }() : Promise.resolve(_checkPromises(b, m)).then(finish);
        if (!l && c.throwOnBadSyncType) throw new TypeError("Async method requested but sync result obtained");
        return l && c.stringification ? [finish(b)] : l ? finish(b) : Promise.resolve(finish(b));
      }
    }, {
      key: "encapsulateSync",
      value: function encapsulateSync(e, t, r) {
        return this.encapsulate(e, t, _objectSpread2(_objectSpread2({
          throwOnBadSyncType: true
        }, r), {}, {
          sync: true
        }));
      }
    }, {
      key: "encapsulateAsync",
      value: function encapsulateAsync(e, t, r) {
        return this.encapsulate(e, t, _objectSpread2(_objectSpread2({
          throwOnBadSyncType: true
        }, r), {}, {
          sync: false
        }));
      }
    }, {
      key: "revive",
      value: function revive(e, t) {
        var _this4 = this;
        var a = _objectSpread2(_objectSpread2({
            sync: true
          }, this.options), t),
          i = a.sync;
        function finishRevival(e) {
          if (i) return e;
          if (a.throwOnBadSyncType) throw new TypeError("Async method requested but sync result obtained");
          return Promise.resolve(e);
        }
        if (!e || "object" != _typeof(e) || Array.isArray(e)) return finishRevival(e);
        var c = e.$types;
        if (true === c) return finishRevival(e.$);
        var l = e.$symbolKeys;
        var u = void 0 !== l;
        if (!c || "object" != _typeof(c) || Array.isArray(c)) {
          if (!l) return finishRevival(e);
          c = {};
        }
        var y = [],
          p = Object.create(null),
          f = {};
        var m = true;
        c.$ && isPlainObject(c.$) && (e = e.$, c = c.$, m = false, u = false, void 0 !== l && isObject(e) && !n(e, "$symbolKeys") && (e.$symbolKeys = l, u = true));
        var executeReviver = function executeReviver(e, t) {
            var _this4$revivers$e;
            var _ref6 = (_this4$revivers$e = _this4.revivers[e]) !== null && _this4$revivers$e !== void 0 ? _this4$revivers$e : [],
              _ref7 = _slicedToArray(_ref6, 1),
              r = _ref7[0];
            if (!r) throw new Error("Unregistered type: " + e);
            if (i && !("revive" in r)) return t;
            if (!i && r.reviveAsync) return r.reviveAsync(t, f);
            if (r.revive) return r.revive(t, f);
            throw new Error("Missing reviver");
          },
          d = [];
        function checkUndefined(e) {
          return hasConstructorOf(e, Undefined) ? void 0 : e;
        }
        var reHomeSymbolKeys = function reHomeSymbolKeys(e) {
            if (!isObject(e)) return;
            var t = u ? e.$symbolKeys : l;
            t && (Object.entries(t).forEach(function (_ref8) {
              var _ref9 = _slicedToArray(_ref8, 2),
                t = _ref9[0],
                r = _ref9[1];
              var o = getByKeyPath(e, t);
              isObject(o) && r.forEach(function (e) {
                if (!n(e, "value")) return;
                var t = function resolveSymbolFromIdentity(e, t) {
                    if ("for" in e) return Symbol.for(e.for);
                    if ("wellKnown" in e) {
                      var _t6 = s.find(function (t) {
                        return t === e.wellKnown;
                      });
                      if (!_t6) throw new Error("Unknown well-known Symbol: " + e.wellKnown);
                      return Symbol[_t6];
                    }
                    if (!n(t, e.registered)) throw new Error("Unregistered symbol: " + e.registered);
                    return t[e.registered];
                  }(e.key, _this4.symbolsByName),
                  r = checkUndefined(e.value);
                e.descriptor ? Object.defineProperty(o, t, _objectSpread2(_objectSpread2({
                  configurable: true,
                  enumerable: true,
                  writable: true
                }, e.descriptor), {}, {
                  value: r
                })) : o[t] = r;
              });
            }), u && delete e.$symbolKeys);
          },
          h = function () {
            if (!c) throw new Error("Found bad `types`");
            var t = [];
            if (Object.entries(c).forEach(function (_ref0) {
              var _ref1 = _slicedToArray(_ref0, 2),
                e = _ref1[0],
                r = _ref1[1];
              "#" !== r && [].concat(r).forEach(function (r) {
                var _this4$revivers$r;
                var _ref10 = (_this4$revivers$r = _this4.revivers[r]) !== null && _this4$revivers$r !== void 0 ? _this4$revivers$r : [null, {}],
                  _ref11 = _slicedToArray(_ref10, 2),
                  n = _ref11[1].plain;
                n && (t.push({
                  keypath: e,
                  type: r
                }), delete c[e]);
              });
            }), t.length) return t.sort(nestedPathsFirst), t.reduce(function reducer(t, _ref12) {
              var r = _ref12.keypath,
                n = _ref12.type;
              if (isThenable(t)) return t.then(function (e) {
                return reducer(e, {
                  keypath: r,
                  type: n
                });
              });
              var o = getByKeyPath(e, r);
              if (o = executeReviver(n, o), hasConstructorOf(o, TypesonPromise)) return o.then(function (t) {
                var n = setAtKeyPath(e, r, t);
                n === t && (e = n);
              });
              var a = setAtKeyPath(e, r, o);
              a === o && (e = a);
            }, void 0);
          }();
        var g;
        return hasConstructorOf(h, TypesonPromise) ? g = h.then(function () {
          return e;
        }) : (g = function _revive(e, t, a, s, l) {
          if (m && "$types" === e) return;
          var u = d.length,
            f = n(c, e) ? c[e] : void 0,
            h = o(t);
          if (h || isPlainObject(t)) {
            var _o4 = h ? new Array(t.length) : {};
            for (r(t).forEach(function (r) {
              var n = _revive(e + (e ? "." : "") + escapeKeyPathComponent(r), t[r], a !== null && a !== void 0 ? a : _o4, _o4, r),
                set = function set(e) {
                  return hasConstructorOf(e, Undefined) ? setOwnEnumerable(_o4, r, void 0) : void 0 !== e && setOwnEnumerable(_o4, r, e), e;
                };
              hasConstructorOf(n, TypesonPromise) ? d.push(n.then(function (e) {
                return set(e);
              })) : set(n);
            }), t = _o4; y.length;) {
              var _y$ = _slicedToArray(y[0], 4),
                _e2 = _y$[0],
                _t7 = _y$[1],
                _r5 = _y$[2],
                _o5 = _y$[3],
                _a2 = n(p, _t7),
                _s = _a2 ? p[_t7] : getByKeyPath(_e2, _t7);
              if (!_a2 && void 0 === _s) break;
              setOwnEnumerable(_r5, _o5, _s), y.shift();
            }
          }
          if (!f) return p[e] = t, t;
          if ("#" === f) {
            var _e3 = t.slice(1),
              _r6 = n(p, _e3),
              _o6 = _r6 ? p[_e3] : getByKeyPath(a, _e3);
            return _r6 || void 0 !== _o6 || y.push([a, _e3, s, l]), _o6;
          }
          var applyType = function applyType(t) {
            var r = [].concat(f).reduce(function reducer(e, t) {
              if (hasConstructorOf(e, TypesonPromise)) return e.then(function (e) {
                return reducer(e, t);
              });
              if ("string" != typeof t) throw new TypeError("Bad type JSON");
              return executeReviver(t, e);
            }, t);
            return hasConstructorOf(r, TypesonPromise) ? r.then(function (t) {
              return p[e] = t, t;
            }) : (p[e] = r, r);
          };
          return !i && d.length > u ? TypesonPromise.all(d.slice(u)).then(function () {
            return applyType(t);
          }) : applyType(t);
        }("", e, null), d.length && (g = TypesonPromise.resolve(g).then(function (e) {
          return TypesonPromise.all([e].concat(d));
        }).then(function (_ref13) {
          var _ref14 = _slicedToArray(_ref13, 1),
            e = _ref14[0];
          return e;
        }))), l && (isThenable(g) ? g = g.then(function (e) {
          return reHomeSymbolKeys(e), e;
        }) : reHomeSymbolKeys(g)), isThenable(g) ? i && a.throwOnBadSyncType ? function () {
          throw new TypeError("Sync method requested but async result obtained");
        }() : hasConstructorOf(g, TypesonPromise) ? g.p.then(checkUndefined) : g : !i && a.throwOnBadSyncType ? function () {
          throw new TypeError("Async method requested but sync result obtained");
        }() : i ? checkUndefined(g) : Promise.resolve(checkUndefined(g));
      }
    }, {
      key: "reviveSync",
      value: function reviveSync(e, t) {
        return this.revive(e, _objectSpread2(_objectSpread2({
          throwOnBadSyncType: true
        }, t), {}, {
          sync: true
        }));
      }
    }, {
      key: "reviveAsync",
      value: function reviveAsync(e, t) {
        return this.revive(e, _objectSpread2(_objectSpread2({
          throwOnBadSyncType: true
        }, t), {}, {
          sync: false
        }));
      }
    }, {
      key: "register",
      value: function register(e, t) {
        var _this5 = this;
        var n = t !== null && t !== void 0 ? t : {},
          _reg = function reg(e) {
            o(e) ? e.forEach(function (e) {
              _reg(e);
            }) : r(e).forEach(function (t) {
              if ("#" === t) throw new TypeError("# cannot be used as a type name as it is reserved for cyclic objects");
              if (i.includes(t)) throw new TypeError("Plain JSON object types are reserved as type names");
              var r = e[t];
              if ([_this5.plainObjectReplacers, _this5.nonplainObjectReplacers].forEach(function (e) {
                var r = e.findIndex(function (e) {
                  return e.type === t;
                });
                -1 !== r && e.splice(r, 1);
              }), delete _this5.revivers[t], delete _this5.types[t], "function" == typeof r) {
                var _e4 = r;
                r = {
                  test: function test(t) {
                    return t && t.constructor === _e4;
                  },
                  replace: function replace(e) {
                    return _objectSpread2({}, e);
                  },
                  revive: function revive(t) {
                    return Object.assign(Object.create(_e4.prototype), t);
                  }
                };
              } else if (o(r)) {
                var _r7 = r,
                  _r8 = _slicedToArray(_r7, 3),
                  _e5 = _r8[0],
                  _t8 = _r8[1],
                  _n2 = _r8[2];
                r = {
                  test: _e5,
                  replace: _t8,
                  revive: _n2
                };
              }
              if (!(r !== null && r !== void 0 && r.test)) return;
              var a = {
                type: t,
                test: r.test.bind(r)
              };
              r.replace && (a.replace = r.replace.bind(r)), r.replaceAsync && (a.replaceAsync = r.replaceAsync.bind(r));
              var s = "number" == typeof n.fallback ? n.fallback : n.fallback ? 0 : 1 / 0;
              if (r.testPlainObjects ? _this5.plainObjectReplacers.splice(s, 0, a) : _this5.nonplainObjectReplacers.splice(s, 0, a), r.revive || r.reviveAsync) {
                var _e6 = {};
                r.revive && (_e6.revive = r.revive.bind(r)), r.reviveAsync && (_e6.reviveAsync = r.reviveAsync.bind(r)), _this5.revivers[t] = [_e6, {
                  plain: r.testPlainObjects
                }];
              }
              _this5.types[t] = r;
            });
          };
        return [].concat(e).forEach(function (e) {
          _reg(e);
        }), this;
      }
    }]);
  }();
  var Undefined = /*#__PURE__*/_createClass(function Undefined() {
    _classCallCheck(this, Undefined);
  });
  Undefined.__typeson__type__ = "TypesonUndefined";
  var i = ["null", "boolean", "number", "string", "array", "object"];
  for (var c = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", l = new Uint8Array(256), u = 0; u < 64; u++) l[c.codePointAt(u)] = u;
  var y = function encode(e, t, r) {
      null == r && (r = e.byteLength);
      for (var n = new Uint8Array(e, 0, r), o = n.length, a = "", s = 0; s < o; s += 3) a += c[n[s] >> 2], a += c[(3 & n[s]) << 4 | n[s + 1] >> 4], a += c[(15 & n[s + 1]) << 2 | n[s + 2] >> 6], a += c[63 & n[s + 2]];
      return o % 3 == 2 ? a = a.slice(0, -1) + "=" : o % 3 == 1 && (a = a.slice(0, -2) + "=="), a;
    },
    p = function decode(e, t) {
      var r = e.length;
      if (r % 4) throw new Error("Bad base64 length: not divisible by four");
      var n,
        o,
        a,
        s,
        i = .75 * e.length,
        c = 0;
      "=" === e[e.length - 1] && (i--, "=" === e[e.length - 2] && i--);
      for (var u = new ArrayBuffer(i, t), y = new Uint8Array(u), p = 0; p < r; p += 4) n = l[e.codePointAt(p)], o = l[e.codePointAt(p + 1)], a = l[e.codePointAt(p + 2)], s = l[e.codePointAt(p + 3)], y[c++] = n << 2 | o >> 4, y[c++] = (15 & o) << 4 | a >> 2, y[c++] = (3 & a) << 6 | 63 & s;
      return u;
    };
  var f = {
      arraybuffer: {
        test: function test(e) {
          return "ArrayBuffer" === toStringTag(e);
        },
        replace: function replace(e, t) {
          t.buffers || (t.buffers = []);
          var r = t.buffers.indexOf(e);
          return -1 !== r ? {
            index: r
          } : (t.buffers.push(e), {
            s: y(e),
            maxByteLength: e.maxByteLength,
            resizable: e.resizable
          });
        },
        revive: function revive(e, t) {
          if (t.buffers || (t.buffers = []), Object.hasOwn(e, "index")) return t.buffers[e.index];
          var r = p(e.s, e.resizable ? {
            maxByteLength: e.maxByteLength
          } : void 0);
          return t.buffers.push(r), r;
        }
      }
    },
    m = {
      audiodata: {
        test: function test(e) {
          return "AudioData" === toStringTag(e);
        },
        replace: function replace(e) {
          var t = e.format,
            r = e.sampleRate,
            n = e.numberOfFrames,
            o = e.numberOfChannels,
            a = e.timestamp,
            s = t.endsWith("-planar") ? o : 1,
            i = [];
          var c = 0;
          for (var _t9 = 0; _t9 < s; _t9++) {
            var _r9 = e.allocationSize({
              planeIndex: _t9
            });
            i.push(_r9), c += _r9;
          }
          var l = new ArrayBuffer(c);
          var u = 0;
          for (var _t0 = 0; _t0 < s; _t0++) {
            var _r0 = new Uint8Array(l, u, i[_t0]);
            e.copyTo(_r0, {
              planeIndex: _t0
            }), u += i[_t0];
          }
          return {
            format: t,
            sampleRate: r,
            numberOfFrames: n,
            numberOfChannels: o,
            timestamp: a,
            data: l
          };
        },
        revive: function revive(_ref15) {
          var e = _ref15.format,
            t = _ref15.sampleRate,
            r = _ref15.numberOfFrames,
            n = _ref15.numberOfChannels,
            o = _ref15.timestamp,
            a = _ref15.data;
          return new AudioData({
            format: e,
            sampleRate: t,
            numberOfFrames: r,
            numberOfChannels: n,
            timestamp: o,
            data: new Uint8Array(a)
          });
        }
      }
    },
    d = {
      bigintObject: {
        test: function test(e) {
          return "object" == _typeof(e) && hasConstructorOf(e, BigInt);
        },
        replace: String,
        revive: function revive(e) {
          return new Object(BigInt(e));
        }
      }
    },
    h = {
      bigint: {
        test: function test(e) {
          return "bigint" == typeof e;
        },
        replace: String,
        revive: function revive(e) {
          return BigInt(e);
        }
      }
    };
  function arraybuffer2string(e) {
    return new Uint8Array(e).reduce(function (e, t) {
      return e + String.fromCodePoint(t);
    }, "");
  }
  function string2arraybuffer(e) {
    var t = new Uint8Array(e.length);
    for (var _r1 = 0; _r1 < e.length; _r1++) t[_r1] = e.charCodeAt(_r1);
    return t.buffer;
  }
  var g = {
    blob: {
      test: function test(e) {
        return "Blob" === toStringTag(e);
      },
      replace: function replace(e) {
        var t = new XMLHttpRequest();
        if (t.overrideMimeType("text/plain; charset=x-user-defined"), t.open("GET", URL.createObjectURL(e), false), t.send(), 200 !== t.status && 0 !== t.status) throw new Error("Bad Blob access: " + t.status);
        return {
          type: e.type,
          stringContents: t.responseText
        };
      },
      revive: function revive(e) {
        var t = e.type,
          r = e.stringContents;
        return new Blob([string2arraybuffer(r)], {
          type: t
        });
      },
      replaceAsync: function replaceAsync(e) {
        return new TypesonPromise(function (t, r) {
          var n = new FileReader();
          n.addEventListener("load", function () {
            t({
              type: e.type,
              stringContents: arraybuffer2string(n.result)
            });
          }), n.addEventListener("error", function () {
            r(n.error);
          }), n.readAsArrayBuffer(e);
        });
      }
    }
  };
  var w = {
      cryptokey: {
        test: function test(e) {
          return "CryptoKey" === toStringTag(e) && e.extractable;
        },
        replaceAsync: function replaceAsync(e) {
          return new TypesonPromise(/*#__PURE__*/function () {
            var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(t, r) {
              var n, _t1;
              return _regenerator().w(function (_context3) {
                while (1) switch (_context3.p = _context3.n) {
                  case 0:
                    _context3.p = 0;
                    _context3.n = 1;
                    return crypto.subtle.exportKey("jwk", e);
                  case 1:
                    n = _context3.v;
                    _context3.n = 3;
                    break;
                  case 2:
                    _context3.p = 2;
                    _t1 = _context3.v;
                    return _context3.a(2, void r(_t1));
                  case 3:
                    t({
                      jwk: n,
                      algorithm: e.algorithm,
                      usages: e.usages
                    });
                  case 4:
                    return _context3.a(2);
                }
              }, _callee3, null, [[0, 2]]);
            }));
            return function (_x4, _x5) {
              return _ref16.apply(this, arguments);
            };
          }());
        },
        revive: function revive(e) {
          var t = e.jwk,
            r = e.algorithm,
            n = e.usages;
          return crypto.subtle.importKey("jwk", t, r, true, n);
        }
      }
    },
    O = {
      dataview: {
        test: function test(e) {
          return "DataView" === toStringTag(e);
        },
        replace: function replace(_ref17, n) {
          var e = _ref17.buffer,
            t = _ref17.byteOffset,
            r = _ref17.byteLength;
          n.buffers || (n.buffers = []);
          var o = n.buffers.indexOf(e);
          return -1 !== o ? {
            index: o,
            byteOffset: t,
            byteLength: r
          } : (n.buffers.push(e), {
            encoded: y(e),
            maxByteLength: e.maxByteLength,
            resizable: e.resizable,
            byteOffset: t,
            byteLength: r
          });
        },
        revive: function revive(e, t) {
          t.buffers || (t.buffers = []);
          var r = e.byteOffset,
            n = e.byteLength,
            o = e.encoded,
            a = e.index,
            s = e.maxByteLength,
            i = e.resizable;
          var c;
          return "index" in e ? c = t.buffers[a] : (c = p(o, i ? {
            maxByteLength: s
          } : s), t.buffers.push(c)), new DataView(c, r, n);
        }
      }
    },
    T = {
      date: {
        test: function test(e) {
          return "Date" === toStringTag(e);
        },
        replace: function replace(e) {
          var t = e.getTime();
          return Number.isNaN(t) ? "NaN" : t;
        },
        revive: function revive(e) {
          return new Date("NaN" === e ? NaN : e);
        }
      }
    },
    A = {
      domexception: {
        test: function test(e) {
          return "DOMException" === toStringTag(e);
        },
        replace: function replace(e) {
          return {
            name: e.name,
            message: e.message
          };
        },
        revive: function revive(_ref18) {
          var e = _ref18.message,
            t = _ref18.name;
          return new DOMException(e, t);
        }
      }
    },
    S = {};
  function create$5(e) {
    S[e.name.toLowerCase()] = {
      test: function test(t) {
        return toStringTag(t) === e.name;
      },
      replace: function replace(e) {
        return e.is2D ? {
          a: e.a,
          b: e.b,
          c: e.c,
          d: e.d,
          e: e.e,
          f: e.f
        } : {
          m11: e.m11,
          m12: e.m12,
          m13: e.m13,
          m14: e.m14,
          m21: e.m21,
          m22: e.m22,
          m23: e.m23,
          m24: e.m24,
          m31: e.m31,
          m32: e.m32,
          m33: e.m33,
          m34: e.m34,
          m41: e.m41,
          m42: e.m42,
          m43: e.m43,
          m44: e.m44
        };
      },
      revive: function revive(t) {
        return Object.hasOwn(t, "a") ? new e([t.a, t.b, t.c, t.d, t.e, t.f]) : new e([t.m11, t.m12, t.m13, t.m14, t.m21, t.m22, t.m23, t.m24, t.m31, t.m32, t.m33, t.m34, t.m41, t.m42, t.m43, t.m44]);
      }
    };
  }
  "undefined" != typeof DOMMatrix && create$5(DOMMatrix), "undefined" != typeof DOMMatrixReadOnly && create$5(DOMMatrixReadOnly);
  var P = {};
  function create$4(e) {
    P[e.name.toLowerCase()] = {
      test: function test(t) {
        return toStringTag(t) === e.name;
      },
      replace: function replace(e) {
        return {
          x: e.x,
          y: e.y,
          z: e.z,
          w: e.w
        };
      },
      revive: function revive(_ref19) {
        var t = _ref19.x,
          r = _ref19.y,
          n = _ref19.z,
          o = _ref19.w;
        return new e(t, r, n, o);
      }
    };
  }
  "undefined" != typeof DOMPoint && create$4(DOMPoint), "undefined" != typeof DOMPointReadOnly && create$4(DOMPointReadOnly);
  var N = {
      domquad: {
        test: function test(e) {
          return "DOMQuad" === toStringTag(e);
        },
        replace: function replace(e) {
          return {
            p1: e.p1,
            p2: e.p2,
            p3: e.p3,
            p4: e.p4
          };
        },
        revive: function revive(_ref20) {
          var e = _ref20.p1,
            t = _ref20.p2,
            r = _ref20.p3,
            n = _ref20.p4;
          return new DOMQuad(e, t, r, n);
        }
      }
    },
    E = {};
  function create$3(e) {
    E[e.name.toLowerCase()] = {
      test: function test(t) {
        return toStringTag(t) === e.name;
      },
      replace: function replace(e) {
        return {
          x: e.x,
          y: e.y,
          width: e.width,
          height: e.height
        };
      },
      revive: function revive(_ref21) {
        var t = _ref21.x,
          r = _ref21.y,
          n = _ref21.width,
          o = _ref21.height;
        return new e(t, r, n, o);
      }
    };
  }
  "undefined" != typeof DOMRect && create$3(DOMRect), "undefined" != typeof DOMRectReadOnly && create$3(DOMRectReadOnly);
  var x = {
      encodedaudiochunk: {
        test: function test(e) {
          return "EncodedAudioChunk" === toStringTag(e);
        },
        replace: function replace(e) {
          var t = e.type,
            r = e.timestamp,
            n = e.duration,
            o = e.byteLength,
            a = new ArrayBuffer(o);
          return e.copyTo(a), {
            type: t,
            timestamp: r,
            duration: n,
            data: a
          };
        },
        revive: function revive(_ref22) {
          var e = _ref22.type,
            t = _ref22.timestamp,
            r = _ref22.duration,
            n = _ref22.data;
          var o = {
            type: e,
            timestamp: t,
            data: new Uint8Array(n)
          };
          return null != r && (o.duration = r), new EncodedAudioChunk(o);
        }
      }
    },
    I = {
      encodedvideochunk: {
        test: function test(e) {
          return "EncodedVideoChunk" === toStringTag(e);
        },
        replace: function replace(e) {
          var t = e.type,
            r = e.timestamp,
            n = e.duration,
            o = e.byteLength,
            a = new ArrayBuffer(o);
          return e.copyTo(a), {
            type: t,
            timestamp: r,
            duration: n,
            data: a
          };
        },
        revive: function revive(_ref23) {
          var e = _ref23.type,
            t = _ref23.timestamp,
            r = _ref23.duration,
            n = _ref23.data;
          var o = {
            type: e,
            timestamp: t,
            data: new Uint8Array(n)
          };
          return null != r && (o.duration = r), new EncodedVideoChunk(o);
        }
      }
    },
    j = {
      error: {
        test: function test(e) {
          return "Error" === toStringTag(e);
        },
        replace: function replace(_ref24) {
          var e = _ref24.name,
            t = _ref24.message,
            r = _ref24.cause,
            n = _ref24.stack,
            o = _ref24.fileName,
            a = _ref24.lineNumber,
            s = _ref24.columnNumber;
          return {
            name: e,
            message: t,
            cause: r,
            stack: n,
            fileName: o,
            lineNumber: a,
            columnNumber: s
          };
        },
        revive: function revive(e) {
          var t = new Error(e.message);
          return t.name = e.name, t.cause = e.cause, t.stack = e.stack, t.fileName = e.fileName, t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber, t;
        }
      }
    },
    C = {};
  function create$2(e) {
    C[e.name.toLowerCase()] = {
      test: function test(t) {
        return hasConstructorOf(t, e);
      },
      replace: function replace(_ref25) {
        var e = _ref25.name,
          t = _ref25.message,
          r = _ref25.cause,
          n = _ref25.stack,
          o = _ref25.fileName,
          a = _ref25.lineNumber,
          s = _ref25.columnNumber,
          i = _ref25.errors;
        return {
          name: e,
          message: t,
          cause: r,
          stack: n,
          fileName: o,
          lineNumber: a,
          columnNumber: s,
          errors: i
        };
      },
      revive: function revive(t) {
        var r = "undefined" != typeof AggregateError && e === AggregateError ? new e(t.errors, t.message) : new e(t.message);
        return r.name = t.name, r.cause = t.cause, r.stack = t.stack, r.fileName = t.fileName, r.lineNumber = t.lineNumber, r.columnNumber = t.columnNumber, r;
      }
    };
  }
  [TypeError, RangeError, SyntaxError, ReferenceError, EvalError, URIError].forEach(function (e) {
    return create$2(e);
  }), "undefined" != typeof AggregateError && create$2(AggregateError), "function" == typeof InternalError && create$2(InternalError);
  var B = {
      file: {
        test: function test(e) {
          return "File" === toStringTag(e);
        },
        replace: function replace(e) {
          var t = new XMLHttpRequest();
          if (t.overrideMimeType("text/plain; charset=x-user-defined"), t.open("GET", URL.createObjectURL(e), false), t.send(), 200 !== t.status && 0 !== t.status) throw new Error("Bad File access: " + t.status);
          return {
            type: e.type,
            stringContents: t.responseText,
            name: e.name,
            lastModified: e.lastModified
          };
        },
        revive: function revive(_ref26) {
          var e = _ref26.name,
            t = _ref26.type,
            r = _ref26.stringContents,
            n = _ref26.lastModified;
          return new File([string2arraybuffer(r)], e, {
            type: t,
            lastModified: n
          });
        },
        replaceAsync: function replaceAsync(e) {
          return new TypesonPromise(function (t, r) {
            var n = new FileReader();
            n.addEventListener("load", function () {
              t({
                type: e.type,
                stringContents: arraybuffer2string(n.result),
                name: e.name,
                lastModified: e.lastModified
              });
            }), n.addEventListener("error", function () {
              r(n.error);
            }), n.readAsArrayBuffer(e);
          });
        }
      }
    },
    U = {
      file: B.file,
      filelist: {
        test: function test(e) {
          return "FileList" === toStringTag(e);
        },
        replace: function replace(e) {
          var t = [];
          for (var _r10 = 0; _r10 < e.length; _r10++) t[_r10] = e.item(_r10);
          return t;
        },
        revive: function revive(e) {
          var FileList = /*#__PURE__*/function () {
            function FileList() {
              _classCallCheck(this, FileList);
              this._files = arguments[0], this.length = this._files.length;
            }
            return _createClass(FileList, [{
              key: "item",
              value: function item(e) {
                return this._files[e];
              }
            }, {
              key: Symbol.toStringTag,
              get: function get() {
                return "FileList";
              }
            }]);
          }();
          return new FileList(e);
        }
      }
    },
    k = {
      gpucompilationinfo: {
        test: function test(e) {
          return "GPUCompilationInfo" === toStringTag(e);
        },
        replace: function replace(_ref27) {
          var e = _ref27.messages;
          return {
            messages: e
          };
        },
        revive: function revive(_ref28) {
          var e = _ref28.messages;
          var GPUCompilationInfo = /*#__PURE__*/function () {
            function GPUCompilationInfo() {
              _classCallCheck(this, GPUCompilationInfo);
            }
            return _createClass(GPUCompilationInfo, [{
              key: Symbol.toStringTag,
              get: function get() {
                return "GPUCompilationInfo";
              }
            }, {
              key: "messages",
              get: function get() {
                return e;
              }
            }]);
          }();
          return new GPUCompilationInfo();
        }
      }
    },
    _ = {
      gpucompilationmessage: {
        test: function test(e) {
          return "GPUCompilationMessage" === toStringTag(e);
        },
        replace: function replace(_ref29) {
          var e = _ref29.length,
            t = _ref29.lineNum,
            r = _ref29.linePos,
            n = _ref29.message,
            o = _ref29.offset,
            a = _ref29.type;
          return {
            length: e,
            lineNum: t,
            linePos: r,
            message: n,
            offset: o,
            type: a
          };
        },
        revive: function revive(_ref30) {
          var e = _ref30.length,
            t = _ref30.lineNum,
            r = _ref30.linePos,
            n = _ref30.message,
            o = _ref30.offset,
            a = _ref30.type;
          var GPUCompilationMessage = /*#__PURE__*/function () {
            function GPUCompilationMessage() {
              _classCallCheck(this, GPUCompilationMessage);
            }
            return _createClass(GPUCompilationMessage, [{
              key: Symbol.toStringTag,
              get: function get() {
                return "GPUCompilationMessage";
              }
            }, {
              key: "length",
              get: function get() {
                return e;
              }
            }, {
              key: "lineNum",
              get: function get() {
                return t;
              }
            }, {
              key: "linePos",
              get: function get() {
                return r;
              }
            }, {
              key: "message",
              get: function get() {
                return n;
              }
            }, {
              key: "offset",
              get: function get() {
                return o;
              }
            }, {
              key: "type",
              get: function get() {
                return a;
              }
            }]);
          }();
          return new GPUCompilationMessage();
        }
      }
    },
    D = {
      gpupipelineerror: {
        test: function test(e) {
          return "GPUPipelineError" === toStringTag(e);
        },
        replace: function replace(_ref31) {
          var e = _ref31.message,
            t = _ref31.reason,
            r = _ref31.cause,
            n = _ref31.stack,
            o = _ref31.fileName,
            a = _ref31.lineNumber,
            s = _ref31.columnNumber;
          return {
            message: e,
            reason: t,
            cause: r,
            stack: n,
            fileName: o,
            lineNumber: a,
            columnNumber: s
          };
        },
        revive: function revive(e) {
          var t = e.message,
            r = e.reason,
            n = new GPUPipelineError(t, {
              reason: r
            });
          return n.cause = e.cause, n.stack = e.stack, n.fileName = e.fileName, n.lineNumber = e.lineNumber, n.columnNumber = e.columnNumber, n;
        }
      }
    },
    R = {
      imagebitmap: {
        test: function test(e) {
          return "ImageBitmap" === toStringTag(e);
        },
        replace: function replace(e) {
          var t = document.createElement("canvas");
          return t.getContext("2d").drawImage(e, 0, 0), {
            width: e.width,
            height: e.height,
            dataURL: t.toDataURL()
          };
        },
        revive: function revive(e) {
          var t = "undefined" == typeof OffscreenCanvas ? document.createElement("canvas") : new OffscreenCanvas(e.width, e.height),
            r = t.getContext("2d"),
            n = document.createElement("img");
          return n.addEventListener("load", function () {
            try {
              r.drawImage(n, 0, 0);
            } catch (_unused) {}
          }), n.src = e.dataURL, "undefined" == typeof OffscreenCanvas ? t : t.transferToImageBitmap();
        },
        reviveAsync: function reviveAsync(e) {
          var t = document.createElement("canvas"),
            r = t.getContext("2d"),
            n = document.createElement("img");
          return n.addEventListener("load", function () {
            r.drawImage(n, 0, 0);
          }), n.src = e.dataURL, new TypesonPromise(/*#__PURE__*/function () {
            var _ref34 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(e, r) {
              var _t10, _t11;
              return _regenerator().w(function (_context4) {
                while (1) switch (_context4.p = _context4.n) {
                  case 0:
                    _context4.p = 0;
                    _t10 = e;
                    _context4.n = 1;
                    return createImageBitmap(t);
                  case 1:
                    _t10(_context4.v);
                    _context4.n = 3;
                    break;
                  case 2:
                    _context4.p = 2;
                    _t11 = _context4.v;
                    r(_t11);
                  case 3:
                    return _context4.a(2);
                }
              }, _callee4, null, [[0, 2]]);
            }));
            return function (_x6, _x7) {
              return _ref34.apply(this, arguments);
            };
          }());
        }
      }
    },
    F = {
      imagedata: {
        test: function test(e) {
          return "ImageData" === toStringTag(e);
        },
        replace: function replace(e) {
          var t = "Float16Array" === toStringTag(e.data) ? "rgba-float16" : "rgba-unorm8";
          return {
            array: _toConsumableArray(e.data),
            width: e.width,
            height: e.height,
            pixelFormat: t,
            colorSpace: e.colorSpace
          };
        },
        revive: function revive(e) {
          var t = e.array,
            r = e.width,
            n = e.height,
            o = e.colorSpace,
            a = e.pixelFormat;
          return "rgba-float16" === a ? new ImageData(new Float16Array(t), r, n, {
            colorSpace: o,
            pixelFormat: a
          }) : new ImageData(new Uint8ClampedArray(t), r, n, {
            colorSpace: o,
            pixelFormat: a
          });
        }
      }
    },
    L = {
      infinity: {
        test: function test(e) {
          return e === 1 / 0;
        },
        replace: function replace() {
          return "Infinity";
        },
        revive: function revive() {
          return 1 / 0;
        }
      }
    },
    W = {
      map: {
        test: function test(e) {
          return "Map" === toStringTag(e);
        },
        replace: function replace(e) {
          return e.entries().toArray();
        },
        revive: function revive(e) {
          return new Map(e);
        }
      }
    },
    q = {
      nan: {
        test: function test(e) {
          return Number.isNaN(e);
        },
        replace: function replace() {
          return "NaN";
        },
        revive: function revive() {
          return NaN;
        }
      }
    },
    G = {
      negativeInfinity: {
        test: function test(e) {
          return e === -1 / 0;
        },
        replace: function replace() {
          return "-Infinity";
        },
        revive: function revive() {
          return -1 / 0;
        }
      }
    },
    z = {
      negativeZero: {
        test: function test(e) {
          return Object.is(e, -0);
        },
        replace: function replace() {
          return 0;
        },
        revive: function revive() {
          return -0;
        }
      }
    },
    J = {
      StringObject: {
        test: function test(e) {
          return "String" === toStringTag(e) && "object" == _typeof(e);
        },
        replace: String,
        revive: function revive(e) {
          return new String(e);
        }
      },
      BooleanObject: {
        test: function test(e) {
          return "Boolean" === toStringTag(e) && "object" == _typeof(e);
        },
        replace: function replace(e) {
          return e.valueOf();
        },
        revive: function revive(e) {
          return new Boolean(e);
        }
      },
      NumberObject: {
        test: function test(e) {
          return "Number" === toStringTag(e) && "object" == _typeof(e);
        },
        replace: function replace(e) {
          var t = e.valueOf();
          return Number.isNaN(t) ? "NaN" : t === 1 / 0 ? "Infinity" : t === -1 / 0 ? "-Infinity" : Object.is(t, -0) ? "-0" : t;
        },
        revive: function revive(e) {
          return new Number("NaN" === e ? NaN : "Infinity" === e ? 1 / 0 : "-Infinity" === e ? -1 / 0 : "-0" === e ? -0 : e);
        }
      }
    },
    Q = {
      quotaexceedederror: {
        test: function test(e) {
          return "QuotaExceededError" === toStringTag(e);
        },
        replace: function replace(_ref36) {
          var e = _ref36.message,
            t = _ref36.quota,
            r = _ref36.requested,
            n = _ref36.cause,
            o = _ref36.stack,
            a = _ref36.fileName,
            s = _ref36.lineNumber,
            i = _ref36.columnNumber;
          return {
            message: e,
            quota: t,
            requested: r,
            cause: n,
            stack: o,
            fileName: a,
            lineNumber: s,
            columnNumber: i
          };
        },
        revive: function revive(e) {
          var t = e.message,
            r = e.quota,
            n = e.requested,
            o = {};
          null != r && (o.quota = r), null != n && (o.requested = n);
          var a = new QuotaExceededError(t, o);
          return a.cause = e.cause, a.stack = e.stack, a.fileName = e.fileName, a.lineNumber = e.lineNumber, a.columnNumber = e.columnNumber, a;
        }
      }
    },
    Y = {
      regexp: {
        test: function test(e) {
          return "RegExp" === toStringTag(e);
        },
        replace: function replace(e) {
          return {
            source: e.source,
            flags: (e.global ? "g" : "") + (e.ignoreCase ? "i" : "") + (e.multiline ? "m" : "") + (e.sticky ? "y" : "") + (e.unicode ? "u" : "") + (e.unicodeSets ? "v" : "") + (e.hasIndices ? "d" : "") + (e.dotAll ? "s" : "")
          };
        },
        revive: function revive(_ref37) {
          var e = _ref37.source,
            t = _ref37.flags;
          return new RegExp(e, t);
        }
      }
    },
    ee = {
      set: {
        test: function test(e) {
          return "Set" === toStringTag(e);
        },
        replace: function replace(e) {
          return e.values().toArray();
        },
        revive: function revive(e) {
          return new Set(e);
        }
      }
    },
    ne = {};
  "function" == typeof Int8Array && [Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array].concat(_toConsumableArray("function" == typeof BigInt64Array ? [BigInt64Array, BigUint64Array] : []), _toConsumableArray("function" == typeof Float16Array ? [Float16Array] : [])).forEach(function (e) {
    return function create$1(e) {
      var t = e.name;
      ne[t.toLowerCase()] = {
        test: function test(e) {
          return toStringTag(e) === t;
        },
        replace: function replace(e) {
          return (0 === e.byteOffset && e.byteLength === e.buffer.byteLength ? e : e.slice(0)).buffer;
        },
        revive: function revive(t) {
          return "ArrayBuffer" === toStringTag(t) ? new e(t) : t;
        }
      };
    }(e);
  });
  var oe = {};
  "function" == typeof Int8Array && [Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array].concat(_toConsumableArray("function" == typeof BigInt64Array ? [BigInt64Array, BigUint64Array] : []), _toConsumableArray("function" == typeof Float16Array ? [Float16Array] : [])).forEach(function (e) {
    return function create(e) {
      var t = e.name;
      oe[t.toLowerCase()] = {
        test: function test(e) {
          return toStringTag(e) === t;
        },
        replace: function replace(_ref38, n) {
          var e = _ref38.buffer,
            t = _ref38.byteOffset,
            r = _ref38.length;
          n.buffers || (n.buffers = []);
          var o = n.buffers.indexOf(e);
          return -1 !== o ? {
            index: o,
            byteOffset: t,
            length: r
          } : (n.buffers.push(e), {
            maxByteLength: e.maxByteLength,
            resizable: e.resizable,
            encoded: y(e),
            byteOffset: t,
            length: r
          });
        },
        revive: function revive(t, r) {
          r.buffers || (r.buffers = []);
          var n = t.byteOffset,
            o = t.length,
            a = t.encoded,
            s = t.index,
            i = t.maxByteLength,
            c = t.resizable;
          var l;
          return "index" in t ? l = r.buffers[s] : (l = p(a, c ? {
            maxByteLength: i
          } : void 0), r.buffers.push(l)), new e(l, n, o);
        }
      };
    }(e);
  });
  var ae = {
      undef: {
        test: function test(e, t) {
          return void 0 === e && (t.ownKeys || !("ownKeys" in t));
        },
        replace: function replace() {
          return 0;
        },
        revive: function revive() {
          return new Undefined();
        }
      }
    },
    se = {
      userObject: {
        test: function test(e) {
          return isUserObject(e);
        },
        replace: function replace(e) {
          return _objectSpread2({}, e);
        },
        revive: function revive(e) {
          return e;
        }
      }
    },
    ie = {
      videoframe: {
        test: function test(e) {
          return "VideoFrame" === toStringTag(e);
        },
        replaceAsync: function replaceAsync(e) {
          return new TypesonPromise(/*#__PURE__*/function () {
            var _ref39 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(t, r) {
              var _r11, _n3, _o7, _a3, _s2, _i3, _c2, _l, _u, _y, _t15;
              return _regenerator().w(function (_context6) {
                while (1) switch (_context6.p = _context6.n) {
                  case 0:
                    _context6.p = 0;
                    _r11 = e.format, _n3 = e.codedWidth, _o7 = e.codedHeight, _a3 = e.timestamp, _s2 = e.duration, _i3 = e.visibleRect, _c2 = e.displayWidth, _l = e.displayHeight, _u = e.colorSpace, _y = new ArrayBuffer(e.allocationSize());
                    _context6.n = 1;
                    return e.copyTo(_y);
                  case 1:
                    t({
                      format: _r11,
                      codedWidth: _n3,
                      codedHeight: _o7,
                      timestamp: _a3,
                      duration: _s2,
                      visibleRect: {
                        x: _i3.x,
                        y: _i3.y,
                        width: _i3.width,
                        height: _i3.height
                      },
                      displayWidth: _c2,
                      displayHeight: _l,
                      colorSpace: {
                        primaries: _u.primaries,
                        transfer: _u.transfer,
                        matrix: _u.matrix,
                        fullRange: _u.fullRange
                      },
                      data: _y
                    });
                    _context6.n = 3;
                    break;
                  case 2:
                    _context6.p = 2;
                    _t15 = _context6.v;
                    r(_t15);
                  case 3:
                    return _context6.a(2);
                }
              }, _callee6, null, [[0, 2]]);
            }));
            return function (_x9, _x0) {
              return _ref39.apply(this, arguments);
            };
          }());
        },
        revive: function revive(_ref40) {
          var e = _ref40.format,
            t = _ref40.codedWidth,
            r = _ref40.codedHeight,
            n = _ref40.timestamp,
            o = _ref40.duration,
            a = _ref40.visibleRect,
            s = _ref40.displayWidth,
            i = _ref40.displayHeight,
            c = _ref40.colorSpace,
            l = _ref40.data;
          var u = {
            format: e,
            codedWidth: t,
            codedHeight: r,
            timestamp: n,
            visibleRect: a,
            displayWidth: s,
            displayHeight: i,
            colorSpace: c
          };
          return null != o && (u.duration = o), new VideoFrame(new Uint8Array(l), u);
        }
      }
    },
    ce = {
      webtransporterror: {
        test: function test(e) {
          return "WebTransportError" === toStringTag(e);
        },
        replace: function replace(_ref41) {
          var e = _ref41.message,
            t = _ref41.streamErrorCode,
            r = _ref41.cause,
            n = _ref41.stack,
            o = _ref41.fileName,
            a = _ref41.lineNumber,
            s = _ref41.columnNumber;
          return {
            message: e,
            streamErrorCode: t,
            cause: r,
            stack: n,
            fileName: o,
            lineNumber: a,
            columnNumber: s
          };
        },
        revive: function revive(e) {
          var t = e.message,
            r = e.streamErrorCode,
            n = new WebTransportError({
              message: t,
              streamErrorCode: r
            });
          return n.cause = e.cause, n.stack = e.stack, n.fileName = e.fileName, n.lineNumber = e.lineNumber, n.columnNumber = e.columnNumber, n;
        }
      }
    },
    le = [{
      arrayNonindexKeys: {
        testPlainObjects: true,
        test: function test(e, t) {
          return !!Array.isArray(e) && (Object.keys(e).some(function (e) {
            return String(Number(e)) !== e;
          }) && (t.iterateIn = "object", t.addLength = true), true);
        },
        replace: function replace(e, t) {
          return t.iterateUnsetNumeric = true, e;
        },
        revive: function revive(e) {
          if (Array.isArray(e)) return e;
          var t = [];
          return Object.entries(e).forEach(function (_ref42) {
            var _ref43 = _slicedToArray(_ref42, 2),
              e = _ref43[0],
              r = _ref43[1];
            t[e] = r;
          }), t;
        }
      }
    }, {
      sparseUndefined: {
        test: function test(e, t) {
          return void 0 === e && false === t.ownKeys;
        },
        replace: function replace() {
          return 0;
        },
        revive: function revive() {}
      }
    }],
    ue = [q, L, G, z],
    de = [se, ae, le, J, ue, T, Y, F, R, B, U, g, j, C].concat("function" == typeof Map ? W : [], "function" == typeof Set ? ee : [], "function" == typeof ArrayBuffer ? f : [], "function" == typeof Uint8Array ? oe : [], "function" == typeof DataView ? O : [], "undefined" != typeof crypto ? w : [], "undefined" != typeof BigInt ? [h, d] : [], "undefined" != typeof DOMException ? A : [], "undefined" != typeof QuotaExceededError ? Q : [], "undefined" != typeof WebTransportError ? ce : [], "undefined" != typeof DOMRect ? E : [], "undefined" != typeof DOMPoint ? P : [], "undefined" != typeof DOMQuad ? N : [], "undefined" != typeof DOMMatrix ? S : [], "undefined" != typeof AudioData ? m : [], "undefined" != typeof EncodedAudioChunk ? x : [], "undefined" != typeof EncodedVideoChunk ? I : [], "undefined" != typeof VideoFrame ? ie : [], "undefined" != typeof GPUCompilationInfo ? k : [], "undefined" != typeof GPUCompilationMessage ? _ : [], "undefined" != typeof GPUPipelineError ? D : []);
  var he = de.concat({
      checkDataCloneException: {
        test: function test(e) {
          var t = {}.toString.call(e).slice(8, -1);
          if (["symbol", "function"].includes(_typeof(e)) || ["Arguments", "Module", "Promise", "WeakMap", "WeakSet", "WeakRef", "FinalizationRegistry", "Generator", "AsyncGenerator", "String Iterator", "Array Iterator", "Map Iterator", "Set Iterator", "RegExp String Iterator", "Intl.Collator", "Intl.DateTimeFormat", "Intl.DisplayNames", "Intl.DurationFormat", "Intl.ListFormat", "Intl.Locale", "Intl.NumberFormat", "Intl.PluralRules", "Intl.RelativeTimeFormat", "Intl.Segmenter", "Event", "MessageChannel", "MessagePort", "ReadableStream", "WritableStream", "TransformStream", "OffscreenCanvas"].includes(t) || e && e.constructor && ["MessageChannel", "MessagePort"].includes(e.constructor.name) || ["ArrayBuffer", "DataView", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Uint16Array", "Int32Array", "Uint32Array", "Float32Array", "Float64Array", "BigInt64Array", "BigUint64Array"].includes(t) && function isBufferDetached(e) {
            if ("boolean" == typeof e.detached) return e.detached;
            if (0 !== e.byteLength) return false;
            try {
              return new Uint8Array(e), !1;
            } catch (_unused2) {
              return true;
            }
          }(e) || e && "object" == _typeof(e) && "number" == typeof e.nodeType && "function" == typeof e.insertBefore) throw new DOMException("The object cannot be cloned.", "DataCloneError");
          return false;
        }
      }
    }),
    ge = he.concat({
      checkSharedArrayBufferException: {
        test: function test(e) {
          if ("SharedArrayBuffer" === {}.toString.call(e).slice(8, -1)) throw new DOMException("The object cannot be cloned.", "DataCloneError");
          return false;
        }
      }
    });

  // See: https://stackoverflow.com/questions/42170826/categories-for-rejection-by-the-structured-cloning-algorithm

  // Although typeson-registry already has a FileList type in its structured cloning presets,
  //   we need to override it so it works with our tests

  var specSet = ge.flatMap(function (preset) {
    return Array.isArray(preset) ? preset : [preset];
  }).find(function (preset) {
    return preset && !Array.isArray(preset) && 'filelist' in preset;
  });
  var origFileList = specSet && !Array.isArray(specSet) && 'filelist' in specSet ? specSet.filelist
  /* c8 ignore next -- Defensive fallback if typeson-registry's `filelist` preset entry ever goes missing */ : undefined;
  var origTest = origFileList && _typeof(origFileList) === 'object' && 'test' in origFileList && typeof origFileList.test === 'function' ? origFileList.test
  /* c8 ignore next -- Defensive fallback if typeson-registry's `filelist.test` ever goes missing */ : undefined;
  var origRevive = origFileList && _typeof(origFileList) === 'object' && 'revive' in origFileList && typeof origFileList.revive === 'function' ? origFileList.revive
  /* c8 ignore next -- Defensive fallback if typeson-registry's `filelist.revive` ever goes missing */ : undefined;
  var customFileList = origFileList ? _objectSpread2(_objectSpread2({}, origFileList), {}, {
    /**
     * @param {unknown} x
     * @param {import('typeson').StateObject} state
     * @returns {boolean}
     */
    test: function test(x, state) {
      return typeof FileList !== 'undefined' ? x instanceof FileList : typeof origTest === 'function' && origTest(x, state);
    },
    /**
     * @param {unknown} x
     * @param {import('typeson').StateObject} state
     * @returns {unknown}
     */
    revive: function revive(x, state) {
      if (typeof FileList !== 'undefined') {
        return Reflect.construct(FileList, [x]);
      }
      /* c8 ignore next -- Defensive fallback if typeson-registry's `filelist.revive` ever goes missing */
      return typeof origRevive === 'function' ? origRevive(x, state) : undefined;
    }
  }) /* c8 ignore next -- Defensive fallback if typeson-registry's `filelist` preset entry ever goes missing */ : undefined;
  var typeson = new Typeson().register([ge, /* c8 ignore next -- Defensive fallback if typeson-registry's `filelist` preset entry ever goes missing */
  customFileList ? {
    filelist: customFileList
  } : {}]);

  /**
   * @param {(preset: import('typeson-registry').Preset) =>
   *   import('typeson-registry').Preset} func
   * @returns {void}
   */
  function register(func) {
    // eslint-disable-next-line unicorn/no-top-level-assignment-in-function -- Should be one-time cache
    typeson = new Typeson().register(func(ge));
  }

  /**
   * We are keeping the callback approach for now in case we wish to reexpose
   * `Blob`, `File`, `FileList` asynchronously (though in such a case, we
   * should probably refactor as a Promise).
   * @param {AnyValue} obj
   * @param {(str: string) => void} [func]
   * @throws {Error}
   * @returns {string}
   */
  function encode(obj, func) {
    var ret;
    try {
      ret = typeson.stringifySync(obj);
    } catch (err) {
      // SCA in typeson-registry using `DOMException` which is not defined (e.g., in Node)
      if (hasConstructorOf(err, ReferenceError) ||
      // SCA in typeson-registry threw a cloning error and we are in a
      //   supporting environment (e.g., the browser) where `ShimDOMException` is
      //   an alias for `DOMException`; if typeson-registry ever uses our shim
      //   to throw, we can use this condition alone.
      hasConstructorOf(err, ShimDOMException)) {
        throw createDOMException('DataCloneError', 'The object cannot be cloned.');
      }
      // We should rethrow non-cloning exceptions like from
      //  throwing getters (as in the W3C test, key-conversion-exceptions.htm)
      throw err;
    }
    if (func) {
      func(ret);
    }
    return ret;
  }

  /**
   * @typedef {import('./Key.js').Value} AnyValue
   */

  /**
   * @param {string} obj
   * @returns {AnyValue}
   */
  function decode(obj) {
    return typeson.parse(obj);
  }

  /**
   * @param {AnyValue} val
   * @returns {AnyValue}
   */
  function clone(val) {
    // We don't return the intermediate `encode` as we'll need to reencode
    //   the clone as it may differ
    return decode(encode(val));
  }

  /**
   * Per spec, a transaction must appear inactive to any code that runs
   *   reentrantly *during* the structured clone of a value passed to
   *   `add()`/`put()`/`IDBCursor#update()` (e.g. a getter on the value being
   *   stored) -- even though the transaction is otherwise active for the
   *   duration of that same call. `__active` is restored in a `finally` so a
   *   `DataCloneError` (or any other throw from `clone()`) can't leave the
   *   transaction permanently stuck inactive.
   * @param {{__active: boolean}} transaction
   * @param {AnyValue} val
   * @returns {AnyValue}
   */
  function cloneWithInactiveTransaction(transaction, val) {
    transaction.__active = false;
    try {
      return clone(val);
    } finally {
      transaction.__active = true;
    }
  }

  var Sca = /*#__PURE__*/Object.freeze({
    __proto__: null,
    clone: clone,
    cloneWithInactiveTransaction: cloneWithInactiveTransaction,
    decode: decode,
    encode: encode,
    register: register
  });

  var readonlyProperties$3 = ['objectStore', 'keyPath', 'multiEntry', 'unique'];

  /**
   * @typedef {number} Integer
   */

  /**
   * @typedef {import('websql-configurable/lib/websql/WebSQLTransaction.js').default} WebSQLTransaction
   */

  /**
   * @typedef {import('websql-configurable/lib/websql/WebSQLTransaction.js').SqlErrorCallback} SqlErrorCallback
   */

  /**
   * @typedef {{
   *   columnName: string,
   *   keyPath: import('./Key.js').KeyPath,
   *   optionalParams: {
   *     unique: boolean,
   *     multiEntry: boolean
   *   }
   *   deleted?: boolean,
   *   __deleted?: boolean,
   *   cursors?: import('./IDBCursor.js').IDBCursorWithValueFull[],
   * }} IDBIndexProperties
   */

  /**
   * IDB Index.
   * @see https://www.w3.org/TR/IndexedDB/#idl-def-IDBIndex
   * @throws {TypeError}
   * @class
   */
  function IDBIndex() {
    throw new TypeError('Illegal constructor');
  }
  var IDBIndexAlias = IDBIndex;

  /**
   * @typedef {IDBIndex & {
   *   name: string,
   *   keyPath: import('./Key.js').KeyPath,
   *   multiEntry: boolean,
   *   unique: boolean,
   *   objectStore: import('./IDBObjectStore.js').IDBObjectStoreFull,
   *   __pendingCreate?: boolean,
   *   __deleted?: boolean,
   *   __originalName: string,
   *   __currentName: string,
   *   __pendingName?: string,
   *   __pendingDelete?: boolean,
   *   __name: string,
   *   __multiEntry: boolean,
   *   __unique: boolean,
   *   __objectStore: import('./IDBObjectStore.js').IDBObjectStoreFull,
   *   __keyPath: import('./Key.js').KeyPath,
   *   __fetchIndexData: (
   *     range: Query,
   *     opType: "value"|"key"|"count",
   *     nullDisallowed: boolean,
   *     count?: number
   *   ) => import('./IDBRequest.js').IDBRequestFull,
   *   __renameIndex: (
   *     store: import('./IDBObjectStore.js').IDBObjectStoreFull,
   *     oldName: string,
   *     newName: string,
   *     colInfoToPreserveArr?: string[][],
   *     cb?: null|((
   *       tx: WebSQLTransaction,
   *       success: ((store: IDBObjectStore) => void)
   *     ) => void)
   *   ) => void
   * }} IDBIndexFull
   */

  /**
   *
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {IDBIndexProperties} indexProperties
   * @returns {IDBIndexFull}
   */
  IDBIndex.__createInstance = function (store, indexProperties) {
    /**
     * @class
     * @this {IDBIndexFull}
     */
    function IDBIndex() {
      var me = this;
      // @ts-expect-error It's ok
      me[Symbol.toStringTag] = 'IDBIndex';
      defineReadonlyProperties(me, readonlyProperties$3);
      me.__objectStore = store;
      me.__name = me.__originalName = indexProperties.columnName;
      me.__keyPath = Array.isArray(indexProperties.keyPath) ? indexProperties.keyPath.slice() : indexProperties.keyPath;
      var optionalParams = indexProperties.optionalParams;
      me.__multiEntry = Boolean(optionalParams && optionalParams.multiEntry);
      me.__unique = Boolean(optionalParams && optionalParams.unique);
      me.__deleted = Boolean(indexProperties.__deleted);
      me.__objectStore.__cursors = indexProperties.cursors || [];
      Object.defineProperties(me, {
        __currentName: {
          /**
           * @this {IDBIndexFull}
           * @returns {string}
           */
          get: function get() {
            return '__pendingName' in me ? (/** @type {string} */me.__pendingName) : me.name;
          }
        },
        name: {
          enumerable: false,
          configurable: false,
          /**
           * @this {IDBIndexFull}
           * @returns {string}
           */
          get: function get() {
            return this.__name;
          },
          /**
           * @param {string} newName
           * @this {IDBIndexFull}
           * @returns {void}
           */
          set: function set(newName) {
            var me = this;
            newName = convertToDOMString(newName);
            var oldName = me.name;
            IDBTransaction.__assertVersionChange(me.objectStore.transaction);
            IDBTransaction.__assertActive(me.objectStore.transaction);
            IDBIndexAlias.__invalidStateIfDeleted(me);
            IDBObjectStore.__invalidStateIfDeleted(me);
            if (newName === oldName) {
              return;
            }
            if (Object.hasOwn(me.objectStore.__indexes, newName) && !me.objectStore.__indexes[newName].__deleted && !me.objectStore.__indexes[newName].__pendingDelete) {
              throw createDOMException('ConstraintError', 'Index "' + newName + '" already exists on ' + me.objectStore.__currentName);
            }
            me.__name = newName;
            var objectStore = me.objectStore;
            delete objectStore.__indexes[oldName];
            objectStore.__indexes[newName] = me;
            objectStore.indexNames.splice(objectStore.indexNames.indexOf(oldName), 1, newName);
            var storeHandle = /** @type {import('./IDBTransaction.js').IDBTransactionFull} */objectStore.transaction.__storeHandles[objectStore.name];
            var oldIndexHandle = storeHandle.__indexHandles[oldName];
            oldIndexHandle.__name = newName; // Fix old references
            storeHandle.__indexHandles[newName] = oldIndexHandle; // Ensure new reference accessible
            me.__pendingName = oldName;
            var colInfoToPreserveArr = [['key', 'BLOB ' + (objectStore.autoIncrement ? 'UNIQUE, inc INTEGER PRIMARY KEY AUTOINCREMENT' : 'PRIMARY KEY')], ['value', 'BLOB']].concat(
            // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
            // @ts-ignore Has numeric indexes instead of iterator; needed under some TS versions
            _toConsumableArray(objectStore.indexNames).filter(function (indexName) {
              return indexName !== newName;
            }).map(function (indexName) {
              return [escapeIndexNameForSQL(indexName), 'BLOB'];
            }));
            me.__renameIndex(objectStore, oldName, newName, colInfoToPreserveArr, function (tx, success) {
              IDBIndexAlias.__updateIndexList(store, tx, function (store) {
                delete storeHandle.__pendingName;
                success(store);
              });
            });
          }
        }
      });
    }
    IDBIndex.prototype = IDBIndexAlias.prototype;

    // @ts-expect-error It's ok
    return new IDBIndex();
  };

  /**
   *
   * @param {IDBIndexFull} index
   * @param {string} [msg]
   * @throws {DOMException}
   * @returns {void}
   */
  IDBIndex.__invalidStateIfDeleted = function (index, msg) {
    if (index.__deleted || index.__pendingDelete || index.__pendingCreate && index.objectStore.transaction && index.objectStore.transaction.__errored) {
      throw createDOMException('InvalidStateError', msg || 'This index has been deleted');
    }
  };

  /**
   * Clones an IDBIndex instance for a different IDBObjectStore instance.
   * @param {IDBIndexFull} index
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @returns {IDBIndexFull}
   */
  IDBIndex.__clone = function (index, store) {
    var idx = IDBIndex.__createInstance(store, {
      columnName: index.name,
      keyPath: index.keyPath,
      optionalParams: {
        multiEntry: index.multiEntry,
        unique: index.unique
      }
    });
    /** @type {const} */
    ['__pendingCreate', '__pendingDelete', '__deleted', '__originalName'].forEach(function (p) {
      // @ts-expect-error Why is this type "never"?
      idx[p] = index[p];
    });
    return idx;
  };

  /**
   * Creates a new index on an object store.
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {IDBIndexFull} index
   * @returns {void}
   */
  IDBIndex.__createIndex = function (store, index) {
    var indexName = index.name;
    var storeName = store.__currentName;
    var idx = store.__indexes[indexName];
    index.__pendingCreate = true;

    // Add the index to the IDBObjectStore
    store.indexNames.push(indexName);
    store.__indexes[indexName] = index; // We add to indexes as needs to be available, e.g., if there is a subsequent deleteIndex call

    var indexHandle = store.__indexHandles[indexName];
    if (!indexHandle || index.__pendingDelete || index.__deleted || indexHandle.__pendingDelete || indexHandle.__deleted) {
      indexHandle = store.__indexHandles[indexName] = IDBIndex.__clone(index, store);
    }

    // Create the index in WebSQL
    var transaction = store.transaction;
    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    transaction.__addNonRequestToTransactionQueue(function createIndex(tx, args, success, failure) {
      var columnExists = idx && idx.__deleted; // This check must occur here rather than earlier as properties may not have been set yet otherwise

      /** @type {{[key: string]: boolean}} */
      var indexValues = Object.create(null);

      /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
      /**
       * @param {WebSQLTransaction} tx
       * @param {(Error & {code?: number})} err
       * @returns {void}
       */
      function error(tx, err) {
        failure(createDOMException('UnknownError', 'Could not create index "' + indexName + '"' + err.code + '::' + err.message, err));
      }
      /* c8 ignore stop -- see comment above */

      /**
       * @param {WebSQLTransaction} tx
       * @returns {void}
       */
      function applyIndex(tx) {
        // Update the object store's index list
        IDBIndex.__updateIndexList(store, tx, function () {
          // Add index entries for all existing records
          tx.executeSql('SELECT "key", "value" FROM ' + escapeStoreNameForSQL(storeName), [], function (tx, data) {
            if (CFG.DEBUG) {
              console.log('Adding existing ' + storeName + ' records to the ' + indexName + ' index');
            }
            addIndexEntry(0);

            /**
             * @param {Integer} i
             * @returns {void}
             */
            function addIndexEntry(i) {
              if (i < data.rows.length) {
                try {
                  var row = /** @type {{key: string, value: string}} */data.rows.item(i);
                  var value = decode(unescapeSQLiteResponse(row.value));
                  var indexKey = extractKeyValueDecodedFromValueUsingKeyPath(value, index.keyPath, index.multiEntry); // Todo: Do we need this stricter error checking?
                  if ('invalid' in indexKey && indexKey.invalid || 'failure' in indexKey && indexKey.failure) {
                    // Todo: Do we need invalid checks and should we instead treat these as being duplicates?
                    throw new Error('Go to catch; ignore bad indexKey');
                  }
                  var indexKeyStr = /** @type {string} */
                  _encode(indexKey.value, index.multiEntry);
                  if (index.unique) {
                    if (Object.hasOwn(indexValues, indexKeyStr)) {
                      indexValues = Object.create(null);
                      failure(createDOMException('ConstraintError', 'Duplicate values already exist within the store'));
                      return;
                    }
                    indexValues[indexKeyStr] = true;
                  }
                  tx.executeSql('UPDATE ' + escapeStoreNameForSQL(storeName) + ' SET ' + escapeIndexNameForSQL(indexName) + ' = ? WHERE "key" = ?', [escapeSQLiteStatement(indexKeyStr), row.key], function () {
                    addIndexEntry(i + 1);
                  }, /** @type {SqlErrorCallback} */error);
                } catch (err) {
                  // Not a valid value to insert into index, so just continue
                  addIndexEntry(i + 1);
                }
              } else {
                delete index.__pendingCreate;
                delete indexHandle.__pendingCreate;
                indexValues = Object.create(null);
                success(store);
              }
            }
          }, /** @type {SqlErrorCallback} */error);
        }, /** @type {SqlErrorCallback} */error);
      }
      var escapedStoreNameSQL = escapeStoreNameForSQL(storeName);
      var escapedIndexNameSQL = escapeIndexNameForSQL(indexName);

      /**
       * @param {WebSQLTransaction} tx
       * @returns {void}
       */
      function addIndexSQL(tx) {
        if (!CFG.useSQLiteIndexes) {
          applyIndex(tx);
          return;
        }
        tx.executeSql('CREATE INDEX IF NOT EXISTS "' +
        // The escaped index name must be unique among indexes in the whole database;
        //    so we prefix with store name; as prefixed, will also not conflict with
        //    index on `key`
        // Avoid quotes and separate with special escape sequence
        escapedStoreNameSQL.slice(1, -1) + '^5' + escapedIndexNameSQL.slice(1, -1) + '" ON ' + escapedStoreNameSQL + '(' + escapedIndexNameSQL + ')', [], applyIndex, /** @type {SqlErrorCallback} */error);
      }
      if (columnExists) {
        // For a previously existing index, just update the index entries in the existing column;
        //   no need to add SQLite index to it either as should already exist
        applyIndex(tx);
      } else {
        // For a new index, add a new column to the object store, then apply the index
        var sql = ['ALTER TABLE', escapedStoreNameSQL, 'ADD', escapedIndexNameSQL, 'BLOB'].join(' ');
        if (CFG.DEBUG) {
          console.log(sql);
        }
        tx.executeSql(sql, [], addIndexSQL, /** @type {SqlErrorCallback} */error);
      }
    });
  };

  /**
   * Deletes an index from an object store.
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {IDBIndexFull} index
   * @returns {void}
   */
  IDBIndex.__deleteIndex = function (store, index) {
    // Remove the index from the IDBObjectStore
    index.__pendingDelete = true;
    var indexHandle = store.__indexHandles[index.name];
    if (indexHandle) {
      indexHandle.__pendingDelete = true;
    }
    store.indexNames.splice(store.indexNames.indexOf(index.name), 1);

    // Remove the index in WebSQL
    var transaction = store.transaction;
    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    transaction.__addNonRequestToTransactionQueue(function deleteIndex(tx, args, success, failure) {
      /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
      /**
       * @param {WebSQLTransaction} tx
       * @param {(Error & {code?: number})} err
       * @returns {void}
       */
      function error(tx, err) {
        failure(createDOMException('UnknownError', 'Could not delete index "' + index.name + '"', err));
      }
      /* c8 ignore stop -- see comment above */

      /**
       * @returns {void}
       */
      function finishDeleteIndex() {
        // Update the object store's index list
        IDBIndex.__updateIndexList(store, tx, function (store) {
          delete index.__pendingDelete;
          index.__deleted = true;
          if (indexHandle) {
            indexHandle.__deleted = true;
            delete indexHandle.__pendingDelete;
          }
          success(store);
        }, /** @type {SqlErrorCallback} */error);
      }
      if (!CFG.useSQLiteIndexes) {
        finishDeleteIndex();
        return;
      }
      tx.executeSql('DROP INDEX IF EXISTS ' + sqlQuote(escapeStoreNameForSQL(store.name).slice(1, -1) + '^5' + escapeIndexNameForSQL(index.name).slice(1, -1)), [], finishDeleteIndex, /** @type {SqlErrorCallback} */error);
    });
  };

  /**
   * @typedef {{[key: string]: IDBIndexProperties}} IndexList
   */

  /**
   * Updates index list for the given object store.
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {WebSQLTransaction} tx
   * @param {(store: IDBObjectStore) => void} success
   * @param {SqlErrorCallback} [failure]
   * @returns {void}
   */
  IDBIndex.__updateIndexList = function (store, tx, success, failure) {
    /** @type {IndexList} **/
    var indexList = Object.create(null);
    for (var i = 0; i < store.indexNames.length; i++) {
      var idx = store.__indexes[store.indexNames[i]];
      indexList[idx.name] = {
        columnName: idx.name,
        keyPath: idx.keyPath,
        optionalParams: {
          unique: idx.unique,
          multiEntry: idx.multiEntry
        },
        deleted: Boolean(idx.__deleted)
      };
    }
    if (CFG.DEBUG) {
      console.log('Updating the index list for ' + store.__currentName, indexList);
    }
    tx.executeSql('UPDATE __sys__ SET "indexList" = ? WHERE "name" = ?', [JSON.stringify(indexList), escapeSQLiteStatement(store.__currentName)], function () {
      success(store);
    }, /** @type {SqlErrorCallback} */failure);
  };

  /**
   * @typedef {IDBValidKey|IDBKeyRange} Query
   */

  /**
   * Retrieves index data for the given key.
   * @param {Query} range
   * @param {"value"|"key"|"count"} opType
   * @param {boolean} nullDisallowed
   * @this {IDBIndexFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBIndex.prototype.__fetchIndexData = function (range, opType, nullDisallowed) {
    var me = this;
    IDBIndex.__invalidStateIfDeleted(me);
    IDBObjectStore.__invalidStateIfDeleted(me.objectStore);
    /* c8 ignore start -- Defensive: `IDBObjectStore.__invalidStateIfDeleted` just above already throws when `me.objectStore.__deleted` is true, so this identical check can never be reached. */
    if (me.objectStore.__deleted) {
      throw createDOMException('InvalidStateError', "This index's object store has been deleted");
    }
    /* c8 ignore stop -- see comment above */
    IDBTransaction.__assertActive(me.objectStore.transaction);
    if (nullDisallowed && isNullish(range)) {
      throw createDOMException('DataError', 'No key or range was specified');
    }
    var fetchArgs = buildFetchIndexDataSQL(nullDisallowed, me, range, opType, false);
    return /** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.objectStore.transaction.__addToTransactionQueue(function () {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      executeFetchIndexData.apply(void 0, _toConsumableArray(fetchArgs).concat(args));
    }, undefined, me);
  };

  /**
   * Opens a cursor over the given key range.
   * @this {IDBIndexFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBIndex.prototype.openCursor = function /* query, direction */
  () {
    var me = this;
    // eslint-disable-next-line prefer-rest-params -- API
    var _arguments = Array.prototype.slice.call(arguments),
      query = _arguments[0],
      direction = _arguments[1];
    var cursor = IDBCursorWithValue.__createInstance(query, direction, me.objectStore, me, escapeIndexNameForSQLKeyColumn(me.name), 'value');
    me.__objectStore.__cursors.push(cursor);
    return cursor.__request;
  };

  /**
   * Opens a cursor over the given key range.  The cursor only includes key values, not data.
   * @this {IDBIndexFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBIndex.prototype.openKeyCursor = function /* query, direction */
  () {
    var me = this;
    // eslint-disable-next-line prefer-rest-params -- API
    var _arguments2 = Array.prototype.slice.call(arguments),
      query = _arguments2[0],
      direction = _arguments2[1];
    var cursor = IDBCursor.__createInstance(query, direction, me.objectStore, me, escapeIndexNameForSQLKeyColumn(me.name), 'key');
    me.__objectStore.__cursors.push(cursor);
    return cursor.__request;
  };

  /**
   *
   * @param {Query} query
   * @throws {TypeError}
   * @this {IDBIndexFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBIndex.prototype.get = function (query) {
    if (!arguments.length) {
      // Per https://heycam.github.io/webidl/
      throw new TypeError('A parameter was missing for `IDBIndex.get`.');
    }
    return this.__fetchIndexData(query, 'value', true);
  };

  /**
   *
   * @param {Query} query
   * @throws {TypeError}
   * @this {IDBIndexFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBIndex.prototype.getKey = function (query) {
    if (!arguments.length) {
      // Per https://heycam.github.io/webidl/
      throw new TypeError('A parameter was missing for `IDBIndex.getKey`.');
    }
    return this.__fetchIndexData(query, 'key', true);
  };

  /**
   * @this {IDBIndexFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBIndex.prototype.getAll = function /* queryOrOptions, count */
  () {
    // eslint-disable-next-line prefer-rest-params -- API
    var _parseGetAllArgs = parseGetAllArgs(arguments),
      query = _parseGetAllArgs.query,
      count = _parseGetAllArgs.count,
      direction = _parseGetAllArgs.direction;
    return collectAll(this, query, count, direction, 'value');
  };

  /**
   * @this {IDBIndexFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBIndex.prototype.getAllKeys = function /* queryOrOptions, count */
  () {
    // eslint-disable-next-line prefer-rest-params -- API
    var _parseGetAllArgs2 = parseGetAllArgs(arguments),
      query = _parseGetAllArgs2.query,
      count = _parseGetAllArgs2.count,
      direction = _parseGetAllArgs2.direction;
    return collectAll(this, query, count, direction, 'key');
  };

  /**
   * @this {IDBIndexFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBIndex.prototype.getAllRecords = function /* options */
  () {
    // eslint-disable-next-line prefer-rest-params -- API
    var _parseGetAllRecordsAr = parseGetAllRecordsArgs(arguments),
      query = _parseGetAllRecordsAr.query,
      count = _parseGetAllRecordsAr.count,
      direction = _parseGetAllRecordsAr.direction;
    return collectAll(this, query, count, direction, 'record');
  };

  /**
   * @this {IDBIndexFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBIndex.prototype.count = function /* query */
  () {
    var me = this;
    // eslint-disable-next-line prefer-rest-params -- API
    var query = arguments[0];
    // With the exception of needing to check whether the index has been
    //  deleted, we could, for greater spec parity (if not accuracy),
    //  just call:
    //  `return me.__objectStore.count(query);`

    if (instanceOf(query, IDBKeyRange)) {
      // Todo: Do we need this block?
      // We don't need to add to cursors array since has the count parameter which won't cache
      return IDBCursorWithValue.__createInstance(query, 'next', me.objectStore, me, escapeIndexNameForSQLKeyColumn(me.name), 'value', true).__request;
    }
    return me.__fetchIndexData(query, 'count', false);
  };

  /**
   *
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {string} oldName
   * @param {string} newName
   * @param {string[][]} colInfoToPreserveArr
   * @param {null|((
   *   tx: WebSQLTransaction,
   *   success: ((store: IDBObjectStore) => void)
   * ) => void)} cb
   * @this {IDBIndexFull}
   * @returns {void}
   */
  IDBIndex.prototype.__renameIndex = function (store, oldName, newName) {
    var colInfoToPreserveArr = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
    var cb = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : null;
    var newNameType = 'BLOB';
    var storeName = store.__currentName;
    var escapedStoreNameSQL = escapeStoreNameForSQL(storeName);
    var escapedNewIndexNameSQL = escapeIndexNameForSQL(newName);
    var escapedTmpStoreNameSQL = sqlQuote('tmp_' + escapeStoreNameForSQL(storeName).slice(1, -1));
    var colNamesToPreserve = colInfoToPreserveArr.map(function (colInfo) {
      return colInfo[0];
    });
    var colInfoToPreserve = colInfoToPreserveArr.map(function (colInfo) {
      return colInfo.join(' ');
    });
    /* c8 ignore next -- Defensive: the sole caller always supplies a non-empty `colInfoToPreserveArr` (seeded with `key`/`value` column info), so the empty-array fallback is unreachable. */
    var listColInfoToPreserve = colInfoToPreserve.length ? colInfoToPreserve.join(', ') + ', ' : '';
    /* c8 ignore next -- Defensive: see comment above. */
    var listColsToPreserve = colNamesToPreserve.length ? colNamesToPreserve.join(', ') + ', ' : '';

    // We could adapt the approach at https://stackoverflow.com/a/8430746/271577
    //    to make the approach reusable without passing column names, but it is a bit fragile
    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    store.transaction.__addNonRequestToTransactionQueue(function renameIndex(tx, args, success, error) {
      /* c8 ignore start -- Defensive: only reached if one of the chained `CREATE TABLE`/`INSERT`/`DROP TABLE`/`ALTER TABLE` statements below fails, which is not reliably reproducible without mocking the SQL layer. */
      /**
       * @param {WebSQLTransaction} tx
       * @param {(Error & {code?: number})} err
       * @returns {void}
       */
      function sqlError(tx, err) {
        error(err);
      }
      /* c8 ignore stop -- see comment above */
      /**
       * @returns {void}
       */
      function finish() {
        if (cb) {
          cb(tx, success);
          return;
        }
        /* c8 ignore start -- Defensive: `__renameIndex`'s only caller (the `IDBIndex.prototype.name` setter) always supplies a `cb`, so this fallback is dead with the current call graph. */
        success();
      }
      /* c8 ignore stop -- see comment above */
      if (!CFG.useSQLiteIndexes) {
        finish();
        return;
      }
      // See https://www.sqlite.org/lang_altertable.html#otheralter
      // We don't query for indexes as we already have the info
      // This approach has the advantage of auto-deleting indexes via the DROP TABLE
      var sql = 'CREATE TABLE ' + escapedTmpStoreNameSQL + '(' + listColInfoToPreserve + escapedNewIndexNameSQL + ' ' + newNameType + ')';
      if (CFG.DEBUG) {
        console.log(sql);
      }
      tx.executeSql(sql, [], function () {
        var sql = 'INSERT INTO ' + escapedTmpStoreNameSQL + '(' + listColsToPreserve + escapedNewIndexNameSQL + ') SELECT ' + listColsToPreserve + escapeIndexNameForSQL(oldName) + ' FROM ' + escapedStoreNameSQL;
        if (CFG.DEBUG) {
          console.log(sql);
        }
        tx.executeSql(sql, [], function () {
          var sql = 'DROP TABLE ' + escapedStoreNameSQL;
          if (CFG.DEBUG) {
            console.log(sql);
          }
          tx.executeSql(sql, [], function () {
            var sql = 'ALTER TABLE ' + escapedTmpStoreNameSQL + ' RENAME TO ' + escapedStoreNameSQL;
            if (CFG.DEBUG) {
              console.log(sql);
            }
            tx.executeSql(sql, [], function (tx) {
              var indexCreations = colNamesToPreserve.slice(2) // Doing `key` separately and no need for index on `value`
              .map(function (escapedIndexNameSQL) {
                return new SyncPromise(function (resolve, reject) {
                  var escapedIndexToRecreate = sqlQuote(escapedStoreNameSQL.slice(1, -1) + '^5' + escapedIndexNameSQL.slice(1, -1));
                  // const sql = 'DROP INDEX IF EXISTS ' + escapedIndexToRecreate;
                  // if (CFG.DEBUG) { console.log(sql); }
                  // tx.executeSql(sql, [], function () {
                  var sql = 'CREATE INDEX ' + escapedIndexToRecreate + ' ON ' + escapedStoreNameSQL + '(' + escapedIndexNameSQL + ')';
                  /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG`. */
                  if (CFG.DEBUG) {
                    console.log(sql);
                  }
                  tx.executeSql(sql, [], resolve, /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
                  /** @type {SqlErrorCallback} */
                  function (tx, err) {
                    reject(err);
                  }
                  /* c8 ignore stop -- see comment above */);
                  // }, function (tx, err) {
                  //    reject(err);
                  // });
                });
              });
              indexCreations.push(new SyncPromise(function (resolve, reject) {
                var escapedIndexToRecreate = sqlQuote('sk_' + escapedStoreNameSQL.slice(1, -1));
                // Chrome erring here if not dropped first; Node does not
                var sql = 'DROP INDEX IF EXISTS ' + escapedIndexToRecreate;
                if (CFG.DEBUG) {
                  console.log(sql);
                }
                tx.executeSql(sql, [], function () {
                  var sql = 'CREATE INDEX ' + escapedIndexToRecreate + ' ON ' + escapedStoreNameSQL + '("key")';
                  if (CFG.DEBUG) {
                    console.log(sql);
                  }
                  tx.executeSql(sql, [], resolve, /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
                  /** @type {SqlErrorCallback} */
                  function (tx, err) {
                    reject(err);
                  }
                  /* c8 ignore stop -- see comment above */);
                }, /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
                /** @type {SqlErrorCallback} */
                function (tx, err) {
                  reject(err);
                }
                /* c8 ignore stop -- see comment above */);
              }));
              SyncPromise.all(indexCreations).then(finish).catch(/** @type {(reason: unknown) => PromiseLike<never>} */
              error).catch(function (err) {
                /* c8 ignore start -- Defensive: only reached if `finish` or the outer `error` callback itself throws; not reliably reproducible. */
                console.log('Index rename error');
                throw err;
                /* c8 ignore stop -- see comment above */
              });
            }, /** @type {SqlErrorCallback} */sqlError);
          }, /** @type {SqlErrorCallback} */sqlError);
        }, /** @type {SqlErrorCallback} */sqlError);
      }, /** @type {SqlErrorCallback} */sqlError);
    });
  };

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  Object.defineProperty(IDBIndex, Symbol.hasInstance, {
    /**
     * @param {unknown} obj
     * @returns {boolean}
     */
    value: function value(obj) {
      return isObj(obj) && 'openCursor' in obj && typeof obj.openCursor === 'function' && 'multiEntry' in obj && typeof obj.multiEntry === 'boolean';
    }
  });
  defineReadonlyOuterInterface(IDBIndex.prototype, readonlyProperties$3);
  defineOuterInterface(IDBIndex.prototype, ['name']);
  setOperationNames(IDBIndex.prototype);
  IDBIndex.prototype[Symbol.toStringTag] = 'IDBIndexPrototype';
  Object.defineProperty(IDBIndex, 'prototype', {
    writable: false
  });
  /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

  /**
   * @param {boolean} unboundedDisallowed
   * @param {IDBIndexFull} index
   * @param {boolean} hasKey
   * @param {import('./Key.js').Value|import('./Key.js').Key} range
   * @param {"value"|"key"|"count"} opType
   * @param {boolean} multiChecks
   * @param {string[]} sql
   * @param {string[]} sqlValues
   * @param {WebSQLTransaction} tx
   * @param {null|undefined} args
   * @param {(
   *   result: number|undefined|[]|import('./Key.js').Value|import('./Key.js').Value[]
   * ) => void} success
   * @param {(tx: WebSQLTransaction, err: (Error & {code?: number})) => void} error
   * @returns {void}
   */
  function executeFetchIndexData(unboundedDisallowed, index, hasKey, range, opType, multiChecks, sql, sqlValues, tx, args, success, error) {
    if (unboundedDisallowed) {
      sql.push('LIMIT', '1');
    }
    var isCount = opType === 'count';
    if (CFG.DEBUG) {
      console.log('Trying to fetch data for Index', sql.join(' '), sqlValues);
    }
    tx.executeSql(sql.join(' '), sqlValues, function (tx, data) {
      var records = [];
      var recordCount = 0;
      var decode$1 = isCount ? function () {/* */} : opType === 'key'
      // eslint-disable-next-line @stylistic/operator-linebreak -- JSDoc
      ?
      /**
       * @param {{
       *   key: string
       * }} record
       * @returns {import('./Key.js').ValueType|undefined}
       */
      function (record) {
        // Key.convertValueToKey(record.key); // Already validated before storage
        return _decode(unescapeSQLiteResponse(record.key));
      }
      // eslint-disable-next-line @stylistic/operator-linebreak -- JSDoc
      :
      /**
       * @param {{
       *   value: string
       * }} record
       * @returns {import('./Key.js').Value}
       */
      function (record) {
        // when opType is value
        return decode(unescapeSQLiteResponse(record.value));
      };
      try {
        if (index.multiEntry) {
          var escapedIndexNameForKeyCol = escapeIndexNameForSQLKeyColumn(index.name);
          var encodedKey = _encode(range, index.multiEntry);
          var _loop = function _loop() {
              var row = /** @type {{key: string, value: string, [k: string]: string}} */data.rows.item(i);
              var rowKey = /** @type {import('./Key.js').ValueTypeArray} */
              _decode(row[escapedIndexNameForKeyCol]);
              var record;
              if (hasKey && (multiChecks && /** @type {import('./Key.js').ValueType[]} */range.some(
              /**
               * @param {import('./Key.js').ValueType} check
               * @returns {boolean}
               */
              function (check) {
                return rowKey.includes(check);
              }) ||
              // More precise than our SQL
              isMultiEntryMatch(
              // Added `JSON.stringify` as was having problems with
              //        `JSON.stringify` encoding added to nested
              //        array keys
              JSON.stringify(encodedKey).slice(1, -1), row[escapedIndexNameForKeyCol]))) {
                recordCount++;
                record = row;
              } else if (!hasKey && !multiChecks) {
                if (rowKey !== undefined) {
                  recordCount += Array.isArray(rowKey) ? rowKey.length : 1;
                  record = row;
                }
              }
              /* c8 ignore start -- Defensive: the SQL `LIKE` clause is a coarse pre-filter and this precise re-check in JS is meant to catch its false positives, but the encoding's per-character dash-prefix plus trailing-space delimiter (see `Key.js` string encoding) and fixed-length number encoding prevent one encoded value from ever being a spurious substring of another, so a `LIKE` hit always also passes this check in practice. */
              if (!record) {
                return 0; // continue
              }
              /* c8 ignore stop -- see comment above */

              records.push(decode$1(record));
              if (unboundedDisallowed) {
                return 1; // break
              }
            },
            _ret;
          for (var i = 0; i < data.rows.length; i++) {
            _ret = _loop();
            if (_ret === 0) continue;
            if (_ret === 1) break;
          }
        } else {
          for (var _i = 0; _i < data.rows.length; _i++) {
            var record = /** @type {{key: string, value: string}} */data.rows.item(_i);
            if (record) {
              records.push(decode$1(record));
            }
          }
          recordCount = records.length;
        }
      } catch (e) {
        if (CFG.DEBUG) {
          console.log(e);
        }
        error(tx, createDOMException('UnknownError', 'Stored value could not be decoded.'));
        return;
      }
      if (isCount) {
        success(recordCount);
      } else if (recordCount === 0) {
        // `unboundedDisallowed` is always `true` here: this function is only reached (for
        //   non-`count` `opType`s) via `get`/`getKey`, which always pass `nullDisallowed: true`
        //   through as `unboundedDisallowed`. `getAll`/`getAllKeys`/`getAllRecords` use a
        //   different (cursor-based) code path, so the `unboundedDisallowed`-`false` case
        //   (returning `[]` here) is unreachable given current callers.
        /* c8 ignore next -- see comment above */
        success(unboundedDisallowed ? undefined : []);
      } else {
        // `unboundedDisallowed` is always `true` here; see comment above.
        /* c8 ignore next -- see comment above */
        success(unboundedDisallowed ? records[0] : records);
      }
    }, /** @type {SqlErrorCallback} */error);
  }

  /**
   * @param {boolean} nullDisallowed
   * @param {IDBIndexFull} index
   * @param {import('./Key.js').Value|import('./Key.js').Key} range
   * @param {"value"|"key"|"count"} opType
   * @param {boolean} multiChecks
   * @returns {[
   *   nullDisallowed: boolean,
   *   index: IDBIndexFull,
   *   hasRange: boolean,
   *   range: import('./Key.js').Value|import('./Key.js').Key,
   *   opType: "value"|"key"|"count",
   *   multiChecks: boolean,
   *   sql: string[],
   *   sqlValues: string[]
   * ]}
   */
  function buildFetchIndexDataSQL(nullDisallowed, index, range, opType, multiChecks) {
    var hasRange = nullDisallowed || !isNullish(range);
    var col = opType === 'count' ? 'key' : opType; // It doesn't matter which column we use for 'count' as long as it is valid
    var sql = ['SELECT', sqlQuote(col) + (index.multiEntry ? ', ' + escapeIndexNameForSQL(index.name) : ''), 'FROM', escapeStoreNameForSQL(index.objectStore.__currentName), 'WHERE', escapeIndexNameForSQL(index.name), 'NOT NULL'];

    /** @type {string[]} */
    var sqlValues = [];
    if (hasRange) {
      if (multiChecks) {
        sql.push('AND (');
        /** @type {import('./Key.js').KeyPathArray} */
        range.forEach(function (innerKey, i) {
          if (i > 0) {
            sql.push('OR');
          }
          sql.push(escapeIndexNameForSQL(index.name), "LIKE ? ESCAPE '^' ");
          sqlValues.push('%' + sqlLIKEEscape(/** @type {string} */_encode(innerKey, index.multiEntry)) + '%');
        });
        sql.push(')');
      } else if (index.multiEntry) {
        sql.push('AND', escapeIndexNameForSQL(index.name), "LIKE ? ESCAPE '^'");
        if (Array.isArray(range)) {
          // Todo: For nesting deeper than one level, we probably need to
          //         run `JSON.stringify` again
          sqlValues.push('%' + sqlLIKEEscape(JSON.stringify(/** @type {string} */_encode(range, index.multiEntry)).slice(1, -1)) + '%');
        } else {
          sqlValues.push('%' + sqlLIKEEscape(/** @type {string} */_encode(range, index.multiEntry)) + '%');
        }
      } else {
        var convertedRange = convertValueToKeyRange(range, nullDisallowed);
        setSQLForKeyRange(convertedRange, escapeIndexNameForSQL(index.name), sql, sqlValues, true, false);
      }
    }
    return [nullDisallowed, index, hasRange, range, opType, multiChecks, sql, sqlValues];
  }

  var readonlyProperties$2 = ['keyPath', 'indexNames', 'transaction', 'autoIncrement'];

  /**
   * @typedef {number} Integer
   */

  /**
   * @typedef {import('websql-configurable/lib/websql/WebSQLTransaction.js').default} WebSQLTransaction
   */

  /**
   * IndexedDB Object Store.
   * @see https://dvcs.w3.org/hg/IndexedDB/raw-file/tip/Overview.html#idl-def-IDBObjectStore
   * @class
   * @throws {TypeError}
   */
  function IDBObjectStore() {
    throw new TypeError('Illegal constructor');
  }
  var IDBObjectStoreAlias = IDBObjectStore;

  /**
   * @typedef {IDBObjectStore & {
   *   name: string,
   *   keyPath: import('./Key.js').KeyPath,
   *   transaction?: import('./IDBTransaction.js').IDBTransactionFull|null,
   *   indexNames: import('./DOMStringList.js').DOMStringListFull,
   *   autoIncrement: boolean,
   *   __autoIncrement: boolean,
   *   __indexes: {[key: string]: import('./IDBIndex.js').IDBIndexFull},
   *   __indexHandles: {[key: string]: import('./IDBIndex.js').IDBIndexFull},
   *   __indexNames: import('./DOMStringList.js').DOMStringListFull,
   *   __oldIndexNames: import('./DOMStringList.js').DOMStringListFull,
   *   __transaction?: import('./IDBTransaction.js').IDBTransactionFull|null,
   *   __name: string,
   *   __keyPath: import('./Key.js').KeyPath,
   *   __originalName: string,
   *   __currentName: string,
   *   __pendingName?: string,
   *   __pendingDelete?: boolean,
   *   __pendingCreate?: boolean,
   *   __deleted?: boolean,
   *   __cursors: (
   *     import('./IDBCursor.js').IDBCursorFull|
   *     import('./IDBCursor.js').IDBCursorWithValueFull
   *   )[],
   *   __idbdb: import('./IDBDatabase.js').IDBDatabaseFull,
   *   __validateKeyAndValueAndCloneValue: (
   *     value: import('./Key.js').Value,
   *     key: import('./Key.js').Key|undefined,
   *     cursorUpdate: boolean
   *   ) => KeyValueArray,
   *   __deriveKey: (
   *     tx: WebSQLTransaction,
   *     value: import('./Key.js').Value,
   *     key: import('./Key.js').Key|undefined,
   *     success: (key: import('./Key.js').Value, cn?: Integer) => void,
   *     failCb: import('./Key.js').SQLFailureCallback
   *   ) => void,
   *   __checkIndexConstraints: (
   *     tx: WebSQLTransaction,
   *     value: import('./Key.js').Value,
   *     excludeKey: import('./Key.js').Key|Integer|undefined
   *   ) => SyncPromise,
   *   __insertData: (
   *     tx: WebSQLTransaction,
   *     encoded: string,
   *     value: import('./Key.js').Value,
   *     clonedKeyOrCurrentNumber: import('./Key.js').Key|Integer,
   *     oldCn: Integer|undefined,
   *     success: (clonedKeyOrCurrentNumber: import('./Key.js').Key|Integer) => void,
   *     error: (err: Error|DOMException) => void,
   *     storedKey?: string
   *   ) => SyncPromise,
   *   __overwrite: (
   *     tx: WebSQLTransaction,
   *     key: import('./Key.js').Key,
   *     cb: (tx: WebSQLTransaction) => void,
   *     error: (err: (Error & {code?: number})) => void,
   *     storedKey?: string
   *   ) => void,
   *   __get: (
   *     query: import('./IDBIndex.js').Query,
   *     getKey?: boolean,
   *     getAll?: boolean,
   *     count?: Integer
   *   ) => import('./IDBRequest.js').IDBRequestFull,
   * }} IDBObjectStoreFull
   */

  /**
   *
   * @param {import('./IDBDatabase.js').IDBObjectStoreProperties} storeProperties
   * @param {import('./IDBTransaction.js').IDBTransactionFull|null} [transaction]
   * @returns {IDBObjectStoreFull}
   */
  IDBObjectStore.__createInstance = function (storeProperties, transaction) {
    /**
     * @class
     * @this {IDBObjectStoreFull}
     */
    function IDBObjectStore() {
      var me = this;
      // @ts-expect-error It's ok
      me[Symbol.toStringTag] = 'IDBObjectStore';
      defineReadonlyProperties(this, readonlyProperties$2);
      me.__name = me.__originalName = storeProperties.name;
      me.__keyPath = Array.isArray(storeProperties.keyPath) ? storeProperties.keyPath.slice() : storeProperties.keyPath;
      me.__transaction = transaction;
      me.__idbdb = storeProperties.idbdb;
      me.__cursors = storeProperties.cursors || [];

      // autoInc is numeric (0/1) on WinPhone
      me.__autoIncrement = Boolean(storeProperties.autoInc);
      me.__indexes = Object.create(null);
      me.__indexHandles = Object.create(null);
      me.__indexNames = DOMStringList.__createInstance();
      var indexList = storeProperties.indexList;
      var indexNames = Object.keys(indexList);
      for (var _i = 0, _indexNames = indexNames; _i < _indexNames.length; _i++) {
        var indexName = _indexNames[_i];
        var index = IDBIndex.__createInstance(me, indexList[indexName]);
        me.__indexes[index.name] = index;
        if (!index.__deleted) {
          me.indexNames.push(index.name);
        }
      }
      me.__oldIndexNames = me.indexNames.clone();
      Object.defineProperties(this, {
        __currentName: {
          get: function get() {
            return '__pendingName' in this ? this.__pendingName : this.name;
          }
        },
        name: {
          enumerable: false,
          configurable: false,
          /**
           * @this {IDBObjectStoreFull}
           * @returns {string}
           */
          get: function get() {
            return this.__name;
          },
          /**
           * @param {string} name
           * @this {IDBObjectStoreFull}
           * @returns {void}
           */
          set: function set(name) {
            var me = this;
            name = convertToDOMString(name);
            var oldName = me.name;
            IDBObjectStoreAlias.__invalidStateIfDeleted(me);
            IDBTransaction.__assertVersionChange(me.transaction);
            IDBTransaction.__assertActive(me.transaction);
            if (oldName === name) {
              return;
            }
            if (Object.hasOwn(me.__idbdb.__objectStores, name) && !me.__idbdb.__objectStores[name].__pendingDelete) {
              throw createDOMException('ConstraintError', 'Object store "' + name + '" already exists in ' + me.__idbdb.name);
            }
            me.__name = name;
            var oldStore = me.__idbdb.__objectStores[oldName];
            oldStore.__name = name; // Fix old references
            me.__idbdb.__objectStores[name] = oldStore; // Ensure new reference accessible
            delete me.__idbdb.__objectStores[oldName]; // Ensure won't be found

            me.__idbdb.objectStoreNames.splice(me.__idbdb.objectStoreNames.indexOf(oldName), 1, name);
            var oldHandle = /** @type {IDBObjectStoreFull} */
            /** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.transaction.__storeHandles[oldName];
            oldHandle.__name = name; // Fix old references
            /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
            me.transaction.__storeHandles[name] = oldHandle; // Ensure new reference accessible

            me.__pendingName = oldName;
            var sql = 'UPDATE __sys__ SET "name" = ? WHERE "name" = ?';
            var sqlValues = [escapeSQLiteStatement(name), escapeSQLiteStatement(oldName)];
            if (CFG.DEBUG) {
              console.log(sql, sqlValues);
            }
            /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
            me.transaction.__addNonRequestToTransactionQueue(function objectStoreClear(tx, args, success, error) {
              tx.executeSql(sql, sqlValues, function (tx) {
                // This SQL preserves indexes per https://www.sqlite.org/lang_altertable.html
                var sql = 'ALTER TABLE ' + escapeStoreNameForSQL(oldName) + ' RENAME TO ' + escapeStoreNameForSQL(name);
                /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG` while renaming a store. */
                if (CFG.DEBUG) {
                  console.log(sql);
                }
                tx.executeSql(sql, [], function () {
                  delete me.__pendingName;
                  success();
                });
              }, function (tx, err) {
                /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
                error(err);
                return false;
                /* c8 ignore stop -- see comment above */
              });
            });
          }
        }
      });
    }
    IDBObjectStore.prototype = IDBObjectStoreAlias.prototype;

    // @ts-expect-error It's ok
    return new IDBObjectStore();
  };

  /**
   * Clones an IDBObjectStore instance for a different IDBTransaction instance.
   * @param {IDBObjectStoreFull} store
   * @param {import('./IDBTransaction.js').IDBTransactionFull} transaction
   * @returns {IDBObjectStoreFull}
   */
  IDBObjectStore.__clone = function (store, transaction) {
    var newStore = IDBObjectStore.__createInstance({
      name: store.__currentName,
      keyPath: Array.isArray(store.keyPath) ? store.keyPath.slice() : store.keyPath,
      autoInc: store.autoIncrement,
      indexList: Object.create(null),
      idbdb: store.__idbdb,
      cursors: store.__cursors
    }, transaction);

    /** @type {const} */
    ['__indexes', '__indexNames', '__oldIndexNames', '__deleted', '__pendingDelete', '__pendingCreate', '__originalName'].forEach(function (p) {
      // @ts-expect-error It's ok
      newStore[p] = store[p];
    });
    return newStore;
  };

  /**
   *
   * @param {IDBObjectStoreFull|import('./IDBIndex.js').IDBIndexFull} store
   * @param {string} [msg]
   * @throws {DOMException}
   * @returns {void}
   */
  IDBObjectStore.__invalidStateIfDeleted = function (store, msg) {
    if (store.__deleted || store.__pendingDelete || store.__pendingCreate && 'transaction' in store && store.transaction && store.transaction.__errored) {
      throw createDOMException('InvalidStateError', msg || 'This store has been deleted');
    }
  };

  /**
   * Creates a new object store in the database.
   * @param {import('./IDBDatabase.js').IDBDatabaseFull} db
   * @param {IDBObjectStoreFull} store
   * @returns {IDBObjectStore}
   */
  IDBObjectStore.__createObjectStore = function (db, store) {
    // Add the object store to the IDBDatabase
    var storeName = store.__currentName;
    store.__pendingCreate = true;
    db.__objectStores[storeName] = store;
    db.objectStoreNames.push(storeName);

    // Add the object store to WebSQL
    var transaction = /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    db.__versionTransaction;
    var storeHandles = transaction.__storeHandles;
    if (!Object.hasOwn(storeHandles, storeName) ||
    // These latter conditions are to allow store
    //   recreation to create new clone object
    storeHandles[storeName].__pendingDelete || storeHandles[storeName].__deleted) {
      storeHandles[storeName] = IDBObjectStore.__clone(store, transaction);
    }
    transaction.__addNonRequestToTransactionQueue(function createObjectStore(tx, args, success, failure) {
      /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
      /**
       * @param {WebSQLTransaction} tx
       * @param {(Error & {code?: number})} [err]
       * @returns {boolean}
       */
      function error(tx, err) {
        if (CFG.DEBUG) {
          console.log(err);
        }
        failure(createDOMException('UnknownError', 'Could not create object store "' + storeName + '"', err));
        return false;
      }
      /* c8 ignore stop -- see comment above */

      var escapedStoreNameSQL = escapeStoreNameForSQL(storeName);
      // key INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE
      var sql = ['CREATE TABLE', escapedStoreNameSQL, '(key BLOB', store.autoIncrement ? 'UNIQUE, inc INTEGER PRIMARY KEY AUTOINCREMENT' : 'PRIMARY KEY', ', value BLOB)'].join(' ');
      if (CFG.DEBUG) {
        console.log(sql);
      }
      tx.executeSql(sql, [], function (tx) {
        /**
         * @returns {void}
         */
        function insertStoreInfo() {
          var encodedKeyPath = JSON.stringify(store.keyPath);
          tx.executeSql('INSERT INTO __sys__ VALUES (?,?,?,?,?)', [escapeSQLiteStatement(storeName), encodedKeyPath,
          // For why converting here, see comment and following
          //  discussion at:
          //  https://github.com/indexeddbshim/IndexedDBShim/issues/313#issuecomment-590086778
          Number(store.autoIncrement), '{}', 1], function () {
            delete store.__pendingCreate;
            delete store.__deleted;
            success(store);
          }, error);
        }
        if (!CFG.useSQLiteIndexes) {
          insertStoreInfo();
          return;
        }
        tx.executeSql('CREATE INDEX IF NOT EXISTS ' + sqlQuote('sk_' + escapedStoreNameSQL.slice(1, -1)) + ' ON ' + escapedStoreNameSQL + '("key")', [], insertStoreInfo, error);
      }, error);
    });
    return storeHandles[storeName];
  };

  /**
   * Deletes an object store from the database.
   * @param {import('./IDBDatabase.js').IDBDatabaseFull} db
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @returns {void}
   */
  IDBObjectStore.__deleteObjectStore = function (db, store) {
    // Remove the object store from the IDBDatabase
    store.__pendingDelete = true;
    // We don't delete the other index holders in case need reversion
    store.__indexNames = DOMStringList.__createInstance();
    db.objectStoreNames.splice(db.objectStoreNames.indexOf(store.__currentName), 1);
    var transaction = /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    db.__versionTransaction;
    var storeHandle = transaction.__storeHandles[store.__currentName];
    if (storeHandle) {
      storeHandle.__indexNames = DOMStringList.__createInstance();
      storeHandle.__pendingDelete = true;
    }

    // Remove the object store from WebSQL
    transaction.__addNonRequestToTransactionQueue(function deleteObjectStore(tx, args, success, failure) {
      /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
      /**
       * @param {WebSQLTransaction} tx
       * @param {(Error & {code?: number})} [err]
       * @returns {boolean}
       */
      function error(tx, err) {
        if (CFG.DEBUG) {
          console.log(err);
        }
        failure(createDOMException('UnknownError', 'Could not delete ObjectStore', err));
        return false;
      }
      /* c8 ignore stop -- see comment above */

      tx.executeSql('SELECT "name" FROM __sys__ WHERE "name" = ?', [escapeSQLiteStatement(store.__currentName)], function (tx, data) {
        if (data.rows.length > 0) {
          tx.executeSql('DROP TABLE ' + escapeStoreNameForSQL(store.__currentName), [], function () {
            tx.executeSql('DELETE FROM __sys__ WHERE "name" = ?', [escapeSQLiteStatement(store.__currentName)], function () {
              delete store.__pendingDelete;
              store.__deleted = true;
              if (storeHandle) {
                delete storeHandle.__pendingDelete;
                storeHandle.__deleted = true;
              }
              success();
            }, error);
          }, error);
        }
      });
    });
  };

  /**
   * @typedef {[import('./Key.js').Key|undefined, import('./Key.js').Value]} KeyValueArray
   */

  // Todo: Although we may end up needing to do cloning genuinely asynchronously (for Blobs and FileLists),
  //   and we'll want to ensure the queue starts up synchronously, we nevertheless do the cloning
  //   before entering the queue and its callback since the encoding we do is preceded by validation
  //   which we must do synchronously anyways. If we reimplement Blobs and FileLists asynchronously,
  //   we can detect these types (though validating synchronously as possible) and once entering the
  //   queue callback, ensure they load before triggering success or failure (perhaps by returning and
  //   a `SyncPromise` from the `Sca.clone` operation and later detecting and ensuring it is resolved
  //   before continuing).
  /**
   * Determines whether the given inline or out-of-line key is valid,
   *   according to the object store's schema.
   * @param {import('./Key.js').Value} value Used for inline keys
   * @param {import('./Key.js').Key|undefined} key Used for out-of-line keys
   * @param {boolean} cursorUpdate
   * @throws {DOMException}
   * @this {IDBObjectStoreFull}
   * @returns {KeyValueArray}
   */
  IDBObjectStore.prototype.__validateKeyAndValueAndCloneValue = function (value, key, cursorUpdate) {
    var me = this;
    if (me.keyPath !== null) {
      if (key !== undefined) {
        throw createDOMException('DataError', 'The object store uses in-line keys and the key parameter was provided');
      }
      // Todo Binary: Avoid blobs loading async to ensure cloning (and errors therein)
      //   occurs sync; then can make cloning and this method without callbacks (except where ok
      //   to be async)
      var _clonedValue = cloneWithInactiveTransaction(/** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.transaction, value);
      var extractedKey = extractKeyValueDecodedFromValueUsingKeyPath(_clonedValue, me.keyPath); // May throw so "rethrow"
      if ('invalid' in extractedKey && extractedKey.invalid) {
        throw createDOMException('DataError', 'KeyPath was specified, but key was invalid.');
      }
      if ('failure' in extractedKey && extractedKey.failure) {
        if (!cursorUpdate) {
          if (!me.autoIncrement) {
            throw createDOMException('DataError', 'Could not evaluate a key from keyPath and there is no key generator');
          }
          // Todo: Could the keyPath not be an array?
          if (!checkKeyCouldBeInjectedIntoValue(_clonedValue, /** @type {string} */me.keyPath)) {
            throw createDOMException('DataError', 'A key could not be injected into a value');
          }
          // A key will be generated
          return [undefined, _clonedValue];
        }
        throw createDOMException('DataError', 'Could not evaluate a key from keyPath');
      }
      // An `IDBCursor.update` call will also throw if not equal to the cursor’s effective key
      return [(/** @type {import('./Key.js').Key} */extractedKey.value), _clonedValue];
    }
    if (key === undefined) {
      if (!me.autoIncrement) {
        throw createDOMException('DataError', 'The object store uses out-of-line keys and has no key generator and the key parameter was not provided.');
      }
      // A key will be generated
    } else {
      convertValueToKeyRethrowingAndIfInvalid(key);
    }
    var clonedValue = cloneWithInactiveTransaction(/** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.transaction, value);
    return [key, clonedValue];
  };

  /**
   * From the store properties and object, extracts the value for the key in
   *   the object store
   * If the table has auto increment, get the current number (unless it has
   *   a keyPath leading to a valid but non-numeric or < 1 key).
   * @param {WebSQLTransaction} tx
   * @param {import('./Key.js').Value} value
   * @param {import('./Key.js').Key|undefined} key
   * @param {(key: import('./Key.js').Value, cn?: Integer) => void} success
   * @param {import('./Key.js').SQLFailureCallback} failCb
   * @this {IDBObjectStoreFull}
   * @returns {void}
   */
  IDBObjectStore.prototype.__deriveKey = function (tx, value, key, success, failCb) {
    var me = this;

    // Only run if cloning is needed
    /**
     * @param {Integer} [oldCn]
     * @returns {void}
     */
    function keyCloneThenSuccess(oldCn) {
      // We want to return the original key, so we don't need to accept an argument here
      encode(key, function (encodedKey) {
        success(decode(encodedKey), oldCn);
      });
    }
    if (me.autoIncrement) {
      // If auto-increment and no valid primaryKey found on the keyPath, get and set the new value, and use
      if (key === undefined) {
        generateKeyForStore(tx, me, function (failure, key, oldCn) {
          if (failure) {
            failCb(createDOMException('ConstraintError', 'The key generator\'s current number has reached the maximum safe integer limit'));
            return;
          }
          if (me.keyPath !== null) {
            // Should not throw now as checked earlier
            // Todo: Could this not be an array here?
            injectKeyIntoValueUsingKeyPath(/** @type {{[key: string]: import('./Key.js').Value}} */value, /** @type {import('./Key.js').Key} */key, /** @type {string} */me.keyPath);
          }
          success(key, oldCn);
        }, failCb);
      } else {
        possiblyUpdateKeyGenerator(tx, me, key, keyCloneThenSuccess, failCb);
      }
      // Not auto-increment
    } else {
      keyCloneThenSuccess();
    }
  };

  /**
   * Validates `value`'s unique index entries against the table's *current*
   *   state without mutating anything -- used by `__storingRecordObjectStore`
   *   to check a `put()`'s constraints *before* `__overwrite` deletes the
   *   existing row for that key, so a rejected `put()` can't end up losing
   *   the record it was trying to replace (see
   *   `idbobjectstore-put-unique-index-constraint-is-atomic.any.js`).
   *   `excludeKey`, when given, treats a conflicting record as a non-conflict
   *   if it's the very record being overwritten (its own current entry would
   *   otherwise self-conflict on every no-op `put()` of an unchanged value).
   *   `__insertData` below still runs its own (now redundant, but harmless --
   *   the old row is gone by then) equivalent check as its first step; this
   *   isn't merged into it because `__insertData` also performs the actual
   *   `INSERT`, which cannot safely run before `__overwrite`'s `DELETE` when
   *   overwriting an existing key.
   * @param {WebSQLTransaction} tx
   * @param {import('./Key.js').Value} value
   * @param {import('./Key.js').Key|Integer|undefined} excludeKey
   * @this {IDBObjectStoreFull}
   * @returns {SyncPromise}
   */
  IDBObjectStore.prototype.__checkIndexConstraints = function (tx, value, excludeKey) {
    var me = this;
    var indexPromises = Object.keys(me.__indexes).map(function (indexName) {
      return new SyncPromise(function (resolve, reject) {
        var index = me.__indexes[indexName];
        if (index.__pendingCreate || index.__deleted || !index.unique) {
          resolve(undefined);
          return;
        }
        /**
         * @type {import('./Key.js').KeyValueObject|
         *   import('./Key.js').KeyPathEvaluateValue}
         */
        var indexKey;
        try {
          indexKey = extractKeyValueDecodedFromValueUsingKeyPath(value, index.keyPath, index.multiEntry);
          if ('invalid' in indexKey && indexKey.invalid || 'failure' in indexKey && indexKey.failure) {
            throw new Error('Go to catch');
          }
        } catch (err) {
          resolve(undefined);
          return;
        }
        var indexKeyValue = indexKey.value;
        /* c8 ignore start -- Defensive: unreachable given the current `Key.js` implementation, where a keyPath evaluation that would resolve to `undefined` always instead reports `invalid`/`failure` (caught above, causing an earlier `return`) rather than succeeding with an `undefined` value. */
        if (indexKeyValue === undefined) {
          resolve(undefined);
          return;
        }
        /* c8 ignore stop -- see comment above */
        var multiCheck = index.multiEntry && Array.isArray(indexKeyValue);
        var fetchArgs = buildFetchIndexDataSQL(true, index, indexKeyValue, 'key', multiCheck);
        executeFetchIndexData.apply(void 0, _toConsumableArray(fetchArgs).concat([tx, null, function success(key) {
          if (key === undefined || excludeKey !== undefined && cmp(/** @type {import('./Key.js').Key} */key, excludeKey) === 0) {
            resolve(undefined);
            return;
          }
          reject(createDOMException('ConstraintError', 'Index already contains a record equal to ' + (multiCheck ? 'one of the subkeys of' : '') + '`indexKey`'));
        }, reject]));
      });
    });
    return SyncPromise.all(indexPromises);
  };

  /**
   *
   * @param {WebSQLTransaction} tx
   * @param {string} encoded
   * @param {import('./Key.js').Value} value
   * @param {import('./Key.js').Key|Integer} clonedKeyOrCurrentNumber
   * @param {Integer|undefined} oldCn
   * @param {(
   *   clonedKeyOrCurrentNumber: import('./Key.js').Key|Integer
   * ) => void} success
   * @param {(err: Error|DOMException) => void} error
   * @param {string} [storedKey] The key as SQLite stores it, to bind in place
   *   of the encoding of `clonedKeyOrCurrentNumber` (see `__storingRecordObjectStore`)
   * @this {IDBObjectStoreFull}
   * @returns {SyncPromise}
   */
  IDBObjectStore.prototype.__insertData = function (tx, encoded, value, clonedKeyOrCurrentNumber, oldCn, success, error, storedKey) {
    var me = this;
    // The `ConstraintError` to occur for `add` upon a duplicate will occur naturally in attempting an insert
    // We process the index information first as it will stored in the same table as the store
    /** @type {{[key: string]: string}} */
    var paramMap = Object.create(null);
    var indexPromises = Object.keys(
    // We do not iterate `indexNames` as those can be modified synchronously (e.g.,
    //   `deleteIndex` could, by its synchronous removal from `indexNames`, prevent
    //   iteration here of an index though per IndexedDB test
    //   `idbobjectstore_createIndex4-deleteIndex-event_order.js`, `createIndex`
    //   should be allowed to first fail even in such a case).
    me.__indexes).map(function (indexName) {
      // While this may sometimes resolve sync and sometimes async, the
      //   idea is to avoid, where possible, unnecessary delays (and
      //   consuming code ought to only see a difference in the browser
      //   where we can't control the transaction timeout anyways).
      return new SyncPromise(function (resolve, reject) {
        var index = me.__indexes[indexName];
        if (
        // `createIndex` was called synchronously after the current insertion was added to
        //  the transaction queue so although it was added to `__indexes`, it is not yet
        //  ready to be checked here for the insertion as it will be when running the
        //  `createIndex` operation (e.g., if two items with the same key were added and
        //  *then* a unique index was created, it should not continue to err and abort
        //  yet, as we're still handling the insertions which must be processed (e.g., to
        //  add duplicates which then cause a unique index to fail))
        index.__pendingCreate ||
        // If already deleted (and not just slated for deletion (by `__pendingDelete`
        //  after this add), we avoid checks
        index.__deleted) {
          resolve(undefined);
          return;
        }
        /**
         * @type {import('./Key.js').KeyValueObject|
         *   import('./Key.js').KeyPathEvaluateValue}
         */
        var indexKey;
        try {
          indexKey = extractKeyValueDecodedFromValueUsingKeyPath(value, index.keyPath, index.multiEntry); // Add as necessary to this and skip past this index if exceptions here)
          if ('invalid' in indexKey && indexKey.invalid || 'failure' in indexKey && indexKey.failure) {
            throw new Error('Go to catch');
          }
        } catch (err) {
          resolve(undefined);
          return;
        }
        var indexKeyValue = indexKey.value;
        /**
         * @param {import('./IDBIndex.js').IDBIndexFull} index
         * @returns {void}
         */
        function setIndexInfo(index) {
          /* c8 ignore start -- Defensive: unreachable given the current `Key.js` implementation, where a keyPath evaluation that would resolve to `undefined` always instead reports `invalid`/`failure` (caught above, causing an earlier `return`) rather than succeeding with an `undefined` value. */
          if (indexKeyValue === undefined) {
            return;
          }
          /* c8 ignore stop -- see comment above */
          paramMap[index.__currentName] = /** @type {string} */
          _encode(indexKeyValue, index.multiEntry);
        }
        if (index.unique) {
          var multiCheck = index.multiEntry && Array.isArray(indexKeyValue);
          var fetchArgs = buildFetchIndexDataSQL(true, index, indexKeyValue, 'key', multiCheck);
          executeFetchIndexData.apply(void 0, _toConsumableArray(fetchArgs).concat([tx, null, function success(key) {
            if (key === undefined) {
              setIndexInfo(index);
              resolve(undefined);
              return;
            }
            reject(createDOMException('ConstraintError', 'Index already contains a record equal to ' + (multiCheck ? 'one of the subkeys of' : '') + '`indexKey`'));
          }, reject]));
        } else {
          setIndexInfo(index);
          resolve(undefined);
        }
      });
    });
    return SyncPromise.all(indexPromises).then(function () {
      var sqlStart = ['INSERT INTO', escapeStoreNameForSQL(me.__currentName), '('];
      var sqlEnd = [' VALUES ('];
      var insertSqlValues = [];
      if (clonedKeyOrCurrentNumber !== undefined) {
        // Key.convertValueToKey(primaryKey); // Already run
        sqlStart.push(sqlQuote('key'), ',');
        sqlEnd.push('?,');
        insertSqlValues.push(storedKey !== null && storedKey !== void 0 ? storedKey : escapeSQLiteStatement(/** @type {string} */_encode(clonedKeyOrCurrentNumber)));
      }
      Object.entries(paramMap).forEach(function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          key = _ref2[0],
          stmt = _ref2[1];
        sqlStart.push(escapeIndexNameForSQL(key) + ',');
        sqlEnd.push('?,');
        insertSqlValues.push(escapeSQLiteStatement(stmt));
      });
      // removing the trailing comma
      sqlStart.push(sqlQuote('value') + ' )');
      sqlEnd.push('?)');
      insertSqlValues.push(escapeSQLiteStatement(encoded));
      var insertSql = sqlStart.join(' ') + sqlEnd.join(' ');
      if (CFG.DEBUG) {
        console.log('SQL for adding', insertSql, insertSqlValues);
      }
      tx.executeSql(insertSql, insertSqlValues, function () {
        success(clonedKeyOrCurrentNumber);
      }, function (tx, err) {
        // Should occur for `add` operation
        error(createDOMException('ConstraintError', /** @type {string} */err.message, err));
        return false;
      });
      return undefined;
    }).catch(function (err) {
      /**
       * @returns {void}
       */
      function fail() {
        // Todo: Add a different error object here if `assignCurrentNumber`
        //  fails in reverting?
        error(err);
      }
      if (typeof oldCn === 'number') {
        assignCurrentNumber(tx, me, oldCn, fail, fail);
        return null;
      }
      fail();
      return null;
    });
  };

  /**
   *
   * @param {import('./Key.js').Value} value
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.add = function (value /* , key */) {
    var me = this;
    // eslint-disable-next-line prefer-rest-params -- API
    var key = arguments[1];
    if (!(me instanceof IDBObjectStore)) {
      throw new TypeError('Illegal invocation');
    }
    if (arguments.length === 0) {
      throw new TypeError('No value was specified');
    }
    IDBObjectStore.__invalidStateIfDeleted(me);
    IDBTransaction.__assertActive(me.transaction);
    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    me.transaction.__assertWritable();
    var request = /** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.transaction.__createRequest(me);
    var _me$__validateKeyAndV = me.__validateKeyAndValueAndCloneValue(value, key, false),
      _me$__validateKeyAndV2 = _slicedToArray(_me$__validateKeyAndV, 2),
      ky = _me$__validateKeyAndV2[0],
      clonedValue = _me$__validateKeyAndV2[1];
    // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
    // @ts-ignore -- Private API
    IDBObjectStore.__storingRecordObjectStore(request, me, true, clonedValue, true, ky);
    return request;
  };

  /**
   *
   * @param {import('./Key.js').Value} value
   * @throws {TypeError}
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.put = function (value /* , key */) {
    var me = this;
    // eslint-disable-next-line prefer-rest-params -- API
    var key = arguments[1];
    if (!(me instanceof IDBObjectStore)) {
      throw new TypeError('Illegal invocation');
    }
    if (arguments.length === 0) {
      throw new TypeError('No value was specified');
    }
    IDBObjectStore.__invalidStateIfDeleted(me);
    IDBTransaction.__assertActive(me.transaction);
    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    me.transaction.__assertWritable();
    var request = /** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.transaction.__createRequest(me);
    var _me$__validateKeyAndV3 = me.__validateKeyAndValueAndCloneValue(value, key, false),
      _me$__validateKeyAndV4 = _slicedToArray(_me$__validateKeyAndV3, 2),
      ky = _me$__validateKeyAndV4[0],
      clonedValue = _me$__validateKeyAndV4[1];
    // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
    // @ts-ignore -- Private API
    IDBObjectStore.__storingRecordObjectStore(request, me, true, clonedValue, false, ky);
    return request;
  };

  /**
   *
   * @param {WebSQLTransaction} tx
   * @param {import('./Key.js').Key} key
   * @param {(tx: WebSQLTransaction) => void} cb
   * @param {(err: (Error & {code?: number})) => void} error
   * @param {string} [storedKey] The key as SQLite stores it, to bind in place
   *   of the encoding of `key` (see `__storingRecordObjectStore`)
   * @this {IDBObjectStoreFull}
   * @returns {void}
   */
  IDBObjectStore.prototype.__overwrite = function (tx, key, cb, error, storedKey) {
    var me = this;
    // First try to delete if the record exists
    // Key.convertValueToKey(key); // Already run
    var sql = 'DELETE FROM ' + escapeStoreNameForSQL(me.__currentName) + ' WHERE "key" = ?';
    var sqlKey = storedKey !== null && storedKey !== void 0 ? storedKey : escapeSQLiteStatement(/** @type {string} */_encode(key));
    tx.executeSql(sql, [sqlKey], function (tx, data) {
      if (CFG.DEBUG) {
        console.log('Did the row with the', key, 'exist?', data.rowsAffected);
      }
      cb(tx);
    }, function (tx, err) {
      /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
      error(err);
      return false;
      /* c8 ignore stop -- see comment above */
    });
  };

  /**
   *
   * @param {import('./IDBRequest.js').IDBRequestFull} request
   * @param {IDBObjectStoreFull} store
   * @param {boolean} invalidateCache
   * @param {import('./Key.js').Value} value
   * @param {boolean} noOverwrite
   * @returns {void}
   */
  IDBObjectStore.__storingRecordObjectStore = function (request, store, invalidateCache, value, noOverwrite /* , key, storedKey */) {
    // eslint-disable-next-line prefer-rest-params -- API
    var key = arguments[5];
    // Only `IDBCursor.prototype.update` passes this: the key of the record
    //   to replace, as SQLite stores it. The encoding of `key`, which the
    //   cursor decoded, can differ from it (e.g., for `1764688573.503`), and
    //   would then miss the row and store the record under another key.
    // eslint-disable-next-line prefer-rest-params -- API
    var storedKey = /** @type {string|undefined} */arguments[6];
    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    store.transaction.__pushToQueue(request, function (tx, args, success, error) {
      store.__deriveKey(tx, value, key, function (clonedKeyOrCurrentNumberRaw, oldCn) {
        var clonedKeyOrCurrentNumber = /** @type {import('./Key.js').Key|Integer} */
        clonedKeyOrCurrentNumberRaw;
        encode(value, function (encoded) {
          /**
           * @param {WebSQLTransaction} tx
           * @returns {void}
           */
          function insert(tx) {
            store.__insertData(tx, encoded, value, clonedKeyOrCurrentNumber, oldCn, function () {
              if (invalidateCache) {
                store.__cursors.forEach(function (cursor) {
                  cursor.__invalidateCache();
                });
              }
              success.apply(void 0, arguments);
            }, error, storedKey);
          }
          if (!noOverwrite) {
            // Validate unique index constraints *before* `__overwrite`
            //   deletes the existing row at this key -- otherwise a
            //   `put()` that ends up rejected still permanently loses
            //   the record it was trying to replace (see
            //   `idbobjectstore-put-unique-index-constraint-is-atomic.any.js`).
            store.__checkIndexConstraints(tx, value, clonedKeyOrCurrentNumber).then(function () {
              store.__overwrite(tx, clonedKeyOrCurrentNumber, insert, error, storedKey);
              return undefined;
              /**
               * @param {Error|DOMException} err
               * @returns {null}
               */
            }).catch(function (err) {
              /**
               * @returns {void}
               */
              function fail() {
                error(err);
              }
              if (typeof oldCn === 'number') {
                assignCurrentNumber(tx, store, oldCn, fail, fail);
                return null;
              }
              fail();
              return null;
            });
            return;
          }
          insert(tx);
        });
      }, error);
    });
  };

  /**
   *
   * @param {import('./IDBIndex.js').Query} query
   * @param {boolean} [getKey]
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.__get = function (query, getKey) {
    var me = this;
    IDBObjectStore.__invalidStateIfDeleted(me);
    IDBTransaction.__assertActive(me.transaction);
    var range = convertValueToKeyRange(query, true);
    var col = getKey ? 'key' : 'value';
    var sql = ['SELECT', sqlQuote(col), 'FROM', escapeStoreNameForSQL(me.__currentName)];
    /** @type {string[]} */
    var sqlValues = [];
    if (range !== undefined) {
      sql.push('WHERE');
      setSQLForKeyRange(range, sqlQuote('key'), sql, sqlValues);
    }
    sql.push('LIMIT', '1');
    var sqlStr = sql.join(' ');
    return /** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.transaction.__addToTransactionQueue(function objectStoreGet(tx, args, success, error) {
      if (CFG.DEBUG) {
        console.log('Fetching', me.__currentName, sqlValues);
      }
      tx.executeSql(sqlStr, sqlValues, function (tx, data) {
        if (CFG.DEBUG) {
          console.log('Fetched data', data);
        }
        if (data.rows.length === 0) {
          success();
          return;
        }
        var ret;
        try {
          // Opera can't deal with the try-catch here.
          ret = getKey ? _decode(unescapeSQLiteResponse(/** @type {{key: string}} */data.rows.item(0).key), false) : decode(unescapeSQLiteResponse(/** @type {{value: string}} */data.rows.item(0).value));
        } catch (e) {
          if (CFG.DEBUG) {
            console.log(e);
          }
          error(createDOMException('UnknownError', 'Stored value could not be decoded.'));
          return;
        }
        success(ret);
      }, function (tx, err) {
        /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
        error(err);
        return false;
        /* c8 ignore stop -- see comment above */
      });
    }, undefined, me);
  };

  /**
   *
   * @param {import('./IDBIndex.js').Query} query
   * @throws {TypeError}
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.get = function (query) {
    if (!arguments.length) {
      throw new TypeError('A parameter was missing for `IDBObjectStore.get`.');
    }
    return this.__get(query);
  };

  /**
   *
   * @param {import('./IDBIndex.js').Query} query
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.getKey = function (query) {
    if (!arguments.length) {
      throw new TypeError('A parameter was missing for `IDBObjectStore.getKey`.');
    }
    return this.__get(query, true);
  };

  /**
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.getAll = function /* queryOrOptions, count */
  () {
    // eslint-disable-next-line prefer-rest-params -- API
    var _parseGetAllArgs = parseGetAllArgs(arguments),
      query = _parseGetAllArgs.query,
      count = _parseGetAllArgs.count,
      direction = _parseGetAllArgs.direction;
    return collectAll(this, query, count, direction, 'value');
  };

  /**
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.getAllKeys = function /* queryOrOptions, count */
  () {
    // eslint-disable-next-line prefer-rest-params -- API
    var _parseGetAllArgs2 = parseGetAllArgs(arguments),
      query = _parseGetAllArgs2.query,
      count = _parseGetAllArgs2.count,
      direction = _parseGetAllArgs2.direction;
    return collectAll(this, query, count, direction, 'key');
  };

  /**
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.getAllRecords = function /* options */
  () {
    // eslint-disable-next-line prefer-rest-params -- API
    var _parseGetAllRecordsAr = parseGetAllRecordsArgs(arguments),
      query = _parseGetAllRecordsAr.query,
      count = _parseGetAllRecordsAr.count,
      direction = _parseGetAllRecordsAr.direction;
    return collectAll(this, query, count, direction, 'record');
  };

  /**
   *
   * @param {import('./IDBIndex.js').Query} query
   * @throws {TypeError}
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.delete = function (query) {
    var me = this;
    if (!(this instanceof IDBObjectStore)) {
      throw new TypeError('Illegal invocation');
    }
    if (!arguments.length) {
      throw new TypeError('A parameter was missing for `IDBObjectStore.delete`.');
    }
    IDBObjectStore.__invalidStateIfDeleted(me);
    IDBTransaction.__assertActive(me.transaction);
    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    me.transaction.__assertWritable();
    var range = convertValueToKeyRange(query, true);
    var sqlArr = ['DELETE FROM', escapeStoreNameForSQL(me.__currentName), 'WHERE'];
    /** @type {string[]} */
    var sqlValues = [];
    setSQLForKeyRange(range, sqlQuote('key'), sqlArr, sqlValues);
    var sql = sqlArr.join(' ');
    return /** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.transaction.__addToTransactionQueue(function objectStoreDelete(tx, args, success, error) {
      if (CFG.DEBUG) {
        console.log('Deleting', me.__currentName, sqlValues);
      }
      tx.executeSql(sql, sqlValues, function (tx, data) {
        if (CFG.DEBUG) {
          console.log('Deleted from database', data.rowsAffected);
        }
        me.__cursors.forEach(function (cursor) {
          cursor.__invalidateCache(); // Delete
        });
        success();
      }, function (tx, err) {
        /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
        error(err);
        return false;
        /* c8 ignore stop -- see comment above */
      });
    }, undefined, me);
  };

  /**
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.clear = function () {
    var me = this;
    if (!(this instanceof IDBObjectStore)) {
      throw new TypeError('Illegal invocation');
    }
    IDBObjectStore.__invalidStateIfDeleted(me);
    IDBTransaction.__assertActive(me.transaction);
    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    me.transaction.__assertWritable();
    return /** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.transaction.__addToTransactionQueue(function objectStoreClear(tx, args, success, error) {
      tx.executeSql('DELETE FROM ' + escapeStoreNameForSQL(me.__currentName), [], function (tx, data) {
        if (CFG.DEBUG) {
          console.log('Cleared all records from database', data.rowsAffected);
        }
        me.__cursors.forEach(function (cursor) {
          cursor.__invalidateCache(); // Clear
        });
        success();
      }, function (tx, err) {
        /* c8 ignore start -- Defensive: SQL execution error, not reliably reproducible without mocking the SQL layer. */
        error(err);
        return false;
        /* c8 ignore stop -- see comment above */
      });
    }, undefined, me);
  };

  /**
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.count = function /* query */
  () {
    var me = this;
    // eslint-disable-next-line prefer-rest-params -- API
    var query = arguments[0];
    if (!(me instanceof IDBObjectStore)) {
      throw new TypeError('Illegal invocation');
    }
    IDBObjectStore.__invalidStateIfDeleted(me);
    IDBTransaction.__assertActive(me.transaction);

    // We don't need to add to cursors array since has the count parameter which won't cache
    return IDBCursorWithValue.__createInstance(query, 'next', me, me, 'key', 'value', true).__request;
  };

  /**
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.openCursor = function /* query, direction */
  () {
    var me = this;
    // eslint-disable-next-line prefer-rest-params -- API
    var _arguments = Array.prototype.slice.call(arguments),
      query = _arguments[0],
      direction = _arguments[1];
    if (!(me instanceof IDBObjectStore)) {
      throw new TypeError('Illegal invocation');
    }
    IDBObjectStore.__invalidStateIfDeleted(me);
    var cursor = IDBCursorWithValue.__createInstance(query, direction, me, me, 'key', 'value');
    me.__cursors.push(cursor);
    return cursor.__request;
  };

  /**
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  IDBObjectStore.prototype.openKeyCursor = function /* query, direction */
  () {
    var me = this;
    if (!(me instanceof IDBObjectStore)) {
      throw new TypeError('Illegal invocation');
    }
    IDBObjectStore.__invalidStateIfDeleted(me);
    // eslint-disable-next-line prefer-rest-params -- API
    var _arguments2 = Array.prototype.slice.call(arguments),
      query = _arguments2[0],
      direction = _arguments2[1];
    var cursor = IDBCursor.__createInstance(query, direction, me, me, 'key', 'key');
    me.__cursors.push(cursor);
    return cursor.__request;
  };

  /**
   *
   * @param {string} indexName
   * @this {IDBObjectStoreFull}
   * @returns {import('./IDBIndex.js').IDBIndexFull}
   */
  IDBObjectStore.prototype.index = function (indexName) {
    var me = this;
    if (!(me instanceof IDBObjectStore)) {
      throw new TypeError('Illegal invocation');
    }
    if (arguments.length === 0) {
      throw new TypeError('No index name was specified');
    }
    IDBObjectStore.__invalidStateIfDeleted(me);
    IDBTransaction.__assertNotFinished(me.transaction);
    var index = me.__indexes[indexName];
    if (!index || index.__deleted) {
      throw createDOMException('NotFoundError', 'Index "' + indexName + '" does not exist on ' + me.__currentName);
    }
    if (!Object.hasOwn(me.__indexHandles, indexName) || me.__indexes[indexName].__pendingDelete || me.__indexes[indexName].__deleted) {
      me.__indexHandles[indexName] = IDBIndex.__clone(index, me);
    }
    return me.__indexHandles[indexName];
  };

  /**
   * Creates a new index on the object store.
   * @param {string} indexName
   * @param {string|string[]} keyPath
   * @this {IDBObjectStoreFull}
   * @returns {IDBIndex}
   */
  IDBObjectStore.prototype.createIndex = function (indexName, keyPath /* , optionalParameters */) {
    var me = this;
    // eslint-disable-next-line prefer-rest-params -- API
    var optionalParameters = arguments[2];
    if (!(me instanceof IDBObjectStore)) {
      throw new TypeError('Illegal invocation');
    }
    indexName = String(indexName); // W3C test within IDBObjectStore.js seems to accept string conversion
    if (arguments.length === 0) {
      throw new TypeError('No index name was specified');
    }
    if (arguments.length === 1) {
      throw new TypeError('No key path was specified');
    }
    IDBTransaction.__assertVersionChange(me.transaction);
    IDBObjectStore.__invalidStateIfDeleted(me);
    IDBTransaction.__assertActive(me.transaction);
    if (Object.hasOwn(me.__indexes, indexName) && !me.__indexes[indexName].__deleted && !me.__indexes[indexName].__pendingDelete) {
      throw createDOMException('ConstraintError', 'Index "' + indexName + '" already exists on ' + me.__currentName);
    }
    keyPath = convertToSequenceDOMString(keyPath);
    if (!isValidKeyPath(keyPath)) {
      throw createDOMException('SyntaxError', 'A valid keyPath must be supplied');
    }
    if (Array.isArray(keyPath) && optionalParameters && optionalParameters.multiEntry) {
      throw createDOMException('InvalidAccessError', 'The keyPath argument was an array and the multiEntry option is true.');
    }
    optionalParameters || (optionalParameters = {});
    /** @type {import('./IDBIndex.js').IDBIndexProperties} */
    var indexProperties = {
      columnName: indexName,
      keyPath: keyPath,
      optionalParams: {
        unique: Boolean(optionalParameters.unique),
        multiEntry: Boolean(optionalParameters.multiEntry)
      }
    };
    var index = IDBIndex.__createInstance(me, indexProperties);
    IDBIndex.__createIndex(me, index);
    return index;
  };

  /**
   *
   * @param {string} name
   * @this {IDBObjectStoreFull}
   * @returns {void}
   */
  IDBObjectStore.prototype.deleteIndex = function (name) {
    var me = this;
    if (!(me instanceof IDBObjectStore)) {
      throw new TypeError('Illegal invocation');
    }
    if (arguments.length === 0) {
      throw new TypeError('No index name was specified');
    }
    IDBTransaction.__assertVersionChange(me.transaction);
    IDBObjectStore.__invalidStateIfDeleted(me);
    IDBTransaction.__assertActive(me.transaction);
    var index = me.__indexes[name];
    if (!index) {
      throw createDOMException('NotFoundError', 'Index "' + name + '" does not exist on ' + me.__currentName);
    }
    IDBIndex.__deleteIndex(me, index);
  };

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  defineReadonlyOuterInterface(IDBObjectStore.prototype, readonlyProperties$2);
  defineOuterInterface(IDBObjectStore.prototype, ['name']);
  setOperationNames(IDBObjectStore.prototype);
  IDBObjectStore.prototype[Symbol.toStringTag] = 'IDBObjectStorePrototype';
  Object.defineProperty(IDBObjectStore, 'prototype', {
    writable: false
  });

  var listeners = ['onabort', 'onclose', 'onerror', 'onversionchange'];
  var readonlyProperties$1 = ['name', 'version', 'objectStoreNames'];

  /**
   * @typedef {{
   *   name: string,
   *   keyPath: import('./Key.js').KeyPath,
   *   autoInc: boolean,
   *   indexList: {[key: string]: import('./IDBIndex.js').IDBIndexProperties},
   *   idbdb: IDBDatabaseFull,
   *   cursors?: (import('./IDBCursor.js').IDBCursorFull|
   *     import('./IDBCursor.js').IDBCursorWithValueFull)[],
   * }} IDBObjectStoreProperties
   */

  /**
   * IDB Database Object.
   * @see https://dvcs.w3.org/hg/IndexedDB/raw-file/tip/Overview.html#database-interface
   * @class
   * @this {IDBDatabaseFull}
   * @throws {TypeError}
   */
  function IDBDatabase() {
    this.__versionTransaction = null;
    this.__objectStores = Object.create(null);
    /** @type {import('./IDBTransaction.js').IDBTransactionFull[]} */
    this.__transactions = [];
    throw new TypeError('Illegal constructor');
  }
  var IDBDatabaseAlias = IDBDatabase;

  /**
   * @typedef {number} Integer
   */

  /**
   * @typedef {IDBDatabase & EventTarget & {
   *   createObjectStore: (storeName: string) => IDBObjectStore,
   *   deleteObjectStore: (storeName: string) => void,
   *   close: () => void,
   *   transaction: (storeNames: string|string[], mode: string) => IDBTransaction,
   *   throwIfUpgradeTransactionNull: () => void,
   *   objectStoreNames: import('./DOMStringList.js').DOMStringListFull,
   *   name: string,
   *   __forceClose: (msg: string) => void,
   *   __db: import('websql-configurable/lib/websql/WebSQLDatabase.js').default,
   *   __closePending: boolean,
   *   __oldVersion: Integer,
   *   __version: Integer,
   *   __name: string,
   *   __upgradeTransaction: null|import('./IDBTransaction.js').IDBTransactionFull,
   *   __versionTransaction: null|import('./IDBTransaction.js').IDBTransactionFull,
   *   __transactions: import('./IDBTransaction.js').IDBTransactionFull[],
   *   __objectStores: {[key: string]: import('./IDBObjectStore.js').IDBObjectStoreFull},
   *   __objectStoreNames: import('./DOMStringList.js').DOMStringListFull,
   *   __oldObjectStoreNames: import('./DOMStringList.js').DOMStringListFull,
   *   __unblocking: {
   *     check: () => void
   *   }[]
   * }} IDBDatabaseFull
   */

  /**
   * @param {import('websql-configurable/lib/websql/WebSQLDatabase.js').default} db
   * @param {string} name
   * @param {Integer} oldVersion
   * @param {Integer} version
   * @param {import('websql-configurable/lib/websql/WebSQLResultSet.js').default} storeProperties
   * @returns {IDBDatabaseFull}
   */
  IDBDatabase.__createInstance = function (db, name, oldVersion, version, storeProperties) {
    /**
     * @class
     * @this {IDBDatabaseFull}
     */
    function IDBDatabase() {
      var _this = this;
      // @ts-expect-error It's ok
      this[Symbol.toStringTag] = 'IDBDatabase';
      defineReadonlyProperties(this, readonlyProperties$1);
      this.__db = db;
      this.__closePending = false;
      /** @type {{check: () => void}[]} */
      this.__unblocking = [];
      this.__oldVersion = oldVersion;
      this.__version = version;
      this.__name = name;
      this.__upgradeTransaction = null;
      defineListenerProperties(this, listeners);
      // @ts-expect-error Part of `ShimEventTarget`
      this.__setOptions({
        legacyOutputDidListenersThrowFlag: true // Event hook for IndexedB
      });

      /** @type {import('./IDBTransaction.js').IDBTransactionFull[]} */
      this.__transactions = [];

      /** @type {{[key: string]: IDBObjectStore}} */
      this.__objectStores = Object.create(null);
      this.__objectStoreNames = DOMStringList.__createInstance();
      var itemCopy = /** @type {IDBObjectStoreProperties} */{};
      var _loop = function _loop() {
        var item = /** @type {{name: string, keyPath: string, autoInc: string, indexList: string}} */storeProperties.rows.item(i);
        // Safari implements `item` getter return object's properties
        //  as readonly, so we copy all its properties (except our
        //  custom `currNum` which we don't need) onto a new object
        itemCopy.name = item.name;
        itemCopy.keyPath = JSON.parse(item.keyPath);
        // Though `autoInc` is coming from the database as a NUMERIC
        // type (how SQLite stores BOOLEAN set in CREATE TABLE),
        // and should thus be parsed into a number here (0 or 1),
        // `IDBObjectStore.__createInstance` will convert to a boolean
        // when setting the store's `autoIncrement`.
        /** @type {const} */
        ['autoInc', 'indexList'].forEach(function (prop) {
          itemCopy[prop] = JSON.parse(item[prop]);
        });
        itemCopy.idbdb = _this;
        var store = IDBObjectStore.__createInstance(itemCopy);
        _this.__objectStores[store.name] = store;
        _this.objectStoreNames.push(store.name);
      };
      for (var i = 0; i < storeProperties.rows.length; i++) {
        _loop();
      }
      this.__oldObjectStoreNames = this.objectStoreNames.clone();
    }
    IDBDatabase.prototype = IDBDatabaseAlias.prototype;

    // @ts-expect-error It's ok
    return new IDBDatabase();
  };

  // @ts-expect-error It's ok
  IDBDatabase.prototype = EventTargetFactory.createInstance();
  IDBDatabase.prototype[Symbol.toStringTag] = 'IDBDatabasePrototype';

  /**
   * Creates a new object store.
   * @param {string} storeName
   * @this {IDBDatabaseFull}
   * @returns {IDBObjectStore}
   */
  IDBDatabase.prototype.createObjectStore = function (storeName /* , createOptions */) {
    // eslint-disable-next-line prefer-rest-params -- API
    var createOptions = arguments[1];
    storeName = String(storeName); // W3C test within IDBObjectStore.js seems to accept string conversion
    if (!(this instanceof IDBDatabase)) {
      throw new TypeError('Illegal invocation');
    }
    if (arguments.length === 0) {
      throw new TypeError('No object store name was specified');
    }
    IDBTransaction.__assertVersionChange(this.__versionTransaction); // this.__versionTransaction may not exist if called mistakenly by user in onsuccess
    this.throwIfUpgradeTransactionNull();
    IDBTransaction.__assertActive(this.__versionTransaction);
    createOptions = _objectSpread2({}, createOptions);
    var _createOptions = createOptions,
      keyPath = _createOptions.keyPath;
    keyPath = keyPath === undefined ? null : convertToSequenceDOMString(keyPath);
    if (keyPath !== null && !isValidKeyPath(keyPath)) {
      throw createDOMException('SyntaxError', 'The keyPath argument contains an invalid key path.');
    }
    if (Object.hasOwn(this.__objectStores, storeName) && !this.__objectStores[storeName].__pendingDelete && !this.__objectStores[storeName].__deleted) {
      throw createDOMException('ConstraintError', 'Object store "' + storeName + '" already exists in ' + this.name);
    }
    var autoInc = createOptions.autoIncrement;
    if (autoInc && (keyPath === '' || Array.isArray(keyPath))) {
      throw createDOMException('InvalidAccessError', 'With autoIncrement set, the keyPath argument must not be an array or empty string.');
    }

    /** @type {IDBObjectStoreProperties} */
    var storeProperties = {
      name: storeName,
      keyPath: keyPath,
      autoInc: autoInc,
      indexList: Object.create(null),
      idbdb: this
    };
    var store = IDBObjectStore.__createInstance(storeProperties, this.__versionTransaction);
    return IDBObjectStore.__createObjectStore(this, store);
  };

  /**
   * Deletes an object store.
   * @param {string} storeName
   * @throws {TypeError|DOMException}
   * @this {IDBDatabaseFull}
   * @returns {void}
   */
  IDBDatabase.prototype.deleteObjectStore = function (storeName) {
    if (!(this instanceof IDBDatabase)) {
      throw new TypeError('Illegal invocation');
    }
    if (arguments.length === 0) {
      throw new TypeError('No object store name was specified');
    }
    IDBTransaction.__assertVersionChange(this.__versionTransaction);
    this.throwIfUpgradeTransactionNull();
    IDBTransaction.__assertActive(this.__versionTransaction);
    var store = this.__objectStores[storeName];
    if (!store) {
      throw createDOMException('NotFoundError', 'Object store "' + storeName + '" does not exist in ' + this.name);
    }
    IDBObjectStore.__deleteObjectStore(this, store);
  };

  /**
   * @throws {TypeError}
   * @this {IDBDatabaseFull}
   * @returns {void}
   */
  IDBDatabase.prototype.close = function () {
    if (!(this instanceof IDBDatabase)) {
      throw new TypeError('Illegal invocation');
    }
    this.__closePending = true;
    if (this.__transactions.length) {
      return;
    }
    // Multiple, separately-issued `open`/`deleteDatabase` requests can each
    //   be waiting (concurrently) on this same connection to close -- e.g.
    //   when an earlier one is still "blocked" but has already let the
    //   connection queue move on to the next request -- so every registered
    //   waiter must be notified, not just the most recently registered one.
    this.__unblocking.forEach(function (/** @type {{check: () => void}} */u) {
      u.check();
    });
    /** @type {{check: () => void}[]} */
    this.__unblocking = [];
  };

  /**
   * Starts a new transaction.
   * @param {string|string[]} storeNames
   * @this {IDBDatabaseFull}
   * @returns {import('./IDBTransaction.js').IDBTransactionFull}
   */
  IDBDatabase.prototype.transaction = function (storeNames /* , mode, options */) {
    var _this2 = this;
    if (arguments.length === 0) {
      throw new TypeError('You must supply a valid `storeNames` to `IDBDatabase.transaction`');
    }
    // eslint-disable-next-line prefer-rest-params -- API
    var mode = arguments[1];
    // eslint-disable-next-line prefer-rest-params -- API
    var options = arguments[2];
    storeNames = isIterable(storeNames)
    // Creating new array also ensures sequence is passed by value: https://heycam.github.io/webidl/#idl-sequence
    ? _toConsumableArray(new Set(
    // to be unique
    convertToSequenceDOMString(storeNames) // iterables have `ToString` applied (and we convert to array for convenience)
    // eslint-disable-next-line unicorn/require-array-sort-compare -- IndexedDB requires code unit comparison (default behavior)
    )).toSorted() // must be sorted
    : [convertToDOMString(storeNames)];

    /* (function () {
        throw new TypeError('You must supply a valid `storeNames` to `IDBDatabase.transaction`');
    }())); */

    // Since SQLite (at least node-websql and definitely WebSQL) requires
    //   locking of the whole database, to allow simultaneous readwrite
    //   operations on transactions without overlapping stores, we'd probably
    //   need to save the stores in separate databases (we could also consider
    //   prioritizing readonly but not starving readwrite).
    // Even for readonly transactions, due to [issue 17](https://github.com/nolanlawson/node-websql/issues/17),
    //   we're not currently actually running the SQL requests in parallel.
    mode || (mode = 'readonly');
    IDBTransaction.__assertNotVersionChange(this.__versionTransaction);
    if (this.__closePending) {
      throw createDOMException('InvalidStateError', 'An attempt was made to start a new transaction on a database connection that is not open');
    }
    var objectStoreNames = DOMStringList.__createInstance();
    storeNames.forEach(function (storeName) {
      if (!_this2.objectStoreNames.contains(storeName)) {
        throw createDOMException('NotFoundError', 'The "' + storeName + '" object store does not exist');
      }
      objectStoreNames.push(storeName);
    });
    if (storeNames.length === 0) {
      throw createDOMException('InvalidAccessError', 'No valid object store names were specified');
    }
    if (mode !== 'readonly' && mode !== 'readwrite') {
      throw new TypeError('Invalid transaction mode: ' + mode);
    }

    // Validated and reflected via `IDBTransaction.durability` for spec conformance only;
    //   the SQLite/WebSQL backend has no equivalent flush/fsync knob to wire this to.
    var durability = options && options.durability;
    durability || (durability = 'default');
    if (durability !== 'default' && durability !== 'strict' && durability !== 'relaxed') {
      throw new TypeError('Invalid transaction durability: ' + durability);
    }

    // Do not set transaction state to "inactive" yet (will be set after
    //   timeout on creating transaction instance):
    //   https://github.com/w3c/IndexedDB/issues/87
    var trans = IDBTransaction.__createInstance(this, objectStoreNames, mode, durability);
    this.__transactions.push(trans);
    return trans;
  };

  /**
   * @see https://github.com/w3c/IndexedDB/issues/192
   * @throws {DOMException}
   * @this {IDBDatabaseFull}
   * @returns {void}
   */
  IDBDatabase.prototype.throwIfUpgradeTransactionNull = function () {
    if (this.__upgradeTransaction === null) {
      throw createDOMException('InvalidStateError', 'No upgrade transaction associated with database.');
    }
  };

  /**
   *
   * @param {string} msg
   * @this {IDBDatabaseFull}
   * @returns {void}
   */
  IDBDatabase.prototype.__forceClose = function (msg) {
    var me = this;
    // Snapshot `me.__transactions` before aborting because each abort calls
    //   `releaseFinishedTransaction`, which splices the transaction out of
    //   `me.__transactions` and triggers `me.close()` once empty.
    var transactions = _toConsumableArray(me.__transactions);
    me.close();

    /**
     * @returns {void}
     */
    function dispatchClose() {
      // Todo __forceClose: unblock any pending `upgradeneeded` or `deleteDatabase` calls
      var evt = createEvent('close');
      setTimeout(function () {
        me.dispatchEvent(evt);
      }, 0);
    }
    if (!transactions.length) {
      dispatchClose();
      return;
    }
    var ct = 0;
    transactions.forEach(function (trans) {
      // eslint-disable-next-line camelcase -- Clear API
      trans.on__abort = function () {
        ct++;
        if (ct !== transactions.length) {
          return;
        }
        dispatchClose();
      };
      trans.__abortTransaction(createDOMException('AbortError', 'The connection was force-closed: ' + (msg || '')));
    });
  };
  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  defineOuterInterface(IDBDatabase.prototype, listeners);
  defineReadonlyOuterInterface(IDBDatabase.prototype, readonlyProperties$1);
  setOperationNames(IDBDatabase.prototype);
  Object.defineProperty(IDBDatabase.prototype, 'constructor', {
    enumerable: false,
    writable: true,
    configurable: true,
    value: IDBDatabase
  });
  Object.defineProperty(IDBDatabase, 'prototype', {
    writable: false
  });

  /**
   * @typedef {number} Integer
   */

  /**
   * @typedef {import('websql-configurable/lib/websql/WebSQLTransaction.js').default} WebSQLTransaction
   */

  /**
   * @typedef {import('websql-configurable/lib/websql/WebSQLTransaction.js').SqlErrorCallback} SqlErrorCallback
   */

  /**
   * @typedef {import('websql-configurable/lib/websql/WebSQLResultSet.js').default} WebSQLResultSet
   */

  /**
   * @callback DatabaseDeleted
   * @returns {void}
   */

  /** @type {import('./CFG.js').FSApi} */
  var fs;

  /**
   * @param {import('./CFG.js').FSApi} _fs
   * @returns {void}
   */
  var setFS = function setFS(_fs) {
    // eslint-disable-next-line unicorn/no-top-level-assignment-in-function -- Necessary?
    fs = _fs;
  };

  /**
   * @returns {string}
   */
  var getOrigin = function getOrigin() {
    return (typeof location === "undefined" ? "undefined" : _typeof(location)) !== 'object' || !location ? 'null' : location.origin;
  };
  var hasNullOrigin = function hasNullOrigin() {
    return CFG.checkOrigin !== false && getOrigin() === 'null';
  };

  // Todo: This really should be process and tab-independent so the
  //  origin could vary; in the browser, this might be through a
  //  `SharedWorker`

  /**
   * @type {{
   *   [key: string]: {
   *     [key: string]: {
   *       req: import('./IDBRequest.js').IDBOpenDBRequestFull,
   *       cb: (req: import('./IDBRequest.js').IDBOpenDBRequestFull) => void,
   *     }[]
   *   }
   * }}
   */
  var connectionQueue = Object.create(null);

  /**
   * @param {string} name
   * @param {string} origin
   * @returns {void}
   */
  function processNextInConnectionQueue(name) {
    var origin = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : getOrigin();
    var queueItems = connectionQueue[origin][name];
    if (!queueItems[0]) {
      // Nothing left to process
      return;
    }
    var _queueItems$ = queueItems[0],
      req = _queueItems$.req,
      cb = _queueItems$.cb; // Keep in queue to prevent continuation

    /**
     * @returns {void}
     */
    function removeFromQueue() {
      queueItems.shift();
      processNextInConnectionQueue(name, origin);
    }
    // Only a terminal (`success`/`error`) event advances the queue --
    //   `blocked` means this request is still pending (waiting on other
    //   connections to close), so later requests for the same database must
    //   keep waiting behind it rather than starting concurrently, per
    //   https://w3c.github.io/IndexedDB/#request-connection-queue.
    req.addEventListener('success', removeFromQueue);
    req.addEventListener('error', removeFromQueue);
    cb(req);
  }

  /* eslint-disable default-param-last -- Keep cb at end */
  /**
   * @param {import('./IDBRequest.js').IDBOpenDBRequestFull} req
   * @param {string} name
   * @param {string} origin
   * @param {(req: import('./IDBRequest.js').IDBOpenDBRequestFull) => void} cb
   * @returns {void}
   */
  function addRequestToConnectionQueue(req, name) {
    var origin = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : getOrigin();
    var cb = arguments.length > 3 ? arguments[3] : undefined;
    /* eslint-enable default-param-last -- Keep cb at end */
    if (!Object.hasOwn(connectionQueue[origin], name)) {
      connectionQueue[origin][name] = [];
    }
    connectionQueue[origin][name].push({
      req: req,
      cb: cb
    });
    if (connectionQueue[origin][name].length === 1) {
      // If there are no items in the queue, we have to start it
      processNextInConnectionQueue(name, origin);
    }
  }

  /**
   * @param {import('./IDBDatabase.js').IDBDatabaseFull[]} openConnections
   * @param {import('./IDBRequest.js').IDBRequestFull} req
   * @param {Integer} oldVersion
   * @param {Integer|null} newVersion
   * @returns {SyncPromise}
   */
  function triggerAnyVersionChangeAndBlockedEvents(openConnections, req, oldVersion, newVersion) {
    // Todo: For Node (and in browser using service workers if available?) the
    //    connections ought to involve those in any process; should also
    //    auto-close if unloading

    /**
     * @param {import('./IDBDatabase.js').IDBDatabaseFull} connection
     * @returns {boolean|undefined}
     */
    var connectionIsClosed = function connectionIsClosed(connection) {
      return connection.__closePending;
    };
    var connectionsClosed = function connectionsClosed() {
      return openConnections.every(function (conn) {
        return connectionIsClosed(conn) && conn.__transactions.length === 0;
      });
    };
    return openConnections.reduce(function (promises, entry) {
      if (connectionIsClosed(entry)) {
        return promises;
      }
      return promises.then(function () {
        if (connectionIsClosed(entry)) {
          // Prior onversionchange must have caused this connection to be closed
          return undefined;
        }
        var e = /** @type {Event & IDBVersionChangeEvent} */
        // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
        // @ts-ignore It's ok; needed under some TS versions
        new IDBVersionChangeEvent('versionchange', {
          oldVersion: oldVersion,
          newVersion: newVersion
        });
        return new SyncPromise(function (resolve) {
          setTimeout(function () {
            entry.dispatchEvent(e); // No need to catch errors
            // Unlike a native `Promise`, `SyncPromise#then` chains
            //   synchronously off `resolve()` (verified directly:
            //   `SyncPromise.resolve().then(cb)` runs `cb` before
            //   even the calling code below it finishes) -- so
            //   resolving immediately here would let the
            //   `connectionsClosed()` check below run before a
            //   same-task-but-microtask-later continuation of a
            //   `versionchange` listener above (e.g. an `await`-
            //   based one that then calls `db.close()`, as in
            //   `transaction-lifetime.any.js`) ever gets a turn,
            //   incorrectly firing `blocked` even though the
            //   connection was about to close in time. Give real
            //   microtask-deferred continuations a small, bounded
            //   number of turns first -- same pattern as
            //   `IDBTransaction.js`'s `checkQueueEntry`.
            var attemptsLeft = 10;
            (function wait() {
              if (attemptsLeft-- <= 0) {
                resolve(undefined);
                return;
              }
              queueMicrotask(wait);
            })();
          }, 0);
        });
      });
    }, SyncPromise.resolve(undefined)).then(function () {
      if (connectionsClosed()) {
        return undefined;
      }
      return new SyncPromise(function (resolve) {
        var unblocking = {
          check: function check() {
            if (connectionsClosed()) {
              resolve(undefined);
            }
          }
        };
        // Decide now (not inside the timeout below), since a connection
        //   may legitimately close in between (e.g., from its own
        //   `versionchange` handler) and `blocked` must still fire then.
        var shouldFireBlocked = openConnections.some(function (connection) {
          return !connectionIsClosed(connection);
        });
        var e = /** @type {Event & IDBVersionChangeEvent} */
        // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
        // @ts-ignore It's ok; needed under some TS versions
        new IDBVersionChangeEvent('blocked', {
          oldVersion: oldVersion,
          newVersion: newVersion
        });
        setTimeout(function () {
          // Only connections that have not yet been asked to close are
          //   truly blocking; a close-pending connection whose
          //   transactions are merely still finishing will unblock us
          //   shortly (see `IDBDatabase.close`), so don't report it as
          //   blocking, as that would fire spurious `blocked` events
          //   for transactions about to complete on their own.
          if (shouldFireBlocked) {
            req.dispatchEvent(e); // No need to catch errors
          }
          if (!connectionsClosed()) {
            openConnections.forEach(function (connection) {
              if (!connectionIsClosed(connection) || connection.__transactions.length > 0) {
                // Several concurrently-blocked requests can each be
                //   waiting on this same connection, so append
                //   rather than overwrite -- see `IDBDatabase.close`.
                connection.__unblocking.push(unblocking);
              }
            });
          } else {
            resolve(undefined);
          }
        }, 0);
      });
    });
  }

  /**
   * @typedef {import('websql-configurable/lib/websql/WebSQLDatabase.js').default & {
   *   _db: {
   *     close: (errBack: (err: Error) => void) => void
   *   }
   * }} DatabaseFull
   */

  /**
   * @type {{
   *   [key: string]: {
   *     [key: string]: DatabaseFull
   *   }
   * }}
   */
  var websqlDBCache = Object.create(null);

  /**
   * Tracks databases with a creation/upgrade currently in flight but not yet
   *   committed or aborted -- keyed by (unescaped) database name. The
   *   `dbVersions` row in `sysdb` these entries shadow is written *before*
   *   `upgradeneeded` is even dispatched to user code (as the success
   *   callback of that very `INSERT`/`UPDATE`), on the same shared `sysdb`
   *   connection `databases()` itself reads from -- so, absent this, a
   *   `databases()` call made while an upgrade is still pending would see
   *   the new row (or new version) immediately, rather than only once the
   *   corresponding `versionchange` transaction has genuinely committed, as
   *   required by `get-databases.any.js`'s "doesn't pick up changes that
   *   haven't committed" test. `IDBFactory.prototype.databases` filters
   *   its SQL results against this map.
   * @type {Map<string, {oldVersion: Integer, newVersion: Integer}>}
   */
  var pendingVersionChanges = new Map();

  /** @type {import('websql-configurable/lib/websql/WebSQLDatabase.js').default} */
  var sysdb;
  // Tracks which `CFG.memoryDatabase` value `sysdb` was opened against, so a
  //   later change to that config (e.g. toggling in-memory mode on and back
  //   off) causes `sysdb` to be recreated for the new setting rather than
  //   staying pinned, forever, to whatever it was the first time any database
  //   was created in the process.
  /** @type {string|null|undefined} */
  var sysdbMemoryDatabaseSetting;
  var nameCounter = 0;

  /**
   * @param {string} name
   * @returns {Integer}
   */
  function getLatestCachedWebSQLVersion(name) {
    return Object.keys(websqlDBCache[name]).map(Number).reduce(function (prev, curr) {
      return Math.max(curr, prev);
    }, 0);
  }

  /**
   * @param {string} name
   * @returns {DatabaseFull}
   */
  function getLatestCachedWebSQLDB(name) {
    return websqlDBCache[name] && websqlDBCache[name][getLatestCachedWebSQLVersion(name)];
  }

  /**
   * A cached WebSQL connection (e.g., from a prior `open()`) can keep the
   *  underlying SQLite file handle open even after `IDBDatabase#close()`
   *  (which only flags the connection for closing without releasing the
   *  handle, to allow instance reuse). On Windows, deleting a file while a
   *  handle to it is still open fails with `EBUSY`, so any cached connections
   *  for `name` must be actually closed (and evicted, since they're no longer
   *  usable) before attempting to remove the file.
   * @param {string} name
   * @param {() => void} cb
   * @returns {void}
   */
  function closeCachedWebSQLConnections(name, cb) {
    if (!Object.hasOwn(websqlDBCache, name)) {
      cb();
      return;
    }
    var dbs = Object.values(websqlDBCache[name]);
    delete websqlDBCache[name];
    var remaining = dbs.length;
    if (remaining === 0) {
      cb();
      return;
    }
    dbs.forEach(function (db) {
      var sqliteDB = db._db;
      if (!sqliteDB || !sqliteDB.close) {
        remaining--;
        if (remaining === 0) {
          cb();
        }
        return;
      }
      sqliteDB.close(
      /**
       * @param {Error} err
       * @returns {void}
       */
      function (err) {
        if (err) {
          console.warn('Error closing database connection prior to file removal: ' + err);
        }
        remaining--;
        if (remaining === 0) {
          cb();
        }
      });
    });
  }

  /**
   * @param {OpenDatabase} __openDatabase
   * @param {string} name
   * @param {string} escapedDatabaseName
   * @param {DatabaseDeleted} databaseDeleted
   * @param {(tx: WebSQLTransaction|Error|(Error & {code?: number}), err?: (Error & {code?: number})) => boolean} dbError
   * @returns {void}
   */
  function cleanupDatabaseResources(__openDatabase, name, escapedDatabaseName, databaseDeleted, dbError) {
    var useMemoryDatabase = typeof CFG.memoryDatabase === 'string';
    if (useMemoryDatabase) {
      /* c8 ignore start -- Defensive: only reachable if `websqlDBCache[name]`
         was initialized as an empty placeholder by `open()`'s connection-queue
         setup (`addRequestToConnectionQueue`, above `openDB`) but never
         populated with an actual instance -- e.g. `__openDatabase` throwing
         after a `dbVersions` row already existed for `name` from an earlier,
         successful `open()` -- or if `name` was never added to the cache at
         all. Not reachable via normal, non-tampered API usage. */
      var latestSQLiteDBCached = Object.hasOwn(websqlDBCache, name) ? getLatestCachedWebSQLDB(name) : null;
      if (!latestSQLiteDBCached) {
        console.warn('Could not find a memory database instance to delete.');
        databaseDeleted();
        return;
      }
      /* c8 ignore stop -- see comment above */
      var _sqliteDB = latestSQLiteDBCached._db;
      if (!_sqliteDB || !_sqliteDB.close) {
        console.error('The `openDatabase` implementation does not have the expected `._db.close` method for closing the database');
        return;
      }
      _sqliteDB.close(
      /**
       * @param {Error} err
       * @returns {void}
       */
      function (err) {
        if (err) {
          console.warn('Error closing (destroying) memory database');
          return;
        }
        databaseDeleted();
      });
      return;
    }
    if (fs && CFG.deleteDatabaseFiles !== false) {
      closeCachedWebSQLConnections(name, function () {
        fs.unlink(joinPath(CFG.databaseBasePath || '', escapedDatabaseName), function (err) {
          if (err && err.code !== 'ENOENT') {
            // Ignore if file is already deleted
            var removalError = /** @type {Error & {code?: number}} */
            new Error('Error removing database file: ' + escapedDatabaseName + ' ' + err);
            removalError.code = 0;
            dbError(removalError);
            return;
          }
          databaseDeleted();
        });
      });
      return;
    }
    var sqliteDB = __openDatabase(joinPath(CFG.databaseBasePath || '', escapedDatabaseName), '1', name, CFG.DEFAULT_DB_SIZE);
    sqliteDB.transaction(function (tx) {
      tx.executeSql('SELECT "name" FROM __sys__', [], function (tx, data) {
        var tables = data.rows;
        (function deleteTables(i) {
          if (i >= tables.length) {
            // If all tables are deleted, delete the housekeeping tables
            tx.executeSql('DROP TABLE IF EXISTS __sys__', [], function () {
              databaseDeleted();
            }, dbError);
          } else {
            // Delete all tables in this database, maintained in the sys table
            tx.executeSql('DROP TABLE ' + escapeStoreNameForSQL(unescapeSQLiteResponse(
            // Avoid double-escaping
            /** @type {{name: string}} */
            tables.item(i).name)), [], function () {
              deleteTables(i + 1);
            }, function () {
              /* c8 ignore start -- Defensive: continues deleting the rest
                 even if this specific store's table is already gone (e.g.
                 duplicate `__sys__` rows for the same escaped table name, or
                 external tampering); not reachable via normal API usage. */
              deleteTables(i + 1);
              return false;
              /* c8 ignore stop -- see comment above */
            });
          }
        })(0);
      }, function () {
        /* c8 ignore start -- `__sys__` is always created by `openDB` before this
           database's `dbVersions` row (a prerequisite for reaching this code at
           all) is ever inserted; only reachable if the file was tampered with/
           removed externally afterward. */
        databaseDeleted();
        return false;
        /* c8 ignore stop -- see comment above */
      });
    });
  }

  /**
   * @callback CreateSysDBSuccessCallback
   * @returns {void}
   */

  /**
   * Creates the sysDB to keep track of version numbers for databases.
   * @param {OpenDatabase} __openDatabase
   * @param {CreateSysDBSuccessCallback} success
   * @param {(tx: WebSQLTransaction|(Error & {code?: number})|Error, err?: (Error & {code?: number})) => void} failure
   * @returns {void}
   */
  function createSysDB(__openDatabase, success, failure) {
    /**
     *
     * @param {boolean|WebSQLTransaction|(Error & {code?: number})} tx
     * @param {(Error & {code?: number})} [err]
     * @returns {void}
     */
    function sysDbCreateError(tx, err) {
      var er = webSQLErrback(/** @type {(Error & {code?: number})} */err || tx);
      if (CFG.DEBUG) {
        console.log('Error in sysdb transaction - when creating dbVersions', err);
      }
      failure(er);
    }
    if (sysdb && sysdbMemoryDatabaseSetting === CFG.memoryDatabase) {
      success();
    } else {
      // eslint-disable-next-line unicorn/no-top-level-assignment-in-function -- Needed
      sysdbMemoryDatabaseSetting = CFG.memoryDatabase;
      // eslint-disable-next-line unicorn/no-top-level-assignment-in-function -- Necessary?
      sysdb = __openDatabase(typeof CFG.memoryDatabase === 'string' ? CFG.memoryDatabase : joinPath(typeof CFG.sysDatabaseBasePath === 'string' ? CFG.sysDatabaseBasePath : CFG.databaseBasePath || '', '__sysdb__' + (CFG.addSQLiteExtension !== false ? '.sqlite' : '')), '1', 'System Database', CFG.DEFAULT_DB_SIZE);
      sysdb.transaction(function (systx) {
        systx.executeSql('CREATE TABLE IF NOT EXISTS dbVersions (name BLOB, version INT);', [], function (systx) {
          if (!CFG.useSQLiteIndexes) {
            success();
            return;
          }
          systx.executeSql('CREATE INDEX IF NOT EXISTS dbvname ON dbVersions(name)', [], success, /** @type {SqlErrorCallback} */sysDbCreateError);
        }, /** @type {SqlErrorCallback} */sysDbCreateError);
      }, sysDbCreateError);
    }
  }

  /**
   * IDBFactory Class.
   * @see https://w3c.github.io/IndexedDB/#idl-def-IDBFactory
   * @throws {TypeError}
   * @class
   */
  function IDBFactory() {
    throw new TypeError('Illegal constructor');
  }

  /**
   * @typedef {(
   *   name: string, version: string, displayName: string, estimatedSize: number
   * ) => import('websql-configurable/lib/websql/WebSQLDatabase.js').default} OpenDatabase
   */

  /**
   * @typedef {globalThis.IDBFactory & {
   *   __openDatabase: OpenDatabase,
   *   __connections: {
   *     [key: string]: import('./IDBDatabase.js').IDBDatabaseFull[]
   *   },
   *   __forceClose: (dbName: string, connIdx: Integer, msg: string) => void,
   *   __setConnectionQueueOrigin: (origin?: string) => void
   * }} IDBFactoryFull
   */

  var IDBFactoryAlias = IDBFactory;
  /**
   * @returns {IDBFactoryFull}
   */
  IDBFactory.__createInstance = function () {
    /**
     * @class
     * @this {IDBFactoryFull}
     */
    function IDBFactory() {
      // @ts-expect-error It's ok
      this[Symbol.toStringTag] = 'IDBFactory';
      this.__connections = Object.create(null);
    }
    IDBFactory.prototype = IDBFactoryAlias.prototype;

    // @ts-expect-error It's ok
    return new IDBFactory();
  };

  /**
   * The IndexedDB Method to create a new database and return the DB.
   * @param {string} name
   * @this {IDBFactoryFull}
   * @throws {TypeError} Illegal invocation or no arguments (for database name)
   * @returns {IDBOpenDBRequest}
   */
  IDBFactory.prototype.open = function (name /* , version */) {
    var me = this;
    if (!(me instanceof IDBFactory)) {
      throw new TypeError('Illegal invocation');
    }
    // eslint-disable-next-line prefer-rest-params -- API
    var version = arguments[1];
    if (arguments.length === 0) {
      throw new TypeError('Database name is required');
    }
    if (version !== undefined) {
      version = enforceRange(version, 'unsigned long long');
      if (version === 0) {
        throw new TypeError('Version cannot be 0');
      }
    }
    if (hasNullOrigin()) {
      throw createDOMException('SecurityError', 'Cannot open an IndexedDB database from an opaque origin.');
    }
    var req = IDBOpenDBRequest.__createInstance();
    var calledDbCreateError = false;
    var isRevertingSysdb = false;
    if (CFG.autoName && name === '') {
      // eslint-disable-next-line unicorn/no-top-level-assignment-in-function -- Necessary?
      name = 'autoNamedDatabase_' + nameCounter++;
    }
    name = String(name); // cast to a string
    var sqlSafeName = escapeSQLiteStatement(name);
    var useMemoryDatabase = typeof CFG.memoryDatabase === 'string';
    var useDatabaseCache = CFG.cacheDatabaseInstances !== false || useMemoryDatabase;

    /** @type {string} */
    var escapedDatabaseName;
    // eslint-disable-next-line no-useless-catch -- Possible refactoring
    try {
      escapedDatabaseName = escapeDatabaseNameForSQLAndFiles(name);
      // eslint-disable-next-line sonarjs/no-useless-catch -- Possible refactoring
    } catch (err) {
      throw err; // new TypeError('You have supplied a database name which does not match the currently supported configuration, possibly due to a length limit enforced for Node compatibility.');
    }

    /**
     *
     * @param {WebSQLTransaction|Error|(Error & {code?: number})} tx
     * @param {(Error & {code?: number})} [err]
     * @returns {boolean}
     */
    function dbCreateError(tx, err) {
      if (calledDbCreateError || isRevertingSysdb) {
        return false;
      }
      // Defensive cleanup: `pendingVersionChanges.set(name, ...)` (see
      //   below) runs *before* the `dbVersions` `INSERT`/`UPDATE` it
      //   guards is even attempted, but only `versionSet`'s own
      //   `on__beforecomplete`/`on__preabort` handlers ever clear it --
      //   and `versionSet` never runs at all if that `INSERT`/`UPDATE`,
      //   or an earlier step in this same `open()` flow, fails first.
      //   Without this, such a failure would leave the entry orphaned
      //   forever, silently corrupting `databases()` for any *other*,
      //   unrelated later `open()` call that happens to reuse the same
      //   database name (common in WPT tests, e.g. generic names like
      //   "DB1"/"TestDatabase" reused across different test files in
      //   the same process). A no-op if no entry was ever set.
      pendingVersionChanges.delete(name);
      var er = err ? webSQLErrback(err) : (/** @type {Error} */tx);
      calledDbCreateError = true;
      // Re: why bubbling here (and how cancelable is only really relevant for `window.onerror`) see: https://github.com/w3c/IndexedDB/issues/86
      var evt = createEvent('error', er, {
        bubbles: true,
        cancelable: true
      });
      req.__done = true;
      req.__error = er;
      req.__result = undefined; // Must be undefined if an error per `result` getter
      req.dispatchEvent(evt);
      return false;
    }

    /**
     *
     * @param {WebSQLTransaction} tx
     * @param {DatabaseFull} db
     * @param {Integer} oldVersion
     * @returns {void}
     */
    function setupDatabase(tx, db, oldVersion) {
      tx.executeSql('SELECT "name", "keyPath", "autoInc", "indexList" FROM __sys__', [], function (tx, data) {
        /**
         * @returns {void}
         */
        function finishRequest() {
          req.__result = connection;
          req.__done = true;
        }
        var connection = IDBDatabase.__createInstance(db, name, oldVersion, version, data);
        if (!Object.hasOwn(me.__connections, name)) {
          me.__connections[name] = [];
        }
        me.__connections[name].push(connection);
        if (oldVersion < version) {
          var openConnections = me.__connections[name].slice(0, -1);
          triggerAnyVersionChangeAndBlockedEvents(openConnections, req, oldVersion, version).then(function () {
            // DB Upgrade in progress
            /**
             *
             * @param {WebSQLTransaction} systx
             * @param {boolean|(Error & {code?: number})|DOMException|Error} err
             * @param {(tx?: WebSQLTransaction|(Error & {code?: number}), err?: (Error & {code?: number})|WebSQLResultSet) => boolean} cb
             * @returns {void}
             */
            var sysdbFinishedCb = function sysdbFinishedCb(systx, err, cb) {
              /* c8 ignore start -- This initial definition is always
                 superseded before ever being invoked: the `sysdb.transaction(...)`
                 call below always reaches its `nonstandardTransCb` (4th arg)
                 after this same SQL batch finishes running (since `dbCreateError`
                 always reports errors as "handled" and this call site is never
                 a `readTransaction`), which unconditionally reassigns
                 `sysdbFinishedCb` to a version using the library's own
                 `rollback`/`commit` -- well before any real invocation from
                 `on__beforecomplete`/`on__preabort`/`on__abort` below (those only
                 fire once the upgrade transaction itself later completes/aborts).
                 Kept as a defensive fallback in case that invariant ever changes. */
              if (err) {
                /**
                 * @param {unknown} [errorToShow]
                 * @returns {void}
                 */
                var manualRevert = function manualRevert(errorToShow) {
                  /**
                   * @param {string} [msg]
                   * @throws {Error}
                   * @returns {never}
                   */
                  function reportError(msg) {
                    throw new Error('Unable to roll back upgrade transaction!' + (msg || ''));
                  }
                  sysdb.transaction(function (systx) {
                    // Attempt to revert
                    if (oldVersion === 0) {
                      systx.executeSql('DELETE FROM dbVersions WHERE "name" = ?', [sqlSafeName]);
                    } else {
                      systx.executeSql('UPDATE dbVersions SET "version" = ? WHERE "name" = ?', [oldVersion, sqlSafeName]);
                    }
                  }, function (sqlErr) {
                    isRevertingSysdb = false;
                    cb(sqlErr); // eslint-disable-line promise/no-callback-in-promise -- Convenient
                  }, function () {
                    isRevertingSysdb = false;
                    // eslint-disable-next-line promise/no-callback-in-promise -- Convenient
                    cb(/** @type {(Error & {code?: number})|undefined} */
                    errorToShow || reportError);
                  });
                };
                try {
                  systx.executeSql('ROLLBACK', [], function () {
                    cb(); // eslint-disable-line promise/no-callback-in-promise -- Convenient
                  }, function (tx, sqlErr) {
                    // Browser/Node may fail with expired transaction, so manually revert
                    manualRevert(sqlErr);
                    return false;
                  });
                } catch (e) {
                  // Browser may fail with expired transaction above so
                  //     no choice but to manually revert
                  manualRevert(e);
                }
                return;
              }
              // In browser, should auto-commit
              cb(); // eslint-disable-line promise/no-callback-in-promise -- Convenient
              /* c8 ignore stop -- see comment above */
            };
            sysdb.transaction(function (systx) {
              /**
               * @returns {void}
               */
              function versionSet() {
                var e = /** @type {import('eventtargeter').EventWithProps & Event & IDBVersionChangeEvent} */
                // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
                // @ts-ignore It's ok; needed under some TS versions
                new IDBVersionChangeEvent('upgradeneeded', {
                  oldVersion: oldVersion,
                  newVersion: version
                });
                req.__result = connection;
                connection.__upgradeTransaction = req.__transaction = connection.__versionTransaction = IDBTransaction.__createInstance(connection, connection.objectStoreNames, 'versionchange');
                // Track the upgrade transaction like any other so that a
                //   `close()` during `upgradeneeded` stays pending (not unblocking
                //   other requests) until it finishes, per spec; it is removed
                //   (see `removeUpgradeTransaction`) on complete/abort.
                connection.__transactions.push(req.__transaction);
                var removeUpgradeTransaction = function removeUpgradeTransaction() {
                  var pos = connection.__transactions.indexOf(req.transaction);
                  if (pos !== -1) {
                    connection.__transactions.splice(pos, 1);
                  }
                };
                req.__done = true;
                req.transaction.__addNonRequestToTransactionQueue(
                /**
                 * @param {import('websql-configurable/lib/websql/WebSQLTransaction.js').default} tx
                 * @param {unknown[]} args
                 * @param {(result?: unknown, req?: import('./IDBRequest.js').IDBRequestFull) => void} finished
                 * @returns {void}
                 */
                function onupgradeneeded(tx, args, finished /* , error */) {
                  // Unlike ordinary requests, this dispatch doesn't go through
                  //   `IDBTransaction`'s own `success`/`error` closures, so it must
                  //   open/close the transaction's active-handler window itself.
                  req.transaction.__handlerActive = true;
                  req.dispatchEvent(e);
                  // Give any microtask-scheduled continuation of the
                  //   `upgradeneeded` handler (e.g. a plain
                  //   `Promise.resolve().then(...)`, or an `await`-based
                  //   continuation of a promise resolved from within the handler,
                  //   such as testharness.js's own `EventWatcher`) a chance to
                  //   run -- and still observe the transaction as active -- before
                  //   we deactivate it again, per
                  //   https://github.com/w3c/IndexedDB/issues/87. A single deferred
                  //   tick isn't always enough: an `await`-based continuation can
                  //   take more than one microtask turn to resume (e.g.
                  //   `transaction-lifetime.any.js`'s `EventWatcher`-based
                  //   `await eventWatcher.wait_for('upgradeneeded')`), so retry a
                  //   small, bounded number of times first -- same pattern as
                  //   `IDBTransaction.js`'s `checkQueueEntry` -- rather than
                  //   resetting after only one. Only the flag reset itself is
                  //   deferred here -- unlike `IDBTransaction.js`'s
                  //   `advanceAfterDispatch`, `finished()` (this transaction's own
                  //   queue-advancement/completion signal) still runs
                  //   synchronously, at exactly its previous timing: an earlier
                  //   attempt at deferring `finished()` too raced against unrelated
                  //   test setup that assumed a freshly deleted/created database's
                  //   upgrade transaction had already fully completed by the time
                  //   this function returns.
                  /**
                   * @param {Integer} attemptsLeft
                   * @returns {void}
                   */
                  function deferHandlerActiveReset(attemptsLeft) {
                    if (attemptsLeft <= 0) {
                      req.transaction.__handlerActive = false;
                      return;
                    }
                    queueMicrotask(function () {
                      deferHandlerActiveReset(attemptsLeft - 1);
                    });
                  }
                  deferHandlerActiveReset(10);
                  if (e.__legacyOutputDidListenersThrowError) {
                    logError('Error', 'An error occurred in an upgradeneeded handler attached to request chain', /** @type {Error} */e.__legacyOutputDidListenersThrowError); // We do nothing else with this error as per spec
                    req.transaction.__abortTransaction(createDOMException('AbortError', 'A request was aborted.'));
                    return;
                  }
                  finished();
                });

                // eslint-disable-next-line camelcase -- Clear API
                req.transaction.on__beforecomplete =
                /**
                 * @param {Event & {complete: () => void}} ev
                 * @returns {void}
                 */
                function (ev) {
                  pendingVersionChanges.delete(name);
                  connection.__upgradeTransaction = null;
                  /** @type {import('./IDBDatabase.js').IDBDatabaseFull} */
                  req.__result.__versionTransaction = null;
                  sysdbFinishedCb(systx, false, function () {
                    req.transaction.__callTransFinishedCb(false, function () {
                      ev.complete();
                      req.__transaction = null;
                    });
                    return false;
                  });
                };

                // eslint-disable-next-line camelcase -- Clear API
                req.transaction.on__preabort = function () {
                  isRevertingSysdb = true;
                  pendingVersionChanges.delete(name);
                  connection.__upgradeTransaction = null;
                  // We ensure any cache is deleted before any request error events fire and try to reopen
                  if (useDatabaseCache) {
                    if (Object.hasOwn(websqlDBCache, name)) {
                      delete websqlDBCache[name][version];
                    }
                  }
                };

                // eslint-disable-next-line camelcase -- Clear API
                req.transaction.on__abort = function () {
                  req.__transaction = null;
                  // `readyState` and `result` will be reset anyways by `dbCreateError` but we follow spec.
                  req.__result = undefined;
                  req.__done = false;
                  removeUpgradeTransaction();
                  connection.close();
                  isRevertingSysdb = true;
                  setTimeout(function () {
                    var err = createDOMException('AbortError', 'The upgrade transaction was aborted.');
                    sysdbFinishedCb(systx, err, function (reportError) {
                      if (oldVersion === 0) {
                        cleanupDatabaseResources(me.__openDatabase, name, escapedDatabaseName, dbCreateError.bind(null, err),
                        // @ts-expect-error It's ok
                        reportError || dbCreateError);
                        return false;
                      }
                      dbCreateError(err);
                      return false;
                    });
                  }, 0);
                };

                // eslint-disable-next-line camelcase -- Clear API
                req.transaction.on__complete = function () {
                  removeUpgradeTransaction();
                  if (/** @type {import('./IDBDatabase.js').IDBDatabaseFull} */req.__result.__closePending) {
                    req.__transaction = null;
                    var err = createDOMException('AbortError', 'The connection has been closed.');
                    dbCreateError(err);
                    // Now that the upgrade transaction is done, let anything
                    //   waiting on this closing connection proceed
                    connection.close();
                    return;
                  }
                  // Since this is running directly after `IDBTransaction.complete`,
                  //   there should be a new task. However, while increasing the
                  //   timeout 1ms in `IDBTransaction.__executeRequests` can allow
                  //   `IDBOpenDBRequest.onsuccess` to trigger faster than a new
                  //   transaction as required by "transaction-create_in_versionchange" in
                  //   w3c/Transaction.js (though still on a timeout separate from this
                  //   preceding `IDBTransaction.oncomplete`), this causes a race condition
                  //   somehow with old transactions (e.g., for the Mocha test,
                  //   in `IDBObjectStore.deleteIndex`, "should delete an index that was
                  //   created in a previous transaction").
                  // setTimeout(() => {

                  finishRequest();
                  req.__transaction = null;
                  var e = createEvent('success');
                  req.dispatchEvent(e);
                  // });
                };
              }
              pendingVersionChanges.set(name, {
                oldVersion: oldVersion,
                newVersion: version
              });
              if (oldVersion === 0) {
                systx.executeSql('INSERT INTO dbVersions VALUES (?,?)', [sqlSafeName, version], versionSet, dbCreateError);
              } else {
                systx.executeSql('UPDATE dbVersions SET "version" = ? WHERE "name" = ?', [version, sqlSafeName], versionSet, dbCreateError);
              }
            }, dbCreateError, undefined, function (currentTask, err, done, rollback, commit) {
              // Defensive fallback, not reachable in practice: same reasoning
              //   as `deleteDatabase`'s own `nonstandardTransCb` below
              //   (`currentTask.readOnly` is always false here, and
              //   `dbCreateError` always returns `false`, so `err` is never
              //   truthy either).
              /* c8 ignore start -- see comment above */
              if (currentTask.readOnly || err) {
                return true;
              }
              /* c8 ignore stop -- see comment above */
              sysdbFinishedCb = function sysdbFinishedCb(systx, err, cb) {
                if (err) {
                  rollback(err,
                  /**
                   * @param {Error} [reportError]
                   * @returns {void}
                   */
                  function (reportError) {
                    sysdb.transaction(function (systx) {
                      if (oldVersion === 0) {
                        systx.executeSql('DELETE FROM dbVersions WHERE "name" = ?', [sqlSafeName]);
                      } else {
                        systx.executeSql('UPDATE dbVersions SET "version" = ? WHERE "name" = ?', [oldVersion, sqlSafeName]);
                      }
                    },
                    // Deeply-nested defensive path: only reached if
                    //   the *revert* SQL (undoing the `dbVersions`
                    //   INSERT/UPDATE after the original version-
                    //   upgrade itself already failed) fails a
                    //   *second* time. Not feasibly triggerable
                    //   without fault-injecting the underlying SQL
                    //   driver on this specific, already-failing
                    //   revert statement.
                    function (sqlErr) {
                      /* c8 ignore next 2 -- see comment above */
                      isRevertingSysdb = false;
                      cb(sqlErr); // eslint-disable-line promise/no-callback-in-promise -- Convenient
                    }, function () {
                      isRevertingSysdb = false;
                      cb(reportError); // eslint-disable-line promise/no-callback-in-promise -- Convenient
                    });
                  });
                } else {
                  commit(cb);
                }
              };
              return false;
            });
            return undefined;
          }).catch(function (err) {
            /* c8 ignore start -- Purely defensive: nothing in
               `triggerAnyVersionChangeAndBlockedEvents`'s promise chain
               (or this `.then()` continuation above) ever rejects/throws
               under any reachable application-level condition -- all of
               its continuations resolve cleanly, and its `dispatchEvent`
               calls are deliberately fire-and-forget ("No need to catch
               errors"), running inside a `setTimeout` where a listener
               throwing becomes an uncaught exception in that macrotask
               rather than a promise rejection here. This exists solely
               to surface a truly-unexpected internal bug via the console
               before rethrowing, not to handle a real, testable error path. */
            console.log('Error within `triggerAnyVersionChangeAndBlockedEvents`');
            throw err;
            /* c8 ignore stop -- see comment above */
          });
        } else {
          finishRequest();
          var e = createEvent('success');
          req.dispatchEvent(e);
        }
      }, dbCreateError);
    }

    /**
     *
     * @param {Integer} oldVersion
     * @returns {void}
     */
    function openDB(oldVersion) {
      /** @type {DatabaseFull} */
      var db;
      if (version === undefined) {
        // Resolve before use as a cache key below, or a `open(name)` call
        //  (no explicit version) would cache/look up under `undefined`
        //  instead of the actual version, causing a second, separate
        //  connection to be opened for the same database on reopen.
        version = oldVersion || 1;
      }
      if ((useMemoryDatabase || useDatabaseCache) && Object.hasOwn(websqlDBCache, name) && Object.hasOwn(websqlDBCache[name], version)) {
        db = websqlDBCache[name][version];
      } else {
        db = /** @type {DatabaseFull} */me.__openDatabase(useMemoryDatabase ? (/** @type {string} */CFG.memoryDatabase) : joinPath(CFG.databaseBasePath || '', escapedDatabaseName), '1', name, CFG.DEFAULT_DB_SIZE);
        if (useDatabaseCache) {
          /* c8 ignore start -- Defensive: by the time `openDB` runs,
             `websqlDBCache[name]` has always already been created by
             `addRequestToConnectionQueue`'s own callback above (guarded
             by this same `useDatabaseCache` condition), which always
             runs first and unconditionally ensures the entry exists
             before ever calling `openDB`. Kept as a safety net in case
             that invariant ever changes. */
          if (!Object.hasOwn(websqlDBCache, name)) {
            websqlDBCache[name] = Object.create(null);
          }
          /* c8 ignore stop -- see comment above */
          websqlDBCache[name][version] = db;
        }
      }
      if (oldVersion > version) {
        var err = createDOMException('VersionError', 'An attempt was made to open a database using a lower version than the existing version.', version);
        if (useDatabaseCache) {
          setTimeout(function () {
            dbCreateError(err);
          }, 0);
        } else {
          dbCreateError(err);
        }
        return;
      }
      db.transaction(function (tx) {
        tx.executeSql('CREATE TABLE IF NOT EXISTS __sys__ (name BLOB, keyPath BLOB, autoInc BOOLEAN, indexList BLOB, currNum INTEGER)', [], function () {
          /**
           * @returns {void}
           */
          function setup() {
            setupDatabase(tx, db, oldVersion);
          }
          if (!CFG.createIndexes) {
            setup();
            return;
          }
          tx.executeSql('CREATE INDEX IF NOT EXISTS sysname ON __sys__(name)', [], setup, dbCreateError);
        }, /** @type {SqlErrorCallback} */dbCreateError);
      }, dbCreateError);
    }
    addRequestToConnectionQueue(req, name, /* origin */undefined, function () {
      var latestCachedVersion;
      if (useDatabaseCache) {
        if (!Object.hasOwn(websqlDBCache, name)) {
          websqlDBCache[name] = Object.create(null);
        }
        latestCachedVersion = getLatestCachedWebSQLVersion(name);
      }
      if (latestCachedVersion) {
        openDB(latestCachedVersion);
      } else {
        createSysDB(me.__openDatabase, function () {
          sysdb.readTransaction(function (sysReadTx) {
            sysReadTx.executeSql('SELECT "version" FROM dbVersions WHERE "name" = ?', [sqlSafeName], function (sysReadTx, data) {
              if (data.rows.length === 0) {
                // Database with this name does not exist
                openDB(0);
              } else {
                openDB(/** @type {{version: Integer}} */data.rows.item(0).version);
              }
            }, dbCreateError);
          }, dbCreateError);
        }, dbCreateError);
      }
    });
    return req;
  };

  /**
   * Deletes a database.
   * @param {string} name
   * @this {IDBFactoryFull}
   * @returns {IDBOpenDBRequest}
   */
  IDBFactory.prototype.deleteDatabase = function (name) {
    var me = this;
    if (!(me instanceof IDBFactory)) {
      throw new TypeError('Illegal invocation');
    }
    if (arguments.length === 0) {
      throw new TypeError('Database name is required');
    }
    if (hasNullOrigin()) {
      throw createDOMException('SecurityError', 'Cannot delete an IndexedDB database from an opaque origin.');
    }
    name = String(name); // cast to a string
    var sqlSafeName = escapeSQLiteStatement(name);

    /** @type {string} */
    var escapedDatabaseName;
    // eslint-disable-next-line no-useless-catch -- Possible refactoring
    try {
      escapedDatabaseName = escapeDatabaseNameForSQLAndFiles(name);
      // eslint-disable-next-line sonarjs/no-useless-catch -- Possible refactoring
    } catch (err) {
      throw err; // throw new TypeError('You have supplied a database name which does not match the currently supported configuration, possibly due to a length limit enforced for Node compatibility.');
    }
    var useMemoryDatabase = typeof CFG.memoryDatabase === 'string';
    var useDatabaseCache = CFG.cacheDatabaseInstances !== false || useMemoryDatabase;
    var req = IDBOpenDBRequest.__createInstance();
    var calledDBError = false;
    var version = 0;

    /**
     *
     * @param {boolean} err
     * @param {(erred?: boolean) => void} cb
     * @returns {void}
     */
    var sysdbFinishedCbDelete = function sysdbFinishedCbDelete(err, cb) {
      cb(err);
    };

    // Although the spec has no specific conditions where an error
    //  may occur in `deleteDatabase`, it does provide for
    //  `UnknownError` as we may require upon a SQL deletion error
    /**
     *
     * @param {WebSQLTransaction|(Error & {code?: number})|Error} tx
     * @param {(Error & {code?: number})|boolean} [err]
     * @returns {boolean}
     */
    function dbError(tx, err) {
      if (calledDBError) {
        return false;
      }
      // Must be set synchronously (not inside the `sysdbFinishedCbDelete` callback below) to
      //  guard against reentrancy: `sysdbFinishedCbDelete` -> `rollback`/`commit` -> websql-configurable's
      //  `done()` -> `currentTask.errorCallback(er)`, which is this very `dbError`, calling back into
      //  us before the first invocation has finished. Without this, a second rollback/commit gets
      //  issued on the shared `sysdb` connection after it has already moved on to the next queued
      //  transaction, corrupting that connection's task queue (see issue with unrelated `open()` calls
      //  failing/crashing after a `deleteDatabase` file-removal error).
      calledDBError = true;
      var er = webSQLErrback(/** @type {(Error & {code?: number})} */err || tx);
      sysdbFinishedCbDelete(true, function () {
        req.__done = true;
        req.__error = er;
        req.__result = undefined; // Must be undefined if an error per `result` getter
        // Re: why bubbling here (and how cancelable is only really relevant for `window.onerror`) see: https://github.com/w3c/IndexedDB/issues/86
        var e = createEvent('error', er, {
          bubbles: true,
          cancelable: true
        });
        req.dispatchEvent(e);
      });
      return false;
    }
    addRequestToConnectionQueue(req, name, /* origin */undefined, function (req) {
      createSysDB(me.__openDatabase, function () {
        // function callback (cb) { cb(); }
        // callback(function () {

        /**
         * @returns {void}
         */
        function completeDatabaseDelete() {
          req.__result = undefined;
          req.__done = true;
          var e = /** @type {Event & IDBVersionChangeEvent} */
          // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
          // @ts-ignore It's ok; needed under some TS versions
          new IDBVersionChangeEvent('success', {
            oldVersion: version,
            newVersion: null
          });
          req.dispatchEvent(e);
        }

        /** @type {DatabaseDeleted} */
        function databaseDeleted() {
          sysdbFinishedCbDelete(false, function () {
            if (useDatabaseCache && Object.hasOwn(websqlDBCache, name)) {
              delete websqlDBCache[name]; // New calls will treat as though never existed
            }
            delete me.__connections[name];
            completeDatabaseDelete();
          });
        }
        sysdb.readTransaction(function (sysReadTx) {
          sysReadTx.executeSql('SELECT "version" FROM dbVersions WHERE "name" = ?', [sqlSafeName], function (sysReadTx, data) {
            if (data.rows.length === 0) {
              completeDatabaseDelete();
              return undefined;
            }
            var _data$rows$item = /** @type {{version: Integer}} */data.rows.item(0);
            version = _data$rows$item.version;
            var openConnections = me.__connections[name] || [];
            triggerAnyVersionChangeAndBlockedEvents(openConnections, req, version, null).then(function () {
              // Since we need two databases which can't be in a single transaction, we
              //  do this deleting from `dbVersions` first since the `__sys__` deleting
              //  only impacts file memory whereas this one is critical for avoiding it
              //  being found via `open` or `databases`; however, we will
              //  avoid committing anyways until all deletions are made and rollback the
              //  `dbVersions` change if they fail
              sysdb.transaction(function (systx) {
                systx.executeSql('DELETE FROM dbVersions WHERE "name" = ? ', [sqlSafeName], function () {
                  // Todo: We should also check whether `dbVersions` is empty and if so, delete upon
                  //    `deleteDatabaseFiles` config. We also ought to do this when aborting (see
                  //    above code with `DELETE FROM dbVersions`)
                  cleanupDatabaseResources(me.__openDatabase, name, escapedDatabaseName, databaseDeleted, dbError);
                }, dbError);
              }, dbError, undefined, function (currentTask, err, done, rollback, commit) {
                /* c8 ignore start -- Defensive fallback, not reachable in
                   practice: `currentTask.readOnly` is always `false` here
                   (this callback is only ever attached to the writable
                   `sysdb.transaction(...)` call above, never to a
                   `sysdb.readTransaction(...)`), and `err` can only be
                   truthy if the `DELETE FROM dbVersions` statement's own
                   error callback (`dbError`) reports the failure back to
                   `websql-configurable` as unhandled -- but `dbError`
                   deliberately always `return`s `false`, which tells the
                   library the error was already handled (and to keep
                   `err` falsy here), precisely so this custom
                   `sysdbFinishedCbDelete` rollback/commit path below is
                   used instead of the library's own default rollback. */
                if (currentTask.readOnly || err) {
                  return true;
                }
                /* c8 ignore stop -- see comment above */
                sysdbFinishedCbDelete = function sysdbFinishedCbDelete(err, cb) {
                  if (err) {
                    rollback(err, cb);
                  } else {
                    commit(cb);
                  }
                };
                return false;
              });
              return undefined;
              // @ts-expect-error It's ok
            }).catch(dbError);
            return undefined;
          }, dbError);
        });
      }, dbError);
    });
    return req;
  };

  /**
   *
   * @param {import('./Key.js').Key} key1
   * @param {import('./Key.js').Key} key2
   * @throws {TypeError}
   * @returns {number}
   */
  IDBFactory.prototype.cmp = function (key1, key2) {
    if (!(this instanceof IDBFactory)) {
      throw new TypeError('Illegal invocation');
    }
    if (arguments.length < 2) {
      throw new TypeError('You must provide two keys to be compared');
    }
    // We use encoding facilities already built for proper sorting;
    //   the following "conversions" are for validation only
    convertValueToKeyRethrowingAndIfInvalid(key1);
    convertValueToKeyRethrowingAndIfInvalid(key2);
    return cmp(key1, key2);
  };

  /**
   * May return outdated information if a database has since been deleted.
   * @see https://github.com/w3c/IndexedDB/pull/240/files
   * @this {IDBFactoryFull}
   * @returns {Promise<{
   *   name?: string,
   *   version?: Integer
   * }[]>}
   */
  IDBFactory.prototype.databases = function () {
    var me = this;
    var calledDbCreateError = false;
    // Snapshotted *now*, synchronously, at call time -- not read later
    // from inside the SQL query's callback below, which runs on a
    //   deferred macrotask (see `websql-configurable`'s `SQLiteDatabase#exec`) and so
    //   could otherwise race against (and lose to) an in-flight upgrade's
    //   own commit/abort handler clearing its `pendingVersionChanges`
    //   entry in the meantime -- which would make this method incorrectly
    //   reflect a since-committed change that hadn't committed yet when
    //   it was actually called.
    var pendingVersionChangesSnapshot = new Map(pendingVersionChanges);
    return new Promise(function (resolve, reject) {
      // eslint-disable-line promise/avoid-new -- Own polyfill
      if (!(me instanceof IDBFactory)) {
        throw new TypeError('Illegal invocation');
      }
      if (hasNullOrigin()) {
        throw createDOMException('SecurityError', 'Cannot get IndexedDB database names from an opaque origin.');
      }
      /**
       *
       * @param {true|WebSQLTransaction|(Error & {code?: number})|DOMException|Error} tx
       * @param {(Error & {code?: number})|DOMException|Error} [err]
       * @returns {boolean}
       */
      function dbGetDatabaseNamesError(tx, err) {
        if (calledDbCreateError) {
          return false;
        }
        var er = err ? webSQLErrback(/** @type {(Error & {code?: number})} */err) : tx;
        calledDbCreateError = true;
        reject(er);
        return false;
      }
      createSysDB(me.__openDatabase, function () {
        sysdb.readTransaction(function (sysReadTx) {
          sysReadTx.executeSql('SELECT "name", "version" FROM dbVersions', [], function (sysReadTx, data) {
            var dbNames = [];
            for (var i = 0; i < data.rows.length; i++) {
              var _data$rows$item2 = /** @type {{name: string, version: Integer}} */data.rows.item(i),
                encodedName = _data$rows$item2.name,
                version = _data$rows$item2.version;
              var name = unescapeSQLiteResponse(encodedName);
              // A row for a database whose creation/upgrade hasn't
              //   committed yet (see `pendingVersionChanges`) must
              //   not reflect that in-flight change: a brand new
              //   database (`oldVersion === 0`) isn't reported at
              //   all until its creation commits, and an existing
              //   database being upgraded is still reported, but
              //   with its pre-upgrade version.
              var pending = pendingVersionChangesSnapshot.get(name);
              if (pending) {
                if (pending.oldVersion === 0) {
                  continue;
                }
                dbNames.push({
                  name: name,
                  version: pending.oldVersion
                });
                continue;
              }
              dbNames.push({
                name: name,
                version: version
              });
            }
            resolve(dbNames);
          }, dbGetDatabaseNamesError);
        }, dbGetDatabaseNamesError);
      }, dbGetDatabaseNamesError);
    });
  };

  /**
   * This is provided to facilitate unit-testing of the
   *  closing of a database connection with a forced flag:
   * <https://w3c.github.io/IndexedDB/#steps-for-closing-a-database-connection>.
   * @param {string} dbName
   * @param {Integer} connIdx
   * @param {string} msg
   * @throws {TypeError}
   * @this {IDBFactoryFull}
   * @returns {void}
   */
  IDBFactory.prototype.__forceClose = function (dbName, connIdx, msg) {
    var me = this;
    /**
     *
     * @param {import('./IDBDatabase.js').IDBDatabaseFull} conn
     * @returns {void}
     */
    function forceClose(conn) {
      conn.__forceClose(msg);
    }
    if (isNullish(dbName)) {
      Object.values(me.__connections).forEach(function (connections) {
        connections.forEach(function (connection) {
          forceClose(connection);
        });
      });
    } else if (!Object.hasOwn(me.__connections, dbName)) {
      console.log('No database connections with that name to force close');
    } else if (isNullish(connIdx)) {
      me.__connections[dbName].forEach(function (conn) {
        forceClose(conn);
      });
      // eslint-disable-next-line unicorn/prefer-number-is-safe-integer -- Ok
    } else if (!Number.isInteger(connIdx) || connIdx < 0 || connIdx > me.__connections[dbName].length - 1) {
      throw new TypeError('If providing an argument, __forceClose must be called with a ' + 'numeric index to indicate a specific connection to close');
    } else {
      forceClose(me.__connections[dbName][connIdx]);
    }
  };

  /**
   *
   * @param {string} [origin]
   * @returns {void}
   */
  IDBFactory.prototype.__setConnectionQueueOrigin = function () {
    var origin = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : getOrigin();
    connectionQueue[origin] = Object.create(null);
  };
  IDBFactory.prototype[Symbol.toStringTag] = 'IDBFactoryPrototype';

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  setOperationNames(IDBFactory.prototype);
  Object.defineProperty(IDBFactory, 'prototype', {
    writable: false
  });
  /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

  var shimIndexedDB$1 = IDBFactory.__createInstance();

  var readonlyProperties = /** @type {const} */['key', 'primaryKey', 'value'];

  /* eslint-disable jsdoc/valid-types -- pratt parser bug */
  /**
   * @typedef {{
   *   [Symbol.toStringTag]: 'IDBRecord',
   *   __key: import('./Key.js').Key,
   *   __primaryKey: import('./Key.js').Key,
   *   __value: import('./Key.js').Value,
   *   key: import('./Key.js').Key,
   *   primaryKey: import('./Key.js').Key,
   *   value: import('./Key.js').Value
   * }} IDBRecordFull
   */
  /* eslint-enable jsdoc/valid-types -- pratt parser bug */

  /**
   * The record type returned by `IDBObjectStore`/`IDBIndex#getAllRecords()`
   *   (IndexedDB 3.0). Structured the same way as `IDBCursor` -- a public
   *   constructor that always throws, with real instances only ever produced
   *   internally via `__createInstance` -- so a record can't be directly
   *   instantiated by script.
   * @see https://w3c.github.io/IndexedDB/#record-interface
   * @throws {TypeError}
   * @class
   */
  function IDBRecord() {
    throw new TypeError('Illegal constructor');
  }
  var IDBRecordAlias = IDBRecord;

  /**
   * @param {import('./Key.js').Key} key
   * @param {import('./Key.js').Key} primaryKey
   * @param {import('./Key.js').Value} value
   * @returns {IDBRecordFull}
   */
  IDBRecord.__createInstance = function (key, primaryKey, value) {
    /**
     * @class
     * @this {IDBRecordFull}
     */
    function IDBRecord() {
      // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
      // @ts-ignore Should be ok
      this[Symbol.toStringTag] = 'IDBRecord';
      this.__key = key;
      this.__primaryKey = primaryKey;
      this.__value = value;
    }
    IDBRecord.prototype = IDBRecordAlias.prototype;

    // @ts-expect-error Properties added below on the shared prototype
    return new IDBRecord();
  };
  IDBRecord.prototype[Symbol.toStringTag] = 'IDBRecordPrototype';

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  setOperationNames(IDBRecord.prototype);
  setOperationNames(IDBRecord);

  // Defined once on the shared prototype (rather than per-instance, as
  //   `util.defineReadonlyProperties` would) since WPT's `assert_idl_attribute`
  //   specifically requires these to be inherited, not own, properties.
  readonlyProperties.forEach(function (prop) {
    Object.defineProperty(IDBRecord.prototype, '__' + prop, {
      enumerable: false,
      configurable: false,
      writable: true
    });
    // We must resort to this to get "get <name>" as the function `name` for
    //   proper IDL.
    var o = _defineAccessor("get", {}, prop, function () {
      // This is defined on the *shared* prototype (see above), so,
      //   unlike a per-instance getter, it's reachable by calling it
      //   directly on `IDBRecord.prototype` itself (not a real
      //   instance) -- WebIDL requires that to throw.
      if (!(this instanceof IDBRecordAlias)) {
        throw new TypeError('Illegal invocation');
      }
      // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
      // @ts-ignore `this` is a real instance past the check above (not an issue in TS7)
      return this['__' + prop];
    });
    var desc = /** @type {PropertyDescriptor} */
    Object.getOwnPropertyDescriptor(o, prop);
    Object.defineProperty(IDBRecord.prototype, prop, desc);
  });
  Object.defineProperty(IDBRecord, 'prototype', {
    writable: false
  });

  var cursorDirections = ['next', 'prev', 'nextunique', 'prevunique'];

  /**
   * @typedef {number} Integer
   */

  /**
   * @typedef {import('websql-configurable/lib/websql/WebSQLTransaction.js').default} WebSQLTransaction
   */

  /**
   * @typedef {IDBCursor & {
   *   primaryKey: import('./Key.js').Key|null|undefined,
   *   key:  import('./Key.js').Key|null|undefined,
   *   direction: string,
   *   source: import('./IDBObjectStore.js').IDBObjectStoreFull|
   *     import('./IDBIndex.js').IDBIndexFull,
   *   __request: import('./IDBRequest.js').IDBRequestFull,
   *   __advanceCount: Integer|undefined,
   *   __indexSource: boolean,
   *   __key: import('./Key.js').Key|null|undefined,
   *   __primaryKey: import('./Key.js').Key|null|undefined,
   *   __value: import('./Key.js').Value,
   *   __store: import('./IDBObjectStore.js').IDBObjectStoreFull,
   *   __range: import('./IDBKeyRange.js').IDBKeyRangeFull|undefined,
   *   __keyColumnName: string,
   *   __valueColumnName: string,
   *   __keyOnly: boolean,
   *   __valueDecoder: {
   *     decode: (str: string) => import('./Key.js').Value,
   *   },
   *   __count: boolean,
   *   __prefetchedIndex: Integer,
   *   __prefetchedData: null|{
   *     length: number;
   *     item(index: number): unknown;
   *   }|{
   *     data: RowItemNonNull[],
   *     length: Integer,
   *     item: (index: Integer) => RowItemNonNull
   *   },
   *   __multiEntryIndex: boolean,
   *   __unique: boolean,
   *   __sqlDirection: "DESC"|"ASC",
   *   __matchedKeys: {[key: string]: true},
   *   __storedKey: string|undefined,
   *   __storedPrimaryKey: string|undefined,
   *   __multiEntryExhausted: boolean,
   *   __invalidateCache: () => void,
   *   __gotValue: boolean,
   *   __find: (
   *     key: import('./Key.js').Key|undefined,
   *     primaryKey: import('./Key.js').Key|undefined,
   *     tx: WebSQLTransaction,
   *     success: KeySuccess,
   *     error: FindError,
   *     recordsToLoad?: Integer
   *   ) => void,
   *   __findBasic: (
   *     key: import('./Key.js').Key|undefined,
   *     primaryKey: import('./Key.js').Key|undefined,
   *     tx: WebSQLTransaction,
   *     success: KeySuccess,
   *     error: FindError,
   *     recordsToLoad: Integer|undefined
   *   ) => void,
   *   __findMultiEntry: (
   *     key: import('./Key.js').Key|undefined,
   *     primaryKey: import('./Key.js').Key|undefined,
   *     tx: WebSQLTransaction,
   *     success: KeySuccess,
   *     error: FindError,
   *     recordsToLoad?: Integer
   *   ) => void,
   *   __onsuccess: (success: SuccessArg) => SuccessCallback,
   *   __decode: (
   *     rowItem: RowItemNonNull,
   *     callback: (
   *       key: import('./Key.js').Key|undefined,
   *       val: import('./Key.js').Value,
   *       primaryKey: import('./Key.js').Key|undefined,
   *       encKey?: string,
   *       rowItem?: RowItemNonNull
   *     ) => void,
   *     errback: (err: Error|DOMException) => void
   *   ) => void,
   *   __setStoredPosition: (rowItem: RowItemNonNull|undefined) => void,
   *   __hasStoredKey: (rowItem: RowItemNonNull) => boolean,
   *   __sourceOrEffectiveObjStoreDeleted: () => void,
   *   __continue: (key?: import('./Key.js').Key, advanceContinue?: boolean) => void,
   *   __continueFinish: (
   *     key: import('./Key.js').Key|undefined,
   *     primaryKey: import('./Key.js').Key|undefined,
   *     advanceState: boolean
   *   ) => void
   * }} IDBCursorFull
   */

  /**
   * @typedef {IDBCursorFull & {
   *   __request: import('./IDBRequest.js').IDBRequestFull,
   *   value: import('./Key.js').Value,
   * }} IDBCursorWithValueFull
   */

  /**
   * @class
   * @throws {TypeError}
   */
  function IDBCursor() {
    throw new TypeError('Illegal constructor');
  }
  var IDBCursorAlias = IDBCursor;

  /* eslint-disable func-name-matching -- API */
  /**
   * The IndexedDB Cursor Object.
   * @see https://dvcs.w3.org/hg/IndexedDB/raw-file/tip/Overview.html#idl-def-IDBCursor
   * @param {IDBKeyRange} query
   * @param {string} direction
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull|
   *   import('./IDBIndex.js').IDBIndexFull} source
   * @param {string} keyColumnName
   * @param {string} valueColumnName
   * @param {boolean} [count]
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.__super = function IDBCursor(query, direction, store, source, keyColumnName, valueColumnName, count) {
    /* eslint-enable func-name-matching -- API */
    // @ts-expect-error Should be ok
    this[Symbol.toStringTag] = 'IDBCursor';
    defineReadonlyProperties(this, ['key', 'primaryKey', 'request']);
    IDBObjectStore.__invalidStateIfDeleted(store);
    this.__indexSource = instanceOf(source, IDBIndex);
    if (this.__indexSource) {
      IDBIndex.__invalidStateIfDeleted(/** @type {import('./IDBIndex.js').IDBIndexFull} */source);
    }
    IDBTransaction.__assertActive(store.transaction);
    var range = convertValueToKeyRange(query);
    if (direction !== undefined && !cursorDirections.includes(direction)) {
      throw new TypeError(direction + 'is not a valid cursor direction');
    }
    Object.defineProperties(this, {
      // Babel is not respecting default writable false here, so make explicit
      source: {
        writable: false,
        value: source
      },
      direction: {
        writable: false,
        value: direction || 'next'
      }
    });
    this.__key = undefined;
    this.__primaryKey = undefined;
    this.__storedKey = undefined;
    this.__storedPrimaryKey = undefined;
    this.__store = store;
    this.__range = range;
    this.__request = IDBRequest.__createInstance();
    this.__request.__source = source;
    this.__request.__transaction = this.__store.transaction;
    this.__keyColumnName = keyColumnName;
    this.__valueColumnName = valueColumnName;
    this.__keyOnly = valueColumnName === 'key';
    this.__valueDecoder = this.__keyOnly ? Key : Sca;
    this.__count = Boolean(count);
    this.__prefetchedIndex = -1;
    this.__multiEntryExhausted = false;
    this.__multiEntryIndex = this.__indexSource ? 'multiEntry' in source && source.multiEntry : false;
    this.__unique = this.direction.includes('unique');
    this.__sqlDirection = ['prev', 'prevunique'].includes(this.direction) ? 'DESC' : 'ASC';
    if (range !== undefined) {
      // Encode the key range and cache the encoded values, so we don't have to re-encode them over and over
      range.__lowerCached = range.lower !== undefined && _encode(range.lower, this.__multiEntryIndex);
      range.__upperCached = range.upper !== undefined && _encode(range.upper, this.__multiEntryIndex);
    }
    this.__gotValue = true;
    this.continue();
  };

  /**
   *
   * @param {IDBKeyRange} query
   * @param {string} direction
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull|
   *   import('./IDBIndex.js').IDBIndexFull} source
   * @param {string} keyColumnName
   * @param {string} valueColumnName
   * @param {boolean} [count]
   * @returns {IDBCursorFull}
   */
  IDBCursor.__createInstance = function (query, direction, store, source, keyColumnName, valueColumnName, count) {
    var IDBCursor = IDBCursorAlias.__super;
    IDBCursor.prototype = IDBCursorAlias.prototype;

    // @ts-expect-error It's ok
    return new IDBCursor(query, direction, store, source, keyColumnName, valueColumnName, count);
  };

  /**
   *
   * @param {import('./Key.js').Key|undefined} key
   * @param {import('./Key.js').Key|undefined} primaryKey
   * @param {WebSQLTransaction} tx
   * @param {KeySuccess} success
   * @param {FindError} error
   * @param {Integer} [recordsToLoad]
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.__find = function (key, primaryKey, tx, success, error, recordsToLoad) {
    if (this.__multiEntryIndex) {
      this.__findMultiEntry(key, primaryKey, tx, success, error);
    } else {
      this.__findBasic(key, primaryKey, tx, success, error, recordsToLoad);
    }
  };

  /**
   * @typedef {(
   *   k: import('./Key.js').Key|undefined,
   *   val: import('./Key.js').Value,
   *   primKey: import('./Key.js').Key|undefined,
   *   encKey?: string,
   *   rowItem?: RowItemNonNull
   * ) => void} KeySuccess
   */

  /**
   * @typedef {(tx: WebSQLTransaction|Error|DOMException|(Error & {code?: number}), err?: (Error & {code?: number})) => void} FindError
   */

  /**
   *
   * @param {undefined|import('./Key.js').Key} key
   * @param {undefined|import('./Key.js').Key} primaryKey
   * @param {WebSQLTransaction} tx
   * @param {KeySuccess} success
   * @param {FindError} error
   * @param {Integer|undefined} recordsToLoad
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.__findBasic = function (key, primaryKey, tx, success, error) {
    var recordsToLoad = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 1;
    var me = this;
    var quotedKeyColumnName = sqlQuote(me.__keyColumnName);
    var quotedKey = sqlQuote('key');
    var sql = ['SELECT * FROM', escapeStoreNameForSQL(me.__store.__currentName)];

    /** @type {string[]} */
    var sqlValues = [];
    sql.push('WHERE', quotedKeyColumnName, 'NOT NULL');
    setSQLForKeyRange(me.__range, quotedKeyColumnName, sql, sqlValues, true, true);

    // Determine the ORDER BY direction based on the cursor.
    var direction = me.__sqlDirection;
    var op = direction === 'ASC' ? '>' : '<';

    // The targets of `continue(key)` and `continuePrimaryKey()` are escaped
    //   to match the stored strings (e.g., `^` -> `^^`).
    if (primaryKey !== undefined) {
      sql.push('AND', quotedKey, op + '= ?');
      // Key.convertValueToKey(primaryKey); // Already checked by `continuePrimaryKey`
      sqlValues.push(escapeSQLiteStatement(/** @type {string} */_encode(primaryKey)));
    }
    if (key !== undefined) {
      sql.push('AND', quotedKeyColumnName, op + '= ?');
      // Key.convertValueToKey(key); // Already checked by `continue` or `continuePrimaryKey`
      sqlValues.push(escapeSQLiteStatement(/** @type {string} */_encode(key)));
    } else if (me.__storedKey !== undefined) {
      // Resume from the key (and primary key) of the last row as SQLite
      //   stores them, not from `Key.encode(me.__key)`: the stored strings
      //   are escaped, and some numbers (e.g., `1764688573.503`) re-encode
      //   one step lower after a decode, which re-admits the last row
      //   forever.
      if (!me.__unique && me.__keyColumnName !== 'key' && me.__storedPrimaryKey !== undefined) {
        // A plain `continue()` on a non-unique index cursor must find
        //   the next record strictly after the (key, primaryKey) pair
        //   this cursor last returned -- a scalar `key > lastKey` alone
        //   would wrongly exclude a *different*, not-yet-visited record
        //   that's still tied on key with the last one (e.g. another
        //   record that always had that same indexed value), and would
        //   also wrongly re-admit the *same* record forever if a
        //   same-transaction `update()` bumped its own key back above
        //   the threshold, since a scalar comparison can't distinguish
        //   "some other record newly tied" from "this record moved
        //   past its own last position." Comparing the full tuple (via
        //   this OR) against both key and primary key resolves both.
        sql.push('AND (', quotedKeyColumnName, op, '?', 'OR (', quotedKeyColumnName, '= ?', 'AND', quotedKey, op, '?))');
        sqlValues.push(me.__storedKey, me.__storedKey, me.__storedPrimaryKey);
      } else {
        sql.push('AND', quotedKeyColumnName, op + ' ?');
        sqlValues.push(me.__storedKey);
      }
    }
    if (!me.__count) {
      // 1. Sort by key
      sql.push('ORDER BY', quotedKeyColumnName, direction);
      if (me.__keyColumnName !== 'key') {
        // Avoid adding 'key' twice
        if (!me.__unique) {
          // 2. Sort by primaryKey (if defined and not unique)
          // 3. Sort by position (if defined)
          sql.push(',', quotedKey, direction);
        } else if (me.direction === 'prevunique') {
          // Sort by first record with key matching
          sql.push(',', quotedKey, 'ASC');
        }
      }
      if (!me.__unique && me.__indexSource) {
        // 4. Sort by object store position (if defined and not unique)
        sql.push(',', sqlQuote(me.__valueColumnName), direction);
      }
      sql.push('LIMIT', String(recordsToLoad));
    }
    var sqlStr = sql.join(' ');
    if (CFG.DEBUG) {
      console.log(sqlStr, sqlValues);
    }
    tx.executeSql(sqlStr, sqlValues, function (tx, data) {
      if (me.__count) {
        success(undefined, data.rows.length, undefined);
      } else if (data.rows.length > 1) {
        me.__prefetchedIndex = 0;
        me.__prefetchedData = data.rows;
        if (CFG.DEBUG) {
          console.log('Preloaded ' + data.rows.length + ' records for cursor');
        }
        me.__decode(/** @type {RowItemNonNull} */data.rows.item(0), success, error);
      } else if (data.rows.length === 1) {
        me.__decode(/** @type {RowItemNonNull} */data.rows.item(0), success, error);
      } else {
        if (CFG.DEBUG) {
          console.log('Reached end of cursors');
        }
        success(undefined, undefined, undefined);
      }
    }, function (tx, err) {
      /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG`. */
      if (CFG.DEBUG) {
        console.log('Could not execute Cursor.continue', sqlStr, sqlValues);
      }
      error(err);
      return false;
    });
  };
  var leftBracketRegex = /\[/g;

  /**
   *
   * @param {undefined|import('./Key.js').Key} key
   * @param {undefined|import('./Key.js').Key} primaryKey
   * @param {WebSQLTransaction} tx
   * @param {KeySuccess} success
   * @param {FindError} error
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.__findMultiEntry = function (key, primaryKey, tx, success, error) {
    var me = this;
    if (me.__multiEntryExhausted) {
      if (CFG.DEBUG) {
        console.log('[multiEntry] Reached end of multiEntry cursor (already exhausted)');
      }
      success(undefined, undefined, undefined);
      return;
    }
    var quotedKeyColumnName = sqlQuote(me.__keyColumnName);

    // Determine the ORDER BY direction based on the cursor.
    var direction = me.__sqlDirection;

    /**
     * Loads all the underlying rows at once (and, below, expands and sorts
     * their multi-entry values together), as the order of the cursor is by
     * matching value, which can differ from the order of the rows: a row
     * with several values spans several positions of the cursor, so
     * batching (and sorting per batch) by row would misorder the results.
     * @returns {void}
     */
    function runQuery() {
      var sql = ['SELECT * FROM', escapeStoreNameForSQL(me.__store.__currentName)];
      /** @type {string[]} */
      var sqlValues = [];
      sql.push('WHERE', quotedKeyColumnName, 'NOT NULL');
      if (me.__range && me.__range.lower !== undefined && Array.isArray(me.__range.upper)) {
        if (me.__range.upper.indexOf(me.__range.lower) === 0) {
          sql.push('AND', quotedKeyColumnName, "LIKE ? ESCAPE '^'");
          sqlValues.push('%' + sqlLIKEEscape(/** @type {string} */me.__range.__lowerCached.slice(0, -1)) + '%');
        }
      }
      if (!me.__count) {
        // 1. Sort by key
        sql.push('ORDER BY', quotedKeyColumnName, direction);

        // 2. Sort by primaryKey (if defined and not unique)
        if (!me.__unique && me.__keyColumnName !== 'key') {
          // Avoid adding 'key' twice
          sql.push(',', sqlQuote('key'), direction);
        }

        // 3. Sort by position (if defined)

        if (!me.__unique && me.__indexSource) {
          // 4. Sort by object store position (if defined and not unique)
          sql.push(',', sqlQuote(me.__valueColumnName), direction);
        }
      }
      var sqlStr = sql.join(' ');
      if (CFG.DEBUG) {
        console.log('[multiEntry] query', sqlStr, sqlValues);
      }
      tx.executeSql(sqlStr, sqlValues, function (tx, data) {
        if (data.rows.length === 0) {
          me.__multiEntryExhausted = true;
          if (CFG.DEBUG) {
            console.log('[multiEntry] Reached end of multiEntry cursor (no more rows)');
          }
          success(undefined, undefined, undefined);
          return;
        }
        if (me.__count) {
          // Avoid caching and other processing below
          var ct = 0;
          for (var i = 0; i < data.rows.length; i++) {
            var rowItem = /** @type {RowItemNonNull} */data.rows.item(i);
            var rowKey = _decode(rowItem[me.__keyColumnName], true);
            var matches = findMultiEntryMatches(/** @type {import('./Key.js').Key} */rowKey, me.__range);
            ct += matches.length;
          }
          success(undefined, ct, undefined);
          return;
        }

        // Everything was loaded, so nothing is left to query after this.
        me.__multiEntryExhausted = true;
        var rows = [];
        for (var _i = 0; _i < data.rows.length; _i++) {
          var _rowItem = /** @type {RowItemNonNull} */data.rows.item(_i);
          var _rowKey = _decode(_rowItem[me.__keyColumnName], true);
          var _matches = findMultiEntryMatches(/** @type {import('./Key.js').Key} */_rowKey, me.__range);
          var _iterator = _createForOfIteratorHelper(_matches),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var matchingKey = _step.value;
              /**
               * @type {RowItemNonNull}
               */
              var clone = _defineProperty(_defineProperty({
                matchingKey: (/** @type {string} */
                _encode(matchingKey, true)),
                key: _rowItem.key
              }, me.__keyColumnName, _rowItem[me.__keyColumnName]), me.__valueColumnName, _rowItem[me.__valueColumnName]);
              rows.push(clone);
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
        }

        // The stored column holds each record's whole array of values, so
        //   neither the cursor's current position nor the `continue`/
        //   `continuePrimaryKey` target can be applied in SQL; apply them
        //   to the expanded entries instead.
        var isPrev = me.direction.startsWith('prev');
        var hasPosition = me.__key !== undefined && me.__key !== null;
        if (hasPosition || key !== undefined) {
          /**
           * @param {import('./Key.js').Key} a
           * @param {import('./Key.js').Key} b
           * @returns {number} Positive if `a` is further along the cursor's direction
           */
          var cmpDir = function cmpDir(a, b) {
            return (isPrev ? -1 : 1) * cmp(a, b);
          };
          rows = rows.filter(function (row) {
            var k = /** @type {import('./Key.js').Key} */_decode(row.matchingKey, true);
            var pk = /** @type {import('./Key.js').Key} */_decode(row.key);
            if (hasPosition) {
              var c = cmpDir(k, /** @type {import('./Key.js').Key} */me.__key);
              if (c < 0 || c === 0 && (me.__unique || cmpDir(pk, /** @type {import('./Key.js').Key} */me.__primaryKey) <= 0)) {
                return false;
              }
            }
            if (key !== undefined) {
              var _c = cmpDir(k, key);
              if (_c < 0 || _c === 0 && primaryKey !== undefined && cmpDir(pk, primaryKey) < 0) {
                return false;
              }
            }
            return true;
          });
        }
        if (rows.length === 0) {
          if (CFG.DEBUG) {
            console.log('[multiEntry] Reached end of multiEntry cursor (no matches)');
          }
          success(undefined, undefined, undefined);
          return;
        }
        var reverse = me.direction.indexOf('prev') === 0;
        rows.sort(function (a, b) {
          if (a.matchingKey.replaceAll(leftBracketRegex, 'z') < b.matchingKey.replaceAll(leftBracketRegex, 'z')) {
            return reverse ? 1 : -1;
          }
          if (a.matchingKey.replaceAll(leftBracketRegex, 'z') > b.matchingKey.replaceAll(leftBracketRegex, 'z')) {
            return reverse ? -1 : 1;
          }
          if (a.key < b.key) {
            return me.direction === 'prev' ? 1 : -1;
          }
          if (a.key > b.key) {
            return me.direction === 'prev' ? -1 : 1;
          }
          /* c8 ignore start -- Defensive: only reachable if two matches
             in the same batch shared both the same `matchingKey` and
             the same primary `key`, which would require the same
             record's multi-entry array to contain a duplicate value.
             `Key.js`'s array-to-key conversion already drops duplicate
             values when a multi-entry index entry is built, so this
             can never happen in practice; kept only to satisfy the
             `Array.prototype.sort` comparator contract. */
          return 0;
          /* c8 ignore stop -- see comment above */
        });
        me.__prefetchedIndex = 0;
        me.__prefetchedData = {
          data: rows,
          length: rows.length,
          /**
           * @param {Integer} index
           * @this {{data: RowItemNonNull[]}}
           * @returns {RowItemNonNull}
           */
          item: function item(index) {
            return this.data[index];
          }
        };
        if (CFG.DEBUG) {
          console.log('[multiEntry] Preloaded ' + me.__prefetchedData.length + ' records for multiEntry cursor');
        }
        me.__decode(rows[0], success, error);
      },
      /* c8 ignore start -- Defensive: guards against an unexpected SQLite
         execution error (e.g. I/O error, corruption) while querying for
         multi-entry cursor matches; not reliably reproducible without
         mocking the SQL layer. */
      function (tx, err) {
        if (CFG.DEBUG) {
          console.log('[multiEntry] Could not execute Cursor.continue', sqlStr, sqlValues);
        }
        error(err);
        return false;
      });
      /* c8 ignore stop -- see comment above */
    }
    runQuery();
  };

  /**
   * @typedef {import('./Key.js').Value} StructuredCloneValue
   */

  /**
   * @typedef {import('./Key.js').Key} IndexedDBKey
   */

  /**
   * @callback SuccessArg
   * @param {StructuredCloneValue} value
   * @param {import('./IDBRequest.js').IDBRequestFull} req
   * @returns {void}
   */

  /**
   * @callback SuccessCallback
   * @param {IndexedDBKey|undefined} key
   * @param {StructuredCloneValue} value
   * @param {IndexedDBKey|undefined} primaryKey
   * @param {RowItemNonNull} [rowItem]
   * @returns {void}
   */

  /**
   * Creates an "onsuccess" callback.
   * @param {SuccessArg} success
   * @this {IDBCursorFull}
   * @returns {SuccessCallback}
   */
  IDBCursor.prototype.__onsuccess = function (success) {
    var me = this;
    return function (key, value, primaryKey, rowItem) {
      if (me.__count) {
        success(value, me.__request);
      } else {
        if (key !== undefined) {
          me.__gotValue = true;
        }
        me.__key = key === undefined ? null : key;
        me.__primaryKey = primaryKey === undefined ? null : primaryKey;
        me.__setStoredPosition(rowItem);
        me.__value = value === undefined ? null : value;
        var result = key === undefined ? null : me;
        success(result, me.__request);
      }
    };
  };

  /**
   * @typedef {{
   *   matchingKey: string,
   *   key: string,
   *   [k: string]: string
   * }} RowItemNonNull
   */

  /**
   *
   * @param {RowItemNonNull} rowItem
   * @param {(
   *   key: import('./Key.js').Key|undefined,
   *   val: import('./Key.js').Value,
   *   primaryKey: import('./Key.js').Key|undefined,
   *   encKey?: string,
   *   rowItem?: RowItemNonNull
   * ) => void} callback
   * @param {(err: Error|DOMException) => void} error Called if stored data cannot be decoded
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.__decode = function (rowItem, callback, error) {
    var me = this;
    if (me.__multiEntryIndex && me.__unique) {
      if (!me.__matchedKeys) {
        me.__matchedKeys = Object.create(null);
      }
      if (me.__matchedKeys[rowItem.matchingKey] === true) {
        callback(undefined, undefined, undefined);
        return;
      }
      me.__matchedKeys[rowItem.matchingKey] = true;
    }
    var encKey = unescapeSQLiteResponse(me.__multiEntryIndex ? rowItem.matchingKey : rowItem[me.__keyColumnName]);
    var encVal = unescapeSQLiteResponse(rowItem[me.__valueColumnName]);
    var encPrimaryKey = unescapeSQLiteResponse(rowItem.key);
    var key, val, primaryKey;
    try {
      key = _decode(encKey, me.__multiEntryIndex);
      val = me.__valueDecoder.decode(encVal);
      primaryKey = _decode(encPrimaryKey);
    } catch (e) {
      if (CFG.DEBUG) {
        console.log(e);
      }
      error(createDOMException('UnknownError', 'Stored value could not be decoded.'));
      return;
    }
    callback(key, val, primaryKey, encKey, rowItem);
  };

  /**
   * Records the key and primary key of the cursor's current row as SQLite
   *   stores them. `__findBasic` resumes from them, the unique-direction
   *   checks compare against them, and `delete()`/`update()` act on them.
   * @param {RowItemNonNull|undefined} rowItem
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.__setStoredPosition = function (rowItem) {
    if (rowItem) {
      // The local (with its cast) avoids a TS circular-inference error.
      var keyColumnName = /** @type {string} */this.__keyColumnName;
      this.__storedKey = rowItem[keyColumnName];
      this.__storedPrimaryKey = rowItem.key;
    } else {
      this.__storedKey = undefined;
      this.__storedPrimaryKey = undefined;
    }
  };

  /**
   * Whether `rowItem` has the same stored key as the cursor's current row.
   * @param {RowItemNonNull} rowItem
   * @this {IDBCursorFull}
   * @returns {boolean}
   */
  IDBCursor.prototype.__hasStoredKey = function (rowItem) {
    return rowItem[this.__keyColumnName] === this.__storedKey;
  };

  /**
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.__sourceOrEffectiveObjStoreDeleted = function () {
    IDBObjectStore.__invalidStateIfDeleted(this.__store, "The cursor's effective object store has been deleted");
    if (this.__indexSource) {
      IDBIndex.__invalidStateIfDeleted(/** @type {import('./IDBIndex.js').IDBIndexFull} */this.source, "The cursor's index source has been deleted");
    }
  };

  /**
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.__invalidateCache = function () {
    // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
    // @ts-ignore Why is this not being found?; needed under some TS versions
    this.__prefetchedData = null;
    this.__multiEntryExhausted = false;
  };

  /**
   *
   * @param {import('./Key.js').Key} [key]
   * @param {boolean} [advanceContinue]
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.__continue = function (key, advanceContinue) {
    var me = this;
    var advanceState = me.__advanceCount !== undefined;
    IDBTransaction.__assertActive(me.__store.transaction);
    me.__sourceOrEffectiveObjStoreDeleted();
    if (!me.__gotValue && !advanceContinue) {
      throw createDOMException('InvalidStateError', 'The cursor is being iterated or has iterated past its end.');
    }
    if (key !== undefined) {
      convertValueToKeyRethrowingAndIfInvalid(key);
      var cmpResult = cmp(key, me.key);
      if (cmpResult === 0 || me.direction.includes('next') && cmpResult === -1 || me.direction.includes('prev') && cmpResult === 1) {
        throw createDOMException('DataError', 'Cannot continue the cursor in an unexpected direction');
      }
    }
    this.__continueFinish(key, undefined, advanceState);
  };

  /**
   *
   * @param {import('./Key.js').Key|undefined} key
   * @param {import('./Key.js').Key|undefined} primaryKey
   * @param {boolean} advanceState
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.__continueFinish = function (key, primaryKey, advanceState) {
    var me = this;
    var recordsToPreloadOnContinue = me.__advanceCount || CFG.cursorPreloadPackSize || 100;
    me.__gotValue = false;
    me.__request.__done = false;

    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    me.__store.transaction.__pushToQueue(me.__request, function cursorContinue(tx, args, success, error, executeNextRequest) {
      /**
       * @param {import('./Key.js').Key|undefined} k
       * @param {import('./Key.js').Value} val
       * @param {import('./Key.js').Key|undefined} primKey
       * @param {string} [encKey]
       * @param {RowItemNonNull} [rowItem]
       * @returns {void}
       */
      function triggerSuccess(k, val, primKey, encKey, rowItem) {
        if (advanceState) {
          if (me.__advanceCount && me.__advanceCount >= 2 && k !== undefined) {
            me.__advanceCount--;
            me.__key = k;
            // `k` being defined means `__decode` also supplied the primary key
            me.__primaryKey = /** @type {import('./Key.js').Key} */primKey;
            me.__setStoredPosition(rowItem);
            me.__sourceOrEffectiveObjStoreDeleted();
            // This is an internal continuation step within a single
            //   `advance()` call, not a fresh user-facing dispatch --
            //   it's already part of an in-flight, already-validated
            //   operation, so briefly reopen the active-handler
            //   window `__pushToQueue` (via `__continueFinish`)
            //   checks, rather than routing back through the public
            //   `__continue()` (which would apply that check as if
            //   this were new activity from user code).
            var transaction = (/** @type {{transaction: import('./IDBTransaction.js').IDBTransactionFull}} */
            me.__store).transaction;
            // `runQueuedRequest` (in `IDBTransaction.js`) resets both
            //   `__active` and `__handlerActive` to `false` right
            //   before invoking this op, so both -- not just
            //   `__handlerActive` -- need reopening here for
            //   `__pushToQueue`'s `__assertActive()` check below to
            //   pass.
            transaction.__active = true;
            transaction.__handlerActive = true;
            me.__continueFinish(undefined, undefined, true);
            transaction.__active = false;
            transaction.__handlerActive = false;
            // We don't call success yet but do need to advance the transaction queue
            runContinuationSafely(/** @type {() => void} */executeNextRequest);
            return;
          }
          me.__advanceCount = undefined;
        }
        me.__onsuccess(success)(k, val, primKey, rowItem);
      }
      if (me.__prefetchedData) {
        // We have pre-loaded data for the cursor
        me.__prefetchedIndex++;
        if (me.__prefetchedIndex < me.__prefetchedData.length) {
          me.__decode(/** @type {RowItemNonNull} */me.__prefetchedData.item(me.__prefetchedIndex), function (k, val, primKey, encKey, rowItem) {
            /**
             * @returns {void}
             */
            function checkKey() {
              if (key === undefined) {
                // No target key to compare against -- always accept the next
                //   prefetched record, regardless of direction.
                triggerSuccess(k, val, primKey, encKey, rowItem);
                return;
              }
              // `cmp(k, key) > 0` ("has this record passed the target key?")
              //   only holds for an ascending (`next`) cursor; a descending
              //   (`prev`) one passes the target once `k` has dropped *below*
              //   it, i.e. `cmp(k, key) < 0` -- matching `continuePrimaryKey`'s
              //   own direction-aware comparisons above.
              var isPrev = me.direction.includes('prev');
              var keyCmp = cmp(k, key);
              var passedKey = isPrev ? keyCmp < 0 : keyCmp > 0;
              var atKey = keyCmp === 0;
              if (passedKey || atKey && (me.__unique || primaryKey === undefined || (isPrev ? cmp(primKey, primaryKey) <= 0 : cmp(primKey, primaryKey) >= 0))) {
                triggerSuccess(k, val, primKey, encKey, rowItem);
                return;
              }
              // @ts-expect-error Todo: Our bug to fix
              runContinuationSafely(function () {
                return cursorContinue(tx, args, success, error);
              });
            }
            if (me.__multiEntryIndex && me.__unique && encKey === undefined) {
              // `__decode` found this row's matching key already seen
              //   (tracked via `__matchedKeys`) and signaled a skip by
              //   omitting `encKey`; move on to the next prefetched
              //   row instead of treating the missing key as the end
              //   of the cursor.
              // @ts-expect-error Todo: Our bug to fix
              runContinuationSafely(function () {
                return cursorContinue(tx, args, success, error);
              });
              return;
            }
            if (me.__unique && !me.__multiEntryIndex && me.__hasStoredKey(/** @type {RowItemNonNull} */rowItem)) {
              // @ts-expect-error Todo: Our bug to fix
              runContinuationSafely(function () {
                return cursorContinue(tx, args, success, error);
              });
              return;
            }
            checkKey();
          }, error);
          return;
        }
      }

      // No (or not enough) pre-fetched data, do query
      me.__find(key, primaryKey, tx, triggerSuccess, /** @type {FindError} */
      function () {
        me.__advanceCount = undefined;
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        var t = args[0],
          err = args[1];
        error(t, err);
      }, recordsToPreloadOnContinue);
    });
  };

  /**
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.continue = function /* key */
  () {
    // eslint-disable-next-line prefer-rest-params -- API
    this.__continue(arguments[0]);
  };

  /**
   *
   * @param {import('./Key.js').Key} key
   * @param {import('./Key.js').Key} primaryKey
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.continuePrimaryKey = function (key, primaryKey) {
    var me = this;
    IDBTransaction.__assertActive(me.__store.transaction);
    me.__sourceOrEffectiveObjStoreDeleted();
    if (!me.__indexSource) {
      throw createDOMException('InvalidAccessError', '`continuePrimaryKey` may only be called on an index source.');
    }
    if (!['next', 'prev'].includes(me.direction)) {
      throw createDOMException('InvalidAccessError', '`continuePrimaryKey` may not be called with unique cursors.');
    }
    if (!me.__gotValue) {
      throw createDOMException('InvalidStateError', 'The cursor is being iterated or has iterated past its end.');
    }
    convertValueToKeyRethrowingAndIfInvalid(key);
    convertValueToKeyRethrowingAndIfInvalid(primaryKey);
    var cmpResult = cmp(key, me.key);
    if (me.direction === 'next' && cmpResult === -1 || me.direction === 'prev' && cmpResult === 1) {
      throw createDOMException('DataError', 'Cannot continue the cursor in an unexpected direction');
    }

    /**
     * @returns {void}
     */
    function noErrors() {
      me.__continueFinish(key, primaryKey, false);
    }
    if (cmpResult === 0) {
      encode(primaryKey, function (encPrimaryKey) {
        encode(me.primaryKey, function (encObjectStorePos) {
          if (encPrimaryKey === encObjectStorePos || me.direction === 'next' && encPrimaryKey < encObjectStorePos || me.direction === 'prev' && encPrimaryKey > encObjectStorePos) {
            throw createDOMException('DataError', 'Cannot continue the cursor in an unexpected direction');
          }
          noErrors();
        });
      });
    } else {
      noErrors();
    }
  };

  /**
   *
   * @param {Integer} count
   * @this {IDBCursorFull}
   * @returns {void}
   */
  IDBCursor.prototype.advance = function (count) {
    var me = this;
    count = enforceRange(count, 'unsigned long');
    if (count === 0) {
      throw new TypeError('Calling advance() with count argument 0');
    }
    if (me.__gotValue) {
      // Only set the count if not running in error (otherwise will override earlier good advance calls)
      me.__advanceCount = count;
    }
    me.__continue();
  };

  /**
   * The `{query, count, direction}` options shape shared by
   *   `getAll`/`getAllKeys`/`getAllRecords`.
   * @typedef {{
   *   query?: import('./IDBIndex.js').Query|null,
   *   count?: Integer,
   *   direction?: IDBCursorDirection
   * }} GetAllOptions
   */

  /**
   *
   * @param {import('./Key.js').Value} valueToUpdate
   * @this {IDBCursorFull}
   * @returns {IDBRequest}
   */
  IDBCursor.prototype.update = function (valueToUpdate) {
    var me = this;
    if (!arguments.length) {
      throw new TypeError('A value must be passed to update()');
    }
    IDBTransaction.__assertActive(me.__store.transaction);
    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    me.__store.transaction.__assertWritable();
    me.__sourceOrEffectiveObjStoreDeleted();
    if (!me.__gotValue) {
      throw createDOMException('InvalidStateError', 'The cursor is being iterated or has iterated past its end.');
    }
    if (me.__keyOnly) {
      throw createDOMException('InvalidStateError', 'This cursor method cannot be called when the key only flag has been set.');
    }
    var request = /** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.__store.transaction.__createRequest(me);
    var key = me.primaryKey;
    // The record is replaced under the stored primary key of the current
    //   row, as `Key.encode(key)` can differ from it (see `__findBasic`).
    var storedPrimaryKey = /** @type {string} */me.__storedPrimaryKey;

    /**
     * @param {import('./Key.js').Value} clonedValue
     * @returns {void}
     */
    function addToQueue(clonedValue) {
      // `invalidateCache: true` so any cursor on this store (including
      //   this one) drops its prefetched row batch, forcing its next
      //   `continue()` to re-query live rather than serve rows snapshotted
      //   before this update -- needed for the compound-tuple
      //   continuation logic in `__findBasic` to see this update's
      //   effect on ordering (see "Modify records during cursor
      //   iteration" in idbcursor_update_index.any.js).
      // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS 6/7
      // @ts-ignore -- API (not erring in TS 6)
      IDBObjectStore.__storingRecordObjectStore(request, me.__store, true, clonedValue, false, key, storedPrimaryKey);
    }
    if (me.__store.keyPath !== null) {
      var _me$__store$__validat = me.__store.__validateKeyAndValueAndCloneValue(valueToUpdate, undefined, true),
        _me$__store$__validat2 = _slicedToArray(_me$__store$__validat, 2),
        evaluatedKey = _me$__store$__validat2[0],
        clonedValue = _me$__store$__validat2[1];
      // Compare the stored strings: `me.primaryKey` is decoded, and may
      //   not equal the key it was stored from.
      if (escapeSQLiteStatement(/** @type {string} */_encode(evaluatedKey)) !== storedPrimaryKey) {
        throw createDOMException('DataError', 'The key of the supplied value to `update` is not equal to the cursor\'s effective key');
      }
      // eslint-disable-next-line unicorn/prefer-hoisting-branch-code -- Different
      addToQueue(clonedValue);
    } else {
      var _clonedValue = cloneWithInactiveTransaction(/** @type {import('./IDBTransaction.js').IDBTransactionFull} */me.__store.transaction, valueToUpdate);
      addToQueue(_clonedValue);
    }
    return request;
  };

  /**
   * @this {IDBCursorFull}
   * @returns {IDBRequest}
   */
  IDBCursor.prototype.delete = function () {
    var me = this;
    IDBTransaction.__assertActive(me.__store.transaction);
    /** @type {import('./IDBTransaction.js').IDBTransactionFull} */
    me.__store.transaction.__assertWritable();
    me.__sourceOrEffectiveObjStoreDeleted();
    if (!me.__gotValue) {
      throw createDOMException('InvalidStateError', 'The cursor is being iterated or has iterated past its end.');
    }
    if (me.__keyOnly) {
      throw createDOMException('InvalidStateError', 'This cursor method cannot be called when the key only flag has been set.');
    }
    // Read now, as the cursor may have moved on when the queued request
    //   runs. Bound as is, as `Key.encode(me.primaryKey)` can differ from
    //   it (see `__findBasic`).
    var storedPrimaryKey = /** @type {string} */me.__storedPrimaryKey;
    return /** @type {import('./IDBTransaction.js').IDBTransactionFull} */this.__store.transaction.__addToTransactionQueue(function cursorDelete(tx, args, success, error) {
      var sql = 'DELETE FROM  ' + escapeStoreNameForSQL(me.__store.__currentName) + ' WHERE "key" = ?';
      if (CFG.DEBUG) {
        console.log(sql, storedPrimaryKey);
      }
      tx.executeSql(sql, [storedPrimaryKey], function () {
        // Per the spec, deleting a row that is already gone (e.g.,
        //   deleted through the object store after the cursor reached
        //   it) succeeds. We don't invalidate the cache (as we don't
        //   access it anymore and it will set the index off).
        success(undefined);
      },
      /* c8 ignore start -- Defensive: guards against an unexpected SQLite
         execution error (e.g. I/O error, corruption) while deleting the
         current row; not reliably reproducible without mocking the SQL
         layer. */
      function (tx, data) {
        error(data);
        return false;
      });
      /* c8 ignore stop -- see comment above */
    }, undefined, me);
  };
  IDBCursor.prototype[Symbol.toStringTag] = 'IDBCursorPrototype';

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  defineReadonlyOuterInterface(IDBCursor.prototype, ['source', 'direction', 'key', 'primaryKey', 'request']);
  setOperationNames(IDBCursor.prototype);
  Object.defineProperty(IDBCursor, 'prototype', {
    writable: false
  });
  /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

  /**
   * @class
   * @throws {TypeError}
   */
  function IDBCursorWithValue() {
    throw new TypeError('Illegal constructor');
  }

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  // @ts-expect-error It's ok
  IDBCursorWithValue.prototype = Object.create(IDBCursor.prototype);
  Object.defineProperty(IDBCursorWithValue.prototype, 'constructor', {
    enumerable: false,
    writable: true,
    configurable: true,
    value: IDBCursorWithValue
  });
  /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

  var IDBCursorWithValueAlias = IDBCursorWithValue;
  /**
   *
   * @param {IDBKeyRange} query
   * @param {string} direction
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull} store
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull|
   *   import('./IDBIndex.js').IDBIndexFull} source
   * @param {string} keyColumnName
   * @param {string} valueColumnName
   * @param {boolean} [count]
   * @returns {IDBCursorWithValueFull}
   */
  IDBCursorWithValue.__createInstance = function (query, direction, store, source, keyColumnName, valueColumnName, count) {
    /**
     * @class
     * @this {IDBCursorWithValueFull}
     */
    function IDBCursorWithValue() {
      IDBCursor.__super.call(this, query, direction, store, source, keyColumnName, valueColumnName, count);
      // @ts-expect-error It's ok
      this[Symbol.toStringTag] = 'IDBCursorWithValue';
      defineReadonlyProperties(this, 'value');
    }
    IDBCursorWithValue.prototype = IDBCursorWithValueAlias.prototype;

    // @ts-expect-error It's ok
    return new IDBCursorWithValue();
  };

  /* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
  defineReadonlyOuterInterface(IDBCursorWithValue.prototype, ['value']);
  IDBCursorWithValue.prototype[Symbol.toStringTag] = 'IDBCursorWithValuePrototype';
  Object.defineProperty(IDBCursorWithValue, 'prototype', {
    writable: false
  });
  /* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

  /**
   * Validates `direction` and fills in defaults for the `{query, count,
   *   direction}` shape shared by `getAll`/`getAllKeys`/`getAllRecords`.
   * @param {unknown} options
   * @throws {TypeError}
   * @returns {{
   *   query: import('./IDBIndex.js').Query|null|undefined,
   *   count: Integer|undefined,
   *   direction: string
   * }}
   */
  function normalizeGetAllOptions(options) {
    var _ref = /** @type {GetAllOptions} */options !== null && options !== void 0 ? options : {},
      query = _ref.query,
      count = _ref.count,
      _ref$direction = _ref.direction,
      direction = _ref$direction === void 0 ? 'next' : _ref$direction;
    if (!cursorDirections.includes(direction)) {
      throw new TypeError('`' + direction + '` is not a valid direction');
    }
    return {
      query: query,
      count: count,
      direction: direction
    };
  }

  /**
   * `getAll`/`getAllKeys` accept either the legacy `(query, count)` signature
   *   or, per the IndexedDB 3 draft's `getAllRecords` options shape, a single
   *   `{query, count, direction}` options object -- including an *empty*
   *   `{}` (WPT's own tests call `getAll({})` expecting every record back,
   *   the same as `getAll()`, not a `DataError` from treating `{}` as an
   *   invalid key). A plain object is never a valid IndexedDB key (or key
   *   range), so the two forms can be told apart unambiguously by the shape
   *   of the first argument alone -- WPT's own `get_all_with_options_and_count_test`
   *   deliberately calls `getAll(options, count)` (an extra, non-overload-matching
   *   second argument, which JS simply ignores) to confirm the options-shaped
   *   first argument wins regardless of how many arguments were actually passed.
   * @param {IArguments} args
   * @throws {TypeError}
   * @returns {{
   *   query: import('./IDBIndex.js').Query|null|undefined,
   *   count: Integer|undefined,
   *   direction: string
   * }}
   */
  function parseGetAllArgs(args) {
    var arg0 = args[0];
    if (isObj(arg0) && !Array.isArray(arg0) && !isDate(arg0) && !isBinary(arg0) && !('upper' in arg0 && 'lowerOpen' in arg0 && typeof arg0.lowerOpen === 'boolean') // IDBKeyRange-like
    ) {
      return normalizeGetAllOptions(arg0);
    }
    var _args = _slicedToArray(args, 2),
      query = _args[0],
      count = _args[1];
    return normalizeGetAllOptions({
      query: query,
      count: count
    });
  }

  /**
   * `getAllRecords` (IndexedDB 3.0) takes a single, optional `IDBGetAllOptions`
   *   dictionary -- `{query, count, direction}` -- with no legacy positional
   *   form to disambiguate against.
   * @param {IArguments} args
   * @throws {TypeError}
   * @returns {{
   *   query: import('./IDBIndex.js').Query|null|undefined,
   *   count: Integer|undefined,
   *   direction: string
   * }}
   */
  function parseGetAllRecordsArgs(args) {
    return normalizeGetAllOptions(args[0]);
  }

  /**
   * Shared implementation backing `getAll`/`getAllKeys`/`getAllRecords` on both
   *   `IDBObjectStore` and `IDBIndex`. This walks a `find`/`decode` state
   *   object using the exact same low-level primitives
   *   (`__find`/`__findBasic`/`__findMultiEntry`/`__decode`) a real cursor's
   *   `continue()` uses internally, so ordering and uniqueness semantics --
   *   including `nextunique`/`prevunique` over `multiEntry` indexes -- always
   *   match what iterating that same cursor manually would produce.
   *
   * Unlike a real cursor, none of the intermediate steps go through the
   *   transaction's shared request queue (`__pushToQueue`): each step re-enters
   *   the same queue slot's op function via a plain synchronous/callback chain
   *   and only calls the queue's real `success` once, when every record has
   *   been collected. This makes the whole operation occupy exactly one slot,
   *   at its true issuance position, so its result event can't be reordered
   *   relative to sibling requests queued around the same time -- which
   *   driving this through the public, queue-based `openCursor()`/`continue()`
   *   API (as this used to) cannot guarantee, since each subsequent `continue()`
   *   step is appended to the end of the (by-then-longer) queue rather than
   *   staying next to the steps before it.
   * @param {import('./IDBObjectStore.js').IDBObjectStoreFull|
   *   import('./IDBIndex.js').IDBIndexFull} source
   * @param {import('./Key.js').Value} query
   * @param {Integer|undefined} count
   * @param {string} direction
   * @param {"value"|"key"|"record"} mode
   * @throws {TypeError}
   * @returns {import('./IDBRequest.js').IDBRequestFull}
   */
  function collectAll(source, query, count, direction, mode) {
    var isIndexSource = instanceOf(source, IDBIndex);
    if (!isIndexSource && !instanceOf(source, IDBObjectStore)) {
      // Per Web IDL, an operation invoked on a `this` that isn't an
      //   instance of the interface it's defined on must throw a
      //   TypeError ("illegal invocation") -- checked here, rather than
      //   left to fall through to `store.transaction`/`__assertActive`
      //   below, since those instead throw `TransactionInactiveError`
      //   for a `this` with no real `transaction` property.
      throw new TypeError('Illegal invocation');
    }
    if (count !== undefined) {
      count = enforceRange(count, 'unsigned long');
    }
    var indexSource = /** @type {import('./IDBIndex.js').IDBIndexFull} */source;
    var store = /** @type {import('./IDBObjectStore.js').IDBObjectStoreFull} */
    isIndexSource ? indexSource.objectStore : source;
    var tx = /** @type {import('./IDBTransaction.js').IDBTransactionFull} */store.transaction;
    IDBObjectStore.__invalidStateIfDeleted(store);
    if (isIndexSource) {
      IDBIndex.__invalidStateIfDeleted(indexSource);
    }
    IDBTransaction.__assertActive(tx);
    var range = convertValueToKeyRange(query);
    var multiEntryIndex = isIndexSource && Boolean(indexSource.multiEntry);
    if (range !== undefined) {
      // Encode the key range and cache the encoded values, matching what a
      //   real cursor's constructor does, since `__findMultiEntry` reads
      //   these cached values back off the range.
      range.__lowerCached = range.lower !== undefined && _encode(range.lower, multiEntryIndex);
      range.__upperCached = range.upper !== undefined && _encode(range.upper, multiEntryIndex);
    }

    // `getAllRecords` needs each record's value, so it (like `getAll`) must
    //   decode the `value` column rather than the lighter-weight `key`-only
    //   reads `getAllKeys` can get away with.
    var needsValue = mode !== 'key';
    var keyColumnName = isIndexSource ? escapeIndexNameForSQLKeyColumn(indexSource.name) : 'key';
    var valueColumnName = needsValue ? 'value' : 'key';

    // Inherits from `IDBCursor.prototype` (rather than being a plain object)
    //   because `__find` dispatches to `this.__findBasic`/`this.__findMultiEntry`
    //   as methods on `this`, not as functions looked up separately.
    /** @type {IDBCursorFull} */
    var state = /** @type {IDBCursorFull} */ /** @type {unknown} */Object.assign(Object.create(IDBCursor.prototype), {
      __store: store,
      __indexSource: isIndexSource,
      __range: range,
      __keyColumnName: keyColumnName,
      __valueColumnName: valueColumnName,
      __valueDecoder: valueColumnName === 'key' ? Key : Sca,
      __count: false,
      __prefetchedIndex: -1,
      __prefetchedData: null,
      __multiEntryExhausted: false,
      __multiEntryIndex: multiEntryIndex,
      __unique: direction.includes('unique'),
      __sqlDirection: ['prev', 'prevunique'].includes(direction) ? 'DESC' : 'ASC',
      __storedKey: undefined,
      __storedPrimaryKey: undefined
    });
    // `direction` (unlike the `__`-prefixed internals above) is exposed as a
    //   readonly getter on `IDBCursor.prototype` (via `defineReadonlyOuterInterface`)
    //   that throws unless shadowed by an own property, exactly as a real
    //   cursor's constructor shadows it -- a plain assignment would instead
    //   hit that inherited accessor, which has no setter.
    Object.defineProperty(state, 'direction', {
      writable: false,
      value: direction
    });
    return tx.__addToTransactionQueue(function collectAllOp(sqlTx, args, success, error) {
      /** @type {unknown[]} */
      var results = [];
      var recordsToLoad = count || CFG.cursorPreloadPackSize || 100;

      /**
       * @param {import('./Key.js').Key} k
       * @param {import('./Key.js').Value} val
       * @param {import('./Key.js').Key} primKey
       * @param {string} [encKey]
       * @param {RowItemNonNull} [rowItem]
       * @returns {void}
       */
      function acceptOrFinish(k, val, primKey, encKey, rowItem) {
        if (k === undefined) {
          success(results);
          return;
        }
        // `__findBasic` resumes the next batch from this position. On a
        //   non-unique index it compares the primary key too, so rows
        //   tied on the last key of a batch are not skipped.
        state.__setStoredPosition(rowItem);
        switch (mode) {
          case 'key':
            results.push(primKey);
            break;
          case 'record':
            results.push(IDBRecord.__createInstance(k, primKey, val));
            break;
          default:
            results.push(val);
        }
        if (count && results.length >= count) {
          success(results);
          return;
        }
        runContinuationSafely(step);
      }

      /**
       * @returns {void}
       */
      function step() {
        if (state.__prefetchedData) {
          state.__prefetchedIndex++;
          if (state.__prefetchedIndex < state.__prefetchedData.length) {
            IDBCursor.prototype.__decode.call(state, /** @type {RowItemNonNull} */state.__prefetchedData.item(state.__prefetchedIndex),
            /**
             * @param {import('./Key.js').Key} k
             * @param {import('./Key.js').Value} val
             * @param {import('./Key.js').Key} primKey
             * @param {string} [encKey]
             * @param {RowItemNonNull} [rowItem]
             * @returns {void}
             */
            function (k, val, primKey, encKey, rowItem) {
              if (state.__multiEntryIndex && state.__unique && encKey === undefined) {
                // `__decode` already saw this matching key (tracked
                //   via `__matchedKeys`) and signaled a skip.
                runContinuationSafely(step);
                return;
              }
              if (state.__unique && !state.__multiEntryIndex && state.__hasStoredKey(/** @type {RowItemNonNull} */rowItem)) {
                runContinuationSafely(step);
                return;
              }
              acceptOrFinish(k, val, primKey, encKey, rowItem);
            }, error);
            return;
          }
        }
        IDBCursor.prototype.__find.call(state, undefined, undefined, sqlTx, acceptOrFinish, error, recordsToLoad);
      }
      step();
    }, undefined, source);
  }

  /**
   * @callback SetConfig
   * @param {import('./CFG.js').KeyofConfigValues|
   *   Partial<import('./CFG.js').ConfigValues>} prop
   * @param {import('./CFG.js').ConfigValue} [val]
   * @throws {Error}
   * @returns {void}
   */

  /** @type {SetConfig} */
  function setConfig(prop, val) {
    if (prop && _typeof(prop) === 'object') {
      Object.entries(prop).forEach(function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          p = _ref2[0],
          val = _ref2[1];
        setConfig(/** @type {import('./CFG.js').KeyofConfigValues} */
        p, val);
      });
      return;
    }
    if (!Object.hasOwn(CFG, prop)) {
      throw new Error(prop + ' is not a valid configuration property');
    }
    // @ts-expect-error Should not be `never` here!
    CFG[prop] = val;
    if (prop === 'registerSCA' && typeof val === 'function') {
      register(
      /**
       * @type {(
       *   preset: import('typeson').Preset
       * ) => import('typeson').Preset}
       */
      val);
    }
  }

  /**
   * @typedef {(
   *   prop: import('./CFG.js').KeyofConfigValues
   * ) => import('./CFG.js').ConfigValue} GetConfig
   */

  /**
   * @typedef {(cfg: {
   *   UnicodeIDStart: string,
   *   UnicodeIDContinue: string
   * }) => void} SetUnicodeIdentifiers
   */

  /**
   * @typedef {(IDBFactory|object) & {
   *     __useShim: () => void,
   *     __debug: (val: boolean) => void,
   *     __setConfig: SetConfig,
   *     __getConfig: GetConfig,
   *     __setUnicodeIdentifiers: SetUnicodeIdentifiers,
   *     __setConnectionQueueOrigin: (origin?: string) => void
   *   }} ShimIndexedDB
   */

  /**
   * @typedef {number} Integer
   */

  /**
   * @typedef {(typeof globalThis|Record<string, unknown>) & {
   *   indexedDB?: Partial<IDBFactory>,
   *   IDBFactory: typeof IDBFactory,
   *   IDBOpenDBRequest: typeof IDBOpenDBRequest,
   *   IDBRequest: typeof IDBRequest,
   *   IDBCursorWithValue: typeof IDBCursorWithValue,
   *   IDBCursor: typeof IDBCursor,
   *   IDBDatabase: typeof IDBDatabase,
   *   IDBTransaction: typeof IDBTransaction,
   *   IDBKeyRange: typeof IDBKeyRange,
   *   shimIndexedDB?: ShimIndexedDB
   * }} ShimmedObject
   */

  /**
   *
   * @param {typeof globalThis | Record<string, unknown>} [idb]
   * @param {Partial<import('./CFG.js').ConfigValues>} [initialConfig]
   * @returns {ShimmedObject}
   */
  function setGlobalVars(idb, initialConfig) {
    var IDB = /** @type {ShimmedObject & {[key: string]: unknown}} */
    /** @type {unknown} */globalThis;
    /**
     * @param {string} name
     * @param {unknown} value
     * @param {PropertyDescriptor & {
     *   shimNS?: object
     * }|undefined} [propDesc]
     * @returns {void}
     */
    function shim(name, value, propDesc) {
      if (!propDesc || !Object.defineProperty) {
        try {
          // Try setting the property. This will fail if the property is read-only.
          IDB[name] = value;
        } catch (e) {
          console.log(e);
        }
      }
      if (IDB[name] !== value && Object.defineProperty) {
        // Setting a read-only property failed, so try re-defining the property
        try {
          var desc = propDesc || {};
          if (!('get' in desc)) {
            if (!('value' in desc)) {
              desc.value = value;
            }
            if (!('writable' in desc)) {
              desc.writable = true;
            }
          } else {
            var o = _defineAccessor("get", {}, name, function () {
              return /** @type {() => unknown} */(/** @type {PropertyDescriptor} */propDesc.get).call(this);
            });
            desc = /** @type {PropertyDescriptor} */
            Object.getOwnPropertyDescriptor(o, name);
          }
          Object.defineProperty(IDB, name, desc);
        } catch (err) {
          // With `indexedDB`, PhantomJS fails here and below but
          //  not above, while Chrome is reverse (and Firefox doesn't
          //  get here since no WebSQL to use for shimming)
        }
      }
      if (IDB[name] !== value) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('Unable to shim ' + name);
        }
      }
    }
    if (CFG.win.openDatabase !== undefined) {
      shim('shimIndexedDB', shimIndexedDB$1, {
        enumerable: false,
        configurable: true
      });
    }
    if ('shimIndexedDB' in IDB && IDB.shimIndexedDB) {
      IDB.shimIndexedDB.__useShim = function () {
        /**
         *
         * @param {"Shim"|""} [prefix]
         * @returns {void}
         */
        function setNonIDBGlobals() {
          var prefix = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
          shim(prefix + 'DOMException', ShimDOMException);
          shim(prefix + 'DOMStringList', DOMStringList, {
            enumerable: false,
            configurable: true,
            writable: true,
            value: DOMStringList
          });
          shim(prefix + 'Event', ShimEvent, {
            configurable: true,
            writable: true,
            value: ShimEvent,
            enumerable: false
          });
          shim(prefix + 'CustomEvent', ShimCustomEvent, {
            configurable: true,
            writable: true,
            value: ShimCustomEvent,
            enumerable: false
          });
          shim(prefix + 'EventTarget', EventTarget, {
            configurable: true,
            writable: true,
            value: EventTarget,
            enumerable: false
          });
        }
        var shimIDBFactory = IDBFactory;
        if (CFG.win.openDatabase === undefined) {
          return;
        }
        shimIndexedDB$1.__openDatabase = CFG.win.openDatabase.bind(CFG.win); // We cache here in case the function is overwritten later as by the IndexedDB support promises tests
        // Polyfill ALL of IndexedDB, using WebSQL
        shim('indexedDB', shimIndexedDB$1, {
          enumerable: true,
          configurable: true,
          get: function get() {
            if (this !== IDB && !isNullish(this) && !this.shimNS) {
              // Latter is hack for test environment
              throw new TypeError('Illegal invocation');
            }
            return shimIndexedDB$1;
          }
        });
        /** @type {[string, unknown][]} */
        [['IDBFactory', shimIDBFactory], ['IDBDatabase', IDBDatabase], ['IDBObjectStore', IDBObjectStore], ['IDBIndex', IDBIndex], ['IDBTransaction', IDBTransaction], ['IDBCursor', IDBCursor], ['IDBCursorWithValue', IDBCursorWithValue], ['IDBRecord', IDBRecord], ['IDBKeyRange', IDBKeyRange], ['IDBRequest', IDBRequest], ['IDBOpenDBRequest', IDBOpenDBRequest], ['IDBVersionChangeEvent', IDBVersionChangeEvent]].forEach(function (_ref3) {
          var _ref4 = _slicedToArray(_ref3, 2),
            prop = _ref4[0],
            obj = _ref4[1];
          shim(prop, obj, {
            enumerable: false,
            configurable: true
          });
        });
        // For Node environments
        if (CFG.fs) {
          setFS(CFG.fs);
        }
        if (CFG.fullIDLSupport) {
          // Slow per MDN so off by default! Though apparently needed for WebIDL: https://stackoverflow.com/questions/41927589/rationales-consequences-of-webidl-class-inheritance-requirements

          Object.setPrototypeOf(IDB.IDBOpenDBRequest, IDB.IDBRequest);
          Object.setPrototypeOf(IDB.IDBCursorWithValue, IDB.IDBCursor);
          Object.setPrototypeOf(IDBDatabase, EventTarget);
          Object.setPrototypeOf(IDBRequest, EventTarget);
          Object.setPrototypeOf(IDBTransaction, EventTarget);
          Object.setPrototypeOf(IDBVersionChangeEvent, ShimEvent);
          // `ShimDOMException` is the real native `DOMException` when one
          //   is available (see `DOMException.js`'s `useNativeDOMException`)
          //   -- which, unlike the shim classes above, is a single,
          //   process-wide singleton shared by reference across every
          //   sandbox this library gets installed into (see
          //   `node-idb-test.js`'s `sandboxObj`). A native `DOMException`
          //   already has the correct prototype chain out of the box
          //   (`Object.getPrototypeOf(DOMException) === Function.prototype`,
          //   not `Error`), so forcing it here isn't just unneeded but
          //   actively wrong -- and, because it's shared, permanently
          //   wrong for every later use of `DOMException` in the same
          //   process (e.g. a later WPT test file's own idlharness-style
          //   check that `DOMException` does *not* inherit from `Error`
          //   on the class side), not just this one shim install.
          if (typeof DOMException === 'undefined' || ShimDOMException !== DOMException) {
            Object.setPrototypeOf(ShimDOMException, Error);
            Object.setPrototypeOf(ShimDOMException.prototype, Error.prototype);
          }
        }
        if (IDB.indexedDB && !IDB.indexedDB.toString().includes('[native code]')) {
          if (CFG.addNonIDBGlobals) {
            // As `DOMStringList` exists per IDL (and Chrome) in the global
            //   thread (but not in workers), we prefix the name to avoid
            //   shadowing or conflicts
            setNonIDBGlobals('Shim');
          }
          if (CFG.replaceNonIDBGlobals) {
            setNonIDBGlobals();
          }
        }
        /* c8 ignore start -- Defensive: `IDB.shimIndexedDB` was already
           confirmed truthy just before this function (`__useShim`) was
           defined and immediately invoked (see the `if ('shimIndexedDB'
           in IDB && IDB.shimIndexedDB)` guard above), and nothing in
           this function's body reassigns or deletes it. Only reachable
           if `IDB` is some unusual object (e.g. a Proxy) whose
           `shimIndexedDB` property value changes between reads. */
        if (!IDB.shimIndexedDB) {
          return;
        }
        /* c8 ignore stop -- see comment above */
        IDB.shimIndexedDB.__setConnectionQueueOrigin();
      };
      IDB.shimIndexedDB.__debug = /** @type {(val: boolean) => void} */function (val) {
        CFG.DEBUG = val;
      };
      IDB.shimIndexedDB.__setConfig = setConfig;

      /** @type {GetConfig} */
      IDB.shimIndexedDB.__getConfig = function (prop) {
        if (!Object.hasOwn(CFG, prop)) {
          throw new Error(prop + ' is not a valid configuration property');
        }
        return CFG[prop];
      };

      /** @type {SetUnicodeIdentifiers} */
      IDB.shimIndexedDB.__setUnicodeIdentifiers = function (_ref5) {
        var UnicodeIDStart = _ref5.UnicodeIDStart,
          UnicodeIDContinue = _ref5.UnicodeIDContinue;
        setConfig({
          UnicodeIDStart: UnicodeIDStart,
          UnicodeIDContinue: UnicodeIDContinue
        });
      };
    } else {
      // We no-op the harmless set-up properties and methods with a warning; the `IDBFactory` methods,
      //    however (including our non-standard methods), are not stubbed as they ought
      //    to fail earlier rather than potentially having side effects.
      IDB.shimIndexedDB = /** @type {ShimIndexedDB} */{};
      /** @type {const} */
      ['__useShim', '__debug', '__setConfig', '__getConfig', '__setUnicodeIdentifiers'].forEach(function (prop) {
        /** @type {{[key: string]: () => void}} */(/** @type {unknown} */IDB.shimIndexedDB)[prop] = function () {
          console.warn('This browser does not have WebSQL to shim.');
        };
      });
    }

    // Workaround to prevent an error in Firefox
    if (!('indexedDB' in IDB) && typeof window !== 'undefined') {
      // 2nd condition avoids problems in Node
      IDB.indexedDB || (IDB.indexedDB = /** @type {IDBFactory} */
      'webkitIndexedDB' in IDB && IDB.webkitIndexedDB || 'mozIndexedDB' in IDB && IDB.mozIndexedDB || 'oIndexedDB' in IDB && IDB.oIndexedDB || 'msIndexedDB' in IDB && IDB.msIndexedDB);
    }

    // Detect browsers with known IndexedDB issues (e.g. Android pre-4.4)
    var poorIndexedDbSupport = typeof navigator !== 'undefined' &&
    // Not apparently defined in React Native
    navigator.userAgent && (
    // Ignore Node or other environments
    // Bad non-Chrome Android support
    /Android (?:2|3|4\.[0-3])/.test(navigator.userAgent) && !navigator.userAgent.includes('Chrome') ||
    // Bad non-Safari iOS9 support (see <https://github.com/indexeddbshim/IndexedDBShim/issues/252>)
    (!navigator.userAgent.includes('Safari') || navigator.userAgent.includes('Chrome')) &&
    // Exclude genuine Safari: https://stackoverflow.com/a/7768006/271577
    // Detect iOS: https://stackoverflow.com/questions/9038625/detect-if-device-is-ios/9039885#9039885
    // and detect version 9: https://stackoverflow.com/a/26363560/271577
    /(iPad|iPhone|iPod)(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])* o[s\u017F] 9_/i.test(navigator.userAgent) && typeof window !== 'undefined' && !('MSStream' in window) // But avoid IE11
    );
    if (!CFG.DEFAULT_DB_SIZE) {
      CFG.DEFAULT_DB_SIZE = (
      // Safari currently requires larger size: (We don't need a larger size for Node as node-websql doesn't use this info)
      // https://github.com/indexeddbshim/IndexedDBShim/issues/41
      // https://github.com/indexeddbshim/IndexedDBShim/issues/115
      typeof navigator !== 'undefined' &&
      // React Native
      navigator.userAgent && navigator.userAgent.includes('Safari') && !navigator.userAgent.includes('Chrome') ? 25 : 4) * 1024 * 1024;
    }
    if (!CFG.avoidAutoShim && (!IDB.indexedDB || poorIndexedDbSupport) && CFG.win.openDatabase !== undefined) {
      IDB.shimIndexedDB.__useShim();
    } else {
      /* eslint-disable unicorn/logical-assignment-operators -- TS */
      IDB.IDBDatabase = IDB.IDBDatabase || 'webkitIDBDatabase' in IDB && IDB.webkitIDBDatabase;
      IDB.IDBTransaction = IDB.IDBTransaction || 'webkitIDBTransaction' in IDB && IDB.webkitIDBTransaction || {};
      IDB.IDBCursor = IDB.IDBCursor || 'webkitIDBCursor' in IDB && IDB.webkitIDBCursor;
      IDB.IDBKeyRange = IDB.IDBKeyRange || 'webkitIDBKeyRange' in IDB && IDB.webkitIDBKeyRange;
      /* eslint-enable unicorn/logical-assignment-operators -- TS */
    }
    return /** @type {ShimmedObject} */IDB;
  }

  /* globals shimIndexedDB -- Environment */
  CFG.win = /** @type {import('./CFG.js').ConfigValues['win']} */
  /** @type {unknown} */typeof window !== 'undefined' ? window : self; // For Web Workers

  setGlobalVars();
  // END: Same code as in browser.js

  var __setUnicodeIdentifiers = shimIndexedDB.__setUnicodeIdentifiers.bind(shimIndexedDB);

  /**
   * @returns {void}
   */
  shimIndexedDB.__setUnicodeIdentifiers = function () {
    __setUnicodeIdentifiers(UnicodeIdentifiers);
  };
  shimIndexedDB.__setUnicodeIdentifiers();

}));
//# sourceMappingURL=indexeddbshim-UnicodeIdentifiers.js.map
