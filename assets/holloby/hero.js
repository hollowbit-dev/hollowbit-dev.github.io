var Of = { exports: {} }, xs = {}, zf = { exports: {} }, _ = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zr = Symbol.for("react.element"), Vm = Symbol.for("react.portal"), Rm = Symbol.for("react.fragment"), Lm = Symbol.for("react.strict_mode"), Nm = Symbol.for("react.profiler"), jm = Symbol.for("react.provider"), _m = Symbol.for("react.context"), Fm = Symbol.for("react.forward_ref"), Im = Symbol.for("react.suspense"), Om = Symbol.for("react.memo"), zm = Symbol.for("react.lazy"), yu = Symbol.iterator;
function Bm(e) {
  return e === null || typeof e != "object" ? null : (e = yu && e[yu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Bf = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Uf = Object.assign, $f = {};
function Xn(e, t, n) {
  this.props = e, this.context = t, this.refs = $f, this.updater = n || Bf;
}
Xn.prototype.isReactComponent = {};
Xn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Xn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Wf() {
}
Wf.prototype = Xn.prototype;
function Hl(e, t, n) {
  this.props = e, this.context = t, this.refs = $f, this.updater = n || Bf;
}
var Kl = Hl.prototype = new Wf();
Kl.constructor = Hl;
Uf(Kl, Xn.prototype);
Kl.isPureReactComponent = !0;
var gu = Array.isArray, Hf = Object.prototype.hasOwnProperty, Gl = { current: null }, Kf = { key: !0, ref: !0, __self: !0, __source: !0 };
function Gf(e, t, n) {
  var r, i = {}, s = null, o = null;
  if (t != null) for (r in t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (s = "" + t.key), t) Hf.call(t, r) && !Kf.hasOwnProperty(r) && (i[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) i.children = n;
  else if (1 < l) {
    for (var a = Array(l), u = 0; u < l; u++) a[u] = arguments[u + 2];
    i.children = a;
  }
  if (e && e.defaultProps) for (r in l = e.defaultProps, l) i[r] === void 0 && (i[r] = l[r]);
  return { $$typeof: Zr, type: e, key: s, ref: o, props: i, _owner: Gl.current };
}
function Um(e, t) {
  return { $$typeof: Zr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Ql(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Zr;
}
function $m(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var vu = /\/+/g;
function Us(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? $m("" + e.key) : t.toString(36);
}
function Mi(e, t, n, r, i) {
  var s = typeof e;
  (s === "undefined" || s === "boolean") && (e = null);
  var o = !1;
  if (e === null) o = !0;
  else switch (s) {
    case "string":
    case "number":
      o = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case Zr:
        case Vm:
          o = !0;
      }
  }
  if (o) return o = e, i = i(o), e = r === "" ? "." + Us(o, 0) : r, gu(i) ? (n = "", e != null && (n = e.replace(vu, "$&/") + "/"), Mi(i, t, n, "", function(u) {
    return u;
  })) : i != null && (Ql(i) && (i = Um(i, n + (!i.key || o && o.key === i.key ? "" : ("" + i.key).replace(vu, "$&/") + "/") + e)), t.push(i)), 1;
  if (o = 0, r = r === "" ? "." : r + ":", gu(e)) for (var l = 0; l < e.length; l++) {
    s = e[l];
    var a = r + Us(s, l);
    o += Mi(s, t, n, a, i);
  }
  else if (a = Bm(e), typeof a == "function") for (e = a.call(e), l = 0; !(s = e.next()).done; ) s = s.value, a = r + Us(s, l++), o += Mi(s, t, n, a, i);
  else if (s === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return o;
}
function li(e, t, n) {
  if (e == null) return e;
  var r = [], i = 0;
  return Mi(e, r, "", "", function(s) {
    return t.call(n, s, i++);
  }), r;
}
function Wm(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Se = { current: null }, Ai = { transition: null }, Hm = { ReactCurrentDispatcher: Se, ReactCurrentBatchConfig: Ai, ReactCurrentOwner: Gl };
function Qf() {
  throw Error("act(...) is not supported in production builds of React.");
}
_.Children = { map: li, forEach: function(e, t, n) {
  li(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return li(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return li(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Ql(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
_.Component = Xn;
_.Fragment = Rm;
_.Profiler = Nm;
_.PureComponent = Hl;
_.StrictMode = Lm;
_.Suspense = Im;
_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Hm;
_.act = Qf;
_.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Uf({}, e.props), i = e.key, s = e.ref, o = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (s = t.ref, o = Gl.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
    for (a in t) Hf.call(t, a) && !Kf.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var u = 0; u < a; u++) l[u] = arguments[u + 2];
    r.children = l;
  }
  return { $$typeof: Zr, type: e.type, key: i, ref: s, props: r, _owner: o };
};
_.createContext = function(e) {
  return e = { $$typeof: _m, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: jm, _context: e }, e.Consumer = e;
};
_.createElement = Gf;
_.createFactory = function(e) {
  var t = Gf.bind(null, e);
  return t.type = e, t;
};
_.createRef = function() {
  return { current: null };
};
_.forwardRef = function(e) {
  return { $$typeof: Fm, render: e };
};
_.isValidElement = Ql;
_.lazy = function(e) {
  return { $$typeof: zm, _payload: { _status: -1, _result: e }, _init: Wm };
};
_.memo = function(e, t) {
  return { $$typeof: Om, type: e, compare: t === void 0 ? null : t };
};
_.startTransition = function(e) {
  var t = Ai.transition;
  Ai.transition = {};
  try {
    e();
  } finally {
    Ai.transition = t;
  }
};
_.unstable_act = Qf;
_.useCallback = function(e, t) {
  return Se.current.useCallback(e, t);
};
_.useContext = function(e) {
  return Se.current.useContext(e);
};
_.useDebugValue = function() {
};
_.useDeferredValue = function(e) {
  return Se.current.useDeferredValue(e);
};
_.useEffect = function(e, t) {
  return Se.current.useEffect(e, t);
};
_.useId = function() {
  return Se.current.useId();
};
_.useImperativeHandle = function(e, t, n) {
  return Se.current.useImperativeHandle(e, t, n);
};
_.useInsertionEffect = function(e, t) {
  return Se.current.useInsertionEffect(e, t);
};
_.useLayoutEffect = function(e, t) {
  return Se.current.useLayoutEffect(e, t);
};
_.useMemo = function(e, t) {
  return Se.current.useMemo(e, t);
};
_.useReducer = function(e, t, n) {
  return Se.current.useReducer(e, t, n);
};
_.useRef = function(e) {
  return Se.current.useRef(e);
};
_.useState = function(e) {
  return Se.current.useState(e);
};
_.useSyncExternalStore = function(e, t, n) {
  return Se.current.useSyncExternalStore(e, t, n);
};
_.useTransition = function() {
  return Se.current.useTransition();
};
_.version = "18.3.1";
zf.exports = _;
var R = zf.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Km = R, Gm = Symbol.for("react.element"), Qm = Symbol.for("react.fragment"), Xm = Object.prototype.hasOwnProperty, Ym = Km.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Zm = { key: !0, ref: !0, __self: !0, __source: !0 };
function Xf(e, t, n) {
  var r, i = {}, s = null, o = null;
  n !== void 0 && (s = "" + n), t.key !== void 0 && (s = "" + t.key), t.ref !== void 0 && (o = t.ref);
  for (r in t) Xm.call(t, r) && !Zm.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: Gm, type: e, key: s, ref: o, props: i, _owner: Ym.current };
}
xs.Fragment = Qm;
xs.jsx = Xf;
xs.jsxs = Xf;
Of.exports = xs;
var M = Of.exports, Yf = { exports: {} }, Ne = {}, Zf = { exports: {} }, Jf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(E, L) {
    var j = E.length;
    E.push(L);
    e: for (; 0 < j; ) {
      var K = j - 1 >>> 1, oe = E[K];
      if (0 < i(oe, L)) E[K] = L, E[j] = oe, j = K;
      else break e;
    }
  }
  function n(E) {
    return E.length === 0 ? null : E[0];
  }
  function r(E) {
    if (E.length === 0) return null;
    var L = E[0], j = E.pop();
    if (j !== L) {
      E[0] = j;
      e: for (var K = 0, oe = E.length, si = oe >>> 1; K < si; ) {
        var Ht = 2 * (K + 1) - 1, Bs = E[Ht], Kt = Ht + 1, oi = E[Kt];
        if (0 > i(Bs, j)) Kt < oe && 0 > i(oi, Bs) ? (E[K] = oi, E[Kt] = j, K = Kt) : (E[K] = Bs, E[Ht] = j, K = Ht);
        else if (Kt < oe && 0 > i(oi, j)) E[K] = oi, E[Kt] = j, K = Kt;
        else break e;
      }
    }
    return L;
  }
  function i(E, L) {
    var j = E.sortIndex - L.sortIndex;
    return j !== 0 ? j : E.id - L.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var s = performance;
    e.unstable_now = function() {
      return s.now();
    };
  } else {
    var o = Date, l = o.now();
    e.unstable_now = function() {
      return o.now() - l;
    };
  }
  var a = [], u = [], c = 1, d = null, f = 3, y = !1, g = !1, w = !1, T = typeof setTimeout == "function" ? setTimeout : null, p = typeof clearTimeout == "function" ? clearTimeout : null, h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function m(E) {
    for (var L = n(u); L !== null; ) {
      if (L.callback === null) r(u);
      else if (L.startTime <= E) r(u), L.sortIndex = L.expirationTime, t(a, L);
      else break;
      L = n(u);
    }
  }
  function x(E) {
    if (w = !1, m(E), !g) if (n(a) !== null) g = !0, hn(S);
    else {
      var L = n(u);
      L !== null && b(x, L.startTime - E);
    }
  }
  function S(E, L) {
    g = !1, w && (w = !1, p(v), v = -1), y = !0;
    var j = f;
    try {
      for (m(L), d = n(a); d !== null && (!(d.expirationTime > L) || E && !F()); ) {
        var K = d.callback;
        if (typeof K == "function") {
          d.callback = null, f = d.priorityLevel;
          var oe = K(d.expirationTime <= L);
          L = e.unstable_now(), typeof oe == "function" ? d.callback = oe : d === n(a) && r(a), m(L);
        } else r(a);
        d = n(a);
      }
      if (d !== null) var si = !0;
      else {
        var Ht = n(u);
        Ht !== null && b(x, Ht.startTime - L), si = !1;
      }
      return si;
    } finally {
      d = null, f = j, y = !1;
    }
  }
  var P = !1, C = null, v = -1, A = 5, V = -1;
  function F() {
    return !(e.unstable_now() - V < A);
  }
  function Z() {
    if (C !== null) {
      var E = e.unstable_now();
      V = E;
      var L = !0;
      try {
        L = C(!0, E);
      } finally {
        L ? $() : (P = !1, C = null);
      }
    } else P = !1;
  }
  var $;
  if (typeof h == "function") $ = function() {
    h(Z);
  };
  else if (typeof MessageChannel < "u") {
    var vt = new MessageChannel(), Wt = vt.port2;
    vt.port1.onmessage = Z, $ = function() {
      Wt.postMessage(null);
    };
  } else $ = function() {
    T(Z, 0);
  };
  function hn(E) {
    C = E, P || (P = !0, $());
  }
  function b(E, L) {
    v = T(function() {
      E(e.unstable_now());
    }, L);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(E) {
    E.callback = null;
  }, e.unstable_continueExecution = function() {
    g || y || (g = !0, hn(S));
  }, e.unstable_forceFrameRate = function(E) {
    0 > E || 125 < E ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : A = 0 < E ? Math.floor(1e3 / E) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return f;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(a);
  }, e.unstable_next = function(E) {
    switch (f) {
      case 1:
      case 2:
      case 3:
        var L = 3;
        break;
      default:
        L = f;
    }
    var j = f;
    f = L;
    try {
      return E();
    } finally {
      f = j;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(E, L) {
    switch (E) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        E = 3;
    }
    var j = f;
    f = E;
    try {
      return L();
    } finally {
      f = j;
    }
  }, e.unstable_scheduleCallback = function(E, L, j) {
    var K = e.unstable_now();
    switch (typeof j == "object" && j !== null ? (j = j.delay, j = typeof j == "number" && 0 < j ? K + j : K) : j = K, E) {
      case 1:
        var oe = -1;
        break;
      case 2:
        oe = 250;
        break;
      case 5:
        oe = 1073741823;
        break;
      case 4:
        oe = 1e4;
        break;
      default:
        oe = 5e3;
    }
    return oe = j + oe, E = { id: c++, callback: L, priorityLevel: E, startTime: j, expirationTime: oe, sortIndex: -1 }, j > K ? (E.sortIndex = j, t(u, E), n(a) === null && E === n(u) && (w ? (p(v), v = -1) : w = !0, b(x, j - K))) : (E.sortIndex = oe, t(a, E), g || y || (g = !0, hn(S))), E;
  }, e.unstable_shouldYield = F, e.unstable_wrapCallback = function(E) {
    var L = f;
    return function() {
      var j = f;
      f = L;
      try {
        return E.apply(this, arguments);
      } finally {
        f = j;
      }
    };
  };
})(Jf);
Zf.exports = Jf;
var Jm = Zf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qm = R, Le = Jm;
function k(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var qf = /* @__PURE__ */ new Set(), Ar = {};
function fn(e, t) {
  zn(e, t), zn(e + "Capture", t);
}
function zn(e, t) {
  for (Ar[e] = t, e = 0; e < t.length; e++) qf.add(t[e]);
}
var ft = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ro = Object.prototype.hasOwnProperty, bm = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, wu = {}, xu = {};
function ey(e) {
  return Ro.call(xu, e) ? !0 : Ro.call(wu, e) ? !1 : bm.test(e) ? xu[e] = !0 : (wu[e] = !0, !1);
}
function ty(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function ny(e, t, n, r) {
  if (t === null || typeof t > "u" || ty(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function ke(e, t, n, r, i, s, o) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = o;
}
var de = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  de[e] = new ke(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  de[t] = new ke(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  de[e] = new ke(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  de[e] = new ke(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  de[e] = new ke(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  de[e] = new ke(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  de[e] = new ke(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  de[e] = new ke(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  de[e] = new ke(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Xl = /[\-:]([a-z])/g;
function Yl(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Xl,
    Yl
  );
  de[t] = new ke(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Xl, Yl);
  de[t] = new ke(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Xl, Yl);
  de[t] = new ke(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  de[e] = new ke(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
de.xlinkHref = new ke("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  de[e] = new ke(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Zl(e, t, n, r) {
  var i = de.hasOwnProperty(t) ? de[t] : null;
  (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (ny(t, n, i, r) && (n = null), r || i === null ? ey(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var gt = qm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ai = Symbol.for("react.element"), mn = Symbol.for("react.portal"), yn = Symbol.for("react.fragment"), Jl = Symbol.for("react.strict_mode"), Lo = Symbol.for("react.profiler"), bf = Symbol.for("react.provider"), ed = Symbol.for("react.context"), ql = Symbol.for("react.forward_ref"), No = Symbol.for("react.suspense"), jo = Symbol.for("react.suspense_list"), bl = Symbol.for("react.memo"), St = Symbol.for("react.lazy"), td = Symbol.for("react.offscreen"), Su = Symbol.iterator;
function er(e) {
  return e === null || typeof e != "object" ? null : (e = Su && e[Su] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Y = Object.assign, $s;
function ur(e) {
  if ($s === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    $s = t && t[1] || "";
  }
  return `
` + $s + e;
}
var Ws = !1;
function Hs(e, t) {
  if (!e || Ws) return "";
  Ws = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (u) {
        var r = u;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (u) {
        r = u;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (var i = u.stack.split(`
`), s = r.stack.split(`
`), o = i.length - 1, l = s.length - 1; 1 <= o && 0 <= l && i[o] !== s[l]; ) l--;
      for (; 1 <= o && 0 <= l; o--, l--) if (i[o] !== s[l]) {
        if (o !== 1 || l !== 1)
          do
            if (o--, l--, 0 > l || i[o] !== s[l]) {
              var a = `
` + i[o].replace(" at new ", " at ");
              return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a;
            }
          while (1 <= o && 0 <= l);
        break;
      }
    }
  } finally {
    Ws = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? ur(e) : "";
}
function ry(e) {
  switch (e.tag) {
    case 5:
      return ur(e.type);
    case 16:
      return ur("Lazy");
    case 13:
      return ur("Suspense");
    case 19:
      return ur("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Hs(e.type, !1), e;
    case 11:
      return e = Hs(e.type.render, !1), e;
    case 1:
      return e = Hs(e.type, !0), e;
    default:
      return "";
  }
}
function _o(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case yn:
      return "Fragment";
    case mn:
      return "Portal";
    case Lo:
      return "Profiler";
    case Jl:
      return "StrictMode";
    case No:
      return "Suspense";
    case jo:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case ed:
      return (e.displayName || "Context") + ".Consumer";
    case bf:
      return (e._context.displayName || "Context") + ".Provider";
    case ql:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case bl:
      return t = e.displayName || null, t !== null ? t : _o(e.type) || "Memo";
    case St:
      t = e._payload, e = e._init;
      try {
        return _o(e(t));
      } catch {
      }
  }
  return null;
}
function iy(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return _o(t);
    case 8:
      return t === Jl ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function _t(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function nd(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function sy(e) {
  var t = nd(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var i = n.get, s = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return i.call(this);
    }, set: function(o) {
      r = "" + o, s.call(this, o);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(o) {
      r = "" + o;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function ui(e) {
  e._valueTracker || (e._valueTracker = sy(e));
}
function rd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = nd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Wi(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Fo(e, t) {
  var n = t.checked;
  return Y({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function ku(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = _t(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function id(e, t) {
  t = t.checked, t != null && Zl(e, "checked", t, !1);
}
function Io(e, t) {
  id(e, t);
  var n = _t(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Oo(e, t.type, n) : t.hasOwnProperty("defaultValue") && Oo(e, t.type, _t(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Tu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Oo(e, t, n) {
  (t !== "number" || Wi(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var cr = Array.isArray;
function Ln(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + _t(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        e[i].selected = !0, r && (e[i].defaultSelected = !0);
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function zo(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(k(91));
  return Y({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Pu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(k(92));
      if (cr(n)) {
        if (1 < n.length) throw Error(k(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: _t(n) };
}
function sd(e, t) {
  var n = _t(t.value), r = _t(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Cu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function od(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Bo(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? od(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var ci, ld = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, i);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (ci = ci || document.createElement("div"), ci.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ci.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Dr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var mr = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, oy = ["Webkit", "ms", "Moz", "O"];
Object.keys(mr).forEach(function(e) {
  oy.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), mr[t] = mr[e];
  });
});
function ad(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || mr.hasOwnProperty(e) && mr[e] ? ("" + t).trim() : t + "px";
}
function ud(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, i = ad(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
  }
}
var ly = Y({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Uo(e, t) {
  if (t) {
    if (ly[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(k(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(k(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(k(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(k(62));
  }
}
function $o(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Wo = null;
function ea(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Ho = null, Nn = null, jn = null;
function Eu(e) {
  if (e = br(e)) {
    if (typeof Ho != "function") throw Error(k(280));
    var t = e.stateNode;
    t && (t = Cs(t), Ho(e.stateNode, e.type, t));
  }
}
function cd(e) {
  Nn ? jn ? jn.push(e) : jn = [e] : Nn = e;
}
function fd() {
  if (Nn) {
    var e = Nn, t = jn;
    if (jn = Nn = null, Eu(e), t) for (e = 0; e < t.length; e++) Eu(t[e]);
  }
}
function dd(e, t) {
  return e(t);
}
function hd() {
}
var Ks = !1;
function pd(e, t, n) {
  if (Ks) return e(t, n);
  Ks = !0;
  try {
    return dd(e, t, n);
  } finally {
    Ks = !1, (Nn !== null || jn !== null) && (hd(), fd());
  }
}
function Vr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Cs(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(k(231, t, typeof n));
  return n;
}
var Ko = !1;
if (ft) try {
  var tr = {};
  Object.defineProperty(tr, "passive", { get: function() {
    Ko = !0;
  } }), window.addEventListener("test", tr, tr), window.removeEventListener("test", tr, tr);
} catch {
  Ko = !1;
}
function ay(e, t, n, r, i, s, o, l, a) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (c) {
    this.onError(c);
  }
}
var yr = !1, Hi = null, Ki = !1, Go = null, uy = { onError: function(e) {
  yr = !0, Hi = e;
} };
function cy(e, t, n, r, i, s, o, l, a) {
  yr = !1, Hi = null, ay.apply(uy, arguments);
}
function fy(e, t, n, r, i, s, o, l, a) {
  if (cy.apply(this, arguments), yr) {
    if (yr) {
      var u = Hi;
      yr = !1, Hi = null;
    } else throw Error(k(198));
    Ki || (Ki = !0, Go = u);
  }
}
function dn(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function md(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Mu(e) {
  if (dn(e) !== e) throw Error(k(188));
}
function dy(e) {
  var t = e.alternate;
  if (!t) {
    if (t = dn(e), t === null) throw Error(k(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null) break;
    var s = i.alternate;
    if (s === null) {
      if (r = i.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === s.child) {
      for (s = i.child; s; ) {
        if (s === n) return Mu(i), e;
        if (s === r) return Mu(i), t;
        s = s.sibling;
      }
      throw Error(k(188));
    }
    if (n.return !== r.return) n = i, r = s;
    else {
      for (var o = !1, l = i.child; l; ) {
        if (l === n) {
          o = !0, n = i, r = s;
          break;
        }
        if (l === r) {
          o = !0, r = i, n = s;
          break;
        }
        l = l.sibling;
      }
      if (!o) {
        for (l = s.child; l; ) {
          if (l === n) {
            o = !0, n = s, r = i;
            break;
          }
          if (l === r) {
            o = !0, r = s, n = i;
            break;
          }
          l = l.sibling;
        }
        if (!o) throw Error(k(189));
      }
    }
    if (n.alternate !== r) throw Error(k(190));
  }
  if (n.tag !== 3) throw Error(k(188));
  return n.stateNode.current === n ? e : t;
}
function yd(e) {
  return e = dy(e), e !== null ? gd(e) : null;
}
function gd(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = gd(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var vd = Le.unstable_scheduleCallback, Au = Le.unstable_cancelCallback, hy = Le.unstable_shouldYield, py = Le.unstable_requestPaint, ee = Le.unstable_now, my = Le.unstable_getCurrentPriorityLevel, ta = Le.unstable_ImmediatePriority, wd = Le.unstable_UserBlockingPriority, Gi = Le.unstable_NormalPriority, yy = Le.unstable_LowPriority, xd = Le.unstable_IdlePriority, Ss = null, nt = null;
function gy(e) {
  if (nt && typeof nt.onCommitFiberRoot == "function") try {
    nt.onCommitFiberRoot(Ss, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var Ze = Math.clz32 ? Math.clz32 : xy, vy = Math.log, wy = Math.LN2;
function xy(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (vy(e) / wy | 0) | 0;
}
var fi = 64, di = 4194304;
function fr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Qi(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, i = e.suspendedLanes, s = e.pingedLanes, o = n & 268435455;
  if (o !== 0) {
    var l = o & ~i;
    l !== 0 ? r = fr(l) : (s &= o, s !== 0 && (r = fr(s)));
  } else o = n & ~i, o !== 0 ? r = fr(o) : s !== 0 && (r = fr(s));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & i) && (i = r & -r, s = t & -t, i >= s || i === 16 && (s & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Ze(t), i = 1 << n, r |= e[n], t &= ~i;
  return r;
}
function Sy(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function ky(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
    var o = 31 - Ze(s), l = 1 << o, a = i[o];
    a === -1 ? (!(l & n) || l & r) && (i[o] = Sy(l, t)) : a <= t && (e.expiredLanes |= l), s &= ~l;
  }
}
function Qo(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Sd() {
  var e = fi;
  return fi <<= 1, !(fi & 4194240) && (fi = 64), e;
}
function Gs(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Jr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ze(t), e[t] = n;
}
function Ty(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - Ze(n), s = 1 << i;
    t[i] = 0, r[i] = -1, e[i] = -1, n &= ~s;
  }
}
function na(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - Ze(n), i = 1 << r;
    i & t | e[r] & t && (e[r] |= t), n &= ~i;
  }
}
var O = 0;
function kd(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Td, ra, Pd, Cd, Ed, Xo = !1, hi = [], Mt = null, At = null, Dt = null, Rr = /* @__PURE__ */ new Map(), Lr = /* @__PURE__ */ new Map(), Tt = [], Py = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Du(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Mt = null;
      break;
    case "dragenter":
    case "dragleave":
      At = null;
      break;
    case "mouseover":
    case "mouseout":
      Dt = null;
      break;
    case "pointerover":
    case "pointerout":
      Rr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Lr.delete(t.pointerId);
  }
}
function nr(e, t, n, r, i, s) {
  return e === null || e.nativeEvent !== s ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: s, targetContainers: [i] }, t !== null && (t = br(t), t !== null && ra(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
}
function Cy(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return Mt = nr(Mt, e, t, n, r, i), !0;
    case "dragenter":
      return At = nr(At, e, t, n, r, i), !0;
    case "mouseover":
      return Dt = nr(Dt, e, t, n, r, i), !0;
    case "pointerover":
      var s = i.pointerId;
      return Rr.set(s, nr(Rr.get(s) || null, e, t, n, r, i)), !0;
    case "gotpointercapture":
      return s = i.pointerId, Lr.set(s, nr(Lr.get(s) || null, e, t, n, r, i)), !0;
  }
  return !1;
}
function Md(e) {
  var t = Zt(e.target);
  if (t !== null) {
    var n = dn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = md(n), t !== null) {
          e.blockedOn = t, Ed(e.priority, function() {
            Pd(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Di(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Yo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Wo = r, n.target.dispatchEvent(r), Wo = null;
    } else return t = br(n), t !== null && ra(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Vu(e, t, n) {
  Di(e) && n.delete(t);
}
function Ey() {
  Xo = !1, Mt !== null && Di(Mt) && (Mt = null), At !== null && Di(At) && (At = null), Dt !== null && Di(Dt) && (Dt = null), Rr.forEach(Vu), Lr.forEach(Vu);
}
function rr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Xo || (Xo = !0, Le.unstable_scheduleCallback(Le.unstable_NormalPriority, Ey)));
}
function Nr(e) {
  function t(i) {
    return rr(i, e);
  }
  if (0 < hi.length) {
    rr(hi[0], e);
    for (var n = 1; n < hi.length; n++) {
      var r = hi[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Mt !== null && rr(Mt, e), At !== null && rr(At, e), Dt !== null && rr(Dt, e), Rr.forEach(t), Lr.forEach(t), n = 0; n < Tt.length; n++) r = Tt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Tt.length && (n = Tt[0], n.blockedOn === null); ) Md(n), n.blockedOn === null && Tt.shift();
}
var _n = gt.ReactCurrentBatchConfig, Xi = !0;
function My(e, t, n, r) {
  var i = O, s = _n.transition;
  _n.transition = null;
  try {
    O = 1, ia(e, t, n, r);
  } finally {
    O = i, _n.transition = s;
  }
}
function Ay(e, t, n, r) {
  var i = O, s = _n.transition;
  _n.transition = null;
  try {
    O = 4, ia(e, t, n, r);
  } finally {
    O = i, _n.transition = s;
  }
}
function ia(e, t, n, r) {
  if (Xi) {
    var i = Yo(e, t, n, r);
    if (i === null) no(e, t, r, Yi, n), Du(e, r);
    else if (Cy(i, e, t, n, r)) r.stopPropagation();
    else if (Du(e, r), t & 4 && -1 < Py.indexOf(e)) {
      for (; i !== null; ) {
        var s = br(i);
        if (s !== null && Td(s), s = Yo(e, t, n, r), s === null && no(e, t, r, Yi, n), s === i) break;
        i = s;
      }
      i !== null && r.stopPropagation();
    } else no(e, t, r, null, n);
  }
}
var Yi = null;
function Yo(e, t, n, r) {
  if (Yi = null, e = ea(r), e = Zt(e), e !== null) if (t = dn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = md(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Yi = e, null;
}
function Ad(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (my()) {
        case ta:
          return 1;
        case wd:
          return 4;
        case Gi:
        case yy:
          return 16;
        case xd:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Ct = null, sa = null, Vi = null;
function Dd() {
  if (Vi) return Vi;
  var e, t = sa, n = t.length, r, i = "value" in Ct ? Ct.value : Ct.textContent, s = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++) ;
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === i[s - r]; r++) ;
  return Vi = i.slice(e, 1 < r ? 1 - r : void 0);
}
function Ri(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function pi() {
  return !0;
}
function Ru() {
  return !1;
}
function je(e) {
  function t(n, r, i, s, o) {
    this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = s, this.target = o, this.currentTarget = null;
    for (var l in e) e.hasOwnProperty(l) && (n = e[l], this[l] = n ? n(s) : s[l]);
    return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? pi : Ru, this.isPropagationStopped = Ru, this;
  }
  return Y(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = pi);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = pi);
  }, persist: function() {
  }, isPersistent: pi }), t;
}
var Yn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, oa = je(Yn), qr = Y({}, Yn, { view: 0, detail: 0 }), Dy = je(qr), Qs, Xs, ir, ks = Y({}, qr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: la, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== ir && (ir && e.type === "mousemove" ? (Qs = e.screenX - ir.screenX, Xs = e.screenY - ir.screenY) : Xs = Qs = 0, ir = e), Qs);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Xs;
} }), Lu = je(ks), Vy = Y({}, ks, { dataTransfer: 0 }), Ry = je(Vy), Ly = Y({}, qr, { relatedTarget: 0 }), Ys = je(Ly), Ny = Y({}, Yn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), jy = je(Ny), _y = Y({}, Yn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Fy = je(_y), Iy = Y({}, Yn, { data: 0 }), Nu = je(Iy), Oy = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, zy = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, By = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Uy(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = By[e]) ? !!t[e] : !1;
}
function la() {
  return Uy;
}
var $y = Y({}, qr, { key: function(e) {
  if (e.key) {
    var t = Oy[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Ri(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? zy[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: la, charCode: function(e) {
  return e.type === "keypress" ? Ri(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Ri(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Wy = je($y), Hy = Y({}, ks, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ju = je(Hy), Ky = Y({}, qr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: la }), Gy = je(Ky), Qy = Y({}, Yn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xy = je(Qy), Yy = Y({}, ks, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Zy = je(Yy), Jy = [9, 13, 27, 32], aa = ft && "CompositionEvent" in window, gr = null;
ft && "documentMode" in document && (gr = document.documentMode);
var qy = ft && "TextEvent" in window && !gr, Vd = ft && (!aa || gr && 8 < gr && 11 >= gr), _u = " ", Fu = !1;
function Rd(e, t) {
  switch (e) {
    case "keyup":
      return Jy.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Ld(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var gn = !1;
function by(e, t) {
  switch (e) {
    case "compositionend":
      return Ld(t);
    case "keypress":
      return t.which !== 32 ? null : (Fu = !0, _u);
    case "textInput":
      return e = t.data, e === _u && Fu ? null : e;
    default:
      return null;
  }
}
function eg(e, t) {
  if (gn) return e === "compositionend" || !aa && Rd(e, t) ? (e = Dd(), Vi = sa = Ct = null, gn = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Vd && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var tg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Iu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!tg[e.type] : t === "textarea";
}
function Nd(e, t, n, r) {
  cd(r), t = Zi(t, "onChange"), 0 < t.length && (n = new oa("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var vr = null, jr = null;
function ng(e) {
  Hd(e, 0);
}
function Ts(e) {
  var t = xn(e);
  if (rd(t)) return e;
}
function rg(e, t) {
  if (e === "change") return t;
}
var jd = !1;
if (ft) {
  var Zs;
  if (ft) {
    var Js = "oninput" in document;
    if (!Js) {
      var Ou = document.createElement("div");
      Ou.setAttribute("oninput", "return;"), Js = typeof Ou.oninput == "function";
    }
    Zs = Js;
  } else Zs = !1;
  jd = Zs && (!document.documentMode || 9 < document.documentMode);
}
function zu() {
  vr && (vr.detachEvent("onpropertychange", _d), jr = vr = null);
}
function _d(e) {
  if (e.propertyName === "value" && Ts(jr)) {
    var t = [];
    Nd(t, jr, e, ea(e)), pd(ng, t);
  }
}
function ig(e, t, n) {
  e === "focusin" ? (zu(), vr = t, jr = n, vr.attachEvent("onpropertychange", _d)) : e === "focusout" && zu();
}
function sg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ts(jr);
}
function og(e, t) {
  if (e === "click") return Ts(t);
}
function lg(e, t) {
  if (e === "input" || e === "change") return Ts(t);
}
function ag(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var qe = typeof Object.is == "function" ? Object.is : ag;
function _r(e, t) {
  if (qe(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!Ro.call(t, i) || !qe(e[i], t[i])) return !1;
  }
  return !0;
}
function Bu(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Uu(e, t) {
  var n = Bu(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Bu(n);
  }
}
function Fd(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Fd(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Id() {
  for (var e = window, t = Wi(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Wi(e.document);
  }
  return t;
}
function ua(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function ug(e) {
  var t = Id(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Fd(n.ownerDocument.documentElement, n)) {
    if (r !== null && ua(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var i = n.textContent.length, s = Math.min(r.start, i);
        r = r.end === void 0 ? s : Math.min(r.end, i), !e.extend && s > r && (i = r, r = s, s = i), i = Uu(n, s);
        var o = Uu(
          n,
          r
        );
        i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), s > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var cg = ft && "documentMode" in document && 11 >= document.documentMode, vn = null, Zo = null, wr = null, Jo = !1;
function $u(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Jo || vn == null || vn !== Wi(r) || (r = vn, "selectionStart" in r && ua(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), wr && _r(wr, r) || (wr = r, r = Zi(Zo, "onSelect"), 0 < r.length && (t = new oa("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = vn)));
}
function mi(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var wn = { animationend: mi("Animation", "AnimationEnd"), animationiteration: mi("Animation", "AnimationIteration"), animationstart: mi("Animation", "AnimationStart"), transitionend: mi("Transition", "TransitionEnd") }, qs = {}, Od = {};
ft && (Od = document.createElement("div").style, "AnimationEvent" in window || (delete wn.animationend.animation, delete wn.animationiteration.animation, delete wn.animationstart.animation), "TransitionEvent" in window || delete wn.transitionend.transition);
function Ps(e) {
  if (qs[e]) return qs[e];
  if (!wn[e]) return e;
  var t = wn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Od) return qs[e] = t[n];
  return e;
}
var zd = Ps("animationend"), Bd = Ps("animationiteration"), Ud = Ps("animationstart"), $d = Ps("transitionend"), Wd = /* @__PURE__ */ new Map(), Wu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function zt(e, t) {
  Wd.set(e, t), fn(t, [e]);
}
for (var bs = 0; bs < Wu.length; bs++) {
  var eo = Wu[bs], fg = eo.toLowerCase(), dg = eo[0].toUpperCase() + eo.slice(1);
  zt(fg, "on" + dg);
}
zt(zd, "onAnimationEnd");
zt(Bd, "onAnimationIteration");
zt(Ud, "onAnimationStart");
zt("dblclick", "onDoubleClick");
zt("focusin", "onFocus");
zt("focusout", "onBlur");
zt($d, "onTransitionEnd");
zn("onMouseEnter", ["mouseout", "mouseover"]);
zn("onMouseLeave", ["mouseout", "mouseover"]);
zn("onPointerEnter", ["pointerout", "pointerover"]);
zn("onPointerLeave", ["pointerout", "pointerover"]);
fn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
fn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
fn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
fn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
fn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
fn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var dr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), hg = new Set("cancel close invalid load scroll toggle".split(" ").concat(dr));
function Hu(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, fy(r, t, void 0, e), e.currentTarget = null;
}
function Hd(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], i = r.event;
    r = r.listeners;
    e: {
      var s = void 0;
      if (t) for (var o = r.length - 1; 0 <= o; o--) {
        var l = r[o], a = l.instance, u = l.currentTarget;
        if (l = l.listener, a !== s && i.isPropagationStopped()) break e;
        Hu(i, l, u), s = a;
      }
      else for (o = 0; o < r.length; o++) {
        if (l = r[o], a = l.instance, u = l.currentTarget, l = l.listener, a !== s && i.isPropagationStopped()) break e;
        Hu(i, l, u), s = a;
      }
    }
  }
  if (Ki) throw e = Go, Ki = !1, Go = null, e;
}
function B(e, t) {
  var n = t[nl];
  n === void 0 && (n = t[nl] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Kd(t, e, 2, !1), n.add(r));
}
function to(e, t, n) {
  var r = 0;
  t && (r |= 4), Kd(n, e, r, t);
}
var yi = "_reactListening" + Math.random().toString(36).slice(2);
function Fr(e) {
  if (!e[yi]) {
    e[yi] = !0, qf.forEach(function(n) {
      n !== "selectionchange" && (hg.has(n) || to(n, !1, e), to(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[yi] || (t[yi] = !0, to("selectionchange", !1, t));
  }
}
function Kd(e, t, n, r) {
  switch (Ad(t)) {
    case 1:
      var i = My;
      break;
    case 4:
      i = Ay;
      break;
    default:
      i = ia;
  }
  n = i.bind(null, t, n, e), i = void 0, !Ko || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
}
function no(e, t, n, r, i) {
  var s = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var o = r.tag;
    if (o === 3 || o === 4) {
      var l = r.stateNode.containerInfo;
      if (l === i || l.nodeType === 8 && l.parentNode === i) break;
      if (o === 4) for (o = r.return; o !== null; ) {
        var a = o.tag;
        if ((a === 3 || a === 4) && (a = o.stateNode.containerInfo, a === i || a.nodeType === 8 && a.parentNode === i)) return;
        o = o.return;
      }
      for (; l !== null; ) {
        if (o = Zt(l), o === null) return;
        if (a = o.tag, a === 5 || a === 6) {
          r = s = o;
          continue e;
        }
        l = l.parentNode;
      }
    }
    r = r.return;
  }
  pd(function() {
    var u = s, c = ea(n), d = [];
    e: {
      var f = Wd.get(e);
      if (f !== void 0) {
        var y = oa, g = e;
        switch (e) {
          case "keypress":
            if (Ri(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = Wy;
            break;
          case "focusin":
            g = "focus", y = Ys;
            break;
          case "focusout":
            g = "blur", y = Ys;
            break;
          case "beforeblur":
          case "afterblur":
            y = Ys;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            y = Lu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = Ry;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = Gy;
            break;
          case zd:
          case Bd:
          case Ud:
            y = jy;
            break;
          case $d:
            y = Xy;
            break;
          case "scroll":
            y = Dy;
            break;
          case "wheel":
            y = Zy;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = Fy;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = ju;
        }
        var w = (t & 4) !== 0, T = !w && e === "scroll", p = w ? f !== null ? f + "Capture" : null : f;
        w = [];
        for (var h = u, m; h !== null; ) {
          m = h;
          var x = m.stateNode;
          if (m.tag === 5 && x !== null && (m = x, p !== null && (x = Vr(h, p), x != null && w.push(Ir(h, x, m)))), T) break;
          h = h.return;
        }
        0 < w.length && (f = new y(f, g, null, n, c), d.push({ event: f, listeners: w }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (f = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", f && n !== Wo && (g = n.relatedTarget || n.fromElement) && (Zt(g) || g[dt])) break e;
        if ((y || f) && (f = c.window === c ? c : (f = c.ownerDocument) ? f.defaultView || f.parentWindow : window, y ? (g = n.relatedTarget || n.toElement, y = u, g = g ? Zt(g) : null, g !== null && (T = dn(g), g !== T || g.tag !== 5 && g.tag !== 6) && (g = null)) : (y = null, g = u), y !== g)) {
          if (w = Lu, x = "onMouseLeave", p = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (w = ju, x = "onPointerLeave", p = "onPointerEnter", h = "pointer"), T = y == null ? f : xn(y), m = g == null ? f : xn(g), f = new w(x, h + "leave", y, n, c), f.target = T, f.relatedTarget = m, x = null, Zt(c) === u && (w = new w(p, h + "enter", g, n, c), w.target = m, w.relatedTarget = T, x = w), T = x, y && g) t: {
            for (w = y, p = g, h = 0, m = w; m; m = pn(m)) h++;
            for (m = 0, x = p; x; x = pn(x)) m++;
            for (; 0 < h - m; ) w = pn(w), h--;
            for (; 0 < m - h; ) p = pn(p), m--;
            for (; h--; ) {
              if (w === p || p !== null && w === p.alternate) break t;
              w = pn(w), p = pn(p);
            }
            w = null;
          }
          else w = null;
          y !== null && Ku(d, f, y, w, !1), g !== null && T !== null && Ku(d, T, g, w, !0);
        }
      }
      e: {
        if (f = u ? xn(u) : window, y = f.nodeName && f.nodeName.toLowerCase(), y === "select" || y === "input" && f.type === "file") var S = rg;
        else if (Iu(f)) if (jd) S = lg;
        else {
          S = sg;
          var P = ig;
        }
        else (y = f.nodeName) && y.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (S = og);
        if (S && (S = S(e, u))) {
          Nd(d, S, n, c);
          break e;
        }
        P && P(e, f, u), e === "focusout" && (P = f._wrapperState) && P.controlled && f.type === "number" && Oo(f, "number", f.value);
      }
      switch (P = u ? xn(u) : window, e) {
        case "focusin":
          (Iu(P) || P.contentEditable === "true") && (vn = P, Zo = u, wr = null);
          break;
        case "focusout":
          wr = Zo = vn = null;
          break;
        case "mousedown":
          Jo = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Jo = !1, $u(d, n, c);
          break;
        case "selectionchange":
          if (cg) break;
        case "keydown":
        case "keyup":
          $u(d, n, c);
      }
      var C;
      if (aa) e: {
        switch (e) {
          case "compositionstart":
            var v = "onCompositionStart";
            break e;
          case "compositionend":
            v = "onCompositionEnd";
            break e;
          case "compositionupdate":
            v = "onCompositionUpdate";
            break e;
        }
        v = void 0;
      }
      else gn ? Rd(e, n) && (v = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (v = "onCompositionStart");
      v && (Vd && n.locale !== "ko" && (gn || v !== "onCompositionStart" ? v === "onCompositionEnd" && gn && (C = Dd()) : (Ct = c, sa = "value" in Ct ? Ct.value : Ct.textContent, gn = !0)), P = Zi(u, v), 0 < P.length && (v = new Nu(v, e, null, n, c), d.push({ event: v, listeners: P }), C ? v.data = C : (C = Ld(n), C !== null && (v.data = C)))), (C = qy ? by(e, n) : eg(e, n)) && (u = Zi(u, "onBeforeInput"), 0 < u.length && (c = new Nu("onBeforeInput", "beforeinput", null, n, c), d.push({ event: c, listeners: u }), c.data = C));
    }
    Hd(d, t);
  });
}
function Ir(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Zi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e, s = i.stateNode;
    i.tag === 5 && s !== null && (i = s, s = Vr(e, n), s != null && r.unshift(Ir(e, s, i)), s = Vr(e, t), s != null && r.push(Ir(e, s, i))), e = e.return;
  }
  return r;
}
function pn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Ku(e, t, n, r, i) {
  for (var s = t._reactName, o = []; n !== null && n !== r; ) {
    var l = n, a = l.alternate, u = l.stateNode;
    if (a !== null && a === r) break;
    l.tag === 5 && u !== null && (l = u, i ? (a = Vr(n, s), a != null && o.unshift(Ir(n, a, l))) : i || (a = Vr(n, s), a != null && o.push(Ir(n, a, l)))), n = n.return;
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
var pg = /\r\n?/g, mg = /\u0000|\uFFFD/g;
function Gu(e) {
  return (typeof e == "string" ? e : "" + e).replace(pg, `
`).replace(mg, "");
}
function gi(e, t, n) {
  if (t = Gu(t), Gu(e) !== t && n) throw Error(k(425));
}
function Ji() {
}
var qo = null, bo = null;
function el(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var tl = typeof setTimeout == "function" ? setTimeout : void 0, yg = typeof clearTimeout == "function" ? clearTimeout : void 0, Qu = typeof Promise == "function" ? Promise : void 0, gg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Qu < "u" ? function(e) {
  return Qu.resolve(null).then(e).catch(vg);
} : tl;
function vg(e) {
  setTimeout(function() {
    throw e;
  });
}
function ro(e, t) {
  var n = t, r = 0;
  do {
    var i = n.nextSibling;
    if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
      if (r === 0) {
        e.removeChild(i), Nr(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = i;
  } while (n);
  Nr(t);
}
function Vt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Xu(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Zn = Math.random().toString(36).slice(2), tt = "__reactFiber$" + Zn, Or = "__reactProps$" + Zn, dt = "__reactContainer$" + Zn, nl = "__reactEvents$" + Zn, wg = "__reactListeners$" + Zn, xg = "__reactHandles$" + Zn;
function Zt(e) {
  var t = e[tt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[dt] || n[tt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Xu(e); e !== null; ) {
        if (n = e[tt]) return n;
        e = Xu(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function br(e) {
  return e = e[tt] || e[dt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function xn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(k(33));
}
function Cs(e) {
  return e[Or] || null;
}
var rl = [], Sn = -1;
function Bt(e) {
  return { current: e };
}
function U(e) {
  0 > Sn || (e.current = rl[Sn], rl[Sn] = null, Sn--);
}
function z(e, t) {
  Sn++, rl[Sn] = e.current, e.current = t;
}
var Ft = {}, ge = Bt(Ft), Ee = Bt(!1), on = Ft;
function Bn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Ft;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var i = {}, s;
  for (s in n) i[s] = t[s];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
}
function Me(e) {
  return e = e.childContextTypes, e != null;
}
function qi() {
  U(Ee), U(ge);
}
function Yu(e, t, n) {
  if (ge.current !== Ft) throw Error(k(168));
  z(ge, t), z(Ee, n);
}
function Gd(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(k(108, iy(e) || "Unknown", i));
  return Y({}, n, r);
}
function bi(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Ft, on = ge.current, z(ge, e), z(Ee, Ee.current), !0;
}
function Zu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(k(169));
  n ? (e = Gd(e, t, on), r.__reactInternalMemoizedMergedChildContext = e, U(Ee), U(ge), z(ge, e)) : U(Ee), z(Ee, n);
}
var lt = null, Es = !1, io = !1;
function Qd(e) {
  lt === null ? lt = [e] : lt.push(e);
}
function Sg(e) {
  Es = !0, Qd(e);
}
function Ut() {
  if (!io && lt !== null) {
    io = !0;
    var e = 0, t = O;
    try {
      var n = lt;
      for (O = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      lt = null, Es = !1;
    } catch (i) {
      throw lt !== null && (lt = lt.slice(e + 1)), vd(ta, Ut), i;
    } finally {
      O = t, io = !1;
    }
  }
  return null;
}
var kn = [], Tn = 0, es = null, ts = 0, Fe = [], Ie = 0, ln = null, at = 1, ut = "";
function Qt(e, t) {
  kn[Tn++] = ts, kn[Tn++] = es, es = e, ts = t;
}
function Xd(e, t, n) {
  Fe[Ie++] = at, Fe[Ie++] = ut, Fe[Ie++] = ln, ln = e;
  var r = at;
  e = ut;
  var i = 32 - Ze(r) - 1;
  r &= ~(1 << i), n += 1;
  var s = 32 - Ze(t) + i;
  if (30 < s) {
    var o = i - i % 5;
    s = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, at = 1 << 32 - Ze(t) + i | n << i | r, ut = s + e;
  } else at = 1 << s | n << i | r, ut = e;
}
function ca(e) {
  e.return !== null && (Qt(e, 1), Xd(e, 1, 0));
}
function fa(e) {
  for (; e === es; ) es = kn[--Tn], kn[Tn] = null, ts = kn[--Tn], kn[Tn] = null;
  for (; e === ln; ) ln = Fe[--Ie], Fe[Ie] = null, ut = Fe[--Ie], Fe[Ie] = null, at = Fe[--Ie], Fe[Ie] = null;
}
var Re = null, Ve = null, W = !1, Ye = null;
function Yd(e, t) {
  var n = Oe(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Ju(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Re = e, Ve = Vt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Re = e, Ve = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = ln !== null ? { id: at, overflow: ut } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Oe(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Re = e, Ve = null, !0) : !1;
    default:
      return !1;
  }
}
function il(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function sl(e) {
  if (W) {
    var t = Ve;
    if (t) {
      var n = t;
      if (!Ju(e, t)) {
        if (il(e)) throw Error(k(418));
        t = Vt(n.nextSibling);
        var r = Re;
        t && Ju(e, t) ? Yd(r, n) : (e.flags = e.flags & -4097 | 2, W = !1, Re = e);
      }
    } else {
      if (il(e)) throw Error(k(418));
      e.flags = e.flags & -4097 | 2, W = !1, Re = e;
    }
  }
}
function qu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Re = e;
}
function vi(e) {
  if (e !== Re) return !1;
  if (!W) return qu(e), W = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !el(e.type, e.memoizedProps)), t && (t = Ve)) {
    if (il(e)) throw Zd(), Error(k(418));
    for (; t; ) Yd(e, t), t = Vt(t.nextSibling);
  }
  if (qu(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(k(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ve = Vt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Ve = null;
    }
  } else Ve = Re ? Vt(e.stateNode.nextSibling) : null;
  return !0;
}
function Zd() {
  for (var e = Ve; e; ) e = Vt(e.nextSibling);
}
function Un() {
  Ve = Re = null, W = !1;
}
function da(e) {
  Ye === null ? Ye = [e] : Ye.push(e);
}
var kg = gt.ReactCurrentBatchConfig;
function sr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(k(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(k(147, e));
      var i = r, s = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(o) {
        var l = i.refs;
        o === null ? delete l[s] : l[s] = o;
      }, t._stringRef = s, t);
    }
    if (typeof e != "string") throw Error(k(284));
    if (!n._owner) throw Error(k(290, e));
  }
  return e;
}
function wi(e, t) {
  throw e = Object.prototype.toString.call(t), Error(k(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function bu(e) {
  var t = e._init;
  return t(e._payload);
}
function Jd(e) {
  function t(p, h) {
    if (e) {
      var m = p.deletions;
      m === null ? (p.deletions = [h], p.flags |= 16) : m.push(h);
    }
  }
  function n(p, h) {
    if (!e) return null;
    for (; h !== null; ) t(p, h), h = h.sibling;
    return null;
  }
  function r(p, h) {
    for (p = /* @__PURE__ */ new Map(); h !== null; ) h.key !== null ? p.set(h.key, h) : p.set(h.index, h), h = h.sibling;
    return p;
  }
  function i(p, h) {
    return p = jt(p, h), p.index = 0, p.sibling = null, p;
  }
  function s(p, h, m) {
    return p.index = m, e ? (m = p.alternate, m !== null ? (m = m.index, m < h ? (p.flags |= 2, h) : m) : (p.flags |= 2, h)) : (p.flags |= 1048576, h);
  }
  function o(p) {
    return e && p.alternate === null && (p.flags |= 2), p;
  }
  function l(p, h, m, x) {
    return h === null || h.tag !== 6 ? (h = fo(m, p.mode, x), h.return = p, h) : (h = i(h, m), h.return = p, h);
  }
  function a(p, h, m, x) {
    var S = m.type;
    return S === yn ? c(p, h, m.props.children, x, m.key) : h !== null && (h.elementType === S || typeof S == "object" && S !== null && S.$$typeof === St && bu(S) === h.type) ? (x = i(h, m.props), x.ref = sr(p, h, m), x.return = p, x) : (x = Oi(m.type, m.key, m.props, null, p.mode, x), x.ref = sr(p, h, m), x.return = p, x);
  }
  function u(p, h, m, x) {
    return h === null || h.tag !== 4 || h.stateNode.containerInfo !== m.containerInfo || h.stateNode.implementation !== m.implementation ? (h = ho(m, p.mode, x), h.return = p, h) : (h = i(h, m.children || []), h.return = p, h);
  }
  function c(p, h, m, x, S) {
    return h === null || h.tag !== 7 ? (h = nn(m, p.mode, x, S), h.return = p, h) : (h = i(h, m), h.return = p, h);
  }
  function d(p, h, m) {
    if (typeof h == "string" && h !== "" || typeof h == "number") return h = fo("" + h, p.mode, m), h.return = p, h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case ai:
          return m = Oi(h.type, h.key, h.props, null, p.mode, m), m.ref = sr(p, null, h), m.return = p, m;
        case mn:
          return h = ho(h, p.mode, m), h.return = p, h;
        case St:
          var x = h._init;
          return d(p, x(h._payload), m);
      }
      if (cr(h) || er(h)) return h = nn(h, p.mode, m, null), h.return = p, h;
      wi(p, h);
    }
    return null;
  }
  function f(p, h, m, x) {
    var S = h !== null ? h.key : null;
    if (typeof m == "string" && m !== "" || typeof m == "number") return S !== null ? null : l(p, h, "" + m, x);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case ai:
          return m.key === S ? a(p, h, m, x) : null;
        case mn:
          return m.key === S ? u(p, h, m, x) : null;
        case St:
          return S = m._init, f(
            p,
            h,
            S(m._payload),
            x
          );
      }
      if (cr(m) || er(m)) return S !== null ? null : c(p, h, m, x, null);
      wi(p, m);
    }
    return null;
  }
  function y(p, h, m, x, S) {
    if (typeof x == "string" && x !== "" || typeof x == "number") return p = p.get(m) || null, l(h, p, "" + x, S);
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case ai:
          return p = p.get(x.key === null ? m : x.key) || null, a(h, p, x, S);
        case mn:
          return p = p.get(x.key === null ? m : x.key) || null, u(h, p, x, S);
        case St:
          var P = x._init;
          return y(p, h, m, P(x._payload), S);
      }
      if (cr(x) || er(x)) return p = p.get(m) || null, c(h, p, x, S, null);
      wi(h, x);
    }
    return null;
  }
  function g(p, h, m, x) {
    for (var S = null, P = null, C = h, v = h = 0, A = null; C !== null && v < m.length; v++) {
      C.index > v ? (A = C, C = null) : A = C.sibling;
      var V = f(p, C, m[v], x);
      if (V === null) {
        C === null && (C = A);
        break;
      }
      e && C && V.alternate === null && t(p, C), h = s(V, h, v), P === null ? S = V : P.sibling = V, P = V, C = A;
    }
    if (v === m.length) return n(p, C), W && Qt(p, v), S;
    if (C === null) {
      for (; v < m.length; v++) C = d(p, m[v], x), C !== null && (h = s(C, h, v), P === null ? S = C : P.sibling = C, P = C);
      return W && Qt(p, v), S;
    }
    for (C = r(p, C); v < m.length; v++) A = y(C, p, v, m[v], x), A !== null && (e && A.alternate !== null && C.delete(A.key === null ? v : A.key), h = s(A, h, v), P === null ? S = A : P.sibling = A, P = A);
    return e && C.forEach(function(F) {
      return t(p, F);
    }), W && Qt(p, v), S;
  }
  function w(p, h, m, x) {
    var S = er(m);
    if (typeof S != "function") throw Error(k(150));
    if (m = S.call(m), m == null) throw Error(k(151));
    for (var P = S = null, C = h, v = h = 0, A = null, V = m.next(); C !== null && !V.done; v++, V = m.next()) {
      C.index > v ? (A = C, C = null) : A = C.sibling;
      var F = f(p, C, V.value, x);
      if (F === null) {
        C === null && (C = A);
        break;
      }
      e && C && F.alternate === null && t(p, C), h = s(F, h, v), P === null ? S = F : P.sibling = F, P = F, C = A;
    }
    if (V.done) return n(
      p,
      C
    ), W && Qt(p, v), S;
    if (C === null) {
      for (; !V.done; v++, V = m.next()) V = d(p, V.value, x), V !== null && (h = s(V, h, v), P === null ? S = V : P.sibling = V, P = V);
      return W && Qt(p, v), S;
    }
    for (C = r(p, C); !V.done; v++, V = m.next()) V = y(C, p, v, V.value, x), V !== null && (e && V.alternate !== null && C.delete(V.key === null ? v : V.key), h = s(V, h, v), P === null ? S = V : P.sibling = V, P = V);
    return e && C.forEach(function(Z) {
      return t(p, Z);
    }), W && Qt(p, v), S;
  }
  function T(p, h, m, x) {
    if (typeof m == "object" && m !== null && m.type === yn && m.key === null && (m = m.props.children), typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case ai:
          e: {
            for (var S = m.key, P = h; P !== null; ) {
              if (P.key === S) {
                if (S = m.type, S === yn) {
                  if (P.tag === 7) {
                    n(p, P.sibling), h = i(P, m.props.children), h.return = p, p = h;
                    break e;
                  }
                } else if (P.elementType === S || typeof S == "object" && S !== null && S.$$typeof === St && bu(S) === P.type) {
                  n(p, P.sibling), h = i(P, m.props), h.ref = sr(p, P, m), h.return = p, p = h;
                  break e;
                }
                n(p, P);
                break;
              } else t(p, P);
              P = P.sibling;
            }
            m.type === yn ? (h = nn(m.props.children, p.mode, x, m.key), h.return = p, p = h) : (x = Oi(m.type, m.key, m.props, null, p.mode, x), x.ref = sr(p, h, m), x.return = p, p = x);
          }
          return o(p);
        case mn:
          e: {
            for (P = m.key; h !== null; ) {
              if (h.key === P) if (h.tag === 4 && h.stateNode.containerInfo === m.containerInfo && h.stateNode.implementation === m.implementation) {
                n(p, h.sibling), h = i(h, m.children || []), h.return = p, p = h;
                break e;
              } else {
                n(p, h);
                break;
              }
              else t(p, h);
              h = h.sibling;
            }
            h = ho(m, p.mode, x), h.return = p, p = h;
          }
          return o(p);
        case St:
          return P = m._init, T(p, h, P(m._payload), x);
      }
      if (cr(m)) return g(p, h, m, x);
      if (er(m)) return w(p, h, m, x);
      wi(p, m);
    }
    return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m, h !== null && h.tag === 6 ? (n(p, h.sibling), h = i(h, m), h.return = p, p = h) : (n(p, h), h = fo(m, p.mode, x), h.return = p, p = h), o(p)) : n(p, h);
  }
  return T;
}
var $n = Jd(!0), qd = Jd(!1), ns = Bt(null), rs = null, Pn = null, ha = null;
function pa() {
  ha = Pn = rs = null;
}
function ma(e) {
  var t = ns.current;
  U(ns), e._currentValue = t;
}
function ol(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Fn(e, t) {
  rs = e, ha = Pn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Pe = !0), e.firstContext = null);
}
function $e(e) {
  var t = e._currentValue;
  if (ha !== e) if (e = { context: e, memoizedValue: t, next: null }, Pn === null) {
    if (rs === null) throw Error(k(308));
    Pn = e, rs.dependencies = { lanes: 0, firstContext: e };
  } else Pn = Pn.next = e;
  return t;
}
var Jt = null;
function ya(e) {
  Jt === null ? Jt = [e] : Jt.push(e);
}
function bd(e, t, n, r) {
  var i = t.interleaved;
  return i === null ? (n.next = n, ya(t)) : (n.next = i.next, i.next = n), t.interleaved = n, ht(e, r);
}
function ht(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var kt = !1;
function ga(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function eh(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function ct(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Rt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, I & 2) {
    var i = r.pending;
    return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, ht(e, n);
  }
  return i = r.interleaved, i === null ? (t.next = t, ya(r)) : (t.next = i.next, i.next = t), r.interleaved = t, ht(e, n);
}
function Li(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, na(e, n);
  }
}
function ec(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var i = null, s = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var o = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        s === null ? i = s = o : s = s.next = o, n = n.next;
      } while (n !== null);
      s === null ? i = s = t : s = s.next = t;
    } else i = s = t;
    n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: s, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function is(e, t, n, r) {
  var i = e.updateQueue;
  kt = !1;
  var s = i.firstBaseUpdate, o = i.lastBaseUpdate, l = i.shared.pending;
  if (l !== null) {
    i.shared.pending = null;
    var a = l, u = a.next;
    a.next = null, o === null ? s = u : o.next = u, o = a;
    var c = e.alternate;
    c !== null && (c = c.updateQueue, l = c.lastBaseUpdate, l !== o && (l === null ? c.firstBaseUpdate = u : l.next = u, c.lastBaseUpdate = a));
  }
  if (s !== null) {
    var d = i.baseState;
    o = 0, c = u = a = null, l = s;
    do {
      var f = l.lane, y = l.eventTime;
      if ((r & f) === f) {
        c !== null && (c = c.next = {
          eventTime: y,
          lane: 0,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null
        });
        e: {
          var g = e, w = l;
          switch (f = t, y = n, w.tag) {
            case 1:
              if (g = w.payload, typeof g == "function") {
                d = g.call(y, d, f);
                break e;
              }
              d = g;
              break e;
            case 3:
              g.flags = g.flags & -65537 | 128;
            case 0:
              if (g = w.payload, f = typeof g == "function" ? g.call(y, d, f) : g, f == null) break e;
              d = Y({}, d, f);
              break e;
            case 2:
              kt = !0;
          }
        }
        l.callback !== null && l.lane !== 0 && (e.flags |= 64, f = i.effects, f === null ? i.effects = [l] : f.push(l));
      } else y = { eventTime: y, lane: f, tag: l.tag, payload: l.payload, callback: l.callback, next: null }, c === null ? (u = c = y, a = d) : c = c.next = y, o |= f;
      if (l = l.next, l === null) {
        if (l = i.shared.pending, l === null) break;
        f = l, l = f.next, f.next = null, i.lastBaseUpdate = f, i.shared.pending = null;
      }
    } while (!0);
    if (c === null && (a = d), i.baseState = a, i.firstBaseUpdate = u, i.lastBaseUpdate = c, t = i.shared.interleaved, t !== null) {
      i = t;
      do
        o |= i.lane, i = i.next;
      while (i !== t);
    } else s === null && (i.shared.lanes = 0);
    un |= o, e.lanes = o, e.memoizedState = d;
  }
}
function tc(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], i = r.callback;
    if (i !== null) {
      if (r.callback = null, r = n, typeof i != "function") throw Error(k(191, i));
      i.call(r);
    }
  }
}
var ei = {}, rt = Bt(ei), zr = Bt(ei), Br = Bt(ei);
function qt(e) {
  if (e === ei) throw Error(k(174));
  return e;
}
function va(e, t) {
  switch (z(Br, t), z(zr, e), z(rt, ei), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Bo(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Bo(t, e);
  }
  U(rt), z(rt, t);
}
function Wn() {
  U(rt), U(zr), U(Br);
}
function th(e) {
  qt(Br.current);
  var t = qt(rt.current), n = Bo(t, e.type);
  t !== n && (z(zr, e), z(rt, n));
}
function wa(e) {
  zr.current === e && (U(rt), U(zr));
}
var G = Bt(0);
function ss(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var so = [];
function xa() {
  for (var e = 0; e < so.length; e++) so[e]._workInProgressVersionPrimary = null;
  so.length = 0;
}
var Ni = gt.ReactCurrentDispatcher, oo = gt.ReactCurrentBatchConfig, an = 0, X = null, ie = null, le = null, os = !1, xr = !1, Ur = 0, Tg = 0;
function he() {
  throw Error(k(321));
}
function Sa(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!qe(e[n], t[n])) return !1;
  return !0;
}
function ka(e, t, n, r, i, s) {
  if (an = s, X = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ni.current = e === null || e.memoizedState === null ? Mg : Ag, e = n(r, i), xr) {
    s = 0;
    do {
      if (xr = !1, Ur = 0, 25 <= s) throw Error(k(301));
      s += 1, le = ie = null, t.updateQueue = null, Ni.current = Dg, e = n(r, i);
    } while (xr);
  }
  if (Ni.current = ls, t = ie !== null && ie.next !== null, an = 0, le = ie = X = null, os = !1, t) throw Error(k(300));
  return e;
}
function Ta() {
  var e = Ur !== 0;
  return Ur = 0, e;
}
function et() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return le === null ? X.memoizedState = le = e : le = le.next = e, le;
}
function We() {
  if (ie === null) {
    var e = X.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ie.next;
  var t = le === null ? X.memoizedState : le.next;
  if (t !== null) le = t, ie = e;
  else {
    if (e === null) throw Error(k(310));
    ie = e, e = { memoizedState: ie.memoizedState, baseState: ie.baseState, baseQueue: ie.baseQueue, queue: ie.queue, next: null }, le === null ? X.memoizedState = le = e : le = le.next = e;
  }
  return le;
}
function $r(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function lo(e) {
  var t = We(), n = t.queue;
  if (n === null) throw Error(k(311));
  n.lastRenderedReducer = e;
  var r = ie, i = r.baseQueue, s = n.pending;
  if (s !== null) {
    if (i !== null) {
      var o = i.next;
      i.next = s.next, s.next = o;
    }
    r.baseQueue = i = s, n.pending = null;
  }
  if (i !== null) {
    s = i.next, r = r.baseState;
    var l = o = null, a = null, u = s;
    do {
      var c = u.lane;
      if ((an & c) === c) a !== null && (a = a.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var d = {
          lane: c,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        a === null ? (l = a = d, o = r) : a = a.next = d, X.lanes |= c, un |= c;
      }
      u = u.next;
    } while (u !== null && u !== s);
    a === null ? o = r : a.next = l, qe(r, t.memoizedState) || (Pe = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    i = e;
    do
      s = i.lane, X.lanes |= s, un |= s, i = i.next;
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function ao(e) {
  var t = We(), n = t.queue;
  if (n === null) throw Error(k(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, i = n.pending, s = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var o = i = i.next;
    do
      s = e(s, o.action), o = o.next;
    while (o !== i);
    qe(s, t.memoizedState) || (Pe = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
  }
  return [s, r];
}
function nh() {
}
function rh(e, t) {
  var n = X, r = We(), i = t(), s = !qe(r.memoizedState, i);
  if (s && (r.memoizedState = i, Pe = !0), r = r.queue, Pa(oh.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || le !== null && le.memoizedState.tag & 1) {
    if (n.flags |= 2048, Wr(9, sh.bind(null, n, r, i, t), void 0, null), ae === null) throw Error(k(349));
    an & 30 || ih(n, t, i);
  }
  return i;
}
function ih(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = X.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, X.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function sh(e, t, n, r) {
  t.value = n, t.getSnapshot = r, lh(t) && ah(e);
}
function oh(e, t, n) {
  return n(function() {
    lh(t) && ah(e);
  });
}
function lh(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !qe(e, n);
  } catch {
    return !0;
  }
}
function ah(e) {
  var t = ht(e, 1);
  t !== null && Je(t, e, 1, -1);
}
function nc(e) {
  var t = et();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: $r, lastRenderedState: e }, t.queue = e, e = e.dispatch = Eg.bind(null, X, e), [t.memoizedState, e];
}
function Wr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = X.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, X.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function uh() {
  return We().memoizedState;
}
function ji(e, t, n, r) {
  var i = et();
  X.flags |= e, i.memoizedState = Wr(1 | t, n, void 0, r === void 0 ? null : r);
}
function Ms(e, t, n, r) {
  var i = We();
  r = r === void 0 ? null : r;
  var s = void 0;
  if (ie !== null) {
    var o = ie.memoizedState;
    if (s = o.destroy, r !== null && Sa(r, o.deps)) {
      i.memoizedState = Wr(t, n, s, r);
      return;
    }
  }
  X.flags |= e, i.memoizedState = Wr(1 | t, n, s, r);
}
function rc(e, t) {
  return ji(8390656, 8, e, t);
}
function Pa(e, t) {
  return Ms(2048, 8, e, t);
}
function ch(e, t) {
  return Ms(4, 2, e, t);
}
function fh(e, t) {
  return Ms(4, 4, e, t);
}
function dh(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function hh(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Ms(4, 4, dh.bind(null, t, e), n);
}
function Ca() {
}
function ph(e, t) {
  var n = We();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Sa(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function mh(e, t) {
  var n = We();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Sa(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function yh(e, t, n) {
  return an & 21 ? (qe(n, t) || (n = Sd(), X.lanes |= n, un |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Pe = !0), e.memoizedState = n);
}
function Pg(e, t) {
  var n = O;
  O = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = oo.transition;
  oo.transition = {};
  try {
    e(!1), t();
  } finally {
    O = n, oo.transition = r;
  }
}
function gh() {
  return We().memoizedState;
}
function Cg(e, t, n) {
  var r = Nt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, vh(e)) wh(t, n);
  else if (n = bd(e, t, n, r), n !== null) {
    var i = xe();
    Je(n, e, r, i), xh(n, t, r);
  }
}
function Eg(e, t, n) {
  var r = Nt(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (vh(e)) wh(t, i);
  else {
    var s = e.alternate;
    if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
      var o = t.lastRenderedState, l = s(o, n);
      if (i.hasEagerState = !0, i.eagerState = l, qe(l, o)) {
        var a = t.interleaved;
        a === null ? (i.next = i, ya(t)) : (i.next = a.next, a.next = i), t.interleaved = i;
        return;
      }
    } catch {
    } finally {
    }
    n = bd(e, t, i, r), n !== null && (i = xe(), Je(n, e, r, i), xh(n, t, r));
  }
}
function vh(e) {
  var t = e.alternate;
  return e === X || t !== null && t === X;
}
function wh(e, t) {
  xr = os = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function xh(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, na(e, n);
  }
}
var ls = { readContext: $e, useCallback: he, useContext: he, useEffect: he, useImperativeHandle: he, useInsertionEffect: he, useLayoutEffect: he, useMemo: he, useReducer: he, useRef: he, useState: he, useDebugValue: he, useDeferredValue: he, useTransition: he, useMutableSource: he, useSyncExternalStore: he, useId: he, unstable_isNewReconciler: !1 }, Mg = { readContext: $e, useCallback: function(e, t) {
  return et().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: $e, useEffect: rc, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, ji(
    4194308,
    4,
    dh.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return ji(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return ji(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = et();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = et();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Cg.bind(null, X, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = et();
  return e = { current: e }, t.memoizedState = e;
}, useState: nc, useDebugValue: Ca, useDeferredValue: function(e) {
  return et().memoizedState = e;
}, useTransition: function() {
  var e = nc(!1), t = e[0];
  return e = Pg.bind(null, e[1]), et().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = X, i = et();
  if (W) {
    if (n === void 0) throw Error(k(407));
    n = n();
  } else {
    if (n = t(), ae === null) throw Error(k(349));
    an & 30 || ih(r, t, n);
  }
  i.memoizedState = n;
  var s = { value: n, getSnapshot: t };
  return i.queue = s, rc(oh.bind(
    null,
    r,
    s,
    e
  ), [e]), r.flags |= 2048, Wr(9, sh.bind(null, r, s, n, t), void 0, null), n;
}, useId: function() {
  var e = et(), t = ae.identifierPrefix;
  if (W) {
    var n = ut, r = at;
    n = (r & ~(1 << 32 - Ze(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ur++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = Tg++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Ag = {
  readContext: $e,
  useCallback: ph,
  useContext: $e,
  useEffect: Pa,
  useImperativeHandle: hh,
  useInsertionEffect: ch,
  useLayoutEffect: fh,
  useMemo: mh,
  useReducer: lo,
  useRef: uh,
  useState: function() {
    return lo($r);
  },
  useDebugValue: Ca,
  useDeferredValue: function(e) {
    var t = We();
    return yh(t, ie.memoizedState, e);
  },
  useTransition: function() {
    var e = lo($r)[0], t = We().memoizedState;
    return [e, t];
  },
  useMutableSource: nh,
  useSyncExternalStore: rh,
  useId: gh,
  unstable_isNewReconciler: !1
}, Dg = { readContext: $e, useCallback: ph, useContext: $e, useEffect: Pa, useImperativeHandle: hh, useInsertionEffect: ch, useLayoutEffect: fh, useMemo: mh, useReducer: ao, useRef: uh, useState: function() {
  return ao($r);
}, useDebugValue: Ca, useDeferredValue: function(e) {
  var t = We();
  return ie === null ? t.memoizedState = e : yh(t, ie.memoizedState, e);
}, useTransition: function() {
  var e = ao($r)[0], t = We().memoizedState;
  return [e, t];
}, useMutableSource: nh, useSyncExternalStore: rh, useId: gh, unstable_isNewReconciler: !1 };
function Qe(e, t) {
  if (e && e.defaultProps) {
    t = Y({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function ll(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : Y({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var As = { isMounted: function(e) {
  return (e = e._reactInternals) ? dn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = xe(), i = Nt(e), s = ct(r, i);
  s.payload = t, n != null && (s.callback = n), t = Rt(e, s, i), t !== null && (Je(t, e, i, r), Li(t, e, i));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = xe(), i = Nt(e), s = ct(r, i);
  s.tag = 1, s.payload = t, n != null && (s.callback = n), t = Rt(e, s, i), t !== null && (Je(t, e, i, r), Li(t, e, i));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = xe(), r = Nt(e), i = ct(n, r);
  i.tag = 2, t != null && (i.callback = t), t = Rt(e, i, r), t !== null && (Je(t, e, r, n), Li(t, e, r));
} };
function ic(e, t, n, r, i, s, o) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, o) : t.prototype && t.prototype.isPureReactComponent ? !_r(n, r) || !_r(i, s) : !0;
}
function Sh(e, t, n) {
  var r = !1, i = Ft, s = t.contextType;
  return typeof s == "object" && s !== null ? s = $e(s) : (i = Me(t) ? on : ge.current, r = t.contextTypes, s = (r = r != null) ? Bn(e, i) : Ft), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = As, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = s), t;
}
function sc(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && As.enqueueReplaceState(t, t.state, null);
}
function al(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = {}, ga(e);
  var s = t.contextType;
  typeof s == "object" && s !== null ? i.context = $e(s) : (s = Me(t) ? on : ge.current, i.context = Bn(e, s)), i.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (ll(e, t, s, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && As.enqueueReplaceState(i, i.state, null), is(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function Hn(e, t) {
  try {
    var n = "", r = t;
    do
      n += ry(r), r = r.return;
    while (r);
    var i = n;
  } catch (s) {
    i = `
Error generating stack: ` + s.message + `
` + s.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function uo(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function ul(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Vg = typeof WeakMap == "function" ? WeakMap : Map;
function kh(e, t, n) {
  n = ct(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    us || (us = !0, wl = r), ul(e, t);
  }, n;
}
function Th(e, t, n) {
  n = ct(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    n.payload = function() {
      return r(i);
    }, n.callback = function() {
      ul(e, t);
    };
  }
  var s = e.stateNode;
  return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
    ul(e, t), typeof r != "function" && (Lt === null ? Lt = /* @__PURE__ */ new Set([this]) : Lt.add(this));
    var o = t.stack;
    this.componentDidCatch(t.value, { componentStack: o !== null ? o : "" });
  }), n;
}
function oc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Vg();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
  i.has(n) || (i.add(n), e = Hg.bind(null, e, t, n), t.then(e, e));
}
function lc(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function ac(e, t, n, r, i) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = ct(-1, 1), t.tag = 2, Rt(n, t, 1))), n.lanes |= 1), e);
}
var Rg = gt.ReactCurrentOwner, Pe = !1;
function ve(e, t, n, r) {
  t.child = e === null ? qd(t, null, n, r) : $n(t, e.child, n, r);
}
function uc(e, t, n, r, i) {
  n = n.render;
  var s = t.ref;
  return Fn(t, i), r = ka(e, t, n, r, s, i), n = Ta(), e !== null && !Pe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, pt(e, t, i)) : (W && n && ca(t), t.flags |= 1, ve(e, t, r, i), t.child);
}
function cc(e, t, n, r, i) {
  if (e === null) {
    var s = n.type;
    return typeof s == "function" && !Na(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, Ph(e, t, s, r, i)) : (e = Oi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (s = e.child, !(e.lanes & i)) {
    var o = s.memoizedProps;
    if (n = n.compare, n = n !== null ? n : _r, n(o, r) && e.ref === t.ref) return pt(e, t, i);
  }
  return t.flags |= 1, e = jt(s, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Ph(e, t, n, r, i) {
  if (e !== null) {
    var s = e.memoizedProps;
    if (_r(s, r) && e.ref === t.ref) if (Pe = !1, t.pendingProps = r = s, (e.lanes & i) !== 0) e.flags & 131072 && (Pe = !0);
    else return t.lanes = e.lanes, pt(e, t, i);
  }
  return cl(e, t, n, r, i);
}
function Ch(e, t, n) {
  var r = t.pendingProps, i = r.children, s = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, z(En, De), De |= n;
  else {
    if (!(n & 1073741824)) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, z(En, De), De |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : n, z(En, De), De |= r;
  }
  else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, z(En, De), De |= r;
  return ve(e, t, i, n), t.child;
}
function Eh(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function cl(e, t, n, r, i) {
  var s = Me(n) ? on : ge.current;
  return s = Bn(t, s), Fn(t, i), n = ka(e, t, n, r, s, i), r = Ta(), e !== null && !Pe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, pt(e, t, i)) : (W && r && ca(t), t.flags |= 1, ve(e, t, n, i), t.child);
}
function fc(e, t, n, r, i) {
  if (Me(n)) {
    var s = !0;
    bi(t);
  } else s = !1;
  if (Fn(t, i), t.stateNode === null) _i(e, t), Sh(t, n, r), al(t, n, r, i), r = !0;
  else if (e === null) {
    var o = t.stateNode, l = t.memoizedProps;
    o.props = l;
    var a = o.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = $e(u) : (u = Me(n) ? on : ge.current, u = Bn(t, u));
    var c = n.getDerivedStateFromProps, d = typeof c == "function" || typeof o.getSnapshotBeforeUpdate == "function";
    d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (l !== r || a !== u) && sc(t, o, r, u), kt = !1;
    var f = t.memoizedState;
    o.state = f, is(t, r, o, i), a = t.memoizedState, l !== r || f !== a || Ee.current || kt ? (typeof c == "function" && (ll(t, n, c, r), a = t.memoizedState), (l = kt || ic(t, n, l, r, f, a, u)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), o.props = r, o.state = a, o.context = u, r = l) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    o = t.stateNode, eh(e, t), l = t.memoizedProps, u = t.type === t.elementType ? l : Qe(t.type, l), o.props = u, d = t.pendingProps, f = o.context, a = n.contextType, typeof a == "object" && a !== null ? a = $e(a) : (a = Me(n) ? on : ge.current, a = Bn(t, a));
    var y = n.getDerivedStateFromProps;
    (c = typeof y == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (l !== d || f !== a) && sc(t, o, r, a), kt = !1, f = t.memoizedState, o.state = f, is(t, r, o, i);
    var g = t.memoizedState;
    l !== d || f !== g || Ee.current || kt ? (typeof y == "function" && (ll(t, n, y, r), g = t.memoizedState), (u = kt || ic(t, n, u, r, f, g, a) || !1) ? (c || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, g, a), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, g, a)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || l === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = g), o.props = r, o.state = g, o.context = a, r = u) : (typeof o.componentDidUpdate != "function" || l === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return fl(e, t, n, r, s, i);
}
function fl(e, t, n, r, i, s) {
  Eh(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return i && Zu(t, n, !1), pt(e, t, s);
  r = t.stateNode, Rg.current = t;
  var l = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && o ? (t.child = $n(t, e.child, null, s), t.child = $n(t, null, l, s)) : ve(e, t, l, s), t.memoizedState = r.state, i && Zu(t, n, !0), t.child;
}
function Mh(e) {
  var t = e.stateNode;
  t.pendingContext ? Yu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Yu(e, t.context, !1), va(e, t.containerInfo);
}
function dc(e, t, n, r, i) {
  return Un(), da(i), t.flags |= 256, ve(e, t, n, r), t.child;
}
var dl = { dehydrated: null, treeContext: null, retryLane: 0 };
function hl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Ah(e, t, n) {
  var r = t.pendingProps, i = G.current, s = !1, o = (t.flags & 128) !== 0, l;
  if ((l = o) || (l = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), l ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), z(G, i & 1), e === null)
    return sl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (o = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, o = { mode: "hidden", children: o }, !(r & 1) && s !== null ? (s.childLanes = 0, s.pendingProps = o) : s = Rs(o, r, 0, null), e = nn(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = hl(n), t.memoizedState = dl, e) : Ea(t, o));
  if (i = e.memoizedState, i !== null && (l = i.dehydrated, l !== null)) return Lg(e, t, o, r, l, i, n);
  if (s) {
    s = r.fallback, o = t.mode, i = e.child, l = i.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(o & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = jt(i, a), r.subtreeFlags = i.subtreeFlags & 14680064), l !== null ? s = jt(l, s) : (s = nn(s, o, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, o = e.child.memoizedState, o = o === null ? hl(n) : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }, s.memoizedState = o, s.childLanes = e.childLanes & ~n, t.memoizedState = dl, r;
  }
  return s = e.child, e = s.sibling, r = jt(s, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Ea(e, t) {
  return t = Rs({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function xi(e, t, n, r) {
  return r !== null && da(r), $n(t, e.child, null, n), e = Ea(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Lg(e, t, n, r, i, s, o) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = uo(Error(k(422))), xi(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, i = t.mode, r = Rs({ mode: "visible", children: r.children }, i, 0, null), s = nn(s, i, o, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, t.mode & 1 && $n(t, e.child, null, o), t.child.memoizedState = hl(o), t.memoizedState = dl, s);
  if (!(t.mode & 1)) return xi(e, t, o, null);
  if (i.data === "$!") {
    if (r = i.nextSibling && i.nextSibling.dataset, r) var l = r.dgst;
    return r = l, s = Error(k(419)), r = uo(s, r, void 0), xi(e, t, o, r);
  }
  if (l = (o & e.childLanes) !== 0, Pe || l) {
    if (r = ae, r !== null) {
      switch (o & -o) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      i = i & (r.suspendedLanes | o) ? 0 : i, i !== 0 && i !== s.retryLane && (s.retryLane = i, ht(e, i), Je(r, e, i, -1));
    }
    return La(), r = uo(Error(k(421))), xi(e, t, o, r);
  }
  return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Kg.bind(null, e), i._reactRetry = t, null) : (e = s.treeContext, Ve = Vt(i.nextSibling), Re = t, W = !0, Ye = null, e !== null && (Fe[Ie++] = at, Fe[Ie++] = ut, Fe[Ie++] = ln, at = e.id, ut = e.overflow, ln = t), t = Ea(t, r.children), t.flags |= 4096, t);
}
function hc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), ol(e.return, t, n);
}
function co(e, t, n, r, i) {
  var s = e.memoizedState;
  s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = i);
}
function Dh(e, t, n) {
  var r = t.pendingProps, i = r.revealOrder, s = r.tail;
  if (ve(e, t, r.children, n), r = G.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && hc(e, n, t);
      else if (e.tag === 19) hc(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (z(G, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (i) {
    case "forwards":
      for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && ss(e) === null && (i = n), n = n.sibling;
      n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), co(t, !1, i, n, s);
      break;
    case "backwards":
      for (n = null, i = t.child, t.child = null; i !== null; ) {
        if (e = i.alternate, e !== null && ss(e) === null) {
          t.child = i;
          break;
        }
        e = i.sibling, i.sibling = n, n = i, i = e;
      }
      co(t, !0, n, null, s);
      break;
    case "together":
      co(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function _i(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function pt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), un |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(k(153));
  if (t.child !== null) {
    for (e = t.child, n = jt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = jt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Ng(e, t, n) {
  switch (t.tag) {
    case 3:
      Mh(t), Un();
      break;
    case 5:
      th(t);
      break;
    case 1:
      Me(t.type) && bi(t);
      break;
    case 4:
      va(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, i = t.memoizedProps.value;
      z(ns, r._currentValue), r._currentValue = i;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (z(G, G.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Ah(e, t, n) : (z(G, G.current & 1), e = pt(e, t, n), e !== null ? e.sibling : null);
      z(G, G.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Dh(e, t, n);
        t.flags |= 128;
      }
      if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), z(G, G.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Ch(e, t, n);
  }
  return pt(e, t, n);
}
var Vh, pl, Rh, Lh;
Vh = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
pl = function() {
};
Rh = function(e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    e = t.stateNode, qt(rt.current);
    var s = null;
    switch (n) {
      case "input":
        i = Fo(e, i), r = Fo(e, r), s = [];
        break;
      case "select":
        i = Y({}, i, { value: void 0 }), r = Y({}, r, { value: void 0 }), s = [];
        break;
      case "textarea":
        i = zo(e, i), r = zo(e, r), s = [];
        break;
      default:
        typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ji);
    }
    Uo(n, r);
    var o;
    n = null;
    for (u in i) if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null) if (u === "style") {
      var l = i[u];
      for (o in l) l.hasOwnProperty(o) && (n || (n = {}), n[o] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (Ar.hasOwnProperty(u) ? s || (s = []) : (s = s || []).push(u, null));
    for (u in r) {
      var a = r[u];
      if (l = i != null ? i[u] : void 0, r.hasOwnProperty(u) && a !== l && (a != null || l != null)) if (u === "style") if (l) {
        for (o in l) !l.hasOwnProperty(o) || a && a.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
        for (o in a) a.hasOwnProperty(o) && l[o] !== a[o] && (n || (n = {}), n[o] = a[o]);
      } else n || (s || (s = []), s.push(
        u,
        n
      )), n = a;
      else u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, l = l ? l.__html : void 0, a != null && l !== a && (s = s || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (s = s || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (Ar.hasOwnProperty(u) ? (a != null && u === "onScroll" && B("scroll", e), s || l === a || (s = [])) : (s = s || []).push(u, a));
    }
    n && (s = s || []).push("style", n);
    var u = s;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Lh = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function or(e, t) {
  if (!W) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function pe(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
  else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function jg(e, t, n) {
  var r = t.pendingProps;
  switch (fa(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return pe(t), null;
    case 1:
      return Me(t.type) && qi(), pe(t), null;
    case 3:
      return r = t.stateNode, Wn(), U(Ee), U(ge), xa(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (vi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ye !== null && (kl(Ye), Ye = null))), pl(e, t), pe(t), null;
    case 5:
      wa(t);
      var i = qt(Br.current);
      if (n = t.type, e !== null && t.stateNode != null) Rh(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(k(166));
          return pe(t), null;
        }
        if (e = qt(rt.current), vi(t)) {
          r = t.stateNode, n = t.type;
          var s = t.memoizedProps;
          switch (r[tt] = t, r[Or] = s, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              B("cancel", r), B("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              B("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < dr.length; i++) B(dr[i], r);
              break;
            case "source":
              B("error", r);
              break;
            case "img":
            case "image":
            case "link":
              B(
                "error",
                r
              ), B("load", r);
              break;
            case "details":
              B("toggle", r);
              break;
            case "input":
              ku(r, s), B("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!s.multiple }, B("invalid", r);
              break;
            case "textarea":
              Pu(r, s), B("invalid", r);
          }
          Uo(n, s), i = null;
          for (var o in s) if (s.hasOwnProperty(o)) {
            var l = s[o];
            o === "children" ? typeof l == "string" ? r.textContent !== l && (s.suppressHydrationWarning !== !0 && gi(r.textContent, l, e), i = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (s.suppressHydrationWarning !== !0 && gi(
              r.textContent,
              l,
              e
            ), i = ["children", "" + l]) : Ar.hasOwnProperty(o) && l != null && o === "onScroll" && B("scroll", r);
          }
          switch (n) {
            case "input":
              ui(r), Tu(r, s, !0);
              break;
            case "textarea":
              ui(r), Cu(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof s.onClick == "function" && (r.onclick = Ji);
          }
          r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          o = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = od(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, { is: r.is }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[tt] = t, e[Or] = r, Vh(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (o = $o(n, r), n) {
              case "dialog":
                B("cancel", e), B("close", e), i = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                B("load", e), i = r;
                break;
              case "video":
              case "audio":
                for (i = 0; i < dr.length; i++) B(dr[i], e);
                i = r;
                break;
              case "source":
                B("error", e), i = r;
                break;
              case "img":
              case "image":
              case "link":
                B(
                  "error",
                  e
                ), B("load", e), i = r;
                break;
              case "details":
                B("toggle", e), i = r;
                break;
              case "input":
                ku(e, r), i = Fo(e, r), B("invalid", e);
                break;
              case "option":
                i = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, i = Y({}, r, { value: void 0 }), B("invalid", e);
                break;
              case "textarea":
                Pu(e, r), i = zo(e, r), B("invalid", e);
                break;
              default:
                i = r;
            }
            Uo(n, i), l = i;
            for (s in l) if (l.hasOwnProperty(s)) {
              var a = l[s];
              s === "style" ? ud(e, a) : s === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && ld(e, a)) : s === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && Dr(e, a) : typeof a == "number" && Dr(e, "" + a) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (Ar.hasOwnProperty(s) ? a != null && s === "onScroll" && B("scroll", e) : a != null && Zl(e, s, a, o));
            }
            switch (n) {
              case "input":
                ui(e), Tu(e, r, !1);
                break;
              case "textarea":
                ui(e), Cu(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + _t(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, s = r.value, s != null ? Ln(e, !!r.multiple, s, !1) : r.defaultValue != null && Ln(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = Ji);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return pe(t), null;
    case 6:
      if (e && t.stateNode != null) Lh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(k(166));
        if (n = qt(Br.current), qt(rt.current), vi(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[tt] = t, (s = r.nodeValue !== n) && (e = Re, e !== null)) switch (e.tag) {
            case 3:
              gi(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && gi(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          s && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[tt] = t, t.stateNode = r;
      }
      return pe(t), null;
    case 13:
      if (U(G), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (W && Ve !== null && t.mode & 1 && !(t.flags & 128)) Zd(), Un(), t.flags |= 98560, s = !1;
        else if (s = vi(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!s) throw Error(k(318));
            if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(k(317));
            s[tt] = t;
          } else Un(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          pe(t), s = !1;
        } else Ye !== null && (kl(Ye), Ye = null), s = !0;
        if (!s) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || G.current & 1 ? se === 0 && (se = 3) : La())), t.updateQueue !== null && (t.flags |= 4), pe(t), null);
    case 4:
      return Wn(), pl(e, t), e === null && Fr(t.stateNode.containerInfo), pe(t), null;
    case 10:
      return ma(t.type._context), pe(t), null;
    case 17:
      return Me(t.type) && qi(), pe(t), null;
    case 19:
      if (U(G), s = t.memoizedState, s === null) return pe(t), null;
      if (r = (t.flags & 128) !== 0, o = s.rendering, o === null) if (r) or(s, !1);
      else {
        if (se !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (o = ss(e), o !== null) {
            for (t.flags |= 128, or(s, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) s = n, e = r, s.flags &= 14680066, o = s.alternate, o === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = o.childLanes, s.lanes = o.lanes, s.child = o.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = o.memoizedProps, s.memoizedState = o.memoizedState, s.updateQueue = o.updateQueue, s.type = o.type, e = o.dependencies, s.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return z(G, G.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        s.tail !== null && ee() > Kn && (t.flags |= 128, r = !0, or(s, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = ss(o), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), or(s, !0), s.tail === null && s.tailMode === "hidden" && !o.alternate && !W) return pe(t), null;
        } else 2 * ee() - s.renderingStartTime > Kn && n !== 1073741824 && (t.flags |= 128, r = !0, or(s, !1), t.lanes = 4194304);
        s.isBackwards ? (o.sibling = t.child, t.child = o) : (n = s.last, n !== null ? n.sibling = o : t.child = o, s.last = o);
      }
      return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = ee(), t.sibling = null, n = G.current, z(G, r ? n & 1 | 2 : n & 1), t) : (pe(t), null);
    case 22:
    case 23:
      return Ra(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? De & 1073741824 && (pe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : pe(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(k(156, t.tag));
}
function _g(e, t) {
  switch (fa(t), t.tag) {
    case 1:
      return Me(t.type) && qi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Wn(), U(Ee), U(ge), xa(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return wa(t), null;
    case 13:
      if (U(G), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(k(340));
        Un();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return U(G), null;
    case 4:
      return Wn(), null;
    case 10:
      return ma(t.type._context), null;
    case 22:
    case 23:
      return Ra(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Si = !1, me = !1, Fg = typeof WeakSet == "function" ? WeakSet : Set, D = null;
function Cn(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    q(e, t, r);
  }
  else n.current = null;
}
function ml(e, t, n) {
  try {
    n();
  } catch (r) {
    q(e, t, r);
  }
}
var pc = !1;
function Ig(e, t) {
  if (qo = Xi, e = Id(), ua(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var i = r.anchorOffset, s = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, s.nodeType;
        } catch {
          n = null;
          break e;
        }
        var o = 0, l = -1, a = -1, u = 0, c = 0, d = e, f = null;
        t: for (; ; ) {
          for (var y; d !== n || i !== 0 && d.nodeType !== 3 || (l = o + i), d !== s || r !== 0 && d.nodeType !== 3 || (a = o + r), d.nodeType === 3 && (o += d.nodeValue.length), (y = d.firstChild) !== null; )
            f = d, d = y;
          for (; ; ) {
            if (d === e) break t;
            if (f === n && ++u === i && (l = o), f === s && ++c === r && (a = o), (y = d.nextSibling) !== null) break;
            d = f, f = d.parentNode;
          }
          d = y;
        }
        n = l === -1 || a === -1 ? null : { start: l, end: a };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (bo = { focusedElem: e, selectionRange: n }, Xi = !1, D = t; D !== null; ) if (t = D, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, D = e;
  else for (; D !== null; ) {
    t = D;
    try {
      var g = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (g !== null) {
            var w = g.memoizedProps, T = g.memoizedState, p = t.stateNode, h = p.getSnapshotBeforeUpdate(t.elementType === t.type ? w : Qe(t.type, w), T);
            p.__reactInternalSnapshotBeforeUpdate = h;
          }
          break;
        case 3:
          var m = t.stateNode.containerInfo;
          m.nodeType === 1 ? m.textContent = "" : m.nodeType === 9 && m.documentElement && m.removeChild(m.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(k(163));
      }
    } catch (x) {
      q(t, t.return, x);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, D = e;
      break;
    }
    D = t.return;
  }
  return g = pc, pc = !1, g;
}
function Sr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var i = r = r.next;
    do {
      if ((i.tag & e) === e) {
        var s = i.destroy;
        i.destroy = void 0, s !== void 0 && ml(t, n, s);
      }
      i = i.next;
    } while (i !== r);
  }
}
function Ds(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function yl(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Nh(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Nh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[tt], delete t[Or], delete t[nl], delete t[wg], delete t[xg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function jh(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function mc(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || jh(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function gl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ji));
  else if (r !== 4 && (e = e.child, e !== null)) for (gl(e, t, n), e = e.sibling; e !== null; ) gl(e, t, n), e = e.sibling;
}
function vl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (vl(e, t, n), e = e.sibling; e !== null; ) vl(e, t, n), e = e.sibling;
}
var ue = null, Xe = !1;
function wt(e, t, n) {
  for (n = n.child; n !== null; ) _h(e, t, n), n = n.sibling;
}
function _h(e, t, n) {
  if (nt && typeof nt.onCommitFiberUnmount == "function") try {
    nt.onCommitFiberUnmount(Ss, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      me || Cn(n, t);
    case 6:
      var r = ue, i = Xe;
      ue = null, wt(e, t, n), ue = r, Xe = i, ue !== null && (Xe ? (e = ue, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ue.removeChild(n.stateNode));
      break;
    case 18:
      ue !== null && (Xe ? (e = ue, n = n.stateNode, e.nodeType === 8 ? ro(e.parentNode, n) : e.nodeType === 1 && ro(e, n), Nr(e)) : ro(ue, n.stateNode));
      break;
    case 4:
      r = ue, i = Xe, ue = n.stateNode.containerInfo, Xe = !0, wt(e, t, n), ue = r, Xe = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!me && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        i = r = r.next;
        do {
          var s = i, o = s.destroy;
          s = s.tag, o !== void 0 && (s & 2 || s & 4) && ml(n, t, o), i = i.next;
        } while (i !== r);
      }
      wt(e, t, n);
      break;
    case 1:
      if (!me && (Cn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (l) {
        q(n, t, l);
      }
      wt(e, t, n);
      break;
    case 21:
      wt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (me = (r = me) || n.memoizedState !== null, wt(e, t, n), me = r) : wt(e, t, n);
      break;
    default:
      wt(e, t, n);
  }
}
function yc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Fg()), t.forEach(function(r) {
      var i = Gg.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(i, i));
    });
  }
}
function He(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var i = n[r];
    try {
      var s = e, o = t, l = o;
      e: for (; l !== null; ) {
        switch (l.tag) {
          case 5:
            ue = l.stateNode, Xe = !1;
            break e;
          case 3:
            ue = l.stateNode.containerInfo, Xe = !0;
            break e;
          case 4:
            ue = l.stateNode.containerInfo, Xe = !0;
            break e;
        }
        l = l.return;
      }
      if (ue === null) throw Error(k(160));
      _h(s, o, i), ue = null, Xe = !1;
      var a = i.alternate;
      a !== null && (a.return = null), i.return = null;
    } catch (u) {
      q(i, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Fh(t, e), t = t.sibling;
}
function Fh(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (He(t, e), be(e), r & 4) {
        try {
          Sr(3, e, e.return), Ds(3, e);
        } catch (w) {
          q(e, e.return, w);
        }
        try {
          Sr(5, e, e.return);
        } catch (w) {
          q(e, e.return, w);
        }
      }
      break;
    case 1:
      He(t, e), be(e), r & 512 && n !== null && Cn(n, n.return);
      break;
    case 5:
      if (He(t, e), be(e), r & 512 && n !== null && Cn(n, n.return), e.flags & 32) {
        var i = e.stateNode;
        try {
          Dr(i, "");
        } catch (w) {
          q(e, e.return, w);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var s = e.memoizedProps, o = n !== null ? n.memoizedProps : s, l = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          l === "input" && s.type === "radio" && s.name != null && id(i, s), $o(l, o);
          var u = $o(l, s);
          for (o = 0; o < a.length; o += 2) {
            var c = a[o], d = a[o + 1];
            c === "style" ? ud(i, d) : c === "dangerouslySetInnerHTML" ? ld(i, d) : c === "children" ? Dr(i, d) : Zl(i, c, d, u);
          }
          switch (l) {
            case "input":
              Io(i, s);
              break;
            case "textarea":
              sd(i, s);
              break;
            case "select":
              var f = i._wrapperState.wasMultiple;
              i._wrapperState.wasMultiple = !!s.multiple;
              var y = s.value;
              y != null ? Ln(i, !!s.multiple, y, !1) : f !== !!s.multiple && (s.defaultValue != null ? Ln(
                i,
                !!s.multiple,
                s.defaultValue,
                !0
              ) : Ln(i, !!s.multiple, s.multiple ? [] : "", !1));
          }
          i[Or] = s;
        } catch (w) {
          q(e, e.return, w);
        }
      }
      break;
    case 6:
      if (He(t, e), be(e), r & 4) {
        if (e.stateNode === null) throw Error(k(162));
        i = e.stateNode, s = e.memoizedProps;
        try {
          i.nodeValue = s;
        } catch (w) {
          q(e, e.return, w);
        }
      }
      break;
    case 3:
      if (He(t, e), be(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Nr(t.containerInfo);
      } catch (w) {
        q(e, e.return, w);
      }
      break;
    case 4:
      He(t, e), be(e);
      break;
    case 13:
      He(t, e), be(e), i = e.child, i.flags & 8192 && (s = i.memoizedState !== null, i.stateNode.isHidden = s, !s || i.alternate !== null && i.alternate.memoizedState !== null || (Da = ee())), r & 4 && yc(e);
      break;
    case 22:
      if (c = n !== null && n.memoizedState !== null, e.mode & 1 ? (me = (u = me) || c, He(t, e), me = u) : He(t, e), be(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !c && e.mode & 1) for (D = e, c = e.child; c !== null; ) {
          for (d = D = c; D !== null; ) {
            switch (f = D, y = f.child, f.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Sr(4, f, f.return);
                break;
              case 1:
                Cn(f, f.return);
                var g = f.stateNode;
                if (typeof g.componentWillUnmount == "function") {
                  r = f, n = f.return;
                  try {
                    t = r, g.props = t.memoizedProps, g.state = t.memoizedState, g.componentWillUnmount();
                  } catch (w) {
                    q(r, n, w);
                  }
                }
                break;
              case 5:
                Cn(f, f.return);
                break;
              case 22:
                if (f.memoizedState !== null) {
                  vc(d);
                  continue;
                }
            }
            y !== null ? (y.return = f, D = y) : vc(d);
          }
          c = c.sibling;
        }
        e: for (c = null, d = e; ; ) {
          if (d.tag === 5) {
            if (c === null) {
              c = d;
              try {
                i = d.stateNode, u ? (s = i.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (l = d.stateNode, a = d.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null, l.style.display = ad("display", o));
              } catch (w) {
                q(e, e.return, w);
              }
            }
          } else if (d.tag === 6) {
            if (c === null) try {
              d.stateNode.nodeValue = u ? "" : d.memoizedProps;
            } catch (w) {
              q(e, e.return, w);
            }
          } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
            d.child.return = d, d = d.child;
            continue;
          }
          if (d === e) break e;
          for (; d.sibling === null; ) {
            if (d.return === null || d.return === e) break e;
            c === d && (c = null), d = d.return;
          }
          c === d && (c = null), d.sibling.return = d.return, d = d.sibling;
        }
      }
      break;
    case 19:
      He(t, e), be(e), r & 4 && yc(e);
      break;
    case 21:
      break;
    default:
      He(
        t,
        e
      ), be(e);
  }
}
function be(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (jh(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(k(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (Dr(i, ""), r.flags &= -33);
          var s = mc(e);
          vl(e, s, i);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo, l = mc(e);
          gl(e, l, o);
          break;
        default:
          throw Error(k(161));
      }
    } catch (a) {
      q(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Og(e, t, n) {
  D = e, Ih(e);
}
function Ih(e, t, n) {
  for (var r = (e.mode & 1) !== 0; D !== null; ) {
    var i = D, s = i.child;
    if (i.tag === 22 && r) {
      var o = i.memoizedState !== null || Si;
      if (!o) {
        var l = i.alternate, a = l !== null && l.memoizedState !== null || me;
        l = Si;
        var u = me;
        if (Si = o, (me = a) && !u) for (D = i; D !== null; ) o = D, a = o.child, o.tag === 22 && o.memoizedState !== null ? wc(i) : a !== null ? (a.return = o, D = a) : wc(i);
        for (; s !== null; ) D = s, Ih(s), s = s.sibling;
        D = i, Si = l, me = u;
      }
      gc(e);
    } else i.subtreeFlags & 8772 && s !== null ? (s.return = i, D = s) : gc(e);
  }
}
function gc(e) {
  for (; D !== null; ) {
    var t = D;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            me || Ds(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !me) if (n === null) r.componentDidMount();
            else {
              var i = t.elementType === t.type ? n.memoizedProps : Qe(t.type, n.memoizedProps);
              r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var s = t.updateQueue;
            s !== null && tc(t, s, r);
            break;
          case 3:
            var o = t.updateQueue;
            if (o !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              tc(t, o, n);
            }
            break;
          case 5:
            var l = t.stateNode;
            if (n === null && t.flags & 4) {
              n = l;
              var a = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a.autoFocus && n.focus();
                  break;
                case "img":
                  a.src && (n.src = a.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var u = t.alternate;
              if (u !== null) {
                var c = u.memoizedState;
                if (c !== null) {
                  var d = c.dehydrated;
                  d !== null && Nr(d);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(k(163));
        }
        me || t.flags & 512 && yl(t);
      } catch (f) {
        q(t, t.return, f);
      }
    }
    if (t === e) {
      D = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, D = n;
      break;
    }
    D = t.return;
  }
}
function vc(e) {
  for (; D !== null; ) {
    var t = D;
    if (t === e) {
      D = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, D = n;
      break;
    }
    D = t.return;
  }
}
function wc(e) {
  for (; D !== null; ) {
    var t = D;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Ds(4, t);
          } catch (a) {
            q(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              q(t, i, a);
            }
          }
          var s = t.return;
          try {
            yl(t);
          } catch (a) {
            q(t, s, a);
          }
          break;
        case 5:
          var o = t.return;
          try {
            yl(t);
          } catch (a) {
            q(t, o, a);
          }
      }
    } catch (a) {
      q(t, t.return, a);
    }
    if (t === e) {
      D = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      l.return = t.return, D = l;
      break;
    }
    D = t.return;
  }
}
var zg = Math.ceil, as = gt.ReactCurrentDispatcher, Ma = gt.ReactCurrentOwner, Be = gt.ReactCurrentBatchConfig, I = 0, ae = null, ne = null, fe = 0, De = 0, En = Bt(0), se = 0, Hr = null, un = 0, Vs = 0, Aa = 0, kr = null, Te = null, Da = 0, Kn = 1 / 0, ot = null, us = !1, wl = null, Lt = null, ki = !1, Et = null, cs = 0, Tr = 0, xl = null, Fi = -1, Ii = 0;
function xe() {
  return I & 6 ? ee() : Fi !== -1 ? Fi : Fi = ee();
}
function Nt(e) {
  return e.mode & 1 ? I & 2 && fe !== 0 ? fe & -fe : kg.transition !== null ? (Ii === 0 && (Ii = Sd()), Ii) : (e = O, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ad(e.type)), e) : 1;
}
function Je(e, t, n, r) {
  if (50 < Tr) throw Tr = 0, xl = null, Error(k(185));
  Jr(e, n, r), (!(I & 2) || e !== ae) && (e === ae && (!(I & 2) && (Vs |= n), se === 4 && Pt(e, fe)), Ae(e, r), n === 1 && I === 0 && !(t.mode & 1) && (Kn = ee() + 500, Es && Ut()));
}
function Ae(e, t) {
  var n = e.callbackNode;
  ky(e, t);
  var r = Qi(e, e === ae ? fe : 0);
  if (r === 0) n !== null && Au(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Au(n), t === 1) e.tag === 0 ? Sg(xc.bind(null, e)) : Qd(xc.bind(null, e)), gg(function() {
      !(I & 6) && Ut();
    }), n = null;
    else {
      switch (kd(r)) {
        case 1:
          n = ta;
          break;
        case 4:
          n = wd;
          break;
        case 16:
          n = Gi;
          break;
        case 536870912:
          n = xd;
          break;
        default:
          n = Gi;
      }
      n = Kh(n, Oh.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Oh(e, t) {
  if (Fi = -1, Ii = 0, I & 6) throw Error(k(327));
  var n = e.callbackNode;
  if (In() && e.callbackNode !== n) return null;
  var r = Qi(e, e === ae ? fe : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = fs(e, r);
  else {
    t = r;
    var i = I;
    I |= 2;
    var s = Bh();
    (ae !== e || fe !== t) && (ot = null, Kn = ee() + 500, tn(e, t));
    do
      try {
        $g();
        break;
      } catch (l) {
        zh(e, l);
      }
    while (!0);
    pa(), as.current = s, I = i, ne !== null ? t = 0 : (ae = null, fe = 0, t = se);
  }
  if (t !== 0) {
    if (t === 2 && (i = Qo(e), i !== 0 && (r = i, t = Sl(e, i))), t === 1) throw n = Hr, tn(e, 0), Pt(e, r), Ae(e, ee()), n;
    if (t === 6) Pt(e, r);
    else {
      if (i = e.current.alternate, !(r & 30) && !Bg(i) && (t = fs(e, r), t === 2 && (s = Qo(e), s !== 0 && (r = s, t = Sl(e, s))), t === 1)) throw n = Hr, tn(e, 0), Pt(e, r), Ae(e, ee()), n;
      switch (e.finishedWork = i, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(k(345));
        case 2:
          Xt(e, Te, ot);
          break;
        case 3:
          if (Pt(e, r), (r & 130023424) === r && (t = Da + 500 - ee(), 10 < t)) {
            if (Qi(e, 0) !== 0) break;
            if (i = e.suspendedLanes, (i & r) !== r) {
              xe(), e.pingedLanes |= e.suspendedLanes & i;
              break;
            }
            e.timeoutHandle = tl(Xt.bind(null, e, Te, ot), t);
            break;
          }
          Xt(e, Te, ot);
          break;
        case 4:
          if (Pt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var o = 31 - Ze(r);
            s = 1 << o, o = t[o], o > i && (i = o), r &= ~s;
          }
          if (r = i, r = ee() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * zg(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = tl(Xt.bind(null, e, Te, ot), r);
            break;
          }
          Xt(e, Te, ot);
          break;
        case 5:
          Xt(e, Te, ot);
          break;
        default:
          throw Error(k(329));
      }
    }
  }
  return Ae(e, ee()), e.callbackNode === n ? Oh.bind(null, e) : null;
}
function Sl(e, t) {
  var n = kr;
  return e.current.memoizedState.isDehydrated && (tn(e, t).flags |= 256), e = fs(e, t), e !== 2 && (t = Te, Te = n, t !== null && kl(t)), e;
}
function kl(e) {
  Te === null ? Te = e : Te.push.apply(Te, e);
}
function Bg(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var i = n[r], s = i.getSnapshot;
        i = i.value;
        try {
          if (!qe(s(), i)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function Pt(e, t) {
  for (t &= ~Aa, t &= ~Vs, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - Ze(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function xc(e) {
  if (I & 6) throw Error(k(327));
  In();
  var t = Qi(e, 0);
  if (!(t & 1)) return Ae(e, ee()), null;
  var n = fs(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Qo(e);
    r !== 0 && (t = r, n = Sl(e, r));
  }
  if (n === 1) throw n = Hr, tn(e, 0), Pt(e, t), Ae(e, ee()), n;
  if (n === 6) throw Error(k(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Xt(e, Te, ot), Ae(e, ee()), null;
}
function Va(e, t) {
  var n = I;
  I |= 1;
  try {
    return e(t);
  } finally {
    I = n, I === 0 && (Kn = ee() + 500, Es && Ut());
  }
}
function cn(e) {
  Et !== null && Et.tag === 0 && !(I & 6) && In();
  var t = I;
  I |= 1;
  var n = Be.transition, r = O;
  try {
    if (Be.transition = null, O = 1, e) return e();
  } finally {
    O = r, Be.transition = n, I = t, !(I & 6) && Ut();
  }
}
function Ra() {
  De = En.current, U(En);
}
function tn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, yg(n)), ne !== null) for (n = ne.return; n !== null; ) {
    var r = n;
    switch (fa(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && qi();
        break;
      case 3:
        Wn(), U(Ee), U(ge), xa();
        break;
      case 5:
        wa(r);
        break;
      case 4:
        Wn();
        break;
      case 13:
        U(G);
        break;
      case 19:
        U(G);
        break;
      case 10:
        ma(r.type._context);
        break;
      case 22:
      case 23:
        Ra();
    }
    n = n.return;
  }
  if (ae = e, ne = e = jt(e.current, null), fe = De = t, se = 0, Hr = null, Aa = Vs = un = 0, Te = kr = null, Jt !== null) {
    for (t = 0; t < Jt.length; t++) if (n = Jt[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var i = r.next, s = n.pending;
      if (s !== null) {
        var o = s.next;
        s.next = i, r.next = o;
      }
      n.pending = r;
    }
    Jt = null;
  }
  return e;
}
function zh(e, t) {
  do {
    var n = ne;
    try {
      if (pa(), Ni.current = ls, os) {
        for (var r = X.memoizedState; r !== null; ) {
          var i = r.queue;
          i !== null && (i.pending = null), r = r.next;
        }
        os = !1;
      }
      if (an = 0, le = ie = X = null, xr = !1, Ur = 0, Ma.current = null, n === null || n.return === null) {
        se = 1, Hr = t, ne = null;
        break;
      }
      e: {
        var s = e, o = n.return, l = n, a = t;
        if (t = fe, l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          var u = a, c = l, d = c.tag;
          if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var f = c.alternate;
            f ? (c.updateQueue = f.updateQueue, c.memoizedState = f.memoizedState, c.lanes = f.lanes) : (c.updateQueue = null, c.memoizedState = null);
          }
          var y = lc(o);
          if (y !== null) {
            y.flags &= -257, ac(y, o, l, s, t), y.mode & 1 && oc(s, u, t), t = y, a = u;
            var g = t.updateQueue;
            if (g === null) {
              var w = /* @__PURE__ */ new Set();
              w.add(a), t.updateQueue = w;
            } else g.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              oc(s, u, t), La();
              break e;
            }
            a = Error(k(426));
          }
        } else if (W && l.mode & 1) {
          var T = lc(o);
          if (T !== null) {
            !(T.flags & 65536) && (T.flags |= 256), ac(T, o, l, s, t), da(Hn(a, l));
            break e;
          }
        }
        s = a = Hn(a, l), se !== 4 && (se = 2), kr === null ? kr = [s] : kr.push(s), s = o;
        do {
          switch (s.tag) {
            case 3:
              s.flags |= 65536, t &= -t, s.lanes |= t;
              var p = kh(s, a, t);
              ec(s, p);
              break e;
            case 1:
              l = a;
              var h = s.type, m = s.stateNode;
              if (!(s.flags & 128) && (typeof h.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (Lt === null || !Lt.has(m)))) {
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var x = Th(s, l, t);
                ec(s, x);
                break e;
              }
          }
          s = s.return;
        } while (s !== null);
      }
      $h(n);
    } catch (S) {
      t = S, ne === n && n !== null && (ne = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Bh() {
  var e = as.current;
  return as.current = ls, e === null ? ls : e;
}
function La() {
  (se === 0 || se === 3 || se === 2) && (se = 4), ae === null || !(un & 268435455) && !(Vs & 268435455) || Pt(ae, fe);
}
function fs(e, t) {
  var n = I;
  I |= 2;
  var r = Bh();
  (ae !== e || fe !== t) && (ot = null, tn(e, t));
  do
    try {
      Ug();
      break;
    } catch (i) {
      zh(e, i);
    }
  while (!0);
  if (pa(), I = n, as.current = r, ne !== null) throw Error(k(261));
  return ae = null, fe = 0, se;
}
function Ug() {
  for (; ne !== null; ) Uh(ne);
}
function $g() {
  for (; ne !== null && !hy(); ) Uh(ne);
}
function Uh(e) {
  var t = Hh(e.alternate, e, De);
  e.memoizedProps = e.pendingProps, t === null ? $h(e) : ne = t, Ma.current = null;
}
function $h(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = _g(n, t), n !== null) {
        n.flags &= 32767, ne = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        se = 6, ne = null;
        return;
      }
    } else if (n = jg(n, t, De), n !== null) {
      ne = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ne = t;
      return;
    }
    ne = t = e;
  } while (t !== null);
  se === 0 && (se = 5);
}
function Xt(e, t, n) {
  var r = O, i = Be.transition;
  try {
    Be.transition = null, O = 1, Wg(e, t, n, r);
  } finally {
    Be.transition = i, O = r;
  }
  return null;
}
function Wg(e, t, n, r) {
  do
    In();
  while (Et !== null);
  if (I & 6) throw Error(k(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(k(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var s = n.lanes | n.childLanes;
  if (Ty(e, s), e === ae && (ne = ae = null, fe = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ki || (ki = !0, Kh(Gi, function() {
    return In(), null;
  })), s = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || s) {
    s = Be.transition, Be.transition = null;
    var o = O;
    O = 1;
    var l = I;
    I |= 4, Ma.current = null, Ig(e, n), Fh(n, e), ug(bo), Xi = !!qo, bo = qo = null, e.current = n, Og(n), py(), I = l, O = o, Be.transition = s;
  } else e.current = n;
  if (ki && (ki = !1, Et = e, cs = i), s = e.pendingLanes, s === 0 && (Lt = null), gy(n.stateNode), Ae(e, ee()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
  if (us) throw us = !1, e = wl, wl = null, e;
  return cs & 1 && e.tag !== 0 && In(), s = e.pendingLanes, s & 1 ? e === xl ? Tr++ : (Tr = 0, xl = e) : Tr = 0, Ut(), null;
}
function In() {
  if (Et !== null) {
    var e = kd(cs), t = Be.transition, n = O;
    try {
      if (Be.transition = null, O = 16 > e ? 16 : e, Et === null) var r = !1;
      else {
        if (e = Et, Et = null, cs = 0, I & 6) throw Error(k(331));
        var i = I;
        for (I |= 4, D = e.current; D !== null; ) {
          var s = D, o = s.child;
          if (D.flags & 16) {
            var l = s.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var u = l[a];
                for (D = u; D !== null; ) {
                  var c = D;
                  switch (c.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Sr(8, c, s);
                  }
                  var d = c.child;
                  if (d !== null) d.return = c, D = d;
                  else for (; D !== null; ) {
                    c = D;
                    var f = c.sibling, y = c.return;
                    if (Nh(c), c === u) {
                      D = null;
                      break;
                    }
                    if (f !== null) {
                      f.return = y, D = f;
                      break;
                    }
                    D = y;
                  }
                }
              }
              var g = s.alternate;
              if (g !== null) {
                var w = g.child;
                if (w !== null) {
                  g.child = null;
                  do {
                    var T = w.sibling;
                    w.sibling = null, w = T;
                  } while (w !== null);
                }
              }
              D = s;
            }
          }
          if (s.subtreeFlags & 2064 && o !== null) o.return = s, D = o;
          else e: for (; D !== null; ) {
            if (s = D, s.flags & 2048) switch (s.tag) {
              case 0:
              case 11:
              case 15:
                Sr(9, s, s.return);
            }
            var p = s.sibling;
            if (p !== null) {
              p.return = s.return, D = p;
              break e;
            }
            D = s.return;
          }
        }
        var h = e.current;
        for (D = h; D !== null; ) {
          o = D;
          var m = o.child;
          if (o.subtreeFlags & 2064 && m !== null) m.return = o, D = m;
          else e: for (o = h; D !== null; ) {
            if (l = D, l.flags & 2048) try {
              switch (l.tag) {
                case 0:
                case 11:
                case 15:
                  Ds(9, l);
              }
            } catch (S) {
              q(l, l.return, S);
            }
            if (l === o) {
              D = null;
              break e;
            }
            var x = l.sibling;
            if (x !== null) {
              x.return = l.return, D = x;
              break e;
            }
            D = l.return;
          }
        }
        if (I = i, Ut(), nt && typeof nt.onPostCommitFiberRoot == "function") try {
          nt.onPostCommitFiberRoot(Ss, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      O = n, Be.transition = t;
    }
  }
  return !1;
}
function Sc(e, t, n) {
  t = Hn(n, t), t = kh(e, t, 1), e = Rt(e, t, 1), t = xe(), e !== null && (Jr(e, 1, t), Ae(e, t));
}
function q(e, t, n) {
  if (e.tag === 3) Sc(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Sc(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Lt === null || !Lt.has(r))) {
        e = Hn(n, e), e = Th(t, e, 1), t = Rt(t, e, 1), e = xe(), t !== null && (Jr(t, 1, e), Ae(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Hg(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = xe(), e.pingedLanes |= e.suspendedLanes & n, ae === e && (fe & n) === n && (se === 4 || se === 3 && (fe & 130023424) === fe && 500 > ee() - Da ? tn(e, 0) : Aa |= n), Ae(e, t);
}
function Wh(e, t) {
  t === 0 && (e.mode & 1 ? (t = di, di <<= 1, !(di & 130023424) && (di = 4194304)) : t = 1);
  var n = xe();
  e = ht(e, t), e !== null && (Jr(e, t, n), Ae(e, n));
}
function Kg(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Wh(e, n);
}
function Gg(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(k(314));
  }
  r !== null && r.delete(t), Wh(e, n);
}
var Hh;
Hh = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ee.current) Pe = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Pe = !1, Ng(e, t, n);
    Pe = !!(e.flags & 131072);
  }
  else Pe = !1, W && t.flags & 1048576 && Xd(t, ts, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      _i(e, t), e = t.pendingProps;
      var i = Bn(t, ge.current);
      Fn(t, n), i = ka(null, t, r, e, i, n);
      var s = Ta();
      return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Me(r) ? (s = !0, bi(t)) : s = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, ga(t), i.updater = As, t.stateNode = i, i._reactInternals = t, al(t, r, e, n), t = fl(null, t, r, !0, s, n)) : (t.tag = 0, W && s && ca(t), ve(null, t, i, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (_i(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = Xg(r), e = Qe(r, e), i) {
          case 0:
            t = cl(null, t, r, e, n);
            break e;
          case 1:
            t = fc(null, t, r, e, n);
            break e;
          case 11:
            t = uc(null, t, r, e, n);
            break e;
          case 14:
            t = cc(null, t, r, Qe(r.type, e), n);
            break e;
        }
        throw Error(k(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Qe(r, i), cl(e, t, r, i, n);
    case 1:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Qe(r, i), fc(e, t, r, i, n);
    case 3:
      e: {
        if (Mh(t), e === null) throw Error(k(387));
        r = t.pendingProps, s = t.memoizedState, i = s.element, eh(e, t), is(t, r, null, n);
        var o = t.memoizedState;
        if (r = o.element, s.isDehydrated) if (s = { element: r, isDehydrated: !1, cache: o.cache, pendingSuspenseBoundaries: o.pendingSuspenseBoundaries, transitions: o.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
          i = Hn(Error(k(423)), t), t = dc(e, t, r, n, i);
          break e;
        } else if (r !== i) {
          i = Hn(Error(k(424)), t), t = dc(e, t, r, n, i);
          break e;
        } else for (Ve = Vt(t.stateNode.containerInfo.firstChild), Re = t, W = !0, Ye = null, n = qd(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Un(), r === i) {
            t = pt(e, t, n);
            break e;
          }
          ve(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return th(t), e === null && sl(t), r = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, o = i.children, el(r, i) ? o = null : s !== null && el(r, s) && (t.flags |= 32), Eh(e, t), ve(e, t, o, n), t.child;
    case 6:
      return e === null && sl(t), null;
    case 13:
      return Ah(e, t, n);
    case 4:
      return va(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = $n(t, null, r, n) : ve(e, t, r, n), t.child;
    case 11:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Qe(r, i), uc(e, t, r, i, n);
    case 7:
      return ve(e, t, t.pendingProps, n), t.child;
    case 8:
      return ve(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return ve(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, i = t.pendingProps, s = t.memoizedProps, o = i.value, z(ns, r._currentValue), r._currentValue = o, s !== null) if (qe(s.value, o)) {
          if (s.children === i.children && !Ee.current) {
            t = pt(e, t, n);
            break e;
          }
        } else for (s = t.child, s !== null && (s.return = t); s !== null; ) {
          var l = s.dependencies;
          if (l !== null) {
            o = s.child;
            for (var a = l.firstContext; a !== null; ) {
              if (a.context === r) {
                if (s.tag === 1) {
                  a = ct(-1, n & -n), a.tag = 2;
                  var u = s.updateQueue;
                  if (u !== null) {
                    u = u.shared;
                    var c = u.pending;
                    c === null ? a.next = a : (a.next = c.next, c.next = a), u.pending = a;
                  }
                }
                s.lanes |= n, a = s.alternate, a !== null && (a.lanes |= n), ol(
                  s.return,
                  n,
                  t
                ), l.lanes |= n;
                break;
              }
              a = a.next;
            }
          } else if (s.tag === 10) o = s.type === t.type ? null : s.child;
          else if (s.tag === 18) {
            if (o = s.return, o === null) throw Error(k(341));
            o.lanes |= n, l = o.alternate, l !== null && (l.lanes |= n), ol(o, n, t), o = s.sibling;
          } else o = s.child;
          if (o !== null) o.return = s;
          else for (o = s; o !== null; ) {
            if (o === t) {
              o = null;
              break;
            }
            if (s = o.sibling, s !== null) {
              s.return = o.return, o = s;
              break;
            }
            o = o.return;
          }
          s = o;
        }
        ve(e, t, i.children, n), t = t.child;
      }
      return t;
    case 9:
      return i = t.type, r = t.pendingProps.children, Fn(t, n), i = $e(i), r = r(i), t.flags |= 1, ve(e, t, r, n), t.child;
    case 14:
      return r = t.type, i = Qe(r, t.pendingProps), i = Qe(r.type, i), cc(e, t, r, i, n);
    case 15:
      return Ph(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Qe(r, i), _i(e, t), t.tag = 1, Me(r) ? (e = !0, bi(t)) : e = !1, Fn(t, n), Sh(t, r, i), al(t, r, i, n), fl(null, t, r, !0, e, n);
    case 19:
      return Dh(e, t, n);
    case 22:
      return Ch(e, t, n);
  }
  throw Error(k(156, t.tag));
};
function Kh(e, t) {
  return vd(e, t);
}
function Qg(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Oe(e, t, n, r) {
  return new Qg(e, t, n, r);
}
function Na(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Xg(e) {
  if (typeof e == "function") return Na(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === ql) return 11;
    if (e === bl) return 14;
  }
  return 2;
}
function jt(e, t) {
  var n = e.alternate;
  return n === null ? (n = Oe(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Oi(e, t, n, r, i, s) {
  var o = 2;
  if (r = e, typeof e == "function") Na(e) && (o = 1);
  else if (typeof e == "string") o = 5;
  else e: switch (e) {
    case yn:
      return nn(n.children, i, s, t);
    case Jl:
      o = 8, i |= 8;
      break;
    case Lo:
      return e = Oe(12, n, t, i | 2), e.elementType = Lo, e.lanes = s, e;
    case No:
      return e = Oe(13, n, t, i), e.elementType = No, e.lanes = s, e;
    case jo:
      return e = Oe(19, n, t, i), e.elementType = jo, e.lanes = s, e;
    case td:
      return Rs(n, i, s, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case bf:
          o = 10;
          break e;
        case ed:
          o = 9;
          break e;
        case ql:
          o = 11;
          break e;
        case bl:
          o = 14;
          break e;
        case St:
          o = 16, r = null;
          break e;
      }
      throw Error(k(130, e == null ? e : typeof e, ""));
  }
  return t = Oe(o, n, t, i), t.elementType = e, t.type = r, t.lanes = s, t;
}
function nn(e, t, n, r) {
  return e = Oe(7, e, r, t), e.lanes = n, e;
}
function Rs(e, t, n, r) {
  return e = Oe(22, e, r, t), e.elementType = td, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function fo(e, t, n) {
  return e = Oe(6, e, null, t), e.lanes = n, e;
}
function ho(e, t, n) {
  return t = Oe(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Yg(e, t, n, r, i) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Gs(0), this.expirationTimes = Gs(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gs(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
}
function ja(e, t, n, r, i, s, o, l, a) {
  return e = new Yg(e, t, n, l, a), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = Oe(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ga(s), e;
}
function Zg(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: mn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Gh(e) {
  if (!e) return Ft;
  e = e._reactInternals;
  e: {
    if (dn(e) !== e || e.tag !== 1) throw Error(k(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Me(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(k(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Me(n)) return Gd(e, n, t);
  }
  return t;
}
function Qh(e, t, n, r, i, s, o, l, a) {
  return e = ja(n, r, !0, e, i, s, o, l, a), e.context = Gh(null), n = e.current, r = xe(), i = Nt(n), s = ct(r, i), s.callback = t ?? null, Rt(n, s, i), e.current.lanes = i, Jr(e, i, r), Ae(e, r), e;
}
function Ls(e, t, n, r) {
  var i = t.current, s = xe(), o = Nt(i);
  return n = Gh(n), t.context === null ? t.context = n : t.pendingContext = n, t = ct(s, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Rt(i, t, o), e !== null && (Je(e, i, o, s), Li(e, i, o)), o;
}
function ds(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function kc(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function _a(e, t) {
  kc(e, t), (e = e.alternate) && kc(e, t);
}
function Jg() {
  return null;
}
var Xh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Fa(e) {
  this._internalRoot = e;
}
Ns.prototype.render = Fa.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(k(409));
  Ls(e, t, null, null);
};
Ns.prototype.unmount = Fa.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    cn(function() {
      Ls(null, e, null, null);
    }), t[dt] = null;
  }
};
function Ns(e) {
  this._internalRoot = e;
}
Ns.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Cd();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Tt.length && t !== 0 && t < Tt[n].priority; n++) ;
    Tt.splice(n, 0, e), n === 0 && Md(e);
  }
};
function Ia(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function js(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Tc() {
}
function qg(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var s = r;
      r = function() {
        var u = ds(o);
        s.call(u);
      };
    }
    var o = Qh(t, r, e, 0, null, !1, !1, "", Tc);
    return e._reactRootContainer = o, e[dt] = o.current, Fr(e.nodeType === 8 ? e.parentNode : e), cn(), o;
  }
  for (; i = e.lastChild; ) e.removeChild(i);
  if (typeof r == "function") {
    var l = r;
    r = function() {
      var u = ds(a);
      l.call(u);
    };
  }
  var a = ja(e, 0, !1, null, null, !1, !1, "", Tc);
  return e._reactRootContainer = a, e[dt] = a.current, Fr(e.nodeType === 8 ? e.parentNode : e), cn(function() {
    Ls(t, a, n, r);
  }), a;
}
function _s(e, t, n, r, i) {
  var s = n._reactRootContainer;
  if (s) {
    var o = s;
    if (typeof i == "function") {
      var l = i;
      i = function() {
        var a = ds(o);
        l.call(a);
      };
    }
    Ls(t, o, e, i);
  } else o = qg(n, t, e, i, r);
  return ds(o);
}
Td = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = fr(t.pendingLanes);
        n !== 0 && (na(t, n | 1), Ae(t, ee()), !(I & 6) && (Kn = ee() + 500, Ut()));
      }
      break;
    case 13:
      cn(function() {
        var r = ht(e, 1);
        if (r !== null) {
          var i = xe();
          Je(r, e, 1, i);
        }
      }), _a(e, 1);
  }
};
ra = function(e) {
  if (e.tag === 13) {
    var t = ht(e, 134217728);
    if (t !== null) {
      var n = xe();
      Je(t, e, 134217728, n);
    }
    _a(e, 134217728);
  }
};
Pd = function(e) {
  if (e.tag === 13) {
    var t = Nt(e), n = ht(e, t);
    if (n !== null) {
      var r = xe();
      Je(n, e, t, r);
    }
    _a(e, t);
  }
};
Cd = function() {
  return O;
};
Ed = function(e, t) {
  var n = O;
  try {
    return O = e, t();
  } finally {
    O = n;
  }
};
Ho = function(e, t, n) {
  switch (t) {
    case "input":
      if (Io(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = Cs(r);
            if (!i) throw Error(k(90));
            rd(r), Io(r, i);
          }
        }
      }
      break;
    case "textarea":
      sd(e, n);
      break;
    case "select":
      t = n.value, t != null && Ln(e, !!n.multiple, t, !1);
  }
};
dd = Va;
hd = cn;
var bg = { usingClientEntryPoint: !1, Events: [br, xn, Cs, cd, fd, Va] }, lr = { findFiberByHostInstance: Zt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, ev = { bundleType: lr.bundleType, version: lr.version, rendererPackageName: lr.rendererPackageName, rendererConfig: lr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: gt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = yd(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: lr.findFiberByHostInstance || Jg, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Ti = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Ti.isDisabled && Ti.supportsFiber) try {
    Ss = Ti.inject(ev), nt = Ti;
  } catch {
  }
}
Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = bg;
Ne.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Ia(t)) throw Error(k(200));
  return Zg(e, t, null, n);
};
Ne.createRoot = function(e, t) {
  if (!Ia(e)) throw Error(k(299));
  var n = !1, r = "", i = Xh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = ja(e, 1, !1, null, null, n, !1, r, i), e[dt] = t.current, Fr(e.nodeType === 8 ? e.parentNode : e), new Fa(t);
};
Ne.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(k(188)) : (e = Object.keys(e).join(","), Error(k(268, e)));
  return e = yd(t), e = e === null ? null : e.stateNode, e;
};
Ne.flushSync = function(e) {
  return cn(e);
};
Ne.hydrate = function(e, t, n) {
  if (!js(t)) throw Error(k(200));
  return _s(null, e, t, !0, n);
};
Ne.hydrateRoot = function(e, t, n) {
  if (!Ia(e)) throw Error(k(405));
  var r = n != null && n.hydratedSources || null, i = !1, s = "", o = Xh;
  if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = Qh(t, null, e, 1, n ?? null, i, !1, s, o), e[dt] = t.current, Fr(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
    n,
    i
  );
  return new Ns(t);
};
Ne.render = function(e, t, n) {
  if (!js(t)) throw Error(k(200));
  return _s(null, e, t, !1, n);
};
Ne.unmountComponentAtNode = function(e) {
  if (!js(e)) throw Error(k(40));
  return e._reactRootContainer ? (cn(function() {
    _s(null, null, e, !1, function() {
      e._reactRootContainer = null, e[dt] = null;
    });
  }), !0) : !1;
};
Ne.unstable_batchedUpdates = Va;
Ne.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!js(n)) throw Error(k(200));
  if (e == null || e._reactInternals === void 0) throw Error(k(38));
  return _s(e, t, n, !1, r);
};
Ne.version = "18.3.1-next-f1338f8080-20240426";
function Yh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Yh);
    } catch (e) {
      console.error(e);
    }
}
Yh(), Yf.exports = Ne;
var tv = Yf.exports, Zh, Pc = tv;
Zh = Pc.createRoot, Pc.hydrateRoot;
const Jh = R.createContext({});
function nv(e) {
  const t = R.useRef(null);
  return t.current === null && (t.current = e()), t.current;
}
const Oa = typeof window < "u", rv = Oa ? R.useLayoutEffect : R.useEffect, za = /* @__PURE__ */ R.createContext(null);
function Ba(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function Ua(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const mt = (e, t, n) => n > t ? t : n < e ? e : n;
let $a = () => {
};
const yt = {}, qh = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function bh(e) {
  return typeof e == "object" && e !== null;
}
const ep = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function Wa(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const Ue = /* @__NO_SIDE_EFFECTS__ */ (e) => e, iv = (e, t) => (n) => t(e(n)), ti = (...e) => e.reduce(iv), Kr = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
  const r = t - e;
  return r === 0 ? 1 : (n - e) / r;
};
class Ha {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return Ba(this.subscriptions, t), () => Ua(this.subscriptions, t);
  }
  notify(t, n, r) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1)
        this.subscriptions[0](t, n, r);
      else
        for (let s = 0; s < i; s++) {
          const o = this.subscriptions[s];
          o && o(t, n, r);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const it = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, ze = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3;
function tp(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const np = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e, sv = 1e-7, ov = 12;
function lv(e, t, n, r, i) {
  let s, o, l = 0;
  do
    o = t + (n - t) / 2, s = np(o, r, i) - e, s > 0 ? n = o : t = o;
  while (Math.abs(s) > sv && ++l < ov);
  return o;
}
function ni(e, t, n, r) {
  if (e === t && n === r)
    return Ue;
  const i = (s) => lv(s, 0, 1, e, n);
  return (s) => s === 0 || s === 1 ? s : np(i(s), t, r);
}
const rp = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, ip = (e) => (t) => 1 - e(1 - t), sp = /* @__PURE__ */ ni(0.33, 1.53, 0.69, 0.99), Ka = /* @__PURE__ */ ip(sp), op = /* @__PURE__ */ rp(Ka), lp = (e) => (e *= 2) < 1 ? 0.5 * Ka(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), Ga = (e) => 1 - Math.sin(Math.acos(e)), ap = ip(Ga), up = rp(Ga), av = /* @__PURE__ */ ni(0.42, 0, 1, 1), uv = /* @__PURE__ */ ni(0, 0, 0.58, 1), cp = /* @__PURE__ */ ni(0.42, 0, 0.58, 1), cv = (e) => Array.isArray(e) && typeof e[0] != "number", fp = (e) => Array.isArray(e) && typeof e[0] == "number", fv = {
  linear: Ue,
  easeIn: av,
  easeInOut: cp,
  easeOut: uv,
  circIn: Ga,
  circInOut: up,
  circOut: ap,
  backIn: Ka,
  backInOut: op,
  backOut: sp,
  anticipate: lp
}, dv = (e) => typeof e == "string", Cc = (e) => {
  if (fp(e)) {
    $a(e.length === 4);
    const [t, n, r, i] = e;
    return ni(t, n, r, i);
  } else if (dv(e))
    return fv[e];
  return e;
}, Pi = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function hv(e, t) {
  let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = !1, s = !1;
  const o = /* @__PURE__ */ new WeakSet();
  let l = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function a(c) {
    o.has(c) && (u.schedule(c), e()), c(l);
  }
  const u = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (c, d = !1, f = !1) => {
      const g = f && i ? n : r;
      return d && o.add(c), g.has(c) || g.add(c), c;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (c) => {
      r.delete(c), o.delete(c);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (c) => {
      if (l = c, i) {
        s = !0;
        return;
      }
      i = !0, [n, r] = [r, n], n.forEach(a), n.clear(), i = !1, s && (s = !1, u.process(c));
    }
  };
  return u;
}
const pv = 40;
function dp(e, t) {
  let n = !1, r = !0;
  const i = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, s = () => n = !0, o = Pi.reduce((m, x) => (m[x] = hv(s), m), {}), { setup: l, read: a, resolveKeyframes: u, preUpdate: c, update: d, preRender: f, render: y, postRender: g } = o, w = () => {
    const m = yt.useManualTiming ? i.timestamp : performance.now();
    n = !1, yt.useManualTiming || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(m - i.timestamp, pv), 1)), i.timestamp = m, i.isProcessing = !0, l.process(i), a.process(i), u.process(i), c.process(i), d.process(i), f.process(i), y.process(i), g.process(i), i.isProcessing = !1, n && t && (r = !1, e(w));
  }, T = () => {
    n = !0, r = !0, i.isProcessing || e(w);
  };
  return { schedule: Pi.reduce((m, x) => {
    const S = o[x];
    return m[x] = (P, C = !1, v = !1) => (n || T(), S.schedule(P, C, v)), m;
  }, {}), cancel: (m) => {
    for (let x = 0; x < Pi.length; x++)
      o[Pi[x]].cancel(m);
  }, state: i, steps: o };
}
const { schedule: H, cancel: It, state: ce, steps: po } = /* @__PURE__ */ dp(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ue, !0);
let zi;
function mv() {
  zi = void 0;
}
const Ce = {
  now: () => (zi === void 0 && Ce.set(ce.isProcessing || yt.useManualTiming ? ce.timestamp : performance.now()), zi),
  set: (e) => {
    zi = e, queueMicrotask(mv);
  }
}, hp = (e) => (t) => typeof t == "string" && t.startsWith(e), pp = /* @__PURE__ */ hp("--"), yv = /* @__PURE__ */ hp("var(--"), Qa = (e) => yv(e) ? gv.test(e.split("/*")[0].trim()) : !1, gv = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu, Jn = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => e
}, Gr = {
  ...Jn,
  transform: (e) => mt(0, 1, e)
}, Ci = {
  ...Jn,
  default: 1
}, Pr = (e) => Math.round(e * 1e5) / 1e5, Xa = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function vv(e) {
  return e == null;
}
const wv = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Ya = (e, t) => (n) => !!(typeof n == "string" && wv.test(n) && n.startsWith(e) || t && !vv(n) && Object.prototype.hasOwnProperty.call(n, t)), mp = (e, t, n) => (r) => {
  if (typeof r != "string")
    return r;
  const [i, s, o, l] = r.match(Xa);
  return {
    [e]: parseFloat(i),
    [t]: parseFloat(s),
    [n]: parseFloat(o),
    alpha: l !== void 0 ? parseFloat(l) : 1
  };
}, xv = (e) => mt(0, 255, e), mo = {
  ...Jn,
  transform: (e) => Math.round(xv(e))
}, bt = {
  test: /* @__PURE__ */ Ya("rgb", "red"),
  parse: /* @__PURE__ */ mp("red", "green", "blue"),
  transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + mo.transform(e) + ", " + mo.transform(t) + ", " + mo.transform(n) + ", " + Pr(Gr.transform(r)) + ")"
};
function Sv(e) {
  let t = "", n = "", r = "", i = "";
  return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), r = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), r = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, r += r, i += i), {
    red: parseInt(t, 16),
    green: parseInt(n, 16),
    blue: parseInt(r, 16),
    alpha: i ? parseInt(i, 16) / 255 : 1
  };
}
const Tl = {
  test: /* @__PURE__ */ Ya("#"),
  parse: Sv,
  transform: bt.transform
}, ri = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
  parse: parseFloat,
  transform: (t) => `${t}${e}`
}), xt = /* @__PURE__ */ ri("deg"), st = /* @__PURE__ */ ri("%"), N = /* @__PURE__ */ ri("px"), kv = /* @__PURE__ */ ri("vh"), Tv = /* @__PURE__ */ ri("vw"), Ec = {
  ...st,
  parse: (e) => st.parse(e) / 100,
  transform: (e) => st.transform(e * 100)
}, Mn = {
  test: /* @__PURE__ */ Ya("hsl", "hue"),
  parse: /* @__PURE__ */ mp("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + st.transform(Pr(t)) + ", " + st.transform(Pr(n)) + ", " + Pr(Gr.transform(r)) + ")"
}, te = {
  test: (e) => bt.test(e) || Tl.test(e) || Mn.test(e),
  parse: (e) => bt.test(e) ? bt.parse(e) : Mn.test(e) ? Mn.parse(e) : Tl.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? bt.transform(e) : Mn.transform(e),
  getAnimatableNone: (e) => {
    const t = te.parse(e);
    return t.alpha = 0, te.transform(t);
  }
}, Pv = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Cv(e) {
  var t, n;
  return isNaN(e) && typeof e == "string" && (((t = e.match(Xa)) == null ? void 0 : t.length) || 0) + (((n = e.match(Pv)) == null ? void 0 : n.length) || 0) > 0;
}
const yp = "number", gp = "color", Ev = "var", Mv = "var(", Mc = "${}", Av = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Qr(e) {
  const t = e.toString(), n = [], r = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let s = 0;
  const l = t.replace(Av, (a) => (te.test(a) ? (r.color.push(s), i.push(gp), n.push(te.parse(a))) : a.startsWith(Mv) ? (r.var.push(s), i.push(Ev), n.push(a)) : (r.number.push(s), i.push(yp), n.push(parseFloat(a))), ++s, Mc)).split(Mc);
  return { values: n, split: l, indexes: r, types: i };
}
function vp(e) {
  return Qr(e).values;
}
function wp(e) {
  const { split: t, types: n } = Qr(e), r = t.length;
  return (i) => {
    let s = "";
    for (let o = 0; o < r; o++)
      if (s += t[o], i[o] !== void 0) {
        const l = n[o];
        l === yp ? s += Pr(i[o]) : l === gp ? s += te.transform(i[o]) : s += i[o];
      }
    return s;
  };
}
const Dv = (e) => typeof e == "number" ? 0 : te.test(e) ? te.getAnimatableNone(e) : e;
function Vv(e) {
  const t = vp(e);
  return wp(e)(t.map(Dv));
}
const Ot = {
  test: Cv,
  parse: vp,
  createTransformer: wp,
  getAnimatableNone: Vv
};
function yo(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Rv({ hue: e, saturation: t, lightness: n, alpha: r }) {
  e /= 360, t /= 100, n /= 100;
  let i = 0, s = 0, o = 0;
  if (!t)
    i = s = o = n;
  else {
    const l = n < 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - l;
    i = yo(a, l, e + 1 / 3), s = yo(a, l, e), o = yo(a, l, e - 1 / 3);
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(s * 255),
    blue: Math.round(o * 255),
    alpha: r
  };
}
function hs(e, t) {
  return (n) => n > 0 ? t : e;
}
const Q = (e, t, n) => e + (t - e) * n, go = (e, t, n) => {
  const r = e * e, i = n * (t * t - r) + r;
  return i < 0 ? 0 : Math.sqrt(i);
}, Lv = [Tl, bt, Mn], Nv = (e) => Lv.find((t) => t.test(e));
function Ac(e) {
  const t = Nv(e);
  if (!t)
    return !1;
  let n = t.parse(e);
  return t === Mn && (n = Rv(n)), n;
}
const Dc = (e, t) => {
  const n = Ac(e), r = Ac(t);
  if (!n || !r)
    return hs(e, t);
  const i = { ...n };
  return (s) => (i.red = go(n.red, r.red, s), i.green = go(n.green, r.green, s), i.blue = go(n.blue, r.blue, s), i.alpha = Q(n.alpha, r.alpha, s), bt.transform(i));
}, Pl = /* @__PURE__ */ new Set(["none", "hidden"]);
function jv(e, t) {
  return Pl.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function _v(e, t) {
  return (n) => Q(e, t, n);
}
function Za(e) {
  return typeof e == "number" ? _v : typeof e == "string" ? Qa(e) ? hs : te.test(e) ? Dc : Ov : Array.isArray(e) ? xp : typeof e == "object" ? te.test(e) ? Dc : Fv : hs;
}
function xp(e, t) {
  const n = [...e], r = n.length, i = e.map((s, o) => Za(s)(s, t[o]));
  return (s) => {
    for (let o = 0; o < r; o++)
      n[o] = i[o](s);
    return n;
  };
}
function Fv(e, t) {
  const n = { ...e, ...t }, r = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (r[i] = Za(e[i])(e[i], t[i]));
  return (i) => {
    for (const s in r)
      n[s] = r[s](i);
    return n;
  };
}
function Iv(e, t) {
  const n = [], r = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const s = t.types[i], o = e.indexes[s][r[s]], l = e.values[o] ?? 0;
    n[i] = l, r[s]++;
  }
  return n;
}
const Ov = (e, t) => {
  const n = Ot.createTransformer(t), r = Qr(e), i = Qr(t);
  return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? Pl.has(e) && !i.values.length || Pl.has(t) && !r.values.length ? jv(e, t) : ti(xp(Iv(r, i), i.values), n) : hs(e, t);
};
function Sp(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number" ? Q(e, t, n) : Za(e)(e, t);
}
const zv = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return {
    start: (n = !0) => H.update(t, n),
    stop: () => It(t),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => ce.isProcessing ? ce.timestamp : Ce.now()
  };
}, kp = (e, t, n = 10) => {
  let r = "";
  const i = Math.max(Math.round(t / n), 2);
  for (let s = 0; s < i; s++)
    r += Math.round(e(s / (i - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${r.substring(0, r.length - 2)})`;
}, ps = 2e4;
function Ja(e) {
  let t = 0;
  const n = 50;
  let r = e.next(t);
  for (; !r.done && t < ps; )
    t += n, r = e.next(t);
  return t >= ps ? 1 / 0 : t;
}
function Bv(e, t = 100, n) {
  const r = n({ ...e, keyframes: [0, t] }), i = Math.min(Ja(r), ps);
  return {
    type: "keyframes",
    ease: (s) => r.next(i * s).value / t,
    duration: /* @__PURE__ */ ze(i)
  };
}
const Uv = 5;
function Tp(e, t, n) {
  const r = Math.max(t - Uv, 0);
  return tp(n - e(r), t - r);
}
const J = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
}, vo = 1e-3;
function $v({ duration: e = J.duration, bounce: t = J.bounce, velocity: n = J.velocity, mass: r = J.mass }) {
  let i, s, o = 1 - t;
  o = mt(J.minDamping, J.maxDamping, o), e = mt(J.minDuration, J.maxDuration, /* @__PURE__ */ ze(e)), o < 1 ? (i = (u) => {
    const c = u * o, d = c * e, f = c - n, y = Cl(u, o), g = Math.exp(-d);
    return vo - f / y * g;
  }, s = (u) => {
    const d = u * o * e, f = d * n + n, y = Math.pow(o, 2) * Math.pow(u, 2) * e, g = Math.exp(-d), w = Cl(Math.pow(u, 2), o);
    return (-i(u) + vo > 0 ? -1 : 1) * ((f - y) * g) / w;
  }) : (i = (u) => {
    const c = Math.exp(-u * e), d = (u - n) * e + 1;
    return -vo + c * d;
  }, s = (u) => {
    const c = Math.exp(-u * e), d = (n - u) * (e * e);
    return c * d;
  });
  const l = 5 / e, a = Hv(i, s, l);
  if (e = /* @__PURE__ */ it(e), isNaN(a))
    return {
      stiffness: J.stiffness,
      damping: J.damping,
      duration: e
    };
  {
    const u = Math.pow(a, 2) * r;
    return {
      stiffness: u,
      damping: o * 2 * Math.sqrt(r * u),
      duration: e
    };
  }
}
const Wv = 12;
function Hv(e, t, n) {
  let r = n;
  for (let i = 1; i < Wv; i++)
    r = r - e(r) / t(r);
  return r;
}
function Cl(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const Kv = ["duration", "bounce"], Gv = ["stiffness", "damping", "mass"];
function Vc(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function Qv(e) {
  let t = {
    velocity: J.velocity,
    stiffness: J.stiffness,
    damping: J.damping,
    mass: J.mass,
    isResolvedFromDuration: !1,
    ...e
  };
  if (!Vc(e, Gv) && Vc(e, Kv))
    if (e.visualDuration) {
      const n = e.visualDuration, r = 2 * Math.PI / (n * 1.2), i = r * r, s = 2 * mt(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = {
        ...t,
        mass: J.mass,
        stiffness: i,
        damping: s
      };
    } else {
      const n = $v(e);
      t = {
        ...t,
        ...n,
        mass: J.mass
      }, t.isResolvedFromDuration = !0;
    }
  return t;
}
function ms(e = J.visualDuration, t = J.bounce) {
  const n = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  } : e;
  let { restSpeed: r, restDelta: i } = n;
  const s = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], l = { done: !1, value: s }, { stiffness: a, damping: u, mass: c, duration: d, velocity: f, isResolvedFromDuration: y } = Qv({
    ...n,
    velocity: -/* @__PURE__ */ ze(n.velocity || 0)
  }), g = f || 0, w = u / (2 * Math.sqrt(a * c)), T = o - s, p = /* @__PURE__ */ ze(Math.sqrt(a / c)), h = Math.abs(T) < 5;
  r || (r = h ? J.restSpeed.granular : J.restSpeed.default), i || (i = h ? J.restDelta.granular : J.restDelta.default);
  let m;
  if (w < 1) {
    const S = Cl(p, w);
    m = (P) => {
      const C = Math.exp(-w * p * P);
      return o - C * ((g + w * p * T) / S * Math.sin(S * P) + T * Math.cos(S * P));
    };
  } else if (w === 1)
    m = (S) => o - Math.exp(-p * S) * (T + (g + p * T) * S);
  else {
    const S = p * Math.sqrt(w * w - 1);
    m = (P) => {
      const C = Math.exp(-w * p * P), v = Math.min(S * P, 300);
      return o - C * ((g + w * p * T) * Math.sinh(v) + S * T * Math.cosh(v)) / S;
    };
  }
  const x = {
    calculatedDuration: y && d || null,
    next: (S) => {
      const P = m(S);
      if (y)
        l.done = S >= d;
      else {
        let C = S === 0 ? g : 0;
        w < 1 && (C = S === 0 ? /* @__PURE__ */ it(g) : Tp(m, S, P));
        const v = Math.abs(C) <= r, A = Math.abs(o - P) <= i;
        l.done = v && A;
      }
      return l.value = l.done ? o : P, l;
    },
    toString: () => {
      const S = Math.min(Ja(x), ps), P = kp((C) => x.next(S * C).value, S, 30);
      return S + "ms " + P;
    },
    toTransition: () => {
    }
  };
  return x;
}
ms.applyToOptions = (e) => {
  const t = Bv(e, 100, ms);
  return e.ease = t.ease, e.duration = /* @__PURE__ */ it(t.duration), e.type = "keyframes", e;
};
function El({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: s = 500, modifyTarget: o, min: l, max: a, restDelta: u = 0.5, restSpeed: c }) {
  const d = e[0], f = {
    done: !1,
    value: d
  }, y = (v) => l !== void 0 && v < l || a !== void 0 && v > a, g = (v) => l === void 0 ? a : a === void 0 || Math.abs(l - v) < Math.abs(a - v) ? l : a;
  let w = n * t;
  const T = d + w, p = o === void 0 ? T : o(T);
  p !== T && (w = p - d);
  const h = (v) => -w * Math.exp(-v / r), m = (v) => p + h(v), x = (v) => {
    const A = h(v), V = m(v);
    f.done = Math.abs(A) <= u, f.value = f.done ? p : V;
  };
  let S, P;
  const C = (v) => {
    y(f.value) && (S = v, P = ms({
      keyframes: [f.value, g(f.value)],
      velocity: Tp(m, v, f.value),
      // TODO: This should be passing * 1000
      damping: i,
      stiffness: s,
      restDelta: u,
      restSpeed: c
    }));
  };
  return C(0), {
    calculatedDuration: null,
    next: (v) => {
      let A = !1;
      return !P && S === void 0 && (A = !0, x(v), C(v)), S !== void 0 && v >= S ? P.next(v - S) : (!A && x(v), f);
    }
  };
}
function Xv(e, t, n) {
  const r = [], i = n || yt.mix || Sp, s = e.length - 1;
  for (let o = 0; o < s; o++) {
    let l = i(e[o], e[o + 1]);
    if (t) {
      const a = Array.isArray(t) ? t[o] || Ue : t;
      l = ti(a, l);
    }
    r.push(l);
  }
  return r;
}
function Yv(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
  const s = e.length;
  if ($a(s === t.length), s === 1)
    return () => t[0];
  if (s === 2 && t[0] === t[1])
    return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[s - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const l = Xv(t, r, i), a = l.length, u = (c) => {
    if (o && c < e[0])
      return t[0];
    let d = 0;
    if (a > 1)
      for (; d < e.length - 2 && !(c < e[d + 1]); d++)
        ;
    const f = /* @__PURE__ */ Kr(e[d], e[d + 1], c);
    return l[d](f);
  };
  return n ? (c) => u(mt(e[0], e[s - 1], c)) : u;
}
function Zv(e, t) {
  const n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    const i = /* @__PURE__ */ Kr(0, t, r);
    e.push(Q(n, 1, i));
  }
}
function Jv(e) {
  const t = [0];
  return Zv(t, e.length - 1), t;
}
function qv(e, t) {
  return e.map((n) => n * t);
}
function bv(e, t) {
  return e.map(() => t || cp).splice(0, e.length - 1);
}
function Cr({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut" }) {
  const i = cv(r) ? r.map(Cc) : Cc(r), s = {
    done: !1,
    value: t[0]
  }, o = qv(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === t.length ? n : Jv(t),
    e
  ), l = Yv(o, t, {
    ease: Array.isArray(i) ? i : bv(t, i)
  });
  return {
    calculatedDuration: e,
    next: (a) => (s.value = l(a), s.done = a >= e, s)
  };
}
const e0 = (e) => e !== null;
function qa(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
  const s = e.filter(e0), l = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : s.length - 1;
  return !l || r === void 0 ? s[l] : r;
}
const t0 = {
  decay: El,
  inertia: El,
  tween: Cr,
  keyframes: Cr,
  spring: ms
};
function Pp(e) {
  typeof e.type == "string" && (e.type = t0[e.type]);
}
class ba {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((t) => {
      this.resolve = t;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(t, n) {
    return this.finished.then(t, n);
  }
}
const n0 = (e) => e / 100;
class eu extends ba {
  constructor(t) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
      var r, i;
      const { motionValue: n } = this.options;
      n && n.updatedAt !== Ce.now() && this.tick(Ce.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (i = (r = this.options).onStop) == null || i.call(r));
    }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: t } = this;
    Pp(t);
    const { type: n = Cr, repeat: r = 0, repeatDelay: i = 0, repeatType: s, velocity: o = 0 } = t;
    let { keyframes: l } = t;
    const a = n || Cr;
    a !== Cr && typeof l[0] != "number" && (this.mixKeyframes = ti(n0, Sp(l[0], l[1])), l = [0, 100]);
    const u = a({ ...t, keyframes: l });
    s === "mirror" && (this.mirroredGenerator = a({
      ...t,
      keyframes: [...l].reverse(),
      velocity: -o
    })), u.calculatedDuration === null && (u.calculatedDuration = Ja(u));
    const { calculatedDuration: c } = u;
    this.calculatedDuration = c, this.resolvedDuration = c + i, this.totalDuration = this.resolvedDuration * (r + 1) - i, this.generator = u;
  }
  updateTime(t) {
    const n = Math.round(t - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n;
  }
  tick(t, n = !1) {
    const { generator: r, totalDuration: i, mixKeyframes: s, mirroredGenerator: o, resolvedDuration: l, calculatedDuration: a } = this;
    if (this.startTime === null)
      return r.next(0);
    const { delay: u = 0, keyframes: c, repeat: d, repeatType: f, repeatDelay: y, type: g, onUpdate: w, finalKeyframe: T } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)), n ? this.currentTime = t : this.updateTime(t);
    const p = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1), h = this.playbackSpeed >= 0 ? p < 0 : p > i;
    this.currentTime = Math.max(p, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
    let m = this.currentTime, x = r;
    if (d) {
      const v = Math.min(this.currentTime, i) / l;
      let A = Math.floor(v), V = v % 1;
      !V && v >= 1 && (V = 1), V === 1 && A--, A = Math.min(A, d + 1), !!(A % 2) && (f === "reverse" ? (V = 1 - V, y && (V -= y / l)) : f === "mirror" && (x = o)), m = mt(0, 1, V) * l;
    }
    const S = h ? { done: !1, value: c[0] } : x.next(m);
    s && (S.value = s(S.value));
    let { done: P } = S;
    !h && a !== null && (P = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
    const C = this.holdTime === null && (this.state === "finished" || this.state === "running" && P);
    return C && g !== El && (S.value = qa(c, this.options, T, this.speed)), w && w(S.value), C && this.finish(), S;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(t, n) {
    return this.finished.then(t, n);
  }
  get duration() {
    return /* @__PURE__ */ ze(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ ze(t);
  }
  get time() {
    return /* @__PURE__ */ ze(this.currentTime);
  }
  set time(t) {
    var n;
    t = /* @__PURE__ */ it(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), (n = this.driver) == null || n.start(!1);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    this.updateTime(Ce.now());
    const n = this.playbackSpeed !== t;
    this.playbackSpeed = t, n && (this.time = /* @__PURE__ */ ze(this.currentTime));
  }
  play() {
    var i, s;
    if (this.isStopped)
      return;
    const { driver: t = zv, startTime: n } = this.options;
    this.driver || (this.driver = t((o) => this.tick(o))), (s = (i = this.options).onPlay) == null || s.call(i);
    const r = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = n ?? r), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Ce.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var t, n;
    this.notifyFinished(), this.teardown(), this.state = "finished", (n = (t = this.options).onComplete) == null || n.call(t);
  }
  cancel() {
    var t, n;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (n = (t = this.options).onCancel) == null || n.call(t);
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(t) {
    return this.startTime = 0, this.tick(t, !0);
  }
  attachTimeline(t) {
    var n;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (n = this.driver) == null || n.stop(), t.observe(this);
  }
}
function r0(e) {
  for (let t = 1; t < e.length; t++)
    e[t] ?? (e[t] = e[t - 1]);
}
const en = (e) => e * 180 / Math.PI, Ml = (e) => {
  const t = en(Math.atan2(e[1], e[0]));
  return Al(t);
}, i0 = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
  rotate: Ml,
  rotateZ: Ml,
  skewX: (e) => en(Math.atan(e[1])),
  skewY: (e) => en(Math.atan(e[2])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, Al = (e) => (e = e % 360, e < 0 && (e += 360), e), Rc = Ml, Lc = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]), Nc = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]), s0 = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Lc,
  scaleY: Nc,
  scale: (e) => (Lc(e) + Nc(e)) / 2,
  rotateX: (e) => Al(en(Math.atan2(e[6], e[5]))),
  rotateY: (e) => Al(en(Math.atan2(-e[2], e[0]))),
  rotateZ: Rc,
  rotate: Rc,
  skewX: (e) => en(Math.atan(e[4])),
  skewY: (e) => en(Math.atan(e[1])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Dl(e) {
  return e.includes("scale") ? 1 : 0;
}
function Vl(e, t) {
  if (!e || e === "none")
    return Dl(t);
  const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let r, i;
  if (n)
    r = s0, i = n;
  else {
    const l = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    r = i0, i = l;
  }
  if (!i)
    return Dl(t);
  const s = r[t], o = i[1].split(",").map(l0);
  return typeof s == "function" ? s(o) : o[s];
}
const o0 = (e, t) => {
  const { transform: n = "none" } = getComputedStyle(e);
  return Vl(n, t);
};
function l0(e) {
  return parseFloat(e.trim());
}
const qn = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], bn = new Set(qn), jc = (e) => e === Jn || e === N, a0 = /* @__PURE__ */ new Set(["x", "y", "z"]), u0 = qn.filter((e) => !a0.has(e));
function c0(e) {
  const t = [];
  return u0.forEach((n) => {
    const r = e.getValue(n);
    r !== void 0 && (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
  }), t;
}
const rn = {
  // Dimensions
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  // Transform
  x: (e, { transform: t }) => Vl(t, "x"),
  y: (e, { transform: t }) => Vl(t, "y")
};
rn.translateX = rn.x;
rn.translateY = rn.y;
const sn = /* @__PURE__ */ new Set();
let Rl = !1, Ll = !1, Nl = !1;
function Cp() {
  if (Ll) {
    const e = Array.from(sn).filter((r) => r.needsMeasurement), t = new Set(e.map((r) => r.element)), n = /* @__PURE__ */ new Map();
    t.forEach((r) => {
      const i = c0(r);
      i.length && (n.set(r, i), r.render());
    }), e.forEach((r) => r.measureInitialState()), t.forEach((r) => {
      r.render();
      const i = n.get(r);
      i && i.forEach(([s, o]) => {
        var l;
        (l = r.getValue(s)) == null || l.set(o);
      });
    }), e.forEach((r) => r.measureEndState()), e.forEach((r) => {
      r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY);
    });
  }
  Ll = !1, Rl = !1, sn.forEach((e) => e.complete(Nl)), sn.clear();
}
function Ep() {
  sn.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Ll = !0);
  });
}
function f0() {
  Nl = !0, Ep(), Cp(), Nl = !1;
}
class tu {
  constructor(t, n, r, i, s, o = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = r, this.motionValue = i, this.element = s, this.isAsync = o;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (sn.add(this), Rl || (Rl = !0, H.read(Ep), H.resolveKeyframes(Cp))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: n, element: r, motionValue: i } = this;
    if (t[0] === null) {
      const s = i == null ? void 0 : i.get(), o = t[t.length - 1];
      if (s !== void 0)
        t[0] = s;
      else if (r && n) {
        const l = r.readValue(n, o);
        l != null && (t[0] = l);
      }
      t[0] === void 0 && (t[0] = o), i && s === void 0 && i.set(t[0]);
    }
    r0(t);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(t = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), sn.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (sn.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const d0 = (e) => e.startsWith("--");
function h0(e, t, n) {
  d0(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
const p0 = /* @__PURE__ */ Wa(() => window.ScrollTimeline !== void 0), m0 = {};
function y0(e, t) {
  const n = /* @__PURE__ */ Wa(e);
  return () => m0[t] ?? n();
}
const Mp = /* @__PURE__ */ y0(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), hr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, _c = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ hr([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ hr([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ hr([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ hr([0.33, 1.53, 0.69, 0.99])
};
function Ap(e, t) {
  if (e)
    return typeof e == "function" ? Mp() ? kp(e, t) : "ease-out" : fp(e) ? hr(e) : Array.isArray(e) ? e.map((n) => Ap(n, t) || _c.easeOut) : _c[e];
}
function g0(e, t, n, { delay: r = 0, duration: i = 300, repeat: s = 0, repeatType: o = "loop", ease: l = "easeOut", times: a } = {}, u = void 0) {
  const c = {
    [t]: n
  };
  a && (c.offset = a);
  const d = Ap(l, i);
  Array.isArray(d) && (c.easing = d);
  const f = {
    delay: r,
    duration: i,
    easing: Array.isArray(d) ? "linear" : d,
    fill: "both",
    iterations: s + 1,
    direction: o === "reverse" ? "alternate" : "normal"
  };
  return u && (f.pseudoElement = u), e.animate(c, f);
}
function Dp(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function v0({ type: e, ...t }) {
  return Dp(e) && Mp() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class w0 extends ba {
  constructor(t) {
    if (super(), this.finishedTime = null, this.isStopped = !1, !t)
      return;
    const { element: n, name: r, keyframes: i, pseudoElement: s, allowFlatten: o = !1, finalKeyframe: l, onComplete: a } = t;
    this.isPseudoElement = !!s, this.allowFlatten = o, this.options = t, $a(typeof t.type != "string");
    const u = v0(t);
    this.animation = g0(n, r, i, u, s), u.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !s) {
        const c = qa(i, this.options, l, this.speed);
        this.updateMotionValue ? this.updateMotionValue(c) : h0(n, r, c), this.animation.cancel();
      }
      a == null || a(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var t, n;
    (n = (t = this.animation).finish) == null || n.call(t);
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: t } = this;
    t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    var t, n;
    this.isPseudoElement || (n = (t = this.animation).commitStyles) == null || n.call(t);
  }
  get duration() {
    var n, r;
    const t = ((r = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : r.call(n).duration) || 0;
    return /* @__PURE__ */ ze(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ ze(t);
  }
  get time() {
    return /* @__PURE__ */ ze(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ it(t);
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(t) {
    t < 0 && (this.finishedTime = null), this.animation.playbackRate = t;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return Number(this.animation.startTime);
  }
  set startTime(t) {
    this.animation.startTime = t;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: t, observe: n }) {
    var r;
    return this.allowFlatten && ((r = this.animation.effect) == null || r.updateTiming({ easing: "linear" })), this.animation.onfinish = null, t && p0() ? (this.animation.timeline = t, Ue) : n(this);
  }
}
const Vp = {
  anticipate: lp,
  backInOut: op,
  circInOut: up
};
function x0(e) {
  return e in Vp;
}
function S0(e) {
  typeof e.ease == "string" && x0(e.ease) && (e.ease = Vp[e.ease]);
}
const Fc = 10;
class k0 extends w0 {
  constructor(t) {
    S0(t), Pp(t), super(t), t.startTime && (this.startTime = t.startTime), this.options = t;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read commited styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(t) {
    const { motionValue: n, onUpdate: r, onComplete: i, element: s, ...o } = this.options;
    if (!n)
      return;
    if (t !== void 0) {
      n.set(t);
      return;
    }
    const l = new eu({
      ...o,
      autoplay: !1
    }), a = /* @__PURE__ */ it(this.finishedTime ?? this.time);
    n.setWithVelocity(l.sample(a - Fc).value, l.sample(a).value, Fc), l.stop();
  }
}
const Ic = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(Ot.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function T0(e) {
  const t = e[0];
  if (e.length === 1)
    return !0;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t)
      return !0;
}
function P0(e, t, n, r) {
  const i = e[0];
  if (i === null)
    return !1;
  if (t === "display" || t === "visibility")
    return !0;
  const s = e[e.length - 1], o = Ic(i, t), l = Ic(s, t);
  return !o || !l ? !1 : T0(e) || (n === "spring" || Dp(n)) && r;
}
function jl(e) {
  e.duration = 0, e.type = "keyframes";
}
const C0 = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Could be re-enabled now we have support for linear() easing
  // "background-color"
]), E0 = /* @__PURE__ */ Wa(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function M0(e) {
  var c;
  const { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: s, type: o } = e;
  if (!(((c = t == null ? void 0 : t.owner) == null ? void 0 : c.current) instanceof HTMLElement))
    return !1;
  const { onUpdate: a, transformTemplate: u } = t.owner.getProps();
  return E0() && n && C0.has(n) && (n !== "transform" || !u) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !a && !r && i !== "mirror" && s !== 0 && o !== "inertia";
}
const A0 = 40;
class D0 extends ba {
  constructor({ autoplay: t = !0, delay: n = 0, type: r = "keyframes", repeat: i = 0, repeatDelay: s = 0, repeatType: o = "loop", keyframes: l, name: a, motionValue: u, element: c, ...d }) {
    var g;
    super(), this.stop = () => {
      var w, T;
      this._animation && (this._animation.stop(), (w = this.stopTimeline) == null || w.call(this)), (T = this.keyframeResolver) == null || T.cancel();
    }, this.createdAt = Ce.now();
    const f = {
      autoplay: t,
      delay: n,
      type: r,
      repeat: i,
      repeatDelay: s,
      repeatType: o,
      name: a,
      motionValue: u,
      element: c,
      ...d
    }, y = (c == null ? void 0 : c.KeyframeResolver) || tu;
    this.keyframeResolver = new y(l, (w, T, p) => this.onKeyframesResolved(w, T, f, !p), a, u, c), (g = this.keyframeResolver) == null || g.scheduleResolve();
  }
  onKeyframesResolved(t, n, r, i) {
    this.keyframeResolver = void 0;
    const { name: s, type: o, velocity: l, delay: a, isHandoff: u, onUpdate: c } = r;
    this.resolvedAt = Ce.now(), P0(t, s, o, l) || ((yt.instantAnimations || !a) && (c == null || c(qa(t, r, n))), t[0] = t[t.length - 1], jl(r), r.repeat = 0);
    const f = {
      startTime: i ? this.resolvedAt ? this.resolvedAt - this.createdAt > A0 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: n,
      ...r,
      keyframes: t
    }, y = !u && M0(f) ? new k0({
      ...f,
      element: f.motionValue.owner.current
    }) : new eu(f);
    y.finished.then(() => this.notifyFinished()).catch(Ue), this.pendingTimeline && (this.stopTimeline = y.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = y;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(t, n) {
    return this.finished.finally(t).then(() => {
    });
  }
  get animation() {
    var t;
    return this._animation || ((t = this.keyframeResolver) == null || t.resume(), f0()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(t) {
    this.animation.time = t;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(t) {
    this.animation.speed = t;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(t) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    var t;
    this._animation && this.animation.cancel(), (t = this.keyframeResolver) == null || t.cancel();
  }
}
const V0 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function R0(e) {
  const t = V0.exec(e);
  if (!t)
    return [,];
  const [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
function Rp(e, t, n = 1) {
  const [r, i] = R0(e);
  if (!r)
    return;
  const s = window.getComputedStyle(t).getPropertyValue(r);
  if (s) {
    const o = s.trim();
    return qh(o) ? parseFloat(o) : o;
  }
  return Qa(i) ? Rp(i, t, n + 1) : i;
}
function nu(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
}
const Lp = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...qn
]), L0 = {
  test: (e) => e === "auto",
  parse: (e) => e
}, Np = (e) => (t) => t.test(e), jp = [Jn, N, st, xt, Tv, kv, L0], Oc = (e) => jp.find(Np(e));
function N0(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || ep(e) : !0;
}
const j0 = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function _0(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow")
    return e;
  const [r] = n.match(Xa) || [];
  if (!r)
    return e;
  const i = n.replace(r, "");
  let s = j0.has(t) ? 1 : 0;
  return r !== n && (s *= 100), t + "(" + s + i + ")";
}
const F0 = /\b([a-z-]*)\(.*?\)/gu, _l = {
  ...Ot,
  getAnimatableNone: (e) => {
    const t = e.match(F0);
    return t ? t.map(_0).join(" ") : e;
  }
}, zc = {
  ...Jn,
  transform: Math.round
}, I0 = {
  rotate: xt,
  rotateX: xt,
  rotateY: xt,
  rotateZ: xt,
  scale: Ci,
  scaleX: Ci,
  scaleY: Ci,
  scaleZ: Ci,
  skew: xt,
  skewX: xt,
  skewY: xt,
  distance: N,
  translateX: N,
  translateY: N,
  translateZ: N,
  x: N,
  y: N,
  z: N,
  perspective: N,
  transformPerspective: N,
  opacity: Gr,
  originX: Ec,
  originY: Ec,
  originZ: N
}, ru = {
  // Border props
  borderWidth: N,
  borderTopWidth: N,
  borderRightWidth: N,
  borderBottomWidth: N,
  borderLeftWidth: N,
  borderRadius: N,
  radius: N,
  borderTopLeftRadius: N,
  borderTopRightRadius: N,
  borderBottomRightRadius: N,
  borderBottomLeftRadius: N,
  // Positioning props
  width: N,
  maxWidth: N,
  height: N,
  maxHeight: N,
  top: N,
  right: N,
  bottom: N,
  left: N,
  // Spacing props
  padding: N,
  paddingTop: N,
  paddingRight: N,
  paddingBottom: N,
  paddingLeft: N,
  margin: N,
  marginTop: N,
  marginRight: N,
  marginBottom: N,
  marginLeft: N,
  // Misc
  backgroundPositionX: N,
  backgroundPositionY: N,
  ...I0,
  zIndex: zc,
  // SVG
  fillOpacity: Gr,
  strokeOpacity: Gr,
  numOctaves: zc
}, O0 = {
  ...ru,
  // Color props
  color: te,
  backgroundColor: te,
  outlineColor: te,
  fill: te,
  stroke: te,
  // Border props
  borderColor: te,
  borderTopColor: te,
  borderRightColor: te,
  borderBottomColor: te,
  borderLeftColor: te,
  filter: _l,
  WebkitFilter: _l
}, _p = (e) => O0[e];
function Fp(e, t) {
  let n = _p(e);
  return n !== _l && (n = Ot), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
}
const z0 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function B0(e, t, n) {
  let r = 0, i;
  for (; r < e.length && !i; ) {
    const s = e[r];
    typeof s == "string" && !z0.has(s) && Qr(s).values.length && (i = e[r]), r++;
  }
  if (i && n)
    for (const s of t)
      e[s] = Fp(n, i);
}
class U0 extends tu {
  constructor(t, n, r, i, s) {
    super(t, n, r, i, s, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: r } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let a = 0; a < t.length; a++) {
      let u = t[a];
      if (typeof u == "string" && (u = u.trim(), Qa(u))) {
        const c = Rp(u, n.current);
        c !== void 0 && (t[a] = c), a === t.length - 1 && (this.finalKeyframe = u);
      }
    }
    if (this.resolveNoneKeyframes(), !Lp.has(r) || t.length !== 2)
      return;
    const [i, s] = t, o = Oc(i), l = Oc(s);
    if (o !== l)
      if (jc(o) && jc(l))
        for (let a = 0; a < t.length; a++) {
          const u = t[a];
          typeof u == "string" && (t[a] = parseFloat(u));
        }
      else rn[r] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this, r = [];
    for (let i = 0; i < t.length; i++)
      (t[i] === null || N0(t[i])) && r.push(i);
    r.length && B0(t, r, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: r } = this;
    if (!t || !t.current)
      return;
    r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = rn[r](t.measureViewportBox(), window.getComputedStyle(t.current)), n[0] = this.measuredOrigin;
    const i = n[n.length - 1];
    i !== void 0 && t.getValue(r, i).jump(i, !1);
  }
  measureEndState() {
    var l;
    const { element: t, name: n, unresolvedKeyframes: r } = this;
    if (!t || !t.current)
      return;
    const i = t.getValue(n);
    i && i.jump(this.measuredOrigin, !1);
    const s = r.length - 1, o = r[s];
    r[s] = rn[n](t.measureViewportBox(), window.getComputedStyle(t.current)), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), (l = this.removedTransforms) != null && l.length && this.removedTransforms.forEach(([a, u]) => {
      t.getValue(a).set(u);
    }), this.resolveNoneKeyframes();
  }
}
function $0(e, t, n) {
  if (e instanceof EventTarget)
    return [e];
  if (typeof e == "string") {
    let r = document;
    const i = (n == null ? void 0 : n[e]) ?? r.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e);
}
const Ip = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
function W0(e) {
  return bh(e) && "offsetHeight" in e;
}
const Bc = 30, H0 = (e) => !isNaN(parseFloat(e));
class K0 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(t, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (r) => {
      var s;
      const i = Ce.now();
      if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && ((s = this.events.change) == null || s.notify(this.current), this.dependents))
        for (const o of this.dependents)
          o.dirty();
    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = Ce.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = H0(this.current));
  }
  setPrevFrameValue(t = this.current) {
    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new Ha());
    const r = this.events[t].add(n);
    return t === "change" ? () => {
      r(), H.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : r;
  }
  clearListeners() {
    for (const t in this.events)
      this.events[t].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(t, n) {
    this.passiveEffect = t, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(t) {
    this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t);
  }
  setWithVelocity(t, n, r) {
    this.set(n), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - r;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(t, n = !0) {
    this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    var t;
    (t = this.events.change) == null || t.notify(this.current);
  }
  addDependent(t) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(t);
  }
  removeDependent(t) {
    this.dependents && this.dependents.delete(t);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const t = Ce.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > Bc)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Bc);
    return tp(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(t) {
    return this.stop(), new Promise((n) => {
      this.hasAnimated = !0, this.animation = t(n), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    var t, n;
    (t = this.dependents) == null || t.clear(), (n = this.events.destroy) == null || n.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function Gn(e, t) {
  return new K0(e, t);
}
const { schedule: iu } = /* @__PURE__ */ dp(queueMicrotask, !1), Ge = {
  x: !1,
  y: !1
};
function Op() {
  return Ge.x || Ge.y;
}
function G0(e) {
  return e === "x" || e === "y" ? Ge[e] ? null : (Ge[e] = !0, () => {
    Ge[e] = !1;
  }) : Ge.x || Ge.y ? null : (Ge.x = Ge.y = !0, () => {
    Ge.x = Ge.y = !1;
  });
}
function zp(e, t) {
  const n = $0(e), r = new AbortController(), i = {
    passive: !0,
    ...t,
    signal: r.signal
  };
  return [n, i, () => r.abort()];
}
function Uc(e) {
  return !(e.pointerType === "touch" || Op());
}
function Q0(e, t, n = {}) {
  const [r, i, s] = zp(e, n), o = (l) => {
    if (!Uc(l))
      return;
    const { target: a } = l, u = t(a, l);
    if (typeof u != "function" || !a)
      return;
    const c = (d) => {
      Uc(d) && (u(d), a.removeEventListener("pointerleave", c));
    };
    a.addEventListener("pointerleave", c, i);
  };
  return r.forEach((l) => {
    l.addEventListener("pointerenter", o, i);
  }), s;
}
const Bp = (e, t) => t ? e === t ? !0 : Bp(e, t.parentElement) : !1, su = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1, X0 = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Y0(e) {
  return X0.has(e.tagName) || e.tabIndex !== -1;
}
const Bi = /* @__PURE__ */ new WeakSet();
function $c(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function wo(e, t) {
  e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }));
}
const Z0 = (e, t) => {
  const n = e.currentTarget;
  if (!n)
    return;
  const r = $c(() => {
    if (Bi.has(n))
      return;
    wo(n, "down");
    const i = $c(() => {
      wo(n, "up");
    }), s = () => wo(n, "cancel");
    n.addEventListener("keyup", i, t), n.addEventListener("blur", s, t);
  });
  n.addEventListener("keydown", r, t), n.addEventListener("blur", () => n.removeEventListener("keydown", r), t);
};
function Wc(e) {
  return su(e) && !Op();
}
function J0(e, t, n = {}) {
  const [r, i, s] = zp(e, n), o = (l) => {
    const a = l.currentTarget;
    if (!Wc(l))
      return;
    Bi.add(a);
    const u = t(a, l), c = (y, g) => {
      window.removeEventListener("pointerup", d), window.removeEventListener("pointercancel", f), Bi.has(a) && Bi.delete(a), Wc(y) && typeof u == "function" && u(y, { success: g });
    }, d = (y) => {
      c(y, a === window || a === document || n.useGlobalTarget || Bp(a, y.target));
    }, f = (y) => {
      c(y, !1);
    };
    window.addEventListener("pointerup", d, i), window.addEventListener("pointercancel", f, i);
  };
  return r.forEach((l) => {
    (n.useGlobalTarget ? window : l).addEventListener("pointerdown", o, i), W0(l) && (l.addEventListener("focus", (u) => Z0(u, i)), !Y0(l) && !l.hasAttribute("tabindex") && (l.tabIndex = 0));
  }), s;
}
function Up(e) {
  return bh(e) && "ownerSVGElement" in e;
}
function q0(e) {
  return Up(e) && e.tagName === "svg";
}
const ye = (e) => !!(e && e.getVelocity), b0 = [...jp, te, Ot], e1 = (e) => b0.find(Np(e)), $p = R.createContext({
  transformPagePoint: (e) => e,
  isStatic: !1,
  reducedMotion: "never"
});
function t1(e = !0) {
  const t = R.useContext(za);
  if (t === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: r, register: i } = t, s = R.useId();
  R.useEffect(() => {
    if (e)
      return i(s);
  }, [e]);
  const o = R.useCallback(() => e && r && r(s), [s, r, e]);
  return !n && r ? [!1, o] : [!0];
}
const Wp = R.createContext({ strict: !1 }), Hc = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
}, Qn = {};
for (const e in Hc)
  Qn[e] = {
    isEnabled: (t) => Hc[e].some((n) => !!t[n])
  };
function n1(e) {
  for (const t in e)
    Qn[t] = {
      ...Qn[t],
      ...e[t]
    };
}
const r1 = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport"
]);
function ys(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || r1.has(e);
}
let Hp = (e) => !ys(e);
function i1(e) {
  typeof e == "function" && (Hp = (t) => t.startsWith("on") ? !ys(t) : e(t));
}
try {
  i1(require("@emotion/is-prop-valid").default);
} catch {
}
function s1(e, t, n) {
  const r = {};
  for (const i in e)
    i === "values" && typeof e.values == "object" || (Hp(i) || n === !0 && ys(i) || !t && !ys(i) || // If trying to use native HTML drag events, forward drag listeners
    e.draggable && i.startsWith("onDrag")) && (r[i] = e[i]);
  return r;
}
const Fs = /* @__PURE__ */ R.createContext({});
function Is(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function Xr(e) {
  return typeof e == "string" || Array.isArray(e);
}
const ou = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], lu = ["initial", ...ou];
function Os(e) {
  return Is(e.animate) || lu.some((t) => Xr(e[t]));
}
function Kp(e) {
  return !!(Os(e) || e.variants);
}
function o1(e, t) {
  if (Os(e)) {
    const { initial: n, animate: r } = e;
    return {
      initial: n === !1 || Xr(n) ? n : void 0,
      animate: Xr(r) ? r : void 0
    };
  }
  return e.inherit !== !1 ? t : {};
}
function l1(e) {
  const { initial: t, animate: n } = o1(e, R.useContext(Fs));
  return R.useMemo(() => ({ initial: t, animate: n }), [Kc(t), Kc(n)]);
}
function Kc(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
function Gc(e, t) {
  return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
const ar = {
  correct: (e, t) => {
    if (!t.target)
      return e;
    if (typeof e == "string")
      if (N.test(e))
        e = parseFloat(e);
      else
        return e;
    const n = Gc(e, t.target.x), r = Gc(e, t.target.y);
    return `${n}% ${r}%`;
  }
}, a1 = {
  correct: (e, { treeScale: t, projectionDelta: n }) => {
    const r = e, i = Ot.parse(e);
    if (i.length > 5)
      return r;
    const s = Ot.createTransformer(e), o = typeof i[0] != "number" ? 1 : 0, l = n.x.scale * t.x, a = n.y.scale * t.y;
    i[0 + o] /= l, i[1 + o] /= a;
    const u = Q(l, a, 0.5);
    return typeof i[2 + o] == "number" && (i[2 + o] /= u), typeof i[3 + o] == "number" && (i[3 + o] /= u), s(i);
  }
}, Fl = {
  borderRadius: {
    ...ar,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius"
    ]
  },
  borderTopLeftRadius: ar,
  borderTopRightRadius: ar,
  borderBottomLeftRadius: ar,
  borderBottomRightRadius: ar,
  boxShadow: a1
};
function Gp(e, { layout: t, layoutId: n }) {
  return bn.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Fl[e] || e === "opacity");
}
const u1 = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, c1 = qn.length;
function f1(e, t, n) {
  let r = "", i = !0;
  for (let s = 0; s < c1; s++) {
    const o = qn[s], l = e[o];
    if (l === void 0)
      continue;
    let a = !0;
    if (typeof l == "number" ? a = l === (o.startsWith("scale") ? 1 : 0) : a = parseFloat(l) === 0, !a || n) {
      const u = Ip(l, ru[o]);
      if (!a) {
        i = !1;
        const c = u1[o] || o;
        r += `${c}(${u}) `;
      }
      n && (t[o] = u);
    }
  }
  return r = r.trim(), n ? r = n(t, i ? "" : r) : i && (r = "none"), r;
}
function au(e, t, n) {
  const { style: r, vars: i, transformOrigin: s } = e;
  let o = !1, l = !1;
  for (const a in t) {
    const u = t[a];
    if (bn.has(a)) {
      o = !0;
      continue;
    } else if (pp(a)) {
      i[a] = u;
      continue;
    } else {
      const c = Ip(u, ru[a]);
      a.startsWith("origin") ? (l = !0, s[a] = c) : r[a] = c;
    }
  }
  if (t.transform || (o || n ? r.transform = f1(t, e.transform, n) : r.transform && (r.transform = "none")), l) {
    const { originX: a = "50%", originY: u = "50%", originZ: c = 0 } = s;
    r.transformOrigin = `${a} ${u} ${c}`;
  }
}
const uu = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Qp(e, t, n) {
  for (const r in t)
    !ye(t[r]) && !Gp(r, n) && (e[r] = t[r]);
}
function d1({ transformTemplate: e }, t) {
  return R.useMemo(() => {
    const n = uu();
    return au(n, t, e), Object.assign({}, n.vars, n.style);
  }, [t]);
}
function h1(e, t) {
  const n = e.style || {}, r = {};
  return Qp(r, n, e), Object.assign(r, d1(e, t)), r;
}
function p1(e, t) {
  const n = {}, r = h1(e, t);
  return e.drag && e.dragListener !== !1 && (n.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = r, n;
}
const m1 = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, y1 = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function g1(e, t, n = 1, r = 0, i = !0) {
  e.pathLength = 1;
  const s = i ? m1 : y1;
  e[s.offset] = N.transform(-r);
  const o = N.transform(t), l = N.transform(n);
  e[s.array] = `${o} ${l}`;
}
function Xp(e, {
  attrX: t,
  attrY: n,
  attrScale: r,
  pathLength: i,
  pathSpacing: s = 1,
  pathOffset: o = 0,
  // This is object creation, which we try to avoid per-frame.
  ...l
}, a, u, c) {
  if (au(e, l, u), a) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const { attrs: d, style: f } = e;
  d.transform && (f.transform = d.transform, delete d.transform), (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%", delete d.transformOrigin), f.transform && (f.transformBox = (c == null ? void 0 : c.transformBox) ?? "fill-box", delete d.transformBox), t !== void 0 && (d.x = t), n !== void 0 && (d.y = n), r !== void 0 && (d.scale = r), i !== void 0 && g1(d, i, s, o, !1);
}
const Yp = () => ({
  ...uu(),
  attrs: {}
}), Zp = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function v1(e, t, n, r) {
  const i = R.useMemo(() => {
    const s = Yp();
    return Xp(s, t, Zp(r), e.transformTemplate, e.style), {
      ...s.attrs,
      style: { ...s.style }
    };
  }, [t]);
  if (e.style) {
    const s = {};
    Qp(s, e.style, e), i.style = { ...s, ...i.style };
  }
  return i;
}
const w1 = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function cu(e) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof e != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    e.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(w1.indexOf(e) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(e))
    )
  );
}
function x1(e, t, n, { latestValues: r }, i, s = !1) {
  const l = (cu(e) ? v1 : p1)(t, r, i, e), a = s1(t, typeof e == "string", s), u = e !== R.Fragment ? { ...a, ...l, ref: n } : {}, { children: c } = t, d = R.useMemo(() => ye(c) ? c.get() : c, [c]);
  return R.createElement(e, {
    ...u,
    children: d
  });
}
function Qc(e) {
  const t = [{}, {}];
  return e == null || e.values.forEach((n, r) => {
    t[0][r] = n.get(), t[1][r] = n.getVelocity();
  }), t;
}
function fu(e, t, n, r) {
  if (typeof t == "function") {
    const [i, s] = Qc(r);
    t = t(n !== void 0 ? n : e.custom, i, s);
  }
  if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
    const [i, s] = Qc(r);
    t = t(n !== void 0 ? n : e.custom, i, s);
  }
  return t;
}
function Ui(e) {
  return ye(e) ? e.get() : e;
}
function S1({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
  return {
    latestValues: k1(n, r, i, e),
    renderState: t()
  };
}
function k1(e, t, n, r) {
  const i = {}, s = r(e, {});
  for (const f in s)
    i[f] = Ui(s[f]);
  let { initial: o, animate: l } = e;
  const a = Os(e), u = Kp(e);
  t && u && !a && e.inherit !== !1 && (o === void 0 && (o = t.initial), l === void 0 && (l = t.animate));
  let c = n ? n.initial === !1 : !1;
  c = c || o === !1;
  const d = c ? l : o;
  if (d && typeof d != "boolean" && !Is(d)) {
    const f = Array.isArray(d) ? d : [d];
    for (let y = 0; y < f.length; y++) {
      const g = fu(e, f[y]);
      if (g) {
        const { transitionEnd: w, transition: T, ...p } = g;
        for (const h in p) {
          let m = p[h];
          if (Array.isArray(m)) {
            const x = c ? m.length - 1 : 0;
            m = m[x];
          }
          m !== null && (i[h] = m);
        }
        for (const h in w)
          i[h] = w[h];
      }
    }
  }
  return i;
}
const Jp = (e) => (t, n) => {
  const r = R.useContext(Fs), i = R.useContext(za), s = () => S1(e, t, r, i);
  return n ? s() : nv(s);
};
function du(e, t, n) {
  var s;
  const { style: r } = e, i = {};
  for (const o in r)
    (ye(r[o]) || t.style && ye(t.style[o]) || Gp(o, e) || ((s = n == null ? void 0 : n.getValue(o)) == null ? void 0 : s.liveStyle) !== void 0) && (i[o] = r[o]);
  return i;
}
const T1 = /* @__PURE__ */ Jp({
  scrapeMotionValuesFromProps: du,
  createRenderState: uu
});
function qp(e, t, n) {
  const r = du(e, t, n);
  for (const i in e)
    if (ye(e[i]) || ye(t[i])) {
      const s = qn.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
      r[s] = e[i];
    }
  return r;
}
const P1 = /* @__PURE__ */ Jp({
  scrapeMotionValuesFromProps: qp,
  createRenderState: Yp
}), C1 = Symbol.for("motionComponentSymbol");
function An(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function E1(e, t, n) {
  return R.useCallback(
    (r) => {
      r && e.onMount && e.onMount(r), t && (r ? t.mount(r) : t.unmount()), n && (typeof n == "function" ? n(r) : An(n) && (n.current = r));
    },
    /**
     * Include externalRef in dependencies to ensure the callback updates
     * when the ref changes, allowing proper ref forwarding.
     */
    [t]
  );
}
const hu = (e) => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(), M1 = "framerAppearId", bp = "data-" + hu(M1), em = R.createContext({});
function A1(e, t, n, r, i) {
  var w, T;
  const { visualElement: s } = R.useContext(Fs), o = R.useContext(Wp), l = R.useContext(za), a = R.useContext($p).reducedMotion, u = R.useRef(null);
  r = r || o.renderer, !u.current && r && (u.current = r(e, {
    visualState: t,
    parent: s,
    props: n,
    presenceContext: l,
    blockInitialAnimation: l ? l.initial === !1 : !1,
    reducedMotionConfig: a
  }));
  const c = u.current, d = R.useContext(em);
  c && !c.projection && i && (c.type === "html" || c.type === "svg") && D1(u.current, n, i, d);
  const f = R.useRef(!1);
  R.useInsertionEffect(() => {
    c && f.current && c.update(n, l);
  });
  const y = n[bp], g = R.useRef(!!y && !((w = window.MotionHandoffIsComplete) != null && w.call(window, y)) && ((T = window.MotionHasOptimisedAnimation) == null ? void 0 : T.call(window, y)));
  return rv(() => {
    c && (f.current = !0, window.MotionIsMounted = !0, c.updateFeatures(), c.scheduleRenderMicrotask(), g.current && c.animationState && c.animationState.animateChanges());
  }), R.useEffect(() => {
    c && (!g.current && c.animationState && c.animationState.animateChanges(), g.current && (queueMicrotask(() => {
      var p;
      (p = window.MotionHandoffMarkAsComplete) == null || p.call(window, y);
    }), g.current = !1), c.enteringChildren = void 0);
  }), c;
}
function D1(e, t, n, r) {
  const { layoutId: i, layout: s, drag: o, dragConstraints: l, layoutScroll: a, layoutRoot: u, layoutCrossfade: c } = t;
  e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : tm(e.parent)), e.projection.setOptions({
    layoutId: i,
    layout: s,
    alwaysMeasureLayout: !!o || l && An(l),
    visualElement: e,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof s == "string" ? s : "both",
    initialPromotionConfig: r,
    crossfade: c,
    layoutScroll: a,
    layoutRoot: u
  });
}
function tm(e) {
  if (e)
    return e.options.allowProjection !== !1 ? e.projection : tm(e.parent);
}
function xo(e, { forwardMotionProps: t = !1 } = {}, n, r) {
  n && n1(n);
  const i = cu(e) ? P1 : T1;
  function s(l, a) {
    let u;
    const c = {
      ...R.useContext($p),
      ...l,
      layoutId: V1(l)
    }, { isStatic: d } = c, f = l1(l), y = i(l, d);
    if (!d && Oa) {
      R1();
      const g = L1(c);
      u = g.MeasureLayout, f.visualElement = A1(e, y, c, r, g.ProjectionNode);
    }
    return M.jsxs(Fs.Provider, { value: f, children: [u && f.visualElement ? M.jsx(u, { visualElement: f.visualElement, ...c }) : null, x1(e, l, E1(y, f.visualElement, a), y, d, t)] });
  }
  s.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const o = R.forwardRef(s);
  return o[C1] = e, o;
}
function V1({ layoutId: e }) {
  const t = R.useContext(Jh).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function R1(e, t) {
  R.useContext(Wp).strict;
}
function L1(e) {
  const { drag: t, layout: n } = Qn;
  if (!t && !n)
    return {};
  const r = { ...t, ...n };
  return {
    MeasureLayout: t != null && t.isEnabled(e) || n != null && n.isEnabled(e) ? r.MeasureLayout : void 0,
    ProjectionNode: r.ProjectionNode
  };
}
function N1(e, t) {
  if (typeof Proxy > "u")
    return xo;
  const n = /* @__PURE__ */ new Map(), r = (s, o) => xo(s, o, e, t), i = (s, o) => r(s, o);
  return new Proxy(i, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (s, o) => o === "create" ? r : (n.has(o) || n.set(o, xo(o, void 0, e, t)), n.get(o))
  });
}
function nm({ top: e, left: t, right: n, bottom: r }) {
  return {
    x: { min: t, max: n },
    y: { min: e, max: r }
  };
}
function j1({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function _1(e, t) {
  if (!t)
    return e;
  const n = t({ x: e.left, y: e.top }), r = t({ x: e.right, y: e.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: r.y,
    right: r.x
  };
}
function So(e) {
  return e === void 0 || e === 1;
}
function Il({ scale: e, scaleX: t, scaleY: n }) {
  return !So(e) || !So(t) || !So(n);
}
function Yt(e) {
  return Il(e) || rm(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function rm(e) {
  return Xc(e.x) || Xc(e.y);
}
function Xc(e) {
  return e && e !== "0%";
}
function gs(e, t, n) {
  const r = e - n, i = t * r;
  return n + i;
}
function Yc(e, t, n, r, i) {
  return i !== void 0 && (e = gs(e, i, r)), gs(e, n, r) + t;
}
function Ol(e, t = 0, n = 1, r, i) {
  e.min = Yc(e.min, t, n, r, i), e.max = Yc(e.max, t, n, r, i);
}
function im(e, { x: t, y: n }) {
  Ol(e.x, t.translate, t.scale, t.originPoint), Ol(e.y, n.translate, n.scale, n.originPoint);
}
const Zc = 0.999999999999, Jc = 1.0000000000001;
function F1(e, t, n, r = !1) {
  const i = n.length;
  if (!i)
    return;
  t.x = t.y = 1;
  let s, o;
  for (let l = 0; l < i; l++) {
    s = n[l], o = s.projectionDelta;
    const { visualElement: a } = s.options;
    a && a.props.style && a.props.style.display === "contents" || (r && s.options.layoutScroll && s.scroll && s !== s.root && Vn(e, {
      x: -s.scroll.offset.x,
      y: -s.scroll.offset.y
    }), o && (t.x *= o.x.scale, t.y *= o.y.scale, im(e, o)), r && Yt(s.latestValues) && Vn(e, s.latestValues));
  }
  t.x < Jc && t.x > Zc && (t.x = 1), t.y < Jc && t.y > Zc && (t.y = 1);
}
function Dn(e, t) {
  e.min = e.min + t, e.max = e.max + t;
}
function qc(e, t, n, r, i = 0.5) {
  const s = Q(e.min, e.max, i);
  Ol(e, t, n, s, r);
}
function Vn(e, t) {
  qc(e.x, t.x, t.scaleX, t.scale, t.originX), qc(e.y, t.y, t.scaleY, t.scale, t.originY);
}
function sm(e, t) {
  return nm(_1(e.getBoundingClientRect(), t));
}
function I1(e, t, n) {
  const r = sm(e, n), { scroll: i } = t;
  return i && (Dn(r.x, i.offset.x), Dn(r.y, i.offset.y)), r;
}
const bc = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Rn = () => ({
  x: bc(),
  y: bc()
}), ef = () => ({ min: 0, max: 0 }), re = () => ({
  x: ef(),
  y: ef()
}), vs = { current: null }, pu = { current: !1 };
function om() {
  if (pu.current = !0, !!Oa)
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"), t = () => vs.current = e.matches;
      e.addEventListener("change", t), t();
    } else
      vs.current = !1;
}
const O1 = /* @__PURE__ */ new WeakMap();
function z1(e, t, n) {
  for (const r in t) {
    const i = t[r], s = n[r];
    if (ye(i))
      e.addValue(r, i);
    else if (ye(s))
      e.addValue(r, Gn(i, { owner: e }));
    else if (s !== i)
      if (e.hasValue(r)) {
        const o = e.getValue(r);
        o.liveStyle === !0 ? o.jump(i) : o.hasAnimated || o.set(i);
      } else {
        const o = e.getStaticValue(r);
        e.addValue(r, Gn(o !== void 0 ? o : i, { owner: e }));
      }
  }
  for (const r in n)
    t[r] === void 0 && e.removeValue(r);
  return t;
}
const tf = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
class B1 {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(t, n, r) {
    return {};
  }
  constructor({ parent: t, props: n, presenceContext: r, reducedMotionConfig: i, blockInitialAnimation: s, visualState: o }, l = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = tu, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const f = Ce.now();
      this.renderScheduledAt < f && (this.renderScheduledAt = f, H.render(this.render, !1, !0));
    };
    const { latestValues: a, renderState: u } = o;
    this.latestValues = a, this.baseTarget = { ...a }, this.initialValues = n.initial ? { ...a } : {}, this.renderState = u, this.parent = t, this.props = n, this.presenceContext = r, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.options = l, this.blockInitialAnimation = !!s, this.isControllingVariants = Os(n), this.isVariantNode = Kp(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t && t.current);
    const { willChange: c, ...d } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const f in d) {
      const y = d[f];
      a[f] !== void 0 && ye(y) && y.set(a[f]);
    }
  }
  mount(t) {
    var n;
    this.current = t, O1.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((r, i) => this.bindToMotionValue(i, r)), pu.current || om(), this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : vs.current, (n = this.parent) == null || n.addChild(this), this.update(this.props, this.presenceContext);
  }
  unmount() {
    var t;
    this.projection && this.projection.unmount(), It(this.notifyUpdate), It(this.render), this.valueSubscriptions.forEach((n) => n()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (t = this.parent) == null || t.removeChild(this);
    for (const n in this.events)
      this.events[n].clear();
    for (const n in this.features) {
      const r = this.features[n];
      r && (r.unmount(), r.isMounted = !1);
    }
    this.current = null;
  }
  addChild(t) {
    this.children.add(t), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(t);
  }
  removeChild(t) {
    this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t);
  }
  bindToMotionValue(t, n) {
    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
    const r = bn.has(t);
    r && this.onBindTransform && this.onBindTransform();
    const i = n.on("change", (o) => {
      this.latestValues[t] = o, this.props.onUpdate && H.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let s;
    window.MotionCheckAppearSync && (s = window.MotionCheckAppearSync(this, t, n)), this.valueSubscriptions.set(t, () => {
      i(), s && s(), n.owner && n.stop();
    });
  }
  sortNodePosition(t) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in Qn) {
      const n = Qn[t];
      if (!n)
        continue;
      const { isEnabled: r, Feature: i } = n;
      if (!this.features[t] && i && r(this.props) && (this.features[t] = new i(this)), this.features[t]) {
        const s = this.features[t];
        s.isMounted ? s.update() : (s.mount(), s.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : re();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(t, n) {
    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let r = 0; r < tf.length; r++) {
      const i = tf[r];
      this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
      const s = "on" + i, o = t[s];
      o && (this.propEventSubscriptions[i] = this.on(i, o));
    }
    this.prevMotionValues = z1(this, this.scrapeMotionValuesFromProps(t, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return n.variantChildren && n.variantChildren.add(t), () => n.variantChildren.delete(t);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(t, n) {
    const r = this.values.get(t);
    n !== r && (r && this.removeValue(t), this.bindToMotionValue(t, n), this.values.set(t, n), this.latestValues[t] = n.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    n && (n(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t])
      return this.props.values[t];
    let r = this.values.get(t);
    return r === void 0 && n !== void 0 && (r = Gn(n === null ? void 0 : n, { owner: this }), this.addValue(t, r)), r;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(t, n) {
    let r = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
    return r != null && (typeof r == "string" && (qh(r) || ep(r)) ? r = parseFloat(r) : !e1(r) && Ot.test(n) && (r = Fp(t, n)), this.setBaseTarget(t, ye(r) ? r.get() : r)), ye(r) ? r.get() : r;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(t) {
    var s;
    const { initial: n } = this.props;
    let r;
    if (typeof n == "string" || typeof n == "object") {
      const o = fu(this.props, n, (s = this.presenceContext) == null ? void 0 : s.custom);
      o && (r = o[t]);
    }
    if (n && r !== void 0)
      return r;
    const i = this.getBaseTargetFromProps(this.props, t);
    return i !== void 0 && !ye(i) ? i : this.initialValues[t] !== void 0 && r === void 0 ? void 0 : this.baseTarget[t];
  }
  on(t, n) {
    return this.events[t] || (this.events[t] = new Ha()), this.events[t].add(n);
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
  scheduleRenderMicrotask() {
    iu.render(this.render);
  }
}
class lm extends B1 {
  constructor() {
    super(...arguments), this.KeyframeResolver = U0;
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    return t.style ? t.style[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: r }) {
    delete n[t], delete r[t];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    ye(t) && (this.childSubscription = t.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
function am(e, { style: t, vars: n }, r, i) {
  const s = e.style;
  let o;
  for (o in t)
    s[o] = t[o];
  i == null || i.applyProjectionStyles(s, r);
  for (o in n)
    s.setProperty(o, n[o]);
}
function U1(e) {
  return window.getComputedStyle(e);
}
class $1 extends lm {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = am;
  }
  readValueFromInstance(t, n) {
    var r;
    if (bn.has(n))
      return (r = this.projection) != null && r.isProjecting ? Dl(n) : o0(t, n);
    {
      const i = U1(t), s = (pp(n) ? i.getPropertyValue(n) : i[n]) || 0;
      return typeof s == "string" ? s.trim() : s;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return sm(t, n);
  }
  build(t, n, r) {
    au(t, n, r.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return du(t, n, r);
  }
}
const um = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]);
function W1(e, t, n, r) {
  am(e, t, void 0, r);
  for (const i in t.attrs)
    e.setAttribute(um.has(i) ? i : hu(i), t.attrs[i]);
}
class H1 extends lm {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = re;
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (bn.has(n)) {
      const r = _p(n);
      return r && r.default || 0;
    }
    return n = um.has(n) ? n : hu(n), t.getAttribute(n);
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return qp(t, n, r);
  }
  build(t, n, r) {
    Xp(t, n, this.isSVGTag, r.transformTemplate, r.style);
  }
  renderInstance(t, n, r, i) {
    W1(t, n, r, i);
  }
  mount(t) {
    this.isSVGTag = Zp(t.tagName), super.mount(t);
  }
}
const K1 = (e, t) => cu(e) ? new H1(t) : new $1(t, {
  allowProjection: e !== R.Fragment
});
function On(e, t, n) {
  const r = e.getProps();
  return fu(r, t, n !== void 0 ? n : r.custom, e);
}
const zl = (e) => Array.isArray(e);
function G1(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Gn(n));
}
function Q1(e) {
  return zl(e) ? e[e.length - 1] || 0 : e;
}
function X1(e, t) {
  const n = On(e, t);
  let { transitionEnd: r = {}, transition: i = {}, ...s } = n || {};
  s = { ...s, ...r };
  for (const o in s) {
    const l = Q1(s[o]);
    G1(e, o, l);
  }
}
function Y1(e) {
  return !!(ye(e) && e.add);
}
function Bl(e, t) {
  const n = e.getValue("willChange");
  if (Y1(n))
    return n.add(t);
  if (!n && yt.WillChange) {
    const r = new yt.WillChange("auto");
    e.addValue("willChange", r), r.add(t);
  }
}
function cm(e) {
  return e.props[bp];
}
const Z1 = (e) => e !== null;
function J1(e, { repeat: t, repeatType: n = "loop" }, r) {
  const i = e.filter(Z1), s = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
  return i[s];
}
const q1 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, b1 = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), ew = {
  type: "keyframes",
  duration: 0.8
}, tw = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, nw = (e, { keyframes: t }) => t.length > 2 ? ew : bn.has(e) ? e.startsWith("scale") ? b1(t[1]) : q1 : tw;
function rw({ when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: i, repeat: s, repeatType: o, repeatDelay: l, from: a, elapsed: u, ...c }) {
  return !!Object.keys(c).length;
}
const mu = (e, t, n, r = {}, i, s) => (o) => {
  const l = nu(r, e) || {}, a = l.delay || r.delay || 0;
  let { elapsed: u = 0 } = r;
  u = u - /* @__PURE__ */ it(a);
  const c = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: t.getVelocity(),
    ...l,
    delay: -u,
    onUpdate: (f) => {
      t.set(f), l.onUpdate && l.onUpdate(f);
    },
    onComplete: () => {
      o(), l.onComplete && l.onComplete();
    },
    name: e,
    motionValue: t,
    element: s ? void 0 : i
  };
  rw(l) || Object.assign(c, nw(e, c)), c.duration && (c.duration = /* @__PURE__ */ it(c.duration)), c.repeatDelay && (c.repeatDelay = /* @__PURE__ */ it(c.repeatDelay)), c.from !== void 0 && (c.keyframes[0] = c.from);
  let d = !1;
  if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (jl(c), c.delay === 0 && (d = !0)), (yt.instantAnimations || yt.skipAnimations) && (d = !0, jl(c), c.delay = 0), c.allowFlatten = !l.type && !l.ease, d && !s && t.get() !== void 0) {
    const f = J1(c.keyframes, l);
    if (f !== void 0) {
      H.update(() => {
        c.onUpdate(f), c.onComplete();
      });
      return;
    }
  }
  return l.isSync ? new eu(c) : new D0(c);
};
function iw({ protectedKeys: e, needsAnimating: t }, n) {
  const r = e.hasOwnProperty(n) && t[n] !== !0;
  return t[n] = !1, r;
}
function fm(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  let { transition: s = e.getDefaultTransition(), transitionEnd: o, ...l } = t;
  r && (s = r);
  const a = [], u = i && e.animationState && e.animationState.getState()[i];
  for (const c in l) {
    const d = e.getValue(c, e.latestValues[c] ?? null), f = l[c];
    if (f === void 0 || u && iw(u, c))
      continue;
    const y = {
      delay: n,
      ...nu(s || {}, c)
    }, g = d.get();
    if (g !== void 0 && !d.isAnimating && !Array.isArray(f) && f === g && !y.velocity)
      continue;
    let w = !1;
    if (window.MotionHandoffAnimation) {
      const p = cm(e);
      if (p) {
        const h = window.MotionHandoffAnimation(p, c, H);
        h !== null && (y.startTime = h, w = !0);
      }
    }
    Bl(e, c), d.start(mu(c, d, f, e.shouldReduceMotion && Lp.has(c) ? { type: !1 } : y, e, w));
    const T = d.animation;
    T && a.push(T);
  }
  return o && Promise.all(a).then(() => {
    H.update(() => {
      o && X1(e, o);
    });
  }), a;
}
function dm(e, t, n, r = 0, i = 1) {
  const s = Array.from(e).sort((u, c) => u.sortNodePosition(c)).indexOf(t), o = e.size, l = (o - 1) * r;
  return typeof n == "function" ? n(s, o) : i === 1 ? s * r : l - s * r;
}
function Ul(e, t, n = {}) {
  var a;
  const r = On(e, t, n.type === "exit" ? (a = e.presenceContext) == null ? void 0 : a.custom : void 0);
  let { transition: i = e.getDefaultTransition() || {} } = r || {};
  n.transitionOverride && (i = n.transitionOverride);
  const s = r ? () => Promise.all(fm(e, r, n)) : () => Promise.resolve(), o = e.variantChildren && e.variantChildren.size ? (u = 0) => {
    const { delayChildren: c = 0, staggerChildren: d, staggerDirection: f } = i;
    return sw(e, t, u, c, d, f, n);
  } : () => Promise.resolve(), { when: l } = i;
  if (l) {
    const [u, c] = l === "beforeChildren" ? [s, o] : [o, s];
    return u().then(() => c());
  } else
    return Promise.all([s(), o(n.delay)]);
}
function sw(e, t, n = 0, r = 0, i = 0, s = 1, o) {
  const l = [];
  for (const a of e.variantChildren)
    a.notify("AnimationStart", t), l.push(Ul(a, t, {
      ...o,
      delay: n + (typeof r == "function" ? 0 : r) + dm(e.variantChildren, a, r, i, s)
    }).then(() => a.notify("AnimationComplete", t)));
  return Promise.all(l);
}
function ow(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let r;
  if (Array.isArray(t)) {
    const i = t.map((s) => Ul(e, s, n));
    r = Promise.all(i);
  } else if (typeof t == "string")
    r = Ul(e, t, n);
  else {
    const i = typeof t == "function" ? On(e, t, n.custom) : t;
    r = Promise.all(fm(e, i, n));
  }
  return r.then(() => {
    e.notify("AnimationComplete", t);
  });
}
function hm(e, t) {
  if (!Array.isArray(t))
    return !1;
  const n = t.length;
  if (n !== e.length)
    return !1;
  for (let r = 0; r < n; r++)
    if (t[r] !== e[r])
      return !1;
  return !0;
}
const lw = lu.length;
function pm(e) {
  if (!e)
    return;
  if (!e.isControllingVariants) {
    const n = e.parent ? pm(e.parent) || {} : {};
    return e.props.initial !== void 0 && (n.initial = e.props.initial), n;
  }
  const t = {};
  for (let n = 0; n < lw; n++) {
    const r = lu[n], i = e.props[r];
    (Xr(i) || i === !1) && (t[r] = i);
  }
  return t;
}
const aw = [...ou].reverse(), uw = ou.length;
function cw(e) {
  return (t) => Promise.all(t.map(({ animation: n, options: r }) => ow(e, n, r)));
}
function fw(e) {
  let t = cw(e), n = nf(), r = !0;
  const i = (a) => (u, c) => {
    var f;
    const d = On(e, c, a === "exit" ? (f = e.presenceContext) == null ? void 0 : f.custom : void 0);
    if (d) {
      const { transition: y, transitionEnd: g, ...w } = d;
      u = { ...u, ...w, ...g };
    }
    return u;
  };
  function s(a) {
    t = a(e);
  }
  function o(a) {
    const { props: u } = e, c = pm(e.parent) || {}, d = [], f = /* @__PURE__ */ new Set();
    let y = {}, g = 1 / 0;
    for (let T = 0; T < uw; T++) {
      const p = aw[T], h = n[p], m = u[p] !== void 0 ? u[p] : c[p], x = Xr(m), S = p === a ? h.isActive : null;
      S === !1 && (g = T);
      let P = m === c[p] && m !== u[p] && x;
      if (P && r && e.manuallyAnimateOnMount && (P = !1), h.protectedKeys = { ...y }, // If it isn't active and hasn't *just* been set as inactive
      !h.isActive && S === null || // If we didn't and don't have any defined prop for this animation type
      !m && !h.prevProp || // Or if the prop doesn't define an animation
      Is(m) || typeof m == "boolean")
        continue;
      const C = dw(h.prevProp, m);
      let v = C || // If we're making this variant active, we want to always make it active
      p === a && h.isActive && !P && x || // If we removed a higher-priority variant (i is in reverse order)
      T > g && x, A = !1;
      const V = Array.isArray(m) ? m : [m];
      let F = V.reduce(i(p), {});
      S === !1 && (F = {});
      const { prevResolvedValues: Z = {} } = h, $ = {
        ...Z,
        ...F
      }, vt = (b) => {
        v = !0, f.has(b) && (A = !0, f.delete(b)), h.needsAnimating[b] = !0;
        const E = e.getValue(b);
        E && (E.liveStyle = !1);
      };
      for (const b in $) {
        const E = F[b], L = Z[b];
        if (y.hasOwnProperty(b))
          continue;
        let j = !1;
        zl(E) && zl(L) ? j = !hm(E, L) : j = E !== L, j ? E != null ? vt(b) : f.add(b) : E !== void 0 && f.has(b) ? vt(b) : h.protectedKeys[b] = !0;
      }
      h.prevProp = m, h.prevResolvedValues = F, h.isActive && (y = { ...y, ...F }), r && e.blockInitialAnimation && (v = !1);
      const Wt = P && C;
      v && (!Wt || A) && d.push(...V.map((b) => {
        const E = { type: p };
        if (typeof b == "string" && r && !Wt && e.manuallyAnimateOnMount && e.parent) {
          const { parent: L } = e, j = On(L, b);
          if (L.enteringChildren && j) {
            const { delayChildren: K } = j.transition || {};
            E.delay = dm(L.enteringChildren, e, K);
          }
        }
        return {
          animation: b,
          options: E
        };
      }));
    }
    if (f.size) {
      const T = {};
      if (typeof u.initial != "boolean") {
        const p = On(e, Array.isArray(u.initial) ? u.initial[0] : u.initial);
        p && p.transition && (T.transition = p.transition);
      }
      f.forEach((p) => {
        const h = e.getBaseTarget(p), m = e.getValue(p);
        m && (m.liveStyle = !0), T[p] = h ?? null;
      }), d.push({ animation: T });
    }
    let w = !!d.length;
    return r && (u.initial === !1 || u.initial === u.animate) && !e.manuallyAnimateOnMount && (w = !1), r = !1, w ? t(d) : Promise.resolve();
  }
  function l(a, u) {
    var d;
    if (n[a].isActive === u)
      return Promise.resolve();
    (d = e.variantChildren) == null || d.forEach((f) => {
      var y;
      return (y = f.animationState) == null ? void 0 : y.setActive(a, u);
    }), n[a].isActive = u;
    const c = o(a);
    for (const f in n)
      n[f].protectedKeys = {};
    return c;
  }
  return {
    animateChanges: o,
    setActive: l,
    setAnimateFunction: s,
    getState: () => n,
    reset: () => {
      n = nf();
    }
  };
}
function dw(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !hm(t, e) : !1;
}
function Gt(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function nf() {
  return {
    animate: Gt(!0),
    whileInView: Gt(),
    whileHover: Gt(),
    whileTap: Gt(),
    whileDrag: Gt(),
    whileFocus: Gt(),
    exit: Gt()
  };
}
class $t {
  constructor(t) {
    this.isMounted = !1, this.node = t;
  }
  update() {
  }
}
class hw extends $t {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(t) {
    super(t), t.animationState || (t.animationState = fw(t));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    Is(t) && (this.unmountControls = t.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(), { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    this.node.animationState.reset(), (t = this.unmountControls) == null || t.call(this);
  }
}
let pw = 0;
class mw extends $t {
  constructor() {
    super(...arguments), this.id = pw++;
  }
  update() {
    if (!this.node.presenceContext)
      return;
    const { isPresent: t, onExitComplete: n } = this.node.presenceContext, { isPresent: r } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === r)
      return;
    const i = this.node.animationState.setActive("exit", !t);
    n && !t && i.then(() => {
      n(this.id);
    });
  }
  mount() {
    const { register: t, onExitComplete: n } = this.node.presenceContext || {};
    n && n(this.id), t && (this.unmount = t(this.id));
  }
  unmount() {
  }
}
const yw = {
  animation: {
    Feature: hw
  },
  exit: {
    Feature: mw
  }
};
function Yr(e, t, n, r = { passive: !0 }) {
  return e.addEventListener(t, n, r), () => e.removeEventListener(t, n);
}
function ii(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
const gw = (e) => (t) => su(t) && e(t, ii(t));
function Er(e, t, n, r) {
  return Yr(e, t, gw(n), r);
}
const mm = 1e-4, vw = 1 - mm, ww = 1 + mm, ym = 0.01, xw = 0 - ym, Sw = 0 + ym;
function we(e) {
  return e.max - e.min;
}
function kw(e, t, n) {
  return Math.abs(e - t) <= n;
}
function rf(e, t, n, r = 0.5) {
  e.origin = r, e.originPoint = Q(t.min, t.max, e.origin), e.scale = we(n) / we(t), e.translate = Q(n.min, n.max, e.origin) - e.originPoint, (e.scale >= vw && e.scale <= ww || isNaN(e.scale)) && (e.scale = 1), (e.translate >= xw && e.translate <= Sw || isNaN(e.translate)) && (e.translate = 0);
}
function Mr(e, t, n, r) {
  rf(e.x, t.x, n.x, r ? r.originX : void 0), rf(e.y, t.y, n.y, r ? r.originY : void 0);
}
function sf(e, t, n) {
  e.min = n.min + t.min, e.max = e.min + we(t);
}
function Tw(e, t, n) {
  sf(e.x, t.x, n.x), sf(e.y, t.y, n.y);
}
function of(e, t, n) {
  e.min = t.min - n.min, e.max = e.min + we(t);
}
function ws(e, t, n) {
  of(e.x, t.x, n.x), of(e.y, t.y, n.y);
}
function _e(e) {
  return [e("x"), e("y")];
}
const gm = ({ current: e }) => e ? e.ownerDocument.defaultView : null, lf = (e, t) => Math.abs(e - t);
function Pw(e, t) {
  const n = lf(e.x, t.x), r = lf(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
class vm {
  constructor(t, n, { transformPagePoint: r, contextWindow: i = window, dragSnapToOrigin: s = !1, distanceThreshold: o = 3 } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const f = To(this.lastMoveEventInfo, this.history), y = this.startEvent !== null, g = Pw(f.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!y && !g)
        return;
      const { point: w } = f, { timestamp: T } = ce;
      this.history.push({ ...w, timestamp: T });
      const { onStart: p, onMove: h } = this.handlers;
      y || (p && p(this.lastMoveEvent, f), this.startEvent = this.lastMoveEvent), h && h(this.lastMoveEvent, f);
    }, this.handlePointerMove = (f, y) => {
      this.lastMoveEvent = f, this.lastMoveEventInfo = ko(y, this.transformPagePoint), H.update(this.updatePoint, !0);
    }, this.handlePointerUp = (f, y) => {
      this.end();
      const { onEnd: g, onSessionEnd: w, resumeAnimation: T } = this.handlers;
      if (this.dragSnapToOrigin && T && T(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const p = To(f.type === "pointercancel" ? this.lastMoveEventInfo : ko(y, this.transformPagePoint), this.history);
      this.startEvent && g && g(f, p), w && w(f, p);
    }, !su(t))
      return;
    this.dragSnapToOrigin = s, this.handlers = n, this.transformPagePoint = r, this.distanceThreshold = o, this.contextWindow = i || window;
    const l = ii(t), a = ko(l, this.transformPagePoint), { point: u } = a, { timestamp: c } = ce;
    this.history = [{ ...u, timestamp: c }];
    const { onSessionStart: d } = n;
    d && d(t, To(a, this.history)), this.removeListeners = ti(Er(this.contextWindow, "pointermove", this.handlePointerMove), Er(this.contextWindow, "pointerup", this.handlePointerUp), Er(this.contextWindow, "pointercancel", this.handlePointerUp));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    this.removeListeners && this.removeListeners(), It(this.updatePoint);
  }
}
function ko(e, t) {
  return t ? { point: t(e.point) } : e;
}
function af(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function To({ point: e }, t) {
  return {
    point: e,
    delta: af(e, wm(t)),
    offset: af(e, Cw(t)),
    velocity: Ew(t, 0.1)
  };
}
function Cw(e) {
  return e[0];
}
function wm(e) {
  return e[e.length - 1];
}
function Ew(e, t) {
  if (e.length < 2)
    return { x: 0, y: 0 };
  let n = e.length - 1, r = null;
  const i = wm(e);
  for (; n >= 0 && (r = e[n], !(i.timestamp - r.timestamp > /* @__PURE__ */ it(t))); )
    n--;
  if (!r)
    return { x: 0, y: 0 };
  const s = /* @__PURE__ */ ze(i.timestamp - r.timestamp);
  if (s === 0)
    return { x: 0, y: 0 };
  const o = {
    x: (i.x - r.x) / s,
    y: (i.y - r.y) / s
  };
  return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o;
}
function Mw(e, { min: t, max: n }, r) {
  return t !== void 0 && e < t ? e = r ? Q(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? Q(n, e, r.max) : Math.min(e, n)), e;
}
function uf(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
  };
}
function Aw(e, { top: t, left: n, bottom: r, right: i }) {
  return {
    x: uf(e.x, n, i),
    y: uf(e.y, t, r)
  };
}
function cf(e, t) {
  let n = t.min - e.min, r = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r };
}
function Dw(e, t) {
  return {
    x: cf(e.x, t.x),
    y: cf(e.y, t.y)
  };
}
function Vw(e, t) {
  let n = 0.5;
  const r = we(e), i = we(t);
  return i > r ? n = /* @__PURE__ */ Kr(t.min, t.max - r, e.min) : r > i && (n = /* @__PURE__ */ Kr(e.min, e.max - i, t.min)), mt(0, 1, n);
}
function Rw(e, t) {
  const n = {};
  return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
}
const $l = 0.35;
function Lw(e = $l) {
  return e === !1 ? e = 0 : e === !0 && (e = $l), {
    x: ff(e, "left", "right"),
    y: ff(e, "top", "bottom")
  };
}
function ff(e, t, n) {
  return {
    min: df(e, t),
    max: df(e, n)
  };
}
function df(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const Nw = /* @__PURE__ */ new WeakMap();
class jw {
  constructor(t) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = re(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t;
  }
  start(t, { snapToCursor: n = !1, distanceThreshold: r } = {}) {
    const { presenceContext: i } = this.visualElement;
    if (i && i.isPresent === !1)
      return;
    const s = (d) => {
      const { dragSnapToOrigin: f } = this.getProps();
      f ? this.pauseAnimation() : this.stopAnimation(), n && this.snapToCursor(ii(d).point);
    }, o = (d, f) => {
      const { drag: y, dragPropagation: g, onDragStart: w } = this.getProps();
      if (y && !g && (this.openDragLock && this.openDragLock(), this.openDragLock = G0(y), !this.openDragLock))
        return;
      this.latestPointerEvent = d, this.latestPanInfo = f, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), _e((p) => {
        let h = this.getAxisMotionValue(p).get() || 0;
        if (st.test(h)) {
          const { projection: m } = this.visualElement;
          if (m && m.layout) {
            const x = m.layout.layoutBox[p];
            x && (h = we(x) * (parseFloat(h) / 100));
          }
        }
        this.originPoint[p] = h;
      }), w && H.postRender(() => w(d, f)), Bl(this.visualElement, "transform");
      const { animationState: T } = this.visualElement;
      T && T.setActive("whileDrag", !0);
    }, l = (d, f) => {
      this.latestPointerEvent = d, this.latestPanInfo = f;
      const { dragPropagation: y, dragDirectionLock: g, onDirectionLock: w, onDrag: T } = this.getProps();
      if (!y && !this.openDragLock)
        return;
      const { offset: p } = f;
      if (g && this.currentDirection === null) {
        this.currentDirection = _w(p), this.currentDirection !== null && w && w(this.currentDirection);
        return;
      }
      this.updateAxis("x", f.point, p), this.updateAxis("y", f.point, p), this.visualElement.render(), T && T(d, f);
    }, a = (d, f) => {
      this.latestPointerEvent = d, this.latestPanInfo = f, this.stop(d, f), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, u = () => _e((d) => {
      var f;
      return this.getAnimationState(d) === "paused" && ((f = this.getAxisMotionValue(d).animation) == null ? void 0 : f.play());
    }), { dragSnapToOrigin: c } = this.getProps();
    this.panSession = new vm(t, {
      onSessionStart: s,
      onStart: o,
      onMove: l,
      onSessionEnd: a,
      resumeAnimation: u
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: c,
      distanceThreshold: r,
      contextWindow: gm(this.visualElement)
    });
  }
  /**
   * @internal
   */
  stop(t, n) {
    const r = t || this.latestPointerEvent, i = n || this.latestPanInfo, s = this.isDragging;
    if (this.cancel(), !s || !i || !r)
      return;
    const { velocity: o } = i;
    this.startAnimation(o);
    const { onDragEnd: l } = this.getProps();
    l && H.postRender(() => l(r, i));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: n } = this.visualElement;
    t && (t.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
    const { dragPropagation: r } = this.getProps();
    !r && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1);
  }
  updateAxis(t, n, r) {
    const { drag: i } = this.getProps();
    if (!r || !Ei(t, i, this.currentDirection))
      return;
    const s = this.getAxisMotionValue(t);
    let o = this.originPoint[t] + r[t];
    this.constraints && this.constraints[t] && (o = Mw(o, this.constraints[t], this.elastic[t])), s.set(o);
  }
  resolveConstraints() {
    var s;
    const { dragConstraints: t, dragElastic: n } = this.getProps(), r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (s = this.visualElement.projection) == null ? void 0 : s.layout, i = this.constraints;
    t && An(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && r ? this.constraints = Aw(r.layoutBox, t) : this.constraints = !1, this.elastic = Lw(n), i !== this.constraints && r && this.constraints && !this.hasMutatedConstraints && _e((o) => {
      this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = Rw(r.layoutBox[o], this.constraints[o]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !An(t))
      return !1;
    const r = t.current, { projection: i } = this.visualElement;
    if (!i || !i.layout)
      return !1;
    const s = I1(r, i.root, this.visualElement.getTransformPagePoint());
    let o = Dw(i.layout.layoutBox, s);
    if (n) {
      const l = n(j1(o));
      this.hasMutatedConstraints = !!l, l && (o = nm(l));
    }
    return o;
  }
  startAnimation(t) {
    const { drag: n, dragMomentum: r, dragElastic: i, dragTransition: s, dragSnapToOrigin: o, onDragTransitionEnd: l } = this.getProps(), a = this.constraints || {}, u = _e((c) => {
      if (!Ei(c, n, this.currentDirection))
        return;
      let d = a && a[c] || {};
      o && (d = { min: 0, max: 0 });
      const f = i ? 200 : 1e6, y = i ? 40 : 1e7, g = {
        type: "inertia",
        velocity: r ? t[c] : 0,
        bounceStiffness: f,
        bounceDamping: y,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...s,
        ...d
      };
      return this.startAxisValueAnimation(c, g);
    });
    return Promise.all(u).then(l);
  }
  startAxisValueAnimation(t, n) {
    const r = this.getAxisMotionValue(t);
    return Bl(this.visualElement, t), r.start(mu(t, r, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    _e((t) => this.getAxisMotionValue(t).stop());
  }
  pauseAnimation() {
    _e((t) => {
      var n;
      return (n = this.getAxisMotionValue(t).animation) == null ? void 0 : n.pause();
    });
  }
  getAnimationState(t) {
    var n;
    return (n = this.getAxisMotionValue(t).animation) == null ? void 0 : n.state;
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(t) {
    const n = `_drag${t.toUpperCase()}`, r = this.visualElement.getProps(), i = r[n];
    return i || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0);
  }
  snapToCursor(t) {
    _e((n) => {
      const { drag: r } = this.getProps();
      if (!Ei(n, r, this.currentDirection))
        return;
      const { projection: i } = this.visualElement, s = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: o, max: l } = i.layout.layoutBox[n];
        s.set(t[n] - Q(o, l, 0.5));
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: t, dragConstraints: n } = this.getProps(), { projection: r } = this.visualElement;
    if (!An(n) || !r || !this.constraints)
      return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    _e((o) => {
      const l = this.getAxisMotionValue(o);
      if (l && this.constraints !== !1) {
        const a = l.get();
        i[o] = Vw({ min: a, max: a }, this.constraints[o]);
      }
    });
    const { transformTemplate: s } = this.visualElement.getProps();
    this.visualElement.current.style.transform = s ? s({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.resolveConstraints(), _e((o) => {
      if (!Ei(o, t, null))
        return;
      const l = this.getAxisMotionValue(o), { min: a, max: u } = this.constraints[o];
      l.set(Q(a, u, i[o]));
    });
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    Nw.set(this.visualElement, this);
    const t = this.visualElement.current, n = Er(t, "pointerdown", (a) => {
      const { drag: u, dragListener: c = !0 } = this.getProps();
      u && c && this.start(a);
    }), r = () => {
      const { dragConstraints: a } = this.getProps();
      An(a) && a.current && (this.constraints = this.resolveRefConstraints());
    }, { projection: i } = this.visualElement, s = i.addEventListener("measure", r);
    i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), H.read(r);
    const o = Yr(window, "resize", () => this.scalePositionWithinConstraints()), l = i.addEventListener("didUpdate", ({ delta: a, hasLayoutChanged: u }) => {
      this.isDragging && u && (_e((c) => {
        const d = this.getAxisMotionValue(c);
        d && (this.originPoint[c] += a[c].translate, d.set(d.get() + a[c].translate));
      }), this.visualElement.render());
    });
    return () => {
      o(), n(), s(), l && l();
    };
  }
  getProps() {
    const t = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: r = !1, dragPropagation: i = !1, dragConstraints: s = !1, dragElastic: o = $l, dragMomentum: l = !0 } = t;
    return {
      ...t,
      drag: n,
      dragDirectionLock: r,
      dragPropagation: i,
      dragConstraints: s,
      dragElastic: o,
      dragMomentum: l
    };
  }
}
function Ei(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function _w(e, t = 10) {
  let n = null;
  return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
class Fw extends $t {
  constructor(t) {
    super(t), this.removeGroupControls = Ue, this.removeListeners = Ue, this.controls = new jw(t);
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Ue;
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners();
  }
}
const hf = (e) => (t, n) => {
  e && H.postRender(() => e(t, n));
};
class Iw extends $t {
  constructor() {
    super(...arguments), this.removePointerDownListener = Ue;
  }
  onPointerDown(t) {
    this.session = new vm(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: gm(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: i } = this.node.getProps();
    return {
      onSessionStart: hf(t),
      onStart: hf(n),
      onMove: r,
      onEnd: (s, o) => {
        delete this.session, i && H.postRender(() => i(s, o));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Er(this.node.current, "pointerdown", (t) => this.onPointerDown(t));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
const $i = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
};
let Po = !1;
class Ow extends R.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: i } = this.props, { projection: s } = t;
    s && (n.group && n.group.add(s), r && r.register && i && r.register(s), Po && s.root.didUpdate(), s.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), s.setOptions({
      ...s.options,
      onExitComplete: () => this.safeToRemove()
    })), $i.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(t) {
    const { layoutDependency: n, visualElement: r, drag: i, isPresent: s } = this.props, { projection: o } = r;
    return o && (o.isPresent = s, Po = !0, i || t.layoutDependency !== n || n === void 0 || t.isPresent !== s ? o.willUpdate() : this.safeToRemove(), t.isPresent !== s && (s ? o.promote() : o.relegate() || H.postRender(() => {
      const l = o.getStack();
      (!l || !l.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t && (t.root.didUpdate(), iu.postRender(() => {
      !t.currentAnimation && t.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: r } = this.props, { projection: i } = t;
    Po = !0, i && (i.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(i), r && r.deregister && r.deregister(i));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function xm(e) {
  const [t, n] = t1(), r = R.useContext(Jh);
  return M.jsx(Ow, { ...e, layoutGroup: r, switchLayoutGroup: R.useContext(em), isPresent: t, safeToRemove: n });
}
function zw(e, t, n) {
  const r = ye(e) ? e : Gn(e);
  return r.start(mu("", r, t, n)), r.animation;
}
const Bw = (e, t) => e.depth - t.depth;
class Uw {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(t) {
    Ba(this.children, t), this.isDirty = !0;
  }
  remove(t) {
    Ua(this.children, t), this.isDirty = !0;
  }
  forEach(t) {
    this.isDirty && this.children.sort(Bw), this.isDirty = !1, this.children.forEach(t);
  }
}
function $w(e, t) {
  const n = Ce.now(), r = ({ timestamp: i }) => {
    const s = i - n;
    s >= t && (It(r), e(s - t));
  };
  return H.setup(r, !0), () => It(r);
}
const Sm = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"], Ww = Sm.length, pf = (e) => typeof e == "string" ? parseFloat(e) : e, mf = (e) => typeof e == "number" || N.test(e);
function Hw(e, t, n, r, i, s) {
  i ? (e.opacity = Q(0, n.opacity ?? 1, Kw(r)), e.opacityExit = Q(t.opacity ?? 1, 0, Gw(r))) : s && (e.opacity = Q(t.opacity ?? 1, n.opacity ?? 1, r));
  for (let o = 0; o < Ww; o++) {
    const l = `border${Sm[o]}Radius`;
    let a = yf(t, l), u = yf(n, l);
    if (a === void 0 && u === void 0)
      continue;
    a || (a = 0), u || (u = 0), a === 0 || u === 0 || mf(a) === mf(u) ? (e[l] = Math.max(Q(pf(a), pf(u), r), 0), (st.test(u) || st.test(a)) && (e[l] += "%")) : e[l] = u;
  }
  (t.rotate || n.rotate) && (e.rotate = Q(t.rotate || 0, n.rotate || 0, r));
}
function yf(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const Kw = /* @__PURE__ */ km(0, 0.5, ap), Gw = /* @__PURE__ */ km(0.5, 0.95, Ue);
function km(e, t, n) {
  return (r) => r < e ? 0 : r > t ? 1 : n(/* @__PURE__ */ Kr(e, t, r));
}
function gf(e, t) {
  e.min = t.min, e.max = t.max;
}
function Ke(e, t) {
  gf(e.x, t.x), gf(e.y, t.y);
}
function vf(e, t) {
  e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
function wf(e, t, n, r, i) {
  return e -= t, e = gs(e, 1 / n, r), i !== void 0 && (e = gs(e, 1 / i, r)), e;
}
function Qw(e, t = 0, n = 1, r = 0.5, i, s = e, o = e) {
  if (st.test(t) && (t = parseFloat(t), t = Q(o.min, o.max, t / 100) - o.min), typeof t != "number")
    return;
  let l = Q(s.min, s.max, r);
  e === s && (l -= t), e.min = wf(e.min, t, n, l, i), e.max = wf(e.max, t, n, l, i);
}
function xf(e, t, [n, r, i], s, o) {
  Qw(e, t[n], t[r], t[i], t.scale, s, o);
}
const Xw = ["x", "scaleX", "originX"], Yw = ["y", "scaleY", "originY"];
function Sf(e, t, n, r) {
  xf(e.x, t, Xw, n ? n.x : void 0, r ? r.x : void 0), xf(e.y, t, Yw, n ? n.y : void 0, r ? r.y : void 0);
}
function kf(e) {
  return e.translate === 0 && e.scale === 1;
}
function Tm(e) {
  return kf(e.x) && kf(e.y);
}
function Tf(e, t) {
  return e.min === t.min && e.max === t.max;
}
function Zw(e, t) {
  return Tf(e.x, t.x) && Tf(e.y, t.y);
}
function Pf(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function Pm(e, t) {
  return Pf(e.x, t.x) && Pf(e.y, t.y);
}
function Cf(e) {
  return we(e.x) / we(e.y);
}
function Ef(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
class Jw {
  constructor() {
    this.members = [];
  }
  add(t) {
    Ba(this.members, t), t.scheduleRender();
  }
  remove(t) {
    if (Ua(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    const n = this.members.findIndex((i) => t === i);
    if (n === 0)
      return !1;
    let r;
    for (let i = n; i >= 0; i--) {
      const s = this.members[i];
      if (s.isPresent !== !1) {
        r = s;
        break;
      }
    }
    return r ? (this.promote(r), !0) : !1;
  }
  promote(t, n) {
    const r = this.lead;
    if (t !== r && (this.prevLead = r, this.lead = t, t.show(), r)) {
      r.instance && r.scheduleRender(), t.scheduleRender(), t.resumeFrom = r, n && (t.resumeFrom.preserveOpacity = !0), r.snapshot && (t.snapshot = r.snapshot, t.snapshot.latestValues = r.animationValues || r.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
      const { crossfade: i } = t.options;
      i === !1 && r.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      const { options: n, resumingFrom: r } = t;
      n.onExitComplete && n.onExitComplete(), r && r.options.onExitComplete && r.options.onExitComplete();
    });
  }
  scheduleRender() {
    this.members.forEach((t) => {
      t.instance && t.scheduleRender(!1);
    });
  }
  /**
   * Clear any leads that have been removed this render to prevent them from being
   * used in future animations and to prevent memory leaks
   */
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function qw(e, t, n) {
  let r = "";
  const i = e.x.translate / t.x, s = e.y.translate / t.y, o = (n == null ? void 0 : n.z) || 0;
  if ((i || s || o) && (r = `translate3d(${i}px, ${s}px, ${o}px) `), (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `), n) {
    const { transformPerspective: u, rotate: c, rotateX: d, rotateY: f, skewX: y, skewY: g } = n;
    u && (r = `perspective(${u}px) ${r}`), c && (r += `rotate(${c}deg) `), d && (r += `rotateX(${d}deg) `), f && (r += `rotateY(${f}deg) `), y && (r += `skewX(${y}deg) `), g && (r += `skewY(${g}deg) `);
  }
  const l = e.x.scale * t.x, a = e.y.scale * t.y;
  return (l !== 1 || a !== 1) && (r += `scale(${l}, ${a})`), r || "none";
}
const Co = ["", "X", "Y", "Z"], bw = 1e3;
let ex = 0;
function Eo(e, t, n, r) {
  const { latestValues: i } = t;
  i[e] && (n[e] = i[e], t.setStaticValue(e, 0), r && (r[e] = 0));
}
function Cm(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e)
    return;
  const { visualElement: t } = e.options;
  if (!t)
    return;
  const n = cm(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: s } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", H, !(i || s));
  }
  const { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && Cm(r);
}
function Em({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i }) {
  return class {
    constructor(o = {}, l = t == null ? void 0 : t()) {
      this.id = ex++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(rx), this.nodes.forEach(lx), this.nodes.forEach(ax), this.nodes.forEach(ix);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = o, this.root = l ? l.root || l : this, this.path = l ? [...l.path, l] : [], this.parent = l, this.depth = l ? l.depth + 1 : 0;
      for (let a = 0; a < this.path.length; a++)
        this.path[a].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Uw());
    }
    addEventListener(o, l) {
      return this.eventHandlers.has(o) || this.eventHandlers.set(o, new Ha()), this.eventHandlers.get(o).add(l);
    }
    notifyListeners(o, ...l) {
      const a = this.eventHandlers.get(o);
      a && a.notify(...l);
    }
    hasListeners(o) {
      return this.eventHandlers.has(o);
    }
    /**
     * Lifecycles
     */
    mount(o) {
      if (this.instance)
        return;
      this.isSVG = Up(o) && !q0(o), this.instance = o;
      const { layoutId: l, layout: a, visualElement: u } = this.options;
      if (u && !u.current && u.mount(o), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (a || l) && (this.isLayoutDirty = !0), e) {
        let c, d = 0;
        const f = () => this.root.updateBlockedByResize = !1;
        H.read(() => {
          d = window.innerWidth;
        }), e(o, () => {
          const y = window.innerWidth;
          y !== d && (d = y, this.root.updateBlockedByResize = !0, c && c(), c = $w(f, 250), $i.hasAnimatedSinceResize && ($i.hasAnimatedSinceResize = !1, this.nodes.forEach(Df)));
        });
      }
      l && this.root.registerSharedNode(l, this), this.options.animate !== !1 && u && (l || a) && this.addEventListener("didUpdate", ({ delta: c, hasLayoutChanged: d, hasRelativeLayoutChanged: f, layout: y }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const g = this.options.transition || u.getDefaultTransition() || hx, { onLayoutAnimationStart: w, onLayoutAnimationComplete: T } = u.getProps(), p = !this.targetLayout || !Pm(this.targetLayout, y), h = !d && f;
        if (this.options.layoutRoot || this.resumeFrom || h || d && (p || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const m = {
            ...nu(g, "layout"),
            onPlay: w,
            onComplete: T
          };
          (u.shouldReduceMotion || this.options.layoutRoot) && (m.delay = 0, m.type = !1), this.startAnimation(m), this.setAnimationOrigin(c, h);
        } else
          d || Df(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = y;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const o = this.getStack();
      o && o.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), It(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(ux), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: o } = this.options;
      return o && o.getProps().transformTemplate;
    }
    willUpdate(o = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Cm(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let c = 0; c < this.path.length; c++) {
        const d = this.path[c];
        d.shouldResetTransform = !0, d.updateScroll("snapshot"), d.options.layoutRoot && d.willUpdate(!1);
      }
      const { layoutId: l, layout: a } = this.options;
      if (l === void 0 && !a)
        return;
      const u = this.getTransformTemplate();
      this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0, this.updateSnapshot(), o && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(Mf);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Af);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(ox), this.nodes.forEach(tx), this.nodes.forEach(nx)) : this.nodes.forEach(Af), this.clearAllSnapshots();
      const l = Ce.now();
      ce.delta = mt(0, 1e3 / 60, l - ce.timestamp), ce.timestamp = l, ce.isProcessing = !0, po.update.process(ce), po.preRender.process(ce), po.render.process(ce), ce.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, iu.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(sx), this.sharedNodes.forEach(cx);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, H.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      H.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !we(this.snapshot.measuredBox.x) && !we(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let a = 0; a < this.path.length; a++)
          this.path[a].updateScroll();
      const o = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected = re(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: l } = this.options;
      l && l.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0);
    }
    updateScroll(o = "measure") {
      let l = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (l = !1), l && this.instance) {
        const a = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: o,
          isRoot: a,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : a
        };
      }
    }
    resetTransform() {
      if (!i)
        return;
      const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, l = this.projectionDelta && !Tm(this.projectionDelta), a = this.getTransformTemplate(), u = a ? a(this.latestValues, "") : void 0, c = u !== this.prevTransformTemplateValue;
      o && this.instance && (l || Yt(this.latestValues) || c) && (i(this.instance, u), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(o = !0) {
      const l = this.measurePageBox();
      let a = this.removeElementScroll(l);
      return o && (a = this.removeTransform(a)), px(a), {
        animationId: this.root.animationId,
        measuredBox: l,
        layoutBox: a,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var u;
      const { visualElement: o } = this.options;
      if (!o)
        return re();
      const l = o.measureViewportBox();
      if (!(((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some(mx))) {
        const { scroll: c } = this.root;
        c && (Dn(l.x, c.offset.x), Dn(l.y, c.offset.y));
      }
      return l;
    }
    removeElementScroll(o) {
      var a;
      const l = re();
      if (Ke(l, o), (a = this.scroll) != null && a.wasRoot)
        return l;
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u], { scroll: d, options: f } = c;
        c !== this.root && d && f.layoutScroll && (d.wasRoot && Ke(l, o), Dn(l.x, d.offset.x), Dn(l.y, d.offset.y));
      }
      return l;
    }
    applyTransform(o, l = !1) {
      const a = re();
      Ke(a, o);
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u];
        !l && c.options.layoutScroll && c.scroll && c !== c.root && Vn(a, {
          x: -c.scroll.offset.x,
          y: -c.scroll.offset.y
        }), Yt(c.latestValues) && Vn(a, c.latestValues);
      }
      return Yt(this.latestValues) && Vn(a, this.latestValues), a;
    }
    removeTransform(o) {
      const l = re();
      Ke(l, o);
      for (let a = 0; a < this.path.length; a++) {
        const u = this.path[a];
        if (!u.instance || !Yt(u.latestValues))
          continue;
        Il(u.latestValues) && u.updateSnapshot();
        const c = re(), d = u.measurePageBox();
        Ke(c, d), Sf(l, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c);
      }
      return Yt(this.latestValues) && Sf(l, this.latestValues), l;
    }
    setTargetDelta(o) {
      this.targetDelta = o, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(o) {
      this.options = {
        ...this.options,
        ...o,
        crossfade: o.crossfade !== void 0 ? o.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ce.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(o = !1) {
      var y;
      const l = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = l.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = l.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = l.isSharedProjectionDirty);
      const a = !!this.resumingFrom || this !== l;
      if (!(o || a && this.isSharedProjectionDirty || this.isProjectionDirty || (y = this.parent) != null && y.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: c, layoutId: d } = this.options;
      if (!this.layout || !(c || d))
        return;
      this.resolvedRelativeTargetAt = ce.timestamp;
      const f = this.getClosestProjectingParent();
      f && this.linkedParentVersion !== f.layoutVersion && !f.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = re(), this.targetWithTransforms = re()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Tw(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Ke(this.target, this.layout.layoutBox), im(this.target, this.targetDelta)) : Ke(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, f && !!f.resumingFrom == !!this.resumingFrom && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Il(this.parent.latestValues) || rm(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(o, l, a) {
      this.relativeParent = o, this.linkedParentVersion = o.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = re(), this.relativeTargetOrigin = re(), ws(this.relativeTargetOrigin, l, a), Ke(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var g;
      const o = this.getLead(), l = !!this.resumingFrom || this !== o;
      let a = !0;
      if ((this.isProjectionDirty || (g = this.parent) != null && g.isProjectionDirty) && (a = !1), l && (this.isSharedProjectionDirty || this.isTransformDirty) && (a = !1), this.resolvedRelativeTargetAt === ce.timestamp && (a = !1), a)
        return;
      const { layout: u, layoutId: c } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(u || c))
        return;
      Ke(this.layoutCorrected, this.layout.layoutBox);
      const d = this.treeScale.x, f = this.treeScale.y;
      F1(this.layoutCorrected, this.treeScale, this.path, l), o.layout && !o.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (o.target = o.layout.layoutBox, o.targetWithTransforms = re());
      const { target: y } = o;
      if (!y) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (vf(this.prevProjectionDelta.x, this.projectionDelta.x), vf(this.prevProjectionDelta.y, this.projectionDelta.y)), Mr(this.projectionDelta, this.layoutCorrected, y, this.latestValues), (this.treeScale.x !== d || this.treeScale.y !== f || !Ef(this.projectionDelta.x, this.prevProjectionDelta.x) || !Ef(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", y));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(o = !0) {
      var l;
      if ((l = this.options.visualElement) == null || l.scheduleRender(), o) {
        const a = this.getStack();
        a && a.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Rn(), this.projectionDelta = Rn(), this.projectionDeltaWithTransform = Rn();
    }
    setAnimationOrigin(o, l = !1) {
      const a = this.snapshot, u = a ? a.latestValues : {}, c = { ...this.latestValues }, d = Rn();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !l;
      const f = re(), y = a ? a.source : void 0, g = this.layout ? this.layout.source : void 0, w = y !== g, T = this.getStack(), p = !T || T.members.length <= 1, h = !!(w && !p && this.options.crossfade === !0 && !this.path.some(dx));
      this.animationProgress = 0;
      let m;
      this.mixTargetDelta = (x) => {
        const S = x / 1e3;
        Vf(d.x, o.x, S), Vf(d.y, o.y, S), this.setTargetDelta(d), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (ws(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox), fx(this.relativeTarget, this.relativeTargetOrigin, f, S), m && Zw(this.relativeTarget, m) && (this.isProjectionDirty = !1), m || (m = re()), Ke(m, this.relativeTarget)), w && (this.animationValues = c, Hw(c, u, this.latestValues, S, h, p)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = S;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(o) {
      var l, a, u;
      this.notifyListeners("animationStart"), (l = this.currentAnimation) == null || l.stop(), (u = (a = this.resumingFrom) == null ? void 0 : a.currentAnimation) == null || u.stop(), this.pendingAnimation && (It(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = H.update(() => {
        $i.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Gn(0)), this.currentAnimation = zw(this.motionValue, [0, 1e3], {
          ...o,
          velocity: 0,
          isSync: !0,
          onUpdate: (c) => {
            this.mixTargetDelta(c), o.onUpdate && o.onUpdate(c);
          },
          onStop: () => {
          },
          onComplete: () => {
            o.onComplete && o.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const o = this.getStack();
      o && o.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(bw), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const o = this.getLead();
      let { targetWithTransforms: l, target: a, layout: u, latestValues: c } = o;
      if (!(!l || !a || !u)) {
        if (this !== o && this.layout && u && Mm(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
          a = this.target || re();
          const d = we(this.layout.layoutBox.x);
          a.x.min = o.target.x.min, a.x.max = a.x.min + d;
          const f = we(this.layout.layoutBox.y);
          a.y.min = o.target.y.min, a.y.max = a.y.min + f;
        }
        Ke(l, a), Vn(l, c), Mr(this.projectionDeltaWithTransform, this.layoutCorrected, l, c);
      }
    }
    registerSharedNode(o, l) {
      this.sharedNodes.has(o) || this.sharedNodes.set(o, new Jw()), this.sharedNodes.get(o).add(l);
      const u = l.options.initialPromotionConfig;
      l.promote({
        transition: u ? u.transition : void 0,
        preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(l) : void 0
      });
    }
    isLead() {
      const o = this.getStack();
      return o ? o.lead === this : !0;
    }
    getLead() {
      var l;
      const { layoutId: o } = this.options;
      return o ? ((l = this.getStack()) == null ? void 0 : l.lead) || this : this;
    }
    getPrevLead() {
      var l;
      const { layoutId: o } = this.options;
      return o ? (l = this.getStack()) == null ? void 0 : l.prevLead : void 0;
    }
    getStack() {
      const { layoutId: o } = this.options;
      if (o)
        return this.root.sharedNodes.get(o);
    }
    promote({ needsReset: o, transition: l, preserveFollowOpacity: a } = {}) {
      const u = this.getStack();
      u && u.promote(this, a), o && (this.projectionDelta = void 0, this.needsReset = !0), l && this.setOptions({ transition: l });
    }
    relegate() {
      const o = this.getStack();
      return o ? o.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: o } = this.options;
      if (!o)
        return;
      let l = !1;
      const { latestValues: a } = o;
      if ((a.z || a.rotate || a.rotateX || a.rotateY || a.rotateZ || a.skewX || a.skewY) && (l = !0), !l)
        return;
      const u = {};
      a.z && Eo("z", o, u, this.animationValues);
      for (let c = 0; c < Co.length; c++)
        Eo(`rotate${Co[c]}`, o, u, this.animationValues), Eo(`skew${Co[c]}`, o, u, this.animationValues);
      o.render();
      for (const c in u)
        o.setStaticValue(c, u[c]), this.animationValues && (this.animationValues[c] = u[c]);
      o.scheduleRender();
    }
    applyProjectionStyles(o, l) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        o.visibility = "hidden";
        return;
      }
      const a = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, o.visibility = "", o.opacity = "", o.pointerEvents = Ui(l == null ? void 0 : l.pointerEvents) || "", o.transform = a ? a(this.latestValues, "") : "none";
        return;
      }
      const u = this.getLead();
      if (!this.projectionDelta || !this.layout || !u.target) {
        this.options.layoutId && (o.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, o.pointerEvents = Ui(l == null ? void 0 : l.pointerEvents) || ""), this.hasProjected && !Yt(this.latestValues) && (o.transform = a ? a({}, "") : "none", this.hasProjected = !1);
        return;
      }
      o.visibility = "";
      const c = u.animationValues || u.latestValues;
      this.applyTransformsToTarget();
      let d = qw(this.projectionDeltaWithTransform, this.treeScale, c);
      a && (d = a(c, d)), o.transform = d;
      const { x: f, y } = this.projectionDelta;
      o.transformOrigin = `${f.origin * 100}% ${y.origin * 100}% 0`, u.animationValues ? o.opacity = u === this ? c.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : c.opacityExit : o.opacity = u === this ? c.opacity !== void 0 ? c.opacity : "" : c.opacityExit !== void 0 ? c.opacityExit : 0;
      for (const g in Fl) {
        if (c[g] === void 0)
          continue;
        const { correct: w, applyTo: T, isCSSVariable: p } = Fl[g], h = d === "none" ? c[g] : w(c[g], u);
        if (T) {
          const m = T.length;
          for (let x = 0; x < m; x++)
            o[T[x]] = h;
        } else
          p ? this.options.visualElement.renderState.vars[g] = h : o[g] = h;
      }
      this.options.layoutId && (o.pointerEvents = u === this ? Ui(l == null ? void 0 : l.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((o) => {
        var l;
        return (l = o.currentAnimation) == null ? void 0 : l.stop();
      }), this.root.nodes.forEach(Mf), this.root.sharedNodes.clear();
    }
  };
}
function tx(e) {
  e.updateLayout();
}
function nx(e) {
  var n;
  const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
    const { layoutBox: r, measuredBox: i } = e.layout, { animationType: s } = e.options, o = t.source !== e.layout.source;
    s === "size" ? _e((d) => {
      const f = o ? t.measuredBox[d] : t.layoutBox[d], y = we(f);
      f.min = r[d].min, f.max = f.min + y;
    }) : Mm(s, t.layoutBox, r) && _e((d) => {
      const f = o ? t.measuredBox[d] : t.layoutBox[d], y = we(r[d]);
      f.max = f.min + y, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[d].max = e.relativeTarget[d].min + y);
    });
    const l = Rn();
    Mr(l, r, t.layoutBox);
    const a = Rn();
    o ? Mr(a, e.applyTransform(i, !0), t.measuredBox) : Mr(a, r, t.layoutBox);
    const u = !Tm(l);
    let c = !1;
    if (!e.resumeFrom) {
      const d = e.getClosestProjectingParent();
      if (d && !d.resumeFrom) {
        const { snapshot: f, layout: y } = d;
        if (f && y) {
          const g = re();
          ws(g, t.layoutBox, f.layoutBox);
          const w = re();
          ws(w, r, y.layoutBox), Pm(g, w) || (c = !0), d.options.layoutRoot && (e.relativeTarget = w, e.relativeTargetOrigin = g, e.relativeParent = d);
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: r,
      snapshot: t,
      delta: a,
      layoutDelta: l,
      hasLayoutChanged: u,
      hasRelativeLayoutChanged: c
    });
  } else if (e.isLead()) {
    const { onExitComplete: r } = e.options;
    r && r();
  }
  e.options.transition = void 0;
}
function rx(e) {
  e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function ix(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function sx(e) {
  e.clearSnapshot();
}
function Mf(e) {
  e.clearMeasurements();
}
function Af(e) {
  e.isLayoutDirty = !1;
}
function ox(e) {
  const { visualElement: t } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function Df(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function lx(e) {
  e.resolveTargetDelta();
}
function ax(e) {
  e.calcProjection();
}
function ux(e) {
  e.resetSkewAndRotation();
}
function cx(e) {
  e.removeLeadSnapshot();
}
function Vf(e, t, n) {
  e.translate = Q(t.translate, 0, n), e.scale = Q(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function Rf(e, t, n, r) {
  e.min = Q(t.min, n.min, r), e.max = Q(t.max, n.max, r);
}
function fx(e, t, n, r) {
  Rf(e.x, t.x, n.x, r), Rf(e.y, t.y, n.y, r);
}
function dx(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const hx = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Lf = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), Nf = Lf("applewebkit/") && !Lf("chrome/") ? Math.round : Ue;
function jf(e) {
  e.min = Nf(e.min), e.max = Nf(e.max);
}
function px(e) {
  jf(e.x), jf(e.y);
}
function Mm(e, t, n) {
  return e === "position" || e === "preserve-aspect" && !kw(Cf(t), Cf(n), 0.2);
}
function mx(e) {
  var t;
  return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot);
}
const yx = Em({
  attachResizeListener: (e, t) => Yr(e, "resize", t),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body.scrollLeft,
    y: document.documentElement.scrollTop || document.body.scrollTop
  }),
  checkIsScrollRoot: () => !0
}), Mo = {
  current: void 0
}, Am = Em({
  measureScroll: (e) => ({
    x: e.scrollLeft,
    y: e.scrollTop
  }),
  defaultParent: () => {
    if (!Mo.current) {
      const e = new yx({});
      e.mount(window), e.setOptions({ layoutScroll: !0 }), Mo.current = e;
    }
    return Mo.current;
  },
  resetTransform: (e, t) => {
    e.style.transform = t !== void 0 ? t : "none";
  },
  checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), gx = {
  pan: {
    Feature: Iw
  },
  drag: {
    Feature: Fw,
    ProjectionNode: Am,
    MeasureLayout: xm
  }
};
function _f(e, t, n) {
  const { props: r } = e;
  e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n, s = r[i];
  s && H.postRender(() => s(t, ii(t)));
}
class vx extends $t {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = Q0(t, (n, r) => (_f(this.node, r, "Start"), (i) => _f(this.node, i, "End"))));
  }
  unmount() {
  }
}
class wx extends $t {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = ti(Yr(this.node.current, "focus", () => this.onFocus()), Yr(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Ff(e, t, n) {
  const { props: r } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled)
    return;
  e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n), s = r[i];
  s && H.postRender(() => s(t, ii(t)));
}
class xx extends $t {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = J0(t, (n, r) => (Ff(this.node, r, "Start"), (i, { success: s }) => Ff(this.node, i, s ? "End" : "Cancel")), { useGlobalTarget: this.node.props.globalTapTarget }));
  }
  unmount() {
  }
}
const Wl = /* @__PURE__ */ new WeakMap(), Ao = /* @__PURE__ */ new WeakMap(), Sx = (e) => {
  const t = Wl.get(e.target);
  t && t(e);
}, kx = (e) => {
  e.forEach(Sx);
};
function Tx({ root: e, ...t }) {
  const n = e || document;
  Ao.has(n) || Ao.set(n, {});
  const r = Ao.get(n), i = JSON.stringify(t);
  return r[i] || (r[i] = new IntersectionObserver(kx, { root: e, ...t })), r[i];
}
function Px(e, t, n) {
  const r = Tx(t);
  return Wl.set(e, n), r.observe(e), () => {
    Wl.delete(e), r.unobserve(e);
  };
}
const Cx = {
  some: 0,
  all: 1
};
class Ex extends $t {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(), { root: n, margin: r, amount: i = "some", once: s } = t, o = {
      root: n ? n.current : void 0,
      rootMargin: r,
      threshold: typeof i == "number" ? i : Cx[i]
    }, l = (a) => {
      const { isIntersecting: u } = a;
      if (this.isInView === u || (this.isInView = u, s && !u && this.hasEnteredView))
        return;
      u && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", u);
      const { onViewportEnter: c, onViewportLeave: d } = this.node.getProps(), f = u ? c : d;
      f && f(a);
    };
    return Px(this.node.current, o, l);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(Mx(t, n)) && this.startObserver();
  }
  unmount() {
  }
}
function Mx({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const Ax = {
  inView: {
    Feature: Ex
  },
  tap: {
    Feature: xx
  },
  focus: {
    Feature: wx
  },
  hover: {
    Feature: vx
  }
}, Dx = {
  layout: {
    ProjectionNode: Am,
    MeasureLayout: xm
  }
}, Vx = {
  ...yw,
  ...Ax,
  ...gx,
  ...Dx
}, pr = /* @__PURE__ */ N1(Vx, K1);
function Rx() {
  !pu.current && om();
  const [e] = R.useState(vs.current);
  return e;
}
/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lx = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Dm = (...e) => e.filter((t, n, r) => !!t && r.indexOf(t) === n).join(" ");
/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Nx = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jx = R.forwardRef(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: r,
    className: i = "",
    children: s,
    iconNode: o,
    ...l
  }, a) => R.createElement(
    "svg",
    {
      ref: a,
      ...Nx,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: r ? Number(n) * 24 / Number(t) : n,
      className: Dm("lucide", i),
      ...l
    },
    [
      ...o.map(([u, c]) => R.createElement(u, c)),
      ...Array.isArray(s) ? s : [s]
    ]
  )
);
/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zs = (e, t) => {
  const n = R.forwardRef(
    ({ className: r, ...i }, s) => R.createElement(jx, {
      ref: s,
      iconNode: t,
      className: Dm(`lucide-${Lx(e)}`, r),
      ...i
    })
  );
  return n.displayName = `${e}`, n;
};
/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _x = zs("Globe", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);
/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fx = zs("Paperclip", [
  [
    "path",
    {
      d: "m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48",
      key: "1u3ebp"
    }
  ]
]);
/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ix = zs("SendHorizontal", [
  [
    "path",
    {
      d: "M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z",
      key: "117uat"
    }
  ],
  ["path", { d: "M6 12h16", key: "s4cdu5" }]
]);
/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ox = zs("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
var If;
const zx = ((If = document.getElementById("hy-hero")) == null ? void 0 : If.dataset.api) || "/api/holloby/chat", Bx = ["Make this video small enough to email", "Why are video files so big?", "Help me plan a short video", "What can you do?"], Ux = 1e9, Do = (e) => `${(e / 1e6).toFixed(e < 1e7 ? 1 : 0)} MB`, Vo = ({ quiet: e, ...t }) => /* @__PURE__ */ M.jsx("button", { type: "button", ...t, className: "rounded-full min-h-[44px] px-6 text-[15px] font-bold transition-all active:scale-95 disabled:opacity-40 " + (e ? "bg-white/10 text-white hover:bg-white/20" : "bg-[#2ee6a0] text-[#03150d] hover:brightness-110") });
function $x() {
  const e = Rx(), t = R.useRef(0), n = R.useRef(null), r = R.useRef(null), i = R.useRef(null), s = R.useRef([]), o = R.useRef(null), l = R.useRef([]), [a, u] = R.useState(""), [c, d] = R.useState([]), [f, y] = R.useState(null), [g, w] = R.useState("");
  R.useEffect(() => {
    n.current && (n.current.scrollTop = n.current.scrollHeight);
  }, [c, g]), R.useEffect(() => {
    const v = (A) => {
      o.current && A.preventDefault();
    };
    return addEventListener("beforeunload", v), () => {
      var A;
      removeEventListener("beforeunload", v), t.current = -1, (A = o.current) == null || A.abort(), l.current.forEach(URL.revokeObjectURL);
    };
  }, []);
  const T = (v) => d((A) => [...A, { key: Math.random(), ...v }]), p = (v, A) => d((V) => V.map((F) => F.key === v ? { ...F, ...A } : F)), h = () => d((v) => v.map((A) => A.plan && A.open ? { ...A, open: !1 } : A)), m = (...v) => {
    s.current = [...s.current, ...v].slice(-19);
  }, x = async (v) => {
    if (!v || g) return;
    const A = t.current;
    if (h(), y(null), v.size > Ux) {
      T({ who: "error", text: "That video is over 1 GB, which is too large for the browser." });
      return;
    }
    w("Reading video");
    try {
      const { probe: V } = await import("./video-engine.js"), F = await V(v);
      A === t.current && y({ file: v, info: F });
    } catch (V) {
      A === t.current && T({ who: "error", text: V.message });
    }
    A === t.current && w("");
  }, S = async (v) => {
    v == null || v.preventDefault();
    const A = a.trim();
    if (!A || g) return;
    const V = t.current, F = f;
    h(), u(""), w("Thinking"), T({ who: "you", text: A });
    try {
      const Z = await fetch(zx, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: [...s.current, { role: "user", content: A }], video: F && { size: F.info.size, duration: F.info.duration, width: F.info.width, height: F.info.height } }), signal: AbortSignal.timeout(75e3) }), $ = await Z.json().catch(() => ({}));
      if (V !== t.current) return;
      if (!Z.ok) throw new Error($.error || "Chat isn’t available right now.");
      m({ role: "user", content: A }, { role: "assistant", content: $.reply ? $.reply.slice(0, 4e3) : `I proposed shrinking the video to ${$.plan.targetMB} MB. Waiting for approval.` }), $.reply ? T({ who: "ai", text: $.reply }) : T({ who: "ai", plan: $.plan, video: F, open: !0 });
    } catch (Z) {
      if (V !== t.current) return;
      u(($) => $ || A), T({ who: "error", text: Z.name === "TimeoutError" ? "That took too long. Try again." : Z instanceof TypeError ? "Chat isn’t available right now." : Z.message });
    }
    w("");
  }, P = async (v) => {
    const A = t.current, V = Math.random(), F = new AbortController();
    p(v.key, { open: !1 }), w("Working"), o.current = F, d((Z) => [...Z, { key: V, who: "ai", text: "Starting", bar: 0 }]);
    try {
      const { shrink: Z } = await import("./video-engine.js"), $ = await Z(v.video.file, v.video.info, v.plan.targetMB, (Wt, hn) => {
        A === t.current && p(V, { text: `${hn ? "Trying a smaller version" : "Shrinking video"}, ${Wt}%`, bar: Wt });
      }, F.signal);
      if (A !== t.current) return;
      const vt = URL.createObjectURL($);
      l.current.push(vt), p(V, { text: `Done: ${Do(v.video.info.size)} became ${Do($.size)}.`, bar: void 0, url: vt, name: `${v.video.file.name.replace(/\.[^.]+$/, "")}-${v.plan.targetMB}MB.mp4` }), m({ role: "user", content: "[App note: the approved job finished. A Download button is on screen.]" }, { role: "assistant", content: "Noted." });
    } catch (Z) {
      if (A !== t.current) return;
      const $ = Z.message === "cancelled";
      p(V, { who: $ ? "ai" : "error", text: $ ? "Stopped. Nothing was saved." : Z.message, bar: void 0 }), m({ role: "user", content: `[App note: the approved job ${$ ? "was stopped" : "failed"}.]` }, { role: "assistant", content: "Noted." });
    } finally {
      o.current === F && (o.current = null), A === t.current && w("");
    }
  }, C = () => {
    var v, A;
    t.current += 1, (v = o.current) == null || v.abort(), o.current = null, l.current.forEach(URL.revokeObjectURL), l.current = [], s.current = [], d([]), y(null), w(""), u(""), (A = i.current) == null || A.focus({ preventScroll: !0 });
  };
  return /* @__PURE__ */ M.jsxs("div", { onDragOver: (v) => v.preventDefault(), onDrop: (v) => {
    v.preventDefault(), x(v.dataTransfer.files[0]);
  }, children: [
    /* @__PURE__ */ M.jsxs("form", { onSubmit: S, className: "absolute top-[-80px] left-0 right-0 mx-auto z-20 bg-[#0b1210] rounded-[24px] border border-white/20 w-[720px] max-w-[calc(100%-24px)] min-h-[164px] p-5 flex flex-col justify-between text-left shadow-2xl focus-within:border-[#2ee6a0] transition-colors", children: [
      /* @__PURE__ */ M.jsx("label", { htmlFor: "hy-msg", className: "sr-only", children: "Message Holloby" }),
      /* @__PURE__ */ M.jsx("textarea", { id: "hy-msg", ref: i, rows: 2, maxLength: 4e3, value: a, onChange: (v) => u(v.target.value), placeholder: "Ask anything, or attach a video and say how small it should be", onKeyDown: (v) => {
        v.key === "Enter" && !v.shiftKey && !v.nativeEvent.isComposing && S(v);
      }, className: "w-full bg-transparent outline-none resize-none text-[17px] leading-relaxed text-white placeholder:text-white/60 px-1" }),
      /* @__PURE__ */ M.jsxs("span", { className: "flex items-center justify-between gap-3 mt-3", children: [
        /* @__PURE__ */ M.jsxs("span", { className: "flex items-center gap-1 min-w-0", children: [
          /* @__PURE__ */ M.jsx("input", { ref: r, type: "file", accept: "video/*", hidden: !0, onChange: (v) => {
            x(v.target.files[0]), v.target.value = "";
          } }),
          /* @__PURE__ */ M.jsxs("button", { type: "button", disabled: !!g, onClick: () => r.current.click(), className: "min-h-[44px] rounded-full px-4 flex items-center gap-2 text-[14.5px] text-white/80 bg-white/5 hover:bg-white/10 transition-all min-w-0 disabled:opacity-40", children: [
            /* @__PURE__ */ M.jsx(Fx, { className: "h-4 w-4 flex-shrink-0" }),
            /* @__PURE__ */ M.jsx("span", { className: "truncate", children: f ? `${f.file.name}, ${Do(f.info.size)}` : "Add a video" })
          ] }),
          f && !g && /* @__PURE__ */ M.jsx("button", { type: "button", "aria-label": "Remove video", onClick: () => {
            y(null), h();
          }, className: "h-11 w-11 flex-shrink-0 flex items-center justify-center rounded-full text-white/70 hover:bg-white/10", children: /* @__PURE__ */ M.jsx(Ox, { className: "h-4 w-4" }) })
        ] }),
        /* @__PURE__ */ M.jsxs("button", { type: "submit", disabled: !!g || !a.trim(), className: "rounded-full min-h-[46px] px-5 bg-[#2ee6a0] text-[#03150d] text-[15px] font-bold flex items-center gap-2 flex-shrink-0 transition-all hover:brightness-110 active:scale-95 disabled:opacity-40", children: [
          "Send ",
          /* @__PURE__ */ M.jsx(Ix, { className: "h-4 w-4" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ M.jsxs("div", { className: "rounded-2xl overflow-hidden border border-white/20 bg-[#080d0b] relative text-left", children: [
      /* @__PURE__ */ M.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/5", children: [
        /* @__PURE__ */ M.jsxs("span", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ M.jsx(_x, { className: "h-4 w-4 text-white/60" }),
          /* @__PURE__ */ M.jsx("span", { className: "text-[13px] font-medium text-white/80", children: "Holloby" })
        ] }),
        /* @__PURE__ */ M.jsx("span", { className: "flex items-center gap-2.5", children: [0, 1, 2].map((v) => /* @__PURE__ */ M.jsx("span", { className: "w-3 h-3 rounded-full bg-white/20" }, v)) })
      ] }),
      /* @__PURE__ */ M.jsxs("div", { className: "flex flex-col-reverse md:flex-row pt-[52px]", children: [
        /* @__PURE__ */ M.jsxs("div", { className: "md:w-72 flex-shrink-0 p-5 border-t md:border-t-0 md:border-r border-white/10 flex flex-col gap-2", children: [
          /* @__PURE__ */ M.jsx("img", { src: "/assets/holloby/logo.svg", alt: "Holloby", className: "h-7 w-auto mb-4 self-start hidden md:block" }),
          /* @__PURE__ */ M.jsx("div", { role: "group", "aria-label": "Ideas", className: "flex flex-col gap-2", children: Bx.map((v) => /* @__PURE__ */ M.jsx("button", { type: "button", "data-idea": !0, disabled: !!g, onClick: () => {
            u(v), i.current.focus({ preventScroll: !0 });
          }, className: "min-h-[46px] px-4 py-2 rounded-xl text-left text-[15px] leading-snug transition-all border border-white/10 text-white/80 hover:bg-white/10 disabled:opacity-40", children: v }, v)) }),
          /* @__PURE__ */ M.jsx("p", { className: "mt-4 text-[13.5px] leading-relaxed text-white/70", children: "Messages go to OpenRouter and the model’s provider, who may keep or train on them. Don’t send anything private. Videos stay in your browser." })
        ] }),
        /* @__PURE__ */ M.jsxs("div", { className: "w-full md:w-auto md:flex-1 min-w-0 flex flex-col", children: [
          c.length > 0 && /* @__PURE__ */ M.jsx("div", { className: "flex justify-end px-4", children: /* @__PURE__ */ M.jsx("button", { type: "button", onClick: C, className: "min-h-[44px] px-3 text-[14.5px] text-white/70 hover:text-white", children: "New chat" }) }),
          /* @__PURE__ */ M.jsxs("div", { ref: n, role: "log", "aria-live": "polite", "aria-label": "Conversation", className: "h-[430px] overflow-y-auto p-6 flex flex-col gap-4 text-[16px] leading-relaxed text-white", children: [
            c.length === 0 && !g && /* @__PURE__ */ M.jsx("p", { className: "m-auto text-center text-white/70 text-[17px]", children: "Say hello, or attach a video." }),
            c.map((v) => /* @__PURE__ */ M.jsxs(pr.div, { "data-row": v.who, initial: e ? !1 : { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3 }, className: v.who === "you" ? "self-end max-w-[85%] rounded-2xl bg-white/10 px-4 py-3" : "max-w-[640px] w-full", children: [
              v.text && /* @__PURE__ */ M.jsx("p", { className: "whitespace-pre-wrap break-words " + (v.who === "error" ? "text-amber-300" : ""), children: v.text }),
              v.bar !== void 0 && /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
                /* @__PURE__ */ M.jsx("div", { role: "progressbar", "aria-label": "Progress", "aria-valuenow": v.bar, "aria-valuemin": 0, "aria-valuemax": 100, className: "mt-2 mb-4 h-[7px] rounded-full bg-white/10 overflow-hidden", children: /* @__PURE__ */ M.jsx("div", { className: "h-full bg-[#2ee6a0]", style: { width: `${v.bar}%` } }) }),
                /* @__PURE__ */ M.jsx(Vo, { quiet: !0, onClick: () => {
                  var A;
                  return (A = o.current) == null ? void 0 : A.abort();
                }, children: "Stop" })
              ] }),
              v.url && /* @__PURE__ */ M.jsx("a", { href: v.url, download: v.name, className: "mt-4 inline-flex items-center rounded-full min-h-[44px] px-6 text-[15px] font-bold bg-[#2ee6a0] text-[#03150d] hover:brightness-110", children: "Download video" }),
              v.plan && /* @__PURE__ */ M.jsxs("div", { className: "rounded-2xl border border-white/20 p-5", children: [
                /* @__PURE__ */ M.jsx("b", { className: "font-bold", children: "Here is the plan" }),
                /* @__PURE__ */ M.jsxs("ol", { className: "list-decimal pl-5 mt-2 text-white/80 break-words", children: [
                  /* @__PURE__ */ M.jsxs("li", { children: [
                    "Make a copy of ",
                    v.video.file.name,
                    " under ",
                    v.plan.targetMB,
                    " MB"
                  ] }),
                  /* @__PURE__ */ M.jsx("li", { children: "Do it in this browser, with no upload" }),
                  /* @__PURE__ */ M.jsx("li", { children: "Leave the original unchanged" })
                ] }),
                v.open && /* @__PURE__ */ M.jsxs("div", { className: "flex gap-3 mt-4", children: [
                  /* @__PURE__ */ M.jsx(Vo, { disabled: !!g, onClick: () => P(v), children: "Approve" }),
                  /* @__PURE__ */ M.jsx(Vo, { quiet: !0, disabled: !!g, onClick: () => {
                    p(v.key, { open: !1 }), T({ who: "ai", text: "Cancelled. Nothing was changed." }), m({ role: "user", content: "[App note: the visitor cancelled the plan.]" }, { role: "assistant", content: "Noted." });
                  }, children: "Cancel" })
                ] })
              ] })
            ] }, v.key)),
            g && g !== "Working" && /* @__PURE__ */ M.jsxs("p", { className: "text-white/70", children: [
              g,
              "…"
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function Wx() {
  return /* @__PURE__ */ M.jsx("div", { className: "absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 select-none", children: /* @__PURE__ */ M.jsx(
    "video",
    {
      autoPlay: !0,
      muted: !0,
      loop: !0,
      playsInline: !0,
      className: "w-full h-full object-cover opacity-100",
      children: /* @__PURE__ */ M.jsx("source", { src: "/assets/holloby/hero-green.mp4", type: "video/mp4" })
    }
  ) });
}
function Hx({ className: e }) {
  return /* @__PURE__ */ M.jsx(M.Fragment, { children: /* @__PURE__ */ M.jsxs("div", { className: "min-h-screen flex flex-col bg-black font-sans text-white relative " + (e || ""), children: [
    /* @__PURE__ */ M.jsx(Wx, {}),
    /* @__PURE__ */ M.jsx("section", { className: "relative flex-1 flex flex-col items-center pt-48 px-6 pb-20 overflow-hidden", children: /* @__PURE__ */ M.jsxs("div", { className: "relative z-10 flex flex-col items-center text-center w-full", children: [
      /* @__PURE__ */ M.jsxs(
        pr.h1,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay: 0 },
          className: "font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tighter text-white",
          children: [
            "Give it the job.",
            /* @__PURE__ */ M.jsx("br", {}),
            /* @__PURE__ */ M.jsx("span", { className: "font-extrabold", children: "It asks first." })
          ]
        }
      ),
      /* @__PURE__ */ M.jsxs(
        pr.p,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay: 0.1 },
          className: "mt-6 text-base md:text-lg text-white/60 max-w-[540px] leading-relaxed",
          children: [
            "Holloby is an AI assistant you can use right here. It chats,",
            " ",
            /* @__PURE__ */ M.jsx("br", { className: "hidden md:block" }),
            "plans each job and asks before it does anything."
          ]
        }
      ),
      /* @__PURE__ */ M.jsxs(
        pr.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay: 0.2 },
          className: "mt-10 flex items-center gap-4",
          children: [
            /* @__PURE__ */ M.jsx("button", { onClick: () => window.hyGo("try"), className: "rounded-full px-8 py-3.5 text-sm font-bold bg-white text-black hover:scale-105 transition-all shadow-[0_4px_20px_rgba(255,255,255,0.2)]", children: "Talk to Holloby" }),
            /* @__PURE__ */ M.jsx("button", { onClick: () => window.hyGo("how"), className: "rounded-full px-8 py-3.5 text-sm font-bold bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-all", children: "How it works" })
          ]
        }
      ),
      /* @__PURE__ */ M.jsx(
        pr.div,
        {
          initial: { opacity: 0, y: 40 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay: 0.4 },
          id: "try",
          tabIndex: -1,
          className: "mt-36 w-full outline-none max-w-7xl mx-auto relative",
          children: /* @__PURE__ */ M.jsx($x, {})
        }
      )
    ] }) })
  ] }) });
}
Zh(document.getElementById("hy-hero")).render(/* @__PURE__ */ M.jsx(Hx, {}));
