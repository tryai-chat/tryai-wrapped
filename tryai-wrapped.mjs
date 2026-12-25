#!/usr/bin/env node
/*!
 * tryai-wrapped.mjs — 单文件本地 AI Agent 年度用量采集脚本（tryai-wrapped-v1）
 * 输出字段：schema / year / asOf / tz / sources / modelsCount / agentsCount /
 * cacheHitRate / totals / families / peakModel / topModels / recentHighlight / daily；
 * 只输出 token 元数据，不输出对话正文、代码、路径或账号信息。
 *
 * 内置扫描引擎：@modeldial/wrapped 0.2.0（MIT）
 * 支持来源：codex、claude-code、antigravity、gemini-cli、grok、opencode、openclaw、
 * dsh、cline、roo-code、kilo-code、kimi-cli、qwen-code
 *
 * MIT License
 *
 * Copyright (c) 2026 ModelDial contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * Parser algorithm attribution
 *
 * The locally maintained TypeScript usage parsers adapt algorithms from the
 * ccusage project (https://github.com/ccusage/ccusage), including its Codex,
 * Claude Code, Grok, Gemini CLI, OpenCode, OpenClaw and Antigravity Rust adapters
 * (including the metadata-only protobuf field mappings).
 * The project does not load or execute an external usage CLI. No ccusage package
 * is required to build or run this package. Antigravity transcript parsing,
 * the md26-v1 report, validation, worker pipeline and CLI are maintained here.
 *
 * Upstream copyright and permission notice:
 *
 * MIT License
 *
 * Copyright (c) 2025 ryoppippi
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * 内置 zstd 回退：fzstd 0.1.1（MIT）
 *
 * MIT License
 *
 * Copyright (c) 2020 Arjun Barrett
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err2) => function __init() {
  if (err2) throw err2[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err2 = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// AppData/Local/Temp/tryai-build-single/node_modules/fzstd/esm/index.mjs
var esm_exports = {};
__export(esm_exports, {
  Decompress: () => Decompress,
  ZstdErrorCode: () => ZstdErrorCode,
  decompress: () => decompress
});
function decompress(dat, buf) {
  var bufs = [], nb = +!buf;
  var bt = 0, ol = 0;
  for (; dat.length; ) {
    var st = rzfh(dat, nb || buf);
    if (typeof st == "object") {
      if (nb) {
        buf = null;
        if (st.w.length == st.u) {
          bufs.push(buf = st.w);
          ol += st.u;
        }
      } else {
        bufs.push(buf);
        st.e = 0;
      }
      for (; !st.l; ) {
        var blk = rzb(dat, st, buf);
        if (!blk)
          err(5);
        if (buf)
          st.e = st.y;
        else {
          bufs.push(blk);
          ol += blk.length;
          cpw(st.w, 0, blk.length);
          st.w.set(blk, st.w.length - blk.length);
        }
      }
      bt = st.b + st.c * 4;
    } else
      bt = st;
    dat = dat.subarray(bt);
  }
  return cct(bufs, ol);
}
var ab, u8, u16, i16, i32, slc, fill, cpw, ZstdErrorCode, ec, err, rb, b4, rzfh, msb, rfse, rhu, dllt, dmlt, doct, b2bl, llb, llbl, mlb, mlbl, dhu, dhu4, rzb, cct, Decompress;
var init_esm = __esm({
  "AppData/Local/Temp/tryai-build-single/node_modules/fzstd/esm/index.mjs"() {
    ab = ArrayBuffer;
    u8 = Uint8Array;
    u16 = Uint16Array;
    i16 = Int16Array;
    i32 = Int32Array;
    slc = function(v, s, e) {
      if (u8.prototype.slice)
        return u8.prototype.slice.call(v, s, e);
      if (s == null || s < 0)
        s = 0;
      if (e == null || e > v.length)
        e = v.length;
      var n = new u8(e - s);
      n.set(v.subarray(s, e));
      return n;
    };
    fill = function(v, n, s, e) {
      if (u8.prototype.fill)
        return u8.prototype.fill.call(v, n, s, e);
      if (s == null || s < 0)
        s = 0;
      if (e == null || e > v.length)
        e = v.length;
      for (; s < e; ++s)
        v[s] = n;
      return v;
    };
    cpw = function(v, t, s, e) {
      if (u8.prototype.copyWithin)
        return u8.prototype.copyWithin.call(v, t, s, e);
      if (s == null || s < 0)
        s = 0;
      if (e == null || e > v.length)
        e = v.length;
      while (s < e) {
        v[t++] = v[s++];
      }
    };
    ZstdErrorCode = {
      InvalidData: 0,
      WindowSizeTooLarge: 1,
      InvalidBlockType: 2,
      FSEAccuracyTooHigh: 3,
      DistanceTooFarBack: 4,
      UnexpectedEOF: 5
    };
    ec = [
      "invalid zstd data",
      "window size too large (>2046MB)",
      "invalid block type",
      "FSE accuracy too high",
      "match distance too far back",
      "unexpected EOF"
    ];
    err = function(ind, msg, nt) {
      var e = new Error(msg || ec[ind]);
      e.code = ind;
      if (Error.captureStackTrace)
        Error.captureStackTrace(e, err);
      if (!nt)
        throw e;
      return e;
    };
    rb = function(d, b, n) {
      var i = 0, o = 0;
      for (; i < n; ++i)
        o |= d[b++] << (i << 3);
      return o;
    };
    b4 = function(d, b) {
      return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
    };
    rzfh = function(dat, w) {
      var n3 = dat[0] | dat[1] << 8 | dat[2] << 16;
      if (n3 == 3126568 && dat[3] == 253) {
        var flg = dat[4];
        var ss = flg >> 5 & 1, cc = flg >> 2 & 1, df = flg & 3, fcf = flg >> 6;
        if (flg & 8)
          err(0);
        var bt = 6 - ss;
        var db = df == 3 ? 4 : df;
        var di = rb(dat, bt, db);
        bt += db;
        var fsb = fcf ? 1 << fcf : ss;
        var fss = rb(dat, bt, fsb) + (fcf == 1 && 256);
        var ws = fss;
        if (!ss) {
          var wb = 1 << 10 + (dat[5] >> 3);
          ws = wb + (wb >> 3) * (dat[5] & 7);
        }
        if (ws > 2145386496)
          err(1);
        var buf = new u8((w == 1 ? fss || ws : w ? 0 : ws) + 12);
        buf[0] = 1, buf[4] = 4, buf[8] = 8;
        return {
          b: bt + fsb,
          y: 0,
          l: 0,
          d: di,
          w: w && w != 1 ? w : buf.subarray(12),
          e: ws,
          o: new i32(buf.buffer, 0, 3),
          u: fss,
          c: cc,
          m: Math.min(131072, ws)
        };
      } else if ((n3 >> 4 | dat[3] << 20) == 25481893) {
        return b4(dat, 4) + 8;
      }
      err(0);
    };
    msb = function(val) {
      var bits = 0;
      for (; 1 << bits <= val; ++bits)
        ;
      return bits - 1;
    };
    rfse = function(dat, bt, mal) {
      var tpos = (bt << 3) + 4;
      var al = (dat[bt] & 15) + 5;
      if (al > mal)
        err(3);
      var sz = 1 << al;
      var probs = sz, sym = -1, re = -1, i = -1, ht = sz;
      var buf = new ab(512 + (sz << 2));
      var freq = new i16(buf, 0, 256);
      var dstate = new u16(buf, 0, 256);
      var nstate = new u16(buf, 512, sz);
      var bb1 = 512 + (sz << 1);
      var syms = new u8(buf, bb1, sz);
      var nbits = new u8(buf, bb1 + sz);
      while (sym < 255 && probs > 0) {
        var bits = msb(probs + 1);
        var cbt = tpos >> 3;
        var msk = (1 << bits + 1) - 1;
        var val = (dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (tpos & 7) & msk;
        var msk1fb = (1 << bits) - 1;
        var msv = msk - probs - 1;
        var sval = val & msk1fb;
        if (sval < msv)
          tpos += bits, val = sval;
        else {
          tpos += bits + 1;
          if (val > msk1fb)
            val -= msv;
        }
        freq[++sym] = --val;
        if (val == -1) {
          probs += val;
          syms[--ht] = sym;
        } else
          probs -= val;
        if (!val) {
          do {
            var rbt = tpos >> 3;
            re = (dat[rbt] | dat[rbt + 1] << 8) >> (tpos & 7) & 3;
            tpos += 2;
            sym += re;
          } while (re == 3);
        }
      }
      if (sym > 255 || probs)
        err(0);
      var sympos = 0;
      var sstep = (sz >> 1) + (sz >> 3) + 3;
      var smask = sz - 1;
      for (var s = 0; s <= sym; ++s) {
        var sf = freq[s];
        if (sf < 1) {
          dstate[s] = -sf;
          continue;
        }
        for (i = 0; i < sf; ++i) {
          syms[sympos] = s;
          do {
            sympos = sympos + sstep & smask;
          } while (sympos >= ht);
        }
      }
      if (sympos)
        err(0);
      for (i = 0; i < sz; ++i) {
        var ns = dstate[syms[i]]++;
        var nb = nbits[i] = al - msb(ns);
        nstate[i] = (ns << nb) - sz;
      }
      return [tpos + 7 >> 3, {
        b: al,
        s: syms,
        n: nbits,
        t: nstate
      }];
    };
    rhu = function(dat, bt) {
      var i = 0, wc = -1;
      var buf = new u8(292), hb = dat[bt];
      var hw = buf.subarray(0, 256);
      var rc = buf.subarray(256, 268);
      var ri = new u16(buf.buffer, 268);
      if (hb < 128) {
        var _a = rfse(dat, bt + 1, 6), ebt = _a[0], fdt = _a[1];
        bt += hb;
        var epos = ebt << 3;
        var lb = dat[bt];
        if (!lb)
          err(0);
        var st1 = 0, st2 = 0, btr1 = fdt.b, btr2 = btr1;
        var fpos = (++bt << 3) - 8 + msb(lb);
        for (; ; ) {
          fpos -= btr1;
          if (fpos < epos)
            break;
          var cbt = fpos >> 3;
          st1 += (dat[cbt] | dat[cbt + 1] << 8) >> (fpos & 7) & (1 << btr1) - 1;
          hw[++wc] = fdt.s[st1];
          fpos -= btr2;
          if (fpos < epos)
            break;
          cbt = fpos >> 3;
          st2 += (dat[cbt] | dat[cbt + 1] << 8) >> (fpos & 7) & (1 << btr2) - 1;
          hw[++wc] = fdt.s[st2];
          btr1 = fdt.n[st1];
          st1 = fdt.t[st1];
          btr2 = fdt.n[st2];
          st2 = fdt.t[st2];
        }
        if (++wc > 255)
          err(0);
      } else {
        wc = hb - 127;
        for (; i < wc; i += 2) {
          var byte = dat[++bt];
          hw[i] = byte >> 4;
          hw[i + 1] = byte & 15;
        }
        ++bt;
      }
      var wes = 0;
      for (i = 0; i < wc; ++i) {
        var wt = hw[i];
        if (wt > 11)
          err(0);
        wes += wt && 1 << wt - 1;
      }
      var mb = msb(wes) + 1;
      var ts = 1 << mb;
      var rem = ts - wes;
      if (rem & rem - 1)
        err(0);
      hw[wc++] = msb(rem) + 1;
      for (i = 0; i < wc; ++i) {
        var wt = hw[i];
        ++rc[hw[i] = wt && mb + 1 - wt];
      }
      var hbuf = new u8(ts << 1);
      var syms = hbuf.subarray(0, ts), nb = hbuf.subarray(ts);
      ri[mb] = 0;
      for (i = mb; i > 0; --i) {
        var pv = ri[i];
        fill(nb, i, pv, ri[i - 1] = pv + rc[i] * (1 << mb - i));
      }
      if (ri[0] != ts)
        err(0);
      for (i = 0; i < wc; ++i) {
        var bits = hw[i];
        if (bits) {
          var code = ri[bits];
          fill(syms, i, code, ri[bits] = code + (1 << mb - bits));
        }
      }
      return [bt, {
        n: nb,
        b: mb,
        s: syms
      }];
    };
    dllt = rfse(/* @__PURE__ */ new u8([
      81,
      16,
      99,
      140,
      49,
      198,
      24,
      99,
      12,
      33,
      196,
      24,
      99,
      102,
      102,
      134,
      70,
      146,
      4
    ]), 0, 6)[1];
    dmlt = rfse(/* @__PURE__ */ new u8([
      33,
      20,
      196,
      24,
      99,
      140,
      33,
      132,
      16,
      66,
      8,
      33,
      132,
      16,
      66,
      8,
      33,
      68,
      68,
      68,
      68,
      68,
      68,
      68,
      68,
      36,
      9
    ]), 0, 6)[1];
    doct = rfse(/* @__PURE__ */ new u8([
      32,
      132,
      16,
      66,
      102,
      70,
      68,
      68,
      68,
      68,
      36,
      73,
      2
    ]), 0, 5)[1];
    b2bl = function(b, s) {
      var len = b.length, bl = new i32(len);
      for (var i = 0; i < len; ++i) {
        bl[i] = s;
        s += 1 << b[i];
      }
      return bl;
    };
    llb = /* @__PURE__ */ new u8((/* @__PURE__ */ new i32([
      0,
      0,
      0,
      0,
      16843009,
      50528770,
      134678020,
      202050057,
      269422093
    ])).buffer, 0, 36);
    llbl = /* @__PURE__ */ b2bl(llb, 0);
    mlb = /* @__PURE__ */ new u8((/* @__PURE__ */ new i32([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      16843009,
      50528770,
      117769220,
      185207048,
      252579084,
      16
    ])).buffer, 0, 53);
    mlbl = /* @__PURE__ */ b2bl(mlb, 3);
    dhu = function(dat, out, hu) {
      var len = dat.length, ss = out.length, lb = dat[len - 1], msk = (1 << hu.b) - 1, eb = -hu.b;
      if (!lb)
        err(0);
      var st = 0, btr = hu.b, pos = (len << 3) - 8 + msb(lb) - btr, i = -1;
      for (; pos > eb && i < ss; ) {
        var cbt = pos >> 3;
        var val = (dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (pos & 7);
        st = (st << btr | val) & msk;
        out[++i] = hu.s[st];
        pos -= btr = hu.n[st];
      }
      if (pos != eb || i + 1 != ss)
        err(0);
    };
    dhu4 = function(dat, out, hu) {
      var bt = 6;
      var ss = out.length, sz1 = ss + 3 >> 2, sz2 = sz1 << 1, sz3 = sz1 + sz2;
      dhu(dat.subarray(bt, bt += dat[0] | dat[1] << 8), out.subarray(0, sz1), hu);
      dhu(dat.subarray(bt, bt += dat[2] | dat[3] << 8), out.subarray(sz1, sz2), hu);
      dhu(dat.subarray(bt, bt += dat[4] | dat[5] << 8), out.subarray(sz2, sz3), hu);
      dhu(dat.subarray(bt), out.subarray(sz3), hu);
    };
    rzb = function(dat, st, out) {
      var _a;
      var bt = st.b;
      var b0 = dat[bt], btype = b0 >> 1 & 3;
      st.l = b0 & 1;
      var sz = b0 >> 3 | dat[bt + 1] << 5 | dat[bt + 2] << 13;
      var ebt = (bt += 3) + sz;
      if (btype == 1) {
        if (bt >= dat.length)
          return;
        st.b = bt + 1;
        if (out) {
          fill(out, dat[bt], st.y, st.y += sz);
          return out;
        }
        return fill(new u8(sz), dat[bt]);
      }
      if (ebt > dat.length)
        return;
      if (btype == 0) {
        st.b = ebt;
        if (out) {
          out.set(dat.subarray(bt, ebt), st.y);
          st.y += sz;
          return out;
        }
        return slc(dat, bt, ebt);
      }
      if (btype == 2) {
        var b3 = dat[bt], lbt = b3 & 3, sf = b3 >> 2 & 3;
        var lss = b3 >> 4, lcs = 0, s4 = 0;
        if (lbt < 2) {
          if (sf & 1)
            lss |= dat[++bt] << 4 | (sf & 2 && dat[++bt] << 12);
          else
            lss = b3 >> 3;
        } else {
          s4 = sf;
          if (sf < 2)
            lss |= (dat[++bt] & 63) << 4, lcs = dat[bt] >> 6 | dat[++bt] << 2;
          else if (sf == 2)
            lss |= dat[++bt] << 4 | (dat[++bt] & 3) << 12, lcs = dat[bt] >> 2 | dat[++bt] << 6;
          else
            lss |= dat[++bt] << 4 | (dat[++bt] & 63) << 12, lcs = dat[bt] >> 6 | dat[++bt] << 2 | dat[++bt] << 10;
        }
        ++bt;
        var buf = out ? out.subarray(st.y, st.y + st.m) : new u8(st.m);
        var spl = buf.length - lss;
        if (lbt == 0)
          buf.set(dat.subarray(bt, bt += lss), spl);
        else if (lbt == 1)
          fill(buf, dat[bt++], spl);
        else {
          var hu = st.h;
          if (lbt == 2) {
            var hud = rhu(dat, bt);
            lcs += bt - (bt = hud[0]);
            st.h = hu = hud[1];
          } else if (!hu)
            err(0);
          (s4 ? dhu4 : dhu)(dat.subarray(bt, bt += lcs), buf.subarray(spl), hu);
        }
        var ns = dat[bt++];
        if (ns) {
          if (ns == 255)
            ns = (dat[bt++] | dat[bt++] << 8) + 32512;
          else if (ns > 127)
            ns = ns - 128 << 8 | dat[bt++];
          var scm = dat[bt++];
          if (scm & 3)
            err(0);
          var dts = [dmlt, doct, dllt];
          for (var i = 2; i > -1; --i) {
            var md = scm >> (i << 1) + 2 & 3;
            if (md == 1) {
              var rbuf = new u8([0, 0, dat[bt++]]);
              dts[i] = {
                s: rbuf.subarray(2, 3),
                n: rbuf.subarray(0, 1),
                t: new u16(rbuf.buffer, 0, 1),
                b: 0
              };
            } else if (md == 2) {
              _a = rfse(dat, bt, 9 - (i & 1)), bt = _a[0], dts[i] = _a[1];
            } else if (md == 3) {
              if (!st.t)
                err(0);
              dts[i] = st.t[i];
            }
          }
          var _b = st.t = dts, mlt = _b[0], oct = _b[1], llt = _b[2];
          var lb = dat[ebt - 1];
          if (!lb)
            err(0);
          var spos = (ebt << 3) - 8 + msb(lb) - llt.b, cbt = spos >> 3, oubt = 0;
          var lst = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << llt.b) - 1;
          cbt = (spos -= oct.b) >> 3;
          var ost = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << oct.b) - 1;
          cbt = (spos -= mlt.b) >> 3;
          var mst = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << mlt.b) - 1;
          for (++ns; --ns; ) {
            var llc = llt.s[lst];
            var lbtr = llt.n[lst];
            var mlc = mlt.s[mst];
            var mbtr = mlt.n[mst];
            var ofc = oct.s[ost];
            var obtr = oct.n[ost];
            cbt = (spos -= ofc) >> 3;
            var ofp = 1 << ofc;
            var off = ofp + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16 | dat[cbt + 3] << 24) >>> (spos & 7) & ofp - 1);
            cbt = (spos -= mlb[mlc]) >> 3;
            var ml = mlbl[mlc] + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (spos & 7) & (1 << mlb[mlc]) - 1);
            cbt = (spos -= llb[llc]) >> 3;
            var ll = llbl[llc] + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (spos & 7) & (1 << llb[llc]) - 1);
            cbt = (spos -= lbtr) >> 3;
            lst = llt.t[lst] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << lbtr) - 1);
            cbt = (spos -= mbtr) >> 3;
            mst = mlt.t[mst] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << mbtr) - 1);
            cbt = (spos -= obtr) >> 3;
            ost = oct.t[ost] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << obtr) - 1);
            if (off > 3) {
              st.o[2] = st.o[1];
              st.o[1] = st.o[0];
              st.o[0] = off -= 3;
            } else {
              var idx = off - (ll != 0);
              if (idx) {
                off = idx == 3 ? st.o[0] - 1 : st.o[idx];
                if (idx > 1)
                  st.o[2] = st.o[1];
                st.o[1] = st.o[0];
                st.o[0] = off;
              } else
                off = st.o[0];
            }
            for (var i = 0; i < ll; ++i) {
              buf[oubt + i] = buf[spl + i];
            }
            oubt += ll, spl += ll;
            var stin = oubt - off;
            if (stin < 0) {
              var len = -stin;
              var bs = st.e + stin;
              if (len > ml)
                len = ml;
              for (var i = 0; i < len; ++i) {
                buf[oubt + i] = st.w[bs + i];
              }
              oubt += len, ml -= len, stin = 0;
            }
            for (var i = 0; i < ml; ++i) {
              buf[oubt + i] = buf[stin + i];
            }
            oubt += ml;
          }
          if (oubt != spl) {
            while (spl < buf.length) {
              buf[oubt++] = buf[spl++];
            }
          } else
            oubt = buf.length;
          if (out)
            st.y += oubt;
          else
            buf = slc(buf, 0, oubt);
        } else if (out) {
          st.y += lss;
          if (spl) {
            for (var i = 0; i < lss; ++i) {
              buf[i] = buf[spl + i];
            }
          }
        } else if (spl)
          buf = slc(buf, spl);
        st.b = ebt;
        return buf;
      }
      err(2);
    };
    cct = function(bufs, ol) {
      if (bufs.length == 1)
        return bufs[0];
      var buf = new u8(ol);
      for (var i = 0, b = 0; i < bufs.length; ++i) {
        var chk = bufs[i];
        buf.set(chk, b);
        b += chk.length;
      }
      return buf;
    };
    Decompress = /* @__PURE__ */ (function() {
      function Decompress2(ondata) {
        this.ondata = ondata;
        this.c = [];
        this.l = 0;
        this.z = 0;
      }
      Decompress2.prototype.push = function(chunk, final) {
        if (typeof this.s == "number") {
          var sub = Math.min(chunk.length, this.s);
          chunk = chunk.subarray(sub);
          this.s -= sub;
        }
        var sl = chunk.length;
        var ncs = sl + this.l;
        if (!this.s) {
          if (final) {
            if (!ncs) {
              this.ondata(new u8(0), true);
              return;
            }
            if (ncs < 5)
              err(5);
          } else if (ncs < 18) {
            this.c.push(chunk);
            this.l = ncs;
            return;
          }
          if (this.l) {
            this.c.push(chunk);
            chunk = cct(this.c, ncs);
            this.c = [];
            this.l = 0;
          }
          if (typeof (this.s = rzfh(chunk)) == "number")
            return this.push(chunk, final);
        }
        if (typeof this.s != "number") {
          if (ncs < (this.z || 3)) {
            if (final)
              err(5);
            this.c.push(chunk);
            this.l = ncs;
            return;
          }
          if (this.l) {
            this.c.push(chunk);
            chunk = cct(this.c, ncs);
            this.c = [];
            this.l = 0;
          }
          if (!this.z && ncs < (this.z = chunk[this.s.b] & 2 ? 4 : 3 + (chunk[this.s.b] >> 3 | chunk[this.s.b + 1] << 5 | chunk[this.s.b + 2] << 13))) {
            if (final)
              err(5);
            this.c.push(chunk);
            this.l = ncs;
            return;
          } else
            this.z = 0;
          for (; ; ) {
            var blk = rzb(chunk, this.s);
            if (!blk) {
              if (final)
                err(5);
              var adc = chunk.subarray(this.s.b);
              this.s.b = 0;
              this.c.push(adc), this.l += adc.length;
              return;
            } else {
              this.ondata(blk, false);
              cpw(this.s.w, 0, blk.length);
              this.s.w.set(blk, this.s.w.length - blk.length);
            }
            if (this.s.l) {
              var rest = chunk.subarray(this.s.b);
              this.s = this.s.c * 4;
              this.push(rest, final);
              return;
            }
          }
        } else if (final)
          err(5);
      };
      return Decompress2;
    })();
  }
});

// AppData/Local/Temp/tryai-build-single/entry.mjs
import { createHmac } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir as homedir2 } from "node:os";
import { join as join6, extname } from "node:path";

// AppData/Local/Temp/tryai-build-single/dist/scan.js
import { homedir } from "node:os";
import { basename as basename3, dirname as dirname3, join as join5 } from "node:path";
import { readFile as readFile3 } from "node:fs/promises";

// AppData/Local/Temp/tryai-build-single/dist/io.js
import { createReadStream as createReadStream2 } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { spawn } from "node:child_process";
import * as zlib2 from "node:zlib";

// AppData/Local/Temp/tryai-build-single/dist/zstd.js
import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import * as zlib from "node:zlib";
var mask = (1n << 64n) - 1n;
var p1 = 11400714785074694791n;
var p2 = 14029467366897019727n;
var p3 = 1609587929392839161n;
var p4 = 9650029242287828579n;
var p5 = 2870177450012600261n;
var rot = (n, bits) => (n << bits | n >> 64n - bits) & mask;
var round = (acc, n) => rot(acc + n * p2 & mask, 31n) * p1 & mask;
var Checksum = class {
  lanes = [p1 + p2 & mask, p2, 0n, -p1 & mask];
  pending = Buffer.alloc(0);
  length = 0;
  push(bytes2) {
    this.length += bytes2.length;
    const data = this.pending.length ? Buffer.concat([this.pending, bytes2]) : bytes2;
    let i = 0;
    for (; i + 32 <= data.length; i += 32)
      for (let lane = 0; lane < 4; lane++) {
        this.lanes[lane] = round(this.lanes[lane], data.readBigUInt64LE(i + lane * 8));
      }
    this.pending = Buffer.from(data.subarray(i));
  }
  digest() {
    let h = this.length >= 32 ? this.lanes.reduce((n, lane, i2) => n + rot(lane, [1n, 7n, 12n, 18n][i2]) & mask, 0n) : p5;
    if (this.length >= 32)
      for (const lane of this.lanes)
        h = (h ^ round(0n, lane)) * p1 + p4 & mask;
    h = h + BigInt(this.length) & mask;
    const data = this.pending;
    let i = 0;
    for (; i + 8 <= data.length; i += 8)
      h = rot(h ^ round(0n, data.readBigUInt64LE(i)), 27n) * p1 + p4 & mask;
    if (i + 4 <= data.length) {
      h = rot(h ^ BigInt(data.readUInt32LE(i)) * p1 & mask, 23n) * p2 + p3 & mask;
      i += 4;
    }
    for (; i < data.length; i++)
      h = rot(h ^ BigInt(data[i]) * p5 & mask, 11n) * p1 & mask;
    h ^= h >> 33n;
    h = h * p2 & mask;
    h ^= h >> 29n;
    h = h * p3 & mask;
    h ^= h >> 32n;
    return Number(h & 0xffffffffn);
  }
};
async function* zstdChunks(path, native = true) {
  const file = createReadStream(path, { highWaterMark: 256 * 1024 });
  const input = file[Symbol.asyncIterator]();
  let buffer = Buffer.alloc(0);
  let offset = 0;
  let frames = 0;
  async function read(n, eof = false) {
    const pieces = [];
    let size = 0;
    while (size < n) {
      if (offset === buffer.length) {
        const chunk = await input.next();
        if (chunk.done) {
          if (eof && size === 0)
            return void 0;
          throw new Error("Truncated Zstandard frame");
        }
        buffer = chunk.value;
        offset = 0;
      }
      const length = Math.min(n - size, buffer.length - offset);
      pieces.push(buffer.subarray(offset, offset + length));
      offset += length;
      size += length;
    }
    return pieces.length === 1 ? pieces[0] : Buffer.concat(pieces, size);
  }
  try {
    for (; ; ) {
      const magic = await read(4, true);
      if (!magic) {
        if (!frames)
          throw new Error("Empty Zstandard stream");
        return;
      }
      frames++;
      const m = magic.readUInt32LE();
      if ((m & 4294967280) === 407710288) {
        let remaining = (await read(4)).readUInt32LE();
        while (remaining) {
          const size = Math.min(remaining, 131072);
          await read(size);
          remaining -= size;
        }
        continue;
      }
      if (m !== 4247762216)
        throw new Error("Invalid Zstandard frame");
      const descriptor = await read(1);
      const flag = descriptor[0];
      if (flag & 8)
        throw new Error("Invalid Zstandard frame header");
      const single = !!(flag & 32);
      const contentBytes = [single ? 1 : 0, 2, 4, 8][flag >> 6];
      const rest = await read((single ? 0 : 1) + [0, 1, 2, 4][flag & 3] + contentBytes);
      let contentSize;
      if (contentBytes) {
        contentSize = 0n;
        for (let i = rest.length - contentBytes; i < rest.length; i++)
          contentSize |= BigInt(rest[i]) << BigInt((i - rest.length + contentBytes) * 8);
        if (contentBytes === 2)
          contentSize += 256n;
      }
      const dictBytes = [0, 1, 2, 4][flag & 3];
      const dictOffset = single ? 0 : 1;
      if (rest.subarray(dictOffset, dictOffset + dictBytes).some((byte) => byte !== 0))
        throw new Error("Zstandard dictionary unavailable");
      const windowBase = single ? 0 : 2 ** (10 + (rest[0] >> 3));
      const maxBlock = single ? Math.min(131072, Number(contentSize)) : Math.min(131072, windowBase + windowBase / 8 * (rest[0] & 7));
      let expected;
      async function* frame() {
        yield Buffer.concat([magic, descriptor, rest]);
        let last = false;
        while (!last) {
          const header = await read(3);
          const block = header.readUIntLE(0, 3);
          const type = block >> 1 & 3;
          const size = block >>> 3;
          if (type === 3 || size > maxBlock)
            throw new Error("Invalid Zstandard block");
          yield header;
          if (size || type === 1)
            yield await read(type === 1 ? 1 : size);
          last = !!(block & 1);
        }
        if (flag & 4) {
          const checksum = await read(4);
          expected = checksum.readUInt32LE();
          yield checksum;
        }
      }
      let outputSize = 0n;
      const create = zlib.createZstdDecompress;
      if (native && create) {
        const compressed = Readable.from(frame());
        const decoder = create();
        compressed.on("error", (error) => decoder.destroy(error));
        compressed.pipe(decoder);
        try {
          for await (const chunk of decoder) {
            outputSize += BigInt(chunk.length);
            yield chunk;
          }
        } finally {
          compressed.destroy();
          decoder.destroy();
        }
      } else {
        const { Decompress: Decompress2 } = await Promise.resolve().then(() => (init_esm(), esm_exports));
        const hash = flag & 4 ? new Checksum() : void 0;
        let chunks = [];
        const decoder = new Decompress2((chunk) => {
          const bytes2 = Buffer.from(chunk);
          outputSize += BigInt(bytes2.length);
          hash?.push(bytes2);
          chunks.push(bytes2);
        });
        for await (const chunk of frame()) {
          decoder.push(chunk);
          for (const bytes2 of chunks)
            yield bytes2;
          chunks = [];
        }
        decoder.push(new Uint8Array(), true);
        for (const bytes2 of chunks)
          yield bytes2;
        if (hash && hash.digest() !== expected)
          throw new Error("Zstandard checksum mismatch");
      }
      if (contentSize !== void 0 && outputSize !== contentSize)
        throw new Error("Zstandard content size mismatch");
    }
  } finally {
    file.destroy();
  }
}

// AppData/Local/Temp/tryai-build-single/dist/io.js
async function walk(root, accept) {
  const out = [];
  const queue = [root];
  for (let cursor = 0; cursor < queue.length; ) {
    const batch = queue.slice(cursor, cursor + 32);
    cursor += batch.length;
    const results = await Promise.all(batch.map(async (dir) => {
      try {
        return { dir, entries: await readdir(dir, { withFileTypes: true }) };
      } catch (error) {
        if (error.code === "ENOENT" || error.code === "ENOTDIR")
          return { dir, entries: [] };
        throw error;
      }
    }));
    for (const { dir, entries } of results)
      for (const item of entries) {
        const p = join(dir, item.name);
        if (item.isDirectory() && !["node_modules", ".git"].includes(item.name))
          queue.push(p);
        else if (item.isFile() && accept(item.name))
          out.push(p);
      }
  }
  return out.sort();
}
async function* decoded(path, force) {
  if (!/\.zstd?$/.test(path)) {
    yield* createReadStream2(path, { highWaterMark: 1024 * 1024 });
    return;
  }
  if (!force && typeof zlib2.createZstdDecompress === "function") {
    yield* zstdChunks(path);
    return;
  }
  if (force !== "js") {
    const child = spawn("zstd", ["-q", "-d", "-c", "--", path], { stdio: ["ignore", "pipe", "ignore"], windowsHide: true });
    const done = new Promise((resolve, reject) => {
      child.once("error", reject);
      child.once("close", resolve);
    });
    void done.catch(() => {
    });
    let emitted = false;
    try {
      for await (const chunk of child.stdout) {
        emitted = true;
        yield chunk;
      }
      if (await done !== 0)
        throw new Error("Zstandard decompression failed");
      return;
    } catch (error) {
      if (emitted || error.code !== "ENOENT")
        throw error;
    } finally {
      if (child.exitCode === null)
        child.kill();
    }
  }
  yield* zstdChunks(path, false);
}
async function readLines(path, visit, acceptPrefix, force) {
  let pieces = [];
  let length = 0;
  let discard = false;
  let classified = false;
  for await (const chunk of decoded(path, force)) {
    let start = 0;
    while (start < chunk.length) {
      const newline = chunk.indexOf(10, start);
      const end = newline < 0 ? chunk.length : newline;
      if (!discard) {
        const part = chunk.subarray(start, end);
        pieces.push(part);
        length += part.length;
        if (acceptPrefix && !classified && length >= 768) {
          const prefix = pieces.length === 1 ? part.subarray(0, 768) : Buffer.concat(pieces, length).subarray(0, 768);
          classified = true;
          const text2 = prefix.toString("utf8");
          if (acceptPrefix && !acceptPrefix(text2)) {
            pieces = [];
            length = 0;
            discard = true;
          }
        }
      }
      if (newline >= 0) {
        if (!discard && length > 0) {
          const line = pieces.length === 1 ? pieces[0].toString("utf8") : Buffer.concat(pieces, length).toString("utf8");
          if (!acceptPrefix || acceptPrefix(line.slice(0, 768)))
            visit(line);
        }
        pieces = [];
        length = 0;
        discard = false;
        classified = false;
      }
      start = end + 1;
    }
  }
  if (!discard && length > 0) {
    const line = Buffer.concat(pieces, length).toString("utf8");
    if (!acceptPrefix || acceptPrefix(line.slice(0, 768)))
      visit(line);
  }
}
async function largestFirst(paths) {
  let skipped = 0;
  const items = [];
  await Promise.all(paths.map(async (path) => {
    try {
      items.push({ path, size: (await stat(path)).size });
    } catch {
      skipped++;
    }
  }));
  return {
    paths: items.sort((a, b) => b.size - a.size || a.path.localeCompare(b.path)).map((x) => x.path),
    skipped
  };
}

