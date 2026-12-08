'use strict';

const fs = require('fs'),
  path = require("path"),
  CANDIDATES = ["node_modules/@whiskeysockets/baileys/lib/Utils/messages.js", "node_modules/@whiskeysockets/baileys/lib/Utils/messages.cjs"];
function findFile() {
  for (const _0x291c2f of CANDIDATES) {
    const _0x56e24a = path["join"](process["cwd"](), _0x291c2f);
    if (fs["existsSync"](_0x56e24a)) return _0x56e24a;
  }
  return null;
}
function isPatched(_0xf6b527) {
  return /getFutureProofMessage\(message\)\s*\{\s*if \(message\?\.groupStatusMessageV2\)/["test"](_0xf6b527);
}
function apply() {
  const _0x54e4f8 = {
    'KajMm': "@whiskeysockets/baileys",
    'BTWgB': function (_0x5232f8, _0x1efc30) {
      return _0x5232f8 + _0x1efc30;
    },
    'poilS': "[patch-baileys] Baileys was loaded before the patch ran.\n",
    'XLdBJ': "Add `require('./functions/patch-baileys')()` as the FIRST Baileys-touching line in index.js.",
    'qEMAj': "[patch-baileys]",
    'AjSSN': function (_0x14e9a8, _0x1ee530) {
      return _0x14e9a8 === _0x1ee530;
    },
    'LHImH': "MODULE_NOT_FOUND",
    'udDwc': function (_0x177108) {
      return _0x177108();
    },
    'hxGdh': "[patch-baileys] messages.js not found \u2014 skipping",
    'LHgfE': "utf8",
    'AtpNJ': function (_0x438e18, _0x170649) {
      return _0x438e18(_0x170649);
    },
    'tgthY': "[patch-baileys] already patched \u2705",
    'GmIrF': "[patch-baileys] pattern not found \u2014 Baileys version changed, patch skipped",
    'BvvVO': "[patch-baileys] patched \u2705"
  };
  try {
    if (require["cache"][require["resolve"](_0x54e4f8["KajMm"])]) throw new Error(_0x54e4f8["BTWgB"](_0x54e4f8["poilS"], _0x54e4f8["XLdBJ"]));
  } catch (_0x445361) {
    if (_0x445361["message"]["startsWith"](_0x54e4f8["qEMAj"])) throw _0x445361;
    if (_0x54e4f8["AjSSN"](_0x445361["code"], _0x54e4f8["LHImH"])) return;
  }
  const _0x1a3dc6 = _0x54e4f8["udDwc"](findFile);
  if (!_0x1a3dc6) return console["warn"](_0x54e4f8["hxGdh"]);
  let _0x2646df = fs["readFileSync"](_0x1a3dc6, _0x54e4f8["LHgfE"]);
  if (_0x54e4f8["AtpNJ"](isPatched, _0x2646df)) return console["log"](_0x54e4f8["tgthY"]);
  const _0x51daa3 = /function getFutureProofMessage\(message\) \{/;
  if (!_0x51daa3["test"](_0x2646df)) return console["warn"](_0x54e4f8["GmIrF"]);
  _0x2646df = _0x2646df["replace"](_0x51daa3, "function getFutureProofMessage(message) {\n    if (message?.groupStatusMessageV2) return message.groupStatusMessageV2;"), fs["writeFileSync"](_0x1a3dc6, _0x2646df), console["log"](_0x54e4f8["BvvVO"]);
}
apply(), module["exports"] = apply;
