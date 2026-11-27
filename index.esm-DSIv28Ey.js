var yr = {}, It = {}, bi;
function ds() {
  if (bi) return It;
  bi = 1, It.byteLength = l, It.toByteArray = u, It.fromByteArray = F;
  for (var i = [], e = [], t = typeof Uint8Array < "u" ? Uint8Array : Array, r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", s = 0, o = r.length; s < o; ++s)
    i[s] = r[s], e[r.charCodeAt(s)] = s;
  e[45] = 62, e[95] = 63;
  function f(N) {
    var w = N.length;
    if (w % 4 > 0)
      throw new Error("Invalid string. Length must be a multiple of 4");
    var A = N.indexOf("=");
    A === -1 && (A = w);
    var x = A === w ? 0 : 4 - A % 4;
    return [A, x];
  }
  function l(N) {
    var w = f(N), A = w[0], x = w[1];
    return (A + x) * 3 / 4 - x;
  }
  function b(N, w, A) {
    return (w + A) * 3 / 4 - A;
  }
  function u(N) {
    var w, A = f(N), x = A[0], p = A[1], S = new t(b(N, x, p)), m = 0, D = p > 0 ? x - 4 : x, R;
    for (R = 0; R < D; R += 4)
      w = e[N.charCodeAt(R)] << 18 | e[N.charCodeAt(R + 1)] << 12 | e[N.charCodeAt(R + 2)] << 6 | e[N.charCodeAt(R + 3)], S[m++] = w >> 16 & 255, S[m++] = w >> 8 & 255, S[m++] = w & 255;
    return p === 2 && (w = e[N.charCodeAt(R)] << 2 | e[N.charCodeAt(R + 1)] >> 4, S[m++] = w & 255), p === 1 && (w = e[N.charCodeAt(R)] << 10 | e[N.charCodeAt(R + 1)] << 4 | e[N.charCodeAt(R + 2)] >> 2, S[m++] = w >> 8 & 255, S[m++] = w & 255), S;
  }
  function h(N) {
    return i[N >> 18 & 63] + i[N >> 12 & 63] + i[N >> 6 & 63] + i[N & 63];
  }
  function d(N, w, A) {
    for (var x, p = [], S = w; S < A; S += 3)
      x = (N[S] << 16 & 16711680) + (N[S + 1] << 8 & 65280) + (N[S + 2] & 255), p.push(h(x));
    return p.join("");
  }
  function F(N) {
    for (var w, A = N.length, x = A % 3, p = [], S = 16383, m = 0, D = A - x; m < D; m += S)
      p.push(d(N, m, m + S > D ? D : m + S));
    return x === 1 ? (w = N[A - 1], p.push(
      i[w >> 2] + i[w << 4 & 63] + "=="
    )) : x === 2 && (w = (N[A - 2] << 8) + N[A - 1], p.push(
      i[w >> 10] + i[w >> 4 & 63] + i[w << 2 & 63] + "="
    )), p.join("");
  }
  return It;
}
var Yt = {};
/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
var gi;
function hs() {
  return gi || (gi = 1, Yt.read = function(i, e, t, r, s) {
    var o, f, l = s * 8 - r - 1, b = (1 << l) - 1, u = b >> 1, h = -7, d = t ? s - 1 : 0, F = t ? -1 : 1, N = i[e + d];
    for (d += F, o = N & (1 << -h) - 1, N >>= -h, h += l; h > 0; o = o * 256 + i[e + d], d += F, h -= 8)
      ;
    for (f = o & (1 << -h) - 1, o >>= -h, h += r; h > 0; f = f * 256 + i[e + d], d += F, h -= 8)
      ;
    if (o === 0)
      o = 1 - u;
    else {
      if (o === b)
        return f ? NaN : (N ? -1 : 1) * (1 / 0);
      f = f + Math.pow(2, r), o = o - u;
    }
    return (N ? -1 : 1) * f * Math.pow(2, o - r);
  }, Yt.write = function(i, e, t, r, s, o) {
    var f, l, b, u = o * 8 - s - 1, h = (1 << u) - 1, d = h >> 1, F = s === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, N = r ? 0 : o - 1, w = r ? 1 : -1, A = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (l = isNaN(e) ? 1 : 0, f = h) : (f = Math.floor(Math.log(e) / Math.LN2), e * (b = Math.pow(2, -f)) < 1 && (f--, b *= 2), f + d >= 1 ? e += F / b : e += F * Math.pow(2, 1 - d), e * b >= 2 && (f++, b /= 2), f + d >= h ? (l = 0, f = h) : f + d >= 1 ? (l = (e * b - 1) * Math.pow(2, s), f = f + d) : (l = e * Math.pow(2, d - 1) * Math.pow(2, s), f = 0)); s >= 8; i[t + N] = l & 255, N += w, l /= 256, s -= 8)
      ;
    for (f = f << s | l, u += s; u > 0; i[t + N] = f & 255, N += w, f /= 256, u -= 8)
      ;
    i[t + N - w] |= A * 128;
  }), Yt;
}
/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */
var yi;
function Ke() {
  return yi || (yi = 1, (function(i) {
    const e = ds(), t = hs(), r = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
    i.Buffer = l, i.SlowBuffer = S, i.INSPECT_MAX_BYTES = 50;
    const s = 2147483647;
    i.kMaxLength = s, l.TYPED_ARRAY_SUPPORT = o(), !l.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error(
      "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
    );
    function o() {
      try {
        const c = new Uint8Array(1), n = { foo: function() {
          return 42;
        } };
        return Object.setPrototypeOf(n, Uint8Array.prototype), Object.setPrototypeOf(c, n), c.foo() === 42;
      } catch {
        return !1;
      }
    }
    Object.defineProperty(l.prototype, "parent", {
      enumerable: !0,
      get: function() {
        if (l.isBuffer(this))
          return this.buffer;
      }
    }), Object.defineProperty(l.prototype, "offset", {
      enumerable: !0,
      get: function() {
        if (l.isBuffer(this))
          return this.byteOffset;
      }
    });
    function f(c) {
      if (c > s)
        throw new RangeError('The value "' + c + '" is invalid for option "size"');
      const n = new Uint8Array(c);
      return Object.setPrototypeOf(n, l.prototype), n;
    }
    function l(c, n, a) {
      if (typeof c == "number") {
        if (typeof n == "string")
          throw new TypeError(
            'The "string" argument must be of type string. Received type number'
          );
        return d(c);
      }
      return b(c, n, a);
    }
    l.poolSize = 8192;
    function b(c, n, a) {
      if (typeof c == "string")
        return F(c, n);
      if (ArrayBuffer.isView(c))
        return w(c);
      if (c == null)
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof c
        );
      if (V(c, ArrayBuffer) || c && V(c.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (V(c, SharedArrayBuffer) || c && V(c.buffer, SharedArrayBuffer)))
        return A(c, n, a);
      if (typeof c == "number")
        throw new TypeError(
          'The "value" argument must not be of type number. Received type number'
        );
      const g = c.valueOf && c.valueOf();
      if (g != null && g !== c)
        return l.from(g, n, a);
      const I = x(c);
      if (I) return I;
      if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof c[Symbol.toPrimitive] == "function")
        return l.from(c[Symbol.toPrimitive]("string"), n, a);
      throw new TypeError(
        "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof c
      );
    }
    l.from = function(c, n, a) {
      return b(c, n, a);
    }, Object.setPrototypeOf(l.prototype, Uint8Array.prototype), Object.setPrototypeOf(l, Uint8Array);
    function u(c) {
      if (typeof c != "number")
        throw new TypeError('"size" argument must be of type number');
      if (c < 0)
        throw new RangeError('The value "' + c + '" is invalid for option "size"');
    }
    function h(c, n, a) {
      return u(c), c <= 0 ? f(c) : n !== void 0 ? typeof a == "string" ? f(c).fill(n, a) : f(c).fill(n) : f(c);
    }
    l.alloc = function(c, n, a) {
      return h(c, n, a);
    };
    function d(c) {
      return u(c), f(c < 0 ? 0 : p(c) | 0);
    }
    l.allocUnsafe = function(c) {
      return d(c);
    }, l.allocUnsafeSlow = function(c) {
      return d(c);
    };
    function F(c, n) {
      if ((typeof n != "string" || n === "") && (n = "utf8"), !l.isEncoding(n))
        throw new TypeError("Unknown encoding: " + n);
      const a = m(c, n) | 0;
      let g = f(a);
      const I = g.write(c, n);
      return I !== a && (g = g.slice(0, I)), g;
    }
    function N(c) {
      const n = c.length < 0 ? 0 : p(c.length) | 0, a = f(n);
      for (let g = 0; g < n; g += 1)
        a[g] = c[g] & 255;
      return a;
    }
    function w(c) {
      if (V(c, Uint8Array)) {
        const n = new Uint8Array(c);
        return A(n.buffer, n.byteOffset, n.byteLength);
      }
      return N(c);
    }
    function A(c, n, a) {
      if (n < 0 || c.byteLength < n)
        throw new RangeError('"offset" is outside of buffer bounds');
      if (c.byteLength < n + (a || 0))
        throw new RangeError('"length" is outside of buffer bounds');
      let g;
      return n === void 0 && a === void 0 ? g = new Uint8Array(c) : a === void 0 ? g = new Uint8Array(c, n) : g = new Uint8Array(c, n, a), Object.setPrototypeOf(g, l.prototype), g;
    }
    function x(c) {
      if (l.isBuffer(c)) {
        const n = p(c.length) | 0, a = f(n);
        return a.length === 0 || c.copy(a, 0, 0, n), a;
      }
      if (c.length !== void 0)
        return typeof c.length != "number" || Se(c.length) ? f(0) : N(c);
      if (c.type === "Buffer" && Array.isArray(c.data))
        return N(c.data);
    }
    function p(c) {
      if (c >= s)
        throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + s.toString(16) + " bytes");
      return c | 0;
    }
    function S(c) {
      return +c != c && (c = 0), l.alloc(+c);
    }
    l.isBuffer = function(n) {
      return n != null && n._isBuffer === !0 && n !== l.prototype;
    }, l.compare = function(n, a) {
      if (V(n, Uint8Array) && (n = l.from(n, n.offset, n.byteLength)), V(a, Uint8Array) && (a = l.from(a, a.offset, a.byteLength)), !l.isBuffer(n) || !l.isBuffer(a))
        throw new TypeError(
          'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
        );
      if (n === a) return 0;
      let g = n.length, I = a.length;
      for (let M = 0, K = Math.min(g, I); M < K; ++M)
        if (n[M] !== a[M]) {
          g = n[M], I = a[M];
          break;
        }
      return g < I ? -1 : I < g ? 1 : 0;
    }, l.isEncoding = function(n) {
      switch (String(n).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return !0;
        default:
          return !1;
      }
    }, l.concat = function(n, a) {
      if (!Array.isArray(n))
        throw new TypeError('"list" argument must be an Array of Buffers');
      if (n.length === 0)
        return l.alloc(0);
      let g;
      if (a === void 0)
        for (a = 0, g = 0; g < n.length; ++g)
          a += n[g].length;
      const I = l.allocUnsafe(a);
      let M = 0;
      for (g = 0; g < n.length; ++g) {
        let K = n[g];
        if (V(K, Uint8Array))
          M + K.length > I.length ? (l.isBuffer(K) || (K = l.from(K)), K.copy(I, M)) : Uint8Array.prototype.set.call(
            I,
            K,
            M
          );
        else if (l.isBuffer(K))
          K.copy(I, M);
        else
          throw new TypeError('"list" argument must be an Array of Buffers');
        M += K.length;
      }
      return I;
    };
    function m(c, n) {
      if (l.isBuffer(c))
        return c.length;
      if (ArrayBuffer.isView(c) || V(c, ArrayBuffer))
        return c.byteLength;
      if (typeof c != "string")
        throw new TypeError(
          'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof c
        );
      const a = c.length, g = arguments.length > 2 && arguments[2] === !0;
      if (!g && a === 0) return 0;
      let I = !1;
      for (; ; )
        switch (n) {
          case "ascii":
          case "latin1":
          case "binary":
            return a;
          case "utf8":
          case "utf-8":
            return ie(c).length;
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return a * 2;
          case "hex":
            return a >>> 1;
          case "base64":
            return Y(c).length;
          default:
            if (I)
              return g ? -1 : ie(c).length;
            n = ("" + n).toLowerCase(), I = !0;
        }
    }
    l.byteLength = m;
    function D(c, n, a) {
      let g = !1;
      if ((n === void 0 || n < 0) && (n = 0), n > this.length || ((a === void 0 || a > this.length) && (a = this.length), a <= 0) || (a >>>= 0, n >>>= 0, a <= n))
        return "";
      for (c || (c = "utf8"); ; )
        switch (c) {
          case "hex":
            return he(this, n, a);
          case "utf8":
          case "utf-8":
            return ae(this, n, a);
          case "ascii":
            return we(this, n, a);
          case "latin1":
          case "binary":
            return z(this, n, a);
          case "base64":
            return $(this, n, a);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return T(this, n, a);
          default:
            if (g) throw new TypeError("Unknown encoding: " + c);
            c = (c + "").toLowerCase(), g = !0;
        }
    }
    l.prototype._isBuffer = !0;
    function R(c, n, a) {
      const g = c[n];
      c[n] = c[a], c[a] = g;
    }
    l.prototype.swap16 = function() {
      const n = this.length;
      if (n % 2 !== 0)
        throw new RangeError("Buffer size must be a multiple of 16-bits");
      for (let a = 0; a < n; a += 2)
        R(this, a, a + 1);
      return this;
    }, l.prototype.swap32 = function() {
      const n = this.length;
      if (n % 4 !== 0)
        throw new RangeError("Buffer size must be a multiple of 32-bits");
      for (let a = 0; a < n; a += 4)
        R(this, a, a + 3), R(this, a + 1, a + 2);
      return this;
    }, l.prototype.swap64 = function() {
      const n = this.length;
      if (n % 8 !== 0)
        throw new RangeError("Buffer size must be a multiple of 64-bits");
      for (let a = 0; a < n; a += 8)
        R(this, a, a + 7), R(this, a + 1, a + 6), R(this, a + 2, a + 5), R(this, a + 3, a + 4);
      return this;
    }, l.prototype.toString = function() {
      const n = this.length;
      return n === 0 ? "" : arguments.length === 0 ? ae(this, 0, n) : D.apply(this, arguments);
    }, l.prototype.toLocaleString = l.prototype.toString, l.prototype.equals = function(n) {
      if (!l.isBuffer(n)) throw new TypeError("Argument must be a Buffer");
      return this === n ? !0 : l.compare(this, n) === 0;
    }, l.prototype.inspect = function() {
      let n = "";
      const a = i.INSPECT_MAX_BYTES;
      return n = this.toString("hex", 0, a).replace(/(.{2})/g, "$1 ").trim(), this.length > a && (n += " ... "), "<Buffer " + n + ">";
    }, r && (l.prototype[r] = l.prototype.inspect), l.prototype.compare = function(n, a, g, I, M) {
      if (V(n, Uint8Array) && (n = l.from(n, n.offset, n.byteLength)), !l.isBuffer(n))
        throw new TypeError(
          'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof n
        );
      if (a === void 0 && (a = 0), g === void 0 && (g = n ? n.length : 0), I === void 0 && (I = 0), M === void 0 && (M = this.length), a < 0 || g > n.length || I < 0 || M > this.length)
        throw new RangeError("out of range index");
      if (I >= M && a >= g)
        return 0;
      if (I >= M)
        return -1;
      if (a >= g)
        return 1;
      if (a >>>= 0, g >>>= 0, I >>>= 0, M >>>= 0, this === n) return 0;
      let K = M - I, me = g - a;
      const Ie = Math.min(K, me), Te = this.slice(I, M), Fe = n.slice(a, g);
      for (let Ae = 0; Ae < Ie; ++Ae)
        if (Te[Ae] !== Fe[Ae]) {
          K = Te[Ae], me = Fe[Ae];
          break;
        }
      return K < me ? -1 : me < K ? 1 : 0;
    };
    function U(c, n, a, g, I) {
      if (c.length === 0) return -1;
      if (typeof a == "string" ? (g = a, a = 0) : a > 2147483647 ? a = 2147483647 : a < -2147483648 && (a = -2147483648), a = +a, Se(a) && (a = I ? 0 : c.length - 1), a < 0 && (a = c.length + a), a >= c.length) {
        if (I) return -1;
        a = c.length - 1;
      } else if (a < 0)
        if (I) a = 0;
        else return -1;
      if (typeof n == "string" && (n = l.from(n, g)), l.isBuffer(n))
        return n.length === 0 ? -1 : k(c, n, a, g, I);
      if (typeof n == "number")
        return n = n & 255, typeof Uint8Array.prototype.indexOf == "function" ? I ? Uint8Array.prototype.indexOf.call(c, n, a) : Uint8Array.prototype.lastIndexOf.call(c, n, a) : k(c, [n], a, g, I);
      throw new TypeError("val must be string, number or Buffer");
    }
    function k(c, n, a, g, I) {
      let M = 1, K = c.length, me = n.length;
      if (g !== void 0 && (g = String(g).toLowerCase(), g === "ucs2" || g === "ucs-2" || g === "utf16le" || g === "utf-16le")) {
        if (c.length < 2 || n.length < 2)
          return -1;
        M = 2, K /= 2, me /= 2, a /= 2;
      }
      function Ie(Fe, Ae) {
        return M === 1 ? Fe[Ae] : Fe.readUInt16BE(Ae * M);
      }
      let Te;
      if (I) {
        let Fe = -1;
        for (Te = a; Te < K; Te++)
          if (Ie(c, Te) === Ie(n, Fe === -1 ? 0 : Te - Fe)) {
            if (Fe === -1 && (Fe = Te), Te - Fe + 1 === me) return Fe * M;
          } else
            Fe !== -1 && (Te -= Te - Fe), Fe = -1;
      } else
        for (a + me > K && (a = K - me), Te = a; Te >= 0; Te--) {
          let Fe = !0;
          for (let Ae = 0; Ae < me; Ae++)
            if (Ie(c, Te + Ae) !== Ie(n, Ae)) {
              Fe = !1;
              break;
            }
          if (Fe) return Te;
        }
      return -1;
    }
    l.prototype.includes = function(n, a, g) {
      return this.indexOf(n, a, g) !== -1;
    }, l.prototype.indexOf = function(n, a, g) {
      return U(this, n, a, g, !0);
    }, l.prototype.lastIndexOf = function(n, a, g) {
      return U(this, n, a, g, !1);
    };
    function q(c, n, a, g) {
      a = Number(a) || 0;
      const I = c.length - a;
      g ? (g = Number(g), g > I && (g = I)) : g = I;
      const M = n.length;
      g > M / 2 && (g = M / 2);
      let K;
      for (K = 0; K < g; ++K) {
        const me = parseInt(n.substr(K * 2, 2), 16);
        if (Se(me)) return K;
        c[a + K] = me;
      }
      return K;
    }
    function oe(c, n, a, g) {
      return ee(ie(n, c.length - a), c, a, g);
    }
    function L(c, n, a, g) {
      return ee(te(n), c, a, g);
    }
    function O(c, n, a, g) {
      return ee(Y(n), c, a, g);
    }
    function Z(c, n, a, g) {
      return ee(v(n, c.length - a), c, a, g);
    }
    l.prototype.write = function(n, a, g, I) {
      if (a === void 0)
        I = "utf8", g = this.length, a = 0;
      else if (g === void 0 && typeof a == "string")
        I = a, g = this.length, a = 0;
      else if (isFinite(a))
        a = a >>> 0, isFinite(g) ? (g = g >>> 0, I === void 0 && (I = "utf8")) : (I = g, g = void 0);
      else
        throw new Error(
          "Buffer.write(string, encoding, offset[, length]) is no longer supported"
        );
      const M = this.length - a;
      if ((g === void 0 || g > M) && (g = M), n.length > 0 && (g < 0 || a < 0) || a > this.length)
        throw new RangeError("Attempt to write outside buffer bounds");
      I || (I = "utf8");
      let K = !1;
      for (; ; )
        switch (I) {
          case "hex":
            return q(this, n, a, g);
          case "utf8":
          case "utf-8":
            return oe(this, n, a, g);
          case "ascii":
          case "latin1":
          case "binary":
            return L(this, n, a, g);
          case "base64":
            return O(this, n, a, g);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return Z(this, n, a, g);
          default:
            if (K) throw new TypeError("Unknown encoding: " + I);
            I = ("" + I).toLowerCase(), K = !0;
        }
    }, l.prototype.toJSON = function() {
      return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
      };
    };
    function $(c, n, a) {
      return n === 0 && a === c.length ? e.fromByteArray(c) : e.fromByteArray(c.slice(n, a));
    }
    function ae(c, n, a) {
      a = Math.min(c.length, a);
      const g = [];
      let I = n;
      for (; I < a; ) {
        const M = c[I];
        let K = null, me = M > 239 ? 4 : M > 223 ? 3 : M > 191 ? 2 : 1;
        if (I + me <= a) {
          let Ie, Te, Fe, Ae;
          switch (me) {
            case 1:
              M < 128 && (K = M);
              break;
            case 2:
              Ie = c[I + 1], (Ie & 192) === 128 && (Ae = (M & 31) << 6 | Ie & 63, Ae > 127 && (K = Ae));
              break;
            case 3:
              Ie = c[I + 1], Te = c[I + 2], (Ie & 192) === 128 && (Te & 192) === 128 && (Ae = (M & 15) << 12 | (Ie & 63) << 6 | Te & 63, Ae > 2047 && (Ae < 55296 || Ae > 57343) && (K = Ae));
              break;
            case 4:
              Ie = c[I + 1], Te = c[I + 2], Fe = c[I + 3], (Ie & 192) === 128 && (Te & 192) === 128 && (Fe & 192) === 128 && (Ae = (M & 15) << 18 | (Ie & 63) << 12 | (Te & 63) << 6 | Fe & 63, Ae > 65535 && Ae < 1114112 && (K = Ae));
          }
        }
        K === null ? (K = 65533, me = 1) : K > 65535 && (K -= 65536, g.push(K >>> 10 & 1023 | 55296), K = 56320 | K & 1023), g.push(K), I += me;
      }
      return le(g);
    }
    const fe = 4096;
    function le(c) {
      const n = c.length;
      if (n <= fe)
        return String.fromCharCode.apply(String, c);
      let a = "", g = 0;
      for (; g < n; )
        a += String.fromCharCode.apply(
          String,
          c.slice(g, g += fe)
        );
      return a;
    }
    function we(c, n, a) {
      let g = "";
      a = Math.min(c.length, a);
      for (let I = n; I < a; ++I)
        g += String.fromCharCode(c[I] & 127);
      return g;
    }
    function z(c, n, a) {
      let g = "";
      a = Math.min(c.length, a);
      for (let I = n; I < a; ++I)
        g += String.fromCharCode(c[I]);
      return g;
    }
    function he(c, n, a) {
      const g = c.length;
      (!n || n < 0) && (n = 0), (!a || a < 0 || a > g) && (a = g);
      let I = "";
      for (let M = n; M < a; ++M)
        I += je[c[M]];
      return I;
    }
    function T(c, n, a) {
      const g = c.slice(n, a);
      let I = "";
      for (let M = 0; M < g.length - 1; M += 2)
        I += String.fromCharCode(g[M] + g[M + 1] * 256);
      return I;
    }
    l.prototype.slice = function(n, a) {
      const g = this.length;
      n = ~~n, a = a === void 0 ? g : ~~a, n < 0 ? (n += g, n < 0 && (n = 0)) : n > g && (n = g), a < 0 ? (a += g, a < 0 && (a = 0)) : a > g && (a = g), a < n && (a = n);
      const I = this.subarray(n, a);
      return Object.setPrototypeOf(I, l.prototype), I;
    };
    function G(c, n, a) {
      if (c % 1 !== 0 || c < 0) throw new RangeError("offset is not uint");
      if (c + n > a) throw new RangeError("Trying to access beyond buffer length");
    }
    l.prototype.readUintLE = l.prototype.readUIntLE = function(n, a, g) {
      n = n >>> 0, a = a >>> 0, g || G(n, a, this.length);
      let I = this[n], M = 1, K = 0;
      for (; ++K < a && (M *= 256); )
        I += this[n + K] * M;
      return I;
    }, l.prototype.readUintBE = l.prototype.readUIntBE = function(n, a, g) {
      n = n >>> 0, a = a >>> 0, g || G(n, a, this.length);
      let I = this[n + --a], M = 1;
      for (; a > 0 && (M *= 256); )
        I += this[n + --a] * M;
      return I;
    }, l.prototype.readUint8 = l.prototype.readUInt8 = function(n, a) {
      return n = n >>> 0, a || G(n, 1, this.length), this[n];
    }, l.prototype.readUint16LE = l.prototype.readUInt16LE = function(n, a) {
      return n = n >>> 0, a || G(n, 2, this.length), this[n] | this[n + 1] << 8;
    }, l.prototype.readUint16BE = l.prototype.readUInt16BE = function(n, a) {
      return n = n >>> 0, a || G(n, 2, this.length), this[n] << 8 | this[n + 1];
    }, l.prototype.readUint32LE = l.prototype.readUInt32LE = function(n, a) {
      return n = n >>> 0, a || G(n, 4, this.length), (this[n] | this[n + 1] << 8 | this[n + 2] << 16) + this[n + 3] * 16777216;
    }, l.prototype.readUint32BE = l.prototype.readUInt32BE = function(n, a) {
      return n = n >>> 0, a || G(n, 4, this.length), this[n] * 16777216 + (this[n + 1] << 16 | this[n + 2] << 8 | this[n + 3]);
    }, l.prototype.readBigUInt64LE = xe(function(n) {
      n = n >>> 0, C(n, "offset");
      const a = this[n], g = this[n + 7];
      (a === void 0 || g === void 0) && P(n, this.length - 8);
      const I = a + this[++n] * 2 ** 8 + this[++n] * 2 ** 16 + this[++n] * 2 ** 24, M = this[++n] + this[++n] * 2 ** 8 + this[++n] * 2 ** 16 + g * 2 ** 24;
      return BigInt(I) + (BigInt(M) << BigInt(32));
    }), l.prototype.readBigUInt64BE = xe(function(n) {
      n = n >>> 0, C(n, "offset");
      const a = this[n], g = this[n + 7];
      (a === void 0 || g === void 0) && P(n, this.length - 8);
      const I = a * 2 ** 24 + this[++n] * 2 ** 16 + this[++n] * 2 ** 8 + this[++n], M = this[++n] * 2 ** 24 + this[++n] * 2 ** 16 + this[++n] * 2 ** 8 + g;
      return (BigInt(I) << BigInt(32)) + BigInt(M);
    }), l.prototype.readIntLE = function(n, a, g) {
      n = n >>> 0, a = a >>> 0, g || G(n, a, this.length);
      let I = this[n], M = 1, K = 0;
      for (; ++K < a && (M *= 256); )
        I += this[n + K] * M;
      return M *= 128, I >= M && (I -= Math.pow(2, 8 * a)), I;
    }, l.prototype.readIntBE = function(n, a, g) {
      n = n >>> 0, a = a >>> 0, g || G(n, a, this.length);
      let I = a, M = 1, K = this[n + --I];
      for (; I > 0 && (M *= 256); )
        K += this[n + --I] * M;
      return M *= 128, K >= M && (K -= Math.pow(2, 8 * a)), K;
    }, l.prototype.readInt8 = function(n, a) {
      return n = n >>> 0, a || G(n, 1, this.length), this[n] & 128 ? (255 - this[n] + 1) * -1 : this[n];
    }, l.prototype.readInt16LE = function(n, a) {
      n = n >>> 0, a || G(n, 2, this.length);
      const g = this[n] | this[n + 1] << 8;
      return g & 32768 ? g | 4294901760 : g;
    }, l.prototype.readInt16BE = function(n, a) {
      n = n >>> 0, a || G(n, 2, this.length);
      const g = this[n + 1] | this[n] << 8;
      return g & 32768 ? g | 4294901760 : g;
    }, l.prototype.readInt32LE = function(n, a) {
      return n = n >>> 0, a || G(n, 4, this.length), this[n] | this[n + 1] << 8 | this[n + 2] << 16 | this[n + 3] << 24;
    }, l.prototype.readInt32BE = function(n, a) {
      return n = n >>> 0, a || G(n, 4, this.length), this[n] << 24 | this[n + 1] << 16 | this[n + 2] << 8 | this[n + 3];
    }, l.prototype.readBigInt64LE = xe(function(n) {
      n = n >>> 0, C(n, "offset");
      const a = this[n], g = this[n + 7];
      (a === void 0 || g === void 0) && P(n, this.length - 8);
      const I = this[n + 4] + this[n + 5] * 2 ** 8 + this[n + 6] * 2 ** 16 + (g << 24);
      return (BigInt(I) << BigInt(32)) + BigInt(a + this[++n] * 2 ** 8 + this[++n] * 2 ** 16 + this[++n] * 2 ** 24);
    }), l.prototype.readBigInt64BE = xe(function(n) {
      n = n >>> 0, C(n, "offset");
      const a = this[n], g = this[n + 7];
      (a === void 0 || g === void 0) && P(n, this.length - 8);
      const I = (a << 24) + // Overflow
      this[++n] * 2 ** 16 + this[++n] * 2 ** 8 + this[++n];
      return (BigInt(I) << BigInt(32)) + BigInt(this[++n] * 2 ** 24 + this[++n] * 2 ** 16 + this[++n] * 2 ** 8 + g);
    }), l.prototype.readFloatLE = function(n, a) {
      return n = n >>> 0, a || G(n, 4, this.length), t.read(this, n, !0, 23, 4);
    }, l.prototype.readFloatBE = function(n, a) {
      return n = n >>> 0, a || G(n, 4, this.length), t.read(this, n, !1, 23, 4);
    }, l.prototype.readDoubleLE = function(n, a) {
      return n = n >>> 0, a || G(n, 8, this.length), t.read(this, n, !0, 52, 8);
    }, l.prototype.readDoubleBE = function(n, a) {
      return n = n >>> 0, a || G(n, 8, this.length), t.read(this, n, !1, 52, 8);
    };
    function re(c, n, a, g, I, M) {
      if (!l.isBuffer(c)) throw new TypeError('"buffer" argument must be a Buffer instance');
      if (n > I || n < M) throw new RangeError('"value" argument is out of bounds');
      if (a + g > c.length) throw new RangeError("Index out of range");
    }
    l.prototype.writeUintLE = l.prototype.writeUIntLE = function(n, a, g, I) {
      if (n = +n, a = a >>> 0, g = g >>> 0, !I) {
        const me = Math.pow(2, 8 * g) - 1;
        re(this, n, a, g, me, 0);
      }
      let M = 1, K = 0;
      for (this[a] = n & 255; ++K < g && (M *= 256); )
        this[a + K] = n / M & 255;
      return a + g;
    }, l.prototype.writeUintBE = l.prototype.writeUIntBE = function(n, a, g, I) {
      if (n = +n, a = a >>> 0, g = g >>> 0, !I) {
        const me = Math.pow(2, 8 * g) - 1;
        re(this, n, a, g, me, 0);
      }
      let M = g - 1, K = 1;
      for (this[a + M] = n & 255; --M >= 0 && (K *= 256); )
        this[a + M] = n / K & 255;
      return a + g;
    }, l.prototype.writeUint8 = l.prototype.writeUInt8 = function(n, a, g) {
      return n = +n, a = a >>> 0, g || re(this, n, a, 1, 255, 0), this[a] = n & 255, a + 1;
    }, l.prototype.writeUint16LE = l.prototype.writeUInt16LE = function(n, a, g) {
      return n = +n, a = a >>> 0, g || re(this, n, a, 2, 65535, 0), this[a] = n & 255, this[a + 1] = n >>> 8, a + 2;
    }, l.prototype.writeUint16BE = l.prototype.writeUInt16BE = function(n, a, g) {
      return n = +n, a = a >>> 0, g || re(this, n, a, 2, 65535, 0), this[a] = n >>> 8, this[a + 1] = n & 255, a + 2;
    }, l.prototype.writeUint32LE = l.prototype.writeUInt32LE = function(n, a, g) {
      return n = +n, a = a >>> 0, g || re(this, n, a, 4, 4294967295, 0), this[a + 3] = n >>> 24, this[a + 2] = n >>> 16, this[a + 1] = n >>> 8, this[a] = n & 255, a + 4;
    }, l.prototype.writeUint32BE = l.prototype.writeUInt32BE = function(n, a, g) {
      return n = +n, a = a >>> 0, g || re(this, n, a, 4, 4294967295, 0), this[a] = n >>> 24, this[a + 1] = n >>> 16, this[a + 2] = n >>> 8, this[a + 3] = n & 255, a + 4;
    };
    function Q(c, n, a, g, I) {
      be(n, g, I, c, a, 7);
      let M = Number(n & BigInt(4294967295));
      c[a++] = M, M = M >> 8, c[a++] = M, M = M >> 8, c[a++] = M, M = M >> 8, c[a++] = M;
      let K = Number(n >> BigInt(32) & BigInt(4294967295));
      return c[a++] = K, K = K >> 8, c[a++] = K, K = K >> 8, c[a++] = K, K = K >> 8, c[a++] = K, a;
    }
    function ce(c, n, a, g, I) {
      be(n, g, I, c, a, 7);
      let M = Number(n & BigInt(4294967295));
      c[a + 7] = M, M = M >> 8, c[a + 6] = M, M = M >> 8, c[a + 5] = M, M = M >> 8, c[a + 4] = M;
      let K = Number(n >> BigInt(32) & BigInt(4294967295));
      return c[a + 3] = K, K = K >> 8, c[a + 2] = K, K = K >> 8, c[a + 1] = K, K = K >> 8, c[a] = K, a + 8;
    }
    l.prototype.writeBigUInt64LE = xe(function(n, a = 0) {
      return Q(this, n, a, BigInt(0), BigInt("0xffffffffffffffff"));
    }), l.prototype.writeBigUInt64BE = xe(function(n, a = 0) {
      return ce(this, n, a, BigInt(0), BigInt("0xffffffffffffffff"));
    }), l.prototype.writeIntLE = function(n, a, g, I) {
      if (n = +n, a = a >>> 0, !I) {
        const Ie = Math.pow(2, 8 * g - 1);
        re(this, n, a, g, Ie - 1, -Ie);
      }
      let M = 0, K = 1, me = 0;
      for (this[a] = n & 255; ++M < g && (K *= 256); )
        n < 0 && me === 0 && this[a + M - 1] !== 0 && (me = 1), this[a + M] = (n / K >> 0) - me & 255;
      return a + g;
    }, l.prototype.writeIntBE = function(n, a, g, I) {
      if (n = +n, a = a >>> 0, !I) {
        const Ie = Math.pow(2, 8 * g - 1);
        re(this, n, a, g, Ie - 1, -Ie);
      }
      let M = g - 1, K = 1, me = 0;
      for (this[a + M] = n & 255; --M >= 0 && (K *= 256); )
        n < 0 && me === 0 && this[a + M + 1] !== 0 && (me = 1), this[a + M] = (n / K >> 0) - me & 255;
      return a + g;
    }, l.prototype.writeInt8 = function(n, a, g) {
      return n = +n, a = a >>> 0, g || re(this, n, a, 1, 127, -128), n < 0 && (n = 255 + n + 1), this[a] = n & 255, a + 1;
    }, l.prototype.writeInt16LE = function(n, a, g) {
      return n = +n, a = a >>> 0, g || re(this, n, a, 2, 32767, -32768), this[a] = n & 255, this[a + 1] = n >>> 8, a + 2;
    }, l.prototype.writeInt16BE = function(n, a, g) {
      return n = +n, a = a >>> 0, g || re(this, n, a, 2, 32767, -32768), this[a] = n >>> 8, this[a + 1] = n & 255, a + 2;
    }, l.prototype.writeInt32LE = function(n, a, g) {
      return n = +n, a = a >>> 0, g || re(this, n, a, 4, 2147483647, -2147483648), this[a] = n & 255, this[a + 1] = n >>> 8, this[a + 2] = n >>> 16, this[a + 3] = n >>> 24, a + 4;
    }, l.prototype.writeInt32BE = function(n, a, g) {
      return n = +n, a = a >>> 0, g || re(this, n, a, 4, 2147483647, -2147483648), n < 0 && (n = 4294967295 + n + 1), this[a] = n >>> 24, this[a + 1] = n >>> 16, this[a + 2] = n >>> 8, this[a + 3] = n & 255, a + 4;
    }, l.prototype.writeBigInt64LE = xe(function(n, a = 0) {
      return Q(this, n, a, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    }), l.prototype.writeBigInt64BE = xe(function(n, a = 0) {
      return ce(this, n, a, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    function _e(c, n, a, g, I, M) {
      if (a + g > c.length) throw new RangeError("Index out of range");
      if (a < 0) throw new RangeError("Index out of range");
    }
    function Ee(c, n, a, g, I) {
      return n = +n, a = a >>> 0, I || _e(c, n, a, 4), t.write(c, n, a, g, 23, 4), a + 4;
    }
    l.prototype.writeFloatLE = function(n, a, g) {
      return Ee(this, n, a, !0, g);
    }, l.prototype.writeFloatBE = function(n, a, g) {
      return Ee(this, n, a, !1, g);
    };
    function ye(c, n, a, g, I) {
      return n = +n, a = a >>> 0, I || _e(c, n, a, 8), t.write(c, n, a, g, 52, 8), a + 8;
    }
    l.prototype.writeDoubleLE = function(n, a, g) {
      return ye(this, n, a, !0, g);
    }, l.prototype.writeDoubleBE = function(n, a, g) {
      return ye(this, n, a, !1, g);
    }, l.prototype.copy = function(n, a, g, I) {
      if (!l.isBuffer(n)) throw new TypeError("argument should be a Buffer");
      if (g || (g = 0), !I && I !== 0 && (I = this.length), a >= n.length && (a = n.length), a || (a = 0), I > 0 && I < g && (I = g), I === g || n.length === 0 || this.length === 0) return 0;
      if (a < 0)
        throw new RangeError("targetStart out of bounds");
      if (g < 0 || g >= this.length) throw new RangeError("Index out of range");
      if (I < 0) throw new RangeError("sourceEnd out of bounds");
      I > this.length && (I = this.length), n.length - a < I - g && (I = n.length - a + g);
      const M = I - g;
      return this === n && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(a, g, I) : Uint8Array.prototype.set.call(
        n,
        this.subarray(g, I),
        a
      ), M;
    }, l.prototype.fill = function(n, a, g, I) {
      if (typeof n == "string") {
        if (typeof a == "string" ? (I = a, a = 0, g = this.length) : typeof g == "string" && (I = g, g = this.length), I !== void 0 && typeof I != "string")
          throw new TypeError("encoding must be a string");
        if (typeof I == "string" && !l.isEncoding(I))
          throw new TypeError("Unknown encoding: " + I);
        if (n.length === 1) {
          const K = n.charCodeAt(0);
          (I === "utf8" && K < 128 || I === "latin1") && (n = K);
        }
      } else typeof n == "number" ? n = n & 255 : typeof n == "boolean" && (n = Number(n));
      if (a < 0 || this.length < a || this.length < g)
        throw new RangeError("Out of range index");
      if (g <= a)
        return this;
      a = a >>> 0, g = g === void 0 ? this.length : g >>> 0, n || (n = 0);
      let M;
      if (typeof n == "number")
        for (M = a; M < g; ++M)
          this[M] = n;
      else {
        const K = l.isBuffer(n) ? n : l.from(n, I), me = K.length;
        if (me === 0)
          throw new TypeError('The value "' + n + '" is invalid for argument "value"');
        for (M = 0; M < g - a; ++M)
          this[M + a] = K[M % me];
      }
      return this;
    };
    const H = {};
    function X(c, n, a) {
      H[c] = class extends a {
        constructor() {
          super(), Object.defineProperty(this, "message", {
            value: n.apply(this, arguments),
            writable: !0,
            configurable: !0
          }), this.name = `${this.name} [${c}]`, this.stack, delete this.name;
        }
        get code() {
          return c;
        }
        set code(I) {
          Object.defineProperty(this, "code", {
            configurable: !0,
            enumerable: !0,
            value: I,
            writable: !0
          });
        }
        toString() {
          return `${this.name} [${c}]: ${this.message}`;
        }
      };
    }
    X(
      "ERR_BUFFER_OUT_OF_BOUNDS",
      function(c) {
        return c ? `${c} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
      },
      RangeError
    ), X(
      "ERR_INVALID_ARG_TYPE",
      function(c, n) {
        return `The "${c}" argument must be of type number. Received type ${typeof n}`;
      },
      TypeError
    ), X(
      "ERR_OUT_OF_RANGE",
      function(c, n, a) {
        let g = `The value of "${c}" is out of range.`, I = a;
        return Number.isInteger(a) && Math.abs(a) > 2 ** 32 ? I = ue(String(a)) : typeof a == "bigint" && (I = String(a), (a > BigInt(2) ** BigInt(32) || a < -(BigInt(2) ** BigInt(32))) && (I = ue(I)), I += "n"), g += ` It must be ${n}. Received ${I}`, g;
      },
      RangeError
    );
    function ue(c) {
      let n = "", a = c.length;
      const g = c[0] === "-" ? 1 : 0;
      for (; a >= g + 4; a -= 3)
        n = `_${c.slice(a - 3, a)}${n}`;
      return `${c.slice(0, a)}${n}`;
    }
    function ge(c, n, a) {
      C(n, "offset"), (c[n] === void 0 || c[n + a] === void 0) && P(n, c.length - (a + 1));
    }
    function be(c, n, a, g, I, M) {
      if (c > a || c < n) {
        const K = typeof n == "bigint" ? "n" : "";
        let me;
        throw n === 0 || n === BigInt(0) ? me = `>= 0${K} and < 2${K} ** ${(M + 1) * 8}${K}` : me = `>= -(2${K} ** ${(M + 1) * 8 - 1}${K}) and < 2 ** ${(M + 1) * 8 - 1}${K}`, new H.ERR_OUT_OF_RANGE("value", me, c);
      }
      ge(g, I, M);
    }
    function C(c, n) {
      if (typeof c != "number")
        throw new H.ERR_INVALID_ARG_TYPE(n, "number", c);
    }
    function P(c, n, a) {
      throw Math.floor(c) !== c ? (C(c, a), new H.ERR_OUT_OF_RANGE("offset", "an integer", c)) : n < 0 ? new H.ERR_BUFFER_OUT_OF_BOUNDS() : new H.ERR_OUT_OF_RANGE(
        "offset",
        `>= 0 and <= ${n}`,
        c
      );
    }
    const W = /[^+/0-9A-Za-z-_]/g;
    function J(c) {
      if (c = c.split("=")[0], c = c.trim().replace(W, ""), c.length < 2) return "";
      for (; c.length % 4 !== 0; )
        c = c + "=";
      return c;
    }
    function ie(c, n) {
      n = n || 1 / 0;
      let a;
      const g = c.length;
      let I = null;
      const M = [];
      for (let K = 0; K < g; ++K) {
        if (a = c.charCodeAt(K), a > 55295 && a < 57344) {
          if (!I) {
            if (a > 56319) {
              (n -= 3) > -1 && M.push(239, 191, 189);
              continue;
            } else if (K + 1 === g) {
              (n -= 3) > -1 && M.push(239, 191, 189);
              continue;
            }
            I = a;
            continue;
          }
          if (a < 56320) {
            (n -= 3) > -1 && M.push(239, 191, 189), I = a;
            continue;
          }
          a = (I - 55296 << 10 | a - 56320) + 65536;
        } else I && (n -= 3) > -1 && M.push(239, 191, 189);
        if (I = null, a < 128) {
          if ((n -= 1) < 0) break;
          M.push(a);
        } else if (a < 2048) {
          if ((n -= 2) < 0) break;
          M.push(
            a >> 6 | 192,
            a & 63 | 128
          );
        } else if (a < 65536) {
          if ((n -= 3) < 0) break;
          M.push(
            a >> 12 | 224,
            a >> 6 & 63 | 128,
            a & 63 | 128
          );
        } else if (a < 1114112) {
          if ((n -= 4) < 0) break;
          M.push(
            a >> 18 | 240,
            a >> 12 & 63 | 128,
            a >> 6 & 63 | 128,
            a & 63 | 128
          );
        } else
          throw new Error("Invalid code point");
      }
      return M;
    }
    function te(c) {
      const n = [];
      for (let a = 0; a < c.length; ++a)
        n.push(c.charCodeAt(a) & 255);
      return n;
    }
    function v(c, n) {
      let a, g, I;
      const M = [];
      for (let K = 0; K < c.length && !((n -= 2) < 0); ++K)
        a = c.charCodeAt(K), g = a >> 8, I = a % 256, M.push(I), M.push(g);
      return M;
    }
    function Y(c) {
      return e.toByteArray(J(c));
    }
    function ee(c, n, a, g) {
      let I;
      for (I = 0; I < g && !(I + a >= n.length || I >= c.length); ++I)
        n[I + a] = c[I];
      return I;
    }
    function V(c, n) {
      return c instanceof n || c != null && c.constructor != null && c.constructor.name != null && c.constructor.name === n.name;
    }
    function Se(c) {
      return c !== c;
    }
    const je = (function() {
      const c = "0123456789abcdef", n = new Array(256);
      for (let a = 0; a < 16; ++a) {
        const g = a * 16;
        for (let I = 0; I < 16; ++I)
          n[g + I] = c[a] + c[I];
      }
      return n;
    })();
    function xe(c) {
      return typeof BigInt > "u" ? Oe : c;
    }
    function Oe() {
      throw new Error("BigInt not supported");
    }
  })(yr)), yr;
}
var ps = Ke();
const vt = "http://www.w3.org/1999/02/22-rdf-syntax-ns#", Ct = "http://www.w3.org/2001/XMLSchema#", Zt = "http://www.w3.org/2000/10/swap/", Be = {
  xsd: {
    decimal: `${Ct}decimal`,
    boolean: `${Ct}boolean`,
    double: `${Ct}double`,
    integer: `${Ct}integer`,
    string: `${Ct}string`
  },
  rdf: {
    type: `${vt}type`,
    nil: `${vt}nil`,
    first: `${vt}first`,
    rest: `${vt}rest`,
    langString: `${vt}langString`
  },
  owl: {
    sameAs: "http://www.w3.org/2002/07/owl#sameAs"
  },
  r: {
    forSome: `${Zt}reify#forSome`,
    forAll: `${Zt}reify#forAll`
  },
  log: {
    implies: `${Zt}log#implies`,
    isImpliedBy: `${Zt}log#isImpliedBy`
  }
}, { xsd: Jt } = Be, _s = /\\u([a-fA-F0-9]{4})|\\U([a-fA-F0-9]{8})|\\([^])/g, wi = {
  "\\": "\\",
  "'": "'",
  '"': '"',
  n: `
`,
  r: "\r",
  t: "	",
  f: "\f",
  b: "\b",
  _: "_",
  "~": "~",
  ".": ".",
  "-": "-",
  "!": "!",
  $: "$",
  "&": "&",
  "(": "(",
  ")": ")",
  "*": "*",
  "+": "+",
  ",": ",",
  ";": ";",
  "=": "=",
  "/": "/",
  "?": "?",
  "#": "#",
  "@": "@",
  "%": "%"
}, bs = /[\x00-\x20<>\\"\{\}\|\^\`]/, gs = {
  _iri: !0,
  _unescapedIri: !0,
  _simpleQuotedString: !0,
  _langcode: !0,
  _blank: !0,
  _newline: !0,
  _comment: !0,
  _whitespace: !0,
  _endOfFile: !0
}, ys = /$0^/;
class ws {
  constructor(e) {
    if (this._iri = /^<((?:[^ <>{}\\]|\\[uU])+)>[ \t]*/, this._unescapedIri = /^<([^\x00-\x20<>\\"\{\}\|\^\`]*)>[ \t]*/, this._simpleQuotedString = /^"([^"\\\r\n]*)"(?=[^"])/, this._simpleApostropheString = /^'([^'\\\r\n]*)'(?=[^'])/, this._langcode = /^@([a-z]+(?:-[a-z0-9]+)*)(?=[^a-z0-9\-])/i, this._prefix = /^((?:[A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:\.?[\-0-9A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)?:(?=[#\s<])/, this._prefixed = /^((?:[A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:\.?[\-0-9A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)?:((?:(?:[0-:A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff]|%[0-9a-fA-F]{2}|\\[!#-\/;=?\-@_~])(?:(?:[\.\-0-:A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff]|%[0-9a-fA-F]{2}|\\[!#-\/;=?\-@_~])*(?:[\-0-:A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff]|%[0-9a-fA-F]{2}|\\[!#-\/;=?\-@_~]))?)?)(?:[ \t]+|(?=\.?[,;!\^\s#()\[\]\{\}"'<>]))/, this._variable = /^\?(?:(?:[A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:[\-0-:A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)(?=[.,;!\^\s#()\[\]\{\}"'<>])/, this._blank = /^_:((?:[0-9A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:\.?[\-0-9A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)(?:[ \t]+|(?=\.?[,;:\s#()\[\]\{\}"'<>]))/, this._number = /^[\-+]?(?:(\d+\.\d*|\.?\d+)[eE][\-+]?|\d*(\.)?)\d+(?=\.?[,;:\s#()\[\]\{\}"'<>])/, this._boolean = /^(?:true|false)(?=[.,;\s#()\[\]\{\}"'<>])/, this._keyword = /^@[a-z]+(?=[\s#<:])/i, this._sparqlKeyword = /^(?:PREFIX|BASE|GRAPH)(?=[\s#<])/i, this._shortPredicates = /^a(?=[\s#()\[\]\{\}"'<>])/, this._newline = /^[ \t]*(?:#[^\n\r]*)?(?:\r\n|\n|\r)[ \t]*/, this._comment = /#([^\n\r]*)/, this._whitespace = /^[ \t]+/, this._endOfFile = /^(?:#[^\n\r]*)?$/, e = e || {}, this._isImpliedBy = e.isImpliedBy, this._lineMode = !!e.lineMode) {
      this._n3Mode = !1;
      for (const t in this)
        !(t in gs) && this[t] instanceof RegExp && (this[t] = ys);
    } else
      this._n3Mode = e.n3 !== !1;
    this.comments = !!e.comments, this._literalClosingPos = 0;
  }
  // ## Private methods
  // ### `_tokenizeToEnd` tokenizes as for as possible, emitting tokens through the callback
  _tokenizeToEnd(e, t) {
    let r = this._input, s = r.length;
    for (; ; ) {
      let l, b;
      for (; l = this._newline.exec(r); )
        this.comments && (b = this._comment.exec(l[0])) && o("comment", b[1], "", this._line, l[0].length), r = r.substr(l[0].length, r.length), s = r.length, this._line++;
      if (!l && (l = this._whitespace.exec(r)) && (r = r.substr(l[0].length, r.length)), this._endOfFile.test(r))
        return t && (this.comments && (b = this._comment.exec(r)) && o("comment", b[1], "", this._line, r.length), r = null, o("eof", "", "", this._line, 0)), this._input = r;
      const u = this._line, h = r[0];
      let d = "", F = "", N = "", w = null, A = 0, x = !1;
      switch (h) {
        case "^":
          if (r.length < 3)
            break;
          if (r[1] === "^") {
            if (this._previousMarker = "^^", r = r.substr(2), r[0] !== "<") {
              x = !0;
              break;
            }
          } else {
            this._n3Mode && (A = 1, d = "^");
            break;
          }
        // Fall through in case the type is an IRI
        case "<":
          if (w = this._unescapedIri.exec(r))
            d = "IRI", F = w[1];
          else if (w = this._iri.exec(r)) {
            if (F = this._unescape(w[1]), F === null || bs.test(F))
              return f(this);
            d = "IRI";
          } else r.length > 1 && r[1] === "<" ? (d = "<<", A = 2) : this._n3Mode && r.length > 1 && r[1] === "=" && (A = 2, this._isImpliedBy ? (d = "abbreviation", F = "<") : (d = "inverse", F = ">"));
          break;
        case ">":
          r.length > 1 && r[1] === ">" && (d = ">>", A = 2);
          break;
        case "_":
          ((w = this._blank.exec(r)) || t && (w = this._blank.exec(`${r} `))) && (d = "blank", N = "_", F = w[1]);
          break;
        case '"':
          if (w = this._simpleQuotedString.exec(r))
            F = w[1];
          else if ({ value: F, matchLength: A } = this._parseLiteral(r), F === null)
            return f(this);
          (w !== null || A !== 0) && (d = "literal", this._literalClosingPos = 0);
          break;
        case "'":
          if (!this._lineMode) {
            if (w = this._simpleApostropheString.exec(r))
              F = w[1];
            else if ({ value: F, matchLength: A } = this._parseLiteral(r), F === null)
              return f(this);
            (w !== null || A !== 0) && (d = "literal", this._literalClosingPos = 0);
          }
          break;
        case "?":
          this._n3Mode && (w = this._variable.exec(r)) && (d = "var", F = w[0]);
          break;
        case "@":
          this._previousMarker === "literal" && (w = this._langcode.exec(r)) ? (d = "langcode", F = w[1]) : (w = this._keyword.exec(r)) && (d = w[0]);
          break;
        case ".":
          if (r.length === 1 ? t : r[1] < "0" || r[1] > "9") {
            d = ".", A = 1;
            break;
          }
        // Fall through to numerical case (could be a decimal dot)
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
        case "+":
        case "-":
          (w = this._number.exec(r) || t && (w = this._number.exec(`${r} `))) && (d = "literal", F = w[0], N = typeof w[1] == "string" ? Jt.double : typeof w[2] == "string" ? Jt.decimal : Jt.integer);
          break;
        case "B":
        case "b":
        case "p":
        case "P":
        case "G":
        case "g":
          (w = this._sparqlKeyword.exec(r)) ? d = w[0].toUpperCase() : x = !0;
          break;
        case "f":
        case "t":
          (w = this._boolean.exec(r)) ? (d = "literal", F = w[0], N = Jt.boolean) : x = !0;
          break;
        case "a":
          (w = this._shortPredicates.exec(r)) ? (d = "abbreviation", F = "a") : x = !0;
          break;
        case "=":
          this._n3Mode && r.length > 1 && (d = "abbreviation", r[1] !== ">" ? (A = 1, F = "=") : (A = 2, F = ">"));
          break;
        case "!":
          if (!this._n3Mode)
            break;
        case ",":
        case ";":
        case "[":
        case "]":
        case "(":
        case ")":
        case "}":
          this._lineMode || (A = 1, d = h);
          break;
        case "{":
          !this._lineMode && r.length >= 2 && (r[1] === "|" ? (d = "{|", A = 2) : (d = h, A = 1));
          break;
        case "|":
          r.length >= 2 && r[1] === "}" && (d = "|}", A = 2);
          break;
        default:
          x = !0;
      }
      if (x && ((this._previousMarker === "@prefix" || this._previousMarker === "PREFIX") && (w = this._prefix.exec(r)) ? (d = "prefix", F = w[1] || "") : ((w = this._prefixed.exec(r)) || t && (w = this._prefixed.exec(`${r} `))) && (d = "prefixed", N = w[1] || "", F = this._unescape(w[2]))), this._previousMarker === "^^")
        switch (d) {
          case "prefixed":
            d = "type";
            break;
          case "IRI":
            d = "typeIRI";
            break;
          default:
            d = "";
        }
      if (!d)
        return t || !/^'''|^"""/.test(r) && /\n|\r/.test(r) ? f(this) : this._input = r;
      const p = A || w[0].length, S = o(d, F, N, u, p);
      this.previousToken = S, this._previousMarker = d, r = r.substr(p, r.length);
    }
    function o(l, b, u, h, d) {
      const F = r ? s - r.length : s, N = F + d, w = { type: l, value: b, prefix: u, line: h, start: F, end: N };
      return e(null, w), w;
    }
    function f(l) {
      e(l._syntaxError(/^\S*/.exec(r)[0]));
    }
  }
  // ### `_unescape` replaces N3 escape codes by their corresponding characters
  _unescape(e) {
    let t = !1;
    const r = e.replace(_s, (s, o, f, l) => {
      if (typeof o == "string")
        return String.fromCharCode(Number.parseInt(o, 16));
      if (typeof f == "string") {
        let b = Number.parseInt(f, 16);
        return b <= 65535 ? String.fromCharCode(Number.parseInt(f, 16)) : String.fromCharCode(55296 + ((b -= 65536) >> 10), 56320 + (b & 1023));
      }
      return l in wi ? wi[l] : (t = !0, "");
    });
    return t ? null : r;
  }
  // ### `_parseLiteral` parses a literal into an unescaped value
  _parseLiteral(e) {
    if (e.length >= 3) {
      const t = e.match(/^(?:"""|"|'''|'|)/)[0], r = t.length;
      let s = Math.max(this._literalClosingPos, r);
      for (; (s = e.indexOf(t, s)) > 0; ) {
        let o = 0;
        for (; e[s - o - 1] === "\\"; )
          o++;
        if (o % 2 === 0) {
          const f = e.substring(r, s), l = f.split(/\r\n|\r|\n/).length - 1, b = s + r;
          if (r === 1 && l !== 0 || r === 3 && this._lineMode)
            break;
          return this._line += l, { value: this._unescape(f), matchLength: b };
        }
        s++;
      }
      this._literalClosingPos = e.length - r + 1;
    }
    return { value: "", matchLength: 0 };
  }
  // ### `_syntaxError` creates a syntax error for the given issue
  _syntaxError(e) {
    this._input = null;
    const t = new Error(`Unexpected "${e}" on line ${this._line}.`);
    return t.context = {
      token: void 0,
      line: this._line,
      previousToken: this.previousToken
    }, t;
  }
  // ### Strips off any starting UTF BOM mark.
  _readStartingBom(e) {
    return e.startsWith("\uFEFF") ? e.substr(1) : e;
  }
  // ## Public methods
  // ### `tokenize` starts the transformation of an N3 document into an array of tokens.
  // The input can be a string or a stream.
  tokenize(e, t) {
    if (this._line = 1, typeof e == "string")
      if (this._input = this._readStartingBom(e), typeof t == "function")
        queueMicrotask(() => this._tokenizeToEnd(t, !0));
      else {
        const r = [];
        let s;
        if (this._tokenizeToEnd((o, f) => o ? s = o : r.push(f), !0), s) throw s;
        return r;
      }
    else
      this._pendingBuffer = null, typeof e.setEncoding == "function" && e.setEncoding("utf8"), e.on("data", (r) => {
        this._input !== null && r.length !== 0 && (this._pendingBuffer && (r = ps.Buffer.concat([this._pendingBuffer, r]), this._pendingBuffer = null), r[r.length - 1] & 128 ? this._pendingBuffer = r : (typeof this._input > "u" ? this._input = this._readStartingBom(typeof r == "string" ? r : r.toString()) : this._input += r, this._tokenizeToEnd(t, !1)));
      }), e.on("end", () => {
        typeof this._input == "string" && this._tokenizeToEnd(t, !0);
      }), e.on("error", t);
  }
}
const { rdf: ms, xsd: ut } = Be;
let Et, xs = 0;
const tt = {
  namedNode: In,
  blankNode: vn,
  variable: Dn,
  literal: Cn,
  defaultGraph: As,
  quad: ti,
  triple: ti,
  fromTerm: Gt,
  fromQuad: Pn
};
class He {
  constructor(e) {
    this.id = e;
  }
  // ### The value of this term
  get value() {
    return this.id;
  }
  // ### Returns whether this object represents the same term as the other
  equals(e) {
    return e instanceof He ? this.id === e.id : !!e && this.termType === e.termType && this.value === e.value;
  }
  // ### Implement hashCode for Immutable.js, since we implement `equals`
  // https://immutable-js.com/docs/v4.0.0/ValueObject/#hashCode()
  hashCode() {
    return 0;
  }
  // ### Returns a plain object representation of this term
  toJSON() {
    return {
      termType: this.termType,
      value: this.value
    };
  }
}
let Tn = class extends He {
  // ### The term type of this term
  get termType() {
    return "NamedNode";
  }
}, lr = class Fn extends He {
  // ### The term type of this term
  get termType() {
    return "Literal";
  }
  // ### The text value of this literal
  get value() {
    return this.id.substring(1, this.id.lastIndexOf('"'));
  }
  // ### The language of this literal
  get language() {
    const e = this.id;
    let t = e.lastIndexOf('"') + 1;
    return t < e.length && e[t++] === "@" ? e.substr(t).toLowerCase() : "";
  }
  // ### The datatype IRI of this literal
  get datatype() {
    return new Tn(this.datatypeString);
  }
  // ### The datatype string of this literal
  get datatypeString() {
    const e = this.id, t = e.lastIndexOf('"') + 1, r = t < e.length ? e[t] : "";
    return r === "^" ? e.substr(t + 2) : (
      // If "@" follows, return rdf:langString; xsd:string otherwise
      r !== "@" ? ut.string : ms.langString
    );
  }
  // ### Returns whether this object represents the same term as the other
  equals(e) {
    return e instanceof Fn ? this.id === e.id : !!e && !!e.datatype && this.termType === e.termType && this.value === e.value && this.language === e.language && this.datatype.value === e.datatype.value;
  }
  toJSON() {
    return {
      termType: this.termType,
      value: this.value,
      language: this.language,
      datatype: { termType: "NamedNode", value: this.datatypeString }
    };
  }
}, Es = class extends He {
  constructor(e) {
    super(`_:${e}`);
  }
  // ### The term type of this term
  get termType() {
    return "BlankNode";
  }
  // ### The name of this blank node
  get value() {
    return this.id.substr(2);
  }
}, Ss = class extends He {
  constructor(e) {
    super(`?${e}`);
  }
  // ### The term type of this term
  get termType() {
    return "Variable";
  }
  // ### The name of this variable
  get value() {
    return this.id.substr(1);
  }
}, Rs = class extends He {
  constructor() {
    return super(""), Et || this;
  }
  // ### The term type of this term
  get termType() {
    return "DefaultGraph";
  }
  // ### Returns whether this object represents the same term as the other
  equals(e) {
    return this === e || !!e && this.termType === e.termType;
  }
};
Et = new Rs();
function Wt(i, e, t) {
  if (e = e || tt, !i)
    return e.defaultGraph();
  switch (i[0]) {
    case "?":
      return e.variable(i.substr(1));
    case "_":
      return e.blankNode(i.substr(2));
    case '"':
      if (e === tt)
        return new lr(i);
      if (i[i.length - 1] === '"')
        return e.literal(i.substr(1, i.length - 2));
      const r = i.lastIndexOf('"', i.length - 1);
      return e.literal(
        i.substr(1, r - 1),
        i[r + 1] === "@" ? i.substr(r + 2) : e.namedNode(i.substr(r + 3))
      );
    case "[":
      i = JSON.parse(i);
      break;
    default:
      if (!t || !Array.isArray(i))
        return e.namedNode(i);
  }
  return e.quad(
    Wt(i[0], e, !0),
    Wt(i[1], e, !0),
    Wt(i[2], e, !0),
    i[3] && Wt(i[3], e, !0)
  );
}
function wt(i, e) {
  if (typeof i == "string")
    return i;
  if (i instanceof He && i.termType !== "Quad")
    return i.id;
  if (!i)
    return Et.id;
  switch (i.termType) {
    case "NamedNode":
      return i.value;
    case "BlankNode":
      return `_:${i.value}`;
    case "Variable":
      return `?${i.value}`;
    case "DefaultGraph":
      return "";
    case "Literal":
      return `"${i.value}"${i.language ? `@${i.language}` : i.datatype && i.datatype.value !== ut.string ? `^^${i.datatype.value}` : ""}`;
    case "Quad":
      const t = [
        wt(i.subject, !0),
        wt(i.predicate, !0),
        wt(i.object, !0)
      ];
      return i.graph && i.graph.termType !== "DefaultGraph" && t.push(wt(i.graph, !0)), e ? t : JSON.stringify(t);
    default:
      throw new Error(`Unexpected termType: ${i.termType}`);
  }
}
let Nn = class extends He {
  constructor(e, t, r, s) {
    super(""), this._subject = e, this._predicate = t, this._object = r, this._graph = s || Et;
  }
  // ### The term type of this term
  get termType() {
    return "Quad";
  }
  get subject() {
    return this._subject;
  }
  get predicate() {
    return this._predicate;
  }
  get object() {
    return this._object;
  }
  get graph() {
    return this._graph;
  }
  // ### Returns a plain object representation of this quad
  toJSON() {
    return {
      termType: this.termType,
      subject: this._subject.toJSON(),
      predicate: this._predicate.toJSON(),
      object: this._object.toJSON(),
      graph: this._graph.toJSON()
    };
  }
  // ### Returns whether this object represents the same quad as the other
  equals(e) {
    return !!e && this._subject.equals(e.subject) && this._predicate.equals(e.predicate) && this._object.equals(e.object) && this._graph.equals(e.graph);
  }
};
function In(i) {
  return new Tn(i);
}
function vn(i) {
  return new Es(i || `n3-${xs++}`);
}
function Cn(i, e) {
  if (typeof e == "string")
    return new lr(`"${i}"@${e.toLowerCase()}`);
  let t = e ? e.value : "";
  return t === "" && (typeof i == "boolean" ? t = ut.boolean : typeof i == "number" && (Number.isFinite(i) ? t = Number.isInteger(i) ? ut.integer : ut.double : (t = ut.double, Number.isNaN(i) || (i = i > 0 ? "INF" : "-INF")))), t === "" || t === ut.string ? new lr(`"${i}"`) : new lr(`"${i}"^^${t}`);
}
function Dn(i) {
  return new Ss(i);
}
function As() {
  return Et;
}
function ti(i, e, t, r) {
  return new Nn(i, e, t, r);
}
function Gt(i) {
  if (i instanceof He)
    return i;
  switch (i.termType) {
    case "NamedNode":
      return In(i.value);
    case "BlankNode":
      return vn(i.value);
    case "Variable":
      return Dn(i.value);
    case "DefaultGraph":
      return Et;
    case "Literal":
      return Cn(i.value, i.language || i.datatype);
    case "Quad":
      return Pn(i);
    default:
      throw new Error(`Unexpected termType: ${i.termType}`);
  }
}
function Pn(i) {
  if (i instanceof Nn)
    return i;
  if (i.termType !== "Quad")
    throw new Error(`Unexpected termType: ${i.termType}`);
  return ti(Gt(i.subject), Gt(i.predicate), Gt(i.object), Gt(i.graph));
}
let mi = 0;
class Ln {
  constructor(e) {
    this._contextStack = [], this._graph = null, e = e || {}, this._setBase(e.baseIRI), e.factory && jn(this, e.factory);
    const t = typeof e.format == "string" ? e.format.match(/\w*$/)[0].toLowerCase() : "", r = /turtle/.test(t), s = /trig/.test(t), o = /triple/.test(t), f = /quad/.test(t), l = this._n3Mode = /n3/.test(t), b = o || f;
    (this._supportsNamedGraphs = !(r || l)) || (this._readPredicateOrNamedGraph = this._readPredicate), this._supportsQuads = !(r || s || o || l), this._isImpliedBy = e.isImpliedBy, this._supportsRDFStar = t === "" || /star|\*$/.test(t), b && (this._resolveRelativeIRI = (u) => null), this._blankNodePrefix = typeof e.blankNodePrefix != "string" ? "" : e.blankNodePrefix.replace(/^(?!_:)/, "_:"), this._lexer = e.lexer || new ws({ lineMode: b, n3: l, isImpliedBy: this._isImpliedBy }), this._explicitQuantifiers = !!e.explicitQuantifiers;
  }
  // ## Static class methods
  // ### `_resetBlankNodePrefix` restarts blank node prefix identification
  static _resetBlankNodePrefix() {
    mi = 0;
  }
  // ## Private methods
  // ### `_setBase` sets the base IRI to resolve relative IRIs
  _setBase(e) {
    if (!e)
      this._base = "", this._basePath = "";
    else {
      const t = e.indexOf("#");
      t >= 0 && (e = e.substr(0, t)), this._base = e, this._basePath = e.indexOf("/") < 0 ? e : e.replace(/[^\/?]*(?:\?.*)?$/, ""), e = e.match(/^(?:([a-z][a-z0-9+.-]*:))?(?:\/\/[^\/]*)?/i), this._baseRoot = e[0], this._baseScheme = e[1];
    }
  }
  // ### `_saveContext` stores the current parsing context
  // when entering a new scope (list, blank node, formula)
  _saveContext(e, t, r, s, o) {
    const f = this._n3Mode;
    this._contextStack.push({
      type: e,
      subject: r,
      predicate: s,
      object: o,
      graph: t,
      inverse: f ? this._inversePredicate : !1,
      blankPrefix: f ? this._prefixes._ : "",
      quantified: f ? this._quantified : null
    }), f && (this._inversePredicate = !1, this._prefixes._ = this._graph ? `${this._graph.value}.` : ".", this._quantified = Object.create(this._quantified));
  }
  // ### `_restoreContext` restores the parent context
  // when leaving a scope (list, blank node, formula)
  _restoreContext(e, t) {
    const r = this._contextStack.pop();
    if (!r || r.type !== e)
      return this._error(`Unexpected ${t.type}`, t);
    this._subject = r.subject, this._predicate = r.predicate, this._object = r.object, this._graph = r.graph, this._n3Mode && (this._inversePredicate = r.inverse, this._prefixes._ = r.blankPrefix, this._quantified = r.quantified);
  }
  // ### `_readInTopContext` reads a token when in the top context
  _readInTopContext(e) {
    switch (e.type) {
      // If an EOF token arrives in the top context, signal that we're done
      case "eof":
        return this._graph !== null ? this._error("Unclosed graph", e) : (delete this._prefixes._, this._callback(null, null, this._prefixes));
      // It could be a prefix declaration
      case "PREFIX":
        this._sparqlStyle = !0;
      case "@prefix":
        return this._readPrefix;
      // It could be a base declaration
      case "BASE":
        this._sparqlStyle = !0;
      case "@base":
        return this._readBaseIRI;
      // It could be a graph
      case "{":
        if (this._supportsNamedGraphs)
          return this._graph = "", this._subject = null, this._readSubject;
      case "GRAPH":
        if (this._supportsNamedGraphs)
          return this._readNamedGraphLabel;
      // Otherwise, the next token must be a subject
      default:
        return this._readSubject(e);
    }
  }
  // ### `_readEntity` reads an IRI, prefixed name, blank node, or variable
  _readEntity(e, t) {
    let r;
    switch (e.type) {
      // Read a relative or absolute IRI
      case "IRI":
      case "typeIRI":
        const s = this._resolveIRI(e.value);
        if (s === null)
          return this._error("Invalid IRI", e);
        r = this._factory.namedNode(s);
        break;
      // Read a prefixed name
      case "type":
      case "prefixed":
        const o = this._prefixes[e.prefix];
        if (o === void 0)
          return this._error(`Undefined prefix "${e.prefix}:"`, e);
        r = this._factory.namedNode(o + e.value);
        break;
      // Read a blank node
      case "blank":
        r = this._factory.blankNode(this._prefixes[e.prefix] + e.value);
        break;
      // Read a variable
      case "var":
        r = this._factory.variable(e.value.substr(1));
        break;
      // Everything else is not an entity
      default:
        return this._error(`Expected entity but got ${e.type}`, e);
    }
    return !t && this._n3Mode && r.id in this._quantified && (r = this._quantified[r.id]), r;
  }
  // ### `_readSubject` reads a quad's subject
  _readSubject(e) {
    switch (this._predicate = null, e.type) {
      case "[":
        return this._saveContext(
          "blank",
          this._graph,
          this._subject = this._factory.blankNode(),
          null,
          null
        ), this._readBlankNodeHead;
      case "(":
        return this._saveContext("list", this._graph, this.RDF_NIL, null, null), this._subject = null, this._readListItem;
      case "{":
        return this._n3Mode ? (this._saveContext(
          "formula",
          this._graph,
          this._graph = this._factory.blankNode(),
          null,
          null
        ), this._readSubject) : this._error("Unexpected graph", e);
      case "}":
        return this._readPunctuation(e);
      case "@forSome":
        return this._n3Mode ? (this._subject = null, this._predicate = this.N3_FORSOME, this._quantifier = "blankNode", this._readQuantifierList) : this._error('Unexpected "@forSome"', e);
      case "@forAll":
        return this._n3Mode ? (this._subject = null, this._predicate = this.N3_FORALL, this._quantifier = "variable", this._readQuantifierList) : this._error('Unexpected "@forAll"', e);
      case "literal":
        if (!this._n3Mode)
          return this._error("Unexpected literal", e);
        if (e.prefix.length === 0)
          return this._literalValue = e.value, this._completeSubjectLiteral;
        this._subject = this._factory.literal(e.value, this._factory.namedNode(e.prefix));
        break;
      case "<<":
        return this._supportsRDFStar ? (this._saveContext("<<", this._graph, null, null, null), this._graph = null, this._readSubject) : this._error("Unexpected RDF-star syntax", e);
      default:
        if ((this._subject = this._readEntity(e)) === void 0)
          return;
        if (this._n3Mode)
          return this._getPathReader(this._readPredicateOrNamedGraph);
    }
    return this._readPredicateOrNamedGraph;
  }
  // ### `_readPredicate` reads a quad's predicate
  _readPredicate(e) {
    const t = e.type;
    switch (t) {
      case "inverse":
        this._inversePredicate = !0;
      case "abbreviation":
        this._predicate = this.ABBREVIATIONS[e.value];
        break;
      case ".":
      case "]":
      case "}":
        return this._predicate === null ? this._error(`Unexpected ${t}`, e) : (this._subject = null, t === "]" ? this._readBlankNodeTail(e) : this._readPunctuation(e));
      case ";":
        return this._predicate !== null ? this._readPredicate : this._error("Expected predicate but got ;", e);
      case "[":
        if (this._n3Mode)
          return this._saveContext(
            "blank",
            this._graph,
            this._subject,
            this._subject = this._factory.blankNode(),
            null
          ), this._readBlankNodeHead;
      case "blank":
        if (!this._n3Mode)
          return this._error("Disallowed blank node as predicate", e);
      default:
        if ((this._predicate = this._readEntity(e)) === void 0)
          return;
    }
    return this._readObject;
  }
  // ### `_readObject` reads a quad's object
  _readObject(e) {
    switch (e.type) {
      case "literal":
        if (e.prefix.length === 0)
          return this._literalValue = e.value, this._readDataTypeOrLang;
        this._object = this._factory.literal(e.value, this._factory.namedNode(e.prefix));
        break;
      case "[":
        return this._saveContext(
          "blank",
          this._graph,
          this._subject,
          this._predicate,
          this._subject = this._factory.blankNode()
        ), this._readBlankNodeHead;
      case "(":
        return this._saveContext("list", this._graph, this._subject, this._predicate, this.RDF_NIL), this._subject = null, this._readListItem;
      case "{":
        return this._n3Mode ? (this._saveContext(
          "formula",
          this._graph,
          this._subject,
          this._predicate,
          this._graph = this._factory.blankNode()
        ), this._readSubject) : this._error("Unexpected graph", e);
      case "<<":
        return this._supportsRDFStar ? (this._saveContext("<<", this._graph, this._subject, this._predicate, null), this._graph = null, this._readSubject) : this._error("Unexpected RDF-star syntax", e);
      default:
        if ((this._object = this._readEntity(e)) === void 0)
          return;
        if (this._n3Mode)
          return this._getPathReader(this._getContextEndReader());
    }
    return this._getContextEndReader();
  }
  // ### `_readPredicateOrNamedGraph` reads a quad's predicate, or a named graph
  _readPredicateOrNamedGraph(e) {
    return e.type === "{" ? this._readGraph(e) : this._readPredicate(e);
  }
  // ### `_readGraph` reads a graph
  _readGraph(e) {
    return e.type !== "{" ? this._error(`Expected graph but got ${e.type}`, e) : (this._graph = this._subject, this._subject = null, this._readSubject);
  }
  // ### `_readBlankNodeHead` reads the head of a blank node
  _readBlankNodeHead(e) {
    return e.type === "]" ? (this._subject = null, this._readBlankNodeTail(e)) : (this._predicate = null, this._readPredicate(e));
  }
  // ### `_readBlankNodeTail` reads the end of a blank node
  _readBlankNodeTail(e) {
    if (e.type !== "]")
      return this._readBlankNodePunctuation(e);
    this._subject !== null && this._emit(this._subject, this._predicate, this._object, this._graph);
    const t = this._predicate === null;
    return this._restoreContext("blank", e), this._object !== null ? this._getContextEndReader() : this._predicate !== null ? this._readObject : t ? this._readPredicateOrNamedGraph : this._readPredicateAfterBlank;
  }
  // ### `_readPredicateAfterBlank` reads a predicate after an anonymous blank node
  _readPredicateAfterBlank(e) {
    switch (e.type) {
      case ".":
      case "}":
        return this._subject = null, this._readPunctuation(e);
      default:
        return this._readPredicate(e);
    }
  }
  // ### `_readListItem` reads items from a list
  _readListItem(e) {
    let t = null, r = null, s = this._readListItem;
    const o = this._subject, f = this._contextStack, l = f[f.length - 1];
    switch (e.type) {
      case "[":
        this._saveContext(
          "blank",
          this._graph,
          r = this._factory.blankNode(),
          this.RDF_FIRST,
          this._subject = t = this._factory.blankNode()
        ), s = this._readBlankNodeHead;
        break;
      case "(":
        this._saveContext(
          "list",
          this._graph,
          r = this._factory.blankNode(),
          this.RDF_FIRST,
          this.RDF_NIL
        ), this._subject = null;
        break;
      case ")":
        if (this._restoreContext("list", e), f.length !== 0 && f[f.length - 1].type === "list" && this._emit(this._subject, this._predicate, this._object, this._graph), this._predicate === null) {
          if (s = this._readPredicate, this._subject === this.RDF_NIL)
            return s;
        } else if (s = this._getContextEndReader(), this._object === this.RDF_NIL)
          return s;
        r = this.RDF_NIL;
        break;
      case "literal":
        e.prefix.length === 0 ? (this._literalValue = e.value, s = this._readListItemDataTypeOrLang) : (t = this._factory.literal(e.value, this._factory.namedNode(e.prefix)), s = this._getContextEndReader());
        break;
      case "{":
        return this._n3Mode ? (this._saveContext(
          "formula",
          this._graph,
          this._subject,
          this._predicate,
          this._graph = this._factory.blankNode()
        ), this._readSubject) : this._error("Unexpected graph", e);
      default:
        if ((t = this._readEntity(e)) === void 0)
          return;
    }
    if (r === null && (this._subject = r = this._factory.blankNode()), o === null ? l.predicate === null ? l.subject = r : l.object = r : this._emit(o, this.RDF_REST, r, this._graph), t !== null) {
      if (this._n3Mode && (e.type === "IRI" || e.type === "prefixed"))
        return this._saveContext("item", this._graph, r, this.RDF_FIRST, t), this._subject = t, this._predicate = null, this._getPathReader(this._readListItem);
      this._emit(r, this.RDF_FIRST, t, this._graph);
    }
    return s;
  }
  // ### `_readDataTypeOrLang` reads an _optional_ datatype or language
  _readDataTypeOrLang(e) {
    return this._completeObjectLiteral(e, !1);
  }
  // ### `_readListItemDataTypeOrLang` reads an _optional_ datatype or language in a list
  _readListItemDataTypeOrLang(e) {
    return this._completeObjectLiteral(e, !0);
  }
  // ### `_completeLiteral` completes a literal with an optional datatype or language
  _completeLiteral(e) {
    let t = this._factory.literal(this._literalValue);
    switch (e.type) {
      // Create a datatyped literal
      case "type":
      case "typeIRI":
        const r = this._readEntity(e);
        if (r === void 0) return;
        t = this._factory.literal(this._literalValue, r), e = null;
        break;
      // Create a language-tagged string
      case "langcode":
        t = this._factory.literal(this._literalValue, e.value), e = null;
        break;
    }
    return { token: e, literal: t };
  }
  // Completes a literal in subject position
  _completeSubjectLiteral(e) {
    return this._subject = this._completeLiteral(e).literal, this._readPredicateOrNamedGraph;
  }
  // Completes a literal in object position
  _completeObjectLiteral(e, t) {
    const r = this._completeLiteral(e);
    if (r)
      return this._object = r.literal, t && this._emit(this._subject, this.RDF_FIRST, this._object, this._graph), r.token === null ? this._getContextEndReader() : (this._readCallback = this._getContextEndReader(), this._readCallback(r.token));
  }
  // ### `_readFormulaTail` reads the end of a formula
  _readFormulaTail(e) {
    return e.type !== "}" ? this._readPunctuation(e) : (this._subject !== null && this._emit(this._subject, this._predicate, this._object, this._graph), this._restoreContext("formula", e), this._object === null ? this._readPredicate : this._getContextEndReader());
  }
  // ### `_readPunctuation` reads punctuation between quads or quad parts
  _readPunctuation(e) {
    let t, r = this._graph;
    const s = this._subject, o = this._inversePredicate;
    switch (e.type) {
      // A closing brace ends a graph
      case "}":
        if (this._graph === null)
          return this._error("Unexpected graph closing", e);
        if (this._n3Mode)
          return this._readFormulaTail(e);
        this._graph = null;
      // A dot just ends the statement, without sharing anything with the next
      case ".":
        this._subject = null, t = this._contextStack.length ? this._readSubject : this._readInTopContext, o && (this._inversePredicate = !1);
        break;
      // Semicolon means the subject is shared; predicate and object are different
      case ";":
        t = this._readPredicate;
        break;
      // Comma means both the subject and predicate are shared; the object is different
      case ",":
        t = this._readObject;
        break;
      // {| means that the current triple is annotated with predicate-object pairs.
      case "{|":
        if (!this._supportsRDFStar)
          return this._error("Unexpected RDF-star syntax", e);
        const f = this._predicate, l = this._object;
        this._subject = this._factory.quad(s, f, l, this.DEFAULTGRAPH), t = this._readPredicate;
        break;
      // |} means that the current quoted triple in annotation syntax is finalized.
      case "|}":
        if (this._subject.termType !== "Quad")
          return this._error("Unexpected asserted triple closing", e);
        this._subject = null, t = this._readPunctuation;
        break;
      default:
        if (this._supportsQuads && this._graph === null && (r = this._readEntity(e)) !== void 0) {
          t = this._readQuadPunctuation;
          break;
        }
        return this._error(`Expected punctuation to follow "${this._object.id}"`, e);
    }
    if (s !== null) {
      const f = this._predicate, l = this._object;
      o ? this._emit(l, f, s, r) : this._emit(s, f, l, r);
    }
    return t;
  }
  // ### `_readBlankNodePunctuation` reads punctuation in a blank node
  _readBlankNodePunctuation(e) {
    let t;
    switch (e.type) {
      // Semicolon means the subject is shared; predicate and object are different
      case ";":
        t = this._readPredicate;
        break;
      // Comma means both the subject and predicate are shared; the object is different
      case ",":
        t = this._readObject;
        break;
      default:
        return this._error(`Expected punctuation to follow "${this._object.id}"`, e);
    }
    return this._emit(this._subject, this._predicate, this._object, this._graph), t;
  }
  // ### `_readQuadPunctuation` reads punctuation after a quad
  _readQuadPunctuation(e) {
    return e.type !== "." ? this._error("Expected dot to follow quad", e) : this._readInTopContext;
  }
  // ### `_readPrefix` reads the prefix of a prefix declaration
  _readPrefix(e) {
    return e.type !== "prefix" ? this._error("Expected prefix to follow @prefix", e) : (this._prefix = e.value, this._readPrefixIRI);
  }
  // ### `_readPrefixIRI` reads the IRI of a prefix declaration
  _readPrefixIRI(e) {
    if (e.type !== "IRI")
      return this._error(`Expected IRI to follow prefix "${this._prefix}:"`, e);
    const t = this._readEntity(e);
    return this._prefixes[this._prefix] = t.value, this._prefixCallback(this._prefix, t), this._readDeclarationPunctuation;
  }
  // ### `_readBaseIRI` reads the IRI of a base declaration
  _readBaseIRI(e) {
    const t = e.type === "IRI" && this._resolveIRI(e.value);
    return t ? (this._setBase(t), this._readDeclarationPunctuation) : this._error("Expected valid IRI to follow base declaration", e);
  }
  // ### `_readNamedGraphLabel` reads the label of a named graph
  _readNamedGraphLabel(e) {
    switch (e.type) {
      case "IRI":
      case "blank":
      case "prefixed":
        return this._readSubject(e), this._readGraph;
      case "[":
        return this._readNamedGraphBlankLabel;
      default:
        return this._error("Invalid graph label", e);
    }
  }
  // ### `_readNamedGraphLabel` reads a blank node label of a named graph
  _readNamedGraphBlankLabel(e) {
    return e.type !== "]" ? this._error("Invalid graph label", e) : (this._subject = this._factory.blankNode(), this._readGraph);
  }
  // ### `_readDeclarationPunctuation` reads the punctuation of a declaration
  _readDeclarationPunctuation(e) {
    return this._sparqlStyle ? (this._sparqlStyle = !1, this._readInTopContext(e)) : e.type !== "." ? this._error("Expected declaration to end with a dot", e) : this._readInTopContext;
  }
  // Reads a list of quantified symbols from a @forSome or @forAll statement
  _readQuantifierList(e) {
    let t;
    switch (e.type) {
      case "IRI":
      case "prefixed":
        if ((t = this._readEntity(e, !0)) !== void 0)
          break;
      default:
        return this._error(`Unexpected ${e.type}`, e);
    }
    return this._explicitQuantifiers ? (this._subject === null ? this._emit(
      this._graph || this.DEFAULTGRAPH,
      this._predicate,
      this._subject = this._factory.blankNode(),
      this.QUANTIFIERS_GRAPH
    ) : this._emit(
      this._subject,
      this.RDF_REST,
      this._subject = this._factory.blankNode(),
      this.QUANTIFIERS_GRAPH
    ), this._emit(this._subject, this.RDF_FIRST, t, this.QUANTIFIERS_GRAPH)) : this._quantified[t.id] = this._factory[this._quantifier](this._factory.blankNode().value), this._readQuantifierPunctuation;
  }
  // Reads punctuation from a @forSome or @forAll statement
  _readQuantifierPunctuation(e) {
    return e.type === "," ? this._readQuantifierList : (this._explicitQuantifiers && (this._emit(this._subject, this.RDF_REST, this.RDF_NIL, this.QUANTIFIERS_GRAPH), this._subject = null), this._readCallback = this._getContextEndReader(), this._readCallback(e));
  }
  // ### `_getPathReader` reads a potential path and then resumes with the given function
  _getPathReader(e) {
    return this._afterPath = e, this._readPath;
  }
  // ### `_readPath` reads a potential path
  _readPath(e) {
    switch (e.type) {
      // Forward path
      case "!":
        return this._readForwardPath;
      // Backward path
      case "^":
        return this._readBackwardPath;
      // Not a path; resume reading where we left off
      default:
        const t = this._contextStack, r = t.length && t[t.length - 1];
        if (r && r.type === "item") {
          const s = this._subject;
          this._restoreContext("item", e), this._emit(this._subject, this.RDF_FIRST, s, this._graph);
        }
        return this._afterPath(e);
    }
  }
  // ### `_readForwardPath` reads a '!' path
  _readForwardPath(e) {
    let t, r;
    const s = this._factory.blankNode();
    if ((r = this._readEntity(e)) !== void 0)
      return this._predicate === null ? (t = this._subject, this._subject = s) : (t = this._object, this._object = s), this._emit(t, r, s, this._graph), this._readPath;
  }
  // ### `_readBackwardPath` reads a '^' path
  _readBackwardPath(e) {
    const t = this._factory.blankNode();
    let r, s;
    if ((r = this._readEntity(e)) !== void 0)
      return this._predicate === null ? (s = this._subject, this._subject = t) : (s = this._object, this._object = t), this._emit(t, r, s, this._graph), this._readPath;
  }
  // ### `_readRDFStarTailOrGraph` reads the graph of a nested RDF-star quad or the end of a nested RDF-star triple
  _readRDFStarTailOrGraph(e) {
    return e.type !== ">>" ? this._supportsQuads && this._graph === null && (this._graph = this._readEntity(e)) !== void 0 ? this._readRDFStarTail : this._error(`Expected >> to follow "${this._object.id}"`, e) : this._readRDFStarTail(e);
  }
  // ### `_readRDFStarTail` reads the end of a nested RDF-star triple
  _readRDFStarTail(e) {
    if (e.type !== ">>")
      return this._error(`Expected >> but got ${e.type}`, e);
    const t = this._factory.quad(
      this._subject,
      this._predicate,
      this._object,
      this._graph || this.DEFAULTGRAPH
    );
    return this._restoreContext("<<", e), this._subject === null ? (this._subject = t, this._readPredicate) : (this._object = t, this._getContextEndReader());
  }
  // ### `_getContextEndReader` gets the next reader function at the end of a context
  _getContextEndReader() {
    const e = this._contextStack;
    if (!e.length)
      return this._readPunctuation;
    switch (e[e.length - 1].type) {
      case "blank":
        return this._readBlankNodeTail;
      case "list":
        return this._readListItem;
      case "formula":
        return this._readFormulaTail;
      case "<<":
        return this._readRDFStarTailOrGraph;
    }
  }
  // ### `_emit` sends a quad through the callback
  _emit(e, t, r, s) {
    this._callback(null, this._factory.quad(e, t, r, s || this.DEFAULTGRAPH));
  }
  // ### `_error` emits an error message through the callback
  _error(e, t) {
    const r = new Error(`${e} on line ${t.line}.`);
    r.context = {
      token: t,
      line: t.line,
      previousToken: this._lexer.previousToken
    }, this._callback(r), this._callback = er;
  }
  // ### `_resolveIRI` resolves an IRI against the base path
  _resolveIRI(e) {
    return /^[a-z][a-z0-9+.-]*:/i.test(e) ? e : this._resolveRelativeIRI(e);
  }
  // ### `_resolveRelativeIRI` resolves an IRI against the base path,
  // assuming that a base path has been set and that the IRI is indeed relative
  _resolveRelativeIRI(e) {
    if (!e.length)
      return this._base;
    switch (e[0]) {
      // Resolve relative fragment IRIs against the base IRI
      case "#":
        return this._base + e;
      // Resolve relative query string IRIs by replacing the query string
      case "?":
        return this._base.replace(/(?:\?.*)?$/, e);
      // Resolve root-relative IRIs at the root of the base IRI
      case "/":
        return (e[1] === "/" ? this._baseScheme : this._baseRoot) + this._removeDotSegments(e);
      // Resolve all other IRIs at the base IRI's path
      default:
        return /^[^/:]*:/.test(e) ? null : this._removeDotSegments(this._basePath + e);
    }
  }
  // ### `_removeDotSegments` resolves './' and '../' path segments in an IRI as per RFC3986
  _removeDotSegments(e) {
    if (!/(^|\/)\.\.?($|[/#?])/.test(e))
      return e;
    const t = e.length;
    let r = "", s = -1, o = -1, f = 0, l = "/";
    for (; s < t; ) {
      switch (l) {
        // The path starts with the first slash after the authority
        case ":":
          if (o < 0 && e[++s] === "/" && e[++s] === "/")
            for (; (o = s + 1) < t && e[o] !== "/"; )
              s = o;
          break;
        // Don't modify a query string or fragment
        case "?":
        case "#":
          s = t;
          break;
        // Handle '/.' or '/..' path segments
        case "/":
          if (e[s + 1] === ".")
            switch (l = e[++s + 1], l) {
              // Remove a '/.' segment
              case "/":
                r += e.substring(f, s - 1), f = s + 1;
                break;
              // Remove a trailing '/.' segment
              case void 0:
              case "?":
              case "#":
                return r + e.substring(f, s) + e.substr(s + 1);
              // Remove a '/..' segment
              case ".":
                if (l = e[++s + 1], l === void 0 || l === "/" || l === "?" || l === "#") {
                  if (r += e.substring(f, s - 2), (f = r.lastIndexOf("/")) >= o && (r = r.substr(0, f)), l !== "/")
                    return `${r}/${e.substr(s + 1)}`;
                  f = s + 1;
                }
            }
      }
      l = e[++s];
    }
    return r + e.substring(f);
  }
  // ## Public methods
  // ### `parse` parses the N3 input and emits each parsed quad through the onQuad callback.
  parse(e, t, r) {
    let s, o, f;
    if (t && (t.onQuad || t.onPrefix || t.onComment) ? (s = t.onQuad, o = t.onPrefix, f = t.onComment) : (s = t, o = r), this._readCallback = this._readInTopContext, this._sparqlStyle = !1, this._prefixes = /* @__PURE__ */ Object.create(null), this._prefixes._ = this._blankNodePrefix ? this._blankNodePrefix.substr(2) : `b${mi++}_`, this._prefixCallback = o || er, this._inversePredicate = !1, this._quantified = /* @__PURE__ */ Object.create(null), !s) {
      const b = [];
      let u;
      if (this._callback = (h, d) => {
        h ? u = h : d && b.push(d);
      }, this._lexer.tokenize(e).every((h) => this._readCallback = this._readCallback(h)), u) throw u;
      return b;
    }
    let l = (b, u) => {
      b !== null ? (this._callback(b), this._callback = er) : this._readCallback && (this._readCallback = this._readCallback(u));
    };
    f && (this._lexer.comments = !0, l = (b, u) => {
      b !== null ? (this._callback(b), this._callback = er) : this._readCallback && (u.type === "comment" ? f(u.value) : this._readCallback = this._readCallback(u));
    }), this._callback = s, this._lexer.tokenize(e, l);
  }
}
function er() {
}
function jn(i, e) {
  i._factory = e, i.DEFAULTGRAPH = e.defaultGraph(), i.RDF_FIRST = e.namedNode(Be.rdf.first), i.RDF_REST = e.namedNode(Be.rdf.rest), i.RDF_NIL = e.namedNode(Be.rdf.nil), i.N3_FORALL = e.namedNode(Be.r.forAll), i.N3_FORSOME = e.namedNode(Be.r.forSome), i.ABBREVIATIONS = {
    a: e.namedNode(Be.rdf.type),
    "=": e.namedNode(Be.owl.sameAs),
    ">": e.namedNode(Be.log.implies),
    "<": e.namedNode(Be.log.isImpliedBy)
  }, i.QUANTIFIERS_GRAPH = e.namedNode("urn:n3:quantifiers");
}
jn(Ln.prototype, tt);
function ri(i) {
  return !!i && i.termType === "DefaultGraph";
}
function ur(i) {
  return i.replace(/[\]\/\(\)\*\+\?\.\\\$]/g, "\\$&");
}
const Ts = /^:?[^:?#]*(?:[?#]|$)|^file:|^[^:]*:\/*[^?#]+?\/(?:\.\.?(?:\/|$)|\/)/i, Fs = /^(?:(?:[^/?#]{3,}|\.?[^/?#.]\.?)(?:\/[^/?#]{3,}|\.?[^/?#.]\.?)*\/?)?(?:[?#]|$)/, xi = "./", Ns = "../", wr = "?", Ei = "#";
class li {
  constructor(e) {
    this.base = e, this._baseLength = 0, this._baseMatcher = null, this._pathReplacements = new Array(e.length + 1);
  }
  static supports(e) {
    return !Ts.test(e);
  }
  _getBaseMatcher() {
    if (this._baseMatcher)
      return this._baseMatcher;
    if (!li.supports(this.base))
      return this._baseMatcher = /.^/;
    const e = /^[^:]*:\/*/.exec(this.base)[0], t = ["^", ur(e)], r = [], s = [], o = /[^/?#]*([/?#])/y;
    let f, l = 0, b = 0, u = o.lastIndex = e.length;
    for (; !l && !b && (f = o.exec(this.base)); )
      f[1] === Ei ? b = o.lastIndex - 1 : (t.push(ur(f[0]), "(?:"), r.push(")?"), f[1] !== wr ? s.push(u = o.lastIndex) : (l = u = o.lastIndex, b = this.base.indexOf(Ei, l), this._pathReplacements[l] = wr));
    for (let h = 0; h < s.length; h++)
      this._pathReplacements[s[h]] = Ns.repeat(s.length - h - 1);
    return this._pathReplacements[s[s.length - 1]] = xi, this._baseLength = b > 0 ? b : this.base.length, t.push(
      ur(this.base.substring(u, this._baseLength)),
      l ? "(?:#|$)" : "(?:[?#]|$)"
    ), this._baseMatcher = new RegExp([...t, ...r].join(""));
  }
  toRelative(e) {
    const t = this._getBaseMatcher().exec(e);
    if (!t)
      return e;
    const r = t[0].length;
    if (r === this._baseLength && r === e.length)
      return "";
    const s = this._pathReplacements[r];
    if (s) {
      const o = e.substring(r);
      return s !== wr && !Fs.test(o) ? e : s === xi && /^[^?#]/.test(o) ? o : s + o;
    }
    return e.substring(r - 1);
  }
}
const Dt = tt.defaultGraph(), { rdf: Is, xsd: bt } = Be, Si = /["\\\t\n\r\b\f\u0000-\u0019\ud800-\udbff]/, Ri = /["\\\t\n\r\b\f\u0000-\u0019]|[\ud800-\udbff][\udc00-\udfff]/g, vs = {
  "\\": "\\\\",
  '"': '\\"',
  "	": "\\t",
  "\n": "\\n",
  "\r": "\\r",
  "\b": "\\b",
  "\f": "\\f"
};
class Pt extends He {
  // Pretty-printed nodes are not equal to any other node
  // (e.g., [] does not equal [])
  equals(e) {
    return e === this;
  }
}
class $n {
  constructor(e, t) {
    if (this._prefixRegex = /$0^/, e && typeof e.write != "function" && (t = e, e = null), t = t || {}, this._lists = t.lists, e)
      this._outputStream = e, this._endStream = t.end === void 0 ? !0 : !!t.end;
    else {
      let r = "";
      this._outputStream = {
        write(s, o, f) {
          r += s, f && f();
        },
        end: (s) => {
          s && s(null, r);
        }
      }, this._endStream = !0;
    }
    this._subject = null, /triple|quad/i.test(t.format) ? (this._lineMode = !0, this._writeQuad = this._writeQuadLine) : (this._lineMode = !1, this._graph = Dt, this._prefixIRIs = /* @__PURE__ */ Object.create(null), t.prefixes && this.addPrefixes(t.prefixes), t.baseIRI && (this._baseIri = new li(t.baseIRI)));
  }
  // ## Private methods
  // ### Whether the current graph is the default graph
  get _inDefaultGraph() {
    return Dt.equals(this._graph);
  }
  // ### `_write` writes the argument to the output stream
  _write(e, t) {
    this._outputStream.write(e, "utf8", t);
  }
  // ### `_writeQuad` writes the quad to the output stream
  _writeQuad(e, t, r, s, o) {
    try {
      s.equals(this._graph) || (this._write((this._subject === null ? "" : this._inDefaultGraph ? `.
` : `
}
`) + (Dt.equals(s) ? "" : `${this._encodeIriOrBlank(s)} {
`)), this._graph = s, this._subject = null), e.equals(this._subject) ? t.equals(this._predicate) ? this._write(`, ${this._encodeObject(r)}`, o) : this._write(`;
    ${this._encodePredicate(this._predicate = t)} ${this._encodeObject(r)}`, o) : this._write(`${(this._subject === null ? "" : `.
`) + this._encodeSubject(this._subject = e)} ${this._encodePredicate(this._predicate = t)} ${this._encodeObject(r)}`, o);
    } catch (f) {
      o && o(f);
    }
  }
  // ### `_writeQuadLine` writes the quad to the output stream as a single line
  _writeQuadLine(e, t, r, s, o) {
    delete this._prefixMatch, this._write(this.quadToString(e, t, r, s), o);
  }
  // ### `quadToString` serializes a quad as a string
  quadToString(e, t, r, s) {
    return `${this._encodeSubject(e)} ${this._encodeIriOrBlank(t)} ${this._encodeObject(r)}${s && s.value ? ` ${this._encodeIriOrBlank(s)} .
` : ` .
`}`;
  }
  // ### `quadsToString` serializes an array of quads as a string
  quadsToString(e) {
    let t = "";
    for (const r of e)
      t += this.quadToString(r.subject, r.predicate, r.object, r.graph);
    return t;
  }
  // ### `_encodeSubject` represents a subject
  _encodeSubject(e) {
    return e.termType === "Quad" ? this._encodeQuad(e) : this._encodeIriOrBlank(e);
  }
  // ### `_encodeIriOrBlank` represents an IRI or blank node
  _encodeIriOrBlank(e) {
    if (e.termType !== "NamedNode")
      return this._lists && e.value in this._lists && (e = this.list(this._lists[e.value])), "id" in e ? e.id : `_:${e.value}`;
    let t = e.value;
    this._baseIri && (t = this._baseIri.toRelative(t)), Si.test(t) && (t = t.replace(Ri, Ai));
    const r = this._prefixRegex.exec(t);
    return r ? r[1] ? this._prefixIRIs[r[1]] + r[2] : t : `<${t}>`;
  }
  // ### `_encodeLiteral` represents a literal
  _encodeLiteral(e) {
    let t = e.value;
    if (Si.test(t) && (t = t.replace(Ri, Ai)), e.language)
      return `"${t}"@${e.language}`;
    if (this._lineMode) {
      if (e.datatype.value === bt.string)
        return `"${t}"`;
    } else
      switch (e.datatype.value) {
        case bt.string:
          return `"${t}"`;
        case bt.boolean:
          if (t === "true" || t === "false")
            return t;
          break;
        case bt.integer:
          if (/^[+-]?\d+$/.test(t))
            return t;
          break;
        case bt.decimal:
          if (/^[+-]?\d*\.\d+$/.test(t))
            return t;
          break;
        case bt.double:
          if (/^[+-]?(?:\d+\.\d*|\.?\d+)[eE][+-]?\d+$/.test(t))
            return t;
          break;
      }
    return `"${t}"^^${this._encodeIriOrBlank(e.datatype)}`;
  }
  // ### `_encodePredicate` represents a predicate
  _encodePredicate(e) {
    return e.value === Is.type ? "a" : this._encodeIriOrBlank(e);
  }
  // ### `_encodeObject` represents an object
  _encodeObject(e) {
    switch (e.termType) {
      case "Quad":
        return this._encodeQuad(e);
      case "Literal":
        return this._encodeLiteral(e);
      default:
        return this._encodeIriOrBlank(e);
    }
  }
  // ### `_encodeQuad` encodes an RDF-star quad
  _encodeQuad({ subject: e, predicate: t, object: r, graph: s }) {
    return `<<${this._encodeSubject(e)} ${this._encodePredicate(t)} ${this._encodeObject(r)}${ri(s) ? "" : ` ${this._encodeIriOrBlank(s)}`}>>`;
  }
  // ### `_blockedWrite` replaces `_write` after the writer has been closed
  _blockedWrite() {
    throw new Error("Cannot write because the writer has been closed.");
  }
  // ### `addQuad` adds the quad to the output stream
  addQuad(e, t, r, s, o) {
    r === void 0 ? this._writeQuad(e.subject, e.predicate, e.object, e.graph, t) : typeof s == "function" ? this._writeQuad(e, t, r, Dt, s) : this._writeQuad(e, t, r, s || Dt, o);
  }
  // ### `addQuads` adds the quads to the output stream
  addQuads(e) {
    for (let t = 0; t < e.length; t++)
      this.addQuad(e[t]);
  }
  // ### `addPrefix` adds the prefix to the output stream
  addPrefix(e, t, r) {
    const s = {};
    s[e] = t, this.addPrefixes(s, r);
  }
  // ### `addPrefixes` adds the prefixes to the output stream
  addPrefixes(e, t) {
    if (!this._prefixIRIs)
      return t && t();
    let r = !1;
    for (let s in e) {
      let o = e[s];
      typeof o != "string" && (o = o.value), r = !0, this._subject !== null && (this._write(this._inDefaultGraph ? `.
` : `
}
`), this._subject = null, this._graph = ""), this._prefixIRIs[o] = s += ":", this._write(`@prefix ${s} <${o}>.
`);
    }
    if (r) {
      let s = "", o = "";
      for (const f in this._prefixIRIs)
        s += s ? `|${f}` : f, o += (o ? "|" : "") + this._prefixIRIs[f];
      s = ur(s), this._prefixRegex = new RegExp(`^(?:${o})[^/]*$|^(${s})([_a-zA-Z0-9][\\-_a-zA-Z0-9]*)$`);
    }
    this._write(r ? `
` : "", t);
  }
  // ### `blank` creates a blank node with the given content
  blank(e, t) {
    let r = e, s, o;
    switch (e === void 0 ? r = [] : e.termType ? r = [{ predicate: e, object: t }] : "length" in e || (r = [e]), o = r.length) {
      // Generate an empty blank node
      case 0:
        return new Pt("[]");
      // Generate a non-nested one-triple blank node
      case 1:
        if (s = r[0], !(s.object instanceof Pt))
          return new Pt(`[ ${this._encodePredicate(s.predicate)} ${this._encodeObject(s.object)} ]`);
      // Generate a multi-triple or nested blank node
      default:
        let f = "[";
        for (let l = 0; l < o; l++)
          s = r[l], s.predicate.equals(e) ? f += `, ${this._encodeObject(s.object)}` : (f += `${(l ? `;
  ` : `
  `) + this._encodePredicate(s.predicate)} ${this._encodeObject(s.object)}`, e = s.predicate);
        return new Pt(`${f}
]`);
    }
  }
  // ### `list` creates a list node with the given content
  list(e) {
    const t = e && e.length || 0, r = new Array(t);
    for (let s = 0; s < t; s++)
      r[s] = this._encodeObject(e[s]);
    return new Pt(`(${r.join(" ")})`);
  }
  // ### `end` signals the end of the output stream
  end(e) {
    this._subject !== null && (this._write(this._inDefaultGraph ? `.
` : `
}
`), this._subject = null), this._write = this._blockedWrite;
    let t = e && ((r, s) => {
      t = null, e(r, s);
    });
    if (this._endStream)
      try {
        return this._outputStream.end(t);
      } catch {
      }
    t && t();
  }
}
function Ai(i) {
  let e = vs[i];
  return e === void 0 && (i.length === 1 ? (e = i.charCodeAt(0).toString(16), e = "\\u0000".substr(0, 6 - e.length) + e) : (e = ((i.charCodeAt(0) - 55296) * 1024 + i.charCodeAt(1) + 9216).toString(16), e = "\\U00000000".substr(0, 10 - e.length) + e)), e;
}
var mr = { exports: {} }, xr = { exports: {} }, Er, Ti;
function Ce() {
  if (Ti) return Er;
  Ti = 1;
  class i extends Error {
    constructor(t) {
      if (!Array.isArray(t))
        throw new TypeError(`Expected input to be an Array, got ${typeof t}`);
      let r = "";
      for (let s = 0; s < t.length; s++)
        r += `    ${t[s].stack}
`;
      super(r), this.name = "AggregateError", this.errors = t;
    }
  }
  return Er = {
    AggregateError: i,
    ArrayIsArray(e) {
      return Array.isArray(e);
    },
    ArrayPrototypeIncludes(e, t) {
      return e.includes(t);
    },
    ArrayPrototypeIndexOf(e, t) {
      return e.indexOf(t);
    },
    ArrayPrototypeJoin(e, t) {
      return e.join(t);
    },
    ArrayPrototypeMap(e, t) {
      return e.map(t);
    },
    ArrayPrototypePop(e, t) {
      return e.pop(t);
    },
    ArrayPrototypePush(e, t) {
      return e.push(t);
    },
    ArrayPrototypeSlice(e, t, r) {
      return e.slice(t, r);
    },
    Error,
    FunctionPrototypeCall(e, t, ...r) {
      return e.call(t, ...r);
    },
    FunctionPrototypeSymbolHasInstance(e, t) {
      return Function.prototype[Symbol.hasInstance].call(e, t);
    },
    MathFloor: Math.floor,
    Number,
    NumberIsInteger: Number.isInteger,
    NumberIsNaN: Number.isNaN,
    NumberMAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER,
    NumberMIN_SAFE_INTEGER: Number.MIN_SAFE_INTEGER,
    NumberParseInt: Number.parseInt,
    ObjectDefineProperties(e, t) {
      return Object.defineProperties(e, t);
    },
    ObjectDefineProperty(e, t, r) {
      return Object.defineProperty(e, t, r);
    },
    ObjectGetOwnPropertyDescriptor(e, t) {
      return Object.getOwnPropertyDescriptor(e, t);
    },
    ObjectKeys(e) {
      return Object.keys(e);
    },
    ObjectSetPrototypeOf(e, t) {
      return Object.setPrototypeOf(e, t);
    },
    Promise,
    PromisePrototypeCatch(e, t) {
      return e.catch(t);
    },
    PromisePrototypeThen(e, t, r) {
      return e.then(t, r);
    },
    PromiseReject(e) {
      return Promise.reject(e);
    },
    PromiseResolve(e) {
      return Promise.resolve(e);
    },
    ReflectApply: Reflect.apply,
    RegExpPrototypeTest(e, t) {
      return e.test(t);
    },
    SafeSet: Set,
    String,
    StringPrototypeSlice(e, t, r) {
      return e.slice(t, r);
    },
    StringPrototypeToLowerCase(e) {
      return e.toLowerCase();
    },
    StringPrototypeToUpperCase(e) {
      return e.toUpperCase();
    },
    StringPrototypeTrim(e) {
      return e.trim();
    },
    Symbol,
    SymbolFor: Symbol.for,
    SymbolAsyncIterator: Symbol.asyncIterator,
    SymbolHasInstance: Symbol.hasInstance,
    SymbolIterator: Symbol.iterator,
    SymbolDispose: Symbol.dispose || Symbol("Symbol.dispose"),
    SymbolAsyncDispose: Symbol.asyncDispose || Symbol("Symbol.asyncDispose"),
    TypedArrayPrototypeSet(e, t, r) {
      return e.set(t, r);
    },
    Boolean,
    Uint8Array
  }, Er;
}
var Sr = { exports: {} }, Rr, Fi;
function On() {
  return Fi || (Fi = 1, Rr = {
    format(i, ...e) {
      return i.replace(/%([sdifj])/g, function(...[t, r]) {
        const s = e.shift();
        return r === "f" ? s.toFixed(6) : r === "j" ? JSON.stringify(s) : r === "s" && typeof s == "object" ? `${s.constructor !== Object ? s.constructor.name : ""} {}`.trim() : s.toString();
      });
    },
    inspect(i) {
      switch (typeof i) {
        case "string":
          if (i.includes("'"))
            if (i.includes('"')) {
              if (!i.includes("`") && !i.includes("${"))
                return `\`${i}\``;
            } else return `"${i}"`;
          return `'${i}'`;
        case "number":
          return isNaN(i) ? "NaN" : Object.is(i, -0) ? String(i) : i;
        case "bigint":
          return `${String(i)}n`;
        case "boolean":
        case "undefined":
          return String(i);
        case "object":
          return "{}";
      }
    }
  }), Rr;
}
var Ar, Ni;
function qe() {
  if (Ni) return Ar;
  Ni = 1;
  const { format: i, inspect: e } = On(), { AggregateError: t } = Ce(), r = globalThis.AggregateError || t, s = Symbol("kIsNodeError"), o = [
    "string",
    "function",
    "number",
    "object",
    // Accept 'Function' and 'Object' as alternative to the lower cased version.
    "Function",
    "Object",
    "boolean",
    "bigint",
    "symbol"
  ], f = /^([A-Z][a-z0-9]*)+$/, l = "__node_internal_", b = {};
  function u(x, p) {
    if (!x)
      throw new b.ERR_INTERNAL_ASSERTION(p);
  }
  function h(x) {
    let p = "", S = x.length;
    const m = x[0] === "-" ? 1 : 0;
    for (; S >= m + 4; S -= 3)
      p = `_${x.slice(S - 3, S)}${p}`;
    return `${x.slice(0, S)}${p}`;
  }
  function d(x, p, S) {
    if (typeof p == "function")
      return u(
        p.length <= S.length,
        // Default options do not count.
        `Code: ${x}; The provided arguments length (${S.length}) does not match the required ones (${p.length}).`
      ), p(...S);
    const m = (p.match(/%[dfijoOs]/g) || []).length;
    return u(
      m === S.length,
      `Code: ${x}; The provided arguments length (${S.length}) does not match the required ones (${m}).`
    ), S.length === 0 ? p : i(p, ...S);
  }
  function F(x, p, S) {
    S || (S = Error);
    class m extends S {
      constructor(...R) {
        super(d(x, p, R));
      }
      toString() {
        return `${this.name} [${x}]: ${this.message}`;
      }
    }
    Object.defineProperties(m.prototype, {
      name: {
        value: S.name,
        writable: !0,
        enumerable: !1,
        configurable: !0
      },
      toString: {
        value() {
          return `${this.name} [${x}]: ${this.message}`;
        },
        writable: !0,
        enumerable: !1,
        configurable: !0
      }
    }), m.prototype.code = x, m.prototype[s] = !0, b[x] = m;
  }
  function N(x) {
    const p = l + x.name;
    return Object.defineProperty(x, "name", {
      value: p
    }), x;
  }
  function w(x, p) {
    if (x && p && x !== p) {
      if (Array.isArray(p.errors))
        return p.errors.push(x), p;
      const S = new r([p, x], p.message);
      return S.code = p.code, S;
    }
    return x || p;
  }
  class A extends Error {
    constructor(p = "The operation was aborted", S = void 0) {
      if (S !== void 0 && typeof S != "object")
        throw new b.ERR_INVALID_ARG_TYPE("options", "Object", S);
      super(p, S), this.code = "ABORT_ERR", this.name = "AbortError";
    }
  }
  return F("ERR_ASSERTION", "%s", Error), F(
    "ERR_INVALID_ARG_TYPE",
    (x, p, S) => {
      u(typeof x == "string", "'name' must be a string"), Array.isArray(p) || (p = [p]);
      let m = "The ";
      x.endsWith(" argument") ? m += `${x} ` : m += `"${x}" ${x.includes(".") ? "property" : "argument"} `, m += "must be ";
      const D = [], R = [], U = [];
      for (const q of p)
        u(typeof q == "string", "All expected entries have to be of type string"), o.includes(q) ? D.push(q.toLowerCase()) : f.test(q) ? R.push(q) : (u(q !== "object", 'The value "object" should be written as "Object"'), U.push(q));
      if (R.length > 0) {
        const q = D.indexOf("object");
        q !== -1 && (D.splice(D, q, 1), R.push("Object"));
      }
      if (D.length > 0) {
        switch (D.length) {
          case 1:
            m += `of type ${D[0]}`;
            break;
          case 2:
            m += `one of type ${D[0]} or ${D[1]}`;
            break;
          default: {
            const q = D.pop();
            m += `one of type ${D.join(", ")}, or ${q}`;
          }
        }
        (R.length > 0 || U.length > 0) && (m += " or ");
      }
      if (R.length > 0) {
        switch (R.length) {
          case 1:
            m += `an instance of ${R[0]}`;
            break;
          case 2:
            m += `an instance of ${R[0]} or ${R[1]}`;
            break;
          default: {
            const q = R.pop();
            m += `an instance of ${R.join(", ")}, or ${q}`;
          }
        }
        U.length > 0 && (m += " or ");
      }
      switch (U.length) {
        case 0:
          break;
        case 1:
          U[0].toLowerCase() !== U[0] && (m += "an "), m += `${U[0]}`;
          break;
        case 2:
          m += `one of ${U[0]} or ${U[1]}`;
          break;
        default: {
          const q = U.pop();
          m += `one of ${U.join(", ")}, or ${q}`;
        }
      }
      if (S == null)
        m += `. Received ${S}`;
      else if (typeof S == "function" && S.name)
        m += `. Received function ${S.name}`;
      else if (typeof S == "object") {
        var k;
        if ((k = S.constructor) !== null && k !== void 0 && k.name)
          m += `. Received an instance of ${S.constructor.name}`;
        else {
          const q = e(S, {
            depth: -1
          });
          m += `. Received ${q}`;
        }
      } else {
        let q = e(S, {
          colors: !1
        });
        q.length > 25 && (q = `${q.slice(0, 25)}...`), m += `. Received type ${typeof S} (${q})`;
      }
      return m;
    },
    TypeError
  ), F(
    "ERR_INVALID_ARG_VALUE",
    (x, p, S = "is invalid") => {
      let m = e(p);
      return m.length > 128 && (m = m.slice(0, 128) + "..."), `The ${x.includes(".") ? "property" : "argument"} '${x}' ${S}. Received ${m}`;
    },
    TypeError
  ), F(
    "ERR_INVALID_RETURN_VALUE",
    (x, p, S) => {
      var m;
      const D = S != null && (m = S.constructor) !== null && m !== void 0 && m.name ? `instance of ${S.constructor.name}` : `type ${typeof S}`;
      return `Expected ${x} to be returned from the "${p}" function but got ${D}.`;
    },
    TypeError
  ), F(
    "ERR_MISSING_ARGS",
    (...x) => {
      u(x.length > 0, "At least one arg needs to be specified");
      let p;
      const S = x.length;
      switch (x = (Array.isArray(x) ? x : [x]).map((m) => `"${m}"`).join(" or "), S) {
        case 1:
          p += `The ${x[0]} argument`;
          break;
        case 2:
          p += `The ${x[0]} and ${x[1]} arguments`;
          break;
        default:
          {
            const m = x.pop();
            p += `The ${x.join(", ")}, and ${m} arguments`;
          }
          break;
      }
      return `${p} must be specified`;
    },
    TypeError
  ), F(
    "ERR_OUT_OF_RANGE",
    (x, p, S) => {
      u(p, 'Missing "range" argument');
      let m;
      if (Number.isInteger(S) && Math.abs(S) > 2 ** 32)
        m = h(String(S));
      else if (typeof S == "bigint") {
        m = String(S);
        const D = BigInt(2) ** BigInt(32);
        (S > D || S < -D) && (m = h(m)), m += "n";
      } else
        m = e(S);
      return `The value of "${x}" is out of range. It must be ${p}. Received ${m}`;
    },
    RangeError
  ), F("ERR_MULTIPLE_CALLBACK", "Callback called multiple times", Error), F("ERR_METHOD_NOT_IMPLEMENTED", "The %s method is not implemented", Error), F("ERR_STREAM_ALREADY_FINISHED", "Cannot call %s after a stream was finished", Error), F("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable", Error), F("ERR_STREAM_DESTROYED", "Cannot call %s after a stream was destroyed", Error), F("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), F("ERR_STREAM_PREMATURE_CLOSE", "Premature close", Error), F("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF", Error), F("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event", Error), F("ERR_STREAM_WRITE_AFTER_END", "write after end", Error), F("ERR_UNKNOWN_ENCODING", "Unknown encoding: %s", TypeError), Ar = {
    AbortError: A,
    aggregateTwoErrors: N(w),
    hideStackFrames: N,
    codes: b
  }, Ar;
}
var Lt = { exports: {} }, Ii;
function Vt() {
  if (Ii) return Lt.exports;
  Ii = 1;
  const { AbortController: i, AbortSignal: e } = typeof self < "u" ? self : typeof window < "u" ? window : (
    /* otherwise */
    void 0
  );
  return Lt.exports = i, Lt.exports.AbortSignal = e, Lt.exports.default = i, Lt.exports;
}
var tr = { exports: {} }, vi;
function pr() {
  if (vi) return tr.exports;
  vi = 1;
  var i = typeof Reflect == "object" ? Reflect : null, e = i && typeof i.apply == "function" ? i.apply : function(R, U, k) {
    return Function.prototype.apply.call(R, U, k);
  }, t;
  i && typeof i.ownKeys == "function" ? t = i.ownKeys : Object.getOwnPropertySymbols ? t = function(R) {
    return Object.getOwnPropertyNames(R).concat(Object.getOwnPropertySymbols(R));
  } : t = function(R) {
    return Object.getOwnPropertyNames(R);
  };
  function r(D) {
    console && console.warn && console.warn(D);
  }
  var s = Number.isNaN || function(R) {
    return R !== R;
  };
  function o() {
    o.init.call(this);
  }
  tr.exports = o, tr.exports.once = p, o.EventEmitter = o, o.prototype._events = void 0, o.prototype._eventsCount = 0, o.prototype._maxListeners = void 0;
  var f = 10;
  function l(D) {
    if (typeof D != "function")
      throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof D);
  }
  Object.defineProperty(o, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return f;
    },
    set: function(D) {
      if (typeof D != "number" || D < 0 || s(D))
        throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + D + ".");
      f = D;
    }
  }), o.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, o.prototype.setMaxListeners = function(R) {
    if (typeof R != "number" || R < 0 || s(R))
      throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + R + ".");
    return this._maxListeners = R, this;
  };
  function b(D) {
    return D._maxListeners === void 0 ? o.defaultMaxListeners : D._maxListeners;
  }
  o.prototype.getMaxListeners = function() {
    return b(this);
  }, o.prototype.emit = function(R) {
    for (var U = [], k = 1; k < arguments.length; k++) U.push(arguments[k]);
    var q = R === "error", oe = this._events;
    if (oe !== void 0)
      q = q && oe.error === void 0;
    else if (!q)
      return !1;
    if (q) {
      var L;
      if (U.length > 0 && (L = U[0]), L instanceof Error)
        throw L;
      var O = new Error("Unhandled error." + (L ? " (" + L.message + ")" : ""));
      throw O.context = L, O;
    }
    var Z = oe[R];
    if (Z === void 0)
      return !1;
    if (typeof Z == "function")
      e(Z, this, U);
    else
      for (var $ = Z.length, ae = w(Z, $), k = 0; k < $; ++k)
        e(ae[k], this, U);
    return !0;
  };
  function u(D, R, U, k) {
    var q, oe, L;
    if (l(U), oe = D._events, oe === void 0 ? (oe = D._events = /* @__PURE__ */ Object.create(null), D._eventsCount = 0) : (oe.newListener !== void 0 && (D.emit(
      "newListener",
      R,
      U.listener ? U.listener : U
    ), oe = D._events), L = oe[R]), L === void 0)
      L = oe[R] = U, ++D._eventsCount;
    else if (typeof L == "function" ? L = oe[R] = k ? [U, L] : [L, U] : k ? L.unshift(U) : L.push(U), q = b(D), q > 0 && L.length > q && !L.warned) {
      L.warned = !0;
      var O = new Error("Possible EventEmitter memory leak detected. " + L.length + " " + String(R) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      O.name = "MaxListenersExceededWarning", O.emitter = D, O.type = R, O.count = L.length, r(O);
    }
    return D;
  }
  o.prototype.addListener = function(R, U) {
    return u(this, R, U, !1);
  }, o.prototype.on = o.prototype.addListener, o.prototype.prependListener = function(R, U) {
    return u(this, R, U, !0);
  };
  function h() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function d(D, R, U) {
    var k = { fired: !1, wrapFn: void 0, target: D, type: R, listener: U }, q = h.bind(k);
    return q.listener = U, k.wrapFn = q, q;
  }
  o.prototype.once = function(R, U) {
    return l(U), this.on(R, d(this, R, U)), this;
  }, o.prototype.prependOnceListener = function(R, U) {
    return l(U), this.prependListener(R, d(this, R, U)), this;
  }, o.prototype.removeListener = function(R, U) {
    var k, q, oe, L, O;
    if (l(U), q = this._events, q === void 0)
      return this;
    if (k = q[R], k === void 0)
      return this;
    if (k === U || k.listener === U)
      --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete q[R], q.removeListener && this.emit("removeListener", R, k.listener || U));
    else if (typeof k != "function") {
      for (oe = -1, L = k.length - 1; L >= 0; L--)
        if (k[L] === U || k[L].listener === U) {
          O = k[L].listener, oe = L;
          break;
        }
      if (oe < 0)
        return this;
      oe === 0 ? k.shift() : A(k, oe), k.length === 1 && (q[R] = k[0]), q.removeListener !== void 0 && this.emit("removeListener", R, O || U);
    }
    return this;
  }, o.prototype.off = o.prototype.removeListener, o.prototype.removeAllListeners = function(R) {
    var U, k, q;
    if (k = this._events, k === void 0)
      return this;
    if (k.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : k[R] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete k[R]), this;
    if (arguments.length === 0) {
      var oe = Object.keys(k), L;
      for (q = 0; q < oe.length; ++q)
        L = oe[q], L !== "removeListener" && this.removeAllListeners(L);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (U = k[R], typeof U == "function")
      this.removeListener(R, U);
    else if (U !== void 0)
      for (q = U.length - 1; q >= 0; q--)
        this.removeListener(R, U[q]);
    return this;
  };
  function F(D, R, U) {
    var k = D._events;
    if (k === void 0)
      return [];
    var q = k[R];
    return q === void 0 ? [] : typeof q == "function" ? U ? [q.listener || q] : [q] : U ? x(q) : w(q, q.length);
  }
  o.prototype.listeners = function(R) {
    return F(this, R, !0);
  }, o.prototype.rawListeners = function(R) {
    return F(this, R, !1);
  }, o.listenerCount = function(D, R) {
    return typeof D.listenerCount == "function" ? D.listenerCount(R) : N.call(D, R);
  }, o.prototype.listenerCount = N;
  function N(D) {
    var R = this._events;
    if (R !== void 0) {
      var U = R[D];
      if (typeof U == "function")
        return 1;
      if (U !== void 0)
        return U.length;
    }
    return 0;
  }
  o.prototype.eventNames = function() {
    return this._eventsCount > 0 ? t(this._events) : [];
  };
  function w(D, R) {
    for (var U = new Array(R), k = 0; k < R; ++k)
      U[k] = D[k];
    return U;
  }
  function A(D, R) {
    for (; R + 1 < D.length; R++)
      D[R] = D[R + 1];
    D.pop();
  }
  function x(D) {
    for (var R = new Array(D.length), U = 0; U < R.length; ++U)
      R[U] = D[U].listener || D[U];
    return R;
  }
  function p(D, R) {
    return new Promise(function(U, k) {
      function q(L) {
        D.removeListener(R, oe), k(L);
      }
      function oe() {
        typeof D.removeListener == "function" && D.removeListener("error", q), U([].slice.call(arguments));
      }
      m(D, R, oe, { once: !0 }), R !== "error" && S(D, q, { once: !0 });
    });
  }
  function S(D, R, U) {
    typeof D.on == "function" && m(D, "error", R, U);
  }
  function m(D, R, U, k) {
    if (typeof D.on == "function")
      k.once ? D.once(R, U) : D.on(R, U);
    else if (typeof D.addEventListener == "function")
      D.addEventListener(R, function q(oe) {
        k.once && D.removeEventListener(R, q), U(oe);
      });
    else
      throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof D);
  }
  return tr.exports;
}
var Ci;
function We() {
  return Ci || (Ci = 1, (function(i) {
    const e = Ke(), { format: t, inspect: r } = On(), {
      codes: { ERR_INVALID_ARG_TYPE: s }
    } = qe(), { kResistStopPropagation: o, AggregateError: f, SymbolDispose: l } = Ce(), b = globalThis.AbortSignal || Vt().AbortSignal, u = globalThis.AbortController || Vt().AbortController, h = Object.getPrototypeOf(async function() {
    }).constructor, d = globalThis.Blob || e.Blob, F = typeof d < "u" ? function(x) {
      return x instanceof d;
    } : function(x) {
      return !1;
    }, N = (A, x) => {
      if (A !== void 0 && (A === null || typeof A != "object" || !("aborted" in A)))
        throw new s(x, "AbortSignal", A);
    }, w = (A, x) => {
      if (typeof A != "function")
        throw new s(x, "Function", A);
    };
    i.exports = {
      AggregateError: f,
      kEmptyObject: Object.freeze({}),
      once(A) {
        let x = !1;
        return function(...p) {
          x || (x = !0, A.apply(this, p));
        };
      },
      createDeferredPromise: function() {
        let A, x;
        return {
          promise: new Promise((S, m) => {
            A = S, x = m;
          }),
          resolve: A,
          reject: x
        };
      },
      promisify(A) {
        return new Promise((x, p) => {
          A((S, ...m) => S ? p(S) : x(...m));
        });
      },
      debuglog() {
        return function() {
        };
      },
      format: t,
      inspect: r,
      types: {
        isAsyncFunction(A) {
          return A instanceof h;
        },
        isArrayBufferView(A) {
          return ArrayBuffer.isView(A);
        }
      },
      isBlob: F,
      deprecate(A, x) {
        return A;
      },
      addAbortListener: pr().addAbortListener || function(x, p) {
        if (x === void 0)
          throw new s("signal", "AbortSignal", x);
        N(x, "signal"), w(p, "listener");
        let S;
        return x.aborted ? queueMicrotask(() => p()) : (x.addEventListener("abort", p, {
          __proto__: null,
          once: !0,
          [o]: !0
        }), S = () => {
          x.removeEventListener("abort", p);
        }), {
          __proto__: null,
          [l]() {
            var m;
            (m = S) === null || m === void 0 || m();
          }
        };
      },
      AbortSignalAny: b.any || function(x) {
        if (x.length === 1)
          return x[0];
        const p = new u(), S = () => p.abort();
        return x.forEach((m) => {
          N(m, "signals"), m.addEventListener("abort", S, {
            once: !0
          });
        }), p.signal.addEventListener(
          "abort",
          () => {
            x.forEach((m) => m.removeEventListener("abort", S));
          },
          {
            once: !0
          }
        ), p.signal;
      }
    }, i.exports.promisify.custom = Symbol.for("nodejs.util.promisify.custom");
  })(Sr)), Sr.exports;
}
var rr = {}, Tr, Di;
function Qt() {
  if (Di) return Tr;
  Di = 1;
  const {
    ArrayIsArray: i,
    ArrayPrototypeIncludes: e,
    ArrayPrototypeJoin: t,
    ArrayPrototypeMap: r,
    NumberIsInteger: s,
    NumberIsNaN: o,
    NumberMAX_SAFE_INTEGER: f,
    NumberMIN_SAFE_INTEGER: l,
    NumberParseInt: b,
    ObjectPrototypeHasOwnProperty: u,
    RegExpPrototypeExec: h,
    String: d,
    StringPrototypeToUpperCase: F,
    StringPrototypeTrim: N
  } = Ce(), {
    hideStackFrames: w,
    codes: { ERR_SOCKET_BAD_PORT: A, ERR_INVALID_ARG_TYPE: x, ERR_INVALID_ARG_VALUE: p, ERR_OUT_OF_RANGE: S, ERR_UNKNOWN_SIGNAL: m }
  } = qe(), { normalizeEncoding: D } = We(), { isAsyncFunction: R, isArrayBufferView: U } = We().types, k = {};
  function q(v) {
    return v === (v | 0);
  }
  function oe(v) {
    return v === v >>> 0;
  }
  const L = /^[0-7]+$/, O = "must be a 32-bit unsigned integer or an octal string";
  function Z(v, Y, ee) {
    if (typeof v > "u" && (v = ee), typeof v == "string") {
      if (h(L, v) === null)
        throw new p(Y, v, O);
      v = b(v, 8);
    }
    return fe(v, Y), v;
  }
  const $ = w((v, Y, ee = l, V = f) => {
    if (typeof v != "number") throw new x(Y, "number", v);
    if (!s(v)) throw new S(Y, "an integer", v);
    if (v < ee || v > V) throw new S(Y, `>= ${ee} && <= ${V}`, v);
  }), ae = w((v, Y, ee = -2147483648, V = 2147483647) => {
    if (typeof v != "number")
      throw new x(Y, "number", v);
    if (!s(v))
      throw new S(Y, "an integer", v);
    if (v < ee || v > V)
      throw new S(Y, `>= ${ee} && <= ${V}`, v);
  }), fe = w((v, Y, ee = !1) => {
    if (typeof v != "number")
      throw new x(Y, "number", v);
    if (!s(v))
      throw new S(Y, "an integer", v);
    const V = ee ? 1 : 0, Se = 4294967295;
    if (v < V || v > Se)
      throw new S(Y, `>= ${V} && <= ${Se}`, v);
  });
  function le(v, Y) {
    if (typeof v != "string") throw new x(Y, "string", v);
  }
  function we(v, Y, ee = void 0, V) {
    if (typeof v != "number") throw new x(Y, "number", v);
    if (ee != null && v < ee || V != null && v > V || (ee != null || V != null) && o(v))
      throw new S(
        Y,
        `${ee != null ? `>= ${ee}` : ""}${ee != null && V != null ? " && " : ""}${V != null ? `<= ${V}` : ""}`,
        v
      );
  }
  const z = w((v, Y, ee) => {
    if (!e(ee, v)) {
      const Se = "must be one of: " + t(
        r(ee, (je) => typeof je == "string" ? `'${je}'` : d(je)),
        ", "
      );
      throw new p(Y, v, Se);
    }
  });
  function he(v, Y) {
    if (typeof v != "boolean") throw new x(Y, "boolean", v);
  }
  function T(v, Y, ee) {
    return v == null || !u(v, Y) ? ee : v[Y];
  }
  const G = w((v, Y, ee = null) => {
    const V = T(ee, "allowArray", !1), Se = T(ee, "allowFunction", !1);
    if (!T(ee, "nullable", !1) && v === null || !V && i(v) || typeof v != "object" && (!Se || typeof v != "function"))
      throw new x(Y, "Object", v);
  }), re = w((v, Y) => {
    if (v != null && typeof v != "object" && typeof v != "function")
      throw new x(Y, "a dictionary", v);
  }), Q = w((v, Y, ee = 0) => {
    if (!i(v))
      throw new x(Y, "Array", v);
    if (v.length < ee) {
      const V = `must be longer than ${ee}`;
      throw new p(Y, v, V);
    }
  });
  function ce(v, Y) {
    Q(v, Y);
    for (let ee = 0; ee < v.length; ee++)
      le(v[ee], `${Y}[${ee}]`);
  }
  function _e(v, Y) {
    Q(v, Y);
    for (let ee = 0; ee < v.length; ee++)
      he(v[ee], `${Y}[${ee}]`);
  }
  function Ee(v, Y) {
    Q(v, Y);
    for (let ee = 0; ee < v.length; ee++) {
      const V = v[ee], Se = `${Y}[${ee}]`;
      if (V == null)
        throw new x(Se, "AbortSignal", V);
      ge(V, Se);
    }
  }
  function ye(v, Y = "signal") {
    if (le(v, Y), k[v] === void 0)
      throw k[F(v)] !== void 0 ? new m(v + " (signals must use all capital letters)") : new m(v);
  }
  const H = w((v, Y = "buffer") => {
    if (!U(v))
      throw new x(Y, ["Buffer", "TypedArray", "DataView"], v);
  });
  function X(v, Y) {
    const ee = D(Y), V = v.length;
    if (ee === "hex" && V % 2 !== 0)
      throw new p("encoding", Y, `is invalid for data of length ${V}`);
  }
  function ue(v, Y = "Port", ee = !0) {
    if (typeof v != "number" && typeof v != "string" || typeof v == "string" && N(v).length === 0 || +v !== +v >>> 0 || v > 65535 || v === 0 && !ee)
      throw new A(Y, v, ee);
    return v | 0;
  }
  const ge = w((v, Y) => {
    if (v !== void 0 && (v === null || typeof v != "object" || !("aborted" in v)))
      throw new x(Y, "AbortSignal", v);
  }), be = w((v, Y) => {
    if (typeof v != "function") throw new x(Y, "Function", v);
  }), C = w((v, Y) => {
    if (typeof v != "function" || R(v)) throw new x(Y, "Function", v);
  }), P = w((v, Y) => {
    if (v !== void 0) throw new x(Y, "undefined", v);
  });
  function W(v, Y, ee) {
    if (!e(ee, v))
      throw new x(Y, `('${t(ee, "|")}')`, v);
  }
  const J = /^(?:<[^>]*>)(?:\s*;\s*[^;"\s]+(?:=(")?[^;"\s]*\1)?)*$/;
  function ie(v, Y) {
    if (typeof v > "u" || !h(J, v))
      throw new p(
        Y,
        v,
        'must be an array or string of format "</styles.css>; rel=preload; as=style"'
      );
  }
  function te(v) {
    if (typeof v == "string")
      return ie(v, "hints"), v;
    if (i(v)) {
      const Y = v.length;
      let ee = "";
      if (Y === 0)
        return ee;
      for (let V = 0; V < Y; V++) {
        const Se = v[V];
        ie(Se, "hints"), ee += Se, V !== Y - 1 && (ee += ", ");
      }
      return ee;
    }
    throw new p(
      "hints",
      v,
      'must be an array or string of format "</styles.css>; rel=preload; as=style"'
    );
  }
  return Tr = {
    isInt32: q,
    isUint32: oe,
    parseFileMode: Z,
    validateArray: Q,
    validateStringArray: ce,
    validateBooleanArray: _e,
    validateAbortSignalArray: Ee,
    validateBoolean: he,
    validateBuffer: H,
    validateDictionary: re,
    validateEncoding: X,
    validateFunction: be,
    validateInt32: ae,
    validateInteger: $,
    validateNumber: we,
    validateObject: G,
    validateOneOf: z,
    validatePlainFunction: C,
    validatePort: ue,
    validateSignalName: ye,
    validateString: le,
    validateUint32: fe,
    validateUndefined: P,
    validateUnion: W,
    validateAbortSignal: ge,
    validateLinkHeaderValue: te
  }, Tr;
}
var ir = { exports: {} }, Fr = { exports: {} }, Pi;
function Cs() {
  if (Pi) return Fr.exports;
  Pi = 1;
  var i = Fr.exports = {}, e, t;
  function r() {
    throw new Error("setTimeout has not been defined");
  }
  function s() {
    throw new Error("clearTimeout has not been defined");
  }
  (function() {
    try {
      typeof setTimeout == "function" ? e = setTimeout : e = r;
    } catch {
      e = r;
    }
    try {
      typeof clearTimeout == "function" ? t = clearTimeout : t = s;
    } catch {
      t = s;
    }
  })();
  function o(A) {
    if (e === setTimeout)
      return setTimeout(A, 0);
    if ((e === r || !e) && setTimeout)
      return e = setTimeout, setTimeout(A, 0);
    try {
      return e(A, 0);
    } catch {
      try {
        return e.call(null, A, 0);
      } catch {
        return e.call(this, A, 0);
      }
    }
  }
  function f(A) {
    if (t === clearTimeout)
      return clearTimeout(A);
    if ((t === s || !t) && clearTimeout)
      return t = clearTimeout, clearTimeout(A);
    try {
      return t(A);
    } catch {
      try {
        return t.call(null, A);
      } catch {
        return t.call(this, A);
      }
    }
  }
  var l = [], b = !1, u, h = -1;
  function d() {
    !b || !u || (b = !1, u.length ? l = u.concat(l) : h = -1, l.length && F());
  }
  function F() {
    if (!b) {
      var A = o(d);
      b = !0;
      for (var x = l.length; x; ) {
        for (u = l, l = []; ++h < x; )
          u && u[h].run();
        h = -1, x = l.length;
      }
      u = null, b = !1, f(A);
    }
  }
  i.nextTick = function(A) {
    var x = new Array(arguments.length - 1);
    if (arguments.length > 1)
      for (var p = 1; p < arguments.length; p++)
        x[p - 1] = arguments[p];
    l.push(new N(A, x)), l.length === 1 && !b && o(F);
  };
  function N(A, x) {
    this.fun = A, this.array = x;
  }
  N.prototype.run = function() {
    this.fun.apply(null, this.array);
  }, i.title = "browser", i.browser = !0, i.env = {}, i.argv = [], i.version = "", i.versions = {};
  function w() {
  }
  return i.on = w, i.addListener = w, i.once = w, i.off = w, i.removeListener = w, i.removeAllListeners = w, i.emit = w, i.prependListener = w, i.prependOnceListener = w, i.listeners = function(A) {
    return [];
  }, i.binding = function(A) {
    throw new Error("process.binding is not supported");
  }, i.cwd = function() {
    return "/";
  }, i.chdir = function(A) {
    throw new Error("process.chdir is not supported");
  }, i.umask = function() {
    return 0;
  }, Fr.exports;
}
var Nr, Li;
function ft() {
  return Li || (Li = 1, Nr = ((e, t, r, s) => {
    if (t in e && e[t] === !0) {
      let o;
      for (const f of r)
        if (f in e && (o = e[f], s(o)))
          return o;
    }
    return e;
  })(Cs(), "__esModule", ["default", "process"], (e) => "nextTick" in e)), Nr;
}
var Ir, ji;
function Ye() {
  if (ji) return Ir;
  ji = 1;
  const { SymbolAsyncIterator: i, SymbolIterator: e, SymbolFor: t } = Ce(), r = t("nodejs.stream.destroyed"), s = t("nodejs.stream.errored"), o = t("nodejs.stream.readable"), f = t("nodejs.stream.writable"), l = t("nodejs.stream.disturbed"), b = t("nodejs.webstream.isClosedPromise"), u = t("nodejs.webstream.controllerErrorFunction");
  function h(T, G = !1) {
    var re;
    return !!(T && typeof T.pipe == "function" && typeof T.on == "function" && (!G || typeof T.pause == "function" && typeof T.resume == "function") && (!T._writableState || ((re = T._readableState) === null || re === void 0 ? void 0 : re.readable) !== !1) && // Duplex
    (!T._writableState || T._readableState));
  }
  function d(T) {
    var G;
    return !!(T && typeof T.write == "function" && typeof T.on == "function" && (!T._readableState || ((G = T._writableState) === null || G === void 0 ? void 0 : G.writable) !== !1));
  }
  function F(T) {
    return !!(T && typeof T.pipe == "function" && T._readableState && typeof T.on == "function" && typeof T.write == "function");
  }
  function N(T) {
    return T && (T._readableState || T._writableState || typeof T.write == "function" && typeof T.on == "function" || typeof T.pipe == "function" && typeof T.on == "function");
  }
  function w(T) {
    return !!(T && !N(T) && typeof T.pipeThrough == "function" && typeof T.getReader == "function" && typeof T.cancel == "function");
  }
  function A(T) {
    return !!(T && !N(T) && typeof T.getWriter == "function" && typeof T.abort == "function");
  }
  function x(T) {
    return !!(T && !N(T) && typeof T.readable == "object" && typeof T.writable == "object");
  }
  function p(T) {
    return w(T) || A(T) || x(T);
  }
  function S(T, G) {
    return T == null ? !1 : G === !0 ? typeof T[i] == "function" : G === !1 ? typeof T[e] == "function" : typeof T[i] == "function" || typeof T[e] == "function";
  }
  function m(T) {
    if (!N(T)) return null;
    const G = T._writableState, re = T._readableState, Q = G || re;
    return !!(T.destroyed || T[r] || Q != null && Q.destroyed);
  }
  function D(T) {
    if (!d(T)) return null;
    if (T.writableEnded === !0) return !0;
    const G = T._writableState;
    return G != null && G.errored ? !1 : typeof (G == null ? void 0 : G.ended) != "boolean" ? null : G.ended;
  }
  function R(T, G) {
    if (!d(T)) return null;
    if (T.writableFinished === !0) return !0;
    const re = T._writableState;
    return re != null && re.errored ? !1 : typeof (re == null ? void 0 : re.finished) != "boolean" ? null : !!(re.finished || G === !1 && re.ended === !0 && re.length === 0);
  }
  function U(T) {
    if (!h(T)) return null;
    if (T.readableEnded === !0) return !0;
    const G = T._readableState;
    return !G || G.errored ? !1 : typeof (G == null ? void 0 : G.ended) != "boolean" ? null : G.ended;
  }
  function k(T, G) {
    if (!h(T)) return null;
    const re = T._readableState;
    return re != null && re.errored ? !1 : typeof (re == null ? void 0 : re.endEmitted) != "boolean" ? null : !!(re.endEmitted || G === !1 && re.ended === !0 && re.length === 0);
  }
  function q(T) {
    return T && T[o] != null ? T[o] : typeof (T == null ? void 0 : T.readable) != "boolean" ? null : m(T) ? !1 : h(T) && T.readable && !k(T);
  }
  function oe(T) {
    return T && T[f] != null ? T[f] : typeof (T == null ? void 0 : T.writable) != "boolean" ? null : m(T) ? !1 : d(T) && T.writable && !D(T);
  }
  function L(T, G) {
    return N(T) ? m(T) ? !0 : !((G == null ? void 0 : G.readable) !== !1 && q(T) || (G == null ? void 0 : G.writable) !== !1 && oe(T)) : null;
  }
  function O(T) {
    var G, re;
    return N(T) ? T.writableErrored ? T.writableErrored : (G = (re = T._writableState) === null || re === void 0 ? void 0 : re.errored) !== null && G !== void 0 ? G : null : null;
  }
  function Z(T) {
    var G, re;
    return N(T) ? T.readableErrored ? T.readableErrored : (G = (re = T._readableState) === null || re === void 0 ? void 0 : re.errored) !== null && G !== void 0 ? G : null : null;
  }
  function $(T) {
    if (!N(T))
      return null;
    if (typeof T.closed == "boolean")
      return T.closed;
    const G = T._writableState, re = T._readableState;
    return typeof (G == null ? void 0 : G.closed) == "boolean" || typeof (re == null ? void 0 : re.closed) == "boolean" ? (G == null ? void 0 : G.closed) || (re == null ? void 0 : re.closed) : typeof T._closed == "boolean" && ae(T) ? T._closed : null;
  }
  function ae(T) {
    return typeof T._closed == "boolean" && typeof T._defaultKeepAlive == "boolean" && typeof T._removedConnection == "boolean" && typeof T._removedContLen == "boolean";
  }
  function fe(T) {
    return typeof T._sent100 == "boolean" && ae(T);
  }
  function le(T) {
    var G;
    return typeof T._consuming == "boolean" && typeof T._dumped == "boolean" && ((G = T.req) === null || G === void 0 ? void 0 : G.upgradeOrConnect) === void 0;
  }
  function we(T) {
    if (!N(T)) return null;
    const G = T._writableState, re = T._readableState, Q = G || re;
    return !Q && fe(T) || !!(Q && Q.autoDestroy && Q.emitClose && Q.closed === !1);
  }
  function z(T) {
    var G;
    return !!(T && ((G = T[l]) !== null && G !== void 0 ? G : T.readableDidRead || T.readableAborted));
  }
  function he(T) {
    var G, re, Q, ce, _e, Ee, ye, H, X, ue;
    return !!(T && ((G = (re = (Q = (ce = (_e = (Ee = T[s]) !== null && Ee !== void 0 ? Ee : T.readableErrored) !== null && _e !== void 0 ? _e : T.writableErrored) !== null && ce !== void 0 ? ce : (ye = T._readableState) === null || ye === void 0 ? void 0 : ye.errorEmitted) !== null && Q !== void 0 ? Q : (H = T._writableState) === null || H === void 0 ? void 0 : H.errorEmitted) !== null && re !== void 0 ? re : (X = T._readableState) === null || X === void 0 ? void 0 : X.errored) !== null && G !== void 0 ? G : !((ue = T._writableState) === null || ue === void 0) && ue.errored));
  }
  return Ir = {
    isDestroyed: m,
    kIsDestroyed: r,
    isDisturbed: z,
    kIsDisturbed: l,
    isErrored: he,
    kIsErrored: s,
    isReadable: q,
    kIsReadable: o,
    kIsClosedPromise: b,
    kControllerErrorFunction: u,
    kIsWritable: f,
    isClosed: $,
    isDuplexNodeStream: F,
    isFinished: L,
    isIterable: S,
    isReadableNodeStream: h,
    isReadableStream: w,
    isReadableEnded: U,
    isReadableFinished: k,
    isReadableErrored: Z,
    isNodeStream: N,
    isWebStream: p,
    isWritable: oe,
    isWritableNodeStream: d,
    isWritableStream: A,
    isWritableEnded: D,
    isWritableFinished: R,
    isWritableErrored: O,
    isServerRequest: le,
    isServerResponse: fe,
    willEmitClose: we,
    isTransformStream: x
  }, Ir;
}
var $i;
function rt() {
  if ($i) return ir.exports;
  $i = 1;
  const i = ft(), { AbortError: e, codes: t } = qe(), { ERR_INVALID_ARG_TYPE: r, ERR_STREAM_PREMATURE_CLOSE: s } = t, { kEmptyObject: o, once: f } = We(), { validateAbortSignal: l, validateFunction: b, validateObject: u, validateBoolean: h } = Qt(), { Promise: d, PromisePrototypeThen: F, SymbolDispose: N } = Ce(), {
    isClosed: w,
    isReadable: A,
    isReadableNodeStream: x,
    isReadableStream: p,
    isReadableFinished: S,
    isReadableErrored: m,
    isWritable: D,
    isWritableNodeStream: R,
    isWritableStream: U,
    isWritableFinished: k,
    isWritableErrored: q,
    isNodeStream: oe,
    willEmitClose: L,
    kIsClosedPromise: O
  } = Ye();
  let Z;
  function $(z) {
    return z.setHeader && typeof z.abort == "function";
  }
  const ae = () => {
  };
  function fe(z, he, T) {
    var G, re;
    if (arguments.length === 2 ? (T = he, he = o) : he == null ? he = o : u(he, "options"), b(T, "callback"), l(he.signal, "options.signal"), T = f(T), p(z) || U(z))
      return le(z, he, T);
    if (!oe(z))
      throw new r("stream", ["ReadableStream", "WritableStream", "Stream"], z);
    const Q = (G = he.readable) !== null && G !== void 0 ? G : x(z), ce = (re = he.writable) !== null && re !== void 0 ? re : R(z), _e = z._writableState, Ee = z._readableState, ye = () => {
      z.writable || ue();
    };
    let H = L(z) && x(z) === Q && R(z) === ce, X = k(z, !1);
    const ue = () => {
      X = !0, z.destroyed && (H = !1), !(H && (!z.readable || Q)) && (!Q || ge) && T.call(z);
    };
    let ge = S(z, !1);
    const be = () => {
      ge = !0, z.destroyed && (H = !1), !(H && (!z.writable || ce)) && (!ce || X) && T.call(z);
    }, C = (v) => {
      T.call(z, v);
    };
    let P = w(z);
    const W = () => {
      P = !0;
      const v = q(z) || m(z);
      if (v && typeof v != "boolean")
        return T.call(z, v);
      if (Q && !ge && x(z, !0) && !S(z, !1))
        return T.call(z, new s());
      if (ce && !X && !k(z, !1))
        return T.call(z, new s());
      T.call(z);
    }, J = () => {
      P = !0;
      const v = q(z) || m(z);
      if (v && typeof v != "boolean")
        return T.call(z, v);
      T.call(z);
    }, ie = () => {
      z.req.on("finish", ue);
    };
    $(z) ? (z.on("complete", ue), H || z.on("abort", W), z.req ? ie() : z.on("request", ie)) : ce && !_e && (z.on("end", ye), z.on("close", ye)), !H && typeof z.aborted == "boolean" && z.on("aborted", W), z.on("end", be), z.on("finish", ue), he.error !== !1 && z.on("error", C), z.on("close", W), P ? i.nextTick(W) : _e != null && _e.errorEmitted || Ee != null && Ee.errorEmitted ? H || i.nextTick(J) : (!Q && (!H || A(z)) && (X || D(z) === !1) || !ce && (!H || D(z)) && (ge || A(z) === !1) || Ee && z.req && z.aborted) && i.nextTick(J);
    const te = () => {
      T = ae, z.removeListener("aborted", W), z.removeListener("complete", ue), z.removeListener("abort", W), z.removeListener("request", ie), z.req && z.req.removeListener("finish", ue), z.removeListener("end", ye), z.removeListener("close", ye), z.removeListener("finish", ue), z.removeListener("end", be), z.removeListener("error", C), z.removeListener("close", W);
    };
    if (he.signal && !P) {
      const v = () => {
        const Y = T;
        te(), Y.call(
          z,
          new e(void 0, {
            cause: he.signal.reason
          })
        );
      };
      if (he.signal.aborted)
        i.nextTick(v);
      else {
        Z = Z || We().addAbortListener;
        const Y = Z(he.signal, v), ee = T;
        T = f((...V) => {
          Y[N](), ee.apply(z, V);
        });
      }
    }
    return te;
  }
  function le(z, he, T) {
    let G = !1, re = ae;
    if (he.signal)
      if (re = () => {
        G = !0, T.call(
          z,
          new e(void 0, {
            cause: he.signal.reason
          })
        );
      }, he.signal.aborted)
        i.nextTick(re);
      else {
        Z = Z || We().addAbortListener;
        const ce = Z(he.signal, re), _e = T;
        T = f((...Ee) => {
          ce[N](), _e.apply(z, Ee);
        });
      }
    const Q = (...ce) => {
      G || i.nextTick(() => T.apply(z, ce));
    };
    return F(z[O].promise, Q, Q), ae;
  }
  function we(z, he) {
    var T;
    let G = !1;
    return he === null && (he = o), (T = he) !== null && T !== void 0 && T.cleanup && (h(he.cleanup, "cleanup"), G = he.cleanup), new d((re, Q) => {
      const ce = fe(z, he, (_e) => {
        G && ce(), _e ? Q(_e) : re();
      });
    });
  }
  return ir.exports = fe, ir.exports.finished = we, ir.exports;
}
var vr, Oi;
function St() {
  if (Oi) return vr;
  Oi = 1;
  const i = ft(), {
    aggregateTwoErrors: e,
    codes: { ERR_MULTIPLE_CALLBACK: t },
    AbortError: r
  } = qe(), { Symbol: s } = Ce(), { kIsDestroyed: o, isDestroyed: f, isFinished: l, isServerRequest: b } = Ye(), u = s("kDestroy"), h = s("kConstruct");
  function d(L, O, Z) {
    L && (L.stack, O && !O.errored && (O.errored = L), Z && !Z.errored && (Z.errored = L));
  }
  function F(L, O) {
    const Z = this._readableState, $ = this._writableState, ae = $ || Z;
    return $ != null && $.destroyed || Z != null && Z.destroyed ? (typeof O == "function" && O(), this) : (d(L, $, Z), $ && ($.destroyed = !0), Z && (Z.destroyed = !0), ae.constructed ? N(this, L, O) : this.once(u, function(fe) {
      N(this, e(fe, L), O);
    }), this);
  }
  function N(L, O, Z) {
    let $ = !1;
    function ae(fe) {
      if ($)
        return;
      $ = !0;
      const le = L._readableState, we = L._writableState;
      d(fe, we, le), we && (we.closed = !0), le && (le.closed = !0), typeof Z == "function" && Z(fe), fe ? i.nextTick(w, L, fe) : i.nextTick(A, L);
    }
    try {
      L._destroy(O || null, ae);
    } catch (fe) {
      ae(fe);
    }
  }
  function w(L, O) {
    x(L, O), A(L);
  }
  function A(L) {
    const O = L._readableState, Z = L._writableState;
    Z && (Z.closeEmitted = !0), O && (O.closeEmitted = !0), (Z != null && Z.emitClose || O != null && O.emitClose) && L.emit("close");
  }
  function x(L, O) {
    const Z = L._readableState, $ = L._writableState;
    $ != null && $.errorEmitted || Z != null && Z.errorEmitted || ($ && ($.errorEmitted = !0), Z && (Z.errorEmitted = !0), L.emit("error", O));
  }
  function p() {
    const L = this._readableState, O = this._writableState;
    L && (L.constructed = !0, L.closed = !1, L.closeEmitted = !1, L.destroyed = !1, L.errored = null, L.errorEmitted = !1, L.reading = !1, L.ended = L.readable === !1, L.endEmitted = L.readable === !1), O && (O.constructed = !0, O.destroyed = !1, O.closed = !1, O.closeEmitted = !1, O.errored = null, O.errorEmitted = !1, O.finalCalled = !1, O.prefinished = !1, O.ended = O.writable === !1, O.ending = O.writable === !1, O.finished = O.writable === !1);
  }
  function S(L, O, Z) {
    const $ = L._readableState, ae = L._writableState;
    if (ae != null && ae.destroyed || $ != null && $.destroyed)
      return this;
    $ != null && $.autoDestroy || ae != null && ae.autoDestroy ? L.destroy(O) : O && (O.stack, ae && !ae.errored && (ae.errored = O), $ && !$.errored && ($.errored = O), Z ? i.nextTick(x, L, O) : x(L, O));
  }
  function m(L, O) {
    if (typeof L._construct != "function")
      return;
    const Z = L._readableState, $ = L._writableState;
    Z && (Z.constructed = !1), $ && ($.constructed = !1), L.once(h, O), !(L.listenerCount(h) > 1) && i.nextTick(D, L);
  }
  function D(L) {
    let O = !1;
    function Z($) {
      if (O) {
        S(L, $ ?? new t());
        return;
      }
      O = !0;
      const ae = L._readableState, fe = L._writableState, le = fe || ae;
      ae && (ae.constructed = !0), fe && (fe.constructed = !0), le.destroyed ? L.emit(u, $) : $ ? S(L, $, !0) : i.nextTick(R, L);
    }
    try {
      L._construct(($) => {
        i.nextTick(Z, $);
      });
    } catch ($) {
      i.nextTick(Z, $);
    }
  }
  function R(L) {
    L.emit(h);
  }
  function U(L) {
    return (L == null ? void 0 : L.setHeader) && typeof L.abort == "function";
  }
  function k(L) {
    L.emit("close");
  }
  function q(L, O) {
    L.emit("error", O), i.nextTick(k, L);
  }
  function oe(L, O) {
    !L || f(L) || (!O && !l(L) && (O = new r()), b(L) ? (L.socket = null, L.destroy(O)) : U(L) ? L.abort() : U(L.req) ? L.req.abort() : typeof L.destroy == "function" ? L.destroy(O) : typeof L.close == "function" ? L.close() : O ? i.nextTick(q, L, O) : i.nextTick(k, L), L.destroyed || (L[o] = !0));
  }
  return vr = {
    construct: m,
    destroyer: oe,
    destroy: F,
    undestroy: p,
    errorOrDestroy: S
  }, vr;
}
var Cr, Bi;
function ui() {
  if (Bi) return Cr;
  Bi = 1;
  const { ArrayIsArray: i, ObjectSetPrototypeOf: e } = Ce(), { EventEmitter: t } = pr();
  function r(o) {
    t.call(this, o);
  }
  e(r.prototype, t.prototype), e(r, t), r.prototype.pipe = function(o, f) {
    const l = this;
    function b(A) {
      o.writable && o.write(A) === !1 && l.pause && l.pause();
    }
    l.on("data", b);
    function u() {
      l.readable && l.resume && l.resume();
    }
    o.on("drain", u), !o._isStdio && (!f || f.end !== !1) && (l.on("end", d), l.on("close", F));
    let h = !1;
    function d() {
      h || (h = !0, o.end());
    }
    function F() {
      h || (h = !0, typeof o.destroy == "function" && o.destroy());
    }
    function N(A) {
      var x;
      w(), ((x = this.listenerCount) === null || x === void 0 ? void 0 : x.call(this, "error")) === 0 && this.emit("error", A);
    }
    s(l, "error", N), s(o, "error", N);
    function w() {
      l.removeListener("data", b), o.removeListener("drain", u), l.removeListener("end", d), l.removeListener("close", F), l.removeListener("error", N), o.removeListener("error", N), l.removeListener("end", w), l.removeListener("close", w), o.removeListener("close", w);
    }
    return l.on("end", w), l.on("close", w), o.on("close", w), o.emit("pipe", l), o;
  };
  function s(o, f, l) {
    if (typeof o.prependListener == "function") return o.prependListener(f, l);
    !o._events || !o._events[f] ? o.on(f, l) : i(o._events[f]) ? o._events[f].unshift(l) : o._events[f] = [l, o._events[f]];
  }
  return Cr = {
    Stream: r,
    prependListener: s
  }, Cr;
}
var Dr = { exports: {} }, Mi;
function _r() {
  return Mi || (Mi = 1, (function(i) {
    const { SymbolDispose: e } = Ce(), { AbortError: t, codes: r } = qe(), { isNodeStream: s, isWebStream: o, kControllerErrorFunction: f } = Ye(), l = rt(), { ERR_INVALID_ARG_TYPE: b } = r;
    let u;
    const h = (d, F) => {
      if (typeof d != "object" || !("aborted" in d))
        throw new b(F, "AbortSignal", d);
    };
    i.exports.addAbortSignal = function(F, N) {
      if (h(F, "signal"), !s(N) && !o(N))
        throw new b("stream", ["ReadableStream", "WritableStream", "Stream"], N);
      return i.exports.addAbortSignalNoValidate(F, N);
    }, i.exports.addAbortSignalNoValidate = function(d, F) {
      if (typeof d != "object" || !("aborted" in d))
        return F;
      const N = s(F) ? () => {
        F.destroy(
          new t(void 0, {
            cause: d.reason
          })
        );
      } : () => {
        F[f](
          new t(void 0, {
            cause: d.reason
          })
        );
      };
      if (d.aborted)
        N();
      else {
        u = u || We().addAbortListener;
        const w = u(d, N);
        l(F, w[e]);
      }
      return F;
    };
  })(Dr)), Dr.exports;
}
var Pr, ki;
function Ds() {
  if (ki) return Pr;
  ki = 1;
  const { StringPrototypeSlice: i, SymbolIterator: e, TypedArrayPrototypeSet: t, Uint8Array: r } = Ce(), { Buffer: s } = Ke(), { inspect: o } = We();
  return Pr = class {
    constructor() {
      this.head = null, this.tail = null, this.length = 0;
    }
    push(l) {
      const b = {
        data: l,
        next: null
      };
      this.length > 0 ? this.tail.next = b : this.head = b, this.tail = b, ++this.length;
    }
    unshift(l) {
      const b = {
        data: l,
        next: this.head
      };
      this.length === 0 && (this.tail = b), this.head = b, ++this.length;
    }
    shift() {
      if (this.length === 0) return;
      const l = this.head.data;
      return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next, --this.length, l;
    }
    clear() {
      this.head = this.tail = null, this.length = 0;
    }
    join(l) {
      if (this.length === 0) return "";
      let b = this.head, u = "" + b.data;
      for (; (b = b.next) !== null; ) u += l + b.data;
      return u;
    }
    concat(l) {
      if (this.length === 0) return s.alloc(0);
      const b = s.allocUnsafe(l >>> 0);
      let u = this.head, h = 0;
      for (; u; )
        t(b, u.data, h), h += u.data.length, u = u.next;
      return b;
    }
    // Consumes a specified amount of bytes or characters from the buffered data.
    consume(l, b) {
      const u = this.head.data;
      if (l < u.length) {
        const h = u.slice(0, l);
        return this.head.data = u.slice(l), h;
      }
      return l === u.length ? this.shift() : b ? this._getString(l) : this._getBuffer(l);
    }
    first() {
      return this.head.data;
    }
    *[e]() {
      for (let l = this.head; l; l = l.next)
        yield l.data;
    }
    // Consumes a specified amount of characters from the buffered data.
    _getString(l) {
      let b = "", u = this.head, h = 0;
      do {
        const d = u.data;
        if (l > d.length)
          b += d, l -= d.length;
        else {
          l === d.length ? (b += d, ++h, u.next ? this.head = u.next : this.head = this.tail = null) : (b += i(d, 0, l), this.head = u, u.data = i(d, l));
          break;
        }
        ++h;
      } while ((u = u.next) !== null);
      return this.length -= h, b;
    }
    // Consumes a specified amount of bytes from the buffered data.
    _getBuffer(l) {
      const b = s.allocUnsafe(l), u = l;
      let h = this.head, d = 0;
      do {
        const F = h.data;
        if (l > F.length)
          t(b, F, u - l), l -= F.length;
        else {
          l === F.length ? (t(b, F, u - l), ++d, h.next ? this.head = h.next : this.head = this.tail = null) : (t(b, new r(F.buffer, F.byteOffset, l), u - l), this.head = h, h.data = F.slice(l));
          break;
        }
        ++d;
      } while ((h = h.next) !== null);
      return this.length -= d, b;
    }
    // Make sure the linked list only shows the minimal necessary information.
    [Symbol.for("nodejs.util.inspect.custom")](l, b) {
      return o(this, {
        ...b,
        // Only inspect one level.
        depth: 0,
        // It should not recurse.
        customInspect: !1
      });
    }
  }, Pr;
}
var Lr, Ui;
function br() {
  if (Ui) return Lr;
  Ui = 1;
  const { MathFloor: i, NumberIsInteger: e } = Ce(), { validateInteger: t } = Qt(), { ERR_INVALID_ARG_VALUE: r } = qe().codes;
  let s = 16 * 1024, o = 16;
  function f(h, d, F) {
    return h.highWaterMark != null ? h.highWaterMark : d ? h[F] : null;
  }
  function l(h) {
    return h ? o : s;
  }
  function b(h, d) {
    t(d, "value", 0), h ? o = d : s = d;
  }
  function u(h, d, F, N) {
    const w = f(d, N, F);
    if (w != null) {
      if (!e(w) || w < 0) {
        const A = N ? `options.${F}` : "options.highWaterMark";
        throw new r(A, w);
      }
      return i(w);
    }
    return l(h.objectMode);
  }
  return Lr = {
    getHighWaterMark: u,
    getDefaultHighWaterMark: l,
    setDefaultHighWaterMark: b
  }, Lr;
}
var jr = {}, nr = { exports: {} };
/*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */
var qi;
function Ps() {
  return qi || (qi = 1, (function(i, e) {
    var t = Ke(), r = t.Buffer;
    function s(f, l) {
      for (var b in f)
        l[b] = f[b];
    }
    r.from && r.alloc && r.allocUnsafe && r.allocUnsafeSlow ? i.exports = t : (s(t, e), e.Buffer = o);
    function o(f, l, b) {
      return r(f, l, b);
    }
    o.prototype = Object.create(r.prototype), s(r, o), o.from = function(f, l, b) {
      if (typeof f == "number")
        throw new TypeError("Argument must not be a number");
      return r(f, l, b);
    }, o.alloc = function(f, l, b) {
      if (typeof f != "number")
        throw new TypeError("Argument must be a number");
      var u = r(f);
      return l !== void 0 ? typeof b == "string" ? u.fill(l, b) : u.fill(l) : u.fill(0), u;
    }, o.allocUnsafe = function(f) {
      if (typeof f != "number")
        throw new TypeError("Argument must be a number");
      return r(f);
    }, o.allocUnsafeSlow = function(f) {
      if (typeof f != "number")
        throw new TypeError("Argument must be a number");
      return t.SlowBuffer(f);
    };
  })(nr, nr.exports)), nr.exports;
}
var Wi;
function Ls() {
  if (Wi) return jr;
  Wi = 1;
  var i = Ps().Buffer, e = i.isEncoding || function(p) {
    switch (p = "" + p, p && p.toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
      case "raw":
        return !0;
      default:
        return !1;
    }
  };
  function t(p) {
    if (!p) return "utf8";
    for (var S; ; )
      switch (p) {
        case "utf8":
        case "utf-8":
          return "utf8";
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return "utf16le";
        case "latin1":
        case "binary":
          return "latin1";
        case "base64":
        case "ascii":
        case "hex":
          return p;
        default:
          if (S) return;
          p = ("" + p).toLowerCase(), S = !0;
      }
  }
  function r(p) {
    var S = t(p);
    if (typeof S != "string" && (i.isEncoding === e || !e(p))) throw new Error("Unknown encoding: " + p);
    return S || p;
  }
  jr.StringDecoder = s;
  function s(p) {
    this.encoding = r(p);
    var S;
    switch (this.encoding) {
      case "utf16le":
        this.text = d, this.end = F, S = 4;
        break;
      case "utf8":
        this.fillLast = b, S = 4;
        break;
      case "base64":
        this.text = N, this.end = w, S = 3;
        break;
      default:
        this.write = A, this.end = x;
        return;
    }
    this.lastNeed = 0, this.lastTotal = 0, this.lastChar = i.allocUnsafe(S);
  }
  s.prototype.write = function(p) {
    if (p.length === 0) return "";
    var S, m;
    if (this.lastNeed) {
      if (S = this.fillLast(p), S === void 0) return "";
      m = this.lastNeed, this.lastNeed = 0;
    } else
      m = 0;
    return m < p.length ? S ? S + this.text(p, m) : this.text(p, m) : S || "";
  }, s.prototype.end = h, s.prototype.text = u, s.prototype.fillLast = function(p) {
    if (this.lastNeed <= p.length)
      return p.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    p.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, p.length), this.lastNeed -= p.length;
  };
  function o(p) {
    return p <= 127 ? 0 : p >> 5 === 6 ? 2 : p >> 4 === 14 ? 3 : p >> 3 === 30 ? 4 : p >> 6 === 2 ? -1 : -2;
  }
  function f(p, S, m) {
    var D = S.length - 1;
    if (D < m) return 0;
    var R = o(S[D]);
    return R >= 0 ? (R > 0 && (p.lastNeed = R - 1), R) : --D < m || R === -2 ? 0 : (R = o(S[D]), R >= 0 ? (R > 0 && (p.lastNeed = R - 2), R) : --D < m || R === -2 ? 0 : (R = o(S[D]), R >= 0 ? (R > 0 && (R === 2 ? R = 0 : p.lastNeed = R - 3), R) : 0));
  }
  function l(p, S, m) {
    if ((S[0] & 192) !== 128)
      return p.lastNeed = 0, "�";
    if (p.lastNeed > 1 && S.length > 1) {
      if ((S[1] & 192) !== 128)
        return p.lastNeed = 1, "�";
      if (p.lastNeed > 2 && S.length > 2 && (S[2] & 192) !== 128)
        return p.lastNeed = 2, "�";
    }
  }
  function b(p) {
    var S = this.lastTotal - this.lastNeed, m = l(this, p);
    if (m !== void 0) return m;
    if (this.lastNeed <= p.length)
      return p.copy(this.lastChar, S, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    p.copy(this.lastChar, S, 0, p.length), this.lastNeed -= p.length;
  }
  function u(p, S) {
    var m = f(this, p, S);
    if (!this.lastNeed) return p.toString("utf8", S);
    this.lastTotal = m;
    var D = p.length - (m - this.lastNeed);
    return p.copy(this.lastChar, 0, D), p.toString("utf8", S, D);
  }
  function h(p) {
    var S = p && p.length ? this.write(p) : "";
    return this.lastNeed ? S + "�" : S;
  }
  function d(p, S) {
    if ((p.length - S) % 2 === 0) {
      var m = p.toString("utf16le", S);
      if (m) {
        var D = m.charCodeAt(m.length - 1);
        if (D >= 55296 && D <= 56319)
          return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = p[p.length - 2], this.lastChar[1] = p[p.length - 1], m.slice(0, -1);
      }
      return m;
    }
    return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = p[p.length - 1], p.toString("utf16le", S, p.length - 1);
  }
  function F(p) {
    var S = p && p.length ? this.write(p) : "";
    if (this.lastNeed) {
      var m = this.lastTotal - this.lastNeed;
      return S + this.lastChar.toString("utf16le", 0, m);
    }
    return S;
  }
  function N(p, S) {
    var m = (p.length - S) % 3;
    return m === 0 ? p.toString("base64", S) : (this.lastNeed = 3 - m, this.lastTotal = 3, m === 1 ? this.lastChar[0] = p[p.length - 1] : (this.lastChar[0] = p[p.length - 2], this.lastChar[1] = p[p.length - 1]), p.toString("base64", S, p.length - m));
  }
  function w(p) {
    var S = p && p.length ? this.write(p) : "";
    return this.lastNeed ? S + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : S;
  }
  function A(p) {
    return p.toString(this.encoding);
  }
  function x(p) {
    return p && p.length ? this.write(p) : "";
  }
  return jr;
}
var $r, Gi;
function Bn() {
  if (Gi) return $r;
  Gi = 1;
  const i = ft(), { PromisePrototypeThen: e, SymbolAsyncIterator: t, SymbolIterator: r } = Ce(), { Buffer: s } = Ke(), { ERR_INVALID_ARG_TYPE: o, ERR_STREAM_NULL_VALUES: f } = qe().codes;
  function l(b, u, h) {
    let d;
    if (typeof u == "string" || u instanceof s)
      return new b({
        objectMode: !0,
        ...h,
        read() {
          this.push(u), this.push(null);
        }
      });
    let F;
    if (u && u[t])
      F = !0, d = u[t]();
    else if (u && u[r])
      F = !1, d = u[r]();
    else
      throw new o("iterable", ["Iterable"], u);
    const N = new b({
      objectMode: !0,
      highWaterMark: 1,
      // TODO(ronag): What options should be allowed?
      ...h
    });
    let w = !1;
    N._read = function() {
      w || (w = !0, x());
    }, N._destroy = function(p, S) {
      e(
        A(p),
        () => i.nextTick(S, p),
        // nextTick is here in case cb throws
        (m) => i.nextTick(S, m || p)
      );
    };
    async function A(p) {
      const S = p != null, m = typeof d.throw == "function";
      if (S && m) {
        const { value: D, done: R } = await d.throw(p);
        if (await D, R)
          return;
      }
      if (typeof d.return == "function") {
        const { value: D } = await d.return();
        await D;
      }
    }
    async function x() {
      for (; ; ) {
        try {
          const { value: p, done: S } = F ? await d.next() : d.next();
          if (S)
            N.push(null);
          else {
            const m = p && typeof p.then == "function" ? await p : p;
            if (m === null)
              throw w = !1, new f();
            if (N.push(m))
              continue;
            w = !1;
          }
        } catch (p) {
          N.destroy(p);
        }
        break;
      }
    }
    return N;
  }
  return $r = l, $r;
}
var Or, Hi;
function gr() {
  if (Hi) return Or;
  Hi = 1;
  const i = ft(), {
    ArrayPrototypeIndexOf: e,
    NumberIsInteger: t,
    NumberIsNaN: r,
    NumberParseInt: s,
    ObjectDefineProperties: o,
    ObjectKeys: f,
    ObjectSetPrototypeOf: l,
    Promise: b,
    SafeSet: u,
    SymbolAsyncDispose: h,
    SymbolAsyncIterator: d,
    Symbol: F
  } = Ce();
  Or = V, V.ReadableState = ee;
  const { EventEmitter: N } = pr(), { Stream: w, prependListener: A } = ui(), { Buffer: x } = Ke(), { addAbortSignal: p } = _r(), S = rt();
  let m = We().debuglog("stream", (_) => {
    m = _;
  });
  const D = Ds(), R = St(), { getHighWaterMark: U, getDefaultHighWaterMark: k } = br(), {
    aggregateTwoErrors: q,
    codes: {
      ERR_INVALID_ARG_TYPE: oe,
      ERR_METHOD_NOT_IMPLEMENTED: L,
      ERR_OUT_OF_RANGE: O,
      ERR_STREAM_PUSH_AFTER_EOF: Z,
      ERR_STREAM_UNSHIFT_AFTER_END_EVENT: $
    },
    AbortError: ae
  } = qe(), { validateObject: fe } = Qt(), le = F("kPaused"), { StringDecoder: we } = Ls(), z = Bn();
  l(V.prototype, w.prototype), l(V, w);
  const he = () => {
  }, { errorOrDestroy: T } = R, G = 1, re = 2, Q = 4, ce = 8, _e = 16, Ee = 32, ye = 64, H = 128, X = 256, ue = 512, ge = 1024, be = 2048, C = 4096, P = 8192, W = 16384, J = 32768, ie = 65536, te = 1 << 17, v = 1 << 18;
  function Y(_) {
    return {
      enumerable: !1,
      get() {
        return (this.state & _) !== 0;
      },
      set(E) {
        E ? this.state |= _ : this.state &= ~_;
      }
    };
  }
  o(ee.prototype, {
    objectMode: Y(G),
    ended: Y(re),
    endEmitted: Y(Q),
    reading: Y(ce),
    // Stream is still being constructed and cannot be
    // destroyed until construction finished or failed.
    // Async construction is opt in, therefore we start as
    // constructed.
    constructed: Y(_e),
    // A flag to be able to tell if the event 'readable'/'data' is emitted
    // immediately, or on a later tick.  We set this to true at first, because
    // any actions that shouldn't happen until "later" should generally also
    // not happen before the first read call.
    sync: Y(Ee),
    // Whenever we return null, then we set a flag to say
    // that we're awaiting a 'readable' event emission.
    needReadable: Y(ye),
    emittedReadable: Y(H),
    readableListening: Y(X),
    resumeScheduled: Y(ue),
    // True if the error was already emitted and should not be thrown again.
    errorEmitted: Y(ge),
    emitClose: Y(be),
    autoDestroy: Y(C),
    // Has it been destroyed.
    destroyed: Y(P),
    // Indicates whether the stream has finished destroying.
    closed: Y(W),
    // True if close has been emitted or would have been emitted
    // depending on emitClose.
    closeEmitted: Y(J),
    multiAwaitDrain: Y(ie),
    // If true, a maybeReadMore has been scheduled.
    readingMore: Y(te),
    dataEmitted: Y(v)
  });
  function ee(_, E, ne) {
    typeof ne != "boolean" && (ne = E instanceof Xe()), this.state = be | C | _e | Ee, _ && _.objectMode && (this.state |= G), ne && _ && _.readableObjectMode && (this.state |= G), this.highWaterMark = _ ? U(this, _, "readableHighWaterMark", ne) : k(!1), this.buffer = new D(), this.length = 0, this.pipes = [], this.flowing = null, this[le] = null, _ && _.emitClose === !1 && (this.state &= ~be), _ && _.autoDestroy === !1 && (this.state &= ~C), this.errored = null, this.defaultEncoding = _ && _.defaultEncoding || "utf8", this.awaitDrainWriters = null, this.decoder = null, this.encoding = null, _ && _.encoding && (this.decoder = new we(_.encoding), this.encoding = _.encoding);
  }
  function V(_) {
    if (!(this instanceof V)) return new V(_);
    const E = this instanceof Xe();
    this._readableState = new ee(_, this, E), _ && (typeof _.read == "function" && (this._read = _.read), typeof _.destroy == "function" && (this._destroy = _.destroy), typeof _.construct == "function" && (this._construct = _.construct), _.signal && !E && p(_.signal, this)), w.call(this, _), R.construct(this, () => {
      this._readableState.needReadable && I(this, this._readableState);
    });
  }
  V.prototype.destroy = R.destroy, V.prototype._undestroy = R.undestroy, V.prototype._destroy = function(_, E) {
    E(_);
  }, V.prototype[N.captureRejectionSymbol] = function(_) {
    this.destroy(_);
  }, V.prototype[h] = function() {
    let _;
    return this.destroyed || (_ = this.readableEnded ? null : new ae(), this.destroy(_)), new b((E, ne) => S(this, (se) => se && se !== _ ? ne(se) : E(null)));
  }, V.prototype.push = function(_, E) {
    return Se(this, _, E, !1);
  }, V.prototype.unshift = function(_, E) {
    return Se(this, _, E, !0);
  };
  function Se(_, E, ne, se) {
    m("readableAddChunk", E);
    const pe = _._readableState;
    let $e;
    if ((pe.state & G) === 0 && (typeof E == "string" ? (ne = ne || pe.defaultEncoding, pe.encoding !== ne && (se && pe.encoding ? E = x.from(E, ne).toString(pe.encoding) : (E = x.from(E, ne), ne = ""))) : E instanceof x ? ne = "" : w._isUint8Array(E) ? (E = w._uint8ArrayToBuffer(E), ne = "") : E != null && ($e = new oe("chunk", ["string", "Buffer", "Uint8Array"], E))), $e)
      T(_, $e);
    else if (E === null)
      pe.state &= ~ce, n(_, pe);
    else if ((pe.state & G) !== 0 || E && E.length > 0)
      if (se)
        if ((pe.state & Q) !== 0) T(_, new $());
        else {
          if (pe.destroyed || pe.errored) return !1;
          je(_, pe, E, !0);
        }
      else if (pe.ended)
        T(_, new Z());
      else {
        if (pe.destroyed || pe.errored)
          return !1;
        pe.state &= ~ce, pe.decoder && !ne ? (E = pe.decoder.write(E), pe.objectMode || E.length !== 0 ? je(_, pe, E, !1) : I(_, pe)) : je(_, pe, E, !1);
      }
    else se || (pe.state &= ~ce, I(_, pe));
    return !pe.ended && (pe.length < pe.highWaterMark || pe.length === 0);
  }
  function je(_, E, ne, se) {
    E.flowing && E.length === 0 && !E.sync && _.listenerCount("data") > 0 ? ((E.state & ie) !== 0 ? E.awaitDrainWriters.clear() : E.awaitDrainWriters = null, E.dataEmitted = !0, _.emit("data", ne)) : (E.length += E.objectMode ? 1 : ne.length, se ? E.buffer.unshift(ne) : E.buffer.push(ne), (E.state & ye) !== 0 && a(_)), I(_, E);
  }
  V.prototype.isPaused = function() {
    const _ = this._readableState;
    return _[le] === !0 || _.flowing === !1;
  }, V.prototype.setEncoding = function(_) {
    const E = new we(_);
    this._readableState.decoder = E, this._readableState.encoding = this._readableState.decoder.encoding;
    const ne = this._readableState.buffer;
    let se = "";
    for (const pe of ne)
      se += E.write(pe);
    return ne.clear(), se !== "" && ne.push(se), this._readableState.length = se.length, this;
  };
  const xe = 1073741824;
  function Oe(_) {
    if (_ > xe)
      throw new O("size", "<= 1GiB", _);
    return _--, _ |= _ >>> 1, _ |= _ >>> 2, _ |= _ >>> 4, _ |= _ >>> 8, _ |= _ >>> 16, _++, _;
  }
  function c(_, E) {
    return _ <= 0 || E.length === 0 && E.ended ? 0 : (E.state & G) !== 0 ? 1 : r(_) ? E.flowing && E.length ? E.buffer.first().length : E.length : _ <= E.length ? _ : E.ended ? E.length : 0;
  }
  V.prototype.read = function(_) {
    m("read", _), _ === void 0 ? _ = NaN : t(_) || (_ = s(_, 10));
    const E = this._readableState, ne = _;
    if (_ > E.highWaterMark && (E.highWaterMark = Oe(_)), _ !== 0 && (E.state &= ~H), _ === 0 && E.needReadable && ((E.highWaterMark !== 0 ? E.length >= E.highWaterMark : E.length > 0) || E.ended))
      return m("read: emitReadable", E.length, E.ended), E.length === 0 && E.ended ? Pe(this) : a(this), null;
    if (_ = c(_, E), _ === 0 && E.ended)
      return E.length === 0 && Pe(this), null;
    let se = (E.state & ye) !== 0;
    if (m("need readable", se), (E.length === 0 || E.length - _ < E.highWaterMark) && (se = !0, m("length less than watermark", se)), E.ended || E.reading || E.destroyed || E.errored || !E.constructed)
      se = !1, m("reading, ended or constructing", se);
    else if (se) {
      m("do read"), E.state |= ce | Ee, E.length === 0 && (E.state |= ye);
      try {
        this._read(E.highWaterMark);
      } catch ($e) {
        T(this, $e);
      }
      E.state &= ~Ee, E.reading || (_ = c(ne, E));
    }
    let pe;
    return _ > 0 ? pe = De(_, E) : pe = null, pe === null ? (E.needReadable = E.length <= E.highWaterMark, _ = 0) : (E.length -= _, E.multiAwaitDrain ? E.awaitDrainWriters.clear() : E.awaitDrainWriters = null), E.length === 0 && (E.ended || (E.needReadable = !0), ne !== _ && E.ended && Pe(this)), pe !== null && !E.errorEmitted && !E.closeEmitted && (E.dataEmitted = !0, this.emit("data", pe)), pe;
  };
  function n(_, E) {
    if (m("onEofChunk"), !E.ended) {
      if (E.decoder) {
        const ne = E.decoder.end();
        ne && ne.length && (E.buffer.push(ne), E.length += E.objectMode ? 1 : ne.length);
      }
      E.ended = !0, E.sync ? a(_) : (E.needReadable = !1, E.emittedReadable = !0, g(_));
    }
  }
  function a(_) {
    const E = _._readableState;
    m("emitReadable", E.needReadable, E.emittedReadable), E.needReadable = !1, E.emittedReadable || (m("emitReadable", E.flowing), E.emittedReadable = !0, i.nextTick(g, _));
  }
  function g(_) {
    const E = _._readableState;
    m("emitReadable_", E.destroyed, E.length, E.ended), !E.destroyed && !E.errored && (E.length || E.ended) && (_.emit("readable"), E.emittedReadable = !1), E.needReadable = !E.flowing && !E.ended && E.length <= E.highWaterMark, Ae(_);
  }
  function I(_, E) {
    !E.readingMore && E.constructed && (E.readingMore = !0, i.nextTick(M, _, E));
  }
  function M(_, E) {
    for (; !E.reading && !E.ended && (E.length < E.highWaterMark || E.flowing && E.length === 0); ) {
      const ne = E.length;
      if (m("maybeReadMore read 0"), _.read(0), ne === E.length)
        break;
    }
    E.readingMore = !1;
  }
  V.prototype._read = function(_) {
    throw new L("_read()");
  }, V.prototype.pipe = function(_, E) {
    const ne = this, se = this._readableState;
    se.pipes.length === 1 && (se.multiAwaitDrain || (se.multiAwaitDrain = !0, se.awaitDrainWriters = new u(se.awaitDrainWriters ? [se.awaitDrainWriters] : []))), se.pipes.push(_), m("pipe count=%d opts=%j", se.pipes.length, E);
    const $e = (!E || E.end !== !1) && _ !== i.stdout && _ !== i.stderr ? Xt : y;
    se.endEmitted ? i.nextTick($e) : ne.once("end", $e), _.on("unpipe", Me);
    function Me(j, B) {
      m("onunpipe"), j === ne && B && B.hasUnpiped === !1 && (B.hasUnpiped = !0, ze());
    }
    function Xt() {
      m("onend"), _.end();
    }
    let Qe, Kt = !1;
    function ze() {
      m("cleanup"), _.removeListener("close", Ft), _.removeListener("finish", Le), Qe && _.removeListener("drain", Qe), _.removeListener("error", ht), _.removeListener("unpipe", Me), ne.removeListener("end", Xt), ne.removeListener("end", y), ne.removeListener("data", dt), Kt = !0, Qe && se.awaitDrainWriters && (!_._writableState || _._writableState.needDrain) && Qe();
    }
    function Tt() {
      Kt || (se.pipes.length === 1 && se.pipes[0] === _ ? (m("false write response, pause", 0), se.awaitDrainWriters = _, se.multiAwaitDrain = !1) : se.pipes.length > 1 && se.pipes.includes(_) && (m("false write response, pause", se.awaitDrainWriters.size), se.awaitDrainWriters.add(_)), ne.pause()), Qe || (Qe = K(ne, _), _.on("drain", Qe));
    }
    ne.on("data", dt);
    function dt(j) {
      m("ondata");
      const B = _.write(j);
      m("dest.write", B), B === !1 && Tt();
    }
    function ht(j) {
      if (m("onerror", j), y(), _.removeListener("error", ht), _.listenerCount("error") === 0) {
        const B = _._writableState || _._readableState;
        B && !B.errorEmitted ? T(_, j) : _.emit("error", j);
      }
    }
    A(_, "error", ht);
    function Ft() {
      _.removeListener("finish", Le), y();
    }
    _.once("close", Ft);
    function Le() {
      m("onfinish"), _.removeListener("close", Ft), y();
    }
    _.once("finish", Le);
    function y() {
      m("unpipe"), ne.unpipe(_);
    }
    return _.emit("pipe", ne), _.writableNeedDrain === !0 ? Tt() : se.flowing || (m("pipe resume"), ne.resume()), _;
  };
  function K(_, E) {
    return function() {
      const se = _._readableState;
      se.awaitDrainWriters === E ? (m("pipeOnDrain", 1), se.awaitDrainWriters = null) : se.multiAwaitDrain && (m("pipeOnDrain", se.awaitDrainWriters.size), se.awaitDrainWriters.delete(E)), (!se.awaitDrainWriters || se.awaitDrainWriters.size === 0) && _.listenerCount("data") && _.resume();
    };
  }
  V.prototype.unpipe = function(_) {
    const E = this._readableState, ne = {
      hasUnpiped: !1
    };
    if (E.pipes.length === 0) return this;
    if (!_) {
      const pe = E.pipes;
      E.pipes = [], this.pause();
      for (let $e = 0; $e < pe.length; $e++)
        pe[$e].emit("unpipe", this, {
          hasUnpiped: !1
        });
      return this;
    }
    const se = e(E.pipes, _);
    return se === -1 ? this : (E.pipes.splice(se, 1), E.pipes.length === 0 && this.pause(), _.emit("unpipe", this, ne), this);
  }, V.prototype.on = function(_, E) {
    const ne = w.prototype.on.call(this, _, E), se = this._readableState;
    return _ === "data" ? (se.readableListening = this.listenerCount("readable") > 0, se.flowing !== !1 && this.resume()) : _ === "readable" && !se.endEmitted && !se.readableListening && (se.readableListening = se.needReadable = !0, se.flowing = !1, se.emittedReadable = !1, m("on readable", se.length, se.reading), se.length ? a(this) : se.reading || i.nextTick(Ie, this)), ne;
  }, V.prototype.addListener = V.prototype.on, V.prototype.removeListener = function(_, E) {
    const ne = w.prototype.removeListener.call(this, _, E);
    return _ === "readable" && i.nextTick(me, this), ne;
  }, V.prototype.off = V.prototype.removeListener, V.prototype.removeAllListeners = function(_) {
    const E = w.prototype.removeAllListeners.apply(this, arguments);
    return (_ === "readable" || _ === void 0) && i.nextTick(me, this), E;
  };
  function me(_) {
    const E = _._readableState;
    E.readableListening = _.listenerCount("readable") > 0, E.resumeScheduled && E[le] === !1 ? E.flowing = !0 : _.listenerCount("data") > 0 ? _.resume() : E.readableListening || (E.flowing = null);
  }
  function Ie(_) {
    m("readable nexttick read 0"), _.read(0);
  }
  V.prototype.resume = function() {
    const _ = this._readableState;
    return _.flowing || (m("resume"), _.flowing = !_.readableListening, Te(this, _)), _[le] = !1, this;
  };
  function Te(_, E) {
    E.resumeScheduled || (E.resumeScheduled = !0, i.nextTick(Fe, _, E));
  }
  function Fe(_, E) {
    m("resume", E.reading), E.reading || _.read(0), E.resumeScheduled = !1, _.emit("resume"), Ae(_), E.flowing && !E.reading && _.read(0);
  }
  V.prototype.pause = function() {
    return m("call pause flowing=%j", this._readableState.flowing), this._readableState.flowing !== !1 && (m("pause"), this._readableState.flowing = !1, this.emit("pause")), this._readableState[le] = !0, this;
  };
  function Ae(_) {
    const E = _._readableState;
    for (m("flow", E.flowing); E.flowing && _.read() !== null; ) ;
  }
  V.prototype.wrap = function(_) {
    let E = !1;
    _.on("data", (se) => {
      !this.push(se) && _.pause && (E = !0, _.pause());
    }), _.on("end", () => {
      this.push(null);
    }), _.on("error", (se) => {
      T(this, se);
    }), _.on("close", () => {
      this.destroy();
    }), _.on("destroy", () => {
      this.destroy();
    }), this._read = () => {
      E && _.resume && (E = !1, _.resume());
    };
    const ne = f(_);
    for (let se = 1; se < ne.length; se++) {
      const pe = ne[se];
      this[pe] === void 0 && typeof _[pe] == "function" && (this[pe] = _[pe].bind(_));
    }
    return this;
  }, V.prototype[d] = function() {
    return Ge(this);
  }, V.prototype.iterator = function(_) {
    return _ !== void 0 && fe(_, "options"), Ge(this, _);
  };
  function Ge(_, E) {
    typeof _.read != "function" && (_ = V.wrap(_, {
      objectMode: !0
    }));
    const ne = Ze(_, E);
    return ne.stream = _, ne;
  }
  async function* Ze(_, E) {
    let ne = he;
    function se(Me) {
      this === _ ? (ne(), ne = he) : ne = Me;
    }
    _.on("readable", se);
    let pe;
    const $e = S(
      _,
      {
        writable: !1
      },
      (Me) => {
        pe = Me ? q(pe, Me) : null, ne(), ne = he;
      }
    );
    try {
      for (; ; ) {
        const Me = _.destroyed ? null : _.read();
        if (Me !== null)
          yield Me;
        else {
          if (pe)
            throw pe;
          if (pe === null)
            return;
          await new b(se);
        }
      }
    } catch (Me) {
      throw pe = q(pe, Me), pe;
    } finally {
      (pe || (E == null ? void 0 : E.destroyOnReturn) !== !1) && (pe === void 0 || _._readableState.autoDestroy) ? R.destroyer(_, null) : (_.off("readable", se), $e());
    }
  }
  o(V.prototype, {
    readable: {
      __proto__: null,
      get() {
        const _ = this._readableState;
        return !!_ && _.readable !== !1 && !_.destroyed && !_.errorEmitted && !_.endEmitted;
      },
      set(_) {
        this._readableState && (this._readableState.readable = !!_);
      }
    },
    readableDidRead: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState.dataEmitted;
      }
    },
    readableAborted: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return !!(this._readableState.readable !== !1 && (this._readableState.destroyed || this._readableState.errored) && !this._readableState.endEmitted);
      }
    },
    readableHighWaterMark: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState.highWaterMark;
      }
    },
    readableBuffer: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState && this._readableState.buffer;
      }
    },
    readableFlowing: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState.flowing;
      },
      set: function(_) {
        this._readableState && (this._readableState.flowing = _);
      }
    },
    readableLength: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState.length;
      }
    },
    readableObjectMode: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.objectMode : !1;
      }
    },
    readableEncoding: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.encoding : null;
      }
    },
    errored: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.errored : null;
      }
    },
    closed: {
      __proto__: null,
      get() {
        return this._readableState ? this._readableState.closed : !1;
      }
    },
    destroyed: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.destroyed : !1;
      },
      set(_) {
        this._readableState && (this._readableState.destroyed = _);
      }
    },
    readableEnded: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.endEmitted : !1;
      }
    }
  }), o(ee.prototype, {
    // Legacy getter for `pipesCount`.
    pipesCount: {
      __proto__: null,
      get() {
        return this.pipes.length;
      }
    },
    // Legacy property for `paused`.
    paused: {
      __proto__: null,
      get() {
        return this[le] !== !1;
      },
      set(_) {
        this[le] = !!_;
      }
    }
  }), V._fromList = De;
  function De(_, E) {
    if (E.length === 0) return null;
    let ne;
    return E.objectMode ? ne = E.buffer.shift() : !_ || _ >= E.length ? (E.decoder ? ne = E.buffer.join("") : E.buffer.length === 1 ? ne = E.buffer.first() : ne = E.buffer.concat(E.length), E.buffer.clear()) : ne = E.buffer.consume(_, E.decoder), ne;
  }
  function Pe(_) {
    const E = _._readableState;
    m("endReadable", E.endEmitted), E.endEmitted || (E.ended = !0, i.nextTick(zt, E, _));
  }
  function zt(_, E) {
    if (m("endReadableNT", _.endEmitted, _.length), !_.errored && !_.closeEmitted && !_.endEmitted && _.length === 0) {
      if (_.endEmitted = !0, E.emit("end"), E.writable && E.allowHalfOpen === !1)
        i.nextTick(Je, E);
      else if (_.autoDestroy) {
        const ne = E._writableState;
        (!ne || ne.autoDestroy && // We don't expect the writable to ever 'finish'
        // if writable is explicitly set to false.
        (ne.finished || ne.writable === !1)) && E.destroy();
      }
    }
  }
  function Je(_) {
    _.writable && !_.writableEnded && !_.destroyed && _.end();
  }
  V.from = function(_, E) {
    return z(V, _, E);
  };
  let ct;
  function At() {
    return ct === void 0 && (ct = {}), ct;
  }
  return V.fromWeb = function(_, E) {
    return At().newStreamReadableFromReadableStream(_, E);
  }, V.toWeb = function(_, E) {
    return At().newReadableStreamFromStreamReadable(_, E);
  }, V.wrap = function(_, E) {
    var ne, se;
    return new V({
      objectMode: (ne = (se = _.readableObjectMode) !== null && se !== void 0 ? se : _.objectMode) !== null && ne !== void 0 ? ne : !0,
      ...E,
      destroy(pe, $e) {
        R.destroyer(_, pe), $e(pe);
      }
    }).wrap(_);
  }, Or;
}
var Br, Vi;
function fi() {
  if (Vi) return Br;
  Vi = 1;
  const i = ft(), {
    ArrayPrototypeSlice: e,
    Error: t,
    FunctionPrototypeSymbolHasInstance: r,
    ObjectDefineProperty: s,
    ObjectDefineProperties: o,
    ObjectSetPrototypeOf: f,
    StringPrototypeToLowerCase: l,
    Symbol: b,
    SymbolHasInstance: u
  } = Ce();
  Br = fe, fe.WritableState = $;
  const { EventEmitter: h } = pr(), d = ui().Stream, { Buffer: F } = Ke(), N = St(), { addAbortSignal: w } = _r(), { getHighWaterMark: A, getDefaultHighWaterMark: x } = br(), {
    ERR_INVALID_ARG_TYPE: p,
    ERR_METHOD_NOT_IMPLEMENTED: S,
    ERR_MULTIPLE_CALLBACK: m,
    ERR_STREAM_CANNOT_PIPE: D,
    ERR_STREAM_DESTROYED: R,
    ERR_STREAM_ALREADY_FINISHED: U,
    ERR_STREAM_NULL_VALUES: k,
    ERR_STREAM_WRITE_AFTER_END: q,
    ERR_UNKNOWN_ENCODING: oe
  } = qe().codes, { errorOrDestroy: L } = N;
  f(fe.prototype, d.prototype), f(fe, d);
  function O() {
  }
  const Z = b("kOnFinished");
  function $(C, P, W) {
    typeof W != "boolean" && (W = P instanceof Xe()), this.objectMode = !!(C && C.objectMode), W && (this.objectMode = this.objectMode || !!(C && C.writableObjectMode)), this.highWaterMark = C ? A(this, C, "writableHighWaterMark", W) : x(!1), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
    const J = !!(C && C.decodeStrings === !1);
    this.decodeStrings = !J, this.defaultEncoding = C && C.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = T.bind(void 0, P), this.writecb = null, this.writelen = 0, this.afterWriteTickInfo = null, ae(this), this.pendingcb = 0, this.constructed = !0, this.prefinished = !1, this.errorEmitted = !1, this.emitClose = !C || C.emitClose !== !1, this.autoDestroy = !C || C.autoDestroy !== !1, this.errored = null, this.closed = !1, this.closeEmitted = !1, this[Z] = [];
  }
  function ae(C) {
    C.buffered = [], C.bufferedIndex = 0, C.allBuffers = !0, C.allNoop = !0;
  }
  $.prototype.getBuffer = function() {
    return e(this.buffered, this.bufferedIndex);
  }, s($.prototype, "bufferedRequestCount", {
    __proto__: null,
    get() {
      return this.buffered.length - this.bufferedIndex;
    }
  });
  function fe(C) {
    const P = this instanceof Xe();
    if (!P && !r(fe, this)) return new fe(C);
    this._writableState = new $(C, this, P), C && (typeof C.write == "function" && (this._write = C.write), typeof C.writev == "function" && (this._writev = C.writev), typeof C.destroy == "function" && (this._destroy = C.destroy), typeof C.final == "function" && (this._final = C.final), typeof C.construct == "function" && (this._construct = C.construct), C.signal && w(C.signal, this)), d.call(this, C), N.construct(this, () => {
      const W = this._writableState;
      W.writing || ce(this, W), H(this, W);
    });
  }
  s(fe, u, {
    __proto__: null,
    value: function(C) {
      return r(this, C) ? !0 : this !== fe ? !1 : C && C._writableState instanceof $;
    }
  }), fe.prototype.pipe = function() {
    L(this, new D());
  };
  function le(C, P, W, J) {
    const ie = C._writableState;
    if (typeof W == "function")
      J = W, W = ie.defaultEncoding;
    else {
      if (!W) W = ie.defaultEncoding;
      else if (W !== "buffer" && !F.isEncoding(W)) throw new oe(W);
      typeof J != "function" && (J = O);
    }
    if (P === null)
      throw new k();
    if (!ie.objectMode)
      if (typeof P == "string")
        ie.decodeStrings !== !1 && (P = F.from(P, W), W = "buffer");
      else if (P instanceof F)
        W = "buffer";
      else if (d._isUint8Array(P))
        P = d._uint8ArrayToBuffer(P), W = "buffer";
      else
        throw new p("chunk", ["string", "Buffer", "Uint8Array"], P);
    let te;
    return ie.ending ? te = new q() : ie.destroyed && (te = new R("write")), te ? (i.nextTick(J, te), L(C, te, !0), te) : (ie.pendingcb++, we(C, ie, P, W, J));
  }
  fe.prototype.write = function(C, P, W) {
    return le(this, C, P, W) === !0;
  }, fe.prototype.cork = function() {
    this._writableState.corked++;
  }, fe.prototype.uncork = function() {
    const C = this._writableState;
    C.corked && (C.corked--, C.writing || ce(this, C));
  }, fe.prototype.setDefaultEncoding = function(P) {
    if (typeof P == "string" && (P = l(P)), !F.isEncoding(P)) throw new oe(P);
    return this._writableState.defaultEncoding = P, this;
  };
  function we(C, P, W, J, ie) {
    const te = P.objectMode ? 1 : W.length;
    P.length += te;
    const v = P.length < P.highWaterMark;
    return v || (P.needDrain = !0), P.writing || P.corked || P.errored || !P.constructed ? (P.buffered.push({
      chunk: W,
      encoding: J,
      callback: ie
    }), P.allBuffers && J !== "buffer" && (P.allBuffers = !1), P.allNoop && ie !== O && (P.allNoop = !1)) : (P.writelen = te, P.writecb = ie, P.writing = !0, P.sync = !0, C._write(W, J, P.onwrite), P.sync = !1), v && !P.errored && !P.destroyed;
  }
  function z(C, P, W, J, ie, te, v) {
    P.writelen = J, P.writecb = v, P.writing = !0, P.sync = !0, P.destroyed ? P.onwrite(new R("write")) : W ? C._writev(ie, P.onwrite) : C._write(ie, te, P.onwrite), P.sync = !1;
  }
  function he(C, P, W, J) {
    --P.pendingcb, J(W), Q(P), L(C, W);
  }
  function T(C, P) {
    const W = C._writableState, J = W.sync, ie = W.writecb;
    if (typeof ie != "function") {
      L(C, new m());
      return;
    }
    W.writing = !1, W.writecb = null, W.length -= W.writelen, W.writelen = 0, P ? (P.stack, W.errored || (W.errored = P), C._readableState && !C._readableState.errored && (C._readableState.errored = P), J ? i.nextTick(he, C, W, P, ie) : he(C, W, P, ie)) : (W.buffered.length > W.bufferedIndex && ce(C, W), J ? W.afterWriteTickInfo !== null && W.afterWriteTickInfo.cb === ie ? W.afterWriteTickInfo.count++ : (W.afterWriteTickInfo = {
      count: 1,
      cb: ie,
      stream: C,
      state: W
    }, i.nextTick(G, W.afterWriteTickInfo)) : re(C, W, 1, ie));
  }
  function G({ stream: C, state: P, count: W, cb: J }) {
    return P.afterWriteTickInfo = null, re(C, P, W, J);
  }
  function re(C, P, W, J) {
    for (!P.ending && !C.destroyed && P.length === 0 && P.needDrain && (P.needDrain = !1, C.emit("drain")); W-- > 0; )
      P.pendingcb--, J();
    P.destroyed && Q(P), H(C, P);
  }
  function Q(C) {
    if (C.writing)
      return;
    for (let ie = C.bufferedIndex; ie < C.buffered.length; ++ie) {
      var P;
      const { chunk: te, callback: v } = C.buffered[ie], Y = C.objectMode ? 1 : te.length;
      C.length -= Y, v(
        (P = C.errored) !== null && P !== void 0 ? P : new R("write")
      );
    }
    const W = C[Z].splice(0);
    for (let ie = 0; ie < W.length; ie++) {
      var J;
      W[ie](
        (J = C.errored) !== null && J !== void 0 ? J : new R("end")
      );
    }
    ae(C);
  }
  function ce(C, P) {
    if (P.corked || P.bufferProcessing || P.destroyed || !P.constructed)
      return;
    const { buffered: W, bufferedIndex: J, objectMode: ie } = P, te = W.length - J;
    if (!te)
      return;
    let v = J;
    if (P.bufferProcessing = !0, te > 1 && C._writev) {
      P.pendingcb -= te - 1;
      const Y = P.allNoop ? O : (V) => {
        for (let Se = v; Se < W.length; ++Se)
          W[Se].callback(V);
      }, ee = P.allNoop && v === 0 ? W : e(W, v);
      ee.allBuffers = P.allBuffers, z(C, P, !0, P.length, ee, "", Y), ae(P);
    } else {
      do {
        const { chunk: Y, encoding: ee, callback: V } = W[v];
        W[v++] = null;
        const Se = ie ? 1 : Y.length;
        z(C, P, !1, Se, Y, ee, V);
      } while (v < W.length && !P.writing);
      v === W.length ? ae(P) : v > 256 ? (W.splice(0, v), P.bufferedIndex = 0) : P.bufferedIndex = v;
    }
    P.bufferProcessing = !1;
  }
  fe.prototype._write = function(C, P, W) {
    if (this._writev)
      this._writev(
        [
          {
            chunk: C,
            encoding: P
          }
        ],
        W
      );
    else
      throw new S("_write()");
  }, fe.prototype._writev = null, fe.prototype.end = function(C, P, W) {
    const J = this._writableState;
    typeof C == "function" ? (W = C, C = null, P = null) : typeof P == "function" && (W = P, P = null);
    let ie;
    if (C != null) {
      const te = le(this, C, P);
      te instanceof t && (ie = te);
    }
    return J.corked && (J.corked = 1, this.uncork()), ie || (!J.errored && !J.ending ? (J.ending = !0, H(this, J, !0), J.ended = !0) : J.finished ? ie = new U("end") : J.destroyed && (ie = new R("end"))), typeof W == "function" && (ie || J.finished ? i.nextTick(W, ie) : J[Z].push(W)), this;
  };
  function _e(C) {
    return C.ending && !C.destroyed && C.constructed && C.length === 0 && !C.errored && C.buffered.length === 0 && !C.finished && !C.writing && !C.errorEmitted && !C.closeEmitted;
  }
  function Ee(C, P) {
    let W = !1;
    function J(ie) {
      if (W) {
        L(C, ie ?? m());
        return;
      }
      if (W = !0, P.pendingcb--, ie) {
        const te = P[Z].splice(0);
        for (let v = 0; v < te.length; v++)
          te[v](ie);
        L(C, ie, P.sync);
      } else _e(P) && (P.prefinished = !0, C.emit("prefinish"), P.pendingcb++, i.nextTick(X, C, P));
    }
    P.sync = !0, P.pendingcb++;
    try {
      C._final(J);
    } catch (ie) {
      J(ie);
    }
    P.sync = !1;
  }
  function ye(C, P) {
    !P.prefinished && !P.finalCalled && (typeof C._final == "function" && !P.destroyed ? (P.finalCalled = !0, Ee(C, P)) : (P.prefinished = !0, C.emit("prefinish")));
  }
  function H(C, P, W) {
    _e(P) && (ye(C, P), P.pendingcb === 0 && (W ? (P.pendingcb++, i.nextTick(
      (J, ie) => {
        _e(ie) ? X(J, ie) : ie.pendingcb--;
      },
      C,
      P
    )) : _e(P) && (P.pendingcb++, X(C, P))));
  }
  function X(C, P) {
    P.pendingcb--, P.finished = !0;
    const W = P[Z].splice(0);
    for (let J = 0; J < W.length; J++)
      W[J]();
    if (C.emit("finish"), P.autoDestroy) {
      const J = C._readableState;
      (!J || J.autoDestroy && // We don't expect the readable to ever 'end'
      // if readable is explicitly set to false.
      (J.endEmitted || J.readable === !1)) && C.destroy();
    }
  }
  o(fe.prototype, {
    closed: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.closed : !1;
      }
    },
    destroyed: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.destroyed : !1;
      },
      set(C) {
        this._writableState && (this._writableState.destroyed = C);
      }
    },
    writable: {
      __proto__: null,
      get() {
        const C = this._writableState;
        return !!C && C.writable !== !1 && !C.destroyed && !C.errored && !C.ending && !C.ended;
      },
      set(C) {
        this._writableState && (this._writableState.writable = !!C);
      }
    },
    writableFinished: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.finished : !1;
      }
    },
    writableObjectMode: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.objectMode : !1;
      }
    },
    writableBuffer: {
      __proto__: null,
      get() {
        return this._writableState && this._writableState.getBuffer();
      }
    },
    writableEnded: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.ending : !1;
      }
    },
    writableNeedDrain: {
      __proto__: null,
      get() {
        const C = this._writableState;
        return C ? !C.destroyed && !C.ending && C.needDrain : !1;
      }
    },
    writableHighWaterMark: {
      __proto__: null,
      get() {
        return this._writableState && this._writableState.highWaterMark;
      }
    },
    writableCorked: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.corked : 0;
      }
    },
    writableLength: {
      __proto__: null,
      get() {
        return this._writableState && this._writableState.length;
      }
    },
    errored: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._writableState ? this._writableState.errored : null;
      }
    },
    writableAborted: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return !!(this._writableState.writable !== !1 && (this._writableState.destroyed || this._writableState.errored) && !this._writableState.finished);
      }
    }
  });
  const ue = N.destroy;
  fe.prototype.destroy = function(C, P) {
    const W = this._writableState;
    return !W.destroyed && (W.bufferedIndex < W.buffered.length || W[Z].length) && i.nextTick(Q, W), ue.call(this, C, P), this;
  }, fe.prototype._undestroy = N.undestroy, fe.prototype._destroy = function(C, P) {
    P(C);
  }, fe.prototype[h.captureRejectionSymbol] = function(C) {
    this.destroy(C);
  };
  let ge;
  function be() {
    return ge === void 0 && (ge = {}), ge;
  }
  return fe.fromWeb = function(C, P) {
    return be().newStreamWritableFromWritableStream(C, P);
  }, fe.toWeb = function(C) {
    return be().newWritableStreamFromStreamWritable(C);
  }, Br;
}
var Mr, Qi;
function js() {
  if (Qi) return Mr;
  Qi = 1;
  const i = ft(), e = Ke(), {
    isReadable: t,
    isWritable: r,
    isIterable: s,
    isNodeStream: o,
    isReadableNodeStream: f,
    isWritableNodeStream: l,
    isDuplexNodeStream: b,
    isReadableStream: u,
    isWritableStream: h
  } = Ye(), d = rt(), {
    AbortError: F,
    codes: { ERR_INVALID_ARG_TYPE: N, ERR_INVALID_RETURN_VALUE: w }
  } = qe(), { destroyer: A } = St(), x = Xe(), p = gr(), S = fi(), { createDeferredPromise: m } = We(), D = Bn(), R = globalThis.Blob || e.Blob, U = typeof R < "u" ? function($) {
    return $ instanceof R;
  } : function($) {
    return !1;
  }, k = globalThis.AbortController || Vt().AbortController, { FunctionPrototypeCall: q } = Ce();
  class oe extends x {
    constructor($) {
      super($), ($ == null ? void 0 : $.readable) === !1 && (this._readableState.readable = !1, this._readableState.ended = !0, this._readableState.endEmitted = !0), ($ == null ? void 0 : $.writable) === !1 && (this._writableState.writable = !1, this._writableState.ending = !0, this._writableState.ended = !0, this._writableState.finished = !0);
    }
  }
  Mr = function Z($, ae) {
    if (b($))
      return $;
    if (f($))
      return O({
        readable: $
      });
    if (l($))
      return O({
        writable: $
      });
    if (o($))
      return O({
        writable: !1,
        readable: !1
      });
    if (u($))
      return O({
        readable: p.fromWeb($)
      });
    if (h($))
      return O({
        writable: S.fromWeb($)
      });
    if (typeof $ == "function") {
      const { value: le, write: we, final: z, destroy: he } = L($);
      if (s(le))
        return D(oe, le, {
          // TODO (ronag): highWaterMark?
          objectMode: !0,
          write: we,
          final: z,
          destroy: he
        });
      const T = le == null ? void 0 : le.then;
      if (typeof T == "function") {
        let G;
        const re = q(
          T,
          le,
          (Q) => {
            if (Q != null)
              throw new w("nully", "body", Q);
          },
          (Q) => {
            A(G, Q);
          }
        );
        return G = new oe({
          // TODO (ronag): highWaterMark?
          objectMode: !0,
          readable: !1,
          write: we,
          final(Q) {
            z(async () => {
              try {
                await re, i.nextTick(Q, null);
              } catch (ce) {
                i.nextTick(Q, ce);
              }
            });
          },
          destroy: he
        });
      }
      throw new w("Iterable, AsyncIterable or AsyncFunction", ae, le);
    }
    if (U($))
      return Z($.arrayBuffer());
    if (s($))
      return D(oe, $, {
        // TODO (ronag): highWaterMark?
        objectMode: !0,
        writable: !1
      });
    if (u($ == null ? void 0 : $.readable) && h($ == null ? void 0 : $.writable))
      return oe.fromWeb($);
    if (typeof ($ == null ? void 0 : $.writable) == "object" || typeof ($ == null ? void 0 : $.readable) == "object") {
      const le = $ != null && $.readable ? f($ == null ? void 0 : $.readable) ? $ == null ? void 0 : $.readable : Z($.readable) : void 0, we = $ != null && $.writable ? l($ == null ? void 0 : $.writable) ? $ == null ? void 0 : $.writable : Z($.writable) : void 0;
      return O({
        readable: le,
        writable: we
      });
    }
    const fe = $ == null ? void 0 : $.then;
    if (typeof fe == "function") {
      let le;
      return q(
        fe,
        $,
        (we) => {
          we != null && le.push(we), le.push(null);
        },
        (we) => {
          A(le, we);
        }
      ), le = new oe({
        objectMode: !0,
        writable: !1,
        read() {
        }
      });
    }
    throw new N(
      ae,
      [
        "Blob",
        "ReadableStream",
        "WritableStream",
        "Stream",
        "Iterable",
        "AsyncIterable",
        "Function",
        "{ readable, writable } pair",
        "Promise"
      ],
      $
    );
  };
  function L(Z) {
    let { promise: $, resolve: ae } = m();
    const fe = new k(), le = fe.signal;
    return {
      value: Z(
        (async function* () {
          for (; ; ) {
            const z = $;
            $ = null;
            const { chunk: he, done: T, cb: G } = await z;
            if (i.nextTick(G), T) return;
            if (le.aborted)
              throw new F(void 0, {
                cause: le.reason
              });
            ({ promise: $, resolve: ae } = m()), yield he;
          }
        })(),
        {
          signal: le
        }
      ),
      write(z, he, T) {
        const G = ae;
        ae = null, G({
          chunk: z,
          done: !1,
          cb: T
        });
      },
      final(z) {
        const he = ae;
        ae = null, he({
          done: !0,
          cb: z
        });
      },
      destroy(z, he) {
        fe.abort(), he(z);
      }
    };
  }
  function O(Z) {
    const $ = Z.readable && typeof Z.readable.read != "function" ? p.wrap(Z.readable) : Z.readable, ae = Z.writable;
    let fe = !!t($), le = !!r(ae), we, z, he, T, G;
    function re(Q) {
      const ce = T;
      T = null, ce ? ce(Q) : Q && G.destroy(Q);
    }
    return G = new oe({
      // TODO (ronag): highWaterMark?
      readableObjectMode: !!($ != null && $.readableObjectMode),
      writableObjectMode: !!(ae != null && ae.writableObjectMode),
      readable: fe,
      writable: le
    }), le && (d(ae, (Q) => {
      le = !1, Q && A($, Q), re(Q);
    }), G._write = function(Q, ce, _e) {
      ae.write(Q, ce) ? _e() : we = _e;
    }, G._final = function(Q) {
      ae.end(), z = Q;
    }, ae.on("drain", function() {
      if (we) {
        const Q = we;
        we = null, Q();
      }
    }), ae.on("finish", function() {
      if (z) {
        const Q = z;
        z = null, Q();
      }
    })), fe && (d($, (Q) => {
      fe = !1, Q && A($, Q), re(Q);
    }), $.on("readable", function() {
      if (he) {
        const Q = he;
        he = null, Q();
      }
    }), $.on("end", function() {
      G.push(null);
    }), G._read = function() {
      for (; ; ) {
        const Q = $.read();
        if (Q === null) {
          he = G._read;
          return;
        }
        if (!G.push(Q))
          return;
      }
    }), G._destroy = function(Q, ce) {
      !Q && T !== null && (Q = new F()), he = null, we = null, z = null, T === null ? ce(Q) : (T = ce, A(ae, Q), A($, Q));
    }, G;
  }
  return Mr;
}
var kr, zi;
function Xe() {
  if (zi) return kr;
  zi = 1;
  const {
    ObjectDefineProperties: i,
    ObjectGetOwnPropertyDescriptor: e,
    ObjectKeys: t,
    ObjectSetPrototypeOf: r
  } = Ce();
  kr = f;
  const s = gr(), o = fi();
  r(f.prototype, s.prototype), r(f, s);
  {
    const h = t(o.prototype);
    for (let d = 0; d < h.length; d++) {
      const F = h[d];
      f.prototype[F] || (f.prototype[F] = o.prototype[F]);
    }
  }
  function f(h) {
    if (!(this instanceof f)) return new f(h);
    s.call(this, h), o.call(this, h), h ? (this.allowHalfOpen = h.allowHalfOpen !== !1, h.readable === !1 && (this._readableState.readable = !1, this._readableState.ended = !0, this._readableState.endEmitted = !0), h.writable === !1 && (this._writableState.writable = !1, this._writableState.ending = !0, this._writableState.ended = !0, this._writableState.finished = !0)) : this.allowHalfOpen = !0;
  }
  i(f.prototype, {
    writable: {
      __proto__: null,
      ...e(o.prototype, "writable")
    },
    writableHighWaterMark: {
      __proto__: null,
      ...e(o.prototype, "writableHighWaterMark")
    },
    writableObjectMode: {
      __proto__: null,
      ...e(o.prototype, "writableObjectMode")
    },
    writableBuffer: {
      __proto__: null,
      ...e(o.prototype, "writableBuffer")
    },
    writableLength: {
      __proto__: null,
      ...e(o.prototype, "writableLength")
    },
    writableFinished: {
      __proto__: null,
      ...e(o.prototype, "writableFinished")
    },
    writableCorked: {
      __proto__: null,
      ...e(o.prototype, "writableCorked")
    },
    writableEnded: {
      __proto__: null,
      ...e(o.prototype, "writableEnded")
    },
    writableNeedDrain: {
      __proto__: null,
      ...e(o.prototype, "writableNeedDrain")
    },
    destroyed: {
      __proto__: null,
      get() {
        return this._readableState === void 0 || this._writableState === void 0 ? !1 : this._readableState.destroyed && this._writableState.destroyed;
      },
      set(h) {
        this._readableState && this._writableState && (this._readableState.destroyed = h, this._writableState.destroyed = h);
      }
    }
  });
  let l;
  function b() {
    return l === void 0 && (l = {}), l;
  }
  f.fromWeb = function(h, d) {
    return b().newStreamDuplexFromReadableWritablePair(h, d);
  }, f.toWeb = function(h) {
    return b().newReadableWritablePairFromDuplex(h);
  };
  let u;
  return f.from = function(h) {
    return u || (u = js()), u(h, "body");
  }, kr;
}
var Ur, Xi;
function Mn() {
  if (Xi) return Ur;
  Xi = 1;
  const { ObjectSetPrototypeOf: i, Symbol: e } = Ce();
  Ur = f;
  const { ERR_METHOD_NOT_IMPLEMENTED: t } = qe().codes, r = Xe(), { getHighWaterMark: s } = br();
  i(f.prototype, r.prototype), i(f, r);
  const o = e("kCallback");
  function f(u) {
    if (!(this instanceof f)) return new f(u);
    const h = u ? s(this, u, "readableHighWaterMark", !0) : null;
    h === 0 && (u = {
      ...u,
      highWaterMark: null,
      readableHighWaterMark: h,
      // TODO (ronag): 0 is not optimal since we have
      // a "bug" where we check needDrain before calling _write and not after.
      // Refs: https://github.com/nodejs/node/pull/32887
      // Refs: https://github.com/nodejs/node/pull/35941
      writableHighWaterMark: u.writableHighWaterMark || 0
    }), r.call(this, u), this._readableState.sync = !1, this[o] = null, u && (typeof u.transform == "function" && (this._transform = u.transform), typeof u.flush == "function" && (this._flush = u.flush)), this.on("prefinish", b);
  }
  function l(u) {
    typeof this._flush == "function" && !this.destroyed ? this._flush((h, d) => {
      if (h) {
        u ? u(h) : this.destroy(h);
        return;
      }
      d != null && this.push(d), this.push(null), u && u();
    }) : (this.push(null), u && u());
  }
  function b() {
    this._final !== l && l.call(this);
  }
  return f.prototype._final = l, f.prototype._transform = function(u, h, d) {
    throw new t("_transform()");
  }, f.prototype._write = function(u, h, d) {
    const F = this._readableState, N = this._writableState, w = F.length;
    this._transform(u, h, (A, x) => {
      if (A) {
        d(A);
        return;
      }
      x != null && this.push(x), N.ended || // Backwards compat.
      w === F.length || // Backwards compat.
      F.length < F.highWaterMark ? d() : this[o] = d;
    });
  }, f.prototype._read = function() {
    if (this[o]) {
      const u = this[o];
      this[o] = null, u();
    }
  }, Ur;
}
var qr, Ki;
function kn() {
  if (Ki) return qr;
  Ki = 1;
  const { ObjectSetPrototypeOf: i } = Ce();
  qr = t;
  const e = Mn();
  i(t.prototype, e.prototype), i(t, e);
  function t(r) {
    if (!(this instanceof t)) return new t(r);
    e.call(this, r);
  }
  return t.prototype._transform = function(r, s, o) {
    o(null, r);
  }, qr;
}
var Wr, Yi;
function ci() {
  if (Yi) return Wr;
  Yi = 1;
  const i = ft(), { ArrayIsArray: e, Promise: t, SymbolAsyncIterator: r, SymbolDispose: s } = Ce(), o = rt(), { once: f } = We(), l = St(), b = Xe(), {
    aggregateTwoErrors: u,
    codes: {
      ERR_INVALID_ARG_TYPE: h,
      ERR_INVALID_RETURN_VALUE: d,
      ERR_MISSING_ARGS: F,
      ERR_STREAM_DESTROYED: N,
      ERR_STREAM_PREMATURE_CLOSE: w
    },
    AbortError: A
  } = qe(), { validateFunction: x, validateAbortSignal: p } = Qt(), {
    isIterable: S,
    isReadable: m,
    isReadableNodeStream: D,
    isNodeStream: R,
    isTransformStream: U,
    isWebStream: k,
    isReadableStream: q,
    isReadableFinished: oe
  } = Ye(), L = globalThis.AbortController || Vt().AbortController;
  let O, Z, $;
  function ae(Q, ce, _e) {
    let Ee = !1;
    Q.on("close", () => {
      Ee = !0;
    });
    const ye = o(
      Q,
      {
        readable: ce,
        writable: _e
      },
      (H) => {
        Ee = !H;
      }
    );
    return {
      destroy: (H) => {
        Ee || (Ee = !0, l.destroyer(Q, H || new N("pipe")));
      },
      cleanup: ye
    };
  }
  function fe(Q) {
    return x(Q[Q.length - 1], "streams[stream.length - 1]"), Q.pop();
  }
  function le(Q) {
    if (S(Q))
      return Q;
    if (D(Q))
      return we(Q);
    throw new h("val", ["Readable", "Iterable", "AsyncIterable"], Q);
  }
  async function* we(Q) {
    Z || (Z = gr()), yield* Z.prototype[r].call(Q);
  }
  async function z(Q, ce, _e, { end: Ee }) {
    let ye, H = null;
    const X = (be) => {
      if (be && (ye = be), H) {
        const C = H;
        H = null, C();
      }
    }, ue = () => new t((be, C) => {
      ye ? C(ye) : H = () => {
        ye ? C(ye) : be();
      };
    });
    ce.on("drain", X);
    const ge = o(
      ce,
      {
        readable: !1
      },
      X
    );
    try {
      ce.writableNeedDrain && await ue();
      for await (const be of Q)
        ce.write(be) || await ue();
      Ee && (ce.end(), await ue()), _e();
    } catch (be) {
      _e(ye !== be ? u(ye, be) : be);
    } finally {
      ge(), ce.off("drain", X);
    }
  }
  async function he(Q, ce, _e, { end: Ee }) {
    U(ce) && (ce = ce.writable);
    const ye = ce.getWriter();
    try {
      for await (const H of Q)
        await ye.ready, ye.write(H).catch(() => {
        });
      await ye.ready, Ee && await ye.close(), _e();
    } catch (H) {
      try {
        await ye.abort(H), _e(H);
      } catch (X) {
        _e(X);
      }
    }
  }
  function T(...Q) {
    return G(Q, f(fe(Q)));
  }
  function G(Q, ce, _e) {
    if (Q.length === 1 && e(Q[0]) && (Q = Q[0]), Q.length < 2)
      throw new F("streams");
    const Ee = new L(), ye = Ee.signal, H = _e == null ? void 0 : _e.signal, X = [];
    p(H, "options.signal");
    function ue() {
      ie(new A());
    }
    $ = $ || We().addAbortListener;
    let ge;
    H && (ge = $(H, ue));
    let be, C;
    const P = [];
    let W = 0;
    function J(ee) {
      ie(ee, --W === 0);
    }
    function ie(ee, V) {
      var Se;
      if (ee && (!be || be.code === "ERR_STREAM_PREMATURE_CLOSE") && (be = ee), !(!be && !V)) {
        for (; P.length; )
          P.shift()(be);
        (Se = ge) === null || Se === void 0 || Se[s](), Ee.abort(), V && (be || X.forEach((je) => je()), i.nextTick(ce, be, C));
      }
    }
    let te;
    for (let ee = 0; ee < Q.length; ee++) {
      const V = Q[ee], Se = ee < Q.length - 1, je = ee > 0, xe = Se || (_e == null ? void 0 : _e.end) !== !1, Oe = ee === Q.length - 1;
      if (R(V)) {
        let c = function(n) {
          n && n.name !== "AbortError" && n.code !== "ERR_STREAM_PREMATURE_CLOSE" && J(n);
        };
        if (xe) {
          const { destroy: n, cleanup: a } = ae(V, Se, je);
          P.push(n), m(V) && Oe && X.push(a);
        }
        V.on("error", c), m(V) && Oe && X.push(() => {
          V.removeListener("error", c);
        });
      }
      if (ee === 0)
        if (typeof V == "function") {
          if (te = V({
            signal: ye
          }), !S(te))
            throw new d("Iterable, AsyncIterable or Stream", "source", te);
        } else S(V) || D(V) || U(V) ? te = V : te = b.from(V);
      else if (typeof V == "function") {
        if (U(te)) {
          var v;
          te = le((v = te) === null || v === void 0 ? void 0 : v.readable);
        } else
          te = le(te);
        if (te = V(te, {
          signal: ye
        }), Se) {
          if (!S(te, !0))
            throw new d("AsyncIterable", `transform[${ee - 1}]`, te);
        } else {
          var Y;
          O || (O = kn());
          const c = new O({
            objectMode: !0
          }), n = (Y = te) === null || Y === void 0 ? void 0 : Y.then;
          if (typeof n == "function")
            W++, n.call(
              te,
              (I) => {
                C = I, I != null && c.write(I), xe && c.end(), i.nextTick(J);
              },
              (I) => {
                c.destroy(I), i.nextTick(J, I);
              }
            );
          else if (S(te, !0))
            W++, z(te, c, J, {
              end: xe
            });
          else if (q(te) || U(te)) {
            const I = te.readable || te;
            W++, z(I, c, J, {
              end: xe
            });
          } else
            throw new d("AsyncIterable or Promise", "destination", te);
          te = c;
          const { destroy: a, cleanup: g } = ae(te, !1, !0);
          P.push(a), Oe && X.push(g);
        }
      } else if (R(V)) {
        if (D(te)) {
          W += 2;
          const c = re(te, V, J, {
            end: xe
          });
          m(V) && Oe && X.push(c);
        } else if (U(te) || q(te)) {
          const c = te.readable || te;
          W++, z(c, V, J, {
            end: xe
          });
        } else if (S(te))
          W++, z(te, V, J, {
            end: xe
          });
        else
          throw new h(
            "val",
            ["Readable", "Iterable", "AsyncIterable", "ReadableStream", "TransformStream"],
            te
          );
        te = V;
      } else if (k(V)) {
        if (D(te))
          W++, he(le(te), V, J, {
            end: xe
          });
        else if (q(te) || S(te))
          W++, he(te, V, J, {
            end: xe
          });
        else if (U(te))
          W++, he(te.readable, V, J, {
            end: xe
          });
        else
          throw new h(
            "val",
            ["Readable", "Iterable", "AsyncIterable", "ReadableStream", "TransformStream"],
            te
          );
        te = V;
      } else
        te = b.from(V);
    }
    return (ye != null && ye.aborted || H != null && H.aborted) && i.nextTick(ue), te;
  }
  function re(Q, ce, _e, { end: Ee }) {
    let ye = !1;
    if (ce.on("close", () => {
      ye || _e(new w());
    }), Q.pipe(ce, {
      end: !1
    }), Ee) {
      let H = function() {
        ye = !0, ce.end();
      };
      oe(Q) ? i.nextTick(H) : Q.once("end", H);
    } else
      _e();
    return o(
      Q,
      {
        readable: !0,
        writable: !1
      },
      (H) => {
        const X = Q._readableState;
        H && H.code === "ERR_STREAM_PREMATURE_CLOSE" && X && X.ended && !X.errored && !X.errorEmitted ? Q.once("end", _e).once("error", _e) : _e(H);
      }
    ), o(
      ce,
      {
        readable: !1,
        writable: !0
      },
      _e
    );
  }
  return Wr = {
    pipelineImpl: G,
    pipeline: T
  }, Wr;
}
var Gr, Zi;
function Un() {
  if (Zi) return Gr;
  Zi = 1;
  const { pipeline: i } = ci(), e = Xe(), { destroyer: t } = St(), {
    isNodeStream: r,
    isReadable: s,
    isWritable: o,
    isWebStream: f,
    isTransformStream: l,
    isWritableStream: b,
    isReadableStream: u
  } = Ye(), {
    AbortError: h,
    codes: { ERR_INVALID_ARG_VALUE: d, ERR_MISSING_ARGS: F }
  } = qe(), N = rt();
  return Gr = function(...A) {
    if (A.length === 0)
      throw new F("streams");
    if (A.length === 1)
      return e.from(A[0]);
    const x = [...A];
    if (typeof A[0] == "function" && (A[0] = e.from(A[0])), typeof A[A.length - 1] == "function") {
      const O = A.length - 1;
      A[O] = e.from(A[O]);
    }
    for (let O = 0; O < A.length; ++O)
      if (!(!r(A[O]) && !f(A[O]))) {
        if (O < A.length - 1 && !(s(A[O]) || u(A[O]) || l(A[O])))
          throw new d(`streams[${O}]`, x[O], "must be readable");
        if (O > 0 && !(o(A[O]) || b(A[O]) || l(A[O])))
          throw new d(`streams[${O}]`, x[O], "must be writable");
      }
    let p, S, m, D, R;
    function U(O) {
      const Z = D;
      D = null, Z ? Z(O) : O ? R.destroy(O) : !L && !oe && R.destroy();
    }
    const k = A[0], q = i(A, U), oe = !!(o(k) || b(k) || l(k)), L = !!(s(q) || u(q) || l(q));
    if (R = new e({
      // TODO (ronag): highWaterMark?
      writableObjectMode: !!(k != null && k.writableObjectMode),
      readableObjectMode: !!(q != null && q.readableObjectMode),
      writable: oe,
      readable: L
    }), oe) {
      if (r(k))
        R._write = function(Z, $, ae) {
          k.write(Z, $) ? ae() : p = ae;
        }, R._final = function(Z) {
          k.end(), S = Z;
        }, k.on("drain", function() {
          if (p) {
            const Z = p;
            p = null, Z();
          }
        });
      else if (f(k)) {
        const $ = (l(k) ? k.writable : k).getWriter();
        R._write = async function(ae, fe, le) {
          try {
            await $.ready, $.write(ae).catch(() => {
            }), le();
          } catch (we) {
            le(we);
          }
        }, R._final = async function(ae) {
          try {
            await $.ready, $.close().catch(() => {
            }), S = ae;
          } catch (fe) {
            ae(fe);
          }
        };
      }
      const O = l(q) ? q.readable : q;
      N(O, () => {
        if (S) {
          const Z = S;
          S = null, Z();
        }
      });
    }
    if (L) {
      if (r(q))
        q.on("readable", function() {
          if (m) {
            const O = m;
            m = null, O();
          }
        }), q.on("end", function() {
          R.push(null);
        }), R._read = function() {
          for (; ; ) {
            const O = q.read();
            if (O === null) {
              m = R._read;
              return;
            }
            if (!R.push(O))
              return;
          }
        };
      else if (f(q)) {
        const Z = (l(q) ? q.readable : q).getReader();
        R._read = async function() {
          for (; ; )
            try {
              const { value: $, done: ae } = await Z.read();
              if (!R.push($))
                return;
              if (ae) {
                R.push(null);
                return;
              }
            } catch {
              return;
            }
        };
      }
    }
    return R._destroy = function(O, Z) {
      !O && D !== null && (O = new h()), m = null, p = null, S = null, D === null ? Z(O) : (D = Z, r(q) && t(q, O));
    }, R;
  }, Gr;
}
var Ji;
function $s() {
  if (Ji) return rr;
  Ji = 1;
  const i = globalThis.AbortController || Vt().AbortController, {
    codes: { ERR_INVALID_ARG_VALUE: e, ERR_INVALID_ARG_TYPE: t, ERR_MISSING_ARGS: r, ERR_OUT_OF_RANGE: s },
    AbortError: o
  } = qe(), { validateAbortSignal: f, validateInteger: l, validateObject: b } = Qt(), u = Ce().Symbol("kWeak"), h = Ce().Symbol("kResistStopPropagation"), { finished: d } = rt(), F = Un(), { addAbortSignalNoValidate: N } = _r(), { isWritable: w, isNodeStream: A } = Ye(), { deprecate: x } = We(), {
    ArrayPrototypePush: p,
    Boolean: S,
    MathFloor: m,
    Number: D,
    NumberIsNaN: R,
    Promise: U,
    PromiseReject: k,
    PromiseResolve: q,
    PromisePrototypeThen: oe,
    Symbol: L
  } = Ce(), O = L("kEmpty"), Z = L("kEof");
  function $(H, X) {
    if (X != null && b(X, "options"), (X == null ? void 0 : X.signal) != null && f(X.signal, "options.signal"), A(H) && !w(H))
      throw new e("stream", H, "must be writable");
    const ue = F(this, H);
    return X != null && X.signal && N(X.signal, ue), ue;
  }
  function ae(H, X) {
    if (typeof H != "function")
      throw new t("fn", ["Function", "AsyncFunction"], H);
    X != null && b(X, "options"), (X == null ? void 0 : X.signal) != null && f(X.signal, "options.signal");
    let ue = 1;
    (X == null ? void 0 : X.concurrency) != null && (ue = m(X.concurrency));
    let ge = ue - 1;
    return (X == null ? void 0 : X.highWaterMark) != null && (ge = m(X.highWaterMark)), l(ue, "options.concurrency", 1), l(ge, "options.highWaterMark", 0), ge += ue, (async function* () {
      const C = We().AbortSignalAny(
        [X == null ? void 0 : X.signal].filter(S)
      ), P = this, W = [], J = {
        signal: C
      };
      let ie, te, v = !1, Y = 0;
      function ee() {
        v = !0, V();
      }
      function V() {
        Y -= 1, Se();
      }
      function Se() {
        te && !v && Y < ue && W.length < ge && (te(), te = null);
      }
      async function je() {
        try {
          for await (let xe of P) {
            if (v)
              return;
            if (C.aborted)
              throw new o();
            try {
              if (xe = H(xe, J), xe === O)
                continue;
              xe = q(xe);
            } catch (Oe) {
              xe = k(Oe);
            }
            Y += 1, oe(xe, V, ee), W.push(xe), ie && (ie(), ie = null), !v && (W.length >= ge || Y >= ue) && await new U((Oe) => {
              te = Oe;
            });
          }
          W.push(Z);
        } catch (xe) {
          const Oe = k(xe);
          oe(Oe, V, ee), W.push(Oe);
        } finally {
          v = !0, ie && (ie(), ie = null);
        }
      }
      je();
      try {
        for (; ; ) {
          for (; W.length > 0; ) {
            const xe = await W[0];
            if (xe === Z)
              return;
            if (C.aborted)
              throw new o();
            xe !== O && (yield xe), W.shift(), Se();
          }
          await new U((xe) => {
            ie = xe;
          });
        }
      } finally {
        v = !0, te && (te(), te = null);
      }
    }).call(this);
  }
  function fe(H = void 0) {
    return H != null && b(H, "options"), (H == null ? void 0 : H.signal) != null && f(H.signal, "options.signal"), (async function* () {
      let ue = 0;
      for await (const be of this) {
        var ge;
        if (H != null && (ge = H.signal) !== null && ge !== void 0 && ge.aborted)
          throw new o({
            cause: H.signal.reason
          });
        yield [ue++, be];
      }
    }).call(this);
  }
  async function le(H, X = void 0) {
    for await (const ue of T.call(this, H, X))
      return !0;
    return !1;
  }
  async function we(H, X = void 0) {
    if (typeof H != "function")
      throw new t("fn", ["Function", "AsyncFunction"], H);
    return !await le.call(
      this,
      async (...ue) => !await H(...ue),
      X
    );
  }
  async function z(H, X) {
    for await (const ue of T.call(this, H, X))
      return ue;
  }
  async function he(H, X) {
    if (typeof H != "function")
      throw new t("fn", ["Function", "AsyncFunction"], H);
    async function ue(ge, be) {
      return await H(ge, be), O;
    }
    for await (const ge of ae.call(this, ue, X)) ;
  }
  function T(H, X) {
    if (typeof H != "function")
      throw new t("fn", ["Function", "AsyncFunction"], H);
    async function ue(ge, be) {
      return await H(ge, be) ? ge : O;
    }
    return ae.call(this, ue, X);
  }
  class G extends r {
    constructor() {
      super("reduce"), this.message = "Reduce of an empty stream requires an initial value";
    }
  }
  async function re(H, X, ue) {
    var ge;
    if (typeof H != "function")
      throw new t("reducer", ["Function", "AsyncFunction"], H);
    ue != null && b(ue, "options"), (ue == null ? void 0 : ue.signal) != null && f(ue.signal, "options.signal");
    let be = arguments.length > 1;
    if (ue != null && (ge = ue.signal) !== null && ge !== void 0 && ge.aborted) {
      const ie = new o(void 0, {
        cause: ue.signal.reason
      });
      throw this.once("error", () => {
      }), await d(this.destroy(ie)), ie;
    }
    const C = new i(), P = C.signal;
    if (ue != null && ue.signal) {
      const ie = {
        once: !0,
        [u]: this,
        [h]: !0
      };
      ue.signal.addEventListener("abort", () => C.abort(), ie);
    }
    let W = !1;
    try {
      for await (const ie of this) {
        var J;
        if (W = !0, ue != null && (J = ue.signal) !== null && J !== void 0 && J.aborted)
          throw new o();
        be ? X = await H(X, ie, {
          signal: P
        }) : (X = ie, be = !0);
      }
      if (!W && !be)
        throw new G();
    } finally {
      C.abort();
    }
    return X;
  }
  async function Q(H) {
    H != null && b(H, "options"), (H == null ? void 0 : H.signal) != null && f(H.signal, "options.signal");
    const X = [];
    for await (const ge of this) {
      var ue;
      if (H != null && (ue = H.signal) !== null && ue !== void 0 && ue.aborted)
        throw new o(void 0, {
          cause: H.signal.reason
        });
      p(X, ge);
    }
    return X;
  }
  function ce(H, X) {
    const ue = ae.call(this, H, X);
    return (async function* () {
      for await (const be of ue)
        yield* be;
    }).call(this);
  }
  function _e(H) {
    if (H = D(H), R(H))
      return 0;
    if (H < 0)
      throw new s("number", ">= 0", H);
    return H;
  }
  function Ee(H, X = void 0) {
    return X != null && b(X, "options"), (X == null ? void 0 : X.signal) != null && f(X.signal, "options.signal"), H = _e(H), (async function* () {
      var ge;
      if (X != null && (ge = X.signal) !== null && ge !== void 0 && ge.aborted)
        throw new o();
      for await (const C of this) {
        var be;
        if (X != null && (be = X.signal) !== null && be !== void 0 && be.aborted)
          throw new o();
        H-- <= 0 && (yield C);
      }
    }).call(this);
  }
  function ye(H, X = void 0) {
    return X != null && b(X, "options"), (X == null ? void 0 : X.signal) != null && f(X.signal, "options.signal"), H = _e(H), (async function* () {
      var ge;
      if (X != null && (ge = X.signal) !== null && ge !== void 0 && ge.aborted)
        throw new o();
      for await (const C of this) {
        var be;
        if (X != null && (be = X.signal) !== null && be !== void 0 && be.aborted)
          throw new o();
        if (H-- > 0 && (yield C), H <= 0)
          return;
      }
    }).call(this);
  }
  return rr.streamReturningOperators = {
    asIndexedPairs: x(fe, "readable.asIndexedPairs will be removed in a future version."),
    drop: Ee,
    filter: T,
    flatMap: ce,
    map: ae,
    take: ye,
    compose: $
  }, rr.promiseReturningOperators = {
    every: we,
    forEach: he,
    reduce: re,
    toArray: Q,
    some: le,
    find: z
  }, rr;
}
var Hr, en;
function qn() {
  if (en) return Hr;
  en = 1;
  const { ArrayPrototypePop: i, Promise: e } = Ce(), { isIterable: t, isNodeStream: r, isWebStream: s } = Ye(), { pipelineImpl: o } = ci(), { finished: f } = rt();
  Wn();
  function l(...b) {
    return new e((u, h) => {
      let d, F;
      const N = b[b.length - 1];
      if (N && typeof N == "object" && !r(N) && !t(N) && !s(N)) {
        const w = i(b);
        d = w.signal, F = w.end;
      }
      o(
        b,
        (w, A) => {
          w ? h(w) : u(A);
        },
        {
          signal: d,
          end: F
        }
      );
    });
  }
  return Hr = {
    finished: f,
    pipeline: l
  }, Hr;
}
var tn;
function Wn() {
  if (tn) return xr.exports;
  tn = 1;
  const { Buffer: i } = Ke(), { ObjectDefineProperty: e, ObjectKeys: t, ReflectApply: r } = Ce(), {
    promisify: { custom: s }
  } = We(), { streamReturningOperators: o, promiseReturningOperators: f } = $s(), {
    codes: { ERR_ILLEGAL_CONSTRUCTOR: l }
  } = qe(), b = Un(), { setDefaultHighWaterMark: u, getDefaultHighWaterMark: h } = br(), { pipeline: d } = ci(), { destroyer: F } = St(), N = rt(), w = qn(), A = Ye(), x = xr.exports = ui().Stream;
  x.isDestroyed = A.isDestroyed, x.isDisturbed = A.isDisturbed, x.isErrored = A.isErrored, x.isReadable = A.isReadable, x.isWritable = A.isWritable, x.Readable = gr();
  for (const S of t(o)) {
    let D = function(...R) {
      if (new.target)
        throw l();
      return x.Readable.from(r(m, this, R));
    };
    const m = o[S];
    e(D, "name", {
      __proto__: null,
      value: m.name
    }), e(D, "length", {
      __proto__: null,
      value: m.length
    }), e(x.Readable.prototype, S, {
      __proto__: null,
      value: D,
      enumerable: !1,
      configurable: !0,
      writable: !0
    });
  }
  for (const S of t(f)) {
    let D = function(...R) {
      if (new.target)
        throw l();
      return r(m, this, R);
    };
    const m = f[S];
    e(D, "name", {
      __proto__: null,
      value: m.name
    }), e(D, "length", {
      __proto__: null,
      value: m.length
    }), e(x.Readable.prototype, S, {
      __proto__: null,
      value: D,
      enumerable: !1,
      configurable: !0,
      writable: !0
    });
  }
  x.Writable = fi(), x.Duplex = Xe(), x.Transform = Mn(), x.PassThrough = kn(), x.pipeline = d;
  const { addAbortSignal: p } = _r();
  return x.addAbortSignal = p, x.finished = N, x.destroy = F, x.compose = b, x.setDefaultHighWaterMark = u, x.getDefaultHighWaterMark = h, e(x, "promises", {
    __proto__: null,
    configurable: !0,
    enumerable: !0,
    get() {
      return w;
    }
  }), e(d, s, {
    __proto__: null,
    enumerable: !0,
    get() {
      return w.pipeline;
    }
  }), e(N, s, {
    __proto__: null,
    enumerable: !0,
    get() {
      return w.finished;
    }
  }), x.Stream = x, x._isUint8Array = function(m) {
    return m instanceof Uint8Array;
  }, x._uint8ArrayToBuffer = function(m) {
    return i.from(m.buffer, m.byteOffset, m.byteLength);
  }, xr.exports;
}
var rn;
function Gn() {
  return rn || (rn = 1, (function(i) {
    const e = Wn(), t = qn(), r = e.Readable.destroy;
    i.exports = e.Readable, i.exports._uint8ArrayToBuffer = e._uint8ArrayToBuffer, i.exports._isUint8Array = e._isUint8Array, i.exports.isDisturbed = e.isDisturbed, i.exports.isErrored = e.isErrored, i.exports.isReadable = e.isReadable, i.exports.Readable = e.Readable, i.exports.Writable = e.Writable, i.exports.Duplex = e.Duplex, i.exports.Transform = e.Transform, i.exports.PassThrough = e.PassThrough, i.exports.addAbortSignal = e.addAbortSignal, i.exports.finished = e.finished, i.exports.destroy = e.destroy, i.exports.destroy = r, i.exports.pipeline = e.pipeline, i.exports.compose = e.compose, Object.defineProperty(e, "promises", {
      configurable: !0,
      enumerable: !0,
      get() {
        return t;
      }
    }), i.exports.Stream = e.Stream, i.exports.default = i.exports;
  })(mr)), mr.exports;
}
var Hn = Gn();
const Vr = Symbol("iter");
function Ht(i, e, t = 4) {
  if (t === 0)
    return Object.assign(i, e);
  for (const r in e)
    i[r] = Ht(i[r] || /* @__PURE__ */ Object.create(null), e[r], t - 1);
  return i;
}
function Vn(i, e, t = 4) {
  let r = !1;
  for (const s in i)
    if (s in e) {
      const o = t === 0 ? null : Vn(i[s], e[s], t - 1);
      if (o !== !1)
        r = r || /* @__PURE__ */ Object.create(null), r[s] = o;
      else if (t === 3)
        return !1;
    }
  return r;
}
function Qn(i, e, t = 4) {
  let r = !1;
  for (const s in i)
    if (!(s in e))
      r = r || /* @__PURE__ */ Object.create(null), r[s] = t === 0 ? null : Ht({}, i[s], t - 1);
    else if (t !== 0) {
      const o = Qn(i[s], e[s], t - 1);
      if (o !== !1)
        r = r || /* @__PURE__ */ Object.create(null), r[s] = o;
      else if (t === 3)
        return !1;
    }
  return r;
}
class Os {
  constructor(e = {}) {
    this._id = 1, this._ids = /* @__PURE__ */ Object.create(null), this._ids[""] = 1, this._entities = /* @__PURE__ */ Object.create(null), this._entities[1] = "", this._blankNodeIndex = 0, this._factory = e.factory || tt;
  }
  _termFromId(e) {
    if (e[0] === ".") {
      const t = this._entities, r = e.split(".");
      return this._factory.quad(
        this._termFromId(t[r[1]]),
        this._termFromId(t[r[2]]),
        this._termFromId(t[r[3]]),
        r[4] && this._termFromId(t[r[4]])
      );
    }
    return Wt(e, this._factory);
  }
  _termToNumericId(e) {
    if (e.termType === "Quad") {
      const t = this._termToNumericId(e.subject), r = this._termToNumericId(e.predicate), s = this._termToNumericId(e.object);
      let o;
      return t && r && s && (ri(e.graph) || (o = this._termToNumericId(e.graph))) && this._ids[o ? `.${t}.${r}.${s}.${o}` : `.${t}.${r}.${s}`];
    }
    return this._ids[wt(e)];
  }
  _termToNewNumericId(e) {
    const t = e && e.termType === "Quad" ? `.${this._termToNewNumericId(e.subject)}.${this._termToNewNumericId(e.predicate)}.${this._termToNewNumericId(e.object)}${ri(e.graph) ? "" : `.${this._termToNewNumericId(e.graph)}`}` : wt(e);
    return this._ids[t] || (this._ids[this._entities[++this._id] = t] = this._id);
  }
  createBlankNode(e) {
    let t, r;
    if (e)
      for (t = e = `_:${e}`, r = 1; this._ids[t]; )
        t = e + r++;
    else
      do
        t = `_:b${this._blankNodeIndex++}`;
      while (this._ids[t]);
    return this._ids[t] = ++this._id, this._entities[this._id] = t, this._factory.blankNode(t.substr(2));
  }
}
class Ue {
  constructor(e, t) {
    this._size = 0, this._graphs = /* @__PURE__ */ Object.create(null), !t && e && !e[0] && typeof e.match != "function" && (t = e, e = null), t = t || {}, this._factory = t.factory || tt, this._entityIndex = t.entityIndex || new Os({ factory: this._factory }), this._entities = this._entityIndex._entities, this._termFromId = this._entityIndex._termFromId.bind(this._entityIndex), this._termToNumericId = this._entityIndex._termToNumericId.bind(this._entityIndex), this._termToNewNumericId = this._entityIndex._termToNewNumericId.bind(this._entityIndex), e && this.addAll(e);
  }
  // ## Public properties
  // ### `size` returns the number of quads in the store
  get size() {
    let e = this._size;
    if (e !== null)
      return e;
    e = 0;
    const t = this._graphs;
    let r, s;
    for (const o in t)
      for (const f in r = t[o].subjects)
        for (const l in s = r[f])
          e += Object.keys(s[l]).length;
    return this._size = e;
  }
  // ## Private methods
  // ### `_addToIndex` adds a quad to a three-layered index.
  // Returns if the index has changed, if the entry did not already exist.
  _addToIndex(e, t, r, s) {
    const o = e[t] || (e[t] = {}), f = o[r] || (o[r] = {}), l = s in f;
    return l || (f[s] = null), !l;
  }
  // ### `_removeFromIndex` removes a quad from a three-layered index
  _removeFromIndex(e, t, r, s) {
    const o = e[t], f = o[r];
    delete f[s];
    for (const l in f) return;
    delete o[r];
    for (const l in o) return;
    delete e[t];
  }
  // ### `_findInIndex` finds a set of quads in a three-layered index.
  // The index base is `index0` and the keys at each level are `key0`, `key1`, and `key2`.
  // Any of these keys can be undefined, which is interpreted as a wildcard.
  // `name0`, `name1`, and `name2` are the names of the keys at each level,
  // used when reconstructing the resulting quad
  // (for instance: _subject_, _predicate_, and _object_).
  // Finally, `graphId` will be the graph of the created quads.
  *_findInIndex(e, t, r, s, o, f, l, b) {
    let u, h, d;
    const F = this._entities, N = this._termFromId(F[b]), w = { subject: null, predicate: null, object: null };
    t && ((u = e, e = {})[t] = u[t]);
    for (const A in e)
      if (h = e[A]) {
        w[o] = this._termFromId(F[A]), r && ((u = h, h = {})[r] = u[r]);
        for (const x in h)
          if (d = h[x]) {
            w[f] = this._termFromId(F[x]);
            const p = s ? s in d ? [s] : [] : Object.keys(d);
            for (let S = 0; S < p.length; S++)
              w[l] = this._termFromId(F[p[S]]), yield this._factory.quad(w.subject, w.predicate, w.object, N);
          }
      }
  }
  // ### `_loop` executes the callback on all keys of index 0
  _loop(e, t) {
    for (const r in e)
      t(r);
  }
  // ### `_loopByKey0` executes the callback on all keys of a certain entry in index 0
  _loopByKey0(e, t, r) {
    let s, o;
    if (s = e[t])
      for (o in s)
        r(o);
  }
  // ### `_loopByKey1` executes the callback on given keys of all entries in index 0
  _loopByKey1(e, t, r) {
    let s, o;
    for (s in e)
      o = e[s], o[t] && r(s);
  }
  // ### `_loopBy2Keys` executes the callback on given keys of certain entries in index 2
  _loopBy2Keys(e, t, r, s) {
    let o, f, l;
    if ((o = e[t]) && (f = o[r]))
      for (l in f)
        s(l);
  }
  // ### `_countInIndex` counts matching quads in a three-layered index.
  // The index base is `index0` and the keys at each level are `key0`, `key1`, and `key2`.
  // Any of these keys can be undefined, which is interpreted as a wildcard.
  _countInIndex(e, t, r, s) {
    let o = 0, f, l, b;
    t && ((f = e, e = {})[t] = f[t]);
    for (const u in e)
      if (l = e[u]) {
        r && ((f = l, l = {})[r] = f[r]);
        for (const h in l)
          (b = l[h]) && (s ? s in b && o++ : o += Object.keys(b).length);
      }
    return o;
  }
  // ### `_getGraphs` returns an array with the given graph,
  // or all graphs if the argument is null or undefined.
  _getGraphs(e) {
    return e = e === "" ? 1 : e && (this._termToNumericId(e) || -1), typeof e != "number" ? this._graphs : { [e]: this._graphs[e] };
  }
  // ### `_uniqueEntities` returns a function that accepts an entity ID
  // and passes the corresponding entity to callback if it hasn't occurred before.
  _uniqueEntities(e) {
    const t = /* @__PURE__ */ Object.create(null);
    return (r) => {
      r in t || (t[r] = !0, e(this._termFromId(this._entities[r], this._factory)));
    };
  }
  // ## Public methods
  // ### `add` adds the specified quad to the dataset.
  // Returns the dataset instance it was called on.
  // Existing quads, as defined in Quad.equals, will be ignored.
  add(e) {
    return this.addQuad(e), this;
  }
  // ### `addQuad` adds a new quad to the store.
  // Returns if the quad index has changed, if the quad did not already exist.
  addQuad(e, t, r, s) {
    t || (s = e.graph, r = e.object, t = e.predicate, e = e.subject), s = s ? this._termToNewNumericId(s) : 1;
    let o = this._graphs[s];
    return o || (o = this._graphs[s] = { subjects: {}, predicates: {}, objects: {} }, Object.freeze(o)), e = this._termToNewNumericId(e), t = this._termToNewNumericId(t), r = this._termToNewNumericId(r), this._addToIndex(o.subjects, e, t, r) ? (this._addToIndex(o.predicates, t, r, e), this._addToIndex(o.objects, r, e, t), this._size = null, !0) : !1;
  }
  // ### `addQuads` adds multiple quads to the store
  addQuads(e) {
    for (let t = 0; t < e.length; t++)
      this.addQuad(e[t]);
  }
  // ### `delete` removes the specified quad from the dataset.
  // Returns the dataset instance it was called on.
  delete(e) {
    return this.removeQuad(e), this;
  }
  // ### `has` determines whether a dataset includes a certain quad or quad pattern.
  has(e, t, r, s) {
    return e && e.subject && ({ subject: e, predicate: t, object: r, graph: s } = e), !this.readQuads(e, t, r, s).next().done;
  }
  // ### `import` adds a stream of quads to the store
  import(e) {
    return e.on("data", (t) => {
      this.addQuad(t);
    }), e;
  }
  // ### `removeQuad` removes a quad from the store if it exists
  removeQuad(e, t, r, s) {
    t || ({ subject: e, predicate: t, object: r, graph: s } = e), s = s ? this._termToNumericId(s) : 1;
    const o = this._graphs;
    let f, l, b;
    if (!(e = e && this._termToNumericId(e)) || !(t = t && this._termToNumericId(t)) || !(r = r && this._termToNumericId(r)) || !(f = o[s]) || !(l = f.subjects[e]) || !(b = l[t]) || !(r in b))
      return !1;
    this._removeFromIndex(f.subjects, e, t, r), this._removeFromIndex(f.predicates, t, r, e), this._removeFromIndex(f.objects, r, e, t), this._size !== null && this._size--;
    for (e in f.subjects) return !0;
    return delete o[s], !0;
  }
  // ### `removeQuads` removes multiple quads from the store
  removeQuads(e) {
    for (let t = 0; t < e.length; t++)
      this.removeQuad(e[t]);
  }
  // ### `remove` removes a stream of quads from the store
  remove(e) {
    return e.on("data", (t) => {
      this.removeQuad(t);
    }), e;
  }
  // ### `removeMatches` removes all matching quads from the store
  // Setting any field to `undefined` or `null` indicates a wildcard.
  removeMatches(e, t, r, s) {
    const o = new Hn.Readable({ objectMode: !0 }), f = this.readQuads(e, t, r, s);
    return o._read = (l) => {
      for (; --l >= 0; ) {
        const { done: b, value: u } = f.next();
        if (b) {
          o.push(null);
          return;
        }
        o.push(u);
      }
    }, this.remove(o);
  }
  // ### `deleteGraph` removes all triples with the given graph from the store
  deleteGraph(e) {
    return this.removeMatches(null, null, null, e);
  }
  // ### `getQuads` returns an array of quads matching a pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getQuads(e, t, r, s) {
    return [...this.readQuads(e, t, r, s)];
  }
  /**
   * `readQuads` returns a generator of quads matching a pattern.
   * Setting any field to `undefined` or `null` indicates a wildcard.
   * @deprecated Use `match` instead.
   */
  *readQuads(e, t, r, s) {
    const o = this._getGraphs(s);
    let f, l, b, u;
    if (!(e && !(l = this._termToNumericId(e)) || t && !(b = this._termToNumericId(t)) || r && !(u = this._termToNumericId(r))))
      for (const h in o)
        (f = o[h]) && (l ? u ? yield* this._findInIndex(
          f.objects,
          u,
          l,
          b,
          "object",
          "subject",
          "predicate",
          h
        ) : yield* this._findInIndex(
          f.subjects,
          l,
          b,
          null,
          "subject",
          "predicate",
          "object",
          h
        ) : b ? yield* this._findInIndex(
          f.predicates,
          b,
          u,
          null,
          "predicate",
          "object",
          "subject",
          h
        ) : u ? yield* this._findInIndex(
          f.objects,
          u,
          null,
          null,
          "object",
          "subject",
          "predicate",
          h
        ) : yield* this._findInIndex(
          f.subjects,
          null,
          null,
          null,
          "subject",
          "predicate",
          "object",
          h
        ));
  }
  // ### `match` returns a new dataset that is comprised of all quads in the current instance matching the given arguments.
  // The logic described in Quad Matching is applied for each quad in this dataset to check if it should be included in the output dataset.
  // Note: This method always returns a new DatasetCore, even if that dataset contains no quads.
  // Note: Since a DatasetCore is an unordered set, the order of the quads within the returned sequence is arbitrary.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  // For backwards compatibility, the object return also implements the Readable stream interface.
  match(e, t, r, s) {
    return new et(this, e, t, r, s, { entityIndex: this._entityIndex });
  }
  // ### `countQuads` returns the number of quads matching a pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  countQuads(e, t, r, s) {
    const o = this._getGraphs(s);
    let f = 0, l, b, u, h;
    if (e && !(b = this._termToNumericId(e)) || t && !(u = this._termToNumericId(t)) || r && !(h = this._termToNumericId(r)))
      return 0;
    for (const d in o)
      (l = o[d]) && (e ? r ? f += this._countInIndex(l.objects, h, b, u) : f += this._countInIndex(l.subjects, b, u, h) : t ? f += this._countInIndex(l.predicates, u, h, b) : f += this._countInIndex(l.objects, h, b, u));
    return f;
  }
  // ### `forEach` executes the callback on all quads.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forEach(e, t, r, s, o) {
    this.some((f) => (e(f, this), !1), t, r, s, o);
  }
  // ### `every` executes the callback on all quads,
  // and returns `true` if it returns truthy for all them.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  every(e, t, r, s, o) {
    return !this.some((f) => !e(f, this), t, r, s, o);
  }
  // ### `some` executes the callback on all quads,
  // and returns `true` if it returns truthy for any of them.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  some(e, t, r, s, o) {
    for (const f of this.readQuads(t, r, s, o))
      if (e(f, this))
        return !0;
    return !1;
  }
  // ### `getSubjects` returns all subjects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getSubjects(e, t, r) {
    const s = [];
    return this.forSubjects((o) => {
      s.push(o);
    }, e, t, r), s;
  }
  // ### `forSubjects` executes the callback on all subjects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forSubjects(e, t, r, s) {
    const o = this._getGraphs(s);
    let f, l, b;
    if (e = this._uniqueEntities(e), !(t && !(l = this._termToNumericId(t)) || r && !(b = this._termToNumericId(r))))
      for (s in o)
        (f = o[s]) && (l ? b ? this._loopBy2Keys(f.predicates, l, b, e) : this._loopByKey1(f.subjects, l, e) : b ? this._loopByKey0(f.objects, b, e) : this._loop(f.subjects, e));
  }
  // ### `getPredicates` returns all predicates that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getPredicates(e, t, r) {
    const s = [];
    return this.forPredicates((o) => {
      s.push(o);
    }, e, t, r), s;
  }
  // ### `forPredicates` executes the callback on all predicates that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forPredicates(e, t, r, s) {
    const o = this._getGraphs(s);
    let f, l, b;
    if (e = this._uniqueEntities(e), !(t && !(l = this._termToNumericId(t)) || r && !(b = this._termToNumericId(r))))
      for (s in o)
        (f = o[s]) && (l ? b ? this._loopBy2Keys(f.objects, b, l, e) : this._loopByKey0(f.subjects, l, e) : b ? this._loopByKey1(f.predicates, b, e) : this._loop(f.predicates, e));
  }
  // ### `getObjects` returns all objects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getObjects(e, t, r) {
    const s = [];
    return this.forObjects((o) => {
      s.push(o);
    }, e, t, r), s;
  }
  // ### `forObjects` executes the callback on all objects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forObjects(e, t, r, s) {
    const o = this._getGraphs(s);
    let f, l, b;
    if (e = this._uniqueEntities(e), !(t && !(l = this._termToNumericId(t)) || r && !(b = this._termToNumericId(r))))
      for (s in o)
        (f = o[s]) && (l ? b ? this._loopBy2Keys(f.subjects, l, b, e) : this._loopByKey1(f.objects, l, e) : b ? this._loopByKey0(f.predicates, b, e) : this._loop(f.objects, e));
  }
  // ### `getGraphs` returns all graphs that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getGraphs(e, t, r) {
    const s = [];
    return this.forGraphs((o) => {
      s.push(o);
    }, e, t, r), s;
  }
  // ### `forGraphs` executes the callback on all graphs that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forGraphs(e, t, r, s) {
    for (const o in this._graphs)
      this.some((f) => (e(f.graph), !0), t, r, s, this._termFromId(this._entities[o]));
  }
  // ### `createBlankNode` creates a new blank node, returning its name
  createBlankNode(e) {
    return this._entityIndex.createBlankNode(e);
  }
  // ### `extractLists` finds and removes all list triples
  // and returns the items per list.
  extractLists({ remove: e = !1, ignoreErrors: t = !1 } = {}) {
    const r = {}, s = t ? (() => !0) : ((l, b) => {
      throw new Error(`${l.value} ${b}`);
    }), o = this.getQuads(null, Be.rdf.rest, Be.rdf.nil, null), f = e ? [...o] : [];
    return o.forEach((l) => {
      const b = [];
      let u = !1, h, d;
      const F = l.graph;
      let N = l.subject;
      for (; N && !u; ) {
        const w = this.getQuads(null, null, N, null), A = this.getQuads(N, null, null, null);
        let x, p = null, S = null, m = null;
        for (let D = 0; D < A.length && !u; D++)
          x = A[D], x.graph.equals(F) ? h ? u = s(N, "has non-list arcs out") : x.predicate.value === Be.rdf.first ? p ? u = s(N, "has multiple rdf:first arcs") : f.push(p = x) : x.predicate.value === Be.rdf.rest ? S ? u = s(N, "has multiple rdf:rest arcs") : f.push(S = x) : w.length ? u = s(N, "can't be subject and object") : (h = x, d = "subject") : u = s(N, "not confined to single graph");
        for (let D = 0; D < w.length && !u; ++D)
          x = w[D], h ? u = s(N, "can't have coreferences") : x.predicate.value === Be.rdf.rest ? m ? u = s(N, "has incoming rdf:rest arcs") : m = x : (h = x, d = "object");
        p ? b.unshift(p.object) : u = s(N, "has no list head"), N = m && m.subject;
      }
      u ? e = !1 : h && (r[h[d].value] = b);
    }), e && this.removeQuads(f), r;
  }
  /**
   * Returns `true` if the current dataset is a superset of the given dataset; in other words, returns `true` if
   * the given dataset is a subset of, i.e., is contained within, the current dataset.
   *
   * Blank Nodes will be normalized.
   */
  addAll(e) {
    if (e instanceof et && (e = e.filtered), Array.isArray(e))
      this.addQuads(e);
    else if (e instanceof Ue && e._entityIndex === this._entityIndex)
      e._size !== 0 && (this._graphs = Ht(this._graphs, e._graphs), this._size = null);
    else
      for (const t of e)
        this.add(t);
    return this;
  }
  /**
   * Returns `true` if the current dataset is a superset of the given dataset; in other words, returns `true` if
   * the given dataset is a subset of, i.e., is contained within, the current dataset.
   *
   * Blank Nodes will be normalized.
   */
  contains(e) {
    if (e instanceof et && (e = e.filtered), e === this)
      return !0;
    if (!(e instanceof Ue) || this._entityIndex !== e._entityIndex)
      return e.every((u) => this.has(u));
    const t = this._graphs, r = e._graphs;
    let s, o, f, l, b;
    for (const u in r) {
      if (!(s = t[u])) return !1;
      s = s.subjects;
      for (const h in o = r[u].subjects) {
        if (!(f = s[h])) return !1;
        for (const d in l = o[h]) {
          if (!(b = f[d])) return !1;
          for (const F in l[d])
            if (!(F in b)) return !1;
        }
      }
    }
    return !0;
  }
  /**
   * This method removes the quads in the current dataset that match the given arguments.
   *
   * The logic described in {@link https://rdf.js.org/dataset-spec/#quad-matching|Quad Matching} is applied for each
   * quad in this dataset, to select the quads which will be deleted.
   *
   * @param subject   The optional exact subject to match.
   * @param predicate The optional exact predicate to match.
   * @param object    The optional exact object to match.
   * @param graph     The optional exact graph to match.
   */
  deleteMatches(e, t, r, s) {
    for (const o of this.match(e, t, r, s))
      this.removeQuad(o);
    return this;
  }
  /**
   * Returns a new dataset that contains all quads from the current dataset that are not included in the given dataset.
   */
  difference(e) {
    if (e && e instanceof et && (e = e.filtered), e === this)
      return new Ue({ entityIndex: this._entityIndex });
    if (e instanceof Ue && e._entityIndex === this._entityIndex) {
      const t = new Ue({ entityIndex: this._entityIndex }), r = Qn(this._graphs, e._graphs);
      return r && (t._graphs = r, t._size = null), t;
    }
    return this.filter((t) => !e.has(t));
  }
  /**
   * Returns true if the current dataset contains the same graph structure as the given dataset.
   *
   * Blank Nodes will be normalized.
   */
  equals(e) {
    return e instanceof et && (e = e.filtered), e === this || this.size === e.size && this.contains(e);
  }
  /**
   * Creates a new dataset with all the quads that pass the test implemented by the provided `iteratee`.
   *
   * This method is aligned with Array.prototype.filter() in ECMAScript-262.
   */
  filter(e) {
    const t = new Ue({ entityIndex: this._entityIndex });
    for (const r of this)
      e(r, this) && t.add(r);
    return t;
  }
  /**
   * Returns a new dataset containing all quads from the current dataset that are also included in the given dataset.
   */
  intersection(e) {
    if (e instanceof et && (e = e.filtered), e === this) {
      const t = new Ue({ entityIndex: this._entityIndex });
      return t._graphs = Ht(/* @__PURE__ */ Object.create(null), this._graphs), t._size = this._size, t;
    } else if (e instanceof Ue && this._entityIndex === e._entityIndex) {
      const t = new Ue({ entityIndex: this._entityIndex }), r = Vn(e._graphs, this._graphs);
      return r && (t._graphs = r, t._size = null), t;
    }
    return this.filter((t) => e.has(t));
  }
  /**
   * Returns a new dataset containing all quads returned by applying `iteratee` to each quad in the current dataset.
   */
  map(e) {
    const t = new Ue({ entityIndex: this._entityIndex });
    for (const r of this)
      t.add(e(r, this));
    return t;
  }
  /**
   * This method calls the `iteratee` method on each `quad` of the `Dataset`. The first time the `iteratee` method
   * is called, the `accumulator` value is the `initialValue`, or, if not given, equals the first quad of the `Dataset`.
   * The return value of each call to the `iteratee` method is used as the `accumulator` value for the next call.
   *
   * This method returns the return value of the last `iteratee` call.
   *
   * This method is aligned with `Array.prototype.reduce()` in ECMAScript-262.
   */
  reduce(e, t) {
    const r = this.readQuads();
    let s = t === void 0 ? r.next().value : t;
    for (const o of r)
      s = e(s, o, this);
    return s;
  }
  /**
   * Returns the set of quads within the dataset as a host-language-native sequence, for example an `Array` in
   * ECMAScript-262.
   *
   * Since a `Dataset` is an unordered set, the order of the quads within the returned sequence is arbitrary.
   */
  toArray() {
    return this.getQuads();
  }
  /**
   * Returns an N-Quads string representation of the dataset, preprocessed with the
   * {@link https://json-ld.github.io/normalization/spec/|RDF Dataset Normalization} algorithm.
   */
  toCanonical() {
    throw new Error("not implemented");
  }
  /**
   * Returns a stream that contains all quads of the dataset.
   */
  toStream() {
    return this.match();
  }
  /**
   * Returns an N-Quads string representation of the dataset.
   *
   * No prior normalization is required, therefore the results for the same quads may vary depending on the `Dataset`
   * implementation.
   */
  toString() {
    return new $n().quadsToString(this);
  }
  /**
   * Returns a new `Dataset` that is a concatenation of this dataset and the quads given as an argument.
   */
  union(e) {
    const t = new Ue({ entityIndex: this._entityIndex });
    return t._graphs = Ht(/* @__PURE__ */ Object.create(null), this._graphs), t._size = this._size, t.addAll(e), t;
  }
  // ### Store is an iterable.
  // Can be used where iterables are expected: for...of loops, array spread operator,
  // `yield*`, and destructuring assignment (order is not guaranteed).
  *[Symbol.iterator]() {
    yield* this.readQuads();
  }
}
function Ve(i, e, t = 0) {
  const r = e[t];
  if (r && !(r in i))
    return !1;
  let s = !1;
  for (const o in r ? { [r]: i[r] } : i) {
    const f = t === 2 ? null : Ve(i[o], e, t + 1);
    f !== !1 && (s = s || /* @__PURE__ */ Object.create(null), s[o] = f);
  }
  return s;
}
class et extends Hn.Readable {
  constructor(e, t, r, s, o, f) {
    super({ objectMode: !0 }), Object.assign(this, { n3Store: e, subject: t, predicate: r, object: s, graph: o, options: f });
  }
  get filtered() {
    if (!this._filtered) {
      const { n3Store: e, graph: t, object: r, predicate: s, subject: o } = this, f = this._filtered = new Ue({ factory: e._factory, entityIndex: this.options.entityIndex });
      let l, b, u;
      if (o && !(l = f._termToNumericId(o)) || s && !(b = f._termToNumericId(s)) || r && !(u = f._termToNumericId(r)))
        return f;
      const h = e._getGraphs(t);
      for (const d in h) {
        let F, N, w, A;
        (A = h[d]) && (!l && b ? (N = Ve(A.predicates, [b, u, l])) && (F = Ve(A.subjects, [l, b, u]), w = Ve(A.objects, [u, l, b])) : u ? (w = Ve(A.objects, [u, l, b])) && (F = Ve(A.subjects, [l, b, u]), N = Ve(A.predicates, [b, u, l])) : (F = Ve(A.subjects, [l, b, u])) && (N = Ve(A.predicates, [b, u, l]), w = Ve(A.objects, [u, l, b])), F && (f._graphs[d] = { subjects: F, predicates: N, objects: w }));
      }
      f._size = null;
    }
    return this._filtered;
  }
  get size() {
    return this.filtered.size;
  }
  _read(e) {
    e > 0 && !this[Vr] && (this[Vr] = this[Symbol.iterator]());
    const t = this[Vr];
    for (; --e >= 0; ) {
      const { done: r, value: s } = t.next();
      if (r) {
        this.push(null);
        return;
      }
      this.push(s);
    }
  }
  addAll(e) {
    return this.filtered.addAll(e);
  }
  contains(e) {
    return this.filtered.contains(e);
  }
  deleteMatches(e, t, r, s) {
    return this.filtered.deleteMatches(e, t, r, s);
  }
  difference(e) {
    return this.filtered.difference(e);
  }
  equals(e) {
    return this.filtered.equals(e);
  }
  every(e, t, r, s, o) {
    return this.filtered.every(e, t, r, s, o);
  }
  filter(e) {
    return this.filtered.filter(e);
  }
  forEach(e, t, r, s, o) {
    return this.filtered.forEach(e, t, r, s, o);
  }
  import(e) {
    return this.filtered.import(e);
  }
  intersection(e) {
    return this.filtered.intersection(e);
  }
  map(e) {
    return this.filtered.map(e);
  }
  some(e, t, r, s, o) {
    return this.filtered.some(e, t, r, s, o);
  }
  toCanonical() {
    return this.filtered.toCanonical();
  }
  toStream() {
    return this._filtered ? this._filtered.toStream() : this.n3Store.match(this.subject, this.predicate, this.object, this.graph);
  }
  union(e) {
    return this._filtered ? this._filtered.union(e) : this.n3Store.match(this.subject, this.predicate, this.object, this.graph).addAll(e);
  }
  toArray() {
    return this._filtered ? this._filtered.toArray() : this.n3Store.getQuads(this.subject, this.predicate, this.object, this.graph);
  }
  reduce(e, t) {
    return this.filtered.reduce(e, t);
  }
  toString() {
    return new $n().quadsToString(this);
  }
  add(e) {
    return this.filtered.add(e);
  }
  delete(e) {
    return this.filtered.delete(e);
  }
  has(e) {
    return this.filtered.has(e);
  }
  match(e, t, r, s) {
    return new et(this.filtered, e, t, r, s, this.options);
  }
  *[Symbol.iterator]() {
    yield* this._filtered || this.n3Store.readQuads(this.subject, this.predicate, this.object, this.graph);
  }
}
var it = {}, nt = {}, st = {}, gt = {}, nn;
function Bs() {
  if (nn) return gt;
  nn = 1, Object.defineProperty(gt, "__esModule", { value: !0 }), gt.resolve = i, gt.removeDotSegments = e, gt.removeDotSegmentsOfPath = t;
  function i(s, o) {
    o = o || "";
    const f = o.indexOf("#");
    if (f > 0 && (o = o.substr(0, f)), !s.length) {
      if (o.indexOf(":") < 0)
        throw new Error(`Found invalid baseIRI '${o}' for value '${s}'`);
      return o;
    }
    if (s.startsWith("#"))
      return o + s;
    const l = o.indexOf("?");
    if (l > 0 && (o = o.substr(0, l)), s.startsWith("?"))
      return o + s;
    if (!o.length) {
      const w = s.indexOf(":");
      if (w < 0)
        throw new Error(`Found invalid relative IRI '${s}' for a missing baseIRI`);
      return t(s, w);
    }
    const b = s.indexOf(":");
    if (b >= 0) {
      const w = s.search(/[/?#]/);
      if (w < 0 || b < w)
        return t(s, b);
    }
    const u = o.indexOf(":");
    if (u < 0)
      throw new Error(`Found invalid baseIRI '${o}' for value '${s}'`);
    const h = o.substr(0, u + 1);
    if (s.indexOf("//") === 0)
      return h + t(s, -1);
    let d;
    if (o.indexOf("//", u) === u + 1) {
      if (d = o.indexOf("/", u + 3), d < 0)
        if (o.length > u + 3)
          o += "/", d = o.length - 1;
        else
          return h + t(s, -1);
    } else if (d = o.indexOf("/", u + 1), d < 0)
      return h + t(s, -1);
    if (s.indexOf("/") === 0)
      return o.substr(0, d) + e(s);
    let F = o.substr(d);
    const N = F.lastIndexOf("/");
    return N >= 0 && N < F.length - 1 && (F = F.substr(0, N + 1)), s = F + s, s = e(s), o.substr(0, d) + s;
  }
  function e(s) {
    const o = [];
    let f = 0;
    for (; f < s.length; )
      switch (s[f]) {
        case "/":
          if (s[f + 1] === ".")
            if (s[f + 2] === ".") {
              if (!r(s[f + 3])) {
                o.push([]), f++;
                break;
              }
              o.pop(), s[f + 3] !== "/" && o.push([]), f += 3;
            } else {
              if (!r(s[f + 2])) {
                o.push([]), f++;
                break;
              }
              s[f + 2] !== "/" && o.push([]), f += 2;
            }
          else
            o.push([]), f++;
          break;
        case "#":
        case "?":
          o.length || o.push([]), o[o.length - 1].push(s.substr(f)), f = s.length;
          break;
        default:
          o.length || o.push([]), o[o.length - 1].push(s[f]), f++;
          break;
      }
    return "/" + o.map((l) => l.join("")).join("/");
  }
  function t(s, o) {
    let f = o + 1;
    o >= 0 ? s[o + 1] === "/" && s[o + 2] === "/" && (f = o + 3) : s[0] === "/" && s[1] === "/" && (f = 2);
    const l = s.substr(f).search(/[/?#]/);
    if (l < 0 || s[f + l] !== "/")
      return s;
    const b = f + l, u = s.substr(0, b), h = s.substr(b);
    return u + e(h);
  }
  function r(s) {
    return !s || s === "#" || s === "?" || s === "/";
  }
  return gt;
}
var sn;
function Ms() {
  return sn || (sn = 1, (function(i) {
    var e = st && st.__createBinding || (Object.create ? (function(r, s, o, f) {
      f === void 0 && (f = o);
      var l = Object.getOwnPropertyDescriptor(s, o);
      (!l || ("get" in l ? !s.__esModule : l.writable || l.configurable)) && (l = { enumerable: !0, get: function() {
        return s[o];
      } }), Object.defineProperty(r, f, l);
    }) : (function(r, s, o, f) {
      f === void 0 && (f = o), r[f] = s[o];
    })), t = st && st.__exportStar || function(r, s) {
      for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && e(s, r, o);
    };
    Object.defineProperty(i, "__esModule", { value: !0 }), t(Bs(), i);
  })(st)), st;
}
var at = {}, Qr = {}, an;
function ks() {
  return an || (an = 1, (function(i) {
    /**
     * Character classes and associated utilities for the 5th edition of XML 1.0.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(i, "__esModule", { value: !0 }), i.CHAR = `	
\r -퟿-�𐀀-􏿿`, i.S = ` 	\r
`, i.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿", i.NAME_CHAR = "-" + i.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀", i.CHAR_RE = new RegExp("^[" + i.CHAR + "]$", "u"), i.S_RE = new RegExp("^[" + i.S + "]+$", "u"), i.NAME_START_CHAR_RE = new RegExp("^[" + i.NAME_START_CHAR + "]$", "u"), i.NAME_CHAR_RE = new RegExp("^[" + i.NAME_CHAR + "]$", "u"), i.NAME_RE = new RegExp("^[" + i.NAME_START_CHAR + "][" + i.NAME_CHAR + "]*$", "u"), i.NMTOKEN_RE = new RegExp("^[" + i.NAME_CHAR + "]+$", "u");
    var e = 9, t = 10, r = 13, s = 32;
    i.S_LIST = [s, t, r, e];
    function o(u) {
      return u >= s && u <= 55295 || u === t || u === r || u === e || u >= 57344 && u <= 65533 || u >= 65536 && u <= 1114111;
    }
    i.isChar = o;
    function f(u) {
      return u === s || u === t || u === r || u === e;
    }
    i.isS = f;
    function l(u) {
      return u >= 65 && u <= 90 || u >= 97 && u <= 122 || u === 58 || u === 95 || u === 8204 || u === 8205 || u >= 192 && u <= 214 || u >= 216 && u <= 246 || u >= 248 && u <= 767 || u >= 880 && u <= 893 || u >= 895 && u <= 8191 || u >= 8304 && u <= 8591 || u >= 11264 && u <= 12271 || u >= 12289 && u <= 55295 || u >= 63744 && u <= 64975 || u >= 65008 && u <= 65533 || u >= 65536 && u <= 983039;
    }
    i.isNameStartChar = l;
    function b(u) {
      return l(u) || u >= 48 && u <= 57 || u === 45 || u === 46 || u === 183 || u >= 768 && u <= 879 || u >= 8255 && u <= 8256;
    }
    i.isNameChar = b;
  })(Qr)), Qr;
}
var zr = {}, on;
function Us() {
  return on || (on = 1, (function(i) {
    /**
     * Character classes and associated utilities for the 2nd edition of XML 1.1.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(i, "__esModule", { value: !0 }), i.CHAR = "-퟿-�𐀀-􏿿", i.RESTRICTED_CHAR = "-\b\v\f---", i.S = ` 	\r
`, i.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿", i.NAME_CHAR = "-" + i.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀", i.CHAR_RE = new RegExp("^[" + i.CHAR + "]$", "u"), i.RESTRICTED_CHAR_RE = new RegExp("^[" + i.RESTRICTED_CHAR + "]$", "u"), i.S_RE = new RegExp("^[" + i.S + "]+$", "u"), i.NAME_START_CHAR_RE = new RegExp("^[" + i.NAME_START_CHAR + "]$", "u"), i.NAME_CHAR_RE = new RegExp("^[" + i.NAME_CHAR + "]$", "u"), i.NAME_RE = new RegExp("^[" + i.NAME_START_CHAR + "][" + i.NAME_CHAR + "]*$", "u"), i.NMTOKEN_RE = new RegExp("^[" + i.NAME_CHAR + "]+$", "u");
    var e = 9, t = 10, r = 13, s = 32;
    i.S_LIST = [s, t, r, e];
    function o(d) {
      return d >= 1 && d <= 55295 || d >= 57344 && d <= 65533 || d >= 65536 && d <= 1114111;
    }
    i.isChar = o;
    function f(d) {
      return d >= 1 && d <= 8 || d === 11 || d === 12 || d >= 14 && d <= 31 || d >= 127 && d <= 132 || d >= 134 && d <= 159;
    }
    i.isRestrictedChar = f;
    function l(d) {
      return d === 9 || d === 10 || d === 13 || d > 31 && d < 127 || d === 133 || d > 159 && d <= 55295 || d >= 57344 && d <= 65533 || d >= 65536 && d <= 1114111;
    }
    i.isCharAndNotRestricted = l;
    function b(d) {
      return d === s || d === t || d === r || d === e;
    }
    i.isS = b;
    function u(d) {
      return d >= 65 && d <= 90 || d >= 97 && d <= 122 || d === 58 || d === 95 || d === 8204 || d === 8205 || d >= 192 && d <= 214 || d >= 216 && d <= 246 || d >= 248 && d <= 767 || d >= 880 && d <= 893 || d >= 895 && d <= 8191 || d >= 8304 && d <= 8591 || d >= 11264 && d <= 12271 || d >= 12289 && d <= 55295 || d >= 63744 && d <= 64975 || d >= 65008 && d <= 65533 || d >= 65536 && d <= 983039;
    }
    i.isNameStartChar = u;
    function h(d) {
      return u(d) || d >= 48 && d <= 57 || d === 45 || d === 46 || d === 183 || d >= 768 && d <= 879 || d >= 8255 && d <= 8256;
    }
    i.isNameChar = h;
  })(zr)), zr;
}
var Xr = {}, ln;
function qs() {
  return ln || (ln = 1, (function(i) {
    /**
     * Character class utilities for XML NS 1.0 edition 3.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(i, "__esModule", { value: !0 }), i.NC_NAME_START_CHAR = "A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿", i.NC_NAME_CHAR = "-" + i.NC_NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀", i.NC_NAME_START_CHAR_RE = new RegExp("^[" + i.NC_NAME_START_CHAR + "]$", "u"), i.NC_NAME_CHAR_RE = new RegExp("^[" + i.NC_NAME_CHAR + "]$", "u"), i.NC_NAME_RE = new RegExp("^[" + i.NC_NAME_START_CHAR + "][" + i.NC_NAME_CHAR + "]*$", "u");
    function e(r) {
      return r >= 65 && r <= 90 || r === 95 || r >= 97 && r <= 122 || r >= 192 && r <= 214 || r >= 216 && r <= 246 || r >= 248 && r <= 767 || r >= 880 && r <= 893 || r >= 895 && r <= 8191 || r >= 8204 && r <= 8205 || r >= 8304 && r <= 8591 || r >= 11264 && r <= 12271 || r >= 12289 && r <= 55295 || r >= 63744 && r <= 64975 || r >= 65008 && r <= 65533 || r >= 65536 && r <= 983039;
    }
    i.isNCNameStartChar = e;
    function t(r) {
      return e(r) || r === 45 || r === 46 || r >= 48 && r <= 57 || r === 183 || r >= 768 && r <= 879 || r >= 8255 && r <= 8256;
    }
    i.isNCNameChar = t;
  })(Xr)), Xr;
}
var un;
function Ws() {
  if (un) return at;
  un = 1, Object.defineProperty(at, "__esModule", { value: !0 }), at.SaxesParser = at.EVENTS = void 0;
  const i = ks(), e = Us(), t = qs();
  var r = i.isS, s = i.isChar, o = i.isNameStartChar, f = i.isNameChar, l = i.S_LIST, b = i.NAME_RE, u = e.isChar, h = t.isNCNameStartChar, d = t.isNCNameChar, F = t.NC_NAME_RE;
  const N = "http://www.w3.org/XML/1998/namespace", w = "http://www.w3.org/2000/xmlns/", A = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
    __proto__: null,
    xml: N,
    xmlns: w
  }, x = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
    __proto__: null,
    amp: "&",
    gt: ">",
    lt: "<",
    quot: '"',
    apos: "'"
  }, p = -1, S = -2, m = 0, D = 1, R = 2, U = 3, k = 4, q = 5, oe = 6, L = 7, O = 8, Z = 9, $ = 10, ae = 11, fe = 12, le = 13, we = 14, z = 15, he = 16, T = 17, G = 18, re = 19, Q = 20, ce = 21, _e = 22, Ee = 23, ye = 24, H = 25, X = 26, ue = 27, ge = 28, be = 29, C = 30, P = 31, W = 32, J = 33, ie = 34, te = 35, v = 36, Y = 37, ee = 38, V = 39, Se = 40, je = 41, xe = 42, Oe = 43, c = 44, n = 9, a = 10, g = 13, I = 32, M = 33, K = 34, me = 38, Ie = 39, Te = 45, Fe = 47, Ae = 59, Ge = 60, Ze = 61, De = 62, Pe = 63, zt = 91, Je = 93, ct = 133, At = 8232, _ = (Le) => Le === K || Le === Ie, E = [K, Ie], ne = [...E, zt, De], se = [...E, Ge, Je], pe = [Ze, Pe, ...l], $e = [...l, De, me, Ge];
  function Me(Le, y, j) {
    switch (y) {
      case "xml":
        j !== N && Le.fail(`xml prefix must be bound to ${N}.`);
        break;
      case "xmlns":
        j !== w && Le.fail(`xmlns prefix must be bound to ${w}.`);
        break;
    }
    switch (j) {
      case w:
        Le.fail(y === "" ? `the default namespace may not be set to ${j}.` : `may not assign a prefix (even "xmlns") to the URI ${w}.`);
        break;
      case N:
        switch (y) {
          case "xml":
            break;
          case "":
            Le.fail(`the default namespace may not be set to ${j}.`);
            break;
          default:
            Le.fail("may not assign the xml namespace to another prefix.");
        }
        break;
    }
  }
  function Xt(Le, y) {
    for (const j of Object.keys(y))
      Me(Le, j, y[j]);
  }
  const Qe = (Le) => F.test(Le), Kt = (Le) => b.test(Le), ze = 0, Tt = 1, dt = 2;
  at.EVENTS = [
    "xmldecl",
    "text",
    "processinginstruction",
    "doctype",
    "comment",
    "opentagstart",
    "attribute",
    "opentag",
    "closetag",
    "cdata",
    "error",
    "end",
    "ready"
  ];
  const ht = {
    xmldecl: "xmldeclHandler",
    text: "textHandler",
    processinginstruction: "piHandler",
    doctype: "doctypeHandler",
    comment: "commentHandler",
    opentagstart: "openTagStartHandler",
    attribute: "attributeHandler",
    opentag: "openTagHandler",
    closetag: "closeTagHandler",
    cdata: "cdataHandler",
    error: "errorHandler",
    end: "endHandler",
    ready: "readyHandler"
  };
  class Ft {
    /**
     * Indicates whether or not the parser is closed. If ``true``, wait for
     * the ``ready`` event to write again.
     */
    get closed() {
      return this._closed;
    }
    /**
     * @param opt The parser options.
     */
    constructor(y) {
      this.opt = y ?? {}, this.fragmentOpt = !!this.opt.fragment;
      const j = this.xmlnsOpt = !!this.opt.xmlns;
      if (this.trackPosition = this.opt.position !== !1, this.fileName = this.opt.fileName, j) {
        this.nameStartCheck = h, this.nameCheck = d, this.isName = Qe, this.processAttribs = this.processAttribsNS, this.pushAttrib = this.pushAttribNS, this.ns = Object.assign({ __proto__: null }, A);
        const B = this.opt.additionalNamespaces;
        B != null && (Xt(this, B), Object.assign(this.ns, B));
      } else
        this.nameStartCheck = o, this.nameCheck = f, this.isName = Kt, this.processAttribs = this.processAttribsPlain, this.pushAttrib = this.pushAttribPlain;
      this.stateTable = [
        /* eslint-disable @typescript-eslint/unbound-method */
        this.sBegin,
        this.sBeginWhitespace,
        this.sDoctype,
        this.sDoctypeQuote,
        this.sDTD,
        this.sDTDQuoted,
        this.sDTDOpenWaka,
        this.sDTDOpenWakaBang,
        this.sDTDComment,
        this.sDTDCommentEnding,
        this.sDTDCommentEnded,
        this.sDTDPI,
        this.sDTDPIEnding,
        this.sText,
        this.sEntity,
        this.sOpenWaka,
        this.sOpenWakaBang,
        this.sComment,
        this.sCommentEnding,
        this.sCommentEnded,
        this.sCData,
        this.sCDataEnding,
        this.sCDataEnding2,
        this.sPIFirstChar,
        this.sPIRest,
        this.sPIBody,
        this.sPIEnding,
        this.sXMLDeclNameStart,
        this.sXMLDeclName,
        this.sXMLDeclEq,
        this.sXMLDeclValueStart,
        this.sXMLDeclValue,
        this.sXMLDeclSeparator,
        this.sXMLDeclEnding,
        this.sOpenTag,
        this.sOpenTagSlash,
        this.sAttrib,
        this.sAttribName,
        this.sAttribNameSawWhite,
        this.sAttribValue,
        this.sAttribValueQuoted,
        this.sAttribValueClosed,
        this.sAttribValueUnquoted,
        this.sCloseTag,
        this.sCloseTagSawWhite
        /* eslint-enable @typescript-eslint/unbound-method */
      ], this._init();
    }
    _init() {
      var y;
      this.openWakaBang = "", this.text = "", this.name = "", this.piTarget = "", this.entity = "", this.q = null, this.tags = [], this.tag = null, this.topNS = null, this.chunk = "", this.chunkPosition = 0, this.i = 0, this.prevI = 0, this.carriedFromPrevious = void 0, this.forbiddenState = ze, this.attribList = [];
      const { fragmentOpt: j } = this;
      this.state = j ? le : m, this.reportedTextBeforeRoot = this.reportedTextAfterRoot = this.closedRoot = this.sawRoot = j, this.xmlDeclPossible = !j, this.xmlDeclExpects = ["version"], this.entityReturnState = void 0;
      let { defaultXMLVersion: B } = this.opt;
      if (B === void 0) {
        if (this.opt.forceXMLVersion === !0)
          throw new Error("forceXMLVersion set but defaultXMLVersion is not set");
        B = "1.0";
      }
      this.setXMLVersion(B), this.positionAtNewLine = 0, this.doctype = !1, this._closed = !1, this.xmlDecl = {
        version: void 0,
        encoding: void 0,
        standalone: void 0
      }, this.line = 1, this.column = 0, this.ENTITIES = Object.create(x), (y = this.readyHandler) === null || y === void 0 || y.call(this);
    }
    /**
     * The stream position the parser is currently looking at. This field is
     * zero-based.
     *
     * This field is not based on counting Unicode characters but is to be
     * interpreted as a plain index into a JavaScript string.
     */
    get position() {
      return this.chunkPosition + this.i;
    }
    /**
     * The column number of the next character to be read by the parser.  *
     * This field is zero-based. (The first column in a line is 0.)
     *
     * This field reports the index at which the next character would be in the
     * line if the line were represented as a JavaScript string.  Note that this
     * *can* be different to a count based on the number of *Unicode characters*
     * due to how JavaScript handles astral plane characters.
     *
     * See [[column]] for a number that corresponds to a count of Unicode
     * characters.
     */
    get columnIndex() {
      return this.position - this.positionAtNewLine;
    }
    /**
     * Set an event listener on an event. The parser supports one handler per
     * event type. If you try to set an event handler over an existing handler,
     * the old handler is silently overwritten.
     *
     * @param name The event to listen to.
     *
     * @param handler The handler to set.
     */
    on(y, j) {
      this[ht[y]] = j;
    }
    /**
     * Unset an event handler.
     *
     * @parma name The event to stop listening to.
     */
    off(y) {
      this[ht[y]] = void 0;
    }
    /**
     * Make an error object. The error object will have a message that contains
     * the ``fileName`` option passed at the creation of the parser. If position
     * tracking was turned on, it will also have line and column number
     * information.
     *
     * @param message The message describing the error to report.
     *
     * @returns An error object with a properly formatted message.
     */
    makeError(y) {
      var j;
      let B = (j = this.fileName) !== null && j !== void 0 ? j : "";
      return this.trackPosition && (B.length > 0 && (B += ":"), B += `${this.line}:${this.column}`), B.length > 0 && (B += ": "), new Error(B + y);
    }
    /**
     * Report a parsing error. This method is made public so that client code may
     * check for issues that are outside the scope of this project and can report
     * errors.
     *
     * @param message The error to report.
     *
     * @returns this
     */
    fail(y) {
      const j = this.makeError(y), B = this.errorHandler;
      if (B === void 0)
        throw j;
      return B(j), this;
    }
    /**
     * Write a XML data to the parser.
     *
     * @param chunk The XML data to write.
     *
     * @returns this
     */
    // We do need object for the type here. Yes, it often causes problems
    // but not in this case.
    write(y) {
      if (this.closed)
        return this.fail("cannot write after close; assign an onready handler.");
      let j = !1;
      y === null ? (j = !0, y = "") : typeof y == "object" && (y = y.toString()), this.carriedFromPrevious !== void 0 && (y = `${this.carriedFromPrevious}${y}`, this.carriedFromPrevious = void 0);
      let B = y.length;
      const de = y.charCodeAt(B - 1);
      !j && // A trailing CR or surrogate must be carried over to the next
      // chunk.
      (de === g || de >= 55296 && de <= 56319) && (this.carriedFromPrevious = y[B - 1], B--, y = y.slice(0, B));
      const { stateTable: Re } = this;
      for (this.chunk = y, this.i = 0; this.i < B; )
        Re[this.state].call(this);
      return this.chunkPosition += B, j ? this.end() : this;
    }
    /**
     * Close the current stream. Perform final well-formedness checks and reset
     * the parser tstate.
     *
     * @returns this
     */
    close() {
      return this.write(null);
    }
    /**
     * Get a single code point out of the current chunk. This updates the current
     * position if we do position tracking.
     *
     * This is the algorithm to use for XML 1.0.
     *
     * @returns The character read.
     */
    getCode10() {
      const { chunk: y, i: j } = this;
      if (this.prevI = j, this.i = j + 1, j >= y.length)
        return p;
      const B = y.charCodeAt(j);
      if (this.column++, B < 55296) {
        if (B >= I || B === n)
          return B;
        switch (B) {
          case a:
            return this.line++, this.column = 0, this.positionAtNewLine = this.position, a;
          case g:
            return y.charCodeAt(j + 1) === a && (this.i = j + 2), this.line++, this.column = 0, this.positionAtNewLine = this.position, S;
          default:
            return this.fail("disallowed character."), B;
        }
      }
      if (B > 56319)
        return B >= 57344 && B <= 65533 || this.fail("disallowed character."), B;
      const de = 65536 + (B - 55296) * 1024 + (y.charCodeAt(j + 1) - 56320);
      return this.i = j + 2, de > 1114111 && this.fail("disallowed character."), de;
    }
    /**
     * Get a single code point out of the current chunk. This updates the current
     * position if we do position tracking.
     *
     * This is the algorithm to use for XML 1.1.
     *
     * @returns {number} The character read.
     */
    getCode11() {
      const { chunk: y, i: j } = this;
      if (this.prevI = j, this.i = j + 1, j >= y.length)
        return p;
      const B = y.charCodeAt(j);
      if (this.column++, B < 55296) {
        if (B > 31 && B < 127 || B > 159 && B !== At || B === n)
          return B;
        switch (B) {
          case a:
            return this.line++, this.column = 0, this.positionAtNewLine = this.position, a;
          case g: {
            const Re = y.charCodeAt(j + 1);
            (Re === a || Re === ct) && (this.i = j + 2);
          }
          /* yes, fall through */
          case ct:
          // 0x85
          case At:
            return this.line++, this.column = 0, this.positionAtNewLine = this.position, S;
          default:
            return this.fail("disallowed character."), B;
        }
      }
      if (B > 56319)
        return B >= 57344 && B <= 65533 || this.fail("disallowed character."), B;
      const de = 65536 + (B - 55296) * 1024 + (y.charCodeAt(j + 1) - 56320);
      return this.i = j + 2, de > 1114111 && this.fail("disallowed character."), de;
    }
    /**
     * Like ``getCode`` but with the return value normalized so that ``NL`` is
     * returned for ``NL_LIKE``.
     */
    getCodeNorm() {
      const y = this.getCode();
      return y === S ? a : y;
    }
    unget() {
      this.i = this.prevI, this.column--;
    }
    /**
     * Capture characters into a buffer until encountering one of a set of
     * characters.
     *
     * @param chars An array of codepoints. Encountering a character in the array
     * ends the capture. (``chars`` may safely contain ``NL``.)
     *
     * @return The character code that made the capture end, or ``EOC`` if we hit
     * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
     * instead.
     */
    captureTo(y) {
      let { i: j } = this;
      const { chunk: B } = this;
      for (; ; ) {
        const de = this.getCode(), Re = de === S, Ne = Re ? a : de;
        if (Ne === p || y.includes(Ne))
          return this.text += B.slice(j, this.prevI), Ne;
        Re && (this.text += `${B.slice(j, this.prevI)}
`, j = this.i);
      }
    }
    /**
     * Capture characters into a buffer until encountering a character.
     *
     * @param char The codepoint that ends the capture. **NOTE ``char`` MAY NOT
     * CONTAIN ``NL``.** Passing ``NL`` will result in buggy behavior.
     *
     * @return ``true`` if we ran into the character. Otherwise, we ran into the
     * end of the current chunk.
     */
    captureToChar(y) {
      let { i: j } = this;
      const { chunk: B } = this;
      for (; ; ) {
        let de = this.getCode();
        switch (de) {
          case S:
            this.text += `${B.slice(j, this.prevI)}
`, j = this.i, de = a;
            break;
          case p:
            return this.text += B.slice(j), !1;
        }
        if (de === y)
          return this.text += B.slice(j, this.prevI), !0;
      }
    }
    /**
     * Capture characters that satisfy ``isNameChar`` into the ``name`` field of
     * this parser.
     *
     * @return The character code that made the test fail, or ``EOC`` if we hit
     * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
     * instead.
     */
    captureNameChars() {
      const { chunk: y, i: j } = this;
      for (; ; ) {
        const B = this.getCode();
        if (B === p)
          return this.name += y.slice(j), p;
        if (!f(B))
          return this.name += y.slice(j, this.prevI), B === S ? a : B;
      }
    }
    /**
     * Skip white spaces.
     *
     * @return The character that ended the skip, or ``EOC`` if we hit
     * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
     * instead.
     */
    skipSpaces() {
      for (; ; ) {
        const y = this.getCodeNorm();
        if (y === p || !r(y))
          return y;
      }
    }
    setXMLVersion(y) {
      this.currentXMLVersion = y, y === "1.0" ? (this.isChar = s, this.getCode = this.getCode10) : (this.isChar = u, this.getCode = this.getCode11);
    }
    // STATE ENGINE METHODS
    // This needs to be a state separate from S_BEGIN_WHITESPACE because we want
    // to be sure never to come back to this state later.
    sBegin() {
      this.chunk.charCodeAt(0) === 65279 && (this.i++, this.column++), this.state = D;
    }
    sBeginWhitespace() {
      const y = this.i, j = this.skipSpaces();
      switch (this.prevI !== y && (this.xmlDeclPossible = !1), j) {
        case Ge:
          if (this.state = z, this.text.length !== 0)
            throw new Error("no-empty text at start");
          break;
        case p:
          break;
        default:
          this.unget(), this.state = le, this.xmlDeclPossible = !1;
      }
    }
    sDoctype() {
      var y;
      const j = this.captureTo(ne);
      switch (j) {
        case De: {
          (y = this.doctypeHandler) === null || y === void 0 || y.call(this, this.text), this.text = "", this.state = le, this.doctype = !0;
          break;
        }
        case p:
          break;
        default:
          this.text += String.fromCodePoint(j), j === zt ? this.state = k : _(j) && (this.state = U, this.q = j);
      }
    }
    sDoctypeQuote() {
      const y = this.q;
      this.captureToChar(y) && (this.text += String.fromCodePoint(y), this.q = null, this.state = R);
    }
    sDTD() {
      const y = this.captureTo(se);
      y !== p && (this.text += String.fromCodePoint(y), y === Je ? this.state = R : y === Ge ? this.state = oe : _(y) && (this.state = q, this.q = y));
    }
    sDTDQuoted() {
      const y = this.q;
      this.captureToChar(y) && (this.text += String.fromCodePoint(y), this.state = k, this.q = null);
    }
    sDTDOpenWaka() {
      const y = this.getCodeNorm();
      switch (this.text += String.fromCodePoint(y), y) {
        case M:
          this.state = L, this.openWakaBang = "";
          break;
        case Pe:
          this.state = ae;
          break;
        default:
          this.state = k;
      }
    }
    sDTDOpenWakaBang() {
      const y = String.fromCodePoint(this.getCodeNorm()), j = this.openWakaBang += y;
      this.text += y, j !== "-" && (this.state = j === "--" ? O : k, this.openWakaBang = "");
    }
    sDTDComment() {
      this.captureToChar(Te) && (this.text += "-", this.state = Z);
    }
    sDTDCommentEnding() {
      const y = this.getCodeNorm();
      this.text += String.fromCodePoint(y), this.state = y === Te ? $ : O;
    }
    sDTDCommentEnded() {
      const y = this.getCodeNorm();
      this.text += String.fromCodePoint(y), y === De ? this.state = k : (this.fail("malformed comment."), this.state = O);
    }
    sDTDPI() {
      this.captureToChar(Pe) && (this.text += "?", this.state = fe);
    }
    sDTDPIEnding() {
      const y = this.getCodeNorm();
      this.text += String.fromCodePoint(y), y === De && (this.state = k);
    }
    sText() {
      this.tags.length !== 0 ? this.handleTextInRoot() : this.handleTextOutsideRoot();
    }
    sEntity() {
      let { i: y } = this;
      const { chunk: j } = this;
      e:
        for (; ; )
          switch (this.getCode()) {
            case S:
              this.entity += `${j.slice(y, this.prevI)}
`, y = this.i;
              break;
            case Ae: {
              const { entityReturnState: B } = this, de = this.entity + j.slice(y, this.prevI);
              this.state = B;
              let Re;
              de === "" ? (this.fail("empty entity name."), Re = "&;") : (Re = this.parseEntity(de), this.entity = ""), (B !== le || this.textHandler !== void 0) && (this.text += Re);
              break e;
            }
            case p:
              this.entity += j.slice(y);
              break e;
          }
    }
    sOpenWaka() {
      const y = this.getCode();
      if (o(y))
        this.state = ie, this.unget(), this.xmlDeclPossible = !1;
      else
        switch (y) {
          case Fe:
            this.state = Oe, this.xmlDeclPossible = !1;
            break;
          case M:
            this.state = he, this.openWakaBang = "", this.xmlDeclPossible = !1;
            break;
          case Pe:
            this.state = Ee;
            break;
          default:
            this.fail("disallowed character in tag name"), this.state = le, this.xmlDeclPossible = !1;
        }
    }
    sOpenWakaBang() {
      switch (this.openWakaBang += String.fromCodePoint(this.getCodeNorm()), this.openWakaBang) {
        case "[CDATA[":
          !this.sawRoot && !this.reportedTextBeforeRoot && (this.fail("text data outside of root node."), this.reportedTextBeforeRoot = !0), this.closedRoot && !this.reportedTextAfterRoot && (this.fail("text data outside of root node."), this.reportedTextAfterRoot = !0), this.state = Q, this.openWakaBang = "";
          break;
        case "--":
          this.state = T, this.openWakaBang = "";
          break;
        case "DOCTYPE":
          this.state = R, (this.doctype || this.sawRoot) && this.fail("inappropriately located doctype declaration."), this.openWakaBang = "";
          break;
        default:
          this.openWakaBang.length >= 7 && this.fail("incorrect syntax.");
      }
    }
    sComment() {
      this.captureToChar(Te) && (this.state = G);
    }
    sCommentEnding() {
      var y;
      const j = this.getCodeNorm();
      j === Te ? (this.state = re, (y = this.commentHandler) === null || y === void 0 || y.call(this, this.text), this.text = "") : (this.text += `-${String.fromCodePoint(j)}`, this.state = T);
    }
    sCommentEnded() {
      const y = this.getCodeNorm();
      y !== De ? (this.fail("malformed comment."), this.text += `--${String.fromCodePoint(y)}`, this.state = T) : this.state = le;
    }
    sCData() {
      this.captureToChar(Je) && (this.state = ce);
    }
    sCDataEnding() {
      const y = this.getCodeNorm();
      y === Je ? this.state = _e : (this.text += `]${String.fromCodePoint(y)}`, this.state = Q);
    }
    sCDataEnding2() {
      var y;
      const j = this.getCodeNorm();
      switch (j) {
        case De: {
          (y = this.cdataHandler) === null || y === void 0 || y.call(this, this.text), this.text = "", this.state = le;
          break;
        }
        case Je:
          this.text += "]";
          break;
        default:
          this.text += `]]${String.fromCodePoint(j)}`, this.state = Q;
      }
    }
    // We need this separate state to check the first character fo the pi target
    // with this.nameStartCheck which allows less characters than this.nameCheck.
    sPIFirstChar() {
      const y = this.getCodeNorm();
      this.nameStartCheck(y) ? (this.piTarget += String.fromCodePoint(y), this.state = ye) : y === Pe || r(y) ? (this.fail("processing instruction without a target."), this.state = y === Pe ? X : H) : (this.fail("disallowed character in processing instruction name."), this.piTarget += String.fromCodePoint(y), this.state = ye);
    }
    sPIRest() {
      const { chunk: y, i: j } = this;
      for (; ; ) {
        const B = this.getCodeNorm();
        if (B === p) {
          this.piTarget += y.slice(j);
          return;
        }
        if (!this.nameCheck(B)) {
          this.piTarget += y.slice(j, this.prevI);
          const de = B === Pe;
          de || r(B) ? this.piTarget === "xml" ? (this.xmlDeclPossible || this.fail("an XML declaration must be at the start of the document."), this.state = de ? J : ue) : this.state = de ? X : H : (this.fail("disallowed character in processing instruction name."), this.piTarget += String.fromCodePoint(B));
          break;
        }
      }
    }
    sPIBody() {
      if (this.text.length === 0) {
        const y = this.getCodeNorm();
        y === Pe ? this.state = X : r(y) || (this.text = String.fromCodePoint(y));
      } else this.captureToChar(Pe) && (this.state = X);
    }
    sPIEnding() {
      var y;
      const j = this.getCodeNorm();
      if (j === De) {
        const { piTarget: B } = this;
        B.toLowerCase() === "xml" && this.fail("the XML declaration must appear at the start of the document."), (y = this.piHandler) === null || y === void 0 || y.call(this, {
          target: B,
          body: this.text
        }), this.piTarget = this.text = "", this.state = le;
      } else j === Pe ? this.text += "?" : (this.text += `?${String.fromCodePoint(j)}`, this.state = H);
      this.xmlDeclPossible = !1;
    }
    sXMLDeclNameStart() {
      const y = this.skipSpaces();
      if (y === Pe) {
        this.state = J;
        return;
      }
      y !== p && (this.state = ge, this.name = String.fromCodePoint(y));
    }
    sXMLDeclName() {
      const y = this.captureTo(pe);
      if (y === Pe) {
        this.state = J, this.name += this.text, this.text = "", this.fail("XML declaration is incomplete.");
        return;
      }
      if (r(y) || y === Ze) {
        if (this.name += this.text, this.text = "", !this.xmlDeclExpects.includes(this.name))
          switch (this.name.length) {
            case 0:
              this.fail("did not expect any more name/value pairs.");
              break;
            case 1:
              this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);
              break;
            default:
              this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`);
          }
        this.state = y === Ze ? C : be;
      }
    }
    sXMLDeclEq() {
      const y = this.getCodeNorm();
      if (y === Pe) {
        this.state = J, this.fail("XML declaration is incomplete.");
        return;
      }
      r(y) || (y !== Ze && this.fail("value required."), this.state = C);
    }
    sXMLDeclValueStart() {
      const y = this.getCodeNorm();
      if (y === Pe) {
        this.state = J, this.fail("XML declaration is incomplete.");
        return;
      }
      r(y) || (_(y) ? this.q = y : (this.fail("value must be quoted."), this.q = I), this.state = P);
    }
    sXMLDeclValue() {
      const y = this.captureTo([this.q, Pe]);
      if (y === Pe) {
        this.state = J, this.text = "", this.fail("XML declaration is incomplete.");
        return;
      }
      if (y === p)
        return;
      const j = this.text;
      switch (this.text = "", this.name) {
        case "version": {
          this.xmlDeclExpects = ["encoding", "standalone"];
          const B = j;
          this.xmlDecl.version = B, /^1\.[0-9]+$/.test(B) ? this.opt.forceXMLVersion || this.setXMLVersion(B) : this.fail("version number must match /^1\\.[0-9]+$/.");
          break;
        }
        case "encoding":
          /^[A-Za-z][A-Za-z0-9._-]*$/.test(j) || this.fail("encoding value must match 	/^[A-Za-z0-9][A-Za-z0-9._-]*$/."), this.xmlDeclExpects = ["standalone"], this.xmlDecl.encoding = j;
          break;
        case "standalone":
          j !== "yes" && j !== "no" && this.fail('standalone value must match "yes" or "no".'), this.xmlDeclExpects = [], this.xmlDecl.standalone = j;
          break;
      }
      this.name = "", this.state = W;
    }
    sXMLDeclSeparator() {
      const y = this.getCodeNorm();
      if (y === Pe) {
        this.state = J;
        return;
      }
      r(y) || (this.fail("whitespace required."), this.unget()), this.state = ue;
    }
    sXMLDeclEnding() {
      var y;
      this.getCodeNorm() === De ? (this.piTarget !== "xml" ? this.fail("processing instructions are not allowed before root.") : this.name !== "version" && this.xmlDeclExpects.includes("version") && this.fail("XML declaration must contain a version."), (y = this.xmldeclHandler) === null || y === void 0 || y.call(this, this.xmlDecl), this.name = "", this.piTarget = this.text = "", this.state = le) : this.fail("The character ? is disallowed anywhere in XML declarations."), this.xmlDeclPossible = !1;
    }
    sOpenTag() {
      var y;
      const j = this.captureNameChars();
      if (j === p)
        return;
      const B = this.tag = {
        name: this.name,
        attributes: /* @__PURE__ */ Object.create(null)
      };
      switch (this.name = "", this.xmlnsOpt && (this.topNS = B.ns = /* @__PURE__ */ Object.create(null)), (y = this.openTagStartHandler) === null || y === void 0 || y.call(this, B), this.sawRoot = !0, !this.fragmentOpt && this.closedRoot && this.fail("documents may contain only one root."), j) {
        case De:
          this.openTag();
          break;
        case Fe:
          this.state = te;
          break;
        default:
          r(j) || this.fail("disallowed character in tag name."), this.state = v;
      }
    }
    sOpenTagSlash() {
      this.getCode() === De ? this.openSelfClosingTag() : (this.fail("forward-slash in opening tag not followed by >."), this.state = v);
    }
    sAttrib() {
      const y = this.skipSpaces();
      y !== p && (o(y) ? (this.unget(), this.state = Y) : y === De ? this.openTag() : y === Fe ? this.state = te : this.fail("disallowed character in attribute name."));
    }
    sAttribName() {
      const y = this.captureNameChars();
      y === Ze ? this.state = V : r(y) ? this.state = ee : y === De ? (this.fail("attribute without value."), this.pushAttrib(this.name, this.name), this.name = this.text = "", this.openTag()) : y !== p && this.fail("disallowed character in attribute name.");
    }
    sAttribNameSawWhite() {
      const y = this.skipSpaces();
      switch (y) {
        case p:
          return;
        case Ze:
          this.state = V;
          break;
        default:
          this.fail("attribute without value."), this.text = "", this.name = "", y === De ? this.openTag() : o(y) ? (this.unget(), this.state = Y) : (this.fail("disallowed character in attribute name."), this.state = v);
      }
    }
    sAttribValue() {
      const y = this.getCodeNorm();
      _(y) ? (this.q = y, this.state = Se) : r(y) || (this.fail("unquoted attribute value."), this.state = xe, this.unget());
    }
    sAttribValueQuoted() {
      const { q: y, chunk: j } = this;
      let { i: B } = this;
      for (; ; )
        switch (this.getCode()) {
          case y:
            this.pushAttrib(this.name, this.text + j.slice(B, this.prevI)), this.name = this.text = "", this.q = null, this.state = je;
            return;
          case me:
            this.text += j.slice(B, this.prevI), this.state = we, this.entityReturnState = Se;
            return;
          case a:
          case S:
          case n:
            this.text += `${j.slice(B, this.prevI)} `, B = this.i;
            break;
          case Ge:
            this.text += j.slice(B, this.prevI), this.fail("disallowed character.");
            return;
          case p:
            this.text += j.slice(B);
            return;
        }
    }
    sAttribValueClosed() {
      const y = this.getCodeNorm();
      r(y) ? this.state = v : y === De ? this.openTag() : y === Fe ? this.state = te : o(y) ? (this.fail("no whitespace between attributes."), this.unget(), this.state = Y) : this.fail("disallowed character in attribute name.");
    }
    sAttribValueUnquoted() {
      const y = this.captureTo($e);
      switch (y) {
        case me:
          this.state = we, this.entityReturnState = xe;
          break;
        case Ge:
          this.fail("disallowed character.");
          break;
        case p:
          break;
        default:
          this.text.includes("]]>") && this.fail('the string "]]>" is disallowed in char data.'), this.pushAttrib(this.name, this.text), this.name = this.text = "", y === De ? this.openTag() : this.state = v;
      }
    }
    sCloseTag() {
      const y = this.captureNameChars();
      y === De ? this.closeTag() : r(y) ? this.state = c : y !== p && this.fail("disallowed character in closing tag.");
    }
    sCloseTagSawWhite() {
      switch (this.skipSpaces()) {
        case De:
          this.closeTag();
          break;
        case p:
          break;
        default:
          this.fail("disallowed character in closing tag.");
      }
    }
    // END OF STATE ENGINE METHODS
    handleTextInRoot() {
      let { i: y, forbiddenState: j } = this;
      const { chunk: B, textHandler: de } = this;
      e:
        for (; ; )
          switch (this.getCode()) {
            case Ge: {
              if (this.state = z, de !== void 0) {
                const { text: Re } = this, Ne = B.slice(y, this.prevI);
                Re.length !== 0 ? (de(Re + Ne), this.text = "") : Ne.length !== 0 && de(Ne);
              }
              j = ze;
              break e;
            }
            case me:
              this.state = we, this.entityReturnState = le, de !== void 0 && (this.text += B.slice(y, this.prevI)), j = ze;
              break e;
            case Je:
              switch (j) {
                case ze:
                  j = Tt;
                  break;
                case Tt:
                  j = dt;
                  break;
                case dt:
                  break;
                default:
                  throw new Error("impossible state");
              }
              break;
            case De:
              j === dt && this.fail('the string "]]>" is disallowed in char data.'), j = ze;
              break;
            case S:
              de !== void 0 && (this.text += `${B.slice(y, this.prevI)}
`), y = this.i, j = ze;
              break;
            case p:
              de !== void 0 && (this.text += B.slice(y));
              break e;
            default:
              j = ze;
          }
      this.forbiddenState = j;
    }
    handleTextOutsideRoot() {
      let { i: y } = this;
      const { chunk: j, textHandler: B } = this;
      let de = !1;
      e:
        for (; ; ) {
          const Re = this.getCode();
          switch (Re) {
            case Ge: {
              if (this.state = z, B !== void 0) {
                const { text: Ne } = this, ke = j.slice(y, this.prevI);
                Ne.length !== 0 ? (B(Ne + ke), this.text = "") : ke.length !== 0 && B(ke);
              }
              break e;
            }
            case me:
              this.state = we, this.entityReturnState = le, B !== void 0 && (this.text += j.slice(y, this.prevI)), de = !0;
              break e;
            case S:
              B !== void 0 && (this.text += `${j.slice(y, this.prevI)}
`), y = this.i;
              break;
            case p:
              B !== void 0 && (this.text += j.slice(y));
              break e;
            default:
              r(Re) || (de = !0);
          }
        }
      de && (!this.sawRoot && !this.reportedTextBeforeRoot && (this.fail("text data outside of root node."), this.reportedTextBeforeRoot = !0), this.closedRoot && !this.reportedTextAfterRoot && (this.fail("text data outside of root node."), this.reportedTextAfterRoot = !0));
    }
    pushAttribNS(y, j) {
      var B;
      const { prefix: de, local: Re } = this.qname(y), Ne = { name: y, prefix: de, local: Re, value: j };
      if (this.attribList.push(Ne), (B = this.attributeHandler) === null || B === void 0 || B.call(this, Ne), de === "xmlns") {
        const ke = j.trim();
        this.currentXMLVersion === "1.0" && ke === "" && this.fail("invalid attempt to undefine prefix in XML 1.0"), this.topNS[Re] = ke, Me(this, Re, ke);
      } else if (y === "xmlns") {
        const ke = j.trim();
        this.topNS[""] = ke, Me(this, "", ke);
      }
    }
    pushAttribPlain(y, j) {
      var B;
      const de = { name: y, value: j };
      this.attribList.push(de), (B = this.attributeHandler) === null || B === void 0 || B.call(this, de);
    }
    /**
     * End parsing. This performs final well-formedness checks and resets the
     * parser to a clean state.
     *
     * @returns this
     */
    end() {
      var y, j;
      this.sawRoot || this.fail("document must contain a root element.");
      const { tags: B } = this;
      for (; B.length > 0; ) {
        const Re = B.pop();
        this.fail(`unclosed tag: ${Re.name}`);
      }
      this.state !== m && this.state !== le && this.fail("unexpected end.");
      const { text: de } = this;
      return de.length !== 0 && ((y = this.textHandler) === null || y === void 0 || y.call(this, de), this.text = ""), this._closed = !0, (j = this.endHandler) === null || j === void 0 || j.call(this), this._init(), this;
    }
    /**
     * Resolve a namespace prefix.
     *
     * @param prefix The prefix to resolve.
     *
     * @returns The namespace URI or ``undefined`` if the prefix is not defined.
     */
    resolve(y) {
      var j, B;
      let de = this.topNS[y];
      if (de !== void 0)
        return de;
      const { tags: Re } = this;
      for (let Ne = Re.length - 1; Ne >= 0; Ne--)
        if (de = Re[Ne].ns[y], de !== void 0)
          return de;
      return de = this.ns[y], de !== void 0 ? de : (B = (j = this.opt).resolvePrefix) === null || B === void 0 ? void 0 : B.call(j, y);
    }
    /**
     * Parse a qname into its prefix and local name parts.
     *
     * @param name The name to parse
     *
     * @returns
     */
    qname(y) {
      const j = y.indexOf(":");
      if (j === -1)
        return { prefix: "", local: y };
      const B = y.slice(j + 1), de = y.slice(0, j);
      return (de === "" || B === "" || B.includes(":")) && this.fail(`malformed name: ${y}.`), { prefix: de, local: B };
    }
    processAttribsNS() {
      var y;
      const { attribList: j } = this, B = this.tag;
      {
        const { prefix: Ne, local: ke } = this.qname(B.name);
        B.prefix = Ne, B.local = ke;
        const pt = B.uri = (y = this.resolve(Ne)) !== null && y !== void 0 ? y : "";
        Ne !== "" && (Ne === "xmlns" && this.fail('tags may not have "xmlns" as prefix.'), pt === "" && (this.fail(`unbound namespace prefix: ${JSON.stringify(Ne)}.`), B.uri = Ne));
      }
      if (j.length === 0)
        return;
      const { attributes: de } = B, Re = /* @__PURE__ */ new Set();
      for (const Ne of j) {
        const { name: ke, prefix: pt, local: cs } = Ne;
        let _t, Nt;
        pt === "" ? (_t = ke === "xmlns" ? w : "", Nt = ke) : (_t = this.resolve(pt), _t === void 0 && (this.fail(`unbound namespace prefix: ${JSON.stringify(pt)}.`), _t = pt), Nt = `{${_t}}${cs}`), Re.has(Nt) && this.fail(`duplicate attribute: ${Nt}.`), Re.add(Nt), Ne.uri = _t, de[ke] = Ne;
      }
      this.attribList = [];
    }
    processAttribsPlain() {
      const { attribList: y } = this, j = this.tag.attributes;
      for (const { name: B, value: de } of y)
        j[B] !== void 0 && this.fail(`duplicate attribute: ${B}.`), j[B] = de;
      this.attribList = [];
    }
    /**
     * Handle a complete open tag. This parser code calls this once it has seen
     * the whole tag. This method checks for well-formeness and then emits
     * ``onopentag``.
     */
    openTag() {
      var y;
      this.processAttribs();
      const { tags: j } = this, B = this.tag;
      B.isSelfClosing = !1, (y = this.openTagHandler) === null || y === void 0 || y.call(this, B), j.push(B), this.state = le, this.name = "";
    }
    /**
     * Handle a complete self-closing tag. This parser code calls this once it has
     * seen the whole tag. This method checks for well-formeness and then emits
     * ``onopentag`` and ``onclosetag``.
     */
    openSelfClosingTag() {
      var y, j, B;
      this.processAttribs();
      const { tags: de } = this, Re = this.tag;
      Re.isSelfClosing = !0, (y = this.openTagHandler) === null || y === void 0 || y.call(this, Re), (j = this.closeTagHandler) === null || j === void 0 || j.call(this, Re), (this.tag = (B = de[de.length - 1]) !== null && B !== void 0 ? B : null) === null && (this.closedRoot = !0), this.state = le, this.name = "";
    }
    /**
     * Handle a complete close tag. This parser code calls this once it has seen
     * the whole tag. This method checks for well-formeness and then emits
     * ``onclosetag``.
     */
    closeTag() {
      const { tags: y, name: j } = this;
      if (this.state = le, this.name = "", j === "") {
        this.fail("weird empty close tag."), this.text += "</>";
        return;
      }
      const B = this.closeTagHandler;
      let de = y.length;
      for (; de-- > 0; ) {
        const Re = this.tag = y.pop();
        if (this.topNS = Re.ns, B == null || B(Re), Re.name === j)
          break;
        this.fail("unexpected close tag.");
      }
      de === 0 ? this.closedRoot = !0 : de < 0 && (this.fail(`unmatched closing tag: ${j}.`), this.text += `</${j}>`);
    }
    /**
     * Resolves an entity. Makes any necessary well-formedness checks.
     *
     * @param entity The entity to resolve.
     *
     * @returns The parsed entity.
     */
    parseEntity(y) {
      if (y[0] !== "#") {
        const B = this.ENTITIES[y];
        return B !== void 0 ? B : (this.fail(this.isName(y) ? "undefined entity." : "disallowed character in entity name."), `&${y};`);
      }
      let j = NaN;
      return y[1] === "x" && /^#x[0-9a-f]+$/i.test(y) ? j = parseInt(y.slice(2), 16) : /^#[0-9]+$/.test(y) && (j = parseInt(y.slice(1), 10)), this.isChar(j) ? String.fromCodePoint(j) : (this.fail("malformed character entity."), `&${y};`);
    }
  }
  return at.SaxesParser = Ft, at;
}
var jt = {}, fn;
function Gs() {
  if (fn) return jt;
  fn = 1, Object.defineProperty(jt, "__esModule", { value: !0 }), jt.ParseError = void 0;
  let i = class extends Error {
    constructor(t, r) {
      const s = t.saxParser;
      super(t.trackPosition ? `Line ${s.line} column ${s.column + 1}: ${r}` : r);
    }
  };
  return jt.ParseError = i, jt;
}
var ot = {}, $t = {}, cn;
function zn() {
  if (cn) return $t;
  cn = 1, Object.defineProperty($t, "__esModule", { value: !0 }), $t.BlankNode = void 0;
  let i = class {
    constructor(t) {
      this.termType = "BlankNode", this.value = t;
    }
    equals(t) {
      return !!t && t.termType === "BlankNode" && t.value === this.value;
    }
  };
  return $t.BlankNode = i, $t;
}
var Ot = {}, Bt = {}, dn;
function Xn() {
  if (dn) return Bt;
  dn = 1, Object.defineProperty(Bt, "__esModule", { value: !0 }), Bt.DefaultGraph = void 0;
  let i = class {
    constructor() {
      this.termType = "DefaultGraph", this.value = "";
    }
    equals(t) {
      return !!t && t.termType === "DefaultGraph";
    }
  };
  return Bt.DefaultGraph = i, i.INSTANCE = new i(), Bt;
}
var Mt = {}, kt = {}, hn;
function di() {
  if (hn) return kt;
  hn = 1, Object.defineProperty(kt, "__esModule", { value: !0 }), kt.NamedNode = void 0;
  let i = class {
    constructor(t) {
      this.termType = "NamedNode", this.value = t;
    }
    equals(t) {
      return !!t && t.termType === "NamedNode" && t.value === this.value;
    }
  };
  return kt.NamedNode = i, kt;
}
var pn;
function Kn() {
  if (pn) return Mt;
  pn = 1, Object.defineProperty(Mt, "__esModule", { value: !0 }), Mt.Literal = void 0;
  const i = di();
  let e = class ii {
    constructor(r, s) {
      this.termType = "Literal", this.value = r, typeof s == "string" ? (this.language = s, this.datatype = ii.RDF_LANGUAGE_STRING) : s ? (this.language = "", this.datatype = s) : (this.language = "", this.datatype = ii.XSD_STRING);
    }
    equals(r) {
      return !!r && r.termType === "Literal" && r.value === this.value && r.language === this.language && this.datatype.equals(r.datatype);
    }
  };
  return Mt.Literal = e, e.RDF_LANGUAGE_STRING = new i.NamedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#langString"), e.XSD_STRING = new i.NamedNode("http://www.w3.org/2001/XMLSchema#string"), Mt;
}
var Ut = {}, _n;
function Yn() {
  if (_n) return Ut;
  _n = 1, Object.defineProperty(Ut, "__esModule", { value: !0 }), Ut.Quad = void 0;
  let i = class {
    constructor(t, r, s, o) {
      this.termType = "Quad", this.value = "", this.subject = t, this.predicate = r, this.object = s, this.graph = o;
    }
    equals(t) {
      return !!t && (t.termType === "Quad" || !t.termType) && this.subject.equals(t.subject) && this.predicate.equals(t.predicate) && this.object.equals(t.object) && this.graph.equals(t.graph);
    }
  };
  return Ut.Quad = i, Ut;
}
var qt = {}, bn;
function Zn() {
  if (bn) return qt;
  bn = 1, Object.defineProperty(qt, "__esModule", { value: !0 }), qt.Variable = void 0;
  let i = class {
    constructor(t) {
      this.termType = "Variable", this.value = t;
    }
    equals(t) {
      return !!t && t.termType === "Variable" && t.value === this.value;
    }
  };
  return qt.Variable = i, qt;
}
var gn;
function Hs() {
  if (gn) return Ot;
  gn = 1, Object.defineProperty(Ot, "__esModule", { value: !0 }), Ot.DataFactory = void 0;
  const i = zn(), e = Xn(), t = Kn(), r = di(), s = Yn(), o = Zn();
  let f = 0, l = class {
    constructor(u) {
      this.blankNodeCounter = 0, u = u || {}, this.blankNodePrefix = u.blankNodePrefix || `df_${f++}_`;
    }
    /**
     * @param value The IRI for the named node.
     * @return A new instance of NamedNode.
     * @see NamedNode
     */
    namedNode(u) {
      return new r.NamedNode(u);
    }
    /**
     * @param value The optional blank node identifier.
     * @return A new instance of BlankNode.
     *         If the `value` parameter is undefined a new identifier
     *         for the blank node is generated for each call.
     * @see BlankNode
     */
    blankNode(u) {
      return new i.BlankNode(u || `${this.blankNodePrefix}${this.blankNodeCounter++}`);
    }
    /**
     * @param value              The literal value.
     * @param languageOrDatatype The optional language or datatype.
     *                           If `languageOrDatatype` is a NamedNode,
     *                           then it is used for the value of `NamedNode.datatype`.
     *                           Otherwise `languageOrDatatype` is used for the value
     *                           of `NamedNode.language`.
     * @return A new instance of Literal.
     * @see Literal
     */
    literal(u, h) {
      return new t.Literal(u, h);
    }
    /**
     * This method is optional.
     * @param value The variable name
     * @return A new instance of Variable.
     * @see Variable
     */
    variable(u) {
      return new o.Variable(u);
    }
    /**
     * @return An instance of DefaultGraph.
     */
    defaultGraph() {
      return e.DefaultGraph.INSTANCE;
    }
    /**
     * @param subject   The quad subject term.
     * @param predicate The quad predicate term.
     * @param object    The quad object term.
     * @param graph     The quad graph term.
     * @return A new instance of Quad.
     * @see Quad
     */
    quad(u, h, d, F) {
      return new s.Quad(u, h, d, F || this.defaultGraph());
    }
    /**
     * Create a deep copy of the given term using this data factory.
     * @param original An RDF term.
     * @return A deep copy of the given term.
     */
    fromTerm(u) {
      switch (u.termType) {
        case "NamedNode":
          return this.namedNode(u.value);
        case "BlankNode":
          return this.blankNode(u.value);
        case "Literal":
          return u.language ? this.literal(u.value, u.language) : u.datatype.equals(t.Literal.XSD_STRING) ? this.literal(u.value) : this.literal(u.value, this.fromTerm(u.datatype));
        case "Variable":
          return this.variable(u.value);
        case "DefaultGraph":
          return this.defaultGraph();
        case "Quad":
          return this.quad(this.fromTerm(u.subject), this.fromTerm(u.predicate), this.fromTerm(u.object), this.fromTerm(u.graph));
      }
    }
    /**
     * Create a deep copy of the given quad using this data factory.
     * @param original An RDF quad.
     * @return A deep copy of the given quad.
     */
    fromQuad(u) {
      return this.fromTerm(u);
    }
    /**
     * Reset the internal blank node counter.
     */
    resetBlankNodeCounter() {
      this.blankNodeCounter = 0;
    }
  };
  return Ot.DataFactory = l, Ot;
}
var yn;
function Vs() {
  return yn || (yn = 1, (function(i) {
    var e = ot && ot.__createBinding || (Object.create ? (function(r, s, o, f) {
      f === void 0 && (f = o);
      var l = Object.getOwnPropertyDescriptor(s, o);
      (!l || ("get" in l ? !s.__esModule : l.writable || l.configurable)) && (l = { enumerable: !0, get: function() {
        return s[o];
      } }), Object.defineProperty(r, f, l);
    }) : (function(r, s, o, f) {
      f === void 0 && (f = o), r[f] = s[o];
    })), t = ot && ot.__exportStar || function(r, s) {
      for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && e(s, r, o);
    };
    Object.defineProperty(i, "__esModule", { value: !0 }), t(zn(), i), t(Hs(), i), t(Xn(), i), t(Kn(), i), t(di(), i), t(Yn(), i), t(Zn(), i);
  })(ot)), ot;
}
var lt = {}, Kr = {}, wn;
function Qs() {
  return wn || (wn = 1, (function(i) {
    Object.defineProperty(i, "__esModule", { value: !0 }), i.validateIri = i.IriValidationStrategy = void 0;
    function e() {
      const l = "[!$&'()*+,;=]", b = "%[a-fA-F0-9]{2}", u = "([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])", h = `${u}\\.${u}\\.${u}\\.${u}`, d = "[a-fA-F0-9]{1,4}", F = `(${d}:${d}|${h})`, N = `((${d}:){6}${F}|::(${d}:){5}${F}|(${d})?::(${d}:){4}${F}|((${d}:){0,1}${d})?::(${d}:){3}${F}|((${d}:){0,2}${d})?::(${d}:){2}${F}|((${d}:){0,3}${d})?::${d}:${F}|((${d}:){0,4}${d})?::${F}|((${d}:){0,5}${d})?::${d}|((${d}:){0,6}${d})?::)`, w = `v[a-fA-F0-9]+\\.(${l}|${l}|":)+`, A = `\\[(${N}|${w})\\]`, x = "[0-9]*", p = "[a-zA-Z][a-zA-Z0-9+\\-.]*", m = "[-󰀀-󿿽􀀀-􏿽]", U = "[a-zA-Z0-9\\-._~ -퟿豈-﷏ﷰ-￯𐀀-🿽𠀀-𯿽𰀀-𿿽񀀀-񏿽񐀀-񟿽񠀀-񯿽񰀀-񿿽򀀀-򏿽򐀀-򟿽򠀀-򯿽򰀀-򿿽󀀀-󏿽󐀀-󟿽󡀀-󯿽]", k = `(${U}|${b}|${l}|[:@])*`, q = `(${k}|[\\/?])*`, oe = `(${k}|${m}|[\\/?])*`, L = `(${k})+`, O = `(${k})*`, Z = "", $ = `${L}(\\/${O})*`, ae = `\\/(${L}(\\/${O})*)?`, fe = `(\\/${O})*`, le = `(${U}|${b}|${l})*`, we = `(${A}|${h}|${le})`, T = `(\\/\\/${`(${`(${U}|${b}|${l}|:)*`}@)?${we}(:${x})?`}${fe}|${ae}|${$}|${Z})`, G = `^${p}:${T}(\\?${oe})?(#${q})?$`;
      return new RegExp(G, "u");
    }
    const t = e(), r = /^[A-Za-z][\d+-.A-Za-z]*:[^\u0000-\u0020"<>\\^`{|}]*$/u;
    var s;
    (function(f) {
      f.Strict = "strict", f.Pragmatic = "pragmatic", f.None = "none";
    })(s = i.IriValidationStrategy || (i.IriValidationStrategy = {}));
    function o(f, l = s.Strict) {
      switch (l) {
        case s.Strict:
          return t.test(f) ? void 0 : new Error(`Invalid IRI according to RFC 3987: '${f}'`);
        case s.Pragmatic:
          return r.test(f) ? void 0 : new Error(`Invalid IRI according to RDF Turtle: '${f}'`);
        case s.None:
          return;
        default:
          return new Error(`Not supported validation strategy "${l}"`);
      }
    }
    i.validateIri = o;
  })(Kr)), Kr;
}
var mn;
function zs() {
  return mn || (mn = 1, (function(i) {
    var e = lt && lt.__createBinding || (Object.create ? (function(r, s, o, f) {
      f === void 0 && (f = o);
      var l = Object.getOwnPropertyDescriptor(s, o);
      (!l || ("get" in l ? !s.__esModule : l.writable || l.configurable)) && (l = { enumerable: !0, get: function() {
        return s[o];
      } }), Object.defineProperty(r, f, l);
    }) : (function(r, s, o, f) {
      f === void 0 && (f = o), r[f] = s[o];
    })), t = lt && lt.__exportStar || function(r, s) {
      for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && e(s, r, o);
    };
    Object.defineProperty(i, "__esModule", { value: !0 }), t(Qs(), i);
  })(lt)), lt;
}
var xn;
function Xs() {
  if (xn) return nt;
  xn = 1, Object.defineProperty(nt, "__esModule", { value: !0 }), nt.ParseType = nt.RdfXmlParser = void 0;
  const i = Ms(), e = Ws(), t = Gn(), r = /* @__PURE__ */ Gs(), s = Vs(), o = zs();
  let f = class ve extends t.Transform {
    constructor(u) {
      super({ readableObjectMode: !0 }), this.activeTagStack = [], this.nodeIds = {}, u && (Object.assign(this, u), this.options = u), this.dataFactory || (this.dataFactory = new s.DataFactory()), this.baseIRI || (this.baseIRI = ""), this.defaultGraph || (this.defaultGraph = this.dataFactory.defaultGraph()), this.validateUri !== !1 && (this.validateUri = !0), this.iriValidationStrategy || (this.iriValidationStrategy = this.validateUri ? o.IriValidationStrategy.Pragmatic : o.IriValidationStrategy.None), this.saxParser = new e.SaxesParser({ xmlns: !0, position: this.trackPosition }), this.attachSaxListeners();
    }
    /**
     * Parses the given text stream into a quad stream.
     * @param {NodeJS.EventEmitter} stream A text stream.
     * @return {RDF.Stream} A quad stream.
     */
    import(u) {
      const h = new t.PassThrough({ readableObjectMode: !0 });
      u.on("error", (F) => d.emit("error", F)), u.on("data", (F) => h.push(F)), u.on("end", () => h.push(null));
      const d = h.pipe(new ve(this.options));
      return d;
    }
    _transform(u, h, d) {
      try {
        this.saxParser.write(u);
      } catch (F) {
        return d(F);
      }
      d();
    }
    /**
     * Create a new parse error instance.
     * @param {string} message An error message.
     * @return {Error} An error instance.
     */
    newParseError(u) {
      return new r.ParseError(this, u);
    }
    /**
     * Convert the given value to a IRI by taking into account the baseIRI.
     *
     * This will follow the RDF/XML spec for converting values with baseIRIs to a IRI.
     *
     * @param {string} value The value to convert to an IRI.
     * @param {IActiveTag} activeTag The active tag.
     * @return {NamedNode} an IRI.
     */
    valueToUri(u, h) {
      return this.uriToNamedNode((0, i.resolve)(u, h.baseIRI));
    }
    /**
     * Convert the given value URI string to a named node.
     *
     * This throw an error if the URI is invalid.
     *
     * @param {string} uri A URI string.
     * @return {NamedNode} a named node.
     */
    uriToNamedNode(u) {
      const h = (0, o.validateIri)(u, this.iriValidationStrategy);
      if (h instanceof Error)
        throw this.newParseError(h.message);
      return this.dataFactory.namedNode(u);
    }
    /**
     * Validate the given value as an NCName: https://www.w3.org/TR/xml-names/#NT-NCName
     * If it is invalid, an error will thrown emitted.
     * @param {string} value A value.
     */
    validateNcname(u) {
      if (!ve.NCNAME_MATCHER.test(u))
        throw this.newParseError(`Not a valid NCName: ${u}`);
    }
    attachSaxListeners() {
      this.saxParser.on("error", (u) => this.emit("error", u)), this.saxParser.on("opentag", this.onTag.bind(this)), this.saxParser.on("text", this.onText.bind(this)), this.saxParser.on("cdata", this.onText.bind(this)), this.saxParser.on("closetag", this.onCloseTag.bind(this)), this.saxParser.on("doctype", this.onDoctype.bind(this));
    }
    /**
     * Handle the given tag.
     * @param {SaxesTagNS} tag A SAX tag.
     */
    onTag(u) {
      const h = this.activeTagStack.length ? this.activeTagStack[this.activeTagStack.length - 1] : null;
      let d = l.RESOURCE;
      if (h && (h.hadChildren = !0, d = h.childrenParseType), h && h.childrenStringTags) {
        const N = u.name;
        let w = "";
        for (const S in u.attributes)
          w += ` ${S}="${u.attributes[S].value}"`;
        const x = `<${`${N}${w}`}>`;
        h.childrenStringTags.push(x);
        const p = { childrenStringTags: h.childrenStringTags };
        p.childrenStringEmitClosingTag = `</${N}>`, this.activeTagStack.push(p);
        return;
      }
      const F = {};
      h ? (F.language = h.language, F.baseIRI = h.baseIRI) : F.baseIRI = this.baseIRI, this.activeTagStack.push(F), d === l.RESOURCE ? this.onTagResource(u, F, h, !h) : this.onTagProperty(u, F, h);
    }
    /**
     * Handle the given node element in resource-mode.
     * @param {SaxesTagNS} tag A SAX tag.
     * @param {IActiveTag} activeTag The currently active tag.
     * @param {IActiveTag} parentTag The parent tag or null.
     * @param {boolean} rootTag If we are currently processing the root tag.
     */
    onTagResource(u, h, d, F) {
      h.childrenParseType = l.PROPERTY;
      let N = !0;
      if (u.uri === ve.RDF) {
        if (!F && ve.FORBIDDEN_NODE_ELEMENTS.indexOf(u.local) >= 0)
          throw this.newParseError(`Illegal node element name: ${u.local}`);
        switch (u.local) {
          case "RDF":
            h.childrenParseType = l.RESOURCE;
          case "Description":
            N = !1;
        }
      }
      const w = [], A = [];
      let x = null, p = !1, S = !1, m = null;
      for (const D in u.attributes) {
        const R = u.attributes[D];
        if (d && R.uri === ve.RDF)
          switch (R.local) {
            case "about":
              if (x)
                throw this.newParseError(`Only one of rdf:about, rdf:nodeID and rdf:ID can be present, while ${R.value} and ${x} where found.`);
              x = R.value;
              continue;
            case "ID":
              if (x)
                throw this.newParseError(`Only one of rdf:about, rdf:nodeID and rdf:ID can be present, while ${R.value} and ${x} where found.`);
              this.validateNcname(R.value), x = "#" + R.value, p = !0;
              continue;
            case "nodeID":
              if (x)
                throw this.newParseError(`Only one of rdf:about, rdf:nodeID and rdf:ID can be present, while ${R.value} and ${x} where found.`);
              this.validateNcname(R.value), x = R.value, S = !0;
              continue;
            case "bagID":
              throw this.newParseError("rdf:bagID is not supported.");
            case "type":
              m = R.value;
              continue;
            case "aboutEach":
              throw this.newParseError("rdf:aboutEach is not supported.");
            case "aboutEachPrefix":
              throw this.newParseError("rdf:aboutEachPrefix is not supported.");
            case "li":
              throw this.newParseError("rdf:li on node elements are not supported.");
          }
        else if (R.uri === ve.XML) {
          if (R.local === "lang") {
            h.language = R.value === "" ? null : R.value.toLowerCase();
            continue;
          } else if (R.local === "base") {
            h.baseIRI = (0, i.resolve)(R.value, h.baseIRI);
            continue;
          }
        }
        R.prefix !== "xml" && R.prefix !== "xmlns" && (R.prefix !== "" || R.local !== "xmlns") && R.uri && (w.push(this.uriToNamedNode(R.uri + R.local)), A.push(R.value));
      }
      if (x !== null && (h.subject = S ? this.dataFactory.blankNode(x) : this.valueToUri(x, h), p && this.claimNodeId(h.subject)), h.subject || (h.subject = this.dataFactory.blankNode()), N) {
        const D = this.uriToNamedNode(u.uri + u.local);
        this.emitTriple(h.subject, this.dataFactory.namedNode(ve.RDF + "type"), D, d ? d.reifiedStatementId : null);
      }
      if (d) {
        if (d.predicate)
          if (d.childrenCollectionSubject) {
            const D = this.dataFactory.blankNode();
            this.emitTriple(d.childrenCollectionSubject, d.childrenCollectionPredicate, D, d.reifiedStatementId), this.emitTriple(D, this.dataFactory.namedNode(ve.RDF + "first"), h.subject, h.reifiedStatementId), d.childrenCollectionSubject = D, d.childrenCollectionPredicate = this.dataFactory.namedNode(ve.RDF + "rest");
          } else {
            this.emitTriple(d.subject, d.predicate, h.subject, d.reifiedStatementId);
            for (let D = 0; D < d.predicateSubPredicates.length; D++)
              this.emitTriple(h.subject, d.predicateSubPredicates[D], d.predicateSubObjects[D], null);
            d.predicateSubPredicates = [], d.predicateSubObjects = [], d.predicateEmitted = !0;
          }
        for (let D = 0; D < w.length; D++) {
          const R = this.dataFactory.literal(A[D], h.datatype || h.language);
          this.emitTriple(h.subject, w[D], R, d.reifiedStatementId);
        }
        m && this.emitTriple(h.subject, this.dataFactory.namedNode(ve.RDF + "type"), this.uriToNamedNode(m), null);
      }
    }
    /**
     * Handle the given property element in property-mode.
     * @param {SaxesTagNS} tag A SAX tag.
     * @param {IActiveTag} activeTag The currently active tag.
     * @param {IActiveTag} parentTag The parent tag or null.
     */
    onTagProperty(u, h, d) {
      if (h.childrenParseType = l.RESOURCE, h.subject = d.subject, u.uri === ve.RDF && u.local === "li" ? (d.listItemCounter || (d.listItemCounter = 1), h.predicate = this.uriToNamedNode(u.uri + "_" + d.listItemCounter++)) : h.predicate = this.uriToNamedNode(u.uri + u.local), u.uri === ve.RDF && ve.FORBIDDEN_PROPERTY_ELEMENTS.indexOf(u.local) >= 0)
        throw this.newParseError(`Illegal property element name: ${u.local}`);
      h.predicateSubPredicates = [], h.predicateSubObjects = [];
      let F = !1, N = !1, w = null, A = !0;
      const x = [], p = [];
      for (const S in u.attributes) {
        const m = u.attributes[S];
        if (m.uri === ve.RDF)
          switch (m.local) {
            case "resource":
              if (w)
                throw this.newParseError(`Found both rdf:resource (${m.value}) and rdf:nodeID (${w}).`);
              if (F)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:resource (${m.value})`);
              h.hadChildren = !0, w = m.value, A = !1;
              continue;
            case "datatype":
              if (N)
                throw this.newParseError(`Found both non-rdf:* property attributes and rdf:datatype (${m.value}).`);
              if (F)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:datatype (${m.value})`);
              h.datatype = this.valueToUri(m.value, h);
              continue;
            case "nodeID":
              if (N)
                throw this.newParseError(`Found both non-rdf:* property attributes and rdf:nodeID (${m.value}).`);
              if (h.hadChildren)
                throw this.newParseError(`Found both rdf:resource and rdf:nodeID (${m.value}).`);
              if (F)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:nodeID (${m.value})`);
              this.validateNcname(m.value), h.hadChildren = !0, w = m.value, A = !0;
              continue;
            case "bagID":
              throw this.newParseError("rdf:bagID is not supported.");
            case "parseType":
              if (N)
                throw this.newParseError("rdf:parseType is not allowed when non-rdf:* property attributes are present");
              if (h.datatype)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:datatype (${h.datatype.value})`);
              if (w)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:nodeID or rdf:resource (${w})`);
              if (m.value === "Resource") {
                F = !0, h.childrenParseType = l.PROPERTY;
                const D = this.dataFactory.blankNode();
                this.emitTriple(h.subject, h.predicate, D, h.reifiedStatementId), h.subject = D, h.predicate = null;
              } else m.value === "Collection" ? (F = !0, h.hadChildren = !0, h.childrenCollectionSubject = h.subject, h.childrenCollectionPredicate = h.predicate, A = !1) : m.value === "Literal" && (F = !0, h.childrenTagsToString = !0, h.childrenStringTags = []);
              continue;
            case "ID":
              this.validateNcname(m.value), h.reifiedStatementId = this.valueToUri("#" + m.value, h), this.claimNodeId(h.reifiedStatementId);
              continue;
          }
        else if (m.uri === ve.XML && m.local === "lang") {
          h.language = m.value === "" ? null : m.value.toLowerCase();
          continue;
        }
        if (m.prefix !== "xml" && m.prefix !== "xmlns" && (m.prefix !== "" || m.local !== "xmlns") && m.uri) {
          if (F || h.datatype)
            throw this.newParseError(`Found illegal rdf:* properties on property element with attribute: ${m.value}`);
          h.hadChildren = !0, N = !0, x.push(this.uriToNamedNode(m.uri + m.local)), p.push(this.dataFactory.literal(m.value, h.datatype || h.language));
        }
      }
      if (w !== null) {
        const S = h.subject;
        h.subject = A ? this.dataFactory.blankNode(w) : this.valueToUri(w, h), this.emitTriple(S, h.predicate, h.subject, h.reifiedStatementId);
        for (let m = 0; m < x.length; m++)
          this.emitTriple(h.subject, x[m], p[m], null);
        h.predicateEmitted = !0;
      } else A && (h.predicateSubPredicates = x, h.predicateSubObjects = p, h.predicateEmitted = !1);
    }
    /**
     * Emit the given triple to the stream.
     * @param {Term} subject A subject term.
     * @param {Term} predicate A predicate term.
     * @param {Term} object An object term.
     * @param {Term} statementId An optional resource that identifies the triple.
     *                           If truthy, then the given triple will also be emitted reified.
     */
    emitTriple(u, h, d, F) {
      this.push(this.dataFactory.quad(u, h, d, this.defaultGraph)), F && (this.push(this.dataFactory.quad(F, this.dataFactory.namedNode(ve.RDF + "type"), this.dataFactory.namedNode(ve.RDF + "Statement"), this.defaultGraph)), this.push(this.dataFactory.quad(F, this.dataFactory.namedNode(ve.RDF + "subject"), u, this.defaultGraph)), this.push(this.dataFactory.quad(F, this.dataFactory.namedNode(ve.RDF + "predicate"), h, this.defaultGraph)), this.push(this.dataFactory.quad(F, this.dataFactory.namedNode(ve.RDF + "object"), d, this.defaultGraph)));
    }
    /**
     * Register the given term as a node ID.
     * If one was already registered, this will emit an error.
     *
     * This is used to check duplicate occurrences of rdf:ID in scope of the baseIRI.
     * @param {Term} term An RDF term.
     */
    claimNodeId(u) {
      if (!this.allowDuplicateRdfIds) {
        if (this.nodeIds[u.value])
          throw this.newParseError(`Found multiple occurrences of rdf:ID='${u.value}'.`);
        this.nodeIds[u.value] = !0;
      }
    }
    /**
     * Handle the given text string.
     * @param {string} text A parsed text string.
     */
    onText(u) {
      const h = this.activeTagStack.length ? this.activeTagStack[this.activeTagStack.length - 1] : null;
      h && (h.childrenStringTags ? h.childrenStringTags.push(u) : h.predicate && (h.text = u));
    }
    /**
     * Handle the closing of the last tag.
     */
    onCloseTag() {
      const u = this.activeTagStack.pop();
      if (u.childrenStringEmitClosingTag && u.childrenStringTags.push(u.childrenStringEmitClosingTag), u.childrenTagsToString && (u.datatype = this.dataFactory.namedNode(ve.RDF + "XMLLiteral"), u.text = u.childrenStringTags.join(""), u.hadChildren = !1), u.childrenCollectionSubject)
        this.emitTriple(u.childrenCollectionSubject, u.childrenCollectionPredicate, this.dataFactory.namedNode(ve.RDF + "nil"), u.reifiedStatementId);
      else if (u.predicate) {
        if (!u.hadChildren && u.childrenParseType !== l.PROPERTY)
          this.emitTriple(u.subject, u.predicate, this.dataFactory.literal(u.text || "", u.datatype || u.language), u.reifiedStatementId);
        else if (!u.predicateEmitted) {
          const h = this.dataFactory.blankNode();
          this.emitTriple(u.subject, u.predicate, h, u.reifiedStatementId);
          for (let d = 0; d < u.predicateSubPredicates.length; d++)
            this.emitTriple(h, u.predicateSubPredicates[d], u.predicateSubObjects[d], null);
        }
      }
    }
    /**
     * Fetch local DOCTYPE ENTITY's and make the parser recognise them.
     * @param {string} doctype The read doctype.
     */
    onDoctype(u) {
      u.replace(/<!ENTITY\s+([^\s]+)\s+["']([^"']+)["']\s*>/g, (h, d, F) => (this.saxParser.ENTITIES[d] = F, ""));
    }
  };
  nt.RdfXmlParser = f, f.MIME_TYPE = "application/rdf+xml", f.RDF = "http://www.w3.org/1999/02/22-rdf-syntax-ns#", f.XML = "http://www.w3.org/XML/1998/namespace", f.FORBIDDEN_NODE_ELEMENTS = [
    "RDF",
    "ID",
    "about",
    "bagID",
    "parseType",
    "resource",
    "nodeID",
    "li",
    "aboutEach",
    "aboutEachPrefix"
  ], f.FORBIDDEN_PROPERTY_ELEMENTS = [
    "Description",
    "RDF",
    "ID",
    "about",
    "bagID",
    "parseType",
    "resource",
    "nodeID",
    "aboutEach",
    "aboutEachPrefix"
  ], f.NCNAME_MATCHER = /^([A-Za-z\xC0-\xD6\xD8-\xF6\u{F8}-\u{2FF}\u{370}-\u{37D}\u{37F}-\u{1FFF}\u{200C}-\u{200D}\u{2070}-\u{218F}\u{2C00}-\u{2FEF}\u{3001}-\u{D7FF}\u{F900}-\u{FDCF}\u{FDF0}-\u{FFFD}\u{10000}-\u{EFFFF}_])([A-Za-z\xC0-\xD6\xD8-\xF6\u{F8}-\u{2FF}\u{370}-\u{37D}\u{37F}-\u{1FFF}\u{200C}-\u{200D}\u{2070}-\u{218F}\u{2C00}-\u{2FEF}\u{3001}-\u{D7FF}\u{F900}-\u{FDCF}\u{FDF0}-\u{FFFD}\u{10000}-\u{EFFFF}_\-.0-9#xB7\u{0300}-\u{036F}\u{203F}-\u{2040}])*$/u;
  var l;
  return (function(b) {
    b[b.RESOURCE = 0] = "RESOURCE", b[b.PROPERTY = 1] = "PROPERTY";
  })(l || (nt.ParseType = l = {})), nt;
}
var En;
function Ks() {
  return En || (En = 1, (function(i) {
    var e = it && it.__createBinding || (Object.create ? (function(r, s, o, f) {
      f === void 0 && (f = o);
      var l = Object.getOwnPropertyDescriptor(s, o);
      (!l || ("get" in l ? !s.__esModule : l.writable || l.configurable)) && (l = { enumerable: !0, get: function() {
        return s[o];
      } }), Object.defineProperty(r, f, l);
    }) : (function(r, s, o, f) {
      f === void 0 && (f = o), r[f] = s[o];
    })), t = it && it.__exportStar || function(r, s) {
      for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && e(s, r, o);
    };
    Object.defineProperty(i, "__esModule", { value: !0 }), t(/* @__PURE__ */ Xs(), i);
  })(it)), it;
}
var Ys = /* @__PURE__ */ Ks();
const Zs = async (i, e) => {
  const t = new AbortController(), r = setTimeout(() => t.abort(), e);
  try {
    const s = await fetch(i, {
      headers: { Accept: "application/json" },
      signal: t.signal
    });
    if (!s.ok)
      throw new Error(`HTTP error ${s.status} loading context ${i}`);
    return await s.json();
  } finally {
    clearTimeout(r);
  }
}, Js = (i) => {
  const e = (r, s) => {
    if (!r || !Object.keys(r).length)
      return s;
    const o = { ...r };
    for (const [f, l] of Object.entries(s))
      o[f] = l;
    return o;
  };
  if (!i.length)
    return {};
  if (i.length === 1)
    return i[0];
  let t = i[0];
  for (let r = 1; r < i.length; r++)
    t = e(t, i[r]);
  return t;
}, sr = /* @__PURE__ */ new Map(), ea = (i, e) => {
  try {
    return new URL(i, e).toString();
  } catch {
    return i;
  }
};
async function hi(i, e = {}) {
  const { requestTimeout: t = 1e4 } = e, r = async (o, f, l) => {
    for (const [b, u] of Object.entries(o))
      if (b === "@context") {
        const h = await s(u, f, l);
        o[b] = h.length === 1 ? h[0] : h;
      } else typeof u == "object" && u !== null && await r(u, f, l);
  }, s = async (o, f, l) => {
    if (o === void 0)
      return [];
    if (o === null)
      return [null];
    if (Array.isArray(o))
      return (await Promise.all(o.map((h) => s(h, f, l)))).flat();
    if (typeof o == "object")
      return await r(o, f, l), [o];
    const b = ea(o, l);
    if (f != null && f.includes(b))
      throw new Error("Circular dependencies found: " + f.join(" -> ") + " -> " + b);
    const u = [...f ?? [], b];
    if (!sr.has(b)) {
      const h = Zs(b, t).then(async (d) => (await s(d["@context"], u, b)).map((N) => {
        if (!N)
          return N;
        const { "@base": w, ...A } = N;
        return A;
      }));
      h.catch(() => sr.delete(b)), sr.set(b, h);
    }
    return sr.get(b);
  };
  return s(i, void 0, e.baseUrl);
}
async function Jn(i, e = {}) {
  const t = typeof i == "object" && i !== null && "@context" in i ? i["@context"] : i, r = await hi(t, e);
  return Js(r.map((s) => s ?? {}));
}
var ta = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  loadContext: Jn,
  loadContextEntries: hi
});
const Rt = (i) => (e) => `${i}${e}`, es = Rt("http://www.w3.org/2004/02/skos/core#"), ts = Rt("http://www.w3.org/2000/01/rdf-schema#"), rs = Rt("http://purl.org/dc/terms/"), is = Rt("http://purl.org/dc/elements/1.1/"), ra = Rt("https://schema.org/"), ia = Rt("http://xmlns.com/foaf/0.1/"), na = [
  es("prefLabel"),
  rs("title"),
  is("title"),
  ra("name"),
  ia("name"),
  ts("label")
], sa = [
  es("definition"),
  rs("description"),
  is("description"),
  ts("comment")
];
let ni = 0;
const mt = [];
function Sn() {
  for (; mt.length && ni < mt[0].limit; )
    ni++, mt.shift().start();
}
async function aa(i, { limit: e, timeout: t, priority: r = !1 }) {
  await new Promise((f) => {
    const l = r ? mt.findIndex((b) => !b.priority) : -1;
    mt.splice(l < 0 ? mt.length : l, 0, { limit: Math.max(1, e), priority: r, start: f }), Sn();
  });
  const s = new AbortController(), o = setTimeout(() => s.abort(), t);
  try {
    return await i(s.signal);
  } finally {
    clearTimeout(o), ni--, Sn();
  }
}
const oa = 500, cr = {};
let si = 0, Yr = !1;
function ns() {
  Yr || (Yr = !0, setTimeout(() => {
    Yr = !1, si || Object.values(cr).forEach((i) => i.send());
  }, 0));
}
async function la(i) {
  si++;
  try {
    return await i();
  } finally {
    si--, ns();
  }
}
const ua = (i) => /^[a-z][a-z0-9+.-]*:[^\u0000- <>"{}|^`\\]*$/i.test(i);
function fa(i, e) {
  const t = [];
  let r;
  const s = new Promise((l) => r = l), o = {
    uris: t,
    result: s,
    send() {
      clearTimeout(f), delete cr[i], r(e(`DESCRIBE ${t.map((l) => `<${l}>`).join(" ")}`));
    }
  }, f = setTimeout(o.send, oa);
  return o;
}
function ca(i, e, t, r) {
  var s;
  const o = (s = cr[i]) !== null && s !== void 0 ? s : cr[i] = fa(i, r);
  return o.uris.push(e), o.uris.length >= t ? o.send() : ns(), o.result;
}
const pi = {
  labelPredicates: na,
  descriptionPredicates: sa,
  maxConcurrentRequests: 6,
  sparqlBatchSize: 50,
  requestTimeout: 1e4
}, Zr = {}, Jr = {}, da = /* @__PURE__ */ new Set([
  "text/turtle",
  "text/n3",
  "application/n-triples",
  "application/n-quads",
  "application/trig",
  "text/anot+turtle"
]), ha = [
  "text/turtle",
  "application/n-triples",
  "application/n-quads",
  "application/trig",
  "application/ld+json",
  "application/rdf+xml"
].join(", ");
function pa() {
  var i;
  if (typeof navigator < "u" && (!((i = navigator.languages) === null || i === void 0) && i.length))
    return Array.from(navigator.languages);
  try {
    return [Intl.DateTimeFormat().resolvedOptions().locale];
  } catch {
    return [];
  }
}
function ai(i, e, t, r = pa()) {
  const s = tt.namedNode(e);
  for (const o of t) {
    const f = i.getQuads(s, tt.namedNode(o), null, null).filter((u) => u.object.termType === "Literal");
    if (!f.length)
      continue;
    for (const u of r) {
      const h = u.split("-")[0].toLowerCase(), d = f.find((F) => {
        var N;
        const w = (N = F.object.language) === null || N === void 0 ? void 0 : N.toLowerCase();
        return w === u.toLowerCase() || (w == null ? void 0 : w.split("-")[0]) === h;
      });
      if (d)
        return d.object.value;
    }
    const l = f.find((u) => !u.object.language);
    if (l)
      return l.object.value;
    const b = f.find((u) => {
      var h;
      return ((h = u.object.language) === null || h === void 0 ? void 0 : h.toLowerCase()) === "en";
    });
    return (b ?? f[0]).object.value;
  }
  return null;
}
function ss(i, e, t) {
  const r = new Ue(), s = t === "text/anot+turtle" ? "text/turtle" : t, o = new Ln({ baseIRI: e, format: s });
  return new Promise((f, l) => {
    o.parse(i, (b, u) => {
      if (b)
        return l(b);
      u ? r.addQuad(u) : f(r);
    });
  });
}
async function _a(i, e) {
  var t;
  const r = await import("./jsonld-9GXwAQym.js").then((l) => l.j), s = (t = r.default) !== null && t !== void 0 ? t : r;
  if (!(s != null && s.toRDF))
    throw new Error("jsonld peer dependency is not available");
  const o = JSON.parse(i), f = await s.toRDF(o, { format: "application/n-quads", base: e });
  return ss(f, e, "application/n-quads");
}
async function ba(i, e) {
  const t = new Ue();
  return new Promise((r, s) => {
    const o = new Ys.RdfXmlParser({ baseIRI: e });
    o.on("data", (f) => t.addQuad(f)), o.on("error", s), o.on("end", () => r(t)), o.write(i), o.end();
  });
}
const dr = (i) => i ? Array.isArray(i) ? i : [i] : [], as = async (i, e, t, r, s = !1) => {
  try {
    const o = await aa(async (b) => {
      var u;
      const h = await fetch(i, { ...e, signal: b });
      return h.ok ? {
        contentType: ((u = h.headers.get("content-type")) === null || u === void 0 ? void 0 : u.split(";")[0].trim()) || "text/turtle",
        text: await h.text()
      } : null;
    }, { limit: r.maxConcurrentRequests, timeout: r.requestTimeout, priority: s });
    if (!o)
      return null;
    const { contentType: f, text: l } = o;
    if (da.has(f))
      return await ss(l, t, f);
    if (f === "application/ld+json")
      return await _a(l, t);
    if (f === "application/rdf+xml")
      return await ba(l, t);
  } catch {
  }
  return null;
}, ei = (i, e, t = i) => (i in Jr || (Jr[i] = as(i, { headers: { Accept: ha } }, t, e)), Jr[i]), os = (i) => typeof location < "u" && location.protocol === "https:" && i.startsWith("http://") ? "https://" + i.slice(7) : null, fr = async (i, e, t) => {
  const r = await i;
  if (!r)
    return null;
  const s = os(e);
  for (const o of s ? [e, s] : [e]) {
    const f = ai(r, o, t.labelPredicates);
    if (f)
      return { uri: e, label: f, description: ai(r, o, t.descriptionPredicates) };
  }
  return null;
}, ga = async (i, e) => {
  const t = i.includes("#") ? i.split("#")[0] : i;
  let r = null;
  if (/^https?:/i.test(i)) {
    const o = os(t);
    o && (r = await fr(ei(o, e, t), i, e)), r || (r = await fr(ei(t, e), i, e));
  }
  const s = i.includes("#");
  for (const o of [...dr(e.fallbackRainbowInstances), ...dr(e.fallbackRainbowInstance)]) {
    if (r || s)
      break;
    const f = new URL(o);
    f.searchParams.set("uri", i), r = await fr(ei(f.toString(), e), i, e);
  }
  return r;
}, ya = (i, e) => (t) => as(i, {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "text/turtle, application/n-triples" },
  body: new URLSearchParams({ query: t }).toString()
}, i, e, !0), wa = async (i, e) => {
  let t = await la(() => ga(i, e));
  for (const r of [...dr(e.fallbackSparqlEndpoints), ...dr(e.fallbackSparqlEndpoint)]) {
    if (t || !ua(i))
      break;
    t = await fr(ca(r, i, e.sparqlBatchSize, ya(r, e)), i, e);
  }
  if (!t)
    throw new Error(`No label data found for <${i}>`);
  return t;
};
async function ls(i, e = {}) {
  const t = { ...pi, ...e };
  return i in Zr || (Zr[i] = wa(i, t)), Zr[i];
}
async function ma(i) {
  const e = await fetch(i, {
    headers: {
      Accept: "application/ld+json, application/json;q=0.9, */*;q=0.1"
    }
  });
  if (!e.ok)
    throw new Error(`Could not load feature ${i}: ${e.status} - ${e.statusText}`);
  const t = await e.json(), r = await Jn(t, { baseUrl: e.url || i });
  return {
    feature: t,
    context: r
  };
}
var xa = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  defaultFetchResourceOptions: pi,
  fetchResource: ls,
  findInStore: ai,
  loadFeature: ma
});
const us = (i, e) => Object.prototype.hasOwnProperty.call(i, e);
function yt(i, e) {
  return Array.isArray(e) ? e.reduce(yt, i) : e === null ? [] : typeof e == "object" ? [...i, e] : i;
}
function Ea(i, e) {
  return i.reduce((t, r) => {
    if (!us(r, "@base"))
      return t;
    const s = r["@base"];
    if (s === null)
      return null;
    try {
      return new URL(s, t ?? void 0).toString();
    } catch {
      return null;
    }
  }, e);
}
function fs(i, e) {
  for (let t = i.length - 1; t >= 0; t--)
    if (us(i[t], e))
      return i[t][e];
}
function xt(i, e) {
  const t = fs(e, i);
  return typeof t == "string" ? { "@id": t } : t && typeof t == "object" ? t["@id"] === null ? null : t : t === null ? null : void 0;
}
function Rn(i, e) {
  var t;
  if (i.startsWith("@"))
    return i;
  const r = (t = xt(i, e)) === null || t === void 0 ? void 0 : t["@id"];
  return r != null && r.startsWith("@") ? r : null;
}
function hr(i, e, t, r = /* @__PURE__ */ new Set()) {
  var s, o, f;
  if (i.startsWith("@"))
    return i;
  const l = (u) => hr(u, e, { vocab: !0 }, r);
  if (t.vocab && !r.has(i)) {
    const u = xt(i, e);
    if (u === null)
      return null;
    const h = (s = u == null ? void 0 : u["@reverse"]) !== null && s !== void 0 ? s : u == null ? void 0 : u["@id"];
    if (h && h !== i)
      return r.add(i), l(h);
  }
  const b = i.indexOf(":");
  if (b > -1) {
    const u = i.substring(0, b), h = i.substring(b + 1);
    if (u === "_")
      return null;
    if (!h.startsWith("//") && !r.has(u) && xt(u, e)) {
      const d = hr(u, e, { vocab: !0 }, new Set(r));
      if (d)
        return `${d}${h}`;
    }
    if (/^[a-z][a-z0-9+.-]*:/i.test(i))
      return i;
  }
  if (t.vocab) {
    const u = fs(e, "@vocab");
    if (u)
      return `${u.includes(":") ? u : (f = (o = xt(u, e)) === null || o === void 0 ? void 0 : o["@id"]) !== null && f !== void 0 ? f : u}${i}`;
  }
  if (t.base) {
    const u = Ea(e, t.baseUrl);
    try {
      return u ? new URL(i, u).toString() : null;
    } catch {
      return null;
    }
  }
  return null;
}
const Sa = {
  replaceElements: !0,
  ...pi
}, Ra = {
  propertiesField: "properties",
  maxDepth: 15,
  maxElements: 100
}, An = /* @__PURE__ */ new Set(["@id", "@type", "id", "type"]), Aa = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type", ar = (i, e, t = `${e}s`) => `${i} ${i === 1 ? e : t}`, _i = (i) => i !== null && typeof i == "object" && !Array.isArray(i), Ta = (i) => {
  if (_i(i)) {
    const e = Object.keys(i);
    if (e.length === 1 && (e[0] === "@list" || e[0] === "@set"))
      return i[e[0]];
  }
  return i;
}, Fa = (i) => _i(i) && "@graph" in i && Object.keys(i).every((e) => e === "@graph" || e === "@context"), or = (i, e, t) => {
  const r = document.createElement("span");
  return r.classList.add(e), r.textContent = t, i.appendChild(r), r;
}, oi = /* @__PURE__ */ new WeakMap();
function Na(i, e, t = {}) {
  const { propertiesField: r, maxDepth: s, maxElements: o } = { ...Ra, ...t }, f = (b, u, h, d = !1, F = []) => {
    const N = Ta(u);
    if (Fa(N)) {
      const k = "@context" in N ? [...F, N["@context"]] : F;
      f(b, N["@graph"], h, d, k);
      return;
    }
    if (_i(N) && "@value" in N) {
      f(b, N["@value"], h);
      for (const [k, q] of [["@language", "literal-language"], ["@type", "literal-datatype"]])
        k in N && or(b, q, String(N[k]));
      return;
    }
    if (N === null || typeof N != "object") {
      or(b, "literal-value", "" + N);
      return;
    }
    const w = Array.isArray(N), A = w ? N.map((k, q) => [String(q), k]) : Object.entries(N).filter(([k]) => k !== "@context");
    if (w && !A.length)
      return;
    if (h > s && A.length) {
      or(b, "truncated-value", w ? ar(A.length, "item") : ar(A.length, "property", "properties"));
      return;
    }
    const x = document.createElement("table");
    x.classList.add(w ? "array-table" : "object-table");
    const p = !w && "@context" in N ? [...F, N["@context"]] : F;
    p.length && oi.set(x, p), d && !w && (x.innerHTML = "<thead><tr><th>Property</th><th>Value</th></tr></thead>");
    const S = document.createElement("tbody"), m = (k, ...q) => {
      const oe = document.createElement("td");
      return oe.classList.add(...q), k.appendChild(oe), oe;
    };
    let D = o - (w ? 0 : A.filter(([k]) => An.has(k)).length);
    const R = A.filter(([k]) => !w && An.has(k) || D-- > 0);
    for (const [k, q] of R) {
      const oe = document.createElement("tr");
      if (w)
        f(m(oe, "array-value", "array-entry"), q, h + 1);
      else {
        const L = m(oe, "object-property");
        L.setAttribute("data-property", k), L.textContent = k, f(m(oe, "object-value"), q, h + 1);
      }
      S.appendChild(oe);
    }
    const U = A.length - R.length;
    if (U) {
      const k = document.createElement("tr"), q = m(k, w ? "array-value" : "truncated-cell");
      w || (q.colSpan = 2), or(q, "truncated-value", w ? ar(U, "more item") : ar(U, "more property", "more properties")), S.appendChild(k);
    }
    x.appendChild(S), b.appendChild(x);
  }, l = document.createElement("div");
  l.classList.add("object-properties"), e.appendChild(l), f(l, r ? i[r] : i, 1, !0);
}
async function Ia(i, e, t = {}) {
  const r = { ...Sa, ...t }, { baseUrl: s } = r, o = (w) => w.classList.contains("object-table") || oi.has(w), f = (w) => Array.from(w.children).flatMap((A) => o(A) ? [A] : f(A)), l = (w) => Array.from(w.children).flatMap((A) => A.classList.contains("literal-value") ? [A] : A.classList.contains("object-table") ? [] : l(A)), b = (w, A, x = !0) => {
    if (w.setAttribute("data-uri", A), w.classList.add("resource-loading"), ls(A, r).then((p) => {
      let S = w.querySelector(".resource-link") || w;
      p.label && (w.setAttribute("data-label", p.label), r.replaceElements && (S.textContent = p.label)), p.description && (w.setAttribute("data-description", p.description), r.replaceElements && (S.title = p.description)), w.classList.add("resource-resolved");
    }).catch((p) => {
      console.error(`Error resolving URI ${A}: ${p}`, { cause: p }), w.classList.add("resource-error");
    }).finally(() => {
      w.classList.remove("resource-loading");
    }), x) {
      const p = document.createElement("a");
      for (p.href = A, p.target = "_blank", p.classList.add("resource-link"); w.firstChild; )
        p.appendChild(w.firstChild);
      w.appendChild(p);
    }
  }, u = (w, A, x) => {
    for (const p of l(w)) {
      const S = hr(p.textContent.trim(), A, { ...x, baseUrl: s });
      S && !S.startsWith("@") && b(p, S, r.replaceElements);
    }
  }, h = async (w, A) => {
    try {
      const x = JSON.parse(JSON.stringify(A));
      return (await hi(x, { baseUrl: s, requestTimeout: r.requestTimeout })).reduce(yt, w);
    } catch (x) {
      return console.warn(`Error loading embedded context: ${x}`, { cause: x }), w;
    }
  }, d = async (w, A) => {
    var x;
    let p = A;
    for (const U of (x = oi.get(w)) !== null && x !== void 0 ? x : [])
      p = await h(p, U);
    if (w.classList.contains("array-table")) {
      await Promise.all(f(w).map((U) => d(U, p)));
      return;
    }
    const S = [], m = Array.from(w.querySelectorAll(":scope > tbody > tr")).flatMap((U) => {
      const k = U.querySelector(":scope > .object-property");
      return k ? [{
        propElem: k,
        valueElem: U.querySelector(":scope > .object-value"),
        name: k.getAttribute("data-property") || k.textContent.trim()
      }] : [];
    }), R = m.filter(({ name: U }) => Rn(U, p) === "@type").flatMap(({ valueElem: U }) => U ? l(U) : []).map((U) => U.textContent.trim()).sort().reduce((U, k) => {
      var q;
      const oe = (q = xt(k, p)) === null || q === void 0 ? void 0 : q["@context"];
      return oe === void 0 ? U : yt(U, oe);
    }, p);
    for (const { propElem: U, valueElem: k, name: q } of m) {
      const oe = Rn(q, R);
      let L = p;
      if (oe === "@type")
        k && u(k, p, { vocab: !0, base: !0 }), b(U, Aa, r.replaceElements);
      else if (oe === "@id")
        k && u(k, R, { base: !0 });
      else if (oe)
        L = R;
      else {
        const O = xt(q, R), Z = hr(q, R, { vocab: !0 });
        Z && b(U, Z, r.replaceElements), (O == null ? void 0 : O["@context"]) !== void 0 && (L = yt(p, O["@context"]));
        const $ = O == null ? void 0 : O["@type"];
        if (k && ($ === "@id" || $ === "@vocab")) {
          const ae = (O == null ? void 0 : O["@context"]) === void 0 ? R : yt(R, O["@context"]);
          u(k, ae, { vocab: $ === "@vocab", base: !0 });
        }
      }
      k && S.push(...f(k).map((O) => d(O, L)));
    }
    await Promise.all(S);
  }, F = yt([], e ?? {}), N = o(i) ? [i] : f(i);
  await Promise.all(N.map((w) => d(w, F)));
}
var va = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  augment: Ia,
  createPropertiesTable: Na
}), Ha = {
  ...xa,
  ...ta,
  ...va
};
export {
  Ia as augment,
  Na as createPropertiesTable,
  Ha as default,
  pi as defaultFetchResourceOptions,
  ls as fetchResource,
  ai as findInStore,
  Jn as loadContext,
  hi as loadContextEntries,
  ma as loadFeature
};