// AppData/Local/Temp/tryai-build-single/dist/metadata.js
var fields = new Set(`type role timestamp timestamp_us created_at createdAt startTime lastUpdated
id uuid parentUuid sessionId session_id sessionID messageID requestId request_id message_id response_id
thread_id forked_from_id source subagent thread_spawn parent_thread_id history_base
model model_name modelID modelId model_id provider providerID model_provider
payload info usage usageMetadata message messages tokens total_token_usage last_token_usage
input_tokens cached_input_tokens cache_write_input_tokens cache_creation_tokens cache_creation_input_tokens
cache_read_input_tokens output_tokens reasoning_output_tokens total_tokens
input output cacheRead cacheWrite cache_read_tokens cache_write_tokens reasoning total cache read write
promptTokenCount cachedContentTokenCount candidatesTokenCount thoughtsTokenCount toolUsePromptTokenCount totalTokenCount
inputTokens outputTokens cachedReadTokens cacheCreationTokens reasoningTokens totalTokens
params update _meta eventId promptId agentTimestampMs sessionUpdate modelUsage current_model_id
step_index idx trajectory_id cascade_id time created completed status kind data stats result models
prompt candidates cached cached_tokens thoughts thoughts_tokens reasoning_tokens tool tool_tokens
prompt_tokens candidates_tokens compaction_response_id thread_token_usage thread_settings
output_tokens_details cache_creation ephemeral_5m_input_tokens ephemeral_1h_input_tokens
isSeeded seedLength seq turn step stream cacheReadTokens cacheWriteTokens
say ts modelInfo providerId tokensIn tokensOut cacheReads cacheWrites metrics model_usage
agent_id agentId event token_usage input_other input_cache_read input_cache_creation
executionId authType cachedTokens thoughtsTokens model_provider_id cost`.split(/\s+/));
var numericFields = new Set(`input_tokens cached_input_tokens cache_write_input_tokens cache_creation_tokens cache_creation_input_tokens
cache_read_input_tokens output_tokens reasoning_output_tokens total_tokens input output cacheRead cacheWrite cache_read_tokens cache_write_tokens
reasoning total read write prompt candidates cached cached_tokens thoughts thoughts_tokens reasoning_tokens tool tool_tokens
prompt_tokens candidates_tokens promptTokenCount cachedContentTokenCount candidatesTokenCount thoughtsTokenCount toolUsePromptTokenCount totalTokenCount
inputTokens outputTokens cachedReadTokens cacheCreationTokens reasoningTokens totalTokens ephemeral_5m_input_tokens ephemeral_1h_input_tokens
seedLength seq turn step cacheReadTokens cacheWriteTokens tokensIn tokensOut cacheReads cacheWrites ts
input_other input_cache_read input_cache_creation cachedTokens thoughtsTokens cost`.split(/\s+/));
var objects = new Set(`message payload info usage usageMetadata tokens total_token_usage last_token_usage params update _meta subagent
thread_spawn history_base cache stats result data modelUsage models output_tokens_details cache_creation thread_token_usage thread_settings
modelInfo metrics event token_usage`.split(/\s+/));
var arrays = /* @__PURE__ */ new Set(["messages", "stream", "model_usage"]);
var uiUsageFields = /* @__PURE__ */ new Set(["tokensIn", "tokensOut", "cacheReads", "cacheWrites", "modelInfo", "providerId"]);
var uiModelInfoFields = /* @__PURE__ */ new Set(["modelId", "providerId", "id", "provider"]);
var uiNumericFields = /* @__PURE__ */ new Set(["tokensIn", "tokensOut", "cacheReads", "cacheWrites"]);
var MetadataReader = class {
  text;
  encoded;
  end;
  i;
  constructor(text2, encoded = false, start = 0, end = text2.length) {
    this.text = text2;
    this.encoded = encoded;
    this.end = end;
    this.i = start;
  }
  next() {
    if (this.i >= this.end)
      return ["", this.i];
    const c = this.text[this.i];
    if (!this.encoded || c !== "\\")
      return [c, this.i + 1];
    const e = this.text[this.i + 1];
    if (e === "u") {
      const digits = this.text.slice(this.i + 2, this.i + 6);
      if (!/^[a-fA-F0-9]{4}$/.test(digits))
        throw new Error("Malformed metadata JSON");
      return [String.fromCharCode(parseInt(digits, 16)), this.i + 6];
    }
    const escapes = { '"': '"', "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "	" };
    if (!(e in escapes))
      throw new Error("Malformed metadata JSON");
    return [escapes[e], this.i + 2];
  }
  peek() {
    return this.next()[0];
  }
  take() {
    const [c, next] = this.next();
    this.i = next;
    return c;
  }
  ws() {
    while (this.i < this.end && this.peek().charCodeAt(0) <= 32)
      this.take();
  }
  skipEncodedString() {
    let escaped = false;
    while (this.i < this.end) {
      if (this.text[this.i] !== "\\") {
        const slash = this.text.indexOf("\\", this.i);
        this.i = slash < 0 || slash >= this.end ? this.end : slash;
        escaped = false;
        continue;
      }
      const code = this.text[this.i + 1];
      this.i += 2;
      let quote = code === '"';
      let backslash = code === "\\";
      if (code === "u") {
        const digits = this.text.slice(this.i, this.i + 4);
        this.i += 4;
        if (!/^[a-fA-F0-9]{4}$/.test(digits))
          throw new Error("Malformed metadata JSON");
        quote = digits === "0022";
        backslash = /^005c$/i.test(digits);
      } else if (!['"', "\\", "/", "b", "f", "n", "r", "t"].includes(code))
        throw new Error("Malformed metadata JSON");
      if (quote && !escaped)
        return;
      escaped = backslash && !escaped;
    }
    throw new Error("Malformed metadata JSON");
  }
  string(decode) {
    const start = this.i;
    if (this.take() !== '"')
      throw new Error("Malformed metadata JSON");
    if (!this.encoded) {
      while (this.i < this.end) {
        const end = this.text.indexOf('"', this.i);
        if (end < 0 || end >= this.end)
          break;
        let slashes = 0;
        for (let k = end - 1; k > start && this.text.charCodeAt(k) === 92; k--)
          slashes++;
        this.i = end + 1;
        if (slashes % 2 === 0)
          return decode ? JSON.parse(this.text.slice(start, this.i)) : void 0;
      }
    } else {
      if (!decode) {
        this.skipEncodedString();
        return;
      }
      let selected = decode ? '"' : "";
      let escaped = false;
      while (this.i < this.end) {
        const c = this.take();
        if (decode)
          selected += c;
        if (!escaped && c === '"')
          return decode ? JSON.parse(selected) : void 0;
        if (!escaped && c === "\\")
          escaped = true;
        else
          escaped = false;
      }
    }
    throw new Error("Malformed metadata JSON");
  }
  skip() {
    this.ws();
    const c = this.peek();
    if (c === '"') {
      this.string(false);
      return;
    }
    if (c === "{" || c === "[") {
      this.take();
      let depth = 1;
      while (this.i < this.end) {
        const ch = this.peek();
        if (ch === '"')
          this.string(false);
        else {
          this.take();
          if (ch === "{" || ch === "[")
            depth++;
          else if (ch === "}" || ch === "]")
            depth--;
        }
        if (!depth)
          return;
      }
      throw new Error("Malformed metadata JSON");
    }
    const start = this.i;
    while (this.i < this.end && !/[\s,\]}:]/.test(this.peek()))
      this.take();
    if (start === this.i)
      throw new Error("Malformed metadata JSON");
  }
  value(dynamic = false, depth = 0, objectsOnly = false, allowed) {
    if (depth > 80)
      throw new Error("Metadata nesting exceeds limit");
    this.ws();
    const c = this.peek();
    if (c === "{") {
      const out = /* @__PURE__ */ Object.create(null);
      this.take();
      this.ws();
      while (this.peek() !== "}") {
        const key = this.string(true);
        this.ws();
        if (this.take() !== ":")
          throw new Error("Malformed metadata JSON");
        this.ws();
        const v = this.peek();
        if (allowed) {
          const ok = allowed.has(key) && (uiNumericFields.has(key) ? /[-0-9]/.test(v) : key === "modelInfo" ? v === "{" : v === '"');
          if (ok)
            out[key] = this.value(false, depth + 1, false, key === "modelInfo" ? uiModelInfoFields : void 0);
          else
            this.skip();
        } else {
          const supported = dynamic ? v === "{" : !(numericFields.has(key) && !/[-0-9]/.test(v)) && !(objects.has(key) && v !== "{") && !(arrays.has(key) && v !== "[") && !(key === "time" && v !== "{" && !/[-0-9]/.test(v));
          if ((dynamic || fields.has(key)) && supported)
            out[key] = this.value(!dynamic && (key === "modelUsage" || key === "models"), depth + 1, arrays.has(key));
          else
            this.skip();
        }
        this.ws();
        if (this.peek() !== ",")
          break;
        this.take();
        this.ws();
      }
      if (this.take() !== "}")
        throw new Error("Malformed metadata JSON");
      return out;
    }
    if (c === "[") {
      const out = [];
      this.take();
      this.ws();
      while (this.peek() !== "]") {
        this.ws();
        if (objectsOnly && this.peek() !== "{")
          this.skip();
        else
          out.push(this.value(false, depth + 1));
        this.ws();
        if (this.peek() !== ",")
          break;
        this.take();
        this.ws();
      }
      if (this.take() !== "]")
        throw new Error("Malformed metadata JSON");
      return out;
    }
    if (c === '"')
      return this.string(true);
    let primitive = "";
    while (this.i < this.end && !/[\s,\]}:]/.test(this.peek()))
      primitive += this.take();
    if (!primitive)
      throw new Error("Malformed metadata JSON");
    return JSON.parse(primitive);
  }
  parse(allowed) {
    this.ws();
    if (allowed ? this.peek() !== "{" : !["{", "["].includes(this.peek()))
      throw new Error("Expected metadata object");
    const out = this.value(false, 0, true, allowed);
    this.ws();
    if (this.i !== this.end)
      throw new Error("Malformed metadata JSON");
    return out;
  }
};
function parseMetadata(text2) {
  return new MetadataReader(text2).parse();
}
function parseUiMessages(text2) {
  const reader = new MetadataReader(text2);
  const out = [];
  reader.ws();
  if (reader.take() !== "[")
    throw new Error("Expected UI message array");
  reader.ws();
  while (reader.peek() !== "]") {
    const start = reader.i;
    reader.skip();
    const end = reader.i;
    const item = parseMetadata(text2.slice(start, end));
    if (item.type === "say" && item.say === "api_req_started") {
      delete item.usage;
      const entry = new MetadataReader(text2, false, start, end);
      entry.take();
      entry.ws();
      while (entry.peek() !== "}") {
        const key = entry.string(true);
        entry.ws();
        if (entry.take() !== ":")
          throw new Error("Malformed UI message");
        entry.ws();
        const valueStart = entry.i;
        entry.skip();
        if (key === "text" && text2[valueStart] === '"') {
          item.usage = new MetadataReader(text2, true, valueStart + 1, entry.i - 1).parse(uiUsageFields);
        }
        entry.ws();
        if (entry.peek() !== ",")
          break;
        entry.take();
        entry.ws();
      }
      out.push(item);
    }
    reader.ws();
    if (reader.peek() !== ",")
      break;
    reader.take();
    reader.ws();
  }
  if (reader.take() !== "]")
    throw new Error("Malformed UI message array");
  reader.ws();
  if (reader.i !== text2.length)
    throw new Error("Malformed UI message array");
  return out;
}

// AppData/Local/Temp/tryai-build-single/dist/agents.js
import { readFile as readFile2 } from "node:fs/promises";
import { basename as basename2, dirname as dirname2, join as join4, relative, sep } from "node:path";

// AppData/Local/Temp/tryai-build-single/dist/agent-stores.js
import { readFile, readdir as readdir2 } from "node:fs/promises";
import { join as join2 } from "node:path";

// AppData/Local/Temp/tryai-build-single/dist/sqlite.js
import { basename } from "node:path";

// AppData/Local/Temp/tryai-build-single/dist/types.js
var SOURCES = ["codex", "claude-code", "antigravity", "gemini-cli", "grok", "opencode", "openclaw", "dsh", "cline", "roo-code", "kilo-code", "kimi-cli", "qwen-code"];
var tokenSum = (u) => u.input + u.cacheRead + u.cacheWrite + u.output;
function count(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0)
    return 0;
  const n = Math.trunc(value);
  if (!Number.isSafeInteger(n))
    throw new Error("Token count exceeds the safe integer range");
  return n;
}
var MAX_DATE_MS = 864e13;
function timestamp(value) {
  const n = typeof value === "number" ? value < 1e11 ? value * 1e3 : value : typeof value === "string" ? Date.parse(value) : NaN;
  return Number.isFinite(n) && n > 0 && n <= MAX_DATE_MS ? n : NaN;
}

// AppData/Local/Temp/tryai-build-single/dist/parsers.js
function record(source, model, time, key, usage2) {
  const t = timestamp(time);
  if (!Number.isFinite(t) || !tokenSum(usage2))
    return;
  return { source, model: typeof model === "string" ? model : source, timestamp: t, key, ...usage2 };
}
function retainHighest(map, next) {
  if (!next)
    return;
  const old = map.get(next.key);
  if (!old) {
    map.set(next.key, next);
    return;
  }
  old.input = Math.max(old.input, next.input);
  old.cacheRead = Math.max(old.cacheRead, next.cacheRead);
  old.cacheWrite = Math.max(old.cacheWrite, next.cacheWrite);
  old.output = Math.max(old.output, next.output);
  if (next.model !== next.source)
    old.model = next.model;
  old.timestamp = Math.min(old.timestamp, next.timestamp);
}
var ClaudeParser = class {
  fallbackSession;
  records;
  previousMessage;
  previousKey;
  shared;
  constructor(fallbackSession, shared, records) {
    this.fallbackSession = fallbackSession;
    this.records = records;
    this.shared = shared ?? { parents: /* @__PURE__ */ new Map() };
    this.shared.requests ??= /* @__PURE__ */ new Map();
  }
  root(key) {
    const parents = this.shared.parents;
    let root = key;
    while (parents.has(root) && parents.get(root) !== root)
      root = parents.get(root);
    while (parents.has(key) && parents.get(key) !== root) {
      const next = parents.get(key);
      parents.set(key, root);
      key = next;
    }
    parents.set(root, root);
    return root;
  }
  union(a, b) {
    const first2 = this.root(a);
    const second = this.root(b);
    const requests = this.shared.requests;
    const ra = requests.get(first2);
    const rb2 = requests.get(second);
    if (ra && rb2 && ra !== rb2)
      return first2;
    const roots = [first2, second].sort();
    const [keep, drop] = roots;
    if (keep === drop)
      return keep;
    this.shared.parents.set(drop, keep);
    if (ra || rb2)
      requests.set(keep, ra ?? rb2);
    requests.delete(drop);
    const old = this.records?.get(drop);
    if (old && this.records) {
      this.records.delete(drop);
      retainHighest(this.records, { ...old, key: keep });
    }
    return keep;
  }
  observe(d) {
    const message = d.message;
    if (!message || message.role && message.role !== "assistant" || d.type !== "assistant") {
      if (d.type === "user") {
        this.previousMessage = void 0;
        this.previousKey = void 0;
      }
      return;
    }
    const id = message.id ?? d.uuid;
    const session = d.sessionId ?? this.fallbackSession;
    const uuid = typeof d.uuid === "string" && d.uuid ? d.uuid : void 0;
    const parentUuid = typeof d.parentUuid === "string" && d.parentUuid ? d.parentUuid : void 0;
    const identity = `${session}|${id}`;
    const node = (u2) => `${identity}|uuid:${u2}`;
    let chainKey = this.root(uuid ? node(uuid) : parentUuid ? node(parentUuid) : `${identity}|ts:${d.timestamp ?? ""}`);
    const request = d.requestId ?? d.request_id;
    if (request) {
      const requestKey = `${id}|request:${request}`;
      this.shared.requests.set(this.root(requestKey), requestKey);
      chainKey = this.union(requestKey, chainKey);
    }
    if (uuid && parentUuid)
      chainKey = this.union(chainKey, node(parentUuid));
    if ((!uuid || !parentUuid) && this.previousMessage === identity && this.previousKey)
      chainKey = this.union(chainKey, this.previousKey);
    this.previousMessage = identity;
    this.previousKey = chainKey;
    const u = message.usage;
    if (!u || !id)
      return;
    return record("claude-code", message.model, d.timestamp, chainKey, {
      input: count(u.input_tokens),
      cacheRead: count(u.cache_read_input_tokens),
      cacheWrite: count(u.cache_creation_input_tokens),
      output: count(u.output_tokens)
    });
  }
};
var normalizeAntigravityId = (id) => id.trim().replace(/^(?:response|provider|message):/, "");
function antigravityIds(d) {
  const valid = (id) => typeof id === "string" && !!id.trim();
  return [.../* @__PURE__ */ new Set([
    ...[d.response_id, d.message_id, d.id].filter(valid).map(normalizeAntigravityId),
    ...[d.request_id, d.requestId].filter(valid).map((id) => `request:${id.trim().replace(/^request:/, "")}`)
  ])];
}
var AntigravityIndex = class {
  responses = /* @__PURE__ */ new Map();
  requests = /* @__PURE__ */ new Map();
  stepRecords = /* @__PURE__ */ new Map();
  primaryRecords = /* @__PURE__ */ new Set();
  anonSteps = /* @__PURE__ */ new Map();
  anonymousSlots = /* @__PURE__ */ new Map();
  identities(ids) {
    const normalized = ids.map(normalizeAntigravityId);
    return { primary: normalized.filter((id) => !id.startsWith("request:")), secondary: normalized.filter((id) => id.startsWith("request:")) };
  }
  match(conversation, steps, ids, anonymousKey) {
    const { primary, secondary } = this.identities(ids);
    for (const id of primary) {
      const key = this.responses.get(`${conversation}|id:${id}`);
      if (key)
        return key;
    }
    for (const id of secondary) {
      const keys = this.requests.get(`${conversation}|${id}`);
      if (keys)
        for (const key of keys) {
          if (this.primaryRecords.has(key) ? !primary.length : this.anonymousSlots.has(key))
            return key;
        }
    }
    for (const step of steps) {
      const stepKey = `${conversation}|step:${step}`;
      const candidates = primary.length ? this.anonSteps.get(stepKey) : this.stepRecords.get(stepKey);
      if (candidates)
        for (const key of candidates) {
          if (!this.primaryRecords.has(key) && !this.anonymousSlots.has(key))
            continue;
          if (!anonymousKey || primary.length || this.primaryRecords.has(key) || key === anonymousKey)
            return key;
        }
    }
  }
  consume(key) {
    for (const step of this.anonymousSlots.get(key) ?? []) {
      const slots = this.anonSteps.get(step);
      slots.delete(key);
      if (!slots.size)
        this.anonSteps.delete(step);
    }
    this.anonymousSlots.delete(key);
  }
  remember(conversation, steps, ids, key, allowAnonymous = true) {
    const { primary, secondary } = this.identities(ids);
    if (primary.length) {
      this.consume(key);
      this.primaryRecords.add(key);
      for (const id of primary)
        this.responses.set(`${conversation}|id:${id}`, key);
    }
    for (const id of secondary) {
      const requestKey = `${conversation}|${id}`;
      const keys = this.requests.get(requestKey) ?? /* @__PURE__ */ new Set();
      keys.add(key);
      this.requests.set(requestKey, keys);
    }
    if (allowAnonymous && !this.primaryRecords.has(key) && !this.anonymousSlots.has(key))
      this.anonymousSlots.set(key, /* @__PURE__ */ new Set());
    for (const step of steps) {
      const stepKey = `${conversation}|step:${step}`;
      const keys = this.stepRecords.get(stepKey) ?? /* @__PURE__ */ new Set();
      keys.add(key);
      this.stepRecords.set(stepKey, keys);
      if (allowAnonymous && !this.primaryRecords.has(key)) {
        const slots = this.anonSteps.get(stepKey) ?? /* @__PURE__ */ new Set();
        slots.add(key);
        this.anonSteps.set(stepKey, slots);
        const linked = this.anonymousSlots.get(key) ?? /* @__PURE__ */ new Set();
        linked.add(stepKey);
        this.anonymousSlots.set(key, linked);
      }
    }
  }
  retainTranscript(records, r, conversation, steps, ids) {
    const key = this.match(conversation, steps, ids, r.key) ?? r.key;
    retainHighest(records, { ...r, key });
    this.remember(conversation, steps, ids, key);
  }
  add(conversation, steps, ids, key) {
    this.remember(conversation, steps, ids, key);
  }
  has(conversation, steps, ids) {
    const key = this.match(conversation, steps, ids);
    if (!key)
      return false;
    this.consume(key);
    this.remember(conversation, steps, ids, key, false);
    return true;
  }
};
function antigravityRecord(d, conversation) {
  const u = d.usage ?? d;
  const ids = antigravityIds(d);
  return record("antigravity", d.model ?? u.model, d.created_at ?? d.timestamp ?? u.created_at ?? u.timestamp, `${conversation}|${ids.length ? `id:${ids[0]}` : `step:${d.step_index ?? d.idx ?? ""}|ts:${d.created_at ?? d.timestamp}|${d.model}`}`, {
    // These transcript fields are already disjoint; cache is NOT subtracted.
    input: count(u.input_tokens),
    cacheRead: count(u.cache_read_tokens ?? u.cache_read_input_tokens),
    cacheWrite: count(u.cache_write_tokens ?? u.cache_creation_input_tokens),
    output: count(u.output_tokens)
  });
}
function grokRecords(d, session, fallbackModel = "grok") {
  const p = d.params;
  const update = p?.update;
  if (update?.sessionUpdate !== "turn_completed" || !update.usage)
    return [];
  const u = update.usage;
  const meta = p._meta ?? {};
  const time = typeof meta.agentTimestampMs === "number" && meta.agentTimestampMs > 0 ? meta.agentTimestampMs : typeof d.timestamp === "number" ? d.timestamp * 1e3 : d.timestamp;
  const models = u.modelUsage && Object.keys(u.modelUsage).length ? Object.entries(u.modelUsage) : [[fallbackModel, u]];
  return models.flatMap(([model, value]) => {
    const inclusive = count(value.inputTokens);
    const read = Math.min(inclusive, count(value.cachedReadTokens));
    const write = Math.min(inclusive - read, count(value.cacheCreationTokens));
    const identity = meta.eventId ? `event:${meta.eventId}` : `${p.sessionId ?? session}|${time}|${[inclusive, read, write, count(value.outputTokens), count(value.reasoningTokens)].join(",")}`;
    const result = record("grok", model, time, `${identity}|${model}`, {
      input: inclusive - read - write,
      cacheRead: read,
      cacheWrite: write,
      output: count(value.outputTokens)
      // already includes reasoning
    });
    return result ? [result] : [];
  });
}
function first(u, keys) {
  return count(keys.map((k) => u[k]).find((v) => typeof v === "number" && Number.isFinite(v)));
}
function geminiRecords(d, session, fallbackTime, direct = true) {
  const sid = d.sessionId ?? d.session_id ?? session;
  if (Array.isArray(d.messages))
    return d.messages.flatMap((m) => geminiRecords(m, sid, d.startTime ?? d.lastUpdated ?? fallbackTime));
  if (d.type && !["gemini", "assistant", "result"].includes(d.type))
    return [];
  const usage2 = d.usageMetadata;
  let u = d.tokens;
  if (usage2)
    u = {
      input: usage2.promptTokenCount,
      output: usage2.candidatesTokenCount,
      cached: usage2.cachedContentTokenCount,
      thoughts: usage2.thoughtsTokenCount,
      tool: usage2.toolUsePromptTokenCount,
      total: usage2.totalTokenCount
    };
  const stats = d.stats ?? d.result?.stats;
  if (!u && stats?.models) {
    return Object.entries(stats.models).flatMap(([model, stats2]) => geminiRecords({ model, tokens: stats2.tokens ?? stats2, timestamp: d.timestamp ?? fallbackTime, id: d.id }, sid, fallbackTime, false).map((r) => ({ ...r, key: `${r.key}|${model}` })));
  }
  if (!u && stats)
    return geminiRecords({ model: d.model, tokens: stats.tokens ?? stats, timestamp: d.timestamp ?? fallbackTime, id: d.id }, sid, fallbackTime, false);
  if (!u || typeof u !== "object")
    return [];
  const input = first(u, ["input", "prompt", "input_tokens", "prompt_tokens"]);
  const output = first(u, ["output", "candidates", "output_tokens", "candidates_tokens"]);
  const read = first(u, ["cached", "cached_tokens"]);
  const thoughts = first(u, ["thoughts", "reasoning", "thoughts_tokens", "reasoning_tokens"]);
  const tool = first(u, ["tool", "tool_tokens"]);
  const totalValue = u.total ?? u.total_tokens;
  const inclusive = input + output + thoughts + tool;
  const overlap = !!usage2 || !direct || read > 0 && typeof totalValue === "number" && [inclusive, input + output + tool].includes(count(totalValue));
  const uncached = Math.max(0, input - (overlap ? Math.min(input, read) : 0)) + tool;
  const base = uncached + read + output;
  const outputIncludingReasoning = output + (typeof totalValue === "number" ? Math.max(0, count(totalValue) - base) : thoughts);
  const time = d.timestamp ?? d.created_at ?? fallbackTime;
  const result = record("gemini-cli", d.model, time, `${sid}|${d.id ?? `${time}|${d.model}|${uncached},${read},${outputIncludingReasoning}`}`, {
    input: uncached,
    cacheRead: read,
    cacheWrite: 0,
    output: outputIncludingReasoning
  });
  return result ? [result] : [];
}
function openCodeRecord(d, id, session, time) {
  if (d.role && d.role !== "assistant")
    return;
  const t = d.tokens;
  if (!t)
    return;
  const input = count(t.input);
  const read = count(t.cache?.read);
  const write = count(t.cache?.write);
  const output = count(t.output);
  const base = input + read + write + output;
  const reasoning = count(t.reasoning);
  const extra = typeof t.total === "number" && Number.isFinite(t.total) && t.total >= base ? Math.min(reasoning, Math.max(0, count(t.total) - base)) : reasoning;
  return record("opencode", d.modelID ?? d.model?.id ?? d.model?.modelID, d.time?.created ?? time, `${session ?? d.sessionID ?? "session"}|${id ?? d.id ?? `${d.time?.created}|${base}|${extra}`}`, {
    input,
    cacheRead: read,
    cacheWrite: write,
    output: output + extra
  });
}
function openClawRecord(d, session, model) {
  if (d.type !== "message" || d.message?.role !== "assistant" || !d.message.usage)
    return;
  const m = d.message;
  const u = m.usage;
  const input = count(u.input);
  const read = count(u.cacheRead);
  const write = count(u.cacheWrite);
  const output = count(u.output);
  const base = input + read + write + output;
  const extra = Math.max(0, count(u.totalTokens) - base);
  const time = m.timestamp ?? d.timestamp;
  return record("openclaw", m.modelId ?? m.model ?? model, time, `${session}|${d.id ?? `${time}|${m.model}|${base}`}`, { input, cacheRead: read, cacheWrite: write, output: output + extra });
}

// AppData/Local/Temp/tryai-build-single/dist/antigravity-proto.js
function fields2(data) {
  let offset = 0;
  function varint() {
    let n = 0n;
    for (let shift = 0n; shift <= 63n; shift += 7n) {
      if (offset >= data.length)
        throw new Error("Truncated protobuf metadata");
      const byte = data[offset++];
      if (shift === 63n && (byte & 127) > 1)
        throw new Error("Invalid protobuf metadata");
      n |= BigInt(byte & 127) << shift;
      if (!(byte & 128)) {
        return n > BigInt(Number.MAX_SAFE_INTEGER) ? n : Number(n);
      }
    }
    throw new Error("Invalid protobuf metadata");
  }
  const out = [];
  while (offset < data.length) {
    const tag = varint();
    if (typeof tag !== "number")
      throw new Error("Invalid protobuf tag");
    const n = Math.floor(tag / 8);
    const wire = tag % 8;
    if (!n)
      throw new Error("Invalid protobuf metadata");
    if (wire === 0)
      out.push({ n, value: varint() });
    else if (wire === 2) {
      const length = varint();
      if (typeof length !== "number" || length > data.length - offset)
        throw new Error("Truncated protobuf metadata");
      out.push({ n, value: data.subarray(offset, offset + length) });
      offset += length;
    } else if (wire === 1 || wire === 5) {
      offset += wire === 1 ? 8 : 4;
      if (offset > data.length)
        throw new Error("Truncated protobuf metadata");
      out.push({ n, value: null });
    } else
      throw new Error("Unsupported protobuf metadata");
  }
  return out;
}
function num(f, n) {
  const value = [...f].reverse().find((x) => x.n === n && (typeof x.value === "number" || typeof x.value === "bigint"))?.value;
  if (typeof value === "bigint")
    throw new Error("Unrepresentable numeric metadata");
  return value;
}
var bytes = (f, n) => f.find((x) => x.n === n && x.value instanceof Uint8Array)?.value;
function text(f, n) {
  const b = [...f].reverse().find((x) => x.n === n && x.value instanceof Uint8Array)?.value;
  if (!(b instanceof Uint8Array) || b.length > 256)
    return;
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(b).trim() || void 0;
  } catch {
    return;
  }
}
function protoTime(data) {
  if (!data)
    return;
  const f = fields2(data);
  const seconds = num(f, 1);
  if (!seconds || seconds < 0)
    return;
  const ms = seconds * 1e3 + Math.floor(Math.min(num(f, 2) ?? 0, 999999999) / 1e6);
  return Number.isSafeInteger(ms) ? ms : void 0;
}
function usage(data) {
  const f = fields2(data);
  return {
    modelId: num(f, 1),
    input: num(f, 2) ?? 0,
    output: num(f, 3) ?? 0,
    write: num(f, 4) ?? 0,
    read: num(f, 5) ?? 0,
    reasoning: num(f, 9) ?? 0,
    visible: num(f, 10) ?? 0,
    ids: [[11, "response"], [12, "provider"], [7, "message"]].flatMap(([n, kind]) => {
      const id = text(f, Number(n));
      return id ? [`${kind}:${id}`] : [];
    })
  };
}
function usages(f, primaryField, retryField) {
  const main2 = bytes(f, primaryField);
  const primary = main2 ? usage(main2) : void 0;
  const retries = f.filter((x) => x.n === retryField && x.value instanceof Uint8Array).flatMap((x) => {
    const u = bytes(fields2(x.value), 2);
    return u ? [usage(u)] : [];
  });
  if (primary) {
    const numbers = (u) => [u.modelId, u.input, u.output, u.write, u.read, u.reasoning, u.visible].join(",");
    const mirror = retries.findIndex((r) => numbers(r) === numbers(primary) && r.ids.every((id) => primary.ids.includes(id)));
    if (mirror >= 0)
      retries.splice(mirror, 1);
  }
  return [...primary ? [primary] : [], ...retries];
}
function parseGeneration(data) {
  const root = fields2(data);
  const chat = bytes(root, 1);
  if (!chat)
    throw new Error("Unsupported generation metadata");
  const f = fields2(chat);
  const generation = bytes(f, 9);
  const steps = [];
  for (const field of root.filter((x) => x.n === 2)) {
    if (typeof field.value === "number")
      steps.push(field.value);
    else if (field.value instanceof Uint8Array) {
      let n = 0;
      let scale = 1;
      for (const byte of field.value) {
        n += (byte & 127) * scale;
        if (byte & 128) {
          scale *= 128;
          if (!Number.isSafeInteger(scale))
            break;
        } else {
          if (Number.isSafeInteger(n))
            steps.push(n);
          n = 0;
          scale = 1;
        }
      }
    }
  }
  return {
    model: text(f, 19) ?? text(f, 21),
    modelId: num(f, 3),
    timestamp: generation ? protoTime(bytes(fields2(generation), 4)) : void 0,
    steps,
    usages: usages(f, 4, 17)
  };
}
function parseStep(data) {
  const f = fields2(data);
  const info = bytes(f, 24);
  const model = info ? fields2(info) : [];
  return {
    model: text(model, 12) ?? text(model, 8),
    modelId: num(model, 1),
    timestamp: protoTime(bytes(f, 8) ?? bytes(f, 1)),
    steps: [],
    usages: usages(f, 9, 28)
  };
}
function parseTrajectoryTime(data) {
  return protoTime(bytes(fields2(data), 2));
}
function antigravityModel(id, hint) {
  const ids = { 246: "gemini-2.5-pro", 312: "gemini-2.5-flash", 313: "gemini-2.5-flash-thinking", 329: "gemini-2.5-flash-thinking", 330: "gemini-2.5-flash-lite", 281: "claude-sonnet-4", 282: "claude-sonnet-4", 290: "claude-opus-4", 291: "claude-opus-4", 333: "claude-4.5-sonnet", 334: "claude-4.5-sonnet", 340: "claude-4.5-haiku", 341: "claude-4.5-haiku", 342: "gpt-oss-120b-medium" };
  const placeholders = { 1318: "gemini-3.8-flash-high", 1319: "gemini-3.8-flash-medium", 1320: "gemini-3.8-flash-low", 1298: "gemini-3.7-flash-high", 1299: "gemini-3.7-flash-medium", 1300: "gemini-3.7-flash-low", 1417: "gemini-4-argon", 1418: "gemini-4-argon", 1419: "gemini-4-argon", 1402: "claude-opus-5-5", 1026: "claude-opus-4-6", 1035: "claude-sonnet-4-6" };
  const known = id ? ids[id] ?? placeholders[id] : void 0;
  if (known)
    return known;
  if (hint) {
    const normalized = hint.trim().toLowerCase();
    const placeholder = /^model_placeholder_m(\d+)$/.exec(normalized);
    if (placeholder)
      return placeholders[Number(placeholder[1]) + 1e3] ?? `antigravity-model-${Number(placeholder[1]) + 1e3}`;
    return normalized.replace(/\s+/g, "-");
  }
  return id ? `antigravity-model-${id}` : "antigravity";
}

// AppData/Local/Temp/tryai-build-single/dist/sqlite.js
async function sqliteModule() {
  try {
    return await import("node:sqlite");
  } catch {
    return void 0;
  }
}
function warning(stats, key, n = 1) {
  stats.warnings[key] = (stats.warnings[key] ?? 0) + n;
}
function tables(db) {
  return new Set(db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().map((row) => row.name));
}
function hasColumns(db, table, required) {
  const names2 = new Set(db.prepare(`PRAGMA table_info("${table}")`).all().map((row) => row.name));
  return required.every((name) => names2.has(name));
}
async function readOpenCodeDatabase(path, stats) {
  const sqlite = await sqliteModule();
  if (!sqlite) {
    warning(stats, "sqlite-unavailable");
    stats.skipped++;
    return [];
  }
  let db;
  const out = /* @__PURE__ */ new Map();
  try {
    db = new sqlite.DatabaseSync(path, { readOnly: true });
    db.exec("PRAGMA query_only = ON; BEGIN DEFERRED TRANSACTION");
    const names2 = tables(db);
    const cutoffs = /* @__PURE__ */ new Map();
    if (names2.has("session_v2") && names2.has("session_message") && hasColumns(db, "session_v2", ["id", "fork_session_id", "fork_boundary"]) && hasColumns(db, "session_message", ["id", "session_id", "seq"])) {
      for (const fork of db.prepare("SELECT id, fork_session_id, fork_boundary FROM session_v2 WHERE fork_session_id IS NOT NULL AND fork_boundary IS NOT NULL").iterate()) {
        try {
          const boundary = parseMetadata(fork.fork_boundary);
          const row = db.prepare("SELECT seq FROM session_message WHERE session_id = ? AND id = ? LIMIT 1").get(fork.fork_session_id, boundary.messageID);
          if (!row || !["through", "before"].includes(boundary.type)) {
            warning(stats, "fork-boundary-unresolved");
            continue;
          }
          const cutoff = boundary.type === "through" ? row.seq : db.prepare("SELECT MAX(seq) AS seq FROM session_message WHERE session_id = ? AND seq < ?").get(fork.fork_session_id, row.seq)?.seq;
          if (typeof cutoff === "number")
            cutoffs.set(fork.id, cutoff);
        } catch {
          warning(stats, "fork-boundary-unresolved");
        }
      }
    }
    for (const table of ["message", "session_message"]) {
      if (!names2.has(table) || !hasColumns(db, table, ["id", "session_id", "data", "time_created"]))
        continue;
      const hasSeq = hasColumns(db, table, ["seq"]);
      const hasType = hasColumns(db, table, ["type"]);
      const query = `SELECT id, session_id, time_created, ${hasSeq ? "seq" : "NULL"} AS seq, ${hasType ? "type" : "NULL"} AS row_type,
        json_object('role', json_extract(data, '$.role'),
        'modelID', json_extract(data, '$.modelID'), 'model', json_extract(data, '$.model'),
        'tokens', json_extract(data, '$.tokens'), 'time', json_extract(data, '$.time'), 'status', json_extract(data, '$.status')) AS usage
        FROM "${table}" WHERE json_valid(data) AND json_type(data, '$.tokens') = 'object'`;
      for (const row of db.prepare(query).iterate()) {
        const cutoff = cutoffs.get(row.session_id);
        if (typeof row.seq === "number" && cutoff !== void 0 && row.seq <= cutoff)
          continue;
        if (hasType && !["assistant", "compaction"].includes(row.row_type))
          continue;
        const data = parseMetadata(row.usage);
        if (row.row_type === "compaction" && data.status !== "completed")
          continue;
        retainHighest(out, openCodeRecord(data, row.id, row.session_id, row.time_created));
      }
    }
    db.exec("ROLLBACK");
  } catch {
    warning(stats, "sqlite-read-failed");
    stats.skipped++;
  } finally {
    db?.close();
  }
  return [...out.values()];
}
async function readAntigravityDatabase(path, knownSteps, stats) {
  const sqlite = await sqliteModule();
  if (!sqlite) {
    warning(stats, "sqlite-unavailable");
    stats.skipped++;
    return [];
  }
  let db;
  try {
    db = new sqlite.DatabaseSync(path, { readOnly: true });
    db.exec("PRAGMA query_only = ON; BEGIN DEFERRED TRANSACTION");
    const names2 = tables(db);
    let conversation = basename(path, ".db");
    if (names2.has("trajectory_meta") && hasColumns(db, "trajectory_meta", ["trajectory_id"])) {
      conversation = db.prepare("SELECT trajectory_id FROM trajectory_meta LIMIT 1").get()?.trajectory_id ?? conversation;
    }
    if (!names2.has("gen_metadata") || !hasColumns(db, "gen_metadata", ["idx", "data"])) {
      warning(stats, "sqlite-unsupported-schema");
      stats.skipped++;
      return [];
    }
    const out = /* @__PURE__ */ new Map();
    const newlySeen = [];
    const metadata = [];
    let undecoded = 0;
    let trajectoryTime;
    if (names2.has("trajectory_metadata_blob") && hasColumns(db, "trajectory_metadata_blob", ["data"])) {
      for (const row of db.prepare("SELECT data FROM trajectory_metadata_blob").iterate()) {
        try {
          trajectoryTime ??= parseTrajectoryTime(row.data);
        } catch {
        }
      }
    }
    for (const row of db.prepare("SELECT idx, data FROM gen_metadata ORDER BY idx").iterate()) {
      const bytes2 = typeof row.data === "string" ? Buffer.from(row.data) : Buffer.from(row.data ?? []);
      if (bytes2[0] === 123) {
        try {
          const parsed = parseMetadata(bytes2.toString("utf8"));
          const r = antigravityRecord({ ...parsed, step_index: row.idx }, conversation);
          if (r) {
            const ids = antigravityIds(parsed);
            if (knownSteps.has(conversation, [row.idx], ids)) {
              warning(stats, "duplicate-conversation-step");
            } else {
              retainHighest(out, r);
              newlySeen.push({ steps: [row.idx], ids, key: r.key });
            }
          }
        } catch {
          stats.malformed++;
        }
      } else {
        try {
          metadata.push({ index: row.idx, generation: true, data: parseGeneration(bytes2) });
        } catch {
          undecoded++;
        }
      }
    }
    if (names2.has("steps") && hasColumns(db, "steps", ["idx", "metadata"])) {
      for (const row of db.prepare("SELECT idx, metadata FROM steps WHERE metadata IS NOT NULL ORDER BY idx").iterate()) {
        try {
          metadata.push({ index: row.idx, generation: false, data: parseStep(row.metadata) });
        } catch {
          undecoded++;
        }
      }
    }
    const stepTimes = /* @__PURE__ */ new Map();
    for (const row of metadata)
      if (row.data.timestamp) {
        for (const index of row.generation ? row.data.steps : [row.index])
          stepTimes.set(index, Math.min(stepTimes.get(index) ?? Infinity, row.data.timestamp));
      }
    const defaultModel = [...metadata].reverse().find((row) => row.data.model)?.data.model;
    for (const row of metadata) {
      const linkedSteps = row.generation ? row.data.steps : [row.index];
      const time = row.data.timestamp ?? linkedSteps.map((step) => stepTimes.get(step)).find(Boolean) ?? trajectoryTime;
      if (!time) {
        if (row.data.usages.length)
          warning(stats, "generation-timestamp-missing");
        continue;
      }
      row.data.usages.forEach((u, attempt) => {
        const output = Math.max(u.output, u.visible + u.reasoning);
        if (!u.input && !u.read && !u.write && !output)
          return;
        const fallback = `${conversation}|${linkedSteps.length ? `step:${linkedSteps[0]}` : `generation:${row.index}`}|attempt:${attempt}`;
        const key = u.ids.length ? `${conversation}|id:${normalizeAntigravityId(u.ids[0])}` : fallback;
        if (knownSteps.has(conversation, linkedSteps, u.ids)) {
          warning(stats, "duplicate-conversation-step");
          return;
        }
        retainHighest(out, {
          source: "antigravity",
          timestamp: time,
          model: antigravityModel(u.modelId ?? row.data.modelId, row.data.model ?? defaultModel),
          key,
          input: u.input,
          cacheRead: u.read,
          cacheWrite: u.write,
          output
        });
        newlySeen.push({ steps: linkedSteps, ids: u.ids, key });
      });
    }
    if (undecoded) {
      warning(stats, "protobuf-metadata-skipped", undecoded);
      stats.skipped++;
    }
    for (const seen of newlySeen)
      knownSteps.add(conversation, seen.steps, seen.ids, seen.key);
    return [...out.values()];
  } catch {
    warning(stats, "sqlite-read-failed");
    stats.skipped++;
    return [];
  } finally {
    db?.close();
  }
}

