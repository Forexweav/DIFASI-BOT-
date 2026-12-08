const {
    getGSudoEntries
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x1a7df6 => {
  const _0x559d37 = {
      'UrszN': function (_0x5e068b, _0x4cc5bd) {
        return _0x5e068b + _0x4cc5bd;
      },
      'nvBwU': function (_0x1d59b4, _0x2d6ae1) {
        return _0x1d59b4 && _0x2d6ae1;
      },
      'nERWo': "\u274C *Owner and sudo only*",
      'qXZdp': function (_0x2070f6) {
        return _0x2070f6();
      },
      'jxZnN': "No group sudo users set"
    },
    {
      sock: _0x37fb71,
      jid: _0x529674,
      msg: _0x5ccc90,
      isOwner: _0x1404b7,
      isSudo: _0xda5605
    } = _0x1a7df6;
  if (_0x559d37["nvBwU"](!_0x1404b7, !_0xda5605)) return _0x37fb71["sendMessage"](_0x529674, {
    'text': _0x559d37["nERWo"]
  }, {
    'quoted': _0x5ccc90
  });
  const _0x5e0ab5 = _0x559d37["qXZdp"](getGSudoEntries)["filter"](_0x2ffa60 => _0x2ffa60["num"] !== DEV);
  if (!_0x5e0ab5["length"]) return _0x37fb71["sendMessage"](_0x529674, {
    'text': _0x559d37["jxZnN"]
  }, {
    'quoted': _0x5ccc90
  });
  const _0x32d848 = [],
    _0x2e995c = _0x5e0ab5["map"]((_0x520794, _0x513228) => {
      const _0xbe863f = _0x520794["aliases"]?.["find"](_0x1911dc => _0x1911dc["endsWith"]("@lid")) || _0x520794["aliases"]?.["find"](_0x382169 => _0x382169["endsWith"]("@s.whatsapp.net")) || _0x520794["aliases"]?.[0] || _0x520794["num"] + "@s.whatsapp.net";
      return _0x32d848["push"](_0xbe863f), _0x559d37["UrszN"](_0x513228, 1) + ". @" + _0x520794["num"];
    });
  return _0x37fb71["sendMessage"](_0x529674, {
    'text': _0x2e995c["join"]('\x0a'),
    'mentions': _0x32d848
  }, {
    'quoted': _0x5ccc90
  });
};
