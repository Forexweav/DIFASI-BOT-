const {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  fs = require('fs'),
  path = require("path"),
  crypto = require("crypto"),
  STICKER_DIR = "./assets/stickers";
if (!fs["existsSync"](STICKER_DIR)) fs["mkdirSync"](STICKER_DIR, {
  'recursive': !![]
});
const HASH_FILE = "./assets/sticker_hashes.json";
let savedHashes = new Set();
fs["existsSync"](HASH_FILE) && (savedHashes = new Set(JSON["parse"](fs["readFileSync"](HASH_FILE))));
module["exports"] = async _0x4290ef => {
  const _0x2c5271 = {
      'oqctU': function (_0x4ff4e2, _0x40e0ee) {
        return _0x4ff4e2(_0x40e0ee);
      },
      'bdQZG': "\u274C Reply to a sticker to save it!\n_Usage: .ss (reply to sticker)_",
      'TLlGv': "sha256",
      'LtHsj': "hex",
      'KmjZl': function (_0x59f976, _0x427fb6) {
        return _0x59f976(_0x427fb6);
      },
      'WFefS': function (_0x22ce99, _0x33c35e) {
        return _0x22ce99 + _0x33c35e;
      },
      'LwPWg': "\u274C Failed to save: "
    },
    {
      sock: _0x524ea0,
      msg: _0x3b32e1,
      jid: _0x1de079,
      quoted: _0x3b9e4b,
      reply: _0x47b320
    } = _0x4290ef;
  if (!_0x3b9e4b?.["message"]?.["stickerMessage"]) return _0x2c5271["oqctU"](_0x47b320, _0x2c5271["bdQZG"]);
  try {
    const _0x1aacf4 = _0x3b9e4b["message"]["stickerMessage"],
      _0x5b40ae = await _0x2c5271["oqctU"](downloadSticker, _0x1aacf4),
      _0x392688 = crypto["createHash"](_0x2c5271["TLlGv"])["update"](_0x5b40ae)["digest"](_0x2c5271["LtHsj"]);
    if (savedHashes["has"](_0x392688)) return _0x2c5271["KmjZl"](_0x47b320, "\u26A0\uFE0F Duplicate!\nAlready saved this sticker.");
    const _0x5f4d8e = "STK-" + Date["now"]() + ".webp",
      _0x26e013 = path["join"](STICKER_DIR, _0x5f4d8e);
    fs["writeFileSync"](_0x26e013, _0x5b40ae), savedHashes["add"](_0x392688), fs["writeFileSync"](HASH_FILE, JSON["stringify"]([...savedHashes])), await _0x2c5271["KmjZl"](_0x47b320, "\u2705 Saved to assets/stickers/\n\uD83D\uDCC1 " + _0x5f4d8e + "\n\uD83D\uDCCA Total: " + savedHashes["size"] + " stickers");
  } catch (_0x58e107) {
    await _0x2c5271["KmjZl"](_0x47b320, _0x2c5271["WFefS"](_0x2c5271["LwPWg"], _0x58e107["message"]));
  }
};
async function downloadSticker(_0x56236d) {
  const _0x205b5d = {
      'YiqGT': function (_0x56396b, _0x5b04d0, _0x358634) {
        return _0x56396b(_0x5b04d0, _0x358634);
      },
      'AqhGi': "sticker"
    },
    _0x25d7c8 = await _0x205b5d["YiqGT"](downloadContentFromMessage, _0x56236d, _0x205b5d["AqhGi"]);
  let _0x5601ce = Buffer["from"]([]);
  for await (const _0x5d81d2 of _0x25d7c8) _0x5601ce = Buffer["concat"]([_0x5601ce, _0x5d81d2]);
  return _0x5601ce;
}