// AppData/Local/Temp/tryai-build-single/dist/agent-stores.js
var unique = (paths) => [...new Set(paths.filter((p) => !!p))];
var modelId = (value) => typeof value === "string" && !!value.trim() ? value : "unknown";
function millis(time) {
  return typeof time === "number" ? time : typeof time === "string" ? Date.parse(time) : NaN;
}
function usageRecord(source, model, time, key, usage2, stats) {
  if (Object.values(usage2).some((n) => !Number.isSafeInteger(n) || n < 0) || !Number.isSafeInteger(tokenSum(usage2))) {
    warning(stats, "usage-bucket-anomaly");
    return;
  }
  if (!tokenSum(usage2))
    return;
  if (!Number.isSafeInteger(time) || time <= 0 || time > MAX_DATE_MS) {
    warning(stats, "usage-timestamp-missing");
    return;
  }
  return { source, model: modelId(model), timestamp: time, key, ...usage2 };
}
function validCounts(stats, ...counts) {
  if (counts.some((n) => !Number.isSafeInteger(n) || n < 0)) {
    warning(stats, "usage-bucket-anomaly");
    return false;
  }
  return true;
}
var AgentStore = class {
  stats;
  constructor(stats) {
    this.stats = stats;
  }
  async files(roots, accept) {
    const paths = /* @__PURE__ */ new Set();
    for (const root of unique(roots)) {
      try {
        for (const path of await walk(root, accept))
          paths.add(path);
      } catch {
        warning(this.stats, "directory-unreadable");
      }
    }
    return [...paths].sort();
  }
  async json(path, ui = false) {
    let text2;
    try {
      text2 = await readFile(path, "utf8");
    } catch {
      this.stats.skipped++;
      warning(this.stats, "file-unreadable");
      return;
    }
    try {
      return ui ? parseUiMessages(text2) : parseMetadata(text2);
    } catch {
      this.stats.malformed++;
      return;
    }
  }
  async lines(path, visit) {
    let index = 0;
    try {
      await readLines(path, (text2) => {
        index++;
        let data;
        try {
          data = parseMetadata(text2);
        } catch {
          this.stats.malformed++;
          return;
        }
        visit(data, index);
      });
      return true;
    } catch {
      this.stats.skipped++;
      warning(this.stats, "file-unreadable");
      return false;
    }
  }
};
async function extensionTaskRoots(home, env, extension, stats, platform = process.platform) {
  const apps = ["Code", "Code - Insiders", "Cursor", "Windsurf", "VSCodium"];
  const base = platform === "darwin" ? join2(home, "Library", "Application Support") : platform === "win32" ? env.APPDATA || join2(home, "AppData", "Roaming") : env.XDG_CONFIG_HOME || join2(home, ".config");
  const directories = unique([env.VSCODE_APPDATA, ...apps.map((app) => join2(base, app))]);
  const out = [];
  for (const dir of directories) {
    const user = join2(dir, "User");
    out.push(join2(user, "globalStorage", extension, "tasks"));
    try {
      for (const profile of await readdir2(join2(user, "profiles"), { withFileTypes: true })) {
        if (profile.isDirectory())
          out.push(join2(user, "profiles", profile.name, "globalStorage", extension, "tasks"));
      }
    } catch (error) {
      if (!["ENOENT", "ENOTDIR"].includes(error.code))
        warning(stats, "directory-unreadable");
    }
  }
  return unique(out);
}

// AppData/Local/Temp/tryai-build-single/dist/kilo.js
import { dirname, isAbsolute, join as join3 } from "node:path";
function kiloRecord(d, id, time, s) {
  if (d.role && d.role !== "assistant" || !d.tokens)
    return;
  const t = d.tokens;
  const input = t.input ?? 0, read = t.cache?.read ?? 0, write = t.cache?.write ?? 0, output = t.output ?? 0, reasoning = t.reasoning ?? 0;
  if (!validCounts(s, input, read, write, output, reasoning) || t.total != null && !validCounts(s, t.total))
    return;
  const base = input + read + write + output;
  const extra = typeof t.total === "number" ? Math.min(reasoning, Math.max(0, t.total - base)) : reasoning;
  return usageRecord("kilo-code", d.modelID ?? d.model?.id ?? d.model?.modelID, millis(d.time?.created ?? time), `kilo-code|id:${id}`, { input, cacheRead: read, cacheWrite: write, output: output + extra }, s);
}
var names = (db) => new Set(db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().map((r) => r.name));
var columns = (db, table) => new Set(db.prepare(`PRAGMA table_info("${table}")`).all().map((r) => r.name));
var has = (cols, required) => required.every((c) => cols.has(c));
var numSql = (expr) => `CASE WHEN json_type(data, '${expr}') IN ('integer', 'real') THEN json_extract(data, '${expr}') ELSE NULL END`;
var strSql = (expr) => `CASE WHEN json_type(data, '${expr}') = 'text' THEN json_extract(data, '${expr}') ELSE NULL END`;
var badNumSql = (expr) => `(json_type(data, '${expr}') IS NOT NULL AND json_type(data, '${expr}') NOT IN ('null', 'integer', 'real'))`;
var badObjSql = (expr) => `(json_type(data, '${expr}') IS NOT NULL AND json_type(data, '${expr}') NOT IN ('null', 'object'))`;
var projection = `CASE WHEN ${badObjSql("$.tokens")}
  OR (json_type(data, '$.tokens') = 'object' AND (
    ${badNumSql("$.tokens.input")} OR ${badNumSql("$.tokens.output")} OR ${badNumSql("$.tokens.reasoning")} OR ${badNumSql("$.tokens.total")}
    OR ${badObjSql("$.tokens.cache")}
    OR (json_type(data, '$.tokens.cache') = 'object' AND (${badNumSql("$.tokens.cache.read")} OR ${badNumSql("$.tokens.cache.write")}))
  ))
  OR ${badNumSql("$.cost")}
  OR ${badObjSql("$.time")}
  OR (json_type(data, '$.time') = 'object' AND (${badNumSql("$.time.created")} OR ${badNumSql("$.time.completed")}))
  THEN 1 ELSE 0 END AS bad_shape,
  json_object('role', ${strSql("$.role")},
  'modelID', coalesce(${strSql("$.modelID")}, ${strSql("$.model.id")}, ${strSql("$.model.modelID")}),
  'messageID', ${strSql("$.messageID")},
  'cost', ${numSql("$.cost")},
  'tokens', CASE WHEN json_type(data, '$.tokens') = 'object' THEN json_object(
    'input', ${numSql("$.tokens.input")}, 'output', ${numSql("$.tokens.output")},
    'reasoning', ${numSql("$.tokens.reasoning")}, 'total', ${numSql("$.tokens.total")},
    'cache', CASE WHEN json_type(data, '$.tokens.cache') = 'object' THEN json_object(
      'read', ${numSql("$.tokens.cache.read")}, 'write', ${numSql("$.tokens.cache.write")}) ELSE NULL END) ELSE NULL END,
  'time', json_object('created', ${numSql("$.time.created")}, 'completed', ${numSql("$.time.completed")})) AS usage`;
var PRIORITY_V2 = 3;
var PRIORITY_V1 = 2;
var PRIORITY_JSON = 1;
var PRIORITY_PART_SQLITE = 1;
var PRIORITY_PART_JSON = 0;
function finiteNumber(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : void 0;
}
function recordSessionCreated(map, sessionId, created) {
  if (typeof sessionId !== "string" || !sessionId)
    return;
  const ts = finiteNumber(created);
  if (ts === void 0 || ts <= 0)
    return;
  const prev = map.get(sessionId);
  if (prev === void 0 || ts < prev)
    map.set(sessionId, ts);
}
var MOD36 = 0x1000000000n;
var HALF36 = 0x800000000n;
var MASK48 = 0xffffffffffffn;
function kiloIdDeltaMs(id, referenceMs, descending = false) {
  const match = descending ? /^ses_([0-9a-f]{12})[0-9A-Za-z]{14}$/.exec(id) : /^(?:msg|prt)_([0-9a-f]{12})[0-9A-Za-z]{14}$/.exec(id);
  if (!match || !Number.isSafeInteger(referenceMs) || referenceMs < 0)
    return void 0;
  let encoded = BigInt(`0x${match[1]}`);
  if (descending)
    encoded = ~encoded & MASK48;
  const idLow = encoded >> 12n;
  const refLow = BigInt(referenceMs) & MOD36 - 1n;
  let diff = (idLow - refLow + MOD36) % MOD36;
  if (diff >= HALF36)
    diff -= MOD36;
  return Number(diff);
}
function addMessage(index, d, id, time, s, priority, sessionId) {
  if (index.excluded.has(id) || d.role && d.role !== "assistant")
    return;
  const sid = typeof sessionId === "string" && sessionId ? sessionId : typeof d.sessionID === "string" && d.sessionID ? d.sessionID : void 0;
  const prevMeta = index.messages.get(id);
  if (!prevMeta || priority > prevMeta.priority) {
    index.messages.set(id, { priority, sessionId: sid ?? prevMeta?.sessionId, data: { ...d, time: { created: d.time?.created ?? time, completed: d.time?.completed } } });
  }
  const r = kiloRecord(d, id, time, s);
  if (!r)
    return;
  const prev = index.entries.get(r.key);
  if (!prev || priority > prev.priority) {
    index.entries.set(r.key, {
      priority,
      id,
      sessionId: sid ?? prev?.sessionId,
      cost: finiteNumber(d.cost),
      timeCompleted: finiteNumber(d.time?.completed),
      record: r
    });
  }
  index.covered.add(id);
}
function deduplicateForkCopies(index, s) {
  const groups = /* @__PURE__ */ new Map();
  for (const entry of index.entries.values()) {
    const r = entry.record;
    const sig = `${r.timestamp}|${entry.timeCompleted ?? ""}|${r.model}|${r.input},${r.cacheRead},${r.cacheWrite},${r.output}`;
    const list = groups.get(sig) ?? [];
    list.push(entry);
    groups.set(sig, list);
  }
  for (const group of groups.values()) {
    if (group.length < 2)
      continue;
    const sessions = new Set(group.map((e) => e.sessionId).filter((id) => !!id));
    if (sessions.size < 2)
      continue;
    const hasOriginalCost = group.some((e) => e.cost === void 0 || e.cost > 0);
    const hasPromptId = group.some((e) => {
      const d = kiloIdDeltaMs(e.id, e.record.timestamp, false);
      return d !== void 0 && d <= 50;
    });
    const originals = [];
    const copies = [];
    let resolvedEvidence = 0;
    for (const e of group) {
      const sessionStart = e.sessionId ? index.sessionCreated.get(e.sessionId) : void 0;
      const sesDelta = sessionStart === void 0 && e.sessionId ? kiloIdDeltaMs(e.sessionId, e.record.timestamp, true) : void 0;
      const predatesSession = sessionStart !== void 0 ? e.record.timestamp < sessionStart : sesDelta !== void 0 && sesDelta > 50;
      const idDelta = kiloIdDeltaMs(e.id, e.record.timestamp, false);
      const mintedLater = idDelta !== void 0 && (idDelta > 1e3 || hasPromptId && idDelta > 50);
      const partCopiedLater = e.partTime !== void 0 && e.messageTime !== void 0 && e.partTime > e.messageTime + 1e3;
      if (sessionStart !== void 0 || sesDelta !== void 0 || idDelta !== void 0 || e.partTime !== void 0 && e.messageTime !== void 0) {
        resolvedEvidence++;
      }
      if (e.cost === 0 && (predatesSession || mintedLater || partCopiedLater || hasOriginalCost)) {
        copies.push(e);
      } else {
        originals.push(e);
      }
    }
    if (copies.length > 0) {
      if (originals.length > 0) {
        for (const copy of copies)
          index.entries.delete(copy.record.key);
        warning(s, "fork-replay-records-removed", copies.length);
      } else {
        copies.sort((a, b) => {
          const sa = (a.sessionId ? index.sessionCreated.get(a.sessionId) : void 0) ?? Infinity;
          const sb = (b.sessionId ? index.sessionCreated.get(b.sessionId) : void 0) ?? Infinity;
          return sa - sb || a.id.localeCompare(b.id);
        });
        for (const extra of copies.slice(1))
          index.entries.delete(extra.record.key);
        if (copies.length > 1)
          warning(s, "fork-replay-records-removed", copies.length - 1);
      }
    } else if (group.filter((e) => e.cost === 0).length >= 2 && resolvedEvidence < group.length) {
      warning(s, "fork-boundary-unresolved");
    }
  }
}
async function readKiloDatabase(path, s, index) {
  const sqlite = await sqliteModule();
  if (!sqlite) {
    s.skipped++;
    warning(s, "sqlite-unavailable");
    return;
  }
  let db;
  try {
    db = new sqlite.DatabaseSync(path, { readOnly: true });
    db.exec("PRAGMA query_only = ON; BEGIN DEFERRED TRANSACTION");
    const tables2 = names(db);
    const cutoffs = /* @__PURE__ */ new Map();
    let supported = false;
    if (tables2.has("session")) {
      const cols = columns(db, "session");
      if (has(cols, ["id", "time_created"])) {
        for (const row of db.prepare("SELECT id, time_created FROM session WHERE id IS NOT NULL AND time_created IS NOT NULL").iterate()) {
          recordSessionCreated(index.sessionCreated, row.id, row.time_created);
        }
      }
    }
    if (tables2.has("session_v2")) {
      const cols = columns(db, "session_v2");
      if (has(cols, ["id", "fork_session_id"])) {
        const boundaryCol = cols.has("fork_boundary") ? "fork_boundary" : "NULL AS fork_boundary";
        for (const fork of db.prepare(`SELECT id, fork_session_id, ${boundaryCol} FROM session_v2 WHERE fork_session_id IS NOT NULL`).iterate()) {
          try {
            if (!tables2.has("session_message") || !has(columns(db, "session_message"), ["id", "session_id", "seq"]))
              throw new Error("No parent boundary");
            const boundary = parseMetadata(fork.fork_boundary);
            const row = db.prepare("SELECT seq FROM session_message WHERE session_id = ? AND id = ? LIMIT 1").get(fork.fork_session_id, boundary.messageID);
            if (typeof row?.seq !== "number" || !["before", "through"].includes(boundary.type))
              throw new Error("No parent boundary");
            const cutoff = boundary.type === "through" ? row.seq : db.prepare("SELECT MAX(seq) AS seq FROM session_message WHERE session_id = ? AND seq < ?").get(fork.fork_session_id, row.seq)?.seq;
            cutoffs.set(fork.id, typeof cutoff === "number" ? cutoff : -Infinity);
          } catch {
            warning(s, "fork-boundary-unresolved");
          }
        }
      }
    }
    for (const [table, priority] of [["session_message", PRIORITY_V2], ["message", PRIORITY_V1]]) {
      if (!tables2.has(table))
        continue;
      const cols = columns(db, table);
      if (!has(cols, ["id", "session_id", "data", "time_created"]))
        continue;
      supported = true;
      s.malformed += db.prepare(`SELECT COUNT(*) AS n FROM "${table}" WHERE NOT json_valid(data)`).get().n;
      const query = `SELECT id, session_id, time_created, ${cols.has("seq") ? "seq" : "NULL"} AS seq,
        ${cols.has("type") ? "type" : "NULL"} AS row_type, ${strSql("$.role")} AS row_role, ${projection} FROM "${table}"
        WHERE json_valid(data)`;
      for (const row of db.prepare(query).iterate()) {
        const cutoff = cutoffs.get(row.session_id);
        if (cutoff !== void 0 && typeof row.seq === "number" && row.seq <= cutoff) {
          index.excluded.add(row.id);
          continue;
        }
        if (cutoff !== void 0 && row.seq === null)
          warning(s, "fork-boundary-unresolved");
        if (cols.has("type") && row.row_type !== "assistant")
          continue;
        if (row.row_role && row.row_role !== "assistant")
          continue;
        if (row.bad_shape) {
          warning(s, "usage-bucket-anomaly");
          continue;
        }
        addMessage(index, parseMetadata(row.usage), row.id, row.time_created, s, priority, row.session_id);
      }
    }
    if (tables2.has("part")) {
      const cols = columns(db, "part");
      if (has(cols, ["id", "message_id", "data"])) {
        supported = true;
        s.malformed += db.prepare("SELECT COUNT(*) AS n FROM part WHERE NOT json_valid(data)").get().n;
        const sessionCol = cols.has("session_id") ? "session_id" : "NULL AS session_id";
        const timeCol = cols.has("time_created") ? "time_created" : "NULL AS time_created";
        for (const row of db.prepare(`SELECT id, message_id, ${sessionCol}, ${timeCol}, ${projection}
          FROM part WHERE json_valid(data) AND json_extract(data, '$.type') = 'step-finish' AND json_type(data, '$.tokens') IS NOT NULL`).iterate()) {
          if (row.bad_shape) {
            warning(s, "usage-bucket-anomaly");
            continue;
          }
          index.parts.push({ priority: PRIORITY_PART_SQLITE, id: row.id, message: row.message_id, sessionId: row.session_id ?? void 0, data: parseMetadata(row.usage), time: row.time_created });
        }
      }
    }
    if (!supported) {
      warning(s, "sqlite-unsupported-schema");
      s.skipped++;
    }
    db.exec("ROLLBACK");
  } catch {
    s.skipped++;
    warning(s, "sqlite-read-failed");
  } finally {
    db?.close();
  }
}
async function scanKilo(home, env, s) {
  const root = join3(env.XDG_DATA_HOME || join3(home, ".local", "share"), "kilo");
  const store = new AgentStore(s);
  const databases = (await store.files([root], (n) => /^kilo(?:-.*)?\.db$/.test(n))).filter((path) => dirname(path) === root);
  if (env.KILO_DB && env.KILO_DB !== ":memory:") {
    const custom = isAbsolute(env.KILO_DB) ? env.KILO_DB : join3(root, env.KILO_DB);
    if (!databases.includes(custom))
      databases.unshift(custom);
  }
  s.files += databases.length;
  const index = { entries: /* @__PURE__ */ new Map(), messages: /* @__PURE__ */ new Map(), covered: /* @__PURE__ */ new Set(), excluded: /* @__PURE__ */ new Set(), sessionCreated: /* @__PURE__ */ new Map(), parts: [] };
  for (const path of databases)
    await readKiloDatabase(path, s, index);
  const sessions = await store.files([join3(root, "storage", "session")], (n) => n.endsWith(".json"));
  for (const path of sessions) {
    const d = await store.json(path);
    if (d)
      recordSessionCreated(index.sessionCreated, d.id, d.time?.created);
  }
  const messages = await store.files([join3(root, "storage", "message")], (n) => n.endsWith(".json"));
  s.files += messages.length;
  for (const path of messages) {
    const d = await store.json(path);
    if (d && typeof d.id === "string")
      addMessage(index, d, d.id, d.time?.created, s, PRIORITY_JSON, d.sessionID);
  }
  const parts = await store.files([join3(root, "storage", "part")], (n) => n.endsWith(".json"));
  s.files += parts.length;
  for (const path of parts) {
    const d = await store.json(path);
    if (d?.type === "step-finish" && typeof d.id === "string" && typeof d.messageID === "string") {
      index.parts.push({ priority: PRIORITY_PART_JSON, id: d.id, message: d.messageID, sessionId: typeof d.sessionID === "string" ? d.sessionID : void 0, data: d, time: d.time?.created });
    }
  }
  for (const part of index.parts) {
    if (index.covered.has(part.message) || index.excluded.has(part.message))
      continue;
    const parent = index.messages.get(part.message);
    const messageTime = finiteNumber(parent?.data?.time?.created);
    const partTime = finiteNumber(part.time);
    const r = kiloRecord({ ...part.data, modelID: part.data.modelID ?? parent?.data?.modelID ?? parent?.data?.model?.id ?? parent?.data?.model?.modelID }, part.id, messageTime ?? part.time, s);
    if (!r)
      continue;
    const prev = index.entries.get(r.key);
    if (!prev || part.priority > prev.priority) {
      index.entries.set(r.key, {
        priority: part.priority,
        id: part.id,
        sessionId: part.sessionId ?? parent?.sessionId,
        cost: finiteNumber(part.data.cost),
        timeCompleted: finiteNumber(parent?.data?.time?.completed ?? part.data.time?.completed),
        partTime,
        messageTime,
        record: r
      });
    }
  }
  for (const id of index.excluded)
    index.entries.delete(`kilo-code|id:${id}`);
  deduplicateForkCopies(index, s);
  return [...index.entries.values()].map((e) => e.record);
}

// AppData/Local/Temp/tryai-build-single/dist/agents.js
async function scanDsh(home, env, s) {
  const store = new AgentStore(s);
  const paths = await store.files(unique([join4(home, ".dsh", "sessions"), env.DSH_HOME && join4(env.DSH_HOME, "sessions")]), (n) => /^session(?:\.v([1-9]\d*))?\.jsonl(?:\.zstd)?$/.test(n));
  s.files = paths.length;
  const generations = /* @__PURE__ */ new Map();
  for (const path of paths) {
    const group = generations.get(dirname2(path)) ?? [];
    group.push(path);
    generations.set(dirname2(path), group);
  }
  const out = /* @__PURE__ */ new Map();
  const generation = (path) => BigInt(basename2(path).match(/^session\.v([1-9]\d*)/)?.[1] ?? "0");
  for (const candidates of generations.values()) {
    candidates.sort((a, b) => generation(a) === generation(b) ? Number(a.endsWith(".zstd")) - Number(b.endsWith(".zstd")) : generation(a) > generation(b) ? -1 : 1);
    for (const path of candidates) {
      const beforeMalformed = s.malformed;
      const events = [];
      const complete = await store.lines(path, (d) => events.push(d));
      const header = events.shift();
      if (!complete || s.malformed > beforeMalformed || header?.type !== "session" || typeof header.id !== "string") {
        warning(s, "session-generation-invalid");
        continue;
      }
      const local = /* @__PURE__ */ new Map();
      let seeded = header.isSeeded === true && header.seedLength === void 0;
      let seedLength = typeof header.seedLength === "number" ? header.seedLength : 0;
      let seedBoundary = -1;
      if (seeded) {
        for (let i = events.length - 1; i >= 0; i--)
          if (events[i].type === "session/end-seed") {
            seedBoundary = i;
            break;
          }
      }
      let eventIndex = -1;
      let last;
      let attempt = 0;
      for (const event of events) {
        eventIndex++;
        if (seeded && eventIndex < seedBoundary)
          continue;
        if (seedLength > 0) {
          seedLength--;
          continue;
        }
        if (event.type === "session/end-seed") {
          seeded = false;
          last = void 0;
          continue;
        }
        if (seeded)
          continue;
        const d = event.data;
        if (event.type === "llm/retry-started") {
          if (last?.turn === d?.turn && last?.step === d?.step)
            last = void 0;
          continue;
        }
        if (!["assistant/attempt", "assistant/message"].includes(event.type) || !d)
          continue;
        const u = d.usage ?? (Array.isArray(d.stream) ? [...d.stream].reverse().find((chunk) => chunk.type === "usage")?.usage : void 0);
        if (!u)
          continue;
        if (!validCounts(s, u.inputTokens ?? 0, u.cacheReadTokens ?? 0, u.cacheWriteTokens ?? 0, u.outputTokens ?? 0))
          continue;
        const matching = last && last.turn === d.turn && last.step === d.step && d.turn !== void 0 && d.step !== void 0;
        const key = matching ? last.key : `${header.id}|attempt:${attempt++}`;
        const r = usageRecord("dsh", d.message?.source?.model, millis(event.time), key, {
          input: u.inputTokens ?? 0,
          cacheRead: u.cacheReadTokens ?? 0,
          cacheWrite: u.cacheWriteTokens ?? 0,
          output: u.outputTokens ?? 0
        }, s);
        if (matching)
          local.delete(key);
        if (r)
          local.set(key, r);
        last = { turn: d.turn, step: d.step, key };
      }
      if (seeded)
        warning(s, "fork-boundary-unresolved");
      for (const r of local.values())
        if (!out.has(r.key))
          out.set(r.key, r);
      break;
    }
  }
  return [...out.values()];
}
function legacyUiRecord(source, item, task, history, s) {
  if (item.type !== "say" || item.say !== "api_req_started" || !item.usage)
    return;
  const u = item.usage;
  const input = u.tokensIn ?? 0;
  const read = u.cacheReads ?? 0;
  const write = u.cacheWrites ?? 0;
  const output = u.tokensOut ?? 0;
  if (!validCounts(s, input, read, write, output))
    return;
  const effective = source === "cline" ? history.filter((h) => typeof h.ts === "number" && h.ts <= item.ts).sort((a, b) => b.ts - a.ts)[0] : void 0;
  const info = item.modelInfo ?? u.modelInfo;
  const model = info?.modelId ?? effective?.model_id;
  const provider = info?.providerId ?? item.providerId ?? u.providerId ?? effective?.model_provider_id;
  let buckets;
  if (source === "cline") {
    const cached = Math.min(input, read);
    buckets = provider === "openai" ? { input: input - cached, cacheRead: cached, cacheWrite: 0, output } : { input, cacheRead: read, cacheWrite: write, output };
  } else {
    if (input < read + write) {
      warning(s, "usage-bucket-anomaly");
      return;
    }
    buckets = { input: input - read - write, cacheRead: read, cacheWrite: write, output };
  }
  return usageRecord(source, model, millis(item.ts), `${source}|${task}|${item.ts}`, buckets, s);
}
async function scanLegacyUi(source, roots, s) {
  const store = new AgentStore(s);
  const paths = (await store.files(roots, (n) => n === "ui_messages.json")).filter((path) => roots.some((root) => relative(root, path).split(sep).length === 2));
  s.files += paths.length;
  const out = /* @__PURE__ */ new Map();
  for (const path of paths) {
    let history = [];
    if (source === "cline") {
      try {
        history = parseMetadata(await readFile2(join4(dirname2(path), "task_metadata.json"), "utf8")).model_usage ?? [];
      } catch {
      }
    }
    const items = await store.json(path, true);
    if (!Array.isArray(items))
      continue;
    for (const item of items) {
      const r = legacyUiRecord(source, item, basename2(dirname2(path)), history, s);
      if (r && !out.has(r.key))
        out.set(r.key, r);
    }
  }
  return [...out.values()];
}
async function scanCline(home, env, s) {
  const cline = env.CLINE_DIR || join4(home, ".cline");
  const data = env.CLINE_DATA_DIR || join4(cline, "data");
  const roots = unique([...await extensionTaskRoots(home, env, "saoudrizwan.claude-dev", s), join4(cline, "data", "tasks"), env.CLINE_DATA_DIR && join4(env.CLINE_DATA_DIR, "tasks")]);
  const out = new Map((await scanLegacyUi("cline", roots, s)).map((r) => [r.key, r]));
  const store = new AgentStore(s);
  const sessions = env.CLINE_SESSION_DATA_DIR || join4(data, "sessions");
  const paths = (await store.files([sessions], (n) => n.endsWith(".messages.json"))).filter((p) => relative(sessions, p).split(sep).length === 2);
  s.files += paths.length;
  for (const path of paths) {
    const d = await store.json(path);
    const messages = Array.isArray(d) ? d : d?.messages;
    if (!Array.isArray(messages))
      continue;
    for (const [index, message] of messages.entries()) {
      const u = message.metrics;
      if (message.role !== "assistant" || !u)
        continue;
      const input = u.inputTokens ?? 0;
      const read = u.cacheReadTokens ?? 0;
      const write = u.cacheWriteTokens ?? 0;
      const output = u.outputTokens ?? 0;
      if (!validCounts(s, input, read, write, output))
        continue;
      if (input < read + write) {
        warning(s, "usage-bucket-anomaly");
        continue;
      }
      const key = `cline|message:${message.id ?? `${path}|${index}`}`;
      const r = usageRecord("cline", message.modelInfo?.modelId ?? message.modelInfo?.id, millis(message.ts ?? message.timestamp), key, { input: input - read - write, cacheRead: read, cacheWrite: write, output }, s);
      if (r && !out.has(key))
        out.set(key, r);
    }
  }
  return [...out.values()];
}
async function scanKimi(home, env, s) {
  const store = new AgentStore(s);
  const root = join4(env.KIMI_SHARE_DIR || join4(home, ".kimi"), "sessions");
  const paths = await store.files([root], (n) => n === "wire.jsonl");
  s.files = paths.length;
  const depth = (p) => p.split(`${sep}subagents${sep}`).length;
  paths.sort((a, b) => depth(b) - depth(a) || a.localeCompare(b));
  const populated = /* @__PURE__ */ new Set();
  const out = /* @__PURE__ */ new Map();
  for (const path of paths) {
    const sessionRoot = path.split(`${sep}subagents${sep}`)[0];
    let emitted = 0;
    await store.lines(path, (record2, line) => {
      const visit = (message, owner = "") => {
        if (message?.type === "SubagentEvent") {
          const payload = message.payload;
          const agent = payload?.agent_id ?? payload?.agentId;
          if (typeof agent !== "string" || /[/\\]|^\.{1,2}$/.test(agent))
            return;
          if ([dirname2(path), sessionRoot].some((base) => populated.has(join4(base, "subagents", agent, "wire.jsonl"))))
            return;
          visit(payload.event, `${owner}/${agent}`);
          return;
        }
        const p = message?.payload;
        const u = p?.token_usage;
        if (message?.type !== "StatusUpdate" || !u)
          return;
        const key = typeof p.message_id === "string" && p.message_id ? `kimi-cli|message:${p.message_id}` : `kimi-cli|${path}|${line}|${owner}`;
        const time = typeof record2.timestamp === "number" ? Math.floor(record2.timestamp * 1e3) : NaN;
        const r = usageRecord("kimi-cli", "unknown", time, key, { input: u.input_other ?? 0, cacheRead: u.input_cache_read ?? 0, cacheWrite: u.input_cache_creation ?? 0, output: u.output ?? 0 }, s);
        if (r) {
          emitted++;
          if (!out.has(key))
            out.set(key, r);
        }
      };
      visit(record2.message);
    });
    if (emitted > 0)
      populated.add(path);
  }
  return [...out.values()];
}
var includesThoughts = /* @__PURE__ */ new Set(["openai", "openai-responses", "qwen-oauth", "qwen-subscription"]);
function qwenRecord(d, key, s, ledger = false) {
  const metadata = d.usageMetadata;
  const u = ledger ? d : d.tokens ?? (metadata && { input: metadata.promptTokenCount, cached: metadata.cachedContentTokenCount, output: metadata.candidatesTokenCount, thoughts: metadata.thoughtsTokenCount, total: metadata.totalTokenCount });
  if (!u)
    return;
  const input = (ledger ? u.inputTokens : u.input) ?? 0;
  const cached = (ledger ? u.cachedTokens : u.cached) ?? 0;
  const output = (ledger ? u.outputTokens : u.output) ?? 0;
  const thoughts = (ledger ? u.thoughtsTokens : u.thoughts) ?? 0;
  const total = ledger ? u.totalTokens : u.total;
  if (!validCounts(s, input, cached, output, thoughts) || total !== void 0 && !validCounts(s, total))
    return;
  const extra = ledger && includesThoughts.has(d.authType) ? 0 : typeof total === "number" ? Math.min(thoughts, Math.max(0, total - input - output)) : thoughts;
  const read = Math.min(input, cached);
  return usageRecord("qwen-code", d.model, typeof d.timestamp === "string" ? Date.parse(d.timestamp) : NaN, key, { input: input - read, cacheRead: read, cacheWrite: 0, output: output + extra }, s);
}
async function scanQwen(home, env, s) {
  const base = env.QWEN_HOME || join4(home, ".qwen");
  const runtime = env.QWEN_RUNTIME_DIR || base;
  const store = new AgentStore(s);
  const out = /* @__PURE__ */ new Map();
  const executions = /* @__PURE__ */ new Set();
  let earliest = Infinity;
  let latest = -Infinity;
  const ledger = await store.files([join4(runtime, "usage")], (n) => /^token-usage-.*\.jsonl$/.test(n));
  s.files += ledger.length;
  const ids = /* @__PURE__ */ new Set();
  for (const path of ledger)
    await store.lines(path, (d) => {
      if (typeof d.id !== "string" || !d.id.trim()) {
        s.malformed++;
        return;
      }
      if (ids.has(d.id))
        return;
      const r = qwenRecord(d, `qwen-code|ledger:${d.id}`, s, true);
      if (!r)
        return;
      earliest = Math.min(earliest, r.timestamp);
      latest = Math.max(latest, r.timestamp);
      if (typeof d.executionId === "string")
        executions.add(d.executionId);
      ids.add(d.id);
      out.set(r.key, r);
    });
  const legacyRoots = unique([join4(base, "tmp"), join4(runtime, "tmp")]);
  const legacy = (await store.files(legacyRoots, (n) => /^session-.*\.json$/.test(n))).filter((p) => legacyRoots.some((root) => {
    const parts = relative(root, p).split(sep);
    return parts.length === 3 && parts[1] === "chats";
  }));
  s.files += legacy.length;
  const seen = /* @__PURE__ */ new Set();
  for (const path of legacy) {
    const d = await store.json(path);
    if (!Array.isArray(d?.messages))
      continue;
    for (const [index, message] of d.messages.entries()) {
      if (message.type !== "qwen")
        continue;
      if (typeof message.executionId === "string" && executions.has(message.executionId))
        continue;
      const key = `qwen-code|chat:${message.id ?? message.uuid ?? `${d.sessionId ?? basename2(path)}|${index}`}`;
      const r = qwenRecord(message, key, s);
      if (r && !seen.has(key)) {
        seen.add(key);
        out.set(key, r);
        if (typeof message.executionId === "string")
          executions.add(message.executionId);
      }
    }
  }
  const projects = join4(runtime, "projects");
  const chats = (await store.files([projects], (n) => n.endsWith(".jsonl"))).filter((p) => {
    const parts = relative(projects, p).split(sep);
    return parts.length === 3 && parts[1] === "chats";
  });
  s.files += chats.length;
  for (const path of chats)
    await store.lines(path, (d, line) => {
      if (d.type === "system" || !["assistant", "qwen"].includes(d.type))
        return;
      if (typeof d.executionId === "string" && executions.has(d.executionId))
        return;
      const time = typeof d.timestamp === "string" ? Date.parse(d.timestamp) : NaN;
      if (earliest !== Infinity && !(time < earliest || typeof d.executionId === "string" && time > latest))
        return;
      const key = `qwen-code|chat:${d.id ?? d.uuid ?? `${path}|${line}`}`;
      if (seen.has(key))
        return;
      const r = qwenRecord(d, key, s);
      if (r) {
        seen.add(key);
        out.set(key, r);
        if (typeof d.executionId === "string")
          executions.add(d.executionId);
      }
    });
  return [...out.values()];
}
async function scanAdditionalSource(source, home, env, s) {
  if (source === "dsh")
    return scanDsh(home, env, s);
  if (source === "cline")
    return scanCline(home, env, s);
  if (source === "kimi-cli")
    return scanKimi(home, env, s);
  if (source === "qwen-code")
    return scanQwen(home, env, s);
  if (source === "roo-code")
    return scanLegacyUi(source, unique([...await extensionTaskRoots(home, env, "rooveterinaryinc.roo-cline", s), join4(env.HOME || env.USERPROFILE || home, ".vscode-mock", "global-storage", "tasks")]), s);
  if (source === "kilo-code") {
    const legacy = await scanLegacyUi(source, [...await extensionTaskRoots(home, env, "kilocode.kilo-code", s), join4(home, ".kilocode", "cli", "global", "tasks")], s);
    return [...legacy, ...await scanKilo(home, env, s)];
  }
  return [];
}

