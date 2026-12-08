'use strict';

const fs = require('fs'),
  os = require('os'),
  path = require("path"),
  {
    exec
  } = require("child_process"),
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys");
module["exports"] = async _0x3e9a7d => {
  const _0x3bc793 = {
      'IyHUg': function (_0x15fe09, _0x3c10f1) {
        return _0x15fe09(_0x3c10f1);
      },
      'vkohQ': function (_0x6938b0) {
        return _0x6938b0();
      },
      'nOZOM': function (_0x34eae8, _0x4c4bc1, _0x296a57) {
        return _0x34eae8(_0x4c4bc1, _0x296a57);
      },
      'nbnwN': function (_0x37052b, _0x4243f2) {
        return _0x37052b(_0x4243f2);
      },
      'QzUIf': "\u274C Please reply to a PDF document.",
      'xuRzh': "pdf",
      'cHpac': "\u274C The quoted file is not a PDF.",
      'piWdU': function (_0x2d1d4e, _0x346fb8) {
        return _0x2d1d4e(_0x346fb8);
      },
      'yTlkn': function (_0x1ede3a, _0x3a2545, _0x1a50d7, _0x213a15, _0x545790) {
        return _0x1ede3a(_0x3a2545, _0x1a50d7, _0x213a15, _0x545790);
      },
      'zimOY': "buffer",
      'MvBzd': "Output image not found",
      'LVBuw': "\uD83D\uDDBC\uFE0F *Page 1 of your PDF.*",
      'cjPTk': function (_0x13eabe, _0x2a7ccf) {
        return _0x13eabe(_0x2a7ccf);
      },
      'JgHwG': "[PDF2IMAGE]",
      'pmkdq': function (_0x44f965, _0x4081f5) {
        return _0x44f965(_0x4081f5);
      },
      'kWqWC': "not found",
      'FqDVo': "is not recognized",
      'SMlkJ': function (_0x77f802, _0x4a3aee) {
        return _0x77f802(_0x4a3aee);
      },
      'bGMlD': "\u274C System tool `pdftoppm` is missing.\nHost needs to install: `sudo apt install poppler-utils`",
      'HWTMH': function (_0x369961, _0x537ed2) {
        return _0x369961(_0x537ed2);
      },
      'zKjlr': "\u274C Failed to convert PDF to image."
    },
    {
      sock: _0x387330,
      msg: _0x16d99c,
      jid: _0x3f3cbf,
      quoted: _0x1ded12,
      reply: _0x3d6cf9,
      react: _0x136ea3
    } = _0x3e9a7d;
  if (!_0x1ded12 || !_0x1ded12["message"]?.["documentMessage"]) return _0x3bc793["nbnwN"](_0x3d6cf9, _0x3bc793["QzUIf"]);
  const _0x226080 = _0x1ded12["message"]["documentMessage"]["mimetype"] || '';
  if (!_0x226080["includes"](_0x3bc793["xuRzh"])) return _0x3bc793["IyHUg"](_0x3d6cf9, _0x3bc793["cHpac"]);
  await _0x3bc793["piWdU"](_0x136ea3, '⏳');
  const _0x331183 = path["join"](os["tmpdir"](), "doc_" + Date["now"]() + ".pdf"),
    _0xb3a2eb = path["join"](os["tmpdir"](), "img_" + Date["now"]());
  try {
    const _0x5b1728 = await _0x3bc793["yTlkn"](downloadMediaMessage, _0x1ded12, _0x3bc793["zimOY"], {}, {
      'logger': console
    });
    fs["writeFileSync"](_0x331183, _0x5b1728), await new Promise((_0xcf10e5, _0x1bcecd) => {
      _0x3bc793["nOZOM"](exec, "pdftoppm -png -r 150 -f 1 -l 1 \"" + _0x331183 + "\" \"" + _0xb3a2eb + '\x22', _0x1889b8 => {
        if (_0x1889b8) return _0x3bc793["IyHUg"](_0x1bcecd, _0x1889b8);
        _0x3bc793["vkohQ"](_0xcf10e5);
      });
    });
    let _0x1dad0f = _0xb3a2eb + "-1.png";
    if (!fs["existsSync"](_0x1dad0f)) _0x1dad0f = _0xb3a2eb + "-01.png";
    if (!fs["existsSync"](_0x1dad0f)) throw new Error(_0x3bc793["MvBzd"]);
    const _0x183852 = fs["readFileSync"](_0x1dad0f);
    await _0x387330["sendMessage"](_0x3f3cbf, {
      'image': _0x183852,
      'caption': _0x3bc793["LVBuw"]
    }, {
      'quoted': _0x16d99c
    }), await _0x3bc793["cjPTk"](_0x136ea3, '✅');
  } catch (_0x4c0548) {
    console["error"](_0x3bc793["JgHwG"], _0x4c0548["message"]), await _0x3bc793["pmkdq"](_0x136ea3, '❌');
    if (_0x4c0548["message"]["includes"](_0x3bc793["kWqWC"]) || _0x4c0548["message"]["includes"](_0x3bc793["FqDVo"])) return _0x3bc793["SMlkJ"](_0x3d6cf9, _0x3bc793["bGMlD"]);
    return _0x3bc793["HWTMH"](_0x3d6cf9, _0x3bc793["zKjlr"]);
  } finally {
    try {
      if (fs["existsSync"](_0x331183)) fs["unlinkSync"](_0x331183);
    } catch (_0x6a08c2) {}
    try {
      if (fs["existsSync"](_0xb3a2eb + "-1.png")) fs["unlinkSync"](_0xb3a2eb + "-1.png");
    } catch (_0x5f1706) {}
    try {
      if (fs["existsSync"](_0xb3a2eb + "-01.png")) fs["unlinkSync"](_0xb3a2eb + "-01.png");
    } catch (_0x502cba) {}
  }
};
