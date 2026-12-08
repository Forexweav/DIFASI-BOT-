'use strict';

const {
  getLinkPreview
} = require("link-preview-js");
module["exports"] = async _0x4ead3c => {
  const _0x30ad82 = {
      'fBvEq': function (_0x5a9525, _0x453559) {
        return _0x5a9525 === _0x453559;
      },
      'jIbny': "none",
      'zCwYO': function (_0x24f74c, _0x36dbcc) {
        return _0x24f74c == _0x36dbcc;
      },
      'iiXSb': "http",
      'siICn': function (_0x403148, _0x555203) {
        return _0x403148(_0x555203);
      },
      'uLeJk': function (_0x715f42, _0x3219e4) {
        return _0x715f42(_0x3219e4);
      },
      'DtsDy': function (_0x5de8f3, _0x601bb8, _0xe1661c) {
        return _0x5de8f3(_0x601bb8, _0xe1661c);
      },
      'CSvCF': "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      'nucgI': function (_0x46c489, _0x9b6442) {
        return _0x46c489 > _0x9b6442;
      },
      'OdPJQ': "...",
      'EWsFr': function (_0x4b3732, _0x217c46) {
        return _0x4b3732(_0x217c46);
      },
      'VRJAQ': "[URLINFO]",
      'qFYcs': function (_0x1c3c8d, _0x393bb5) {
        return _0x1c3c8d(_0x393bb5);
      },
      'fzDuE': function (_0x5808c2, _0x5cb517) {
        return _0x5808c2(_0x5cb517);
      },
      'CjGNd': "\u274C Could not fetch info for that link. It might be blocked or invalid."
    },
    {
      args: _0x557b9f,
      reply: _0x43f3c7,
      react: _0x2a253d,
      prefix: _0xddab58,
      command: _0x14aed2,
      sock: _0x16da1e,
      jid: _0x1859c2,
      msg: _0x52c3d0
    } = _0x4ead3c,
    _0x18bd88 = _0x30ad82["fBvEq"](_0xddab58, _0x30ad82["jIbny"]) || _0x30ad82["fBvEq"](_0xddab58, '') || _0x30ad82["zCwYO"](_0xddab58, null) ? '' : _0xddab58,
    _0x4932d8 = '' + _0x18bd88 + _0x14aed2,
    _0x85970 = _0x557b9f[0];
  if (!_0x85970 || !_0x85970["startsWith"](_0x30ad82["iiXSb"])) return _0x30ad82["siICn"](_0x43f3c7, "\uD83D\uDD17 *URL Info*\n\nUsage: `" + _0x4932d8 + " <url>`\nExample: `" + _0x4932d8 + " https://github.com`");
  await _0x30ad82["uLeJk"](_0x2a253d, '🌐');
  try {
    const _0x56683a = await _0x30ad82["DtsDy"](getLinkPreview, _0x85970, {
      'timeout': 0x2710,
      'headers': {
        'user-agent': _0x30ad82["CSvCF"]
      }
    });
    let _0x5c7a99 = "\uD83D\uDD17 *Link Preview*\n\n";
    if (_0x56683a["title"]) _0x5c7a99 += "\uD83D\uDCCC *Title:* " + _0x56683a["title"] + '\x0a';
    if (_0x56683a["siteName"]) _0x5c7a99 += "\uD83C\uDF10 *Site:* " + _0x56683a["siteName"] + '\x0a';
    if (_0x56683a["description"]) _0x5c7a99 += "\uD83D\uDCDD *Description:* " + _0x56683a["description"]["slice"](0, 200) + (_0x30ad82["nucgI"](_0x56683a["description"]["length"], 200) ? _0x30ad82["OdPJQ"] : '') + '\x0a';
    if (_0x56683a["url"]) _0x5c7a99 += "\uD83D\uDD17 *URL:* " + _0x56683a["url"] + '\x0a';
    if (_0x56683a["images"] && _0x30ad82["nucgI"](_0x56683a["images"]["length"], 0)) try {
      await _0x16da1e["sendMessage"](_0x1859c2, {
        'image': {
          'url': _0x56683a["images"][0]
        },
        'caption': _0x5c7a99
      }, {
        'quoted': _0x52c3d0
      });
    } catch (_0x1fdf06) {
      await _0x16da1e["sendMessage"](_0x1859c2, {
        'text': _0x5c7a99
      }, {
        'quoted': _0x52c3d0
      });
    } else await _0x16da1e["sendMessage"](_0x1859c2, {
      'text': _0x5c7a99
    }, {
      'quoted': _0x52c3d0
    });
    await _0x30ad82["EWsFr"](_0x2a253d, '✅');
  } catch (_0x2d1095) {
    return console["error"](_0x30ad82["VRJAQ"], _0x2d1095["message"]), await _0x30ad82["qFYcs"](_0x2a253d, '❌'), _0x30ad82["fzDuE"](_0x43f3c7, _0x30ad82["CjGNd"]);
  }
};
