'use strict';

const gis = require("g-i-s");
module["exports"] = async _0x461022 => {
  const _0x1f4cdc = {
      'NOZVt': function (_0x16e031, _0x26d8b2) {
        return _0x16e031(_0x26d8b2);
      },
      'vKMNL': "\u274C Failed to download the image.",
      'UDlWM': function (_0xd276d5, _0x21fe0d) {
        return _0xd276d5 || _0x21fe0d;
      },
      'nMDUr': function (_0x37fed7, _0x3ea865) {
        return _0x37fed7 === _0x3ea865;
      },
      'iSWlK': function (_0x53d7ef, _0x2884fc) {
        return _0x53d7ef(_0x2884fc);
      },
      'gEwkS': "\u274C No images found for that search.",
      'FwPJb': function (_0x3cba9c, _0x2f07b3) {
        return _0x3cba9c === _0x2f07b3;
      },
      'XnrtA': "none",
      'cnaVd': function (_0x678caf, _0x1dec58) {
        return _0x678caf == _0x1dec58;
      },
      'rUrlW': function (_0x17f858, _0x2c4cbe) {
        return _0x17f858(_0x2c4cbe);
      },
      'WjVhq': function (_0x4ee72b, _0x4b0dcb, _0x8bbfae) {
        return _0x4ee72b(_0x4b0dcb, _0x8bbfae);
      }
    },
    {
      sock: _0x8adcc3,
      msg: _0x14020e,
      jid: _0x197762,
      args: _0xb31345,
      reply: _0xae9b1b,
      react: _0x3e096a,
      prefix: _0x337d73,
      command: _0x11fcc6
    } = _0x461022,
    _0x5548c6 = _0x1f4cdc["FwPJb"](_0x337d73, _0x1f4cdc["XnrtA"]) || _0x1f4cdc["nMDUr"](_0x337d73, '') || _0x1f4cdc["cnaVd"](_0x337d73, null) ? '' : _0x337d73,
    _0x5b1fb5 = '' + _0x5548c6 + _0x11fcc6,
    _0x2bfda6 = _0xb31345["join"]('\x20');
  if (!_0x2bfda6) return _0x1f4cdc["rUrlW"](_0xae9b1b, "\uD83D\uDDBC\uFE0F *Image Search*\n\nUsage: `" + _0x5b1fb5 + " <query>`");
  await _0x1f4cdc["iSWlK"](_0x3e096a, '🔍'), _0x1f4cdc["WjVhq"](gis, _0x2bfda6, (_0x4d64e1, _0x867a9e) => {
    const _0x536ecc = {
      'bURRV': function (_0x229a17, _0xc8947b) {
        return _0x1f4cdc["NOZVt"](_0x229a17, _0xc8947b);
      },
      'LjIvb': function (_0x292cd1, _0x48618f) {
        return _0x1f4cdc["NOZVt"](_0x292cd1, _0x48618f);
      },
      'SeDGG': _0x1f4cdc["vKMNL"]
    };
    if (_0x1f4cdc["UDlWM"](_0x4d64e1, !_0x867a9e) || _0x1f4cdc["nMDUr"](_0x867a9e["length"], 0)) return _0x1f4cdc["NOZVt"](_0x3e096a, '❌'), _0x1f4cdc["iSWlK"](_0xae9b1b, _0x1f4cdc["gEwkS"]);
    const _0x34c273 = _0x867a9e[0]["url"],
      _0x1f6669 = _0x867a9e[0]["width"],
      _0x56822f = _0x867a9e[0]["height"];
    _0x8adcc3["sendMessage"](_0x197762, {
      'image': {
        'url': _0x34c273
      },
      'caption': "\uD83D\uDDBC\uFE0F *Result for:* " + _0x2bfda6 + "\n\uD83D\uDCD0 *Size:* " + _0x1f6669 + 'x' + _0x56822f
    }, {
      'quoted': _0x14020e
    })["then"](() => _0x3e096a('✅'))["catch"](() => {
      _0x536ecc["bURRV"](_0x3e096a, '❌'), _0x536ecc["LjIvb"](_0xae9b1b, _0x536ecc["SeDGG"]);
    });
  });
};
