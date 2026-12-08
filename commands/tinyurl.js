'use strict';

const axios = require("axios"),
  API_BASE = "https://api.princetechn.com/api/tools/tinyurl",
  API_KEY = "prince",
  TIMEOUT = 15000;
module["exports"] = async _0x3d235c => {
  const _0x4683cf = {
      'pLEET': function (_0x88bc82, _0x2e1f41) {
        return _0x88bc82 === _0x2e1f41;
      },
      'hkSJd': "none",
      'fIGFm': function (_0x594e7f, _0x2fd384) {
        return _0x594e7f == _0x2fd384;
      },
      'MFczW': function (_0xa40fb4, _0x4be340) {
        return _0xa40fb4(_0x4be340);
      },
      'vtlSf': function (_0x160ff4, _0x3861e0) {
        return _0x160ff4 + _0x3861e0;
      },
      'Idnmd': "\u274C Please provide a valid URL starting with `http://` or `https://`.",
      'KjctK': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      'dVTfv': "application/json, text/plain, */*",
      'aStUG': function (_0x2f5769, _0x2e8885) {
        return _0x2f5769(_0x2e8885);
      },
      'yGRUu': function (_0x38f104, _0x2afce4, _0x87e5ce) {
        return _0x38f104(_0x2afce4, _0x87e5ce);
      },
      'cczEO': function (_0x3b03a8, _0x546fe7) {
        return _0x3b03a8 + _0x546fe7;
      },
      'xvzQW': "API returned an unexpected response",
      'dGUDh': "[TINYURL]",
      'nvnqc': function (_0xdea05e, _0x451bbd) {
        return _0xdea05e(_0x451bbd);
      },
      'kuuAD': "ECONNABORTED",
      'EUxKr': "The API took too long to respond. Try again.",
      'hcjlI': function (_0x2820bd, _0x36ad4f) {
        return _0x2820bd === _0x36ad4f;
      },
      'sfAor': "Rate limit hit. Wait a moment.",
      'QcMkY': function (_0x48b2b1, _0xe49006) {
        return _0x48b2b1 >= _0xe49006;
      },
      'bANnj': "The shortening service is currently down.",
      'Jpbnv': function (_0x1dcba4, _0x15a3df) {
        return _0x1dcba4(_0x15a3df);
      }
    },
    {
      sock: _0x508f00,
      msg: _0x55ae43,
      jid: _0x17400b,
      args: _0x20d007,
      reply: _0x1f4a2a,
      react: _0x444e67,
      prefix: _0x93d895,
      command: _0x1d1adb
    } = _0x3d235c,
    _0x170eae = _0x4683cf["pLEET"](_0x93d895, _0x4683cf["hkSJd"]) || _0x4683cf["pLEET"](_0x93d895, '') || _0x4683cf["fIGFm"](_0x93d895, null) ? '' : _0x93d895,
    _0x574d66 = '' + _0x170eae + _0x1d1adb,
    _0x5b61a1 = _0x20d007["join"]('\x20')["trim"]();
  if (!_0x5b61a1) return _0x4683cf["MFczW"](_0x1f4a2a, _0x4683cf["vtlSf"](_0x4683cf["vtlSf"]("\uD83D\uDD17 *TinyURL Shortener*\n\n", "Usage: `" + _0x574d66 + " <url>`\n"), "Example: `" + _0x574d66 + " https://example.com/very/long/link`"));
  if (!/^https?:\/\/.+/i["test"](_0x5b61a1)) return _0x4683cf["MFczW"](_0x1f4a2a, _0x4683cf["Idnmd"]);
  await _0x4683cf["MFczW"](_0x444e67, '⏳');
  try {
    const {
      data: _0x994294
    } = await axios["get"](API_BASE, {
      'params': {
        'apikey': API_KEY,
        'url': _0x5b61a1
      },
      'timeout': TIMEOUT,
      'headers': {
        'User-Agent': _0x4683cf["KjctK"],
        'Accept': _0x4683cf["dVTfv"]
      }
    });
    if (_0x994294?.["success"] && _0x994294?.["result"]) return await _0x4683cf["aStUG"](_0x444e67, '✅'), _0x4683cf["yGRUu"](setTimeout, () => {
      _0x508f00["sendMessage"](_0x17400b, {
        'react': {
          'text': '',
          'key': _0x55ae43["key"]
        }
      })["catch"](() => {});
    }, 3000), _0x4683cf["aStUG"](_0x1f4a2a, _0x4683cf["cczEO"](_0x4683cf["cczEO"]("\uD83D\uDD17 *TinyURL Created*\n\n", "*Original:* " + _0x5b61a1 + '\x0a'), "*Shortened:* " + _0x994294["result"]));
    throw new Error(_0x994294?.["message"] || _0x4683cf["xvzQW"]);
  } catch (_0x326c63) {
    console["error"](_0x4683cf["dGUDh"], _0x326c63["message"]), await _0x4683cf["nvnqc"](_0x444e67, '❌');
    let _0x30a78d = _0x326c63["message"];
    if (_0x4683cf["pLEET"](_0x326c63["code"], _0x4683cf["kuuAD"])) _0x30a78d = _0x4683cf["EUxKr"];else {
      if (_0x4683cf["hcjlI"](_0x326c63["response"]?.["status"], 429)) _0x30a78d = _0x4683cf["sfAor"];else _0x4683cf["QcMkY"](_0x326c63["response"]?.["status"], 500) && (_0x30a78d = _0x4683cf["bANnj"]);
    }
    return _0x4683cf["Jpbnv"](_0x1f4a2a, "\u274C Failed to shorten URL.\n\n_" + _0x30a78d + '_');
  }
};