// AppData/Local/Temp/tryai-build-single/dist/pool.js
import { availableParallelism } from "node:os";
import { Worker } from "node:worker_threads";
var WORKER_SOURCE = Buffer.from("dmFyIF9fY3JlYXRlID0gT2JqZWN0LmNyZWF0ZTsKdmFyIF9fZGVmUHJvcCA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTsKdmFyIF9fZ2V0T3duUHJvcERlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yOwp2YXIgX19nZXRPd25Qcm9wTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lczsKdmFyIF9fZ2V0UHJvdG9PZiA9IE9iamVjdC5nZXRQcm90b3R5cGVPZjsKdmFyIF9faGFzT3duUHJvcCA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7CnZhciBfX2VzbSA9IChmbiwgcmVzLCBlcnIyKSA9PiBmdW5jdGlvbiBfX2luaXQoKSB7CiAgaWYgKGVycjIpIHRocm93IGVycjJbMF07CiAgdHJ5IHsKICAgIHJldHVybiBmbiAmJiAocmVzID0gKDAsIGZuW19fZ2V0T3duUHJvcE5hbWVzKGZuKVswXV0pKGZuID0gMCkpLCByZXM7CiAgfSBjYXRjaCAoZSkgewogICAgdGhyb3cgZXJyMiA9IFtlXSwgZTsKICB9Cn07CnZhciBfX2V4cG9ydCA9ICh0YXJnZXQsIGFsbCkgPT4gewogIGZvciAodmFyIG5hbWUgaW4gYWxsKQogICAgX19kZWZQcm9wKHRhcmdldCwgbmFtZSwgeyBnZXQ6IGFsbFtuYW1lXSwgZW51bWVyYWJsZTogdHJ1ZSB9KTsKfTsKdmFyIF9fY29weVByb3BzID0gKHRvLCBmcm9tLCBleGNlcHQsIGRlc2MpID0+IHsKICBpZiAoZnJvbSAmJiB0eXBlb2YgZnJvbSA9PT0gIm9iamVjdCIgfHwgdHlwZW9mIGZyb20gPT09ICJmdW5jdGlvbiIpIHsKICAgIGZvciAobGV0IGtleSBvZiBfX2dldE93blByb3BOYW1lcyhmcm9tKSkKICAgICAgaWYgKCFfX2hhc093blByb3AuY2FsbCh0bywga2V5KSAmJiBrZXkgIT09IGV4Y2VwdCkKICAgICAgICBfX2RlZlByb3AodG8sIGtleSwgeyBnZXQ6ICgpID0+IGZyb21ba2V5XSwgZW51bWVyYWJsZTogIShkZXNjID0gX19nZXRPd25Qcm9wRGVzYyhmcm9tLCBrZXkpKSB8fCBkZXNjLmVudW1lcmFibGUgfSk7CiAgfQogIHJldHVybiB0bzsKfTsKdmFyIF9fdG9FU00gPSAobW9kLCBpc05vZGVNb2RlLCB0YXJnZXQpID0+ICh0YXJnZXQgPSBtb2QgIT0gbnVsbCA/IF9fY3JlYXRlKF9fZ2V0UHJvdG9PZihtb2QpKSA6IHt9LCBfX2NvcHlQcm9wcygKICAvLyBJZiB0aGUgaW1wb3J0ZXIgaXMgaW4gbm9kZSBjb21wYXRpYmlsaXR5IG1vZGUgb3IgdGhpcyBpcyBub3QgYW4gRVNNCiAgLy8gZmlsZSB0aGF0IGhhcyBiZWVuIGNvbnZlcnRlZCB0byBhIENvbW1vbkpTIGZpbGUgdXNpbmcgYSBCYWJlbC0KICAvLyBjb21wYXRpYmxlIHRyYW5zZm9ybSAoaS5lLiAiX19lc01vZHVsZSIgaGFzIG5vdCBiZWVuIHNldCksIHRoZW4gc2V0CiAgLy8gImRlZmF1bHQiIHRvIHRoZSBDb21tb25KUyAibW9kdWxlLmV4cG9ydHMiIGZvciBub2RlIGNvbXBhdGliaWxpdHkuCiAgaXNOb2RlTW9kZSB8fCAhbW9kIHx8ICFtb2QuX19lc01vZHVsZSA/IF9fZGVmUHJvcCh0YXJnZXQsICJkZWZhdWx0IiwgeyB2YWx1ZTogbW9kLCBlbnVtZXJhYmxlOiB0cnVlIH0pIDogdGFyZ2V0LAogIG1vZAopKTsKCi8vIEFwcERhdGEvTG9jYWwvVGVtcC90cnlhaS1idWlsZC1zaW5nbGUvbm9kZV9tb2R1bGVzL2Z6c3RkL2VzbS9pbmRleC5tanMKdmFyIGVzbV9leHBvcnRzID0ge307Cl9fZXhwb3J0KGVzbV9leHBvcnRzLCB7CiAgRGVjb21wcmVzczogKCkgPT4gRGVjb21wcmVzcywKICBac3RkRXJyb3JDb2RlOiAoKSA9PiBac3RkRXJyb3JDb2RlLAogIGRlY29tcHJlc3M6ICgpID0+IGRlY29tcHJlc3MKfSk7CmZ1bmN0aW9uIGRlY29tcHJlc3MoZGF0LCBidWYpIHsKICB2YXIgYnVmcyA9IFtdLCBuYiA9ICshYnVmOwogIHZhciBidCA9IDAsIG9sID0gMDsKICBmb3IgKDsgZGF0Lmxlbmd0aDsgKSB7CiAgICB2YXIgc3QgPSByemZoKGRhdCwgbmIgfHwgYnVmKTsKICAgIGlmICh0eXBlb2Ygc3QgPT0gIm9iamVjdCIpIHsKICAgICAgaWYgKG5iKSB7CiAgICAgICAgYnVmID0gbnVsbDsKICAgICAgICBpZiAoc3Qudy5sZW5ndGggPT0gc3QudSkgewogICAgICAgICAgYnVmcy5wdXNoKGJ1ZiA9IHN0LncpOwogICAgICAgICAgb2wgKz0gc3QudTsKICAgICAgICB9CiAgICAgIH0gZWxzZSB7CiAgICAgICAgYnVmcy5wdXNoKGJ1Zik7CiAgICAgICAgc3QuZSA9IDA7CiAgICAgIH0KICAgICAgZm9yICg7ICFzdC5sOyApIHsKICAgICAgICB2YXIgYmxrID0gcnpiKGRhdCwgc3QsIGJ1Zik7CiAgICAgICAgaWYgKCFibGspCiAgICAgICAgICBlcnIoNSk7CiAgICAgICAgaWYgKGJ1ZikKICAgICAgICAgIHN0LmUgPSBzdC55OwogICAgICAgIGVsc2UgewogICAgICAgICAgYnVmcy5wdXNoKGJsayk7CiAgICAgICAgICBvbCArPSBibGsubGVuZ3RoOwogICAgICAgICAgY3B3KHN0LncsIDAsIGJsay5sZW5ndGgpOwogICAgICAgICAgc3Qudy5zZXQoYmxrLCBzdC53Lmxlbmd0aCAtIGJsay5sZW5ndGgpOwogICAgICAgIH0KICAgICAgfQogICAgICBidCA9IHN0LmIgKyBzdC5jICogNDsKICAgIH0gZWxzZQogICAgICBidCA9IHN0OwogICAgZGF0ID0gZGF0LnN1YmFycmF5KGJ0KTsKICB9CiAgcmV0dXJuIGNjdChidWZzLCBvbCk7Cn0KdmFyIGFiLCB1OCwgdTE2LCBpMTYsIGkzMiwgc2xjLCBmaWxsLCBjcHcsIFpzdGRFcnJvckNvZGUsIGVjLCBlcnIsIHJiLCBiNCwgcnpmaCwgbXNiLCByZnNlLCByaHUsIGRsbHQsIGRtbHQsIGRvY3QsIGIyYmwsIGxsYiwgbGxibCwgbWxiLCBtbGJsLCBkaHUsIGRodTQsIHJ6YiwgY2N0LCBEZWNvbXByZXNzOwp2YXIgaW5pdF9lc20gPSBfX2VzbSh7CiAgIkFwcERhdGEvTG9jYWwvVGVtcC90cnlhaS1idWlsZC1zaW5nbGUvbm9kZV9tb2R1bGVzL2Z6c3RkL2VzbS9pbmRleC5tanMiKCkgewogICAgYWIgPSBBcnJheUJ1ZmZlcjsKICAgIHU4ID0gVWludDhBcnJheTsKICAgIHUxNiA9IFVpbnQxNkFycmF5OwogICAgaTE2ID0gSW50MTZBcnJheTsKICAgIGkzMiA9IEludDMyQXJyYXk7CiAgICBzbGMgPSBmdW5jdGlvbih2LCBzLCBlKSB7CiAgICAgIGlmICh1OC5wcm90b3R5cGUuc2xpY2UpCiAgICAgICAgcmV0dXJuIHU4LnByb3RvdHlwZS5zbGljZS5jYWxsKHYsIHMsIGUpOwogICAgICBpZiAocyA9PSBudWxsIHx8IHMgPCAwKQogICAgICAgIHMgPSAwOwogICAgICBpZiAoZSA9PSBudWxsIHx8IGUgPiB2Lmxlbmd0aCkKICAgICAgICBlID0gdi5sZW5ndGg7CiAgICAgIHZhciBuID0gbmV3IHU4KGUgLSBzKTsKICAgICAgbi5zZXQodi5zdWJhcnJheShzLCBlKSk7CiAgICAgIHJldHVybiBuOwogICAgfTsKICAgIGZpbGwgPSBmdW5jdGlvbih2LCBuLCBzLCBlKSB7CiAgICAgIGlmICh1OC5wcm90b3R5cGUuZmlsbCkKICAgICAgICByZXR1cm4gdTgucHJvdG90eXBlLmZpbGwuY2FsbCh2LCBuLCBzLCBlKTsKICAgICAgaWYgKHMgPT0gbnVsbCB8fCBzIDwgMCkKICAgICAgICBzID0gMDsKICAgICAgaWYgKGUgPT0gbnVsbCB8fCBlID4gdi5sZW5ndGgpCiAgICAgICAgZSA9IHYubGVuZ3RoOwogICAgICBmb3IgKDsgcyA8IGU7ICsrcykKICAgICAgICB2W3NdID0gbjsKICAgICAgcmV0dXJuIHY7CiAgICB9OwogICAgY3B3ID0gZnVuY3Rpb24odiwgdCwgcywgZSkgewogICAgICBpZiAodTgucHJvdG90eXBlLmNvcHlXaXRoaW4pCiAgICAgICAgcmV0dXJuIHU4LnByb3RvdHlwZS5jb3B5V2l0aGluLmNhbGwodiwgdCwgcywgZSk7CiAgICAgIGlmIChzID09IG51bGwgfHwgcyA8IDApCiAgICAgICAgcyA9IDA7CiAgICAgIGlmIChlID09IG51bGwgfHwgZSA+IHYubGVuZ3RoKQogICAgICAgIGUgPSB2Lmxlbmd0aDsKICAgICAgd2hpbGUgKHMgPCBlKSB7CiAgICAgICAgdlt0KytdID0gdltzKytdOwogICAgICB9CiAgICB9OwogICAgWnN0ZEVycm9yQ29kZSA9IHsKICAgICAgSW52YWxpZERhdGE6IDAsCiAgICAgIFdpbmRvd1NpemVUb29MYXJnZTogMSwKICAgICAgSW52YWxpZEJsb2NrVHlwZTogMiwKICAgICAgRlNFQWNjdXJhY3lUb29IaWdoOiAzLAogICAgICBEaXN0YW5jZVRvb0ZhckJhY2s6IDQsCiAgICAgIFVuZXhwZWN0ZWRFT0Y6IDUKICAgIH07CiAgICBlYyA9IFsKICAgICAgImludmFsaWQgenN0ZCBkYXRhIiwKICAgICAgIndpbmRvdyBzaXplIHRvbyBsYXJnZSAoPjIwNDZNQikiLAogICAgICAiaW52YWxpZCBibG9jayB0eXBlIiwKICAgICAgIkZTRSBhY2N1cmFjeSB0b28gaGlnaCIsCiAgICAgICJtYXRjaCBkaXN0YW5jZSB0b28gZmFyIGJhY2siLAogICAgICAidW5leHBlY3RlZCBFT0YiCiAgICBdOwogICAgZXJyID0gZnVuY3Rpb24oaW5kLCBtc2csIG50KSB7CiAgICAgIHZhciBlID0gbmV3IEVycm9yKG1zZyB8fCBlY1tpbmRdKTsKICAgICAgZS5jb2RlID0gaW5kOwogICAgICBpZiAoRXJyb3IuY2FwdHVyZVN0YWNrVHJhY2UpCiAgICAgICAgRXJyb3IuY2FwdHVyZVN0YWNrVHJhY2UoZSwgZXJyKTsKICAgICAgaWYgKCFudCkKICAgICAgICB0aHJvdyBlOwogICAgICByZXR1cm4gZTsKICAgIH07CiAgICByYiA9IGZ1bmN0aW9uKGQsIGIsIG4pIHsKICAgICAgdmFyIGkgPSAwLCBvID0gMDsKICAgICAgZm9yICg7IGkgPCBuOyArK2kpCiAgICAgICAgbyB8PSBkW2IrK10gPDwgKGkgPDwgMyk7CiAgICAgIHJldHVybiBvOwogICAgfTsKICAgIGI0ID0gZnVuY3Rpb24oZCwgYikgewogICAgICByZXR1cm4gKGRbYl0gfCBkW2IgKyAxXSA8PCA4IHwgZFtiICsgMl0gPDwgMTYgfCBkW2IgKyAzXSA8PCAyNCkgPj4+IDA7CiAgICB9OwogICAgcnpmaCA9IGZ1bmN0aW9uKGRhdCwgdykgewogICAgICB2YXIgbjMgPSBkYXRbMF0gfCBkYXRbMV0gPDwgOCB8IGRhdFsyXSA8PCAxNjsKICAgICAgaWYgKG4zID09IDMxMjY1NjggJiYgZGF0WzNdID09IDI1MykgewogICAgICAgIHZhciBmbGcgPSBkYXRbNF07CiAgICAgICAgdmFyIHNzID0gZmxnID4+IDUgJiAxLCBjYyA9IGZsZyA+PiAyICYgMSwgZGYgPSBmbGcgJiAzLCBmY2YgPSBmbGcgPj4gNjsKICAgICAgICBpZiAoZmxnICYgOCkKICAgICAgICAgIGVycigwKTsKICAgICAgICB2YXIgYnQgPSA2IC0gc3M7CiAgICAgICAgdmFyIGRiID0gZGYgPT0gMyA/IDQgOiBkZjsKICAgICAgICB2YXIgZGkgPSByYihkYXQsIGJ0LCBkYik7CiAgICAgICAgYnQgKz0gZGI7CiAgICAgICAgdmFyIGZzYiA9IGZjZiA/IDEgPDwgZmNmIDogc3M7CiAgICAgICAgdmFyIGZzcyA9IHJiKGRhdCwgYnQsIGZzYikgKyAoZmNmID09IDEgJiYgMjU2KTsKICAgICAgICB2YXIgd3MgPSBmc3M7CiAgICAgICAgaWYgKCFzcykgewogICAgICAgICAgdmFyIHdiID0gMSA8PCAxMCArIChkYXRbNV0gPj4gMyk7CiAgICAgICAgICB3cyA9IHdiICsgKHdiID4+IDMpICogKGRhdFs1XSAmIDcpOwogICAgICAgIH0KICAgICAgICBpZiAod3MgPiAyMTQ1Mzg2NDk2KQogICAgICAgICAgZXJyKDEpOwogICAgICAgIHZhciBidWYgPSBuZXcgdTgoKHcgPT0gMSA/IGZzcyB8fCB3cyA6IHcgPyAwIDogd3MpICsgMTIpOwogICAgICAgIGJ1ZlswXSA9IDEsIGJ1Zls0XSA9IDQsIGJ1Zls4XSA9IDg7CiAgICAgICAgcmV0dXJuIHsKICAgICAgICAgIGI6IGJ0ICsgZnNiLAogICAgICAgICAgeTogMCwKICAgICAgICAgIGw6IDAsCiAgICAgICAgICBkOiBkaSwKICAgICAgICAgIHc6IHcgJiYgdyAhPSAxID8gdyA6IGJ1Zi5zdWJhcnJheSgxMiksCiAgICAgICAgICBlOiB3cywKICAgICAgICAgIG86IG5ldyBpMzIoYnVmLmJ1ZmZlciwgMCwgMyksCiAgICAgICAgICB1OiBmc3MsCiAgICAgICAgICBjOiBjYywKICAgICAgICAgIG06IE1hdGgubWluKDEzMTA3Miwgd3MpCiAgICAgICAgfTsKICAgICAgfSBlbHNlIGlmICgobjMgPj4gNCB8IGRhdFszXSA8PCAyMCkgPT0gMjU0ODE4OTMpIHsKICAgICAgICByZXR1cm4gYjQoZGF0LCA0KSArIDg7CiAgICAgIH0KICAgICAgZXJyKDApOwogICAgfTsKICAgIG1zYiA9IGZ1bmN0aW9uKHZhbCkgewogICAgICB2YXIgYml0cyA9IDA7CiAgICAgIGZvciAoOyAxIDw8IGJpdHMgPD0gdmFsOyArK2JpdHMpCiAgICAgICAgOwogICAgICByZXR1cm4gYml0cyAtIDE7CiAgICB9OwogICAgcmZzZSA9IGZ1bmN0aW9uKGRhdCwgYnQsIG1hbCkgewogICAgICB2YXIgdHBvcyA9IChidCA8PCAzKSArIDQ7CiAgICAgIHZhciBhbCA9IChkYXRbYnRdICYgMTUpICsgNTsKICAgICAgaWYgKGFsID4gbWFsKQogICAgICAgIGVycigzKTsKICAgICAgdmFyIHN6ID0gMSA8PCBhbDsKICAgICAgdmFyIHByb2JzID0gc3osIHN5bSA9IC0xLCByZSA9IC0xLCBpID0gLTEsIGh0ID0gc3o7CiAgICAgIHZhciBidWYgPSBuZXcgYWIoNTEyICsgKHN6IDw8IDIpKTsKICAgICAgdmFyIGZyZXEgPSBuZXcgaTE2KGJ1ZiwgMCwgMjU2KTsKICAgICAgdmFyIGRzdGF0ZSA9IG5ldyB1MTYoYnVmLCAwLCAyNTYpOwogICAgICB2YXIgbnN0YXRlID0gbmV3IHUxNihidWYsIDUxMiwgc3opOwogICAgICB2YXIgYmIxID0gNTEyICsgKHN6IDw8IDEpOwogICAgICB2YXIgc3ltcyA9IG5ldyB1OChidWYsIGJiMSwgc3opOwogICAgICB2YXIgbmJpdHMgPSBuZXcgdTgoYnVmLCBiYjEgKyBzeik7CiAgICAgIHdoaWxlIChzeW0gPCAyNTUgJiYgcHJvYnMgPiAwKSB7CiAgICAgICAgdmFyIGJpdHMgPSBtc2IocHJvYnMgKyAxKTsKICAgICAgICB2YXIgY2J0ID0gdHBvcyA+PiAzOwogICAgICAgIHZhciBtc2sgPSAoMSA8PCBiaXRzICsgMSkgLSAxOwogICAgICAgIHZhciB2YWwgPSAoZGF0W2NidF0gfCBkYXRbY2J0ICsgMV0gPDwgOCB8IGRhdFtjYnQgKyAyXSA8PCAxNikgPj4gKHRwb3MgJiA3KSAmIG1zazsKICAgICAgICB2YXIgbXNrMWZiID0gKDEgPDwgYml0cykgLSAxOwogICAgICAgIHZhciBtc3YgPSBtc2sgLSBwcm9icyAtIDE7CiAgICAgICAgdmFyIHN2YWwgPSB2YWwgJiBtc2sxZmI7CiAgICAgICAgaWYgKHN2YWwgPCBtc3YpCiAgICAgICAgICB0cG9zICs9IGJpdHMsIHZhbCA9IHN2YWw7CiAgICAgICAgZWxzZSB7CiAgICAgICAgICB0cG9zICs9IGJpdHMgKyAxOwogICAgICAgICAgaWYgKHZhbCA+IG1zazFmYikKICAgICAgICAgICAgdmFsIC09IG1zdjsKICAgICAgICB9CiAgICAgICAgZnJlcVsrK3N5bV0gPSAtLXZhbDsKICAgICAgICBpZiAodmFsID09IC0xKSB7CiAgICAgICAgICBwcm9icyArPSB2YWw7CiAgICAgICAgICBzeW1zWy0taHRdID0gc3ltOwogICAgICAgIH0gZWxzZQogICAgICAgICAgcHJvYnMgLT0gdmFsOwogICAgICAgIGlmICghdmFsKSB7CiAgICAgICAgICBkbyB7CiAgICAgICAgICAgIHZhciByYnQgPSB0cG9zID4+IDM7CiAgICAgICAgICAgIHJlID0gKGRhdFtyYnRdIHwgZGF0W3JidCArIDFdIDw8IDgpID4+ICh0cG9zICYgNykgJiAzOwogICAgICAgICAgICB0cG9zICs9IDI7CiAgICAgICAgICAgIHN5bSArPSByZTsKICAgICAgICAgIH0gd2hpbGUgKHJlID09IDMpOwogICAgICAgIH0KICAgICAgfQogICAgICBpZiAoc3ltID4gMjU1IHx8IHByb2JzKQogICAgICAgIGVycigwKTsKICAgICAgdmFyIHN5bXBvcyA9IDA7CiAgICAgIHZhciBzc3RlcCA9IChzeiA+PiAxKSArIChzeiA+PiAzKSArIDM7CiAgICAgIHZhciBzbWFzayA9IHN6IC0gMTsKICAgICAgZm9yICh2YXIgcyA9IDA7IHMgPD0gc3ltOyArK3MpIHsKICAgICAgICB2YXIgc2YgPSBmcmVxW3NdOwogICAgICAgIGlmIChzZiA8IDEpIHsKICAgICAgICAgIGRzdGF0ZVtzXSA9IC1zZjsKICAgICAgICAgIGNvbnRpbnVlOwogICAgICAgIH0KICAgICAgICBmb3IgKGkgPSAwOyBpIDwgc2Y7ICsraSkgewogICAgICAgICAgc3ltc1tzeW1wb3NdID0gczsKICAgICAgICAgIGRvIHsKICAgICAgICAgICAgc3ltcG9zID0gc3ltcG9zICsgc3N0ZXAgJiBzbWFzazsKICAgICAgICAgIH0gd2hpbGUgKHN5bXBvcyA+PSBodCk7CiAgICAgICAgfQogICAgICB9CiAgICAgIGlmIChzeW1wb3MpCiAgICAgICAgZXJyKDApOwogICAgICBmb3IgKGkgPSAwOyBpIDwgc3o7ICsraSkgewogICAgICAgIHZhciBucyA9IGRzdGF0ZVtzeW1zW2ldXSsrOwogICAgICAgIHZhciBuYiA9IG5iaXRzW2ldID0gYWwgLSBtc2IobnMpOwogICAgICAgIG5zdGF0ZVtpXSA9IChucyA8PCBuYikgLSBzejsKICAgICAgfQogICAgICByZXR1cm4gW3Rwb3MgKyA3ID4+IDMsIHsKICAgICAgICBiOiBhbCwKICAgICAgICBzOiBzeW1zLAogICAgICAgIG46IG5iaXRzLAogICAgICAgIHQ6IG5zdGF0ZQogICAgICB9XTsKICAgIH07CiAgICByaHUgPSBmdW5jdGlvbihkYXQsIGJ0KSB7CiAgICAgIHZhciBpID0gMCwgd2MgPSAtMTsKICAgICAgdmFyIGJ1ZiA9IG5ldyB1OCgyOTIpLCBoYiA9IGRhdFtidF07CiAgICAgIHZhciBodyA9IGJ1Zi5zdWJhcnJheSgwLCAyNTYpOwogICAgICB2YXIgcmMgPSBidWYuc3ViYXJyYXkoMjU2LCAyNjgpOwogICAgICB2YXIgcmkgPSBuZXcgdTE2KGJ1Zi5idWZmZXIsIDI2OCk7CiAgICAgIGlmIChoYiA8IDEyOCkgewogICAgICAgIHZhciBfYSA9IHJmc2UoZGF0LCBidCArIDEsIDYpLCBlYnQgPSBfYVswXSwgZmR0ID0gX2FbMV07CiAgICAgICAgYnQgKz0gaGI7CiAgICAgICAgdmFyIGVwb3MgPSBlYnQgPDwgMzsKICAgICAgICB2YXIgbGIgPSBkYXRbYnRdOwogICAgICAgIGlmICghbGIpCiAgICAgICAgICBlcnIoMCk7CiAgICAgICAgdmFyIHN0MSA9IDAsIHN0MiA9IDAsIGJ0cjEgPSBmZHQuYiwgYnRyMiA9IGJ0cjE7CiAgICAgICAgdmFyIGZwb3MgPSAoKytidCA8PCAzKSAtIDggKyBtc2IobGIpOwogICAgICAgIGZvciAoOyA7ICkgewogICAgICAgICAgZnBvcyAtPSBidHIxOwogICAgICAgICAgaWYgKGZwb3MgPCBlcG9zKQogICAgICAgICAgICBicmVhazsKICAgICAgICAgIHZhciBjYnQgPSBmcG9zID4+IDM7CiAgICAgICAgICBzdDEgKz0gKGRhdFtjYnRdIHwgZGF0W2NidCArIDFdIDw8IDgpID4+IChmcG9zICYgNykgJiAoMSA8PCBidHIxKSAtIDE7CiAgICAgICAgICBod1srK3djXSA9IGZkdC5zW3N0MV07CiAgICAgICAgICBmcG9zIC09IGJ0cjI7CiAgICAgICAgICBpZiAoZnBvcyA8IGVwb3MpCiAgICAgICAgICAgIGJyZWFrOwogICAgICAgICAgY2J0ID0gZnBvcyA+PiAzOwogICAgICAgICAgc3QyICs9IChkYXRbY2J0XSB8IGRhdFtjYnQgKyAxXSA8PCA4KSA+PiAoZnBvcyAmIDcpICYgKDEgPDwgYnRyMikgLSAxOwogICAgICAgICAgaHdbKyt3Y10gPSBmZHQuc1tzdDJdOwogICAgICAgICAgYnRyMSA9IGZkdC5uW3N0MV07CiAgICAgICAgICBzdDEgPSBmZHQudFtzdDFdOwogICAgICAgICAgYnRyMiA9IGZkdC5uW3N0Ml07CiAgICAgICAgICBzdDIgPSBmZHQudFtzdDJdOwogICAgICAgIH0KICAgICAgICBpZiAoKyt3YyA+IDI1NSkKICAgICAgICAgIGVycigwKTsKICAgICAgfSBlbHNlIHsKICAgICAgICB3YyA9IGhiIC0gMTI3OwogICAgICAgIGZvciAoOyBpIDwgd2M7IGkgKz0gMikgewogICAgICAgICAgdmFyIGJ5dGUgPSBkYXRbKytidF07CiAgICAgICAgICBod1tpXSA9IGJ5dGUgPj4gNDsKICAgICAgICAgIGh3W2kgKyAxXSA9IGJ5dGUgJiAxNTsKICAgICAgICB9CiAgICAgICAgKytidDsKICAgICAgfQogICAgICB2YXIgd2VzID0gMDsKICAgICAgZm9yIChpID0gMDsgaSA8IHdjOyArK2kpIHsKICAgICAgICB2YXIgd3QgPSBod1tpXTsKICAgICAgICBpZiAod3QgPiAxMSkKICAgICAgICAgIGVycigwKTsKICAgICAgICB3ZXMgKz0gd3QgJiYgMSA8PCB3dCAtIDE7CiAgICAgIH0KICAgICAgdmFyIG1iID0gbXNiKHdlcykgKyAxOwogICAgICB2YXIgdHMgPSAxIDw8IG1iOwogICAgICB2YXIgcmVtID0gdHMgLSB3ZXM7CiAgICAgIGlmIChyZW0gJiByZW0gLSAxKQogICAgICAgIGVycigwKTsKICAgICAgaHdbd2MrK10gPSBtc2IocmVtKSArIDE7CiAgICAgIGZvciAoaSA9IDA7IGkgPCB3YzsgKytpKSB7CiAgICAgICAgdmFyIHd0ID0gaHdbaV07CiAgICAgICAgKytyY1tod1tpXSA9IHd0ICYmIG1iICsgMSAtIHd0XTsKICAgICAgfQogICAgICB2YXIgaGJ1ZiA9IG5ldyB1OCh0cyA8PCAxKTsKICAgICAgdmFyIHN5bXMgPSBoYnVmLnN1YmFycmF5KDAsIHRzKSwgbmIgPSBoYnVmLnN1YmFycmF5KHRzKTsKICAgICAgcmlbbWJdID0gMDsKICAgICAgZm9yIChpID0gbWI7IGkgPiAwOyAtLWkpIHsKICAgICAgICB2YXIgcHYgPSByaVtpXTsKICAgICAgICBmaWxsKG5iLCBpLCBwdiwgcmlbaSAtIDFdID0gcHYgKyByY1tpXSAqICgxIDw8IG1iIC0gaSkpOwogICAgICB9CiAgICAgIGlmIChyaVswXSAhPSB0cykKICAgICAgICBlcnIoMCk7CiAgICAgIGZvciAoaSA9IDA7IGkgPCB3YzsgKytpKSB7CiAgICAgICAgdmFyIGJpdHMgPSBod1tpXTsKICAgICAgICBpZiAoYml0cykgewogICAgICAgICAgdmFyIGNvZGUgPSByaVtiaXRzXTsKICAgICAgICAgIGZpbGwoc3ltcywgaSwgY29kZSwgcmlbYml0c10gPSBjb2RlICsgKDEgPDwgbWIgLSBiaXRzKSk7CiAgICAgICAgfQogICAgICB9CiAgICAgIHJldHVybiBbYnQsIHsKICAgICAgICBuOiBuYiwKICAgICAgICBiOiBtYiwKICAgICAgICBzOiBzeW1zCiAgICAgIH1dOwogICAgfTsKICAgIGRsbHQgPSByZnNlKC8qIEBfX1BVUkVfXyAqLyBuZXcgdTgoWwogICAgICA4MSwKICAgICAgMTYsCiAgICAgIDk5LAogICAgICAxNDAsCiAgICAgIDQ5LAogICAgICAxOTgsCiAgICAgIDI0LAogICAgICA5OSwKICAgICAgMTIsCiAgICAgIDMzLAogICAgICAxOTYsCiAgICAgIDI0LAogICAgICA5OSwKICAgICAgMTAyLAogICAgICAxMDIsCiAgICAgIDEzNCwKICAgICAgNzAsCiAgICAgIDE0NiwKICAgICAgNAogICAgXSksIDAsIDYpWzFdOwogICAgZG1sdCA9IHJmc2UoLyogQF9fUFVSRV9fICovIG5ldyB1OChbCiAgICAgIDMzLAogICAgICAyMCwKICAgICAgMTk2LAogICAgICAyNCwKICAgICAgOTksCiAgICAgIDE0MCwKICAgICAgMzMsCiAgICAgIDEzMiwKICAgICAgMTYsCiAgICAgIDY2LAogICAgICA4LAogICAgICAzMywKICAgICAgMTMyLAogICAgICAxNiwKICAgICAgNjYsCiAgICAgIDgsCiAgICAgIDMzLAogICAgICA2OCwKICAgICAgNjgsCiAgICAgIDY4LAogICAgICA2OCwKICAgICAgNjgsCiAgICAgIDY4LAogICAgICA2OCwKICAgICAgNjgsCiAgICAgIDM2LAogICAgICA5CiAgICBdKSwgMCwgNilbMV07CiAgICBkb2N0ID0gcmZzZSgvKiBAX19QVVJFX18gKi8gbmV3IHU4KFsKICAgICAgMzIsCiAgICAgIDEzMiwKICAgICAgMTYsCiAgICAgIDY2LAogICAgICAxMDIsCiAgICAgIDcwLAogICAgICA2OCwKICAgICAgNjgsCiAgICAgIDY4LAogICAgICA2OCwKICAgICAgMzYsCiAgICAgIDczLAogICAgICAyCiAgICBdKSwgMCwgNSlbMV07CiAgICBiMmJsID0gZnVuY3Rpb24oYiwgcykgewogICAgICB2YXIgbGVuID0gYi5sZW5ndGgsIGJsID0gbmV3IGkzMihsZW4pOwogICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGxlbjsgKytpKSB7CiAgICAgICAgYmxbaV0gPSBzOwogICAgICAgIHMgKz0gMSA8PCBiW2ldOwogICAgICB9CiAgICAgIHJldHVybiBibDsKICAgIH07CiAgICBsbGIgPSAvKiBAX19QVVJFX18gKi8gbmV3IHU4KCgvKiBAX19QVVJFX18gKi8gbmV3IGkzMihbCiAgICAgIDAsCiAgICAgIDAsCiAgICAgIDAsCiAgICAgIDAsCiAgICAgIDE2ODQzMDA5LAogICAgICA1MDUyODc3MCwKICAgICAgMTM0Njc4MDIwLAogICAgICAyMDIwNTAwNTcsCiAgICAgIDI2OTQyMjA5MwogICAgXSkpLmJ1ZmZlciwgMCwgMzYpOwogICAgbGxibCA9IC8qIEBfX1BVUkVfXyAqLyBiMmJsKGxsYiwgMCk7CiAgICBtbGIgPSAvKiBAX19QVVJFX18gKi8gbmV3IHU4KCgvKiBAX19QVVJFX18gKi8gbmV3IGkzMihbCiAgICAgIDAsCiAgICAgIDAsCiAgICAgIDAsCiAgICAgIDAsCiAgICAgIDAsCiAgICAgIDAsCiAgICAgIDAsCiAgICAgIDAsCiAgICAgIDE2ODQzMDA5LAogICAgICA1MDUyODc3MCwKICAgICAgMTE3NzY5MjIwLAogICAgICAxODUyMDcwNDgsCiAgICAgIDI1MjU3OTA4NCwKICAgICAgMTYKICAgIF0pKS5idWZmZXIsIDAsIDUzKTsKICAgIG1sYmwgPSAvKiBAX19QVVJFX18gKi8gYjJibChtbGIsIDMpOwogICAgZGh1ID0gZnVuY3Rpb24oZGF0LCBvdXQsIGh1KSB7CiAgICAgIHZhciBsZW4gPSBkYXQubGVuZ3RoLCBzcyA9IG91dC5sZW5ndGgsIGxiID0gZGF0W2xlbiAtIDFdLCBtc2sgPSAoMSA8PCBodS5iKSAtIDEsIGViID0gLWh1LmI7CiAgICAgIGlmICghbGIpCiAgICAgICAgZXJyKDApOwogICAgICB2YXIgc3QgPSAwLCBidHIgPSBodS5iLCBwb3MgPSAobGVuIDw8IDMpIC0gOCArIG1zYihsYikgLSBidHIsIGkgPSAtMTsKICAgICAgZm9yICg7IHBvcyA+IGViICYmIGkgPCBzczsgKSB7CiAgICAgICAgdmFyIGNidCA9IHBvcyA+PiAzOwogICAgICAgIHZhciB2YWwgPSAoZGF0W2NidF0gfCBkYXRbY2J0ICsgMV0gPDwgOCB8IGRhdFtjYnQgKyAyXSA8PCAxNikgPj4gKHBvcyAmIDcpOwogICAgICAgIHN0ID0gKHN0IDw8IGJ0ciB8IHZhbCkgJiBtc2s7CiAgICAgICAgb3V0WysraV0gPSBodS5zW3N0XTsKICAgICAgICBwb3MgLT0gYnRyID0gaHUubltzdF07CiAgICAgIH0KICAgICAgaWYgKHBvcyAhPSBlYiB8fCBpICsgMSAhPSBzcykKICAgICAgICBlcnIoMCk7CiAgICB9OwogICAgZGh1NCA9IGZ1bmN0aW9uKGRhdCwgb3V0LCBodSkgewogICAgICB2YXIgYnQgPSA2OwogICAgICB2YXIgc3MgPSBvdXQubGVuZ3RoLCBzejEgPSBzcyArIDMgPj4gMiwgc3oyID0gc3oxIDw8IDEsIHN6MyA9IHN6MSArIHN6MjsKICAgICAgZGh1KGRhdC5zdWJhcnJheShidCwgYnQgKz0gZGF0WzBdIHwgZGF0WzFdIDw8IDgpLCBvdXQuc3ViYXJyYXkoMCwgc3oxKSwgaHUpOwogICAgICBkaHUoZGF0LnN1YmFycmF5KGJ0LCBidCArPSBkYXRbMl0gfCBkYXRbM10gPDwgOCksIG91dC5zdWJhcnJheShzejEsIHN6MiksIGh1KTsKICAgICAgZGh1KGRhdC5zdWJhcnJheShidCwgYnQgKz0gZGF0WzRdIHwgZGF0WzVdIDw8IDgpLCBvdXQuc3ViYXJyYXkoc3oyLCBzejMpLCBodSk7CiAgICAgIGRodShkYXQuc3ViYXJyYXkoYnQpLCBvdXQuc3ViYXJyYXkoc3ozKSwgaHUpOwogICAgfTsKICAgIHJ6YiA9IGZ1bmN0aW9uKGRhdCwgc3QsIG91dCkgewogICAgICB2YXIgX2E7CiAgICAgIHZhciBidCA9IHN0LmI7CiAgICAgIHZhciBiMCA9IGRhdFtidF0sIGJ0eXBlID0gYjAgPj4gMSAmIDM7CiAgICAgIHN0LmwgPSBiMCAmIDE7CiAgICAgIHZhciBzeiA9IGIwID4+IDMgfCBkYXRbYnQgKyAxXSA8PCA1IHwgZGF0W2J0ICsgMl0gPDwgMTM7CiAgICAgIHZhciBlYnQgPSAoYnQgKz0gMykgKyBzejsKICAgICAgaWYgKGJ0eXBlID09IDEpIHsKICAgICAgICBpZiAoYnQgPj0gZGF0Lmxlbmd0aCkKICAgICAgICAgIHJldHVybjsKICAgICAgICBzdC5iID0gYnQgKyAxOwogICAgICAgIGlmIChvdXQpIHsKICAgICAgICAgIGZpbGwob3V0LCBkYXRbYnRdLCBzdC55LCBzdC55ICs9IHN6KTsKICAgICAgICAgIHJldHVybiBvdXQ7CiAgICAgICAgfQogICAgICAgIHJldHVybiBmaWxsKG5ldyB1OChzeiksIGRhdFtidF0pOwogICAgICB9CiAgICAgIGlmIChlYnQgPiBkYXQubGVuZ3RoKQogICAgICAgIHJldHVybjsKICAgICAgaWYgKGJ0eXBlID09IDApIHsKICAgICAgICBzdC5iID0gZWJ0OwogICAgICAgIGlmIChvdXQpIHsKICAgICAgICAgIG91dC5zZXQoZGF0LnN1YmFycmF5KGJ0LCBlYnQpLCBzdC55KTsKICAgICAgICAgIHN0LnkgKz0gc3o7CiAgICAgICAgICByZXR1cm4gb3V0OwogICAgICAgIH0KICAgICAgICByZXR1cm4gc2xjKGRhdCwgYnQsIGVidCk7CiAgICAgIH0KICAgICAgaWYgKGJ0eXBlID09IDIpIHsKICAgICAgICB2YXIgYjMgPSBkYXRbYnRdLCBsYnQgPSBiMyAmIDMsIHNmID0gYjMgPj4gMiAmIDM7CiAgICAgICAgdmFyIGxzcyA9IGIzID4+IDQsIGxjcyA9IDAsIHM0ID0gMDsKICAgICAgICBpZiAobGJ0IDwgMikgewogICAgICAgICAgaWYgKHNmICYgMSkKICAgICAgICAgICAgbHNzIHw9IGRhdFsrK2J0XSA8PCA0IHwgKHNmICYgMiAmJiBkYXRbKytidF0gPDwgMTIpOwogICAgICAgICAgZWxzZQogICAgICAgICAgICBsc3MgPSBiMyA+PiAzOwogICAgICAgIH0gZWxzZSB7CiAgICAgICAgICBzNCA9IHNmOwogICAgICAgICAgaWYgKHNmIDwgMikKICAgICAgICAgICAgbHNzIHw9IChkYXRbKytidF0gJiA2MykgPDwgNCwgbGNzID0gZGF0W2J0XSA+PiA2IHwgZGF0WysrYnRdIDw8IDI7CiAgICAgICAgICBlbHNlIGlmIChzZiA9PSAyKQogICAgICAgICAgICBsc3MgfD0gZGF0WysrYnRdIDw8IDQgfCAoZGF0WysrYnRdICYgMykgPDwgMTIsIGxjcyA9IGRhdFtidF0gPj4gMiB8IGRhdFsrK2J0XSA8PCA2OwogICAgICAgICAgZWxzZQogICAgICAgICAgICBsc3MgfD0gZGF0WysrYnRdIDw8IDQgfCAoZGF0WysrYnRdICYgNjMpIDw8IDEyLCBsY3MgPSBkYXRbYnRdID4+IDYgfCBkYXRbKytidF0gPDwgMiB8IGRhdFsrK2J0XSA8PCAxMDsKICAgICAgICB9CiAgICAgICAgKytidDsKICAgICAgICB2YXIgYnVmID0gb3V0ID8gb3V0LnN1YmFycmF5KHN0LnksIHN0LnkgKyBzdC5tKSA6IG5ldyB1OChzdC5tKTsKICAgICAgICB2YXIgc3BsID0gYnVmLmxlbmd0aCAtIGxzczsKICAgICAgICBpZiAobGJ0ID09IDApCiAgICAgICAgICBidWYuc2V0KGRhdC5zdWJhcnJheShidCwgYnQgKz0gbHNzKSwgc3BsKTsKICAgICAgICBlbHNlIGlmIChsYnQgPT0gMSkKICAgICAgICAgIGZpbGwoYnVmLCBkYXRbYnQrK10sIHNwbCk7CiAgICAgICAgZWxzZSB7CiAgICAgICAgICB2YXIgaHUgPSBzdC5oOwogICAgICAgICAgaWYgKGxidCA9PSAyKSB7CiAgICAgICAgICAgIHZhciBodWQgPSByaHUoZGF0LCBidCk7CiAgICAgICAgICAgIGxjcyArPSBidCAtIChidCA9IGh1ZFswXSk7CiAgICAgICAgICAgIHN0LmggPSBodSA9IGh1ZFsxXTsKICAgICAgICAgIH0gZWxzZSBpZiAoIWh1KQogICAgICAgICAgICBlcnIoMCk7CiAgICAgICAgICAoczQgPyBkaHU0IDogZGh1KShkYXQuc3ViYXJyYXkoYnQsIGJ0ICs9IGxjcyksIGJ1Zi5zdWJhcnJheShzcGwpLCBodSk7CiAgICAgICAgfQogICAgICAgIHZhciBucyA9IGRhdFtidCsrXTsKICAgICAgICBpZiAobnMpIHsKICAgICAgICAgIGlmIChucyA9PSAyNTUpCiAgICAgICAgICAgIG5zID0gKGRhdFtidCsrXSB8IGRhdFtidCsrXSA8PCA4KSArIDMyNTEyOwogICAgICAgICAgZWxzZSBpZiAobnMgPiAxMjcpCiAgICAgICAgICAgIG5zID0gbnMgLSAxMjggPDwgOCB8IGRhdFtidCsrXTsKICAgICAgICAgIHZhciBzY20gPSBkYXRbYnQrK107CiAgICAgICAgICBpZiAoc2NtICYgMykKICAgICAgICAgICAgZXJyKDApOwogICAgICAgICAgdmFyIGR0cyA9IFtkbWx0LCBkb2N0LCBkbGx0XTsKICAgICAgICAgIGZvciAodmFyIGkgPSAyOyBpID4gLTE7IC0taSkgewogICAgICAgICAgICB2YXIgbWQgPSBzY20gPj4gKGkgPDwgMSkgKyAyICYgMzsKICAgICAgICAgICAgaWYgKG1kID09IDEpIHsKICAgICAgICAgICAgICB2YXIgcmJ1ZiA9IG5ldyB1OChbMCwgMCwgZGF0W2J0KytdXSk7CiAgICAgICAgICAgICAgZHRzW2ldID0gewogICAgICAgICAgICAgICAgczogcmJ1Zi5zdWJhcnJheSgyLCAzKSwKICAgICAgICAgICAgICAgIG46IHJidWYuc3ViYXJyYXkoMCwgMSksCiAgICAgICAgICAgICAgICB0OiBuZXcgdTE2KHJidWYuYnVmZmVyLCAwLCAxKSwKICAgICAgICAgICAgICAgIGI6IDAKICAgICAgICAgICAgICB9OwogICAgICAgICAgICB9IGVsc2UgaWYgKG1kID09IDIpIHsKICAgICAgICAgICAgICBfYSA9IHJmc2UoZGF0LCBidCwgOSAtIChpICYgMSkpLCBidCA9IF9hWzBdLCBkdHNbaV0gPSBfYVsxXTsKICAgICAgICAgICAgfSBlbHNlIGlmIChtZCA9PSAzKSB7CiAgICAgICAgICAgICAgaWYgKCFzdC50KQogICAgICAgICAgICAgICAgZXJyKDApOwogICAgICAgICAgICAgIGR0c1tpXSA9IHN0LnRbaV07CiAgICAgICAgICAgIH0KICAgICAgICAgIH0KICAgICAgICAgIHZhciBfYiA9IHN0LnQgPSBkdHMsIG1sdCA9IF9iWzBdLCBvY3QgPSBfYlsxXSwgbGx0ID0gX2JbMl07CiAgICAgICAgICB2YXIgbGIgPSBkYXRbZWJ0IC0gMV07CiAgICAgICAgICBpZiAoIWxiKQogICAgICAgICAgICBlcnIoMCk7CiAgICAgICAgICB2YXIgc3BvcyA9IChlYnQgPDwgMykgLSA4ICsgbXNiKGxiKSAtIGxsdC5iLCBjYnQgPSBzcG9zID4+IDMsIG91YnQgPSAwOwogICAgICAgICAgdmFyIGxzdCA9IChkYXRbY2J0XSB8IGRhdFtjYnQgKyAxXSA8PCA4KSA+PiAoc3BvcyAmIDcpICYgKDEgPDwgbGx0LmIpIC0gMTsKICAgICAgICAgIGNidCA9IChzcG9zIC09IG9jdC5iKSA+PiAzOwogICAgICAgICAgdmFyIG9zdCA9IChkYXRbY2J0XSB8IGRhdFtjYnQgKyAxXSA8PCA4KSA+PiAoc3BvcyAmIDcpICYgKDEgPDwgb2N0LmIpIC0gMTsKICAgICAgICAgIGNidCA9IChzcG9zIC09IG1sdC5iKSA+PiAzOwogICAgICAgICAgdmFyIG1zdCA9IChkYXRbY2J0XSB8IGRhdFtjYnQgKyAxXSA8PCA4KSA+PiAoc3BvcyAmIDcpICYgKDEgPDwgbWx0LmIpIC0gMTsKICAgICAgICAgIGZvciAoKytuczsgLS1uczsgKSB7CiAgICAgICAgICAgIHZhciBsbGMgPSBsbHQuc1tsc3RdOwogICAgICAgICAgICB2YXIgbGJ0ciA9IGxsdC5uW2xzdF07CiAgICAgICAgICAgIHZhciBtbGMgPSBtbHQuc1ttc3RdOwogICAgICAgICAgICB2YXIgbWJ0ciA9IG1sdC5uW21zdF07CiAgICAgICAgICAgIHZhciBvZmMgPSBvY3Quc1tvc3RdOwogICAgICAgICAgICB2YXIgb2J0ciA9IG9jdC5uW29zdF07CiAgICAgICAgICAgIGNidCA9IChzcG9zIC09IG9mYykgPj4gMzsKICAgICAgICAgICAgdmFyIG9mcCA9IDEgPDwgb2ZjOwogICAgICAgICAgICB2YXIgb2ZmID0gb2ZwICsgKChkYXRbY2J0XSB8IGRhdFtjYnQgKyAxXSA8PCA4IHwgZGF0W2NidCArIDJdIDw8IDE2IHwgZGF0W2NidCArIDNdIDw8IDI0KSA+Pj4gKHNwb3MgJiA3KSAmIG9mcCAtIDEpOwogICAgICAgICAgICBjYnQgPSAoc3BvcyAtPSBtbGJbbWxjXSkgPj4gMzsKICAgICAgICAgICAgdmFyIG1sID0gbWxibFttbGNdICsgKChkYXRbY2J0XSB8IGRhdFtjYnQgKyAxXSA8PCA4IHwgZGF0W2NidCArIDJdIDw8IDE2KSA+PiAoc3BvcyAmIDcpICYgKDEgPDwgbWxiW21sY10pIC0gMSk7CiAgICAgICAgICAgIGNidCA9IChzcG9zIC09IGxsYltsbGNdKSA+PiAzOwogICAgICAgICAgICB2YXIgbGwgPSBsbGJsW2xsY10gKyAoKGRhdFtjYnRdIHwgZGF0W2NidCArIDFdIDw8IDggfCBkYXRbY2J0ICsgMl0gPDwgMTYpID4+IChzcG9zICYgNykgJiAoMSA8PCBsbGJbbGxjXSkgLSAxKTsKICAgICAgICAgICAgY2J0ID0gKHNwb3MgLT0gbGJ0cikgPj4gMzsKICAgICAgICAgICAgbHN0ID0gbGx0LnRbbHN0XSArICgoZGF0W2NidF0gfCBkYXRbY2J0ICsgMV0gPDwgOCkgPj4gKHNwb3MgJiA3KSAmICgxIDw8IGxidHIpIC0gMSk7CiAgICAgICAgICAgIGNidCA9IChzcG9zIC09IG1idHIpID4+IDM7CiAgICAgICAgICAgIG1zdCA9IG1sdC50W21zdF0gKyAoKGRhdFtjYnRdIHwgZGF0W2NidCArIDFdIDw8IDgpID4+IChzcG9zICYgNykgJiAoMSA8PCBtYnRyKSAtIDEpOwogICAgICAgICAgICBjYnQgPSAoc3BvcyAtPSBvYnRyKSA+PiAzOwogICAgICAgICAgICBvc3QgPSBvY3QudFtvc3RdICsgKChkYXRbY2J0XSB8IGRhdFtjYnQgKyAxXSA8PCA4KSA+PiAoc3BvcyAmIDcpICYgKDEgPDwgb2J0cikgLSAxKTsKICAgICAgICAgICAgaWYgKG9mZiA+IDMpIHsKICAgICAgICAgICAgICBzdC5vWzJdID0gc3Qub1sxXTsKICAgICAgICAgICAgICBzdC5vWzFdID0gc3Qub1swXTsKICAgICAgICAgICAgICBzdC5vWzBdID0gb2ZmIC09IDM7CiAgICAgICAgICAgIH0gZWxzZSB7CiAgICAgICAgICAgICAgdmFyIGlkeCA9IG9mZiAtIChsbCAhPSAwKTsKICAgICAgICAgICAgICBpZiAoaWR4KSB7CiAgICAgICAgICAgICAgICBvZmYgPSBpZHggPT0gMyA/IHN0Lm9bMF0gLSAxIDogc3Qub1tpZHhdOwogICAgICAgICAgICAgICAgaWYgKGlkeCA+IDEpCiAgICAgICAgICAgICAgICAgIHN0Lm9bMl0gPSBzdC5vWzFdOwogICAgICAgICAgICAgICAgc3Qub1sxXSA9IHN0Lm9bMF07CiAgICAgICAgICAgICAgICBzdC5vWzBdID0gb2ZmOwogICAgICAgICAgICAgIH0gZWxzZQogICAgICAgICAgICAgICAgb2ZmID0gc3Qub1swXTsKICAgICAgICAgICAgfQogICAgICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGxsOyArK2kpIHsKICAgICAgICAgICAgICBidWZbb3VidCArIGldID0gYnVmW3NwbCArIGldOwogICAgICAgICAgICB9CiAgICAgICAgICAgIG91YnQgKz0gbGwsIHNwbCArPSBsbDsKICAgICAgICAgICAgdmFyIHN0aW4gPSBvdWJ0IC0gb2ZmOwogICAgICAgICAgICBpZiAoc3RpbiA8IDApIHsKICAgICAgICAgICAgICB2YXIgbGVuID0gLXN0aW47CiAgICAgICAgICAgICAgdmFyIGJzID0gc3QuZSArIHN0aW47CiAgICAgICAgICAgICAgaWYgKGxlbiA+IG1sKQogICAgICAgICAgICAgICAgbGVuID0gbWw7CiAgICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsZW47ICsraSkgewogICAgICAgICAgICAgICAgYnVmW291YnQgKyBpXSA9IHN0LndbYnMgKyBpXTsKICAgICAgICAgICAgICB9CiAgICAgICAgICAgICAgb3VidCArPSBsZW4sIG1sIC09IGxlbiwgc3RpbiA9IDA7CiAgICAgICAgICAgIH0KICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBtbDsgKytpKSB7CiAgICAgICAgICAgICAgYnVmW291YnQgKyBpXSA9IGJ1ZltzdGluICsgaV07CiAgICAgICAgICAgIH0KICAgICAgICAgICAgb3VidCArPSBtbDsKICAgICAgICAgIH0KICAgICAgICAgIGlmIChvdWJ0ICE9IHNwbCkgewogICAgICAgICAgICB3aGlsZSAoc3BsIDwgYnVmLmxlbmd0aCkgewogICAgICAgICAgICAgIGJ1ZltvdWJ0KytdID0gYnVmW3NwbCsrXTsKICAgICAgICAgICAgfQogICAgICAgICAgfSBlbHNlCiAgICAgICAgICAgIG91YnQgPSBidWYubGVuZ3RoOwogICAgICAgICAgaWYgKG91dCkKICAgICAgICAgICAgc3QueSArPSBvdWJ0OwogICAgICAgICAgZWxzZQogICAgICAgICAgICBidWYgPSBzbGMoYnVmLCAwLCBvdWJ0KTsKICAgICAgICB9IGVsc2UgaWYgKG91dCkgewogICAgICAgICAgc3QueSArPSBsc3M7CiAgICAgICAgICBpZiAoc3BsKSB7CiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbHNzOyArK2kpIHsKICAgICAgICAgICAgICBidWZbaV0gPSBidWZbc3BsICsgaV07CiAgICAgICAgICAgIH0KICAgICAgICAgIH0KICAgICAgICB9IGVsc2UgaWYgKHNwbCkKICAgICAgICAgIGJ1ZiA9IHNsYyhidWYsIHNwbCk7CiAgICAgICAgc3QuYiA9IGVidDsKICAgICAgICByZXR1cm4gYnVmOwogICAgICB9CiAgICAgIGVycigyKTsKICAgIH07CiAgICBjY3QgPSBmdW5jdGlvbihidWZzLCBvbCkgewogICAgICBpZiAoYnVmcy5sZW5ndGggPT0gMSkKICAgICAgICByZXR1cm4gYnVmc1swXTsKICAgICAgdmFyIGJ1ZiA9IG5ldyB1OChvbCk7CiAgICAgIGZvciAodmFyIGkgPSAwLCBiID0gMDsgaSA8IGJ1ZnMubGVuZ3RoOyArK2kpIHsKICAgICAgICB2YXIgY2hrID0gYnVmc1tpXTsKICAgICAgICBidWYuc2V0KGNoaywgYik7CiAgICAgICAgYiArPSBjaGsubGVuZ3RoOwogICAgICB9CiAgICAgIHJldHVybiBidWY7CiAgICB9OwogICAgRGVjb21wcmVzcyA9IC8qIEBfX1BVUkVfXyAqLyAoZnVuY3Rpb24oKSB7CiAgICAgIGZ1bmN0aW9uIERlY29tcHJlc3MyKG9uZGF0YSkgewogICAgICAgIHRoaXMub25kYXRhID0gb25kYXRhOwogICAgICAgIHRoaXMuYyA9IFtdOwogICAgICAgIHRoaXMubCA9IDA7CiAgICAgICAgdGhpcy56ID0gMDsKICAgICAgfQogICAgICBEZWNvbXByZXNzMi5wcm90b3R5cGUucHVzaCA9IGZ1bmN0aW9uKGNodW5rLCBmaW5hbCkgewogICAgICAgIGlmICh0eXBlb2YgdGhpcy5zID09ICJudW1iZXIiKSB7CiAgICAgICAgICB2YXIgc3ViID0gTWF0aC5taW4oY2h1bmsubGVuZ3RoLCB0aGlzLnMpOwogICAgICAgICAgY2h1bmsgPSBjaHVuay5zdWJhcnJheShzdWIpOwogICAgICAgICAgdGhpcy5zIC09IHN1YjsKICAgICAgICB9CiAgICAgICAgdmFyIHNsID0gY2h1bmsubGVuZ3RoOwogICAgICAgIHZhciBuY3MgPSBzbCArIHRoaXMubDsKICAgICAgICBpZiAoIXRoaXMucykgewogICAgICAgICAgaWYgKGZpbmFsKSB7CiAgICAgICAgICAgIGlmICghbmNzKSB7CiAgICAgICAgICAgICAgdGhpcy5vbmRhdGEobmV3IHU4KDApLCB0cnVlKTsKICAgICAgICAgICAgICByZXR1cm47CiAgICAgICAgICAgIH0KICAgICAgICAgICAgaWYgKG5jcyA8IDUpCiAgICAgICAgICAgICAgZXJyKDUpOwogICAgICAgICAgfSBlbHNlIGlmIChuY3MgPCAxOCkgewogICAgICAgICAgICB0aGlzLmMucHVzaChjaHVuayk7CiAgICAgICAgICAgIHRoaXMubCA9IG5jczsKICAgICAgICAgICAgcmV0dXJuOwogICAgICAgICAgfQogICAgICAgICAgaWYgKHRoaXMubCkgewogICAgICAgICAgICB0aGlzLmMucHVzaChjaHVuayk7CiAgICAgICAgICAgIGNodW5rID0gY2N0KHRoaXMuYywgbmNzKTsKICAgICAgICAgICAgdGhpcy5jID0gW107CiAgICAgICAgICAgIHRoaXMubCA9IDA7CiAgICAgICAgICB9CiAgICAgICAgICBpZiAodHlwZW9mICh0aGlzLnMgPSByemZoKGNodW5rKSkgPT0gIm51bWJlciIpCiAgICAgICAgICAgIHJldHVybiB0aGlzLnB1c2goY2h1bmssIGZpbmFsKTsKICAgICAgICB9CiAgICAgICAgaWYgKHR5cGVvZiB0aGlzLnMgIT0gIm51bWJlciIpIHsKICAgICAgICAgIGlmIChuY3MgPCAodGhpcy56IHx8IDMpKSB7CiAgICAgICAgICAgIGlmIChmaW5hbCkKICAgICAgICAgICAgICBlcnIoNSk7CiAgICAgICAgICAgIHRoaXMuYy5wdXNoKGNodW5rKTsKICAgICAgICAgICAgdGhpcy5sID0gbmNzOwogICAgICAgICAgICByZXR1cm47CiAgICAgICAgICB9CiAgICAgICAgICBpZiAodGhpcy5sKSB7CiAgICAgICAgICAgIHRoaXMuYy5wdXNoKGNodW5rKTsKICAgICAgICAgICAgY2h1bmsgPSBjY3QodGhpcy5jLCBuY3MpOwogICAgICAgICAgICB0aGlzLmMgPSBbXTsKICAgICAgICAgICAgdGhpcy5sID0gMDsKICAgICAgICAgIH0KICAgICAgICAgIGlmICghdGhpcy56ICYmIG5jcyA8ICh0aGlzLnogPSBjaHVua1t0aGlzLnMuYl0gJiAyID8gNCA6IDMgKyAoY2h1bmtbdGhpcy5zLmJdID4+IDMgfCBjaHVua1t0aGlzLnMuYiArIDFdIDw8IDUgfCBjaHVua1t0aGlzLnMuYiArIDJdIDw8IDEzKSkpIHsKICAgICAgICAgICAgaWYgKGZpbmFsKQogICAgICAgICAgICAgIGVycig1KTsKICAgICAgICAgICAgdGhpcy5jLnB1c2goY2h1bmspOwogICAgICAgICAgICB0aGlzLmwgPSBuY3M7CiAgICAgICAgICAgIHJldHVybjsKICAgICAgICAgIH0gZWxzZQogICAgICAgICAgICB0aGlzLnogPSAwOwogICAgICAgICAgZm9yICg7IDsgKSB7CiAgICAgICAgICAgIHZhciBibGsgPSByemIoY2h1bmssIHRoaXMucyk7CiAgICAgICAgICAgIGlmICghYmxrKSB7CiAgICAgICAgICAgICAgaWYgKGZpbmFsKQogICAgICAgICAgICAgICAgZXJyKDUpOwogICAgICAgICAgICAgIHZhciBhZGMgPSBjaHVuay5zdWJhcnJheSh0aGlzLnMuYik7CiAgICAgICAgICAgICAgdGhpcy5zLmIgPSAwOwogICAgICAgICAgICAgIHRoaXMuYy5wdXNoKGFkYyksIHRoaXMubCArPSBhZGMubGVuZ3RoOwogICAgICAgICAgICAgIHJldHVybjsKICAgICAgICAgICAgfSBlbHNlIHsKICAgICAgICAgICAgICB0aGlzLm9uZGF0YShibGssIGZhbHNlKTsKICAgICAgICAgICAgICBjcHcodGhpcy5zLncsIDAsIGJsay5sZW5ndGgpOwogICAgICAgICAgICAgIHRoaXMucy53LnNldChibGssIHRoaXMucy53Lmxlbmd0aCAtIGJsay5sZW5ndGgpOwogICAgICAgICAgICB9CiAgICAgICAgICAgIGlmICh0aGlzLnMubCkgewogICAgICAgICAgICAgIHZhciByZXN0ID0gY2h1bmsuc3ViYXJyYXkodGhpcy5zLmIpOwogICAgICAgICAgICAgIHRoaXMucyA9IHRoaXMucy5jICogNDsKICAgICAgICAgICAgICB0aGlzLnB1c2gocmVzdCwgZmluYWwpOwogICAgICAgICAgICAgIHJldHVybjsKICAgICAgICAgICAgfQogICAgICAgICAgfQogICAgICAgIH0gZWxzZSBpZiAoZmluYWwpCiAgICAgICAgICBlcnIoNSk7CiAgICAgIH07CiAgICAgIHJldHVybiBEZWNvbXByZXNzMjsKICAgIH0pKCk7CiAgfQp9KTsKCi8vIEFwcERhdGEvTG9jYWwvVGVtcC90cnlhaS1idWlsZC1zaW5nbGUvd29ya2VyLWVudHJ5LmpzCnZhciBpbXBvcnRfbm9kZV93b3JrZXJfdGhyZWFkcyA9IHJlcXVpcmUoIm5vZGU6d29ya2VyX3RocmVhZHMiKTsKCi8vIEFwcERhdGEvTG9jYWwvVGVtcC90cnlhaS1idWlsZC1zaW5nbGUvZGlzdC9jb2RleC5qcwp2YXIgaW1wb3J0X25vZGVfcGF0aCA9IHJlcXVpcmUoIm5vZGU6cGF0aCIpOwoKLy8gQXBwRGF0YS9Mb2NhbC9UZW1wL3RyeWFpLWJ1aWxkLXNpbmdsZS9kaXN0L21ldGFkYXRhLmpzCnZhciBmaWVsZHMgPSBuZXcgU2V0KGB0eXBlIHJvbGUgdGltZXN0YW1wIHRpbWVzdGFtcF91cyBjcmVhdGVkX2F0IGNyZWF0ZWRBdCBzdGFydFRpbWUgbGFzdFVwZGF0ZWQKaWQgdXVpZCBwYXJlbnRVdWlkIHNlc3Npb25JZCBzZXNzaW9uX2lkIHNlc3Npb25JRCBtZXNzYWdlSUQgcmVxdWVzdElkIHJlcXVlc3RfaWQgbWVzc2FnZV9pZCByZXNwb25zZV9pZAp0aHJlYWRfaWQgZm9ya2VkX2Zyb21faWQgc291cmNlIHN1YmFnZW50IHRocmVhZF9zcGF3biBwYXJlbnRfdGhyZWFkX2lkIGhpc3RvcnlfYmFzZQptb2RlbCBtb2RlbF9uYW1lIG1vZGVsSUQgbW9kZWxJZCBtb2RlbF9pZCBwcm92aWRlciBwcm92aWRlcklEIG1vZGVsX3Byb3ZpZGVyCnBheWxvYWQgaW5mbyB1c2FnZSB1c2FnZU1ldGFkYXRhIG1lc3NhZ2UgbWVzc2FnZXMgdG9rZW5zIHRvdGFsX3Rva2VuX3VzYWdlIGxhc3RfdG9rZW5fdXNhZ2UKaW5wdXRfdG9rZW5zIGNhY2hlZF9pbnB1dF90b2tlbnMgY2FjaGVfd3JpdGVfaW5wdXRfdG9rZW5zIGNhY2hlX2NyZWF0aW9uX3Rva2VucyBjYWNoZV9jcmVhdGlvbl9pbnB1dF90b2tlbnMKY2FjaGVfcmVhZF9pbnB1dF90b2tlbnMgb3V0cHV0X3Rva2VucyByZWFzb25pbmdfb3V0cHV0X3Rva2VucyB0b3RhbF90b2tlbnMKaW5wdXQgb3V0cHV0IGNhY2hlUmVhZCBjYWNoZVdyaXRlIGNhY2hlX3JlYWRfdG9rZW5zIGNhY2hlX3dyaXRlX3Rva2VucyByZWFzb25pbmcgdG90YWwgY2FjaGUgcmVhZCB3cml0ZQpwcm9tcHRUb2tlbkNvdW50IGNhY2hlZENvbnRlbnRUb2tlbkNvdW50IGNhbmRpZGF0ZXNUb2tlbkNvdW50IHRob3VnaHRzVG9rZW5Db3VudCB0b29sVXNlUHJvbXB0VG9rZW5Db3VudCB0b3RhbFRva2VuQ291bnQKaW5wdXRUb2tlbnMgb3V0cHV0VG9rZW5zIGNhY2hlZFJlYWRUb2tlbnMgY2FjaGVDcmVhdGlvblRva2VucyByZWFzb25pbmdUb2tlbnMgdG90YWxUb2tlbnMKcGFyYW1zIHVwZGF0ZSBfbWV0YSBldmVudElkIHByb21wdElkIGFnZW50VGltZXN0YW1wTXMgc2Vzc2lvblVwZGF0ZSBtb2RlbFVzYWdlIGN1cnJlbnRfbW9kZWxfaWQKc3RlcF9pbmRleCBpZHggdHJhamVjdG9yeV9pZCBjYXNjYWRlX2lkIHRpbWUgY3JlYXRlZCBjb21wbGV0ZWQgc3RhdHVzIGtpbmQgZGF0YSBzdGF0cyByZXN1bHQgbW9kZWxzCnByb21wdCBjYW5kaWRhdGVzIGNhY2hlZCBjYWNoZWRfdG9rZW5zIHRob3VnaHRzIHRob3VnaHRzX3Rva2VucyByZWFzb25pbmdfdG9rZW5zIHRvb2wgdG9vbF90b2tlbnMKcHJvbXB0X3Rva2VucyBjYW5kaWRhdGVzX3Rva2VucyBjb21wYWN0aW9uX3Jlc3BvbnNlX2lkIHRocmVhZF90b2tlbl91c2FnZSB0aHJlYWRfc2V0dGluZ3MKb3V0cHV0X3Rva2Vuc19kZXRhaWxzIGNhY2hlX2NyZWF0aW9uIGVwaGVtZXJhbF81bV9pbnB1dF90b2tlbnMgZXBoZW1lcmFsXzFoX2lucHV0X3Rva2Vucwppc1NlZWRlZCBzZWVkTGVuZ3RoIHNlcSB0dXJuIHN0ZXAgc3RyZWFtIGNhY2hlUmVhZFRva2VucyBjYWNoZVdyaXRlVG9rZW5zCnNheSB0cyBtb2RlbEluZm8gcHJvdmlkZXJJZCB0b2tlbnNJbiB0b2tlbnNPdXQgY2FjaGVSZWFkcyBjYWNoZVdyaXRlcyBtZXRyaWNzIG1vZGVsX3VzYWdlCmFnZW50X2lkIGFnZW50SWQgZXZlbnQgdG9rZW5fdXNhZ2UgaW5wdXRfb3RoZXIgaW5wdXRfY2FjaGVfcmVhZCBpbnB1dF9jYWNoZV9jcmVhdGlvbgpleGVjdXRpb25JZCBhdXRoVHlwZSBjYWNoZWRUb2tlbnMgdGhvdWdodHNUb2tlbnMgbW9kZWxfcHJvdmlkZXJfaWQgY29zdGAuc3BsaXQoL1xzKy8pKTsKdmFyIG51bWVyaWNGaWVsZHMgPSBuZXcgU2V0KGBpbnB1dF90b2tlbnMgY2FjaGVkX2lucHV0X3Rva2VucyBjYWNoZV93cml0ZV9pbnB1dF90b2tlbnMgY2FjaGVfY3JlYXRpb25fdG9rZW5zIGNhY2hlX2NyZWF0aW9uX2lucHV0X3Rva2VucwpjYWNoZV9yZWFkX2lucHV0X3Rva2VucyBvdXRwdXRfdG9rZW5zIHJlYXNvbmluZ19vdXRwdXRfdG9rZW5zIHRvdGFsX3Rva2VucyBpbnB1dCBvdXRwdXQgY2FjaGVSZWFkIGNhY2hlV3JpdGUgY2FjaGVfcmVhZF90b2tlbnMgY2FjaGVfd3JpdGVfdG9rZW5zCnJlYXNvbmluZyB0b3RhbCByZWFkIHdyaXRlIHByb21wdCBjYW5kaWRhdGVzIGNhY2hlZCBjYWNoZWRfdG9rZW5zIHRob3VnaHRzIHRob3VnaHRzX3Rva2VucyByZWFzb25pbmdfdG9rZW5zIHRvb2wgdG9vbF90b2tlbnMKcHJvbXB0X3Rva2VucyBjYW5kaWRhdGVzX3Rva2VucyBwcm9tcHRUb2tlbkNvdW50IGNhY2hlZENvbnRlbnRUb2tlbkNvdW50IGNhbmRpZGF0ZXNUb2tlbkNvdW50IHRob3VnaHRzVG9rZW5Db3VudCB0b29sVXNlUHJvbXB0VG9rZW5Db3VudCB0b3RhbFRva2VuQ291bnQKaW5wdXRUb2tlbnMgb3V0cHV0VG9rZW5zIGNhY2hlZFJlYWRUb2tlbnMgY2FjaGVDcmVhdGlvblRva2VucyByZWFzb25pbmdUb2tlbnMgdG90YWxUb2tlbnMgZXBoZW1lcmFsXzVtX2lucHV0X3Rva2VucyBlcGhlbWVyYWxfMWhfaW5wdXRfdG9rZW5zCnNlZWRMZW5ndGggc2VxIHR1cm4gc3RlcCBjYWNoZVJlYWRUb2tlbnMgY2FjaGVXcml0ZVRva2VucyB0b2tlbnNJbiB0b2tlbnNPdXQgY2FjaGVSZWFkcyBjYWNoZVdyaXRlcyB0cwppbnB1dF9vdGhlciBpbnB1dF9jYWNoZV9yZWFkIGlucHV0X2NhY2hlX2NyZWF0aW9uIGNhY2hlZFRva2VucyB0aG91Z2h0c1Rva2VucyBjb3N0YC5zcGxpdCgvXHMrLykpOwp2YXIgb2JqZWN0cyA9IG5ldyBTZXQoYG1lc3NhZ2UgcGF5bG9hZCBpbmZvIHVzYWdlIHVzYWdlTWV0YWRhdGEgdG9rZW5zIHRvdGFsX3Rva2VuX3VzYWdlIGxhc3RfdG9rZW5fdXNhZ2UgcGFyYW1zIHVwZGF0ZSBfbWV0YSBzdWJhZ2VudAp0aHJlYWRfc3Bhd24gaGlzdG9yeV9iYXNlIGNhY2hlIHN0YXRzIHJlc3VsdCBkYXRhIG1vZGVsVXNhZ2UgbW9kZWxzIG91dHB1dF90b2tlbnNfZGV0YWlscyBjYWNoZV9jcmVhdGlvbiB0aHJlYWRfdG9rZW5fdXNhZ2UgdGhyZWFkX3NldHRpbmdzCm1vZGVsSW5mbyBtZXRyaWNzIGV2ZW50IHRva2VuX3VzYWdlYC5zcGxpdCgvXHMrLykpOwp2YXIgYXJyYXlzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoWyJtZXNzYWdlcyIsICJzdHJlYW0iLCAibW9kZWxfdXNhZ2UiXSk7CnZhciB1aU1vZGVsSW5mb0ZpZWxkcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFsibW9kZWxJZCIsICJwcm92aWRlcklkIiwgImlkIiwgInByb3ZpZGVyIl0pOwp2YXIgdWlOdW1lcmljRmllbGRzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoWyJ0b2tlbnNJbiIsICJ0b2tlbnNPdXQiLCAiY2FjaGVSZWFkcyIsICJjYWNoZVdyaXRlcyJdKTsKdmFyIE1ldGFkYXRhUmVhZGVyID0gY2xhc3MgewogIHRleHQ7CiAgZW5jb2RlZDsKICBlbmQ7CiAgaTsKICBjb25zdHJ1Y3Rvcih0ZXh0LCBlbmNvZGVkID0gZmFsc2UsIHN0YXJ0ID0gMCwgZW5kID0gdGV4dC5sZW5ndGgpIHsKICAgIHRoaXMudGV4dCA9IHRleHQ7CiAgICB0aGlzLmVuY29kZWQgPSBlbmNvZGVkOwogICAgdGhpcy5lbmQgPSBlbmQ7CiAgICB0aGlzLmkgPSBzdGFydDsKICB9CiAgbmV4dCgpIHsKICAgIGlmICh0aGlzLmkgPj0gdGhpcy5lbmQpCiAgICAgIHJldHVybiBbIiIsIHRoaXMuaV07CiAgICBjb25zdCBjID0gdGhpcy50ZXh0W3RoaXMuaV07CiAgICBpZiAoIXRoaXMuZW5jb2RlZCB8fCBjICE9PSAiXFwiKQogICAgICByZXR1cm4gW2MsIHRoaXMuaSArIDFdOwogICAgY29uc3QgZSA9IHRoaXMudGV4dFt0aGlzLmkgKyAxXTsKICAgIGlmIChlID09PSAidSIpIHsKICAgICAgY29uc3QgZGlnaXRzID0gdGhpcy50ZXh0LnNsaWNlKHRoaXMuaSArIDIsIHRoaXMuaSArIDYpOwogICAgICBpZiAoIS9eW2EtZkEtRjAtOV17NH0kLy50ZXN0KGRpZ2l0cykpCiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJNYWxmb3JtZWQgbWV0YWRhdGEgSlNPTiIpOwogICAgICByZXR1cm4gW1N0cmluZy5mcm9tQ2hhckNvZGUocGFyc2VJbnQoZGlnaXRzLCAxNikpLCB0aGlzLmkgKyA2XTsKICAgIH0KICAgIGNvbnN0IGVzY2FwZXMgPSB7ICciJzogJyInLCAiXFwiOiAiXFwiLCAiLyI6ICIvIiwgYjogIlxiIiwgZjogIlxmIiwgbjogIlxuIiwgcjogIlxyIiwgdDogIgkiIH07CiAgICBpZiAoIShlIGluIGVzY2FwZXMpKQogICAgICB0aHJvdyBuZXcgRXJyb3IoIk1hbGZvcm1lZCBtZXRhZGF0YSBKU09OIik7CiAgICByZXR1cm4gW2VzY2FwZXNbZV0sIHRoaXMuaSArIDJdOwogIH0KICBwZWVrKCkgewogICAgcmV0dXJuIHRoaXMubmV4dCgpWzBdOwogIH0KICB0YWtlKCkgewogICAgY29uc3QgW2MsIG5leHRdID0gdGhpcy5uZXh0KCk7CiAgICB0aGlzLmkgPSBuZXh0OwogICAgcmV0dXJuIGM7CiAgfQogIHdzKCkgewogICAgd2hpbGUgKHRoaXMuaSA8IHRoaXMuZW5kICYmIHRoaXMucGVlaygpLmNoYXJDb2RlQXQoMCkgPD0gMzIpCiAgICAgIHRoaXMudGFrZSgpOwogIH0KICBza2lwRW5jb2RlZFN0cmluZygpIHsKICAgIGxldCBlc2NhcGVkID0gZmFsc2U7CiAgICB3aGlsZSAodGhpcy5pIDwgdGhpcy5lbmQpIHsKICAgICAgaWYgKHRoaXMudGV4dFt0aGlzLmldICE9PSAiXFwiKSB7CiAgICAgICAgY29uc3Qgc2xhc2ggPSB0aGlzLnRleHQuaW5kZXhPZigiXFwiLCB0aGlzLmkpOwogICAgICAgIHRoaXMuaSA9IHNsYXNoIDwgMCB8fCBzbGFzaCA+PSB0aGlzLmVuZCA/IHRoaXMuZW5kIDogc2xhc2g7CiAgICAgICAgZXNjYXBlZCA9IGZhbHNlOwogICAgICAgIGNvbnRpbnVlOwogICAgICB9CiAgICAgIGNvbnN0IGNvZGUgPSB0aGlzLnRleHRbdGhpcy5pICsgMV07CiAgICAgIHRoaXMuaSArPSAyOwogICAgICBsZXQgcXVvdGUgPSBjb2RlID09PSAnIic7CiAgICAgIGxldCBiYWNrc2xhc2ggPSBjb2RlID09PSAiXFwiOwogICAgICBpZiAoY29kZSA9PT0gInUiKSB7CiAgICAgICAgY29uc3QgZGlnaXRzID0gdGhpcy50ZXh0LnNsaWNlKHRoaXMuaSwgdGhpcy5pICsgNCk7CiAgICAgICAgdGhpcy5pICs9IDQ7CiAgICAgICAgaWYgKCEvXlthLWZBLUYwLTldezR9JC8udGVzdChkaWdpdHMpKQogICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJNYWxmb3JtZWQgbWV0YWRhdGEgSlNPTiIpOwogICAgICAgIHF1b3RlID0gZGlnaXRzID09PSAiMDAyMiI7CiAgICAgICAgYmFja3NsYXNoID0gL14wMDVjJC9pLnRlc3QoZGlnaXRzKTsKICAgICAgfSBlbHNlIGlmICghWyciJywgIlxcIiwgIi8iLCAiYiIsICJmIiwgIm4iLCAiciIsICJ0Il0uaW5jbHVkZXMoY29kZSkpCiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJNYWxmb3JtZWQgbWV0YWRhdGEgSlNPTiIpOwogICAgICBpZiAocXVvdGUgJiYgIWVzY2FwZWQpCiAgICAgICAgcmV0dXJuOwogICAgICBlc2NhcGVkID0gYmFja3NsYXNoICYmICFlc2NhcGVkOwogICAgfQogICAgdGhyb3cgbmV3IEVycm9yKCJNYWxmb3JtZWQgbWV0YWRhdGEgSlNPTiIpOwogIH0KICBzdHJpbmcoZGVjb2RlKSB7CiAgICBjb25zdCBzdGFydCA9IHRoaXMuaTsKICAgIGlmICh0aGlzLnRha2UoKSAhPT0gJyInKQogICAgICB0aHJvdyBuZXcgRXJyb3IoIk1hbGZvcm1lZCBtZXRhZGF0YSBKU09OIik7CiAgICBpZiAoIXRoaXMuZW5jb2RlZCkgewogICAgICB3aGlsZSAodGhpcy5pIDwgdGhpcy5lbmQpIHsKICAgICAgICBjb25zdCBlbmQgPSB0aGlzLnRleHQuaW5kZXhPZignIicsIHRoaXMuaSk7CiAgICAgICAgaWYgKGVuZCA8IDAgfHwgZW5kID49IHRoaXMuZW5kKQogICAgICAgICAgYnJlYWs7CiAgICAgICAgbGV0IHNsYXNoZXMgPSAwOwogICAgICAgIGZvciAobGV0IGsgPSBlbmQgLSAxOyBrID4gc3RhcnQgJiYgdGhpcy50ZXh0LmNoYXJDb2RlQXQoaykgPT09IDkyOyBrLS0pCiAgICAgICAgICBzbGFzaGVzKys7CiAgICAgICAgdGhpcy5pID0gZW5kICsgMTsKICAgICAgICBpZiAoc2xhc2hlcyAlIDIgPT09IDApCiAgICAgICAgICByZXR1cm4gZGVjb2RlID8gSlNPTi5wYXJzZSh0aGlzLnRleHQuc2xpY2Uoc3RhcnQsIHRoaXMuaSkpIDogdm9pZCAwOwogICAgICB9CiAgICB9IGVsc2UgewogICAgICBpZiAoIWRlY29kZSkgewogICAgICAgIHRoaXMuc2tpcEVuY29kZWRTdHJpbmcoKTsKICAgICAgICByZXR1cm47CiAgICAgIH0KICAgICAgbGV0IHNlbGVjdGVkID0gZGVjb2RlID8gJyInIDogIiI7CiAgICAgIGxldCBlc2NhcGVkID0gZmFsc2U7CiAgICAgIHdoaWxlICh0aGlzLmkgPCB0aGlzLmVuZCkgewogICAgICAgIGNvbnN0IGMgPSB0aGlzLnRha2UoKTsKICAgICAgICBpZiAoZGVjb2RlKQogICAgICAgICAgc2VsZWN0ZWQgKz0gYzsKICAgICAgICBpZiAoIWVzY2FwZWQgJiYgYyA9PT0gJyInKQogICAgICAgICAgcmV0dXJuIGRlY29kZSA/IEpTT04ucGFyc2Uoc2VsZWN0ZWQpIDogdm9pZCAwOwogICAgICAgIGlmICghZXNjYXBlZCAmJiBjID09PSAiXFwiKQogICAgICAgICAgZXNjYXBlZCA9IHRydWU7CiAgICAgICAgZWxzZQogICAgICAgICAgZXNjYXBlZCA9IGZhbHNlOwogICAgICB9CiAgICB9CiAgICB0aHJvdyBuZXcgRXJyb3IoIk1hbGZvcm1lZCBtZXRhZGF0YSBKU09OIik7CiAgfQogIHNraXAoKSB7CiAgICB0aGlzLndzKCk7CiAgICBjb25zdCBjID0gdGhpcy5wZWVrKCk7CiAgICBpZiAoYyA9PT0gJyInKSB7CiAgICAgIHRoaXMuc3RyaW5nKGZhbHNlKTsKICAgICAgcmV0dXJuOwogICAgfQogICAgaWYgKGMgPT09ICJ7IiB8fCBjID09PSAiWyIpIHsKICAgICAgdGhpcy50YWtlKCk7CiAgICAgIGxldCBkZXB0aCA9IDE7CiAgICAgIHdoaWxlICh0aGlzLmkgPCB0aGlzLmVuZCkgewogICAgICAgIGNvbnN0IGNoID0gdGhpcy5wZWVrKCk7CiAgICAgICAgaWYgKGNoID09PSAnIicpCiAgICAgICAgICB0aGlzLnN0cmluZyhmYWxzZSk7CiAgICAgICAgZWxzZSB7CiAgICAgICAgICB0aGlzLnRha2UoKTsKICAgICAgICAgIGlmIChjaCA9PT0gInsiIHx8IGNoID09PSAiWyIpCiAgICAgICAgICAgIGRlcHRoKys7CiAgICAgICAgICBlbHNlIGlmIChjaCA9PT0gIn0iIHx8IGNoID09PSAiXSIpCiAgICAgICAgICAgIGRlcHRoLS07CiAgICAgICAgfQogICAgICAgIGlmICghZGVwdGgpCiAgICAgICAgICByZXR1cm47CiAgICAgIH0KICAgICAgdGhyb3cgbmV3IEVycm9yKCJNYWxmb3JtZWQgbWV0YWRhdGEgSlNPTiIpOwogICAgfQogICAgY29uc3Qgc3RhcnQgPSB0aGlzLmk7CiAgICB3aGlsZSAodGhpcy5pIDwgdGhpcy5lbmQgJiYgIS9bXHMsXF19Ol0vLnRlc3QodGhpcy5wZWVrKCkpKQogICAgICB0aGlzLnRha2UoKTsKICAgIGlmIChzdGFydCA9PT0gdGhpcy5pKQogICAgICB0aHJvdyBuZXcgRXJyb3IoIk1hbGZvcm1lZCBtZXRhZGF0YSBKU09OIik7CiAgfQogIHZhbHVlKGR5bmFtaWMgPSBmYWxzZSwgZGVwdGggPSAwLCBvYmplY3RzT25seSA9IGZhbHNlLCBhbGxvd2VkKSB7CiAgICBpZiAoZGVwdGggPiA4MCkKICAgICAgdGhyb3cgbmV3IEVycm9yKCJNZXRhZGF0YSBuZXN0aW5nIGV4Y2VlZHMgbGltaXQiKTsKICAgIHRoaXMud3MoKTsKICAgIGNvbnN0IGMgPSB0aGlzLnBlZWsoKTsKICAgIGlmIChjID09PSAieyIpIHsKICAgICAgY29uc3Qgb3V0ID0gLyogQF9fUFVSRV9fICovIE9iamVjdC5jcmVhdGUobnVsbCk7CiAgICAgIHRoaXMudGFrZSgpOwogICAgICB0aGlzLndzKCk7CiAgICAgIHdoaWxlICh0aGlzLnBlZWsoKSAhPT0gIn0iKSB7CiAgICAgICAgY29uc3Qga2V5ID0gdGhpcy5zdHJpbmcodHJ1ZSk7CiAgICAgICAgdGhpcy53cygpOwogICAgICAgIGlmICh0aGlzLnRha2UoKSAhPT0gIjoiKQogICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJNYWxmb3JtZWQgbWV0YWRhdGEgSlNPTiIpOwogICAgICAgIHRoaXMud3MoKTsKICAgICAgICBjb25zdCB2ID0gdGhpcy5wZWVrKCk7CiAgICAgICAgaWYgKGFsbG93ZWQpIHsKICAgICAgICAgIGNvbnN0IG9rID0gYWxsb3dlZC5oYXMoa2V5KSAmJiAodWlOdW1lcmljRmllbGRzLmhhcyhrZXkpID8gL1stMC05XS8udGVzdCh2KSA6IGtleSA9PT0gIm1vZGVsSW5mbyIgPyB2ID09PSAieyIgOiB2ID09PSAnIicpOwogICAgICAgICAgaWYgKG9rKQogICAgICAgICAgICBvdXRba2V5XSA9IHRoaXMudmFsdWUoZmFsc2UsIGRlcHRoICsgMSwgZmFsc2UsIGtleSA9PT0gIm1vZGVsSW5mbyIgPyB1aU1vZGVsSW5mb0ZpZWxkcyA6IHZvaWQgMCk7CiAgICAgICAgICBlbHNlCiAgICAgICAgICAgIHRoaXMuc2tpcCgpOwogICAgICAgIH0gZWxzZSB7CiAgICAgICAgICBjb25zdCBzdXBwb3J0ZWQgPSBkeW5hbWljID8gdiA9PT0gInsiIDogIShudW1lcmljRmllbGRzLmhhcyhrZXkpICYmICEvWy0wLTldLy50ZXN0KHYpKSAmJiAhKG9iamVjdHMuaGFzKGtleSkgJiYgdiAhPT0gInsiKSAmJiAhKGFycmF5cy5oYXMoa2V5KSAmJiB2ICE9PSAiWyIpICYmICEoa2V5ID09PSAidGltZSIgJiYgdiAhPT0gInsiICYmICEvWy0wLTldLy50ZXN0KHYpKTsKICAgICAgICAgIGlmICgoZHluYW1pYyB8fCBmaWVsZHMuaGFzKGtleSkpICYmIHN1cHBvcnRlZCkKICAgICAgICAgICAgb3V0W2tleV0gPSB0aGlzLnZhbHVlKCFkeW5hbWljICYmIChrZXkgPT09ICJtb2RlbFVzYWdlIiB8fCBrZXkgPT09ICJtb2RlbHMiKSwgZGVwdGggKyAxLCBhcnJheXMuaGFzKGtleSkpOwogICAgICAgICAgZWxzZQogICAgICAgICAgICB0aGlzLnNraXAoKTsKICAgICAgICB9CiAgICAgICAgdGhpcy53cygpOwogICAgICAgIGlmICh0aGlzLnBlZWsoKSAhPT0gIiwiKQogICAgICAgICAgYnJlYWs7CiAgICAgICAgdGhpcy50YWtlKCk7CiAgICAgICAgdGhpcy53cygpOwogICAgICB9CiAgICAgIGlmICh0aGlzLnRha2UoKSAhPT0gIn0iKQogICAgICAgIHRocm93IG5ldyBFcnJvcigiTWFsZm9ybWVkIG1ldGFkYXRhIEpTT04iKTsKICAgICAgcmV0dXJuIG91dDsKICAgIH0KICAgIGlmIChjID09PSAiWyIpIHsKICAgICAgY29uc3Qgb3V0ID0gW107CiAgICAgIHRoaXMudGFrZSgpOwogICAgICB0aGlzLndzKCk7CiAgICAgIHdoaWxlICh0aGlzLnBlZWsoKSAhPT0gIl0iKSB7CiAgICAgICAgdGhpcy53cygpOwogICAgICAgIGlmIChvYmplY3RzT25seSAmJiB0aGlzLnBlZWsoKSAhPT0gInsiKQogICAgICAgICAgdGhpcy5za2lwKCk7CiAgICAgICAgZWxzZQogICAgICAgICAgb3V0LnB1c2godGhpcy52YWx1ZShmYWxzZSwgZGVwdGggKyAxKSk7CiAgICAgICAgdGhpcy53cygpOwogICAgICAgIGlmICh0aGlzLnBlZWsoKSAhPT0gIiwiKQogICAgICAgICAgYnJlYWs7CiAgICAgICAgdGhpcy50YWtlKCk7CiAgICAgICAgdGhpcy53cygpOwogICAgICB9CiAgICAgIGlmICh0aGlzLnRha2UoKSAhPT0gIl0iKQogICAgICAgIHRocm93IG5ldyBFcnJvcigiTWFsZm9ybWVkIG1ldGFkYXRhIEpTT04iKTsKICAgICAgcmV0dXJuIG91dDsKICAgIH0KICAgIGlmIChjID09PSAnIicpCiAgICAgIHJldHVybiB0aGlzLnN0cmluZyh0cnVlKTsKICAgIGxldCBwcmltaXRpdmUgPSAiIjsKICAgIHdoaWxlICh0aGlzLmkgPCB0aGlzLmVuZCAmJiAhL1tccyxcXX06XS8udGVzdCh0aGlzLnBlZWsoKSkpCiAgICAgIHByaW1pdGl2ZSArPSB0aGlzLnRha2UoKTsKICAgIGlmICghcHJpbWl0aXZlKQogICAgICB0aHJvdyBuZXcgRXJyb3IoIk1hbGZvcm1lZCBtZXRhZGF0YSBKU09OIik7CiAgICByZXR1cm4gSlNPTi5wYXJzZShwcmltaXRpdmUpOwogIH0KICBwYXJzZShhbGxvd2VkKSB7CiAgICB0aGlzLndzKCk7CiAgICBpZiAoYWxsb3dlZCA/IHRoaXMucGVlaygpICE9PSAieyIgOiAhWyJ7IiwgIlsiXS5pbmNsdWRlcyh0aGlzLnBlZWsoKSkpCiAgICAgIHRocm93IG5ldyBFcnJvcigiRXhwZWN0ZWQgbWV0YWRhdGEgb2JqZWN0Iik7CiAgICBjb25zdCBvdXQgPSB0aGlzLnZhbHVlKGZhbHNlLCAwLCB0cnVlLCBhbGxvd2VkKTsKICAgIHRoaXMud3MoKTsKICAgIGlmICh0aGlzLmkgIT09IHRoaXMuZW5kKQogICAgICB0aHJvdyBuZXcgRXJyb3IoIk1hbGZvcm1lZCBtZXRhZGF0YSBKU09OIik7CiAgICByZXR1cm4gb3V0OwogIH0KfTsKZnVuY3Rpb24gcGFyc2VNZXRhZGF0YSh0ZXh0KSB7CiAgcmV0dXJuIG5ldyBNZXRhZGF0YVJlYWRlcih0ZXh0KS5wYXJzZSgpOwp9CgovLyBBcHBEYXRhL0xvY2FsL1RlbXAvdHJ5YWktYnVpbGQtc2luZ2xlL2Rpc3QvdHlwZXMuanMKZnVuY3Rpb24gY291bnQodmFsdWUpIHsKICBpZiAodHlwZW9mIHZhbHVlICE9PSAibnVtYmVyIiB8fCAhTnVtYmVyLmlzRmluaXRlKHZhbHVlKSB8fCB2YWx1ZSA8IDApCiAgICByZXR1cm4gMDsKICBjb25zdCBuID0gTWF0aC50cnVuYyh2YWx1ZSk7CiAgaWYgKCFOdW1iZXIuaXNTYWZlSW50ZWdlcihuKSkKICAgIHRocm93IG5ldyBFcnJvcigiVG9rZW4gY291bnQgZXhjZWVkcyB0aGUgc2FmZSBpbnRlZ2VyIHJhbmdlIik7CiAgcmV0dXJuIG47Cn0KdmFyIE1BWF9EQVRFX01TID0gODY0ZTEzOwpmdW5jdGlvbiB0aW1lc3RhbXAodmFsdWUpIHsKICBjb25zdCBuID0gdHlwZW9mIHZhbHVlID09PSAibnVtYmVyIiA/IHZhbHVlIDwgMWUxMSA/IHZhbHVlICogMWUzIDogdmFsdWUgOiB0eXBlb2YgdmFsdWUgPT09ICJzdHJpbmciID8gRGF0ZS5wYXJzZSh2YWx1ZSkgOiBOYU47CiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZShuKSAmJiBuID4gMCAmJiBuIDw9IE1BWF9EQVRFX01TID8gbiA6IE5hTjsKfQoKLy8gQXBwRGF0YS9Mb2NhbC9UZW1wL3RyeWFpLWJ1aWxkLXNpbmdsZS9kaXN0L2NvZGV4LmpzCmZ1bmN0aW9uIHJhd1VzYWdlKHUpIHsKICBpZiAoIXUgfHwgdHlwZW9mIHUgIT09ICJvYmplY3QiIHx8IEFycmF5LmlzQXJyYXkodSkpCiAgICByZXR1cm47CiAgaWYgKCFbImlucHV0X3Rva2VucyIsICJvdXRwdXRfdG9rZW5zIiwgInRvdGFsX3Rva2VucyIsICJjYWNoZWRfaW5wdXRfdG9rZW5zIiwgInJlYXNvbmluZ19vdXRwdXRfdG9rZW5zIl0uc29tZSgoaykgPT4gayBpbiB1KSkKICAgIHJldHVybjsKICBjb25zdCBpbnB1dCA9IGNvdW50KHUuaW5wdXRfdG9rZW5zKTsKICBjb25zdCByZWFkID0gTWF0aC5taW4oaW5wdXQsIGNvdW50KHUuY2FjaGVkX2lucHV0X3Rva2VucykpOwogIGNvbnN0IHdyaXRlID0gTWF0aC5taW4oaW5wdXQgLSByZWFkLCBjb3VudCh1LmNhY2hlX2NyZWF0aW9uX3Rva2VucyA/PyB1LmNhY2hlX2NyZWF0aW9uX2lucHV0X3Rva2VucyA/PyB1LmNhY2hlX3dyaXRlX2lucHV0X3Rva2VucykpOwogIHJldHVybiBbaW5wdXQsIHJlYWQsIHdyaXRlLCBjb3VudCh1Lm91dHB1dF90b2tlbnMpLCBjb3VudCh1LnJlYXNvbmluZ19vdXRwdXRfdG9rZW5zKSwgY291bnQodS50b3RhbF90b2tlbnMpXTsKfQp2YXIgZXF1YWwgPSAoYSwgYikgPT4gISFhICYmICEhYiAmJiBhLmV2ZXJ5KChuLCBpKSA9PiBuID09PSBiW2ldKTsKdmFyIG5vbnplcm8gPSAocmF3KSA9PiByYXcuc2xpY2UoMCwgNSkuc29tZSgobikgPT4gbiA+IDApOwpmdW5jdGlvbiBpc0NvZGV4TWV0YWRhdGEocHJlZml4KSB7CiAgY29uc3QgdHlwZXMgPSAvInR5cGUiXHMqOlxzKiIoW14iXSspIi9nOwogIGNvbnN0IGVudmVsb3BlID0gdHlwZXMuZXhlYyhwcmVmaXgpPy5bMV07CiAgaWYgKCFlbnZlbG9wZSkKICAgIHJldHVybiB0cnVlOwogIGlmIChlbnZlbG9wZSAhPT0gImV2ZW50X21zZyIpCiAgICByZXR1cm4gL14oPzpzZXNzaW9uX21ldGF8dHVybl9jb250ZXh0fHRva2VuX3VzYWdlX3JlY29yZHxjb21wYWN0ZWR8dHVyblwuY29tcGxldGVkKSQvLnRlc3QoZW52ZWxvcGUpOwogIGNvbnN0IHBheWxvYWQgPSB0eXBlcy5leGVjKHByZWZpeCk/LlsxXTsKICByZXR1cm4gIXBheWxvYWQgfHwgcGF5bG9hZCA9PT0gInRva2VuX2NvdW50IiB8fCBwYXlsb2FkID09PSAidGhyZWFkX3NldHRpbmdzX2FwcGxpZWQiOwp9CnZhciBDb2RleFBhcnNlciA9IGNsYXNzIHsKICBzZXNzaW9uOwogIHByZXZpb3VzOwogIG1vZGVsID0gImNvZGV4IjsKICB1c2FnZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpOwogIHNuYXBzaG90cyA9IFtdOwogIGNvbXBhY3RlZCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCk7CiAgcmVzb2x2ZWQgPSBmYWxzZTsKICBtZXRhZGF0YVNlZW4gPSBmYWxzZTsKICBjb25zdHJ1Y3RvcihwYXRoID0gInN5bnRoZXRpYy5qc29ubCIpIHsKICAgIGNvbnN0IGZpbGVLZXkgPSAoMCwgaW1wb3J0X25vZGVfcGF0aC5iYXNlbmFtZSkocGF0aCkucmVwbGFjZSgvXC56c3QkLywgIiIpOwogICAgdGhpcy5zZXNzaW9uID0geyBmaWxlS2V5LCBpZDogZmlsZUtleSwgc3RhcnRlZEF0OiBOYU4sIHNwYXduZWQ6IGZhbHNlLCBldmVudHM6IFtdLCBtYWxmb3JtZWQ6IDAgfTsKICB9CiAgbGluZShsaW5lKSB7CiAgICBsZXQgZDsKICAgIHRyeSB7CiAgICAgIGQgPSBwYXJzZU1ldGFkYXRhKGxpbmUpOwogICAgfSBjYXRjaCB7CiAgICAgIHRoaXMuc2Vzc2lvbi5tYWxmb3JtZWQrKzsKICAgICAgcmV0dXJuOwogICAgfQogICAgdGhpcy5vYnNlcnZlKGQpOwogIH0KICBvYnNlcnZlKGQpIHsKICAgIGNvbnN0IHMgPSB0aGlzLnNlc3Npb247CiAgICBjb25zdCBwID0gZC5wYXlsb2FkID8/IHt9OwogICAgaWYgKGQudHlwZSA9PT0gInNlc3Npb25fbWV0YSIpIHsKICAgICAgaWYgKHRoaXMubWV0YWRhdGFTZWVuKQogICAgICAgIHJldHVybjsKICAgICAgdGhpcy5tZXRhZGF0YVNlZW4gPSB0cnVlOwogICAgICBpZiAodHlwZW9mIHAuaWQgPT09ICJzdHJpbmciKQogICAgICAgIHMuaWQgPSBwLmlkOwogICAgICBjb25zdCBzcGF3bjIgPSBwLnNvdXJjZT8uc3ViYWdlbnQ/LnRocmVhZF9zcGF3bj8ucGFyZW50X3RocmVhZF9pZDsKICAgICAgcy5saW5lYWdlUGFyZW50SWQgPSB0eXBlb2YgcC5mb3JrZWRfZnJvbV9pZCA9PT0gInN0cmluZyIgPyBwLmZvcmtlZF9mcm9tX2lkIDogdHlwZW9mIHNwYXduMiA9PT0gInN0cmluZyIgPyBzcGF3bjIgOiB2b2lkIDA7CiAgICAgIHMucGFyZW50SWQgPSBwLmhpc3RvcnlfYmFzZSA/IHZvaWQgMCA6IHMubGluZWFnZVBhcmVudElkOwogICAgICBzLnNwYXduZWQgPSB0eXBlb2Ygc3Bhd24yID09PSAic3RyaW5nIjsKICAgICAgcy5zdGFydGVkQXQgPSB0aW1lc3RhbXAoZC50aW1lc3RhbXAgPz8gcC50aW1lc3RhbXApOwogICAgICB0aGlzLm1vZGVsID0gcC5tb2RlbCA/PyB0aGlzLm1vZGVsOwogICAgICByZXR1cm47CiAgICB9CiAgICBjb25zdCBtYXJrZXIgPSBkLnR5cGUgPT09ICJ0b2tlbl91c2FnZV9yZWNvcmQiID8gInVzYWdlIiA6IGQudHlwZSA9PT0gImV2ZW50X21zZyIgJiYgcC50eXBlID09PSAidGhyZWFkX3NldHRpbmdzX2FwcGxpZWQiID8gInNldHRpbmdzIiA6IG51bGw7CiAgICBpZiAobWFya2VyICYmIHMucGFyZW50SWQgJiYgIXRoaXMucmVzb2x2ZWQpIHsKICAgICAgY29uc3QgdGhyZWFkID0gdHlwZW9mIHAudGhyZWFkX2lkID09PSAic3RyaW5nIiAmJiBwLnRocmVhZF9pZC50cmltKCkgPyBwLnRocmVhZF9pZCA6IHZvaWQgMDsKICAgICAgaWYgKHRocmVhZCA9PT0gcy5pZCkgewogICAgICAgIHMub3duU3RhcnQgPz89IHMuZXZlbnRzLmxlbmd0aDsKICAgICAgICBpZiAobWFya2VyID09PSAidXNhZ2UiKSB7CiAgICAgICAgICBzLndpbmRvd0VuZCA9IHMub3duU3RhcnQ7CiAgICAgICAgICB0aGlzLnJlc29sdmVkID0gdHJ1ZTsKICAgICAgICB9CiAgICAgIH0gZWxzZSBpZiAobWFya2VyID09PSAidXNhZ2UiICYmICF0aHJlYWQgJiYgcy5zcGF3bmVkKSB7CiAgICAgICAgcy53aW5kb3dFbmQgPSBzLm93blN0YXJ0ID8/IHMuZXZlbnRzLmxlbmd0aDsKICAgICAgICB0aGlzLnJlc29sdmVkID0gdHJ1ZTsKICAgICAgfSBlbHNlIGlmICh0aHJlYWQgJiYgcy5vd25TdGFydCA9PT0gdm9pZCAwKQogICAgICAgIHMuZm9yZWlnblN0YXJ0ID8/PSBzLmV2ZW50cy5sZW5ndGg7CiAgICB9CiAgICBpZiAoZC50eXBlID09PSAidHVybl9jb250ZXh0IikgewogICAgICBpZiAodHlwZW9mIHAubW9kZWwgPT09ICJzdHJpbmciKQogICAgICAgIHRoaXMubW9kZWwgPSBwLm1vZGVsOwogICAgICByZXR1cm47CiAgICB9CiAgICBpZiAoZC50eXBlID09PSAiY29tcGFjdGVkIikgewogICAgICBjb25zdCBpZCA9IHAuY29tcGFjdGlvbl9yZXNwb25zZV9pZDsKICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gInN0cmluZyIpCiAgICAgICAgdGhpcy5jb21wYWN0ZWQuYWRkKGlkKTsKICAgICAgcmV0dXJuOwogICAgfQogICAgaWYgKGQudHlwZSA9PT0gInRva2VuX3VzYWdlX3JlY29yZCIpIHsKICAgICAgY29uc3QgcmF3MiA9IHJhd1VzYWdlKHAudXNhZ2UpOwogICAgICBjb25zdCB0aW1lMiA9IHRpbWVzdGFtcChkLnRpbWVzdGFtcCk7CiAgICAgIGlmICh0eXBlb2YgcC5yZXNwb25zZV9pZCAhPT0gInN0cmluZyIgfHwgIXJhdzIgfHwgIW5vbnplcm8ocmF3MikgfHwgIU51bWJlci5pc0Zpbml0ZSh0aW1lMikpCiAgICAgICAgcmV0dXJuOwogICAgICBjb25zdCB0aHJlYWQgPSByYXdVc2FnZShwLnRocmVhZF90b2tlbl91c2FnZSk7CiAgICAgIGNvbnN0IGV4aXN0aW5nID0gdGhpcy51c2FnZXMuZ2V0KHAucmVzcG9uc2VfaWQpOwogICAgICBpZiAoZXhpc3RpbmcpIHsKICAgICAgICBpZiAoIWV4aXN0aW5nLnRocmVhZCAmJiB0aHJlYWQpCiAgICAgICAgICBleGlzdGluZy50aHJlYWQgPSB0aHJlYWQ7CiAgICAgICAgcmV0dXJuOwogICAgICB9CiAgICAgIGNvbnN0IGV2ZW50MiA9IHsgdGltZXN0YW1wOiB0aW1lMiwgbW9kZWw6IHAubW9kZWwgPz8gcC5tb2RlbF9uYW1lID8/IHRoaXMubW9kZWwsIHJhdzogcmF3MiwgcmVzcG9uc2VJZDogcC5yZXNwb25zZV9pZCB9OwogICAgICB0aGlzLnVzYWdlcy5zZXQocC5yZXNwb25zZV9pZCwgeyBldmVudDogZXZlbnQyLCB0aHJlYWQgfSk7CiAgICAgIHJldHVybjsKICAgIH0KICAgIGlmIChkLnR5cGUgPT09ICJ0dXJuLmNvbXBsZXRlZCIgJiYgZC51c2FnZSkgewogICAgICBjb25zdCByYXcyID0gcmF3VXNhZ2UoZC51c2FnZSk7CiAgICAgIGNvbnN0IHRpbWUyID0gdGltZXN0YW1wKGQudGltZXN0YW1wKTsKICAgICAgaWYgKHJhdzIgJiYgbm9uemVybyhyYXcyKSAmJiBOdW1iZXIuaXNGaW5pdGUodGltZTIpKQogICAgICAgIHMuZXZlbnRzLnB1c2goeyB0aW1lc3RhbXA6IHRpbWUyLCBtb2RlbDogZC5tb2RlbCA/PyB0aGlzLm1vZGVsLCByYXc6IHJhdzIgfSk7CiAgICAgIHJldHVybjsKICAgIH0KICAgIGlmIChkLnR5cGUgIT09ICJldmVudF9tc2ciIHx8IHAudHlwZSAhPT0gInRva2VuX2NvdW50IiB8fCAhcC5pbmZvKQogICAgICByZXR1cm47CiAgICBjb25zdCB0b3RhbCA9IHJhd1VzYWdlKHAuaW5mby50b3RhbF90b2tlbl91c2FnZSk7CiAgICBjb25zdCBhZHZhbmNlZCA9ICF0b3RhbCB8fCAhZXF1YWwodG90YWwsIHRoaXMucHJldmlvdXMpOwogICAgbGV0IHJhdyA9IGFkdmFuY2VkID8gcmF3VXNhZ2UocC5pbmZvLmxhc3RfdG9rZW5fdXNhZ2UpIDogdm9pZCAwOwogICAgaWYgKCFyYXcgJiYgdG90YWwpIHsKICAgICAgcmF3ID0gdG90YWwubWFwKChuLCBpKSA9PiBNYXRoLm1heCgwLCBuIC0gKHRoaXMucHJldmlvdXM/LltpXSA/PyAwKSkpOwogICAgICByYXdbMV0gPSBNYXRoLm1pbihyYXdbMF0sIHJhd1sxXSk7CiAgICAgIHJhd1syXSA9IE1hdGgubWluKHJhd1swXSAtIHJhd1sxXSwgcmF3WzJdKTsKICAgIH0KICAgIGlmICh0b3RhbCkKICAgICAgdGhpcy5wcmV2aW91cyA9IHRvdGFsOwogICAgY29uc3QgdGltZSA9IHRpbWVzdGFtcChkLnRpbWVzdGFtcCk7CiAgICBpZiAoIXJhdyB8fCAhbm9uemVybyhyYXcpIHx8ICFOdW1iZXIuaXNGaW5pdGUodGltZSkpCiAgICAgIHJldHVybjsKICAgIGNvbnN0IG1vZGVsID0gcC5tb2RlbCA/PyBwLmluZm8ubW9kZWwgPz8gcC5tb2RlbF9uYW1lID8/IHAuaW5mby5tb2RlbF9uYW1lID8/IHRoaXMubW9kZWw7CiAgICBpZiAodHlwZW9mIG1vZGVsID09PSAic3RyaW5nIikKICAgICAgdGhpcy5tb2RlbCA9IG1vZGVsOwogICAgY29uc3QgZXZlbnQgPSB7IHRpbWVzdGFtcDogdGltZSwgbW9kZWw6IHRoaXMubW9kZWwsIHJhdyB9OwogICAgcy5ldmVudHMucHVzaChldmVudCk7CiAgICB0aGlzLnNuYXBzaG90cy5wdXNoKHsgZXZlbnQsIHRvdGFsIH0pOwogIH0KICBmaW5pc2goKSB7CiAgICB0aGlzLnNlc3Npb24ud2luZG93RW5kID8/PSB0aGlzLnNlc3Npb24ub3duU3RhcnQgPz8gdGhpcy5zZXNzaW9uLmV2ZW50cy5sZW5ndGg7CiAgICBjb25zdCBwdXNoQnVja2V0ID0gKG1hcCwga2V5LCBpZHgpID0+IHsKICAgICAgbGV0IGJ1Y2tldCA9IG1hcC5nZXQoa2V5KTsKICAgICAgaWYgKCFidWNrZXQpIHsKICAgICAgICBidWNrZXQgPSB7IGluZGljZXM6IFtdLCBjdXJzb3I6IDAgfTsKICAgICAgICBtYXAuc2V0KGtleSwgYnVja2V0KTsKICAgICAgfQogICAgICBidWNrZXQuaW5kaWNlcy5wdXNoKGlkeCk7CiAgICB9OwogICAgY29uc3QgYnlUb3RhbCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7CiAgICBjb25zdCBieVJhd0FsbCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7CiAgICBjb25zdCBieVJhd05vVG90YWwgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpOwogICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnNuYXBzaG90cy5sZW5ndGg7IGkrKykgewogICAgICBjb25zdCBzbmFwID0gdGhpcy5zbmFwc2hvdHNbaV07CiAgICAgIGNvbnN0IHJhd0tleSA9IHNuYXAuZXZlbnQucmF3LmpvaW4oIiwiKTsKICAgICAgcHVzaEJ1Y2tldChieVJhd0FsbCwgcmF3S2V5LCBpKTsKICAgICAgaWYgKHNuYXAudG90YWwpCiAgICAgICAgcHVzaEJ1Y2tldChieVRvdGFsLCBzbmFwLnRvdGFsLmpvaW4oIiwiKSwgaSk7CiAgICAgIGVsc2UKICAgICAgICBwdXNoQnVja2V0KGJ5UmF3Tm9Ub3RhbCwgcmF3S2V5LCBpKTsKICAgIH0KICAgIGNvbnN0IHBhaXJlZFNuYXBzaG90cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCk7CiAgICBjb25zdCBwYWlyZWRVc2FnZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpOwogICAgY29uc3QgdGFrZSA9IChtYXAsIGtleSkgPT4gewogICAgICBjb25zdCBidWNrZXQgPSBtYXAuZ2V0KGtleSk7CiAgICAgIGlmICghYnVja2V0KQogICAgICAgIHJldHVybiB2b2lkIDA7CiAgICAgIHdoaWxlIChidWNrZXQuY3Vyc29yIDwgYnVja2V0LmluZGljZXMubGVuZ3RoKSB7CiAgICAgICAgY29uc3QgaWR4ID0gYnVja2V0LmluZGljZXNbYnVja2V0LmN1cnNvcisrXTsKICAgICAgICBpZiAoIXBhaXJlZFNuYXBzaG90cy5oYXMoaWR4KSkKICAgICAgICAgIHJldHVybiBpZHg7CiAgICAgIH0KICAgICAgcmV0dXJuIHZvaWQgMDsKICAgIH07CiAgICBjb25zdCBiaW5kID0gKGlkLCB1LCBpZHgpID0+IHsKICAgICAgcGFpcmVkVXNhZ2VzLmFkZChpZCk7CiAgICAgIHBhaXJlZFNuYXBzaG90cy5hZGQoaWR4KTsKICAgICAgY29uc3Qgc25hcEV2ZW50ID0gdGhpcy5zbmFwc2hvdHNbaWR4XS5ldmVudDsKICAgICAgc25hcEV2ZW50LnJlY29yZFJlc3BvbnNlSWQgPSBpZDsKICAgICAgaWYgKHNuYXBFdmVudC5tb2RlbCA9PT0gImNvZGV4IiAmJiB1LmV2ZW50Lm1vZGVsICE9PSAiY29kZXgiKQogICAgICAgIHNuYXBFdmVudC5tb2RlbCA9IHUuZXZlbnQubW9kZWw7CiAgICB9OwogICAgZm9yIChjb25zdCBbaWQsIHVdIG9mIHRoaXMudXNhZ2VzKSB7CiAgICAgIGlmICghdS50aHJlYWQpCiAgICAgICAgY29udGludWU7CiAgICAgIGNvbnN0IGlkeCA9IHRha2UoYnlUb3RhbCwgdS50aHJlYWQuam9pbigiLCIpKTsKICAgICAgaWYgKGlkeCAhPT0gdm9pZCAwKQogICAgICAgIGJpbmQoaWQsIHUsIGlkeCk7CiAgICB9CiAgICBmb3IgKGNvbnN0IFtpZCwgdV0gb2YgdGhpcy51c2FnZXMpIHsKICAgICAgaWYgKHBhaXJlZFVzYWdlcy5oYXMoaWQpKQogICAgICAgIGNvbnRpbnVlOwogICAgICBjb25zdCBpZHggPSB0YWtlKHUudGhyZWFkID8gYnlSYXdOb1RvdGFsIDogYnlSYXdBbGwsIHUuZXZlbnQucmF3LmpvaW4oIiwiKSk7CiAgICAgIGlmIChpZHggIT09IHZvaWQgMCkKICAgICAgICBiaW5kKGlkLCB1LCBpZHgpOwogICAgfQogICAgZm9yIChjb25zdCBbaWQsIHVdIG9mIHRoaXMudXNhZ2VzKSB7CiAgICAgIGlmICghcGFpcmVkVXNhZ2VzLmhhcyhpZCkgJiYgdGhpcy5jb21wYWN0ZWQuaGFzKGlkKSkKICAgICAgICB0aGlzLnNlc3Npb24uZXZlbnRzLnB1c2godS5ldmVudCk7CiAgICB9CiAgICByZXR1cm4gdGhpcy5zZXNzaW9uOwogIH0KfTsKCi8vIEFwcERhdGEvTG9jYWwvVGVtcC90cnlhaS1idWlsZC1zaW5nbGUvZGlzdC9pby5qcwp2YXIgaW1wb3J0X25vZGVfZnMyID0gcmVxdWlyZSgibm9kZTpmcyIpOwp2YXIgaW1wb3J0X25vZGVfY2hpbGRfcHJvY2VzcyA9IHJlcXVpcmUoIm5vZGU6Y2hpbGRfcHJvY2VzcyIpOwp2YXIgemxpYjIgPSBfX3RvRVNNKHJlcXVpcmUoIm5vZGU6emxpYiIpKTsKCi8vIEFwcERhdGEvTG9jYWwvVGVtcC90cnlhaS1idWlsZC1zaW5nbGUvZGlzdC96c3RkLmpzCnZhciBpbXBvcnRfbm9kZV9mcyA9IHJlcXVpcmUoIm5vZGU6ZnMiKTsKdmFyIGltcG9ydF9ub2RlX3N0cmVhbSA9IHJlcXVpcmUoIm5vZGU6c3RyZWFtIik7CnZhciB6bGliID0gX190b0VTTShyZXF1aXJlKCJub2RlOnpsaWIiKSk7CnZhciBtYXNrID0gKDFuIDw8IDY0bikgLSAxbjsKdmFyIHAxID0gMTE0MDA3MTQ3ODUwNzQ2OTQ3OTFuOwp2YXIgcDIgPSAxNDAyOTQ2NzM2Njg5NzAxOTcyN247CnZhciBwMyA9IDE2MDk1ODc5MjkzOTI4MzkxNjFuOwp2YXIgcDQgPSA5NjUwMDI5MjQyMjg3ODI4NTc5bjsKdmFyIHA1ID0gMjg3MDE3NzQ1MDAxMjYwMDI2MW47CnZhciByb3QgPSAobiwgYml0cykgPT4gKG4gPDwgYml0cyB8IG4gPj4gNjRuIC0gYml0cykgJiBtYXNrOwp2YXIgcm91bmQgPSAoYWNjLCBuKSA9PiByb3QoYWNjICsgbiAqIHAyICYgbWFzaywgMzFuKSAqIHAxICYgbWFzazsKdmFyIENoZWNrc3VtID0gY2xhc3MgewogIGxhbmVzID0gW3AxICsgcDIgJiBtYXNrLCBwMiwgMG4sIC1wMSAmIG1hc2tdOwogIHBlbmRpbmcgPSBCdWZmZXIuYWxsb2MoMCk7CiAgbGVuZ3RoID0gMDsKICBwdXNoKGJ5dGVzKSB7CiAgICB0aGlzLmxlbmd0aCArPSBieXRlcy5sZW5ndGg7CiAgICBjb25zdCBkYXRhID0gdGhpcy5wZW5kaW5nLmxlbmd0aCA/IEJ1ZmZlci5jb25jYXQoW3RoaXMucGVuZGluZywgYnl0ZXNdKSA6IGJ5dGVzOwogICAgbGV0IGkgPSAwOwogICAgZm9yICg7IGkgKyAzMiA8PSBkYXRhLmxlbmd0aDsgaSArPSAzMikKICAgICAgZm9yIChsZXQgbGFuZSA9IDA7IGxhbmUgPCA0OyBsYW5lKyspIHsKICAgICAgICB0aGlzLmxhbmVzW2xhbmVdID0gcm91bmQodGhpcy5sYW5lc1tsYW5lXSwgZGF0YS5yZWFkQmlnVUludDY0TEUoaSArIGxhbmUgKiA4KSk7CiAgICAgIH0KICAgIHRoaXMucGVuZGluZyA9IEJ1ZmZlci5mcm9tKGRhdGEuc3ViYXJyYXkoaSkpOwogIH0KICBkaWdlc3QoKSB7CiAgICBsZXQgaCA9IHRoaXMubGVuZ3RoID49IDMyID8gdGhpcy5sYW5lcy5yZWR1Y2UoKG4sIGxhbmUsIGkyKSA9PiBuICsgcm90KGxhbmUsIFsxbiwgN24sIDEybiwgMThuXVtpMl0pICYgbWFzaywgMG4pIDogcDU7CiAgICBpZiAodGhpcy5sZW5ndGggPj0gMzIpCiAgICAgIGZvciAoY29uc3QgbGFuZSBvZiB0aGlzLmxhbmVzKQogICAgICAgIGggPSAoaCBeIHJvdW5kKDBuLCBsYW5lKSkgKiBwMSArIHA0ICYgbWFzazsKICAgIGggPSBoICsgQmlnSW50KHRoaXMubGVuZ3RoKSAmIG1hc2s7CiAgICBjb25zdCBkYXRhID0gdGhpcy5wZW5kaW5nOwogICAgbGV0IGkgPSAwOwogICAgZm9yICg7IGkgKyA4IDw9IGRhdGEubGVuZ3RoOyBpICs9IDgpCiAgICAgIGggPSByb3QoaCBeIHJvdW5kKDBuLCBkYXRhLnJlYWRCaWdVSW50NjRMRShpKSksIDI3bikgKiBwMSArIHA0ICYgbWFzazsKICAgIGlmIChpICsgNCA8PSBkYXRhLmxlbmd0aCkgewogICAgICBoID0gcm90KGggXiBCaWdJbnQoZGF0YS5yZWFkVUludDMyTEUoaSkpICogcDEgJiBtYXNrLCAyM24pICogcDIgKyBwMyAmIG1hc2s7CiAgICAgIGkgKz0gNDsKICAgIH0KICAgIGZvciAoOyBpIDwgZGF0YS5sZW5ndGg7IGkrKykKICAgICAgaCA9IHJvdChoIF4gQmlnSW50KGRhdGFbaV0pICogcDUgJiBtYXNrLCAxMW4pICogcDEgJiBtYXNrOwogICAgaCBePSBoID4+IDMzbjsKICAgIGggPSBoICogcDIgJiBtYXNrOwogICAgaCBePSBoID4+IDI5bjsKICAgIGggPSBoICogcDMgJiBtYXNrOwogICAgaCBePSBoID4+IDMybjsKICAgIHJldHVybiBOdW1iZXIoaCAmIDB4ZmZmZmZmZmZuKTsKICB9Cn07CmFzeW5jIGZ1bmN0aW9uKiB6c3RkQ2h1bmtzKHBhdGgsIG5hdGl2ZSA9IHRydWUpIHsKICBjb25zdCBmaWxlID0gKDAsIGltcG9ydF9ub2RlX2ZzLmNyZWF0ZVJlYWRTdHJlYW0pKHBhdGgsIHsgaGlnaFdhdGVyTWFyazogMjU2ICogMTAyNCB9KTsKICBjb25zdCBpbnB1dCA9IGZpbGVbU3ltYm9sLmFzeW5jSXRlcmF0b3JdKCk7CiAgbGV0IGJ1ZmZlciA9IEJ1ZmZlci5hbGxvYygwKTsKICBsZXQgb2Zmc2V0ID0gMDsKICBsZXQgZnJhbWVzID0gMDsKICBhc3luYyBmdW5jdGlvbiByZWFkKG4sIGVvZiA9IGZhbHNlKSB7CiAgICBjb25zdCBwaWVjZXMgPSBbXTsKICAgIGxldCBzaXplID0gMDsKICAgIHdoaWxlIChzaXplIDwgbikgewogICAgICBpZiAob2Zmc2V0ID09PSBidWZmZXIubGVuZ3RoKSB7CiAgICAgICAgY29uc3QgY2h1bmsgPSBhd2FpdCBpbnB1dC5uZXh0KCk7CiAgICAgICAgaWYgKGNodW5rLmRvbmUpIHsKICAgICAgICAgIGlmIChlb2YgJiYgc2l6ZSA9PT0gMCkKICAgICAgICAgICAgcmV0dXJuIHZvaWQgMDsKICAgICAgICAgIHRocm93IG5ldyBFcnJvcigiVHJ1bmNhdGVkIFpzdGFuZGFyZCBmcmFtZSIpOwogICAgICAgIH0KICAgICAgICBidWZmZXIgPSBjaHVuay52YWx1ZTsKICAgICAgICBvZmZzZXQgPSAwOwogICAgICB9CiAgICAgIGNvbnN0IGxlbmd0aCA9IE1hdGgubWluKG4gLSBzaXplLCBidWZmZXIubGVuZ3RoIC0gb2Zmc2V0KTsKICAgICAgcGllY2VzLnB1c2goYnVmZmVyLnN1YmFycmF5KG9mZnNldCwgb2Zmc2V0ICsgbGVuZ3RoKSk7CiAgICAgIG9mZnNldCArPSBsZW5ndGg7CiAgICAgIHNpemUgKz0gbGVuZ3RoOwogICAgfQogICAgcmV0dXJuIHBpZWNlcy5sZW5ndGggPT09IDEgPyBwaWVjZXNbMF0gOiBCdWZmZXIuY29uY2F0KHBpZWNlcywgc2l6ZSk7CiAgfQogIHRyeSB7CiAgICBmb3IgKDsgOyApIHsKICAgICAgY29uc3QgbWFnaWMgPSBhd2FpdCByZWFkKDQsIHRydWUpOwogICAgICBpZiAoIW1hZ2ljKSB7CiAgICAgICAgaWYgKCFmcmFtZXMpCiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoIkVtcHR5IFpzdGFuZGFyZCBzdHJlYW0iKTsKICAgICAgICByZXR1cm47CiAgICAgIH0KICAgICAgZnJhbWVzKys7CiAgICAgIGNvbnN0IG0gPSBtYWdpYy5yZWFkVUludDMyTEUoKTsKICAgICAgaWYgKChtICYgNDI5NDk2NzI4MCkgPT09IDQwNzcxMDI4OCkgewogICAgICAgIGxldCByZW1haW5pbmcgPSAoYXdhaXQgcmVhZCg0KSkucmVhZFVJbnQzMkxFKCk7CiAgICAgICAgd2hpbGUgKHJlbWFpbmluZykgewogICAgICAgICAgY29uc3Qgc2l6ZSA9IE1hdGgubWluKHJlbWFpbmluZywgMTMxMDcyKTsKICAgICAgICAgIGF3YWl0IHJlYWQoc2l6ZSk7CiAgICAgICAgICByZW1haW5pbmcgLT0gc2l6ZTsKICAgICAgICB9CiAgICAgICAgY29udGludWU7CiAgICAgIH0KICAgICAgaWYgKG0gIT09IDQyNDc3NjIyMTYpCiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJJbnZhbGlkIFpzdGFuZGFyZCBmcmFtZSIpOwogICAgICBjb25zdCBkZXNjcmlwdG9yID0gYXdhaXQgcmVhZCgxKTsKICAgICAgY29uc3QgZmxhZyA9IGRlc2NyaXB0b3JbMF07CiAgICAgIGlmIChmbGFnICYgOCkKICAgICAgICB0aHJvdyBuZXcgRXJyb3IoIkludmFsaWQgWnN0YW5kYXJkIGZyYW1lIGhlYWRlciIpOwogICAgICBjb25zdCBzaW5nbGUgPSAhIShmbGFnICYgMzIpOwogICAgICBjb25zdCBjb250ZW50Qnl0ZXMgPSBbc2luZ2xlID8gMSA6IDAsIDIsIDQsIDhdW2ZsYWcgPj4gNl07CiAgICAgIGNvbnN0IHJlc3QgPSBhd2FpdCByZWFkKChzaW5nbGUgPyAwIDogMSkgKyBbMCwgMSwgMiwgNF1bZmxhZyAmIDNdICsgY29udGVudEJ5dGVzKTsKICAgICAgbGV0IGNvbnRlbnRTaXplOwogICAgICBpZiAoY29udGVudEJ5dGVzKSB7CiAgICAgICAgY29udGVudFNpemUgPSAwbjsKICAgICAgICBmb3IgKGxldCBpID0gcmVzdC5sZW5ndGggLSBjb250ZW50Qnl0ZXM7IGkgPCByZXN0Lmxlbmd0aDsgaSsrKQogICAgICAgICAgY29udGVudFNpemUgfD0gQmlnSW50KHJlc3RbaV0pIDw8IEJpZ0ludCgoaSAtIHJlc3QubGVuZ3RoICsgY29udGVudEJ5dGVzKSAqIDgpOwogICAgICAgIGlmIChjb250ZW50Qnl0ZXMgPT09IDIpCiAgICAgICAgICBjb250ZW50U2l6ZSArPSAyNTZuOwogICAgICB9CiAgICAgIGNvbnN0IGRpY3RCeXRlcyA9IFswLCAxLCAyLCA0XVtmbGFnICYgM107CiAgICAgIGNvbnN0IGRpY3RPZmZzZXQgPSBzaW5nbGUgPyAwIDogMTsKICAgICAgaWYgKHJlc3Quc3ViYXJyYXkoZGljdE9mZnNldCwgZGljdE9mZnNldCArIGRpY3RCeXRlcykuc29tZSgoYnl0ZSkgPT4gYnl0ZSAhPT0gMCkpCiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJac3RhbmRhcmQgZGljdGlvbmFyeSB1bmF2YWlsYWJsZSIpOwogICAgICBjb25zdCB3aW5kb3dCYXNlID0gc2luZ2xlID8gMCA6IDIgKiogKDEwICsgKHJlc3RbMF0gPj4gMykpOwogICAgICBjb25zdCBtYXhCbG9jayA9IHNpbmdsZSA/IE1hdGgubWluKDEzMTA3MiwgTnVtYmVyKGNvbnRlbnRTaXplKSkgOiBNYXRoLm1pbigxMzEwNzIsIHdpbmRvd0Jhc2UgKyB3aW5kb3dCYXNlIC8gOCAqIChyZXN0WzBdICYgNykpOwogICAgICBsZXQgZXhwZWN0ZWQ7CiAgICAgIGFzeW5jIGZ1bmN0aW9uKiBmcmFtZSgpIHsKICAgICAgICB5aWVsZCBCdWZmZXIuY29uY2F0KFttYWdpYywgZGVzY3JpcHRvciwgcmVzdF0pOwogICAgICAgIGxldCBsYXN0ID0gZmFsc2U7CiAgICAgICAgd2hpbGUgKCFsYXN0KSB7CiAgICAgICAgICBjb25zdCBoZWFkZXIgPSBhd2FpdCByZWFkKDMpOwogICAgICAgICAgY29uc3QgYmxvY2sgPSBoZWFkZXIucmVhZFVJbnRMRSgwLCAzKTsKICAgICAgICAgIGNvbnN0IHR5cGUgPSBibG9jayA+PiAxICYgMzsKICAgICAgICAgIGNvbnN0IHNpemUgPSBibG9jayA+Pj4gMzsKICAgICAgICAgIGlmICh0eXBlID09PSAzIHx8IHNpemUgPiBtYXhCbG9jaykKICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJJbnZhbGlkIFpzdGFuZGFyZCBibG9jayIpOwogICAgICAgICAgeWllbGQgaGVhZGVyOwogICAgICAgICAgaWYgKHNpemUgfHwgdHlwZSA9PT0gMSkKICAgICAgICAgICAgeWllbGQgYXdhaXQgcmVhZCh0eXBlID09PSAxID8gMSA6IHNpemUpOwogICAgICAgICAgbGFzdCA9ICEhKGJsb2NrICYgMSk7CiAgICAgICAgfQogICAgICAgIGlmIChmbGFnICYgNCkgewogICAgICAgICAgY29uc3QgY2hlY2tzdW0gPSBhd2FpdCByZWFkKDQpOwogICAgICAgICAgZXhwZWN0ZWQgPSBjaGVja3N1bS5yZWFkVUludDMyTEUoKTsKICAgICAgICAgIHlpZWxkIGNoZWNrc3VtOwogICAgICAgIH0KICAgICAgfQogICAgICBsZXQgb3V0cHV0U2l6ZSA9IDBuOwogICAgICBjb25zdCBjcmVhdGUgPSB6bGliLmNyZWF0ZVpzdGREZWNvbXByZXNzOwogICAgICBpZiAobmF0aXZlICYmIGNyZWF0ZSkgewogICAgICAgIGNvbnN0IGNvbXByZXNzZWQgPSBpbXBvcnRfbm9kZV9zdHJlYW0uUmVhZGFibGUuZnJvbShmcmFtZSgpKTsKICAgICAgICBjb25zdCBkZWNvZGVyID0gY3JlYXRlKCk7CiAgICAgICAgY29tcHJlc3NlZC5vbigiZXJyb3IiLCAoZXJyb3IpID0+IGRlY29kZXIuZGVzdHJveShlcnJvcikpOwogICAgICAgIGNvbXByZXNzZWQucGlwZShkZWNvZGVyKTsKICAgICAgICB0cnkgewogICAgICAgICAgZm9yIGF3YWl0IChjb25zdCBjaHVuayBvZiBkZWNvZGVyKSB7CiAgICAgICAgICAgIG91dHB1dFNpemUgKz0gQmlnSW50KGNodW5rLmxlbmd0aCk7CiAgICAgICAgICAgIHlpZWxkIGNodW5rOwogICAgICAgICAgfQogICAgICAgIH0gZmluYWxseSB7CiAgICAgICAgICBjb21wcmVzc2VkLmRlc3Ryb3koKTsKICAgICAgICAgIGRlY29kZXIuZGVzdHJveSgpOwogICAgICAgIH0KICAgICAgfSBlbHNlIHsKICAgICAgICBjb25zdCB7IERlY29tcHJlc3M6IERlY29tcHJlc3MyIH0gPSBhd2FpdCBQcm9taXNlLnJlc29sdmUoKS50aGVuKCgpID0+IChpbml0X2VzbSgpLCBlc21fZXhwb3J0cykpOwogICAgICAgIGNvbnN0IGhhc2ggPSBmbGFnICYgNCA/IG5ldyBDaGVja3N1bSgpIDogdm9pZCAwOwogICAgICAgIGxldCBjaHVua3MgPSBbXTsKICAgICAgICBjb25zdCBkZWNvZGVyID0gbmV3IERlY29tcHJlc3MyKChjaHVuaykgPT4gewogICAgICAgICAgY29uc3QgYnl0ZXMgPSBCdWZmZXIuZnJvbShjaHVuayk7CiAgICAgICAgICBvdXRwdXRTaXplICs9IEJpZ0ludChieXRlcy5sZW5ndGgpOwogICAgICAgICAgaGFzaD8ucHVzaChieXRlcyk7CiAgICAgICAgICBjaHVua3MucHVzaChieXRlcyk7CiAgICAgICAgfSk7CiAgICAgICAgZm9yIGF3YWl0IChjb25zdCBjaHVuayBvZiBmcmFtZSgpKSB7CiAgICAgICAgICBkZWNvZGVyLnB1c2goY2h1bmspOwogICAgICAgICAgZm9yIChjb25zdCBieXRlcyBvZiBjaHVua3MpCiAgICAgICAgICAgIHlpZWxkIGJ5dGVzOwogICAgICAgICAgY2h1bmtzID0gW107CiAgICAgICAgfQogICAgICAgIGRlY29kZXIucHVzaChuZXcgVWludDhBcnJheSgpLCB0cnVlKTsKICAgICAgICBmb3IgKGNvbnN0IGJ5dGVzIG9mIGNodW5rcykKICAgICAgICAgIHlpZWxkIGJ5dGVzOwogICAgICAgIGlmIChoYXNoICYmIGhhc2guZGlnZXN0KCkgIT09IGV4cGVjdGVkKQogICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJac3RhbmRhcmQgY2hlY2tzdW0gbWlzbWF0Y2giKTsKICAgICAgfQogICAgICBpZiAoY29udGVudFNpemUgIT09IHZvaWQgMCAmJiBvdXRwdXRTaXplICE9PSBjb250ZW50U2l6ZSkKICAgICAgICB0aHJvdyBuZXcgRXJyb3IoIlpzdGFuZGFyZCBjb250ZW50IHNpemUgbWlzbWF0Y2giKTsKICAgIH0KICB9IGZpbmFsbHkgewogICAgZmlsZS5kZXN0cm95KCk7CiAgfQp9CgovLyBBcHBEYXRhL0xvY2FsL1RlbXAvdHJ5YWktYnVpbGQtc2luZ2xlL2Rpc3QvaW8uanMKYXN5bmMgZnVuY3Rpb24qIGRlY29kZWQocGF0aCwgZm9yY2UpIHsKICBpZiAoIS9cLnpzdGQ/JC8udGVzdChwYXRoKSkgewogICAgeWllbGQqICgwLCBpbXBvcnRfbm9kZV9mczIuY3JlYXRlUmVhZFN0cmVhbSkocGF0aCwgeyBoaWdoV2F0ZXJNYXJrOiAxMDI0ICogMTAyNCB9KTsKICAgIHJldHVybjsKICB9CiAgaWYgKCFmb3JjZSAmJiB0eXBlb2YgemxpYjIuY3JlYXRlWnN0ZERlY29tcHJlc3MgPT09ICJmdW5jdGlvbiIpIHsKICAgIHlpZWxkKiB6c3RkQ2h1bmtzKHBhdGgpOwogICAgcmV0dXJuOwogIH0KICBpZiAoZm9yY2UgIT09ICJqcyIpIHsKICAgIGNvbnN0IGNoaWxkID0gKDAsIGltcG9ydF9ub2RlX2NoaWxkX3Byb2Nlc3Muc3Bhd24pKCJ6c3RkIiwgWyItcSIsICItZCIsICItYyIsICItLSIsIHBhdGhdLCB7IHN0ZGlvOiBbImlnbm9yZSIsICJwaXBlIiwgImlnbm9yZSJdLCB3aW5kb3dzSGlkZTogdHJ1ZSB9KTsKICAgIGNvbnN0IGRvbmUgPSBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7CiAgICAgIGNoaWxkLm9uY2UoImVycm9yIiwgcmVqZWN0KTsKICAgICAgY2hpbGQub25jZSgiY2xvc2UiLCByZXNvbHZlKTsKICAgIH0pOwogICAgdm9pZCBkb25lLmNhdGNoKCgpID0+IHsKICAgIH0pOwogICAgbGV0IGVtaXR0ZWQgPSBmYWxzZTsKICAgIHRyeSB7CiAgICAgIGZvciBhd2FpdCAoY29uc3QgY2h1bmsgb2YgY2hpbGQuc3Rkb3V0KSB7CiAgICAgICAgZW1pdHRlZCA9IHRydWU7CiAgICAgICAgeWllbGQgY2h1bms7CiAgICAgIH0KICAgICAgaWYgKGF3YWl0IGRvbmUgIT09IDApCiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJac3RhbmRhcmQgZGVjb21wcmVzc2lvbiBmYWlsZWQiKTsKICAgICAgcmV0dXJuOwogICAgfSBjYXRjaCAoZXJyb3IpIHsKICAgICAgaWYgKGVtaXR0ZWQgfHwgZXJyb3IuY29kZSAhPT0gIkVOT0VOVCIpCiAgICAgICAgdGhyb3cgZXJyb3I7CiAgICB9IGZpbmFsbHkgewogICAgICBpZiAoY2hpbGQuZXhpdENvZGUgPT09IG51bGwpCiAgICAgICAgY2hpbGQua2lsbCgpOwogICAgfQogIH0KICB5aWVsZCogenN0ZENodW5rcyhwYXRoLCBmYWxzZSk7Cn0KYXN5bmMgZnVuY3Rpb24gcmVhZExpbmVzKHBhdGgsIHZpc2l0LCBhY2NlcHRQcmVmaXgsIGZvcmNlKSB7CiAgbGV0IHBpZWNlcyA9IFtdOwogIGxldCBsZW5ndGggPSAwOwogIGxldCBkaXNjYXJkID0gZmFsc2U7CiAgbGV0IGNsYXNzaWZpZWQgPSBmYWxzZTsKICBmb3IgYXdhaXQgKGNvbnN0IGNodW5rIG9mIGRlY29kZWQocGF0aCwgZm9yY2UpKSB7CiAgICBsZXQgc3RhcnQgPSAwOwogICAgd2hpbGUgKHN0YXJ0IDwgY2h1bmsubGVuZ3RoKSB7CiAgICAgIGNvbnN0IG5ld2xpbmUgPSBjaHVuay5pbmRleE9mKDEwLCBzdGFydCk7CiAgICAgIGNvbnN0IGVuZCA9IG5ld2xpbmUgPCAwID8gY2h1bmsubGVuZ3RoIDogbmV3bGluZTsKICAgICAgaWYgKCFkaXNjYXJkKSB7CiAgICAgICAgY29uc3QgcGFydCA9IGNodW5rLnN1YmFycmF5KHN0YXJ0LCBlbmQpOwogICAgICAgIHBpZWNlcy5wdXNoKHBhcnQpOwogICAgICAgIGxlbmd0aCArPSBwYXJ0Lmxlbmd0aDsKICAgICAgICBpZiAoYWNjZXB0UHJlZml4ICYmICFjbGFzc2lmaWVkICYmIGxlbmd0aCA+PSA3NjgpIHsKICAgICAgICAgIGNvbnN0IHByZWZpeCA9IHBpZWNlcy5sZW5ndGggPT09IDEgPyBwYXJ0LnN1YmFycmF5KDAsIDc2OCkgOiBCdWZmZXIuY29uY2F0KHBpZWNlcywgbGVuZ3RoKS5zdWJhcnJheSgwLCA3NjgpOwogICAgICAgICAgY2xhc3NpZmllZCA9IHRydWU7CiAgICAgICAgICBjb25zdCB0ZXh0ID0gcHJlZml4LnRvU3RyaW5nKCJ1dGY4Iik7CiAgICAgICAgICBpZiAoYWNjZXB0UHJlZml4ICYmICFhY2NlcHRQcmVmaXgodGV4dCkpIHsKICAgICAgICAgICAgcGllY2VzID0gW107CiAgICAgICAgICAgIGxlbmd0aCA9IDA7CiAgICAgICAgICAgIGRpc2NhcmQgPSB0cnVlOwogICAgICAgICAgfQogICAgICAgIH0KICAgICAgfQogICAgICBpZiAobmV3bGluZSA+PSAwKSB7CiAgICAgICAgaWYgKCFkaXNjYXJkICYmIGxlbmd0aCA+IDApIHsKICAgICAgICAgIGNvbnN0IGxpbmUgPSBwaWVjZXMubGVuZ3RoID09PSAxID8gcGllY2VzWzBdLnRvU3RyaW5nKCJ1dGY4IikgOiBCdWZmZXIuY29uY2F0KHBpZWNlcywgbGVuZ3RoKS50b1N0cmluZygidXRmOCIpOwogICAgICAgICAgaWYgKCFhY2NlcHRQcmVmaXggfHwgYWNjZXB0UHJlZml4KGxpbmUuc2xpY2UoMCwgNzY4KSkpCiAgICAgICAgICAgIHZpc2l0KGxpbmUpOwogICAgICAgIH0KICAgICAgICBwaWVjZXMgPSBbXTsKICAgICAgICBsZW5ndGggPSAwOwogICAgICAgIGRpc2NhcmQgPSBmYWxzZTsKICAgICAgICBjbGFzc2lmaWVkID0gZmFsc2U7CiAgICAgIH0KICAgICAgc3RhcnQgPSBlbmQgKyAxOwogICAgfQogIH0KICBpZiAoIWRpc2NhcmQgJiYgbGVuZ3RoID4gMCkgewogICAgY29uc3QgbGluZSA9IEJ1ZmZlci5jb25jYXQocGllY2VzLCBsZW5ndGgpLnRvU3RyaW5nKCJ1dGY4Iik7CiAgICBpZiAoIWFjY2VwdFByZWZpeCB8fCBhY2NlcHRQcmVmaXgobGluZS5zbGljZSgwLCA3NjgpKSkKICAgICAgdmlzaXQobGluZSk7CiAgfQp9CgovLyBBcHBEYXRhL0xvY2FsL1RlbXAvdHJ5YWktYnVpbGQtc2luZ2xlL3dvcmtlci1lbnRyeS5qcwppbXBvcnRfbm9kZV93b3JrZXJfdGhyZWFkcy5wYXJlbnRQb3J0Lm9uKCJtZXNzYWdlIiwgYXN5bmMgKHsgaW5kZXgsIHBhdGggfSkgPT4gewogIHRyeSB7CiAgICBjb25zdCBwYXJzZXIgPSBuZXcgQ29kZXhQYXJzZXIocGF0aCk7CiAgICBhd2FpdCByZWFkTGluZXMocGF0aCwgKGxpbmUpID0+IHBhcnNlci5saW5lKGxpbmUpLCBpc0NvZGV4TWV0YWRhdGEpOwogICAgaW1wb3J0X25vZGVfd29ya2VyX3RocmVhZHMucGFyZW50UG9ydC5wb3N0TWVzc2FnZSh7IGluZGV4LCBzZXNzaW9uOiBwYXJzZXIuZmluaXNoKCkgfSk7CiAgfSBjYXRjaCB7CiAgICBpbXBvcnRfbm9kZV93b3JrZXJfdGhyZWFkcy5wYXJlbnRQb3J0LnBvc3RNZXNzYWdlKHsgaW5kZXgsIGVycm9yOiAidW5yZWFkYWJsZS1vci1pbnZhbGlkLXpzdGFuZGFyZCIgfSk7CiAgfQp9KTsK", "base64").toString("utf8");
async function scanCodexFiles(paths, options = {}) {
  const { paths: queue, skipped: statSkipped } = await largestFirst(paths);
  if (!queue.length)
    return { sessions: [], skipped: statSkipped };
  const workerCount = Math.min(queue.length, options.workers ?? Math.min(availableParallelism(), 8));
  if (!Number.isInteger(workerCount) || workerCount < 1)
    throw new Error("Invalid worker count");
  const sessions = [];
  let cursor = 0;
  let complete = 0;
  let skipped = statSkipped;
  const workers = [];
  try {
    await Promise.all(Array.from({ length: workerCount }, () => new Promise((resolve, reject) => {
      const worker = new Worker(WORKER_SOURCE, { eval: true, execArgv: [] });
      workers.push(worker);
      const next = () => {
        if (cursor === queue.length) {
          resolve();
          return;
        }
        const index = cursor++;
        worker.postMessage({ index, path: queue[index] });
      };
      worker.once("error", () => reject(new Error("Codex worker failed")));
      worker.on("message", (message) => {
        if (message.session)
          sessions.push(message.session);
        else
          skipped++;
        complete++;
        options.progress?.(complete, queue.length);
        next();
      });
      next();
    })));
  } finally {
    await Promise.all(workers.map((worker) => worker.terminate()));
  }
  return { sessions, skipped };
}

