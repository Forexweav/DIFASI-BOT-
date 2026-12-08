const {
    getWhitelist,
    addToWhitelist,
    removeFromWhitelist,
    clearWhitelist
  } = require("../lib/anticallhelper"),
  {
    resolveTarget
  } = require("../lib/resolveTarget");
module["exports"] = async _0x138347 => {
  const _0x786b98 = {
      'olZYu': function (_0x370f1f, _0x17df22) {
        return _0x370f1f(_0x17df22);
      },
      'HVOIP': "\u274C *ACCESS DENIED*",
      'TfErI': function (_0x55f2d4, _0x25db33) {
        return _0x55f2d4 === _0x25db33;
      },
      'tktsP': "list",
      'UZyHi': function (_0x18e599, _0x2d14c7) {
        return _0x18e599 === _0x2d14c7;
      },
      'JRitq': "show",
      'JfLju': function (_0x26aa48) {
        return _0x26aa48();
      },
      'OmyNT': "\u26AA *WHITELIST*\n_Empty._",
      'DqIHn': function (_0x145ff6, _0x2504b0) {
        return _0x145ff6(_0x2504b0);
      },
      'ODJSu': "clear",
      'bNhst': function (_0x1e7038, _0x522e42) {
        return _0x1e7038 === _0x522e42;
      },
      'HxsVU': "reset",
      'fHFYE': "\u2705 Whitelist cleared.",
      'NjnBy': "\u274C Failed.",
      'NhYCQ': function (_0x3521c1, _0x2712e4) {
        return _0x3521c1 === _0x2712e4;
      },
      'kjlbR': "add",
      'nvVTk': function (_0x44aa3c, _0xac686) {
        return _0x44aa3c === _0xac686;
      },
      'omCGl': function (_0x35cc64, _0x507859, _0x4f6c0f, _0x3ef2ca, _0x168b49, _0x3f68ed) {
        return _0x35cc64(_0x507859, _0x4f6c0f, _0x3ef2ca, _0x168b49, _0x3f68ed);
      },
      'ByFEO': function (_0x486190, _0xca1c4c) {
        return _0x486190(_0xca1c4c);
      },
      'NCkTh': "\u274C Could not resolve target.\nReply to a message or type a number.",
      'ywktT': "@lid",
      'klxuV': function (_0x10ad84, _0x121e8c) {
        return _0x10ad84 === _0x121e8c;
      },
      'bNdMd': "remove",
      'epQfZ': function (_0x353929, _0x37f48c) {
        return _0x353929 === _0x37f48c;
      },
      'onIOs': "del",
      'yoMsC': function (_0x28dc9f, _0x5cf416) {
        return _0x28dc9f(_0x5cf416);
      },
      'unlTF': "\u274C Could not resolve target.",
      'dCkAs': function (_0x388171, _0x46effd) {
        return _0x388171(_0x46effd);
      },
      'rcfpZ': function (_0x283855, _0x5ae4c2) {
        return _0x283855(_0x5ae4c2);
      },
      'MqNsm': function (_0x204be6, _0x337fea) {
        return _0x204be6(_0x337fea);
      },
      'gUFWP': function (_0x3f2dc9, _0x1a9307) {
        return _0x3f2dc9 + _0x1a9307;
      },
      'TAZkS': function (_0xeae66c, _0x10a6f6) {
        return _0xeae66c + _0x10a6f6;
      },
      'GwDuF': "\u274C *WHITELIST*\n",
      'JuBTf': "\u2022 *.anticall whitelist add 256...*\n",
      'npUSq': "\u2022 *.anticall whitelist remove 256...*\n",
      'luqCq': "\u2022 *.anticall whitelist list*\n",
      'cSnVH': "\u2022 *.anticall whitelist clear*"
    },
    {
      reply: _0x1b7382,
      args: _0x29341e,
      isSudo: _0x21f202,
      sock: _0x4321bf,
      msg: _0x4239d5,
      jid: _0x39bdbe,
      quoted: _0x3aee18
    } = _0x138347;
  if (!_0x21f202) return _0x786b98["olZYu"](_0x1b7382, _0x786b98["HVOIP"]);
  const _0x44e6b5 = (_0x29341e[0] || '')["toLowerCase"]();
  if (_0x786b98["TfErI"](_0x44e6b5, _0x786b98["tktsP"]) || _0x786b98["UZyHi"](_0x44e6b5, _0x786b98["JRitq"])) {
    const _0xb73f7c = _0x786b98["JfLju"](getWhitelist);
    if (!_0xb73f7c["length"]) return _0x786b98["olZYu"](_0x1b7382, _0x786b98["OmyNT"]);
    const _0x222481 = _0xb73f7c["map"]((_0x10bd61, _0x1f62b0) => _0x1f62b0 + 1 + '.\x20' + _0x10bd61["display"] + (_0x10bd61["lid"] ? "  (lid " + _0x10bd61["lid"] + ')' : ''))["join"]('\x0a');
    return _0x786b98["DqIHn"](_0x1b7382, "\u26AA *WHITELIST* (" + _0xb73f7c["length"] + ")\n\n" + _0x222481);
  }
  if (_0x786b98["UZyHi"](_0x44e6b5, _0x786b98["ODJSu"]) || _0x786b98["bNhst"](_0x44e6b5, _0x786b98["HxsVU"])) return _0x786b98["DqIHn"](_0x1b7382, _0x786b98["JfLju"](clearWhitelist) ? _0x786b98["fHFYE"] : _0x786b98["NjnBy"]);
  if (_0x786b98["NhYCQ"](_0x44e6b5, _0x786b98["kjlbR"]) || _0x786b98["nvVTk"](_0x44e6b5, 'a')) {
    const _0x499857 = await _0x786b98["omCGl"](resolveTarget, _0x29341e["slice"](1), _0x3aee18, _0x4239d5, _0x4321bf, _0x39bdbe);
    if (!_0x499857["num"] && !_0x499857["jid"]) return _0x786b98["ByFEO"](_0x1b7382, _0x786b98["NCkTh"]);
    const _0x3aadb2 = (_0x499857["jid"] || '')["endsWith"](_0x786b98["ywktT"]),
      _0x494b5b = {
        'num': _0x499857["num"] || null,
        'lid': _0x3aadb2 ? _0x499857["jid"]["split"]('@')[0]["replace"](/[^0-9]/g, '') : null,
        'display': _0x499857["num"] || (_0x499857["jid"] ? _0x499857["jid"]["split"]('@')[0] : null)
      },
      _0x1717cc = _0x786b98["DqIHn"](addToWhitelist, _0x494b5b);
    if (!_0x1717cc['ok']) return _0x786b98["DqIHn"](_0x1b7382, '❌\x20' + _0x1717cc["error"]);
    return _0x786b98["olZYu"](_0x1b7382, "\u2705 Added *" + _0x494b5b["display"] + "* to whitelist.");
  }
  if (_0x786b98["klxuV"](_0x44e6b5, _0x786b98["bNdMd"]) || _0x786b98["bNhst"](_0x44e6b5, 'rm') || _0x786b98["epQfZ"](_0x44e6b5, _0x786b98["onIOs"])) {
    const _0x15ae29 = await _0x786b98["omCGl"](resolveTarget, _0x29341e["slice"](1), _0x3aee18, _0x4239d5, _0x4321bf, _0x39bdbe);
    if (!_0x15ae29["num"] && !_0x15ae29["jid"]) return _0x786b98["yoMsC"](_0x1b7382, _0x786b98["unlTF"]);
    const _0x2c89d0 = (_0x15ae29["jid"] || '')["endsWith"](_0x786b98["ywktT"]),
      _0xe78c26 = {
        'num': _0x15ae29["num"] || null,
        'lid': _0x2c89d0 ? _0x15ae29["jid"]["split"]('@')[0]["replace"](/[^0-9]/g, '') : null
      },
      _0x30582e = _0x786b98["dCkAs"](removeFromWhitelist, _0xe78c26);
    if (!_0x30582e['ok']) return _0x786b98["yoMsC"](_0x1b7382, '❌\x20' + _0x30582e["error"]);
    return _0x786b98["rcfpZ"](_0x1b7382, "\u2705 Removed from whitelist.");
  }
  return _0x786b98["MqNsm"](_0x1b7382, _0x786b98["gUFWP"](_0x786b98["TAZkS"](_0x786b98["TAZkS"](_0x786b98["gUFWP"](_0x786b98["GwDuF"], _0x786b98["JuBTf"]), _0x786b98["npUSq"]), _0x786b98["luqCq"]), _0x786b98["cSnVH"]));
};