// AppData/Local/Temp/tryai-build-single/dist/codex.js
var equal = (a, b) => !!a && !!b && a.every((n, i) => n === b[i]);
function replayedParentLength(parent, child) {
  const size = Math.min(parent.length, child.length);
  if (!size)
    return 0;
  let prefix = 0;
  while (prefix < size && equal(parent[prefix], child[prefix]))
    prefix++;
  const failure = new Uint32Array(size);
  let matched = 0;
  for (let i = 1; i < size; i++) {
    while (matched && !equal(child[i], child[matched]))
      matched = failure[matched - 1];
    if (equal(child[i], child[matched]))
      matched++;
    failure[i] = matched;
  }
  matched = 0;
  for (let i = parent.length - size; i < parent.length; i++) {
    while (matched && !equal(parent[i], child[matched]))
      matched = failure[matched - 1];
    if (equal(parent[i], child[matched]))
      matched++;
    if (matched === size)
      return Math.max(prefix, matched);
  }
  return Math.max(prefix, matched);
}
function reconcileCodex(sessions) {
  const copies = /* @__PURE__ */ new Map();
  for (const s of sessions) {
    const old = copies.get(s.fileKey);
    if (!old || s.events.length > old.events.length)
      copies.set(s.fileKey, s);
  }
  const ordered = [...copies.values()].sort((a, b) => a.fileKey.localeCompare(b.fileKey));
  const byId = /* @__PURE__ */ new Map();
  for (const s of ordered) {
    const old = byId.get(s.id);
    if (!old || old.events.length < s.events.length)
      byId.set(s.id, s);
  }
  const lineage = new Map(ordered.filter((s) => s.lineageParentId).map((s) => [s.id, s.lineageParentId]));
  function related(a, b) {
    if (a === b)
      return true;
    for (const [from, target] of [[a, b], [b, a]]) {
      const visited = /* @__PURE__ */ new Set();
      let current = from;
      while (current && !visited.has(current)) {
        if (current === target)
          return true;
        visited.add(current);
        current = lineage.get(current);
      }
    }
    return false;
  }
  let replayed = 0;
  let missingParents = 0;
  const selected = [];
  for (const s of ordered) {
    const parent = s.parentId ? byId.get(s.parentId) : void 0;
    const end = s.windowEnd ?? s.events.length;
    const leading = s.events.slice(0, end).filter((e) => !e.responseId);
    if (s.parentId && !parent && leading.length)
      missingParents++;
    const parentRaw = parent?.events.filter((e) => !e.responseId && (!Number.isFinite(s.startedAt) || e.timestamp <= s.startedAt)).map((e) => e.raw) ?? [];
    let inherited = s.parentId ? replayedParentLength(parentRaw, leading.map((e) => e.raw)) : 0;
    const occurrences = /* @__PURE__ */ new Map();
    for (let i = 0; i < s.events.length; i++) {
      const e = s.events[i];
      if (!e.responseId && i < end && inherited > 0) {
        inherited--;
        replayed++;
        continue;
      }
      if (!e.responseId && s.parentId && s.foreignStart !== void 0 && s.ownStart !== void 0 && i >= s.foreignStart && i < s.ownStart) {
        replayed++;
        continue;
      }
      const signature = `${e.timestamp}|${e.model}|${e.raw.join(",")}`;
      const occurrence = occurrences.get(signature) ?? 0;
      occurrences.set(signature, occurrence + 1);
      selected.push({ s, e, occurrence });
    }
  }
  const named = /* @__PURE__ */ new Map();
  const legacy = /* @__PURE__ */ new Map();
  for (const item of selected) {
    const { s, e, occurrence } = item;
    const id = e.responseId ?? e.recordResponseId;
    if (id) {
      const old = named.get(id);
      if (!old || old.e.model === "codex" && e.model !== "codex")
        named.set(id, item);
    } else {
      const key = `${e.timestamp}|${e.raw.join(",")}|${occurrence}`;
      const group = legacy.get(key) ?? [];
      if (!group.some((old) => related(old.s.id, s.id) && (old.e.model === e.model || old.e.model === "codex" || e.model === "codex")))
        group.push(item);
      legacy.set(key, group);
    }
  }
  for (const item of named.values()) {
    const key = `${item.e.timestamp}|${item.e.raw.join(",")}|${item.occurrence}`;
    const group = legacy.get(key);
    if (group)
      legacy.set(key, group.filter((old) => !related(old.s.id, item.s.id)));
  }
  const records = [...named.values(), ...[...legacy.values()].flat()].map(({ s, e, occurrence }) => ({
    source: "codex",
    model: e.model,
    timestamp: e.timestamp,
    key: e.responseId ?? e.recordResponseId ?? `${s.id}|${e.timestamp}|${e.raw.join(",")}|${occurrence}`,
    input: e.raw[0] - e.raw[1] - e.raw[2],
    cacheRead: e.raw[1],
    cacheWrite: e.raw[2],
    output: Math.max(e.raw[3], e.raw[4])
  }));
  return { records, replayed, missingParents };
}

// AppData/Local/Temp/tryai-build-single/dist/scan.js
async function scan(options = {}) {
  const home = options.home ?? homedir();
  const env = options.env ?? process.env;
  const stats = Object.fromEntries(SOURCES.map((s) => [s, { files: 0, records: 0, tokens: 0, elapsedMs: 0, skipped: 0, malformed: 0, warnings: {} }]));
  const roots = (values) => [...new Set(values.filter((v) => !!v))];
  const jsonl = (name) => name.endsWith(".jsonl");
  const records = [];
  async function files(source2, directories, accept) {
    const paths = /* @__PURE__ */ new Set();
    for (const root of directories) {
      try {
        for (const p of await walk(root, accept))
          paths.add(p);
      } catch {
        warning(stats[source2], "directory-unreadable");
      }
    }
    return [...paths].sort();
  }
  async function lines(path, s, visit, prefix) {
    try {
      await readLines(path, (line) => {
        let data;
        try {
          data = parseMetadata(line);
        } catch {
          s.malformed++;
          return;
        }
        visit(data);
      }, prefix);
    } catch {
      s.skipped++;
      warning(s, "file-unreadable");
    }
  }
  async function source(source2) {
    const started = performance.now();
    const s = stats[source2];
    const out = /* @__PURE__ */ new Map();
    if (source2 === "codex") {
      const homes = roots([join5(home, ".codex"), env.CODEX_HOME]);
      const paths = await files(source2, homes.flatMap((h) => [join5(h, "sessions"), join5(h, "archived_sessions")]), (n) => /\.jsonl(?:\.zst)?$/.test(n));
      s.files = paths.length;
      const result2 = await scanCodexFiles(paths, { workers: options.workers, progress: (done, total) => options.onProgress?.(source2, done, total) });
      s.skipped += result2.skipped;
      if (result2.skipped)
        warning(s, "file-unreadable", result2.skipped);
      s.malformed += result2.sessions.reduce((n, session) => n + session.malformed, 0);
      const reconciled = reconcileCodex(result2.sessions);
      if (reconciled.replayed)
        warning(s, "fork-replay-records-removed", reconciled.replayed);
      if (reconciled.missingParents)
        warning(s, "fork-parent-missing", reconciled.missingParents);
      for (const r of reconciled.records)
        out.set(r.key, r);
    } else if (source2 === "claude-code") {
      const directories = roots([join5(home, ".claude", "projects"), join5(home, ".config", "claude", "projects"), env.CLAUDE_CONFIG_DIR && join5(env.CLAUDE_CONFIG_DIR, "projects")]);
      const paths = await files(source2, directories, jsonl);
      s.files = paths.length;
      const sharedClaude = { parents: /* @__PURE__ */ new Map() };
      for (const path of paths) {
        const parser = new ClaudeParser(basename3(path, ".jsonl"), sharedClaude, out);
        await lines(path, s, (d) => retainHighest(out, parser.observe(d)));
      }
    } else if (source2 === "antigravity") {
      const knownSteps = new AntigravityIndex();
      const paths = await files(source2, [join5(home, ".t3", "userdata", "providers", "antigravity")], (n) => n === "transcript.jsonl");
      s.files = paths.length;
      for (const path of paths) {
        const conversation = path.match(/[/\\]brain[/\\]([^/\\]+)/)?.[1] ?? basename3(dirname3(path));
        await lines(path, s, (d) => {
          const r = antigravityRecord(d, conversation);
          if (r) {
            const step = d.step_index ?? d.idx;
            knownSteps.retainTranscript(out, r, conversation, typeof step === "number" || typeof step === "string" && step !== "" ? [step] : [], antigravityIds(d));
          }
        });
      }
      const databases = await files(source2, [join5(home, ".gemini", "antigravity", "conversations"), join5(home, ".gemini", "antigravity-cli", "conversations")], (n) => n.endsWith(".db"));
      s.files += databases.length;
      for (const path of databases)
        for (const r of await readAntigravityDatabase(path, knownSteps, s))
          retainHighest(out, r);
    } else if (source2 === "grok") {
      const paths = await files(source2, [join5(home, ".grok", "sessions")], (n) => n === "updates.jsonl");
      s.files = paths.length;
      for (const path of paths) {
        let model = "grok";
        let session = basename3(dirname3(path));
        try {
          const summary = parseMetadata(await readFile3(join5(dirname3(path), "summary.json"), "utf8"));
          model = summary.current_model_id ?? model;
          session = summary.info?.id ?? session;
        } catch {
        }
        await lines(path, s, (d) => {
          for (const r of grokRecords(d, session, model))
            retainHighest(out, r);
        }, (prefix) => /"turn_completed"/.test(prefix));
      }
    } else if (source2 === "gemini-cli") {
      const paths = (await files(source2, [join5(home, ".gemini", "tmp")], (n) => /\.jsonl?$/.test(n))).filter((p) => /[/\\]chats[/\\]/.test(p));
      s.files = paths.length;
      for (const path of paths) {
        let session = basename3(path).replace(/\.jsonl?$/, "");
        let time;
        if (path.endsWith(".json")) {
          try {
            const d = parseMetadata(await readFile3(path, "utf8"));
            for (const r of geminiRecords(d, session))
              retainHighest(out, r);
          } catch {
            s.malformed++;
          }
        } else
          await lines(path, s, (d) => {
            session = d.sessionId ?? session;
            time = d.startTime ?? time;
            for (const r of geminiRecords(d, session, time))
              retainHighest(out, r);
          });
      }
    } else if (source2 === "opencode") {
      const root = join5(home, ".local", "share", "opencode");
      const databases = await files(source2, [root], (n) => n === "opencode.db");
      s.files = databases.length;
      for (const path of databases)
        for (const r of await readOpenCodeDatabase(path, s))
          retainHighest(out, r);
      const paths = await files(source2, [join5(root, "storage", "message")], (n) => n.endsWith(".json"));
      s.files += paths.length;
      for (const path of paths) {
        try {
          retainHighest(out, openCodeRecord(parseMetadata(await readFile3(path, "utf8"))));
        } catch {
          s.malformed++;
        }
      }
    } else if (source2 === "openclaw") {
      const paths = (await files(source2, [join5(home, ".openclaw", "agents")], (n) => /\.jsonl(?:\.(?:deleted|reset)\..+)?$/.test(n) && !n.includes(".trajectory.jsonl"))).filter((p) => /[/\\]sessions[/\\]/.test(p));
      s.files = paths.length;
      for (const path of paths) {
        let session = basename3(path).split(".jsonl")[0];
        let model;
        await lines(path, s, (d) => {
          if (d.type === "session" && d.id)
            session = d.id;
          if (d.type === "model_change")
            model = d.modelId ?? d.model;
          retainHighest(out, openClawRecord(d, session, model));
        });
      }
    } else {
      for (const r of await scanAdditionalSource(source2, home, env, s))
        out.set(r.key, r);
    }
    const result = [...out.values()];
    s.records = result.length;
    s.tokens = result.reduce((n, r) => n + tokenSum(r), 0);
    s.elapsedMs = Math.round(performance.now() - started);
    for (const record2 of result)
      records.push(record2);
  }
  await Promise.all((options.sources ?? [...SOURCES]).map(source));
  return { records, stats };
}

// AppData/Local/Temp/tryai-build-single/entry.mjs
var DatabaseSync = null;
try {
  ;
  ({ DatabaseSync } = await import("node:sqlite"));
} catch {
  DatabaseSync = null;
}
var FAMILIES = [
  "openai",
  "anthropic",
  "gemini",
  "grok",
  "deepseek",
  "glm",
  "kimi",
  "muse",
  "domestic",
  "other"
];
var FAM_IDX = new Map(FAMILIES.map((f, i) => [f, i]));
var MAX_FILE_BYTES = 64 * 1024 * 1024;
var MAX_FILES = 2e4;
var MAX_DEPTH = 8;
var KNOWN_SOURCES = [
  ["codex", ".codex"],
  ["claude-code", ".claude", "projects"],
  ["antigravity", ".gemini", "antigravity"],
  ["gemini-cli", ".gemini"],
  ["grok", ".grok"],
  ["opencode", ".local", "share", "opencode"],
  ["opencode", ".opencode"],
  ["opencode", ".config", "opencode"],
  ["openclaw", ".openclaw"],
  ["deepseek-harness", ".deepseek"],
  ["cline", ".config", "Code", "User", "globalStorage", "saoudrizwan.claude-dev"],
  ["roo-code", ".config", "Code", "User", "globalStorage", "roocode.ropcode"],
  ["kilo-code", ".config", "Code", "User", "globalStorage", "kilocode.kilo-code"],
  ["kimi-cli", ".kimi"],
  ["kimi-cli", ".config", "kimi"],
  ["qwen-code", ".qwen"],
  ["codex", ".config", "codex"]
];
function classifyFamily(model) {
  const m = String(model || "").toLowerCase();
  if (m.includes("deepseek")) return "deepseek";
  if (m.includes("glm") || m.includes("chatglm") || m.includes("zhipu")) return "glm";
  if (m.includes("kimi") || m.includes("moonshot")) return "kimi";
  if (m.includes("muse")) return "muse";
  if (m.includes("claude")) return "anthropic";
  if (m.includes("gemini")) return "gemini";
  if (m.includes("grok")) return "grok";
  if (m.includes("gpt") || m.includes("chatgpt") || m.includes("codex") || m.includes("openai") || /(^|[^a-z0-9])o[134]([^a-z0-9]|$)/.test(m)) {
    return "openai";
  }
  if (m.includes("qwen") || m.includes("\u901A\u4E49") || m.includes("doubao") || m.includes("\u8C46\u5305") || m.includes("hunyuan") || m.includes("\u6DF7\u5143") || m.includes("ernie") || m.includes("\u6587\u5FC3") || m.includes("minimax") || m.includes("baichuan") || m.includes("\u767E\u5DDD") || m.includes("stepfun") || m.includes("\u9636\u8DC3") || m.includes("\u661F\u706B") || m.includes("spark")) {
    return "domestic";
  }
  return "other";
}
function sanitizeModel(name) {
  const raw = String(name || "").trim();
  if (!raw) return "unknown";
  const s = raw.slice(0, 120);
  if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(s) || /\b(?:\d{1,3}\.){3}\d{1,3}\b/.test(s) || /(?:[A-Za-z]:\\|\/Users\/|\/home\/)[^\s"'<>]*/i.test(s) || s.includes("/") || s.includes("\\")) {
    return "unknown";
  }
  return s || "unknown";
}
function num2(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}
function dayOfYearInTz(tsMs, tz) {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date(tsMs));
    const get = (t) => Number(parts.find((p) => p.type === t)?.value);
    const y = get("year");
    const mo = get("month");
    const d = get("day");
    if (!y || !mo || !d) return null;
    const doy = Math.round((Date.UTC(y, mo - 1, d) - Date.UTC(y, 0, 1)) / 864e5) + 1;
    return { year: y, month: mo, day: d, doy };
  } catch {
    return null;
  }
}
function parseTs(v) {
  if (typeof v === "number" && Number.isFinite(v) && v > 0) {
    return v < 1e11 ? v * 1e3 : v;
  }
  if (typeof v === "string") {
    const t = Date.parse(v);
    if (Number.isFinite(t)) return t;
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) return n < 1e11 ? n * 1e3 : n;
  }
  return null;
}
function extractBuckets(u) {
  if (!u || typeof u !== "object") return null;
  const input = num2(u.input ?? u.input_tokens ?? u.prompt_tokens ?? u.promptTokenCount);
  const output = num2(u.output ?? u.output_tokens ?? u.completion_tokens ?? u.completionTokenCount);
  const cacheRead = num2(
    u.cacheRead ?? u.cache_read ?? u.cache_read_input_tokens ?? u.cached_tokens ?? u.cacheReadInputTokens
  );
  const cacheWrite = num2(
    u.cacheWrite ?? u.cache_write ?? u.cache_creation_input_tokens ?? u.cacheWriteInputTokens
  );
  const total = num2(u.total ?? u.total_tokens ?? u.totalTokenCount ?? u.tokens);
  let inp = input;
  let out = output;
  let cr = cacheRead;
  let cw = cacheWrite;
  if (total > 0) {
    const known = inp + out + cr + cw;
    if (known === 0) {
      out = total;
    } else if (known < total) {
      out += total - known;
    }
  }
  const sum = inp + out + cr + cw;
  if (sum <= 0) return null;
  return { input: inp, cacheRead: cr, cacheWrite: cw, output: out, total: sum };
}
var USAGE_KEYS = [
  "usage",
  "token_count",
  "tokenCount",
  "tokens",
  "input_tokens",
  "token_usage",
  "usage_metadata",
  "llm_usage",
  "stats"
];
var MODEL_KEYS = ["model", "model_name", "modelName", "model_id", "modelId"];
var TS_KEYS = ["timestamp", "ts", "time", "created_at", "createdAt", "date", "datetime"];
function pickStr(obj, keys) {
  for (const k of keys) {
    const v = obj?.[k];
    if (typeof v === "string" && v.trim()) return v;
    if (typeof v === "number" && Number.isFinite(v)) return String(v);
  }
  return void 0;
}
function extractEvent(ev, fallbackModel) {
  if (!ev || typeof ev !== "object") return null;
  const tsMs = parseTs(
    pickStr(ev, TS_KEYS) ?? (typeof ev.timestamp === "number" ? ev.timestamp : void 0)
  );
  const modelRaw = pickStr(ev, MODEL_KEYS) ?? (typeof ev.model === "object" ? pickStr(ev.model, ["id", "name"]) : void 0) ?? fallbackModel;
  for (const key of USAGE_KEYS) {
    const u = ev[key];
    const buckets = extractBuckets(u);
    if (buckets) {
      return { tsMs, model: modelRaw ?? pickStr(u, MODEL_KEYS) ?? fallbackModel, buckets };
    }
  }
  const infoBuckets = ev.info && extractBuckets(ev.info.last_token_usage ?? ev.info.total_token_usage ?? ev.info.token_usage);
  if (infoBuckets) return { tsMs, model: modelRaw ?? fallbackModel, buckets: infoBuckets };
  const self = extractBuckets(ev);
  if (self) return { tsMs, model: modelRaw ?? fallbackModel, buckets: self };
  for (const nestKey of ["message", "response", "result", "payload", "data", "info"]) {
    const nest = ev[nestKey];
    if (nest && typeof nest === "object") {
      const inner = extractEvent(nest, modelRaw ?? fallbackModel);
      if (inner) return { tsMs: inner.tsMs ?? tsMs, model: inner.model ?? modelRaw ?? fallbackModel, buckets: inner.buckets };
    }
  }
  return null;
}
function normalizeUsageBuckets(t) {
  if (!t || typeof t !== "object") return null;
  const cache = t.cache && typeof t.cache === "object" ? t.cache : {};
  const input = num2(t.input ?? t.input_tokens ?? t.prompt_tokens);
  const cacheRead = num2(
    t.cacheRead ?? t.cache_read ?? t.cache_read_input_tokens ?? t.cached_tokens ?? cache.read
  );
  const cacheWrite = num2(
    t.cacheWrite ?? t.cache_write ?? t.cache_creation_input_tokens ?? cache.write
  );
  const output = num2(t.output ?? t.output_tokens ?? t.completion_tokens) + num2(t.reasoning ?? t.reasoning_tokens);
  const total = input + cacheRead + cacheWrite + output;
  if (total <= 0) return null;
  return { input, cacheRead, cacheWrite, output, total };
}
function scanOpencodeDb(dbFile, tz, year, visit, dbDays) {
  if (!DatabaseSync) return;
  let db;
  try {
    db = new DatabaseSync(dbFile, { readOnly: true });
  } catch {
    return;
  }
  try {
    const hasTable = db.prepare("SELECT 1 AS ok FROM sqlite_master WHERE type = 'table' AND name = 'session_message' LIMIT 1").get();
    if (!hasTable) return;
    const rows = db.prepare("SELECT time_created, data FROM session_message WHERE type = 'assistant'").all();
    for (const row of rows) {
      let payload;
      try {
        payload = JSON.parse(String(row.data));
      } catch {
        continue;
      }
      const buckets = normalizeUsageBuckets(payload?.tokens);
      if (!buckets) continue;
      const tsMs = parseTs(payload?.time?.created ?? row.time_created);
      if (tsMs == null) continue;
      const converted = dayOfYearInTz(tsMs, tz);
      if (converted && converted.year === year) {
        const key = `${converted.year}-${String(converted.month).padStart(2, "0")}-${String(converted.day).padStart(2, "0")}`;
        dbDays.add(key);
      }
      const m = payload?.model;
      const model = typeof m === "string" ? m : m?.id ?? m?.modelID ?? m?.name;
      visit({ tsMs, model, buckets }, "opencode");
    }
  } catch {
  } finally {
    try {
      db.close();
    } catch {
    }
  }
}
function scanUsageHistory(file, tz, year, visit, dbDays) {
  let data;
  try {
    data = JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return;
  }
  const days = data?.days;
  if (!days || typeof days !== "object") return;
  for (const [day, projects] of Object.entries(days)) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
    if (!m) continue;
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const d = Number(m[3]);
    if (y !== year || dbDays.has(day) || !projects || typeof projects !== "object") continue;
    const perModel = /* @__PURE__ */ new Map();
    const addTokens = (model, raw) => {
      const b = normalizeUsageBuckets(raw);
      if (!b) return;
      const cur = perModel.get(model);
      if (cur) {
        cur.input += b.input;
        cur.cacheRead += b.cacheRead;
        cur.cacheWrite += b.cacheWrite;
        cur.output += b.output;
        cur.total += b.total;
      } else {
        perModel.set(model, { ...b });
      }
    };
    for (const projectDay of Object.values(projects)) {
      for (const entry of projectDay?.models ?? []) {
        addTokens(entry?.modelID ?? entry?.model ?? "unknown", entry?.tokens);
      }
      addTokens("unknown", projectDay?.unattributed?.tokens);
    }
    if (perModel.size === 0) continue;
    const tsMs = Date.UTC(y, mo - 1, d, 12);
    const converted = dayOfYearInTz(tsMs, tz);
    if (!converted || converted.year !== year) continue;
    for (const [model, buckets] of perModel) {
      visit({ tsMs, model, buckets }, "opencode");
    }
  }
}
function walkDir(dir, depth, acc) {
  if (acc.files >= MAX_FILES || depth > MAX_DEPTH) return;
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (acc.files >= MAX_FILES) return;
    const p = join6(dir, e.name);
    if (e.isDirectory()) {
      if (e.name.startsWith(".") && depth > 0) continue;
      walkDir(p, depth + 1, acc);
    } else if (e.isFile()) {
      const ext = extname(e.name).toLowerCase();
      if (ext === ".jsonl" || ext === ".ndjson" || ext === ".json") {
        acc.files += 1;
        acc.list.push(p);
      }
    }
  }
}
function readJsonLines(file) {
  let text2;
  try {
    const st = statSync(file);
    if (st.size > MAX_FILE_BYTES || st.size === 0) return [];
    text2 = readFileSync(file, "utf8");
  } catch {
    return [];
  }
  const ext = extname(file).toLowerCase();
  if (ext === ".json") {
    try {
      const parsed = JSON.parse(text2);
      if (Array.isArray(parsed)) return parsed.filter((x) => x && typeof x === "object");
      if (parsed && typeof parsed === "object") return [parsed];
      return [];
    } catch {
      return [];
    }
  }
  const out = [];
  for (const line of text2.split(/\r?\n/)) {
    const t = line.trim();
    if (!t) continue;
    try {
      const parsed = JSON.parse(t);
      if (parsed && typeof parsed === "object") out.push(parsed);
    } catch {
    }
  }
  return out;
}
function parseArgs(argv) {
  const args = { year: (/* @__PURE__ */ new Date()).getFullYear(), tz: "Asia/Shanghai", out: null };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--year") args.year = Number(argv[++i]) || args.year;
    else if (a.startsWith("--year=")) args.year = Number(a.slice(7)) || args.year;
    else if (a === "--tz") args.tz = argv[++i] || args.tz;
    else if (a.startsWith("--tz=")) args.tz = a.slice(5) || args.tz;
    else if (a === "--out") args.out = argv[++i] || null;
    else if (a.startsWith("--out=")) args.out = a.slice(6) || null;
  }
  return args;
}
function scanBuiltin(home, tz, year, visitEvent) {
  let scannedFiles = 0;
  const seenDirs = /* @__PURE__ */ new Set();
  const scannedFileSet = /* @__PURE__ */ new Set();
  const opencodeDbDays = /* @__PURE__ */ new Set();
  const opencodeDbFile = join6(home, ".local", "share", "opencode", "opencode.db");
  scanOpencodeDb(opencodeDbFile, tz, year, visitEvent, opencodeDbDays);
  scanUsageHistory(
    join6(home, ".config", "openchamber", "usage-history.json"),
    tz,
    year,
    visitEvent,
    opencodeDbDays
  );
  for (const [name, ...rel] of KNOWN_SOURCES) {
    const root = join6(home, ...rel);
    if (seenDirs.has(root)) continue;
    seenDirs.add(root);
    let exists = false;
    try {
      exists = statSync(root).isDirectory();
    } catch {
      exists = false;
    }
    if (!exists) continue;
    const acc = { files: 0, list: [] };
    walkDir(root, 0, acc);
    for (const file of acc.list) {
      if (scannedFileSet.has(file)) continue;
      scannedFileSet.add(file);
      scannedFiles += 1;
      const events = readJsonLines(file);
      for (const ev of events) {
        const rec = extractEvent(ev, void 0);
        if (rec) visitEvent(rec, name);
      }
    }
  }
  const fallbackRoots = [".kimi", ".qwen", ".config/opencode"].map((r) => join6(home, r));
  for (const root of fallbackRoots) {
    if (seenDirs.has(root)) continue;
    seenDirs.add(root);
    let exists = false;
    try {
      exists = statSync(root).isDirectory();
    } catch {
      exists = false;
    }
    if (!exists) continue;
    const acc = { files: 0, list: [] };
    walkDir(root, 0, acc);
    for (const file of acc.list) {
      if (scannedFileSet.has(file)) continue;
      scannedFileSet.add(file);
      scannedFiles += 1;
      const events = readJsonLines(file);
      for (const ev of events) {
        const rec = extractEvent(ev, void 0);
        if (rec) visitEvent(rec, "local");
      }
    }
  }
  return scannedFiles;
}
async function main() {
  const args = parseArgs(process.argv.slice(2));
  const year = args.year;
  const tz = args.tz;
  const home = process.env.HOME || homedir2();
  const dailyMap = /* @__PURE__ */ new Map();
  const totals = { input: 0, cacheRead: 0, cacheWrite: 0, output: 0 };
  const modelAgg = /* @__PURE__ */ new Map();
  const monthAgg = /* @__PURE__ */ new Map();
  const sourcesHit = /* @__PURE__ */ new Set();
  let scannedFiles = 0;
  let usedEvents = 0;
  const ensureDay = (doy) => {
    let row = dailyMap.get(doy);
    if (!row) {
      row = new Array(10).fill(0);
      dailyMap.set(doy, row);
    }
    return row;
  };
  const visitEvent = (rec, sourceName) => {
    if (!rec || rec.tsMs == null) return;
    const converted = dayOfYearInTz(rec.tsMs, tz);
    if (!converted || converted.year !== year) return;
    const model = sanitizeModel(rec.model);
    const family = classifyFamily(model);
    const idx = FAM_IDX.get(family);
    if (idx === void 0) return;
    const b = rec.buckets;
    const row = ensureDay(converted.doy);
    row[idx] += b.total;
    totals.input += b.input;
    totals.cacheRead += b.cacheRead;
    totals.cacheWrite += b.cacheWrite;
    totals.output += b.output;
    const agg = modelAgg.get(model) ?? { tokens: 0, requests: 0, family };
    agg.tokens += b.total;
    agg.requests += 1;
    modelAgg.set(model, agg);
    let monthMap = monthAgg.get(converted.month);
    if (!monthMap) {
      monthMap = /* @__PURE__ */ new Map();
      monthAgg.set(converted.month, monthMap);
    }
    const mk = `${family}\0${model}`;
    monthMap.set(mk, (monthMap.get(mk) ?? 0) + b.total);
    usedEvents += 1;
    if (sourceName) sourcesHit.add(sourceName);
  };
  let engineStats = null;
  if (scan) {
    try {
      const scanned = await scan({ home, env: process.env });
      const engineDays = /* @__PURE__ */ new Set();
      for (const rec of scanned.records ?? []) {
        const b = {
          input: num2(rec.input),
          cacheRead: num2(rec.cacheRead),
          cacheWrite: num2(rec.cacheWrite),
          output: num2(rec.output)
        };
        b.total = b.input + b.cacheRead + b.cacheWrite + b.output;
        if (b.total <= 0) continue;
        const tsMs = parseTs(rec.timestamp);
        if (tsMs == null) continue;
        const converted = dayOfYearInTz(tsMs, tz);
        if (converted && converted.year === year) {
          engineDays.add(
            `${converted.year}-${String(converted.month).padStart(2, "0")}-${String(converted.day).padStart(2, "0")}`
          );
        }
        visitEvent({ tsMs, model: rec.model, buckets: b }, rec.source);
      }
      scanUsageHistory(
        join6(home, ".config", "openchamber", "usage-history.json"),
        tz,
        year,
        visitEvent,
        engineDays
      );
      engineStats = scanned.stats ?? {};
    } catch {
      dailyMap.clear();
      totals.input = 0;
      totals.cacheRead = 0;
      totals.cacheWrite = 0;
      totals.output = 0;
      modelAgg.clear();
      monthAgg.clear();
      sourcesHit.clear();
      usedEvents = 0;
      engineStats = null;
    }
  }
  if (!engineStats) {
    scannedFiles = scanBuiltin(home, tz, year, visitEvent);
  }
  const daily = [...dailyMap.entries()].sort((a, b) => a[0] - b[0]).map(([doy, buckets]) => [doy, ...buckets]);
  const families = {};
  for (const f of FAMILIES) families[f] = 0;
  for (const row of daily) {
    row.slice(1).forEach((v, i) => {
      families[FAMILIES[i]] += v;
    });
  }
  const totalsTokens = totals.input + totals.cacheRead + totals.cacheWrite + totals.output;
  const topModels = [...modelAgg.entries()].map(([model, agg]) => ({ model, family: agg.family, tokens: agg.tokens, requests: agg.requests })).sort((a, b) => b.tokens - a.tokens).slice(0, 20);
  const peakModel = topModels[0]?.model ?? "unknown";
  const denom = totals.input + totals.cacheRead;
  const cacheHitRate = denom > 0 ? totals.cacheRead / denom : 0;
  let recentHighlight;
  let bestMonth = 0;
  let bestMonthTokens = -1;
  for (const [month, mmap] of monthAgg) {
    const sum = [...mmap.values()].reduce((s, n) => s + n, 0);
    if (sum > bestMonthTokens) {
      bestMonthTokens = sum;
      bestMonth = month;
    }
  }
  if (bestMonth > 0 && bestMonthTokens > 0) {
    const mmap = monthAgg.get(bestMonth);
    let bestKey = null;
    let bestVal = -1;
    for (const [k, v] of mmap) {
      if (v > bestVal) {
        bestVal = v;
        bestKey = k;
      }
    }
    if (bestKey) {
      const [family, model] = bestKey.split("\0");
      recentHighlight = {
        month: bestMonth,
        family,
        model,
        modelShareOfMonth: bestMonthTokens > 0 ? bestVal / bestMonthTokens : 0
      };
    }
  }
  const today = dayOfYearInTz(Date.now(), tz);
  const asOf = today ? `${today.year}-${String(today.month).padStart(2, "0")}-${String(today.day).padStart(2, "0")}` : (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  // 公开签名密钥（须与前端 sign.ts WRAPPED_SIG_KEY 保持一致）：仅用于抬高门槛防随手改数，不具备防主动逆向能力。
  // families / recentHighlight / asOf / cacheHitRate 不入签，由前端交叉一致性校验与边界夹取兜底。
  const WRAPPED_SIG_KEY = "tryai-wrapped-v1-public-integrity-key-2026";
  const canonicalDaily = daily.map((row) => row.join(",")).join(";");
  const canonicalTokens = `${totals.input},${totals.cacheRead},${totals.cacheWrite},${totals.output}`;
  const canonicalModels = topModels.map((m) => `${m.model}:${m.tokens}`).join(";");
  const canonicalPayload = `v1|${year}|${canonicalDaily}|${canonicalTokens}|${canonicalModels}|${peakModel}`;
  const _sig = createHmac("sha256", WRAPPED_SIG_KEY).update(canonicalPayload).digest("hex");
  const result = {
    schema: "tryai-wrapped-v1",
    year,
    asOf,
    tz,
    sources: [...sourcesHit],
    modelsCount: modelAgg.size,
    agentsCount: sourcesHit.size,
    cacheHitRate,
    totals: {
      tokens: totalsTokens,
      input: totals.input,
      cacheRead: totals.cacheRead,
      cacheWrite: totals.cacheWrite,
      output: totals.output
    },
    families,
    peakModel,
    topModels,
    ...recentHighlight ? { recentHighlight } : {},
    daily,
    _sig
  };
  if (usedEvents === 0) {
    console.error("tryai-wrapped: \u672A\u5728\u672C\u673A\u65E5\u5FD7\u4E2D\u627E\u5230 " + year + " \u5E74\u7684\u53EF\u7528\u7528\u91CF\u6570\u636E\uFF08sources \u4E3A\u7A7A\u3001daily \u4E3A\u7A7A\uFF09\u3002");
  } else if (engineStats) {
    const engineFiles = Object.values(engineStats).reduce((n, s) => n + (Number(s?.files) || 0), 0);
    console.error(
      "tryai-wrapped: \u5185\u7F6E\u5F15\u64CE\u626B\u63CF " + engineFiles + " \u4E2A\u6587\u4EF6\uFF0C\u547D\u4E2D " + usedEvents + " \u6761\u7528\u91CF\u4E8B\u4EF6\uFF0C\u6765\u6E90\uFF1A" + [...sourcesHit].join(", ")
    );
  } else {
    console.error(
      "tryai-wrapped: \u626B\u63CF " + scannedFiles + " \u4E2A\u6587\u4EF6\uFF0C\u547D\u4E2D " + usedEvents + " \u6761\u7528\u91CF\u4E8B\u4EF6\uFF0C\u6765\u6E90\uFF1A" + [...sourcesHit].join(", ")
    );
  }
  const json = JSON.stringify(result, null, 2);
  process.stdout.write(json + "\n");
  if (args.out) {
    writeFileSync(args.out, json + "\n", "utf8");
    console.error("tryai-wrapped: \u5DF2\u5199\u5165 " + args.out);
  }
}
await main();
