const config = require("../config"),
  {
    loadDb
  } = require("../lib/emojiCommand");
module["exports"] = async _0x51e9a7 => {
  const _0x2bbcc9 = {
      'vWhzS': function (_0x3cb4d2, _0x489073) {
        return _0x3cb4d2(_0x489073);
      },
      'IfUhm': "\u274C Only sudo/owner can use this command!",
      'LdCYy': function (_0x8c26c3, _0x52e1ee) {
        return _0x8c26c3 + _0x52e1ee;
      },
      'fcLPw': function (_0x520f0c, _0x2b85da) {
        return _0x520f0c + _0x2b85da;
      },
      'xGVwQ': "\u274C Provide a new prefix!\n",
      'yCiat': "Example: .setprefix !\n",
      'iEmdO': "No prefix: .setprefix none",
      'tFSxP': function (_0x5dbe8a, _0x23ba9f) {
        return _0x5dbe8a === _0x23ba9f;
      },
      'polVC': function (_0x111c34, _0x4509d6) {
        return _0x111c34 === _0x4509d6;
      },
      'BhWcZ': function (_0x2c5804, _0x3df9a9) {
        return _0x2c5804 + _0x3df9a9;
      },
      'AaLyi': function (_0x3d5139, _0x27db9a) {
        return _0x3d5139 + _0x27db9a;
      },
      'ewxPM': "\u274C Invalid prefix!\n",
      'DgQXc': "> is reserved for terminal executor\n",
      'oQakP': "~ is reserved for prefix reveal\n",
      'GdyYU': "Try another prefix",
      'GFPZP': function (_0x3aea6e) {
        return _0x3aea6e();
      },
      'LLVNg': function (_0x47f5ab, _0x3aca1a) {
        return _0x47f5ab + _0x3aca1a;
      },
      'KhtYQ': function (_0x5b4d8b, _0x50535e) {
        return _0x5b4d8b > _0x50535e;
      },
      'KfUfe': function (_0x34f8af, _0x3c96c5) {
        return _0x34f8af(_0x3c96c5);
      },
      'sQCUC': "\u274C Prefix too long! Max 10 characters.",
      'rnPEv': "none",
      'ZPUhs': function (_0x469315, _0x557113) {
        return _0x469315 + _0x557113;
      },
      'LwZmP': function (_0x589554, _0x3c014d) {
        return _0x589554 + _0x3c014d;
      },
      'RtnXp': "Old: ",
      'hAPdm': "none (no prefix)",
      'lXdYQ': "New: ",
      'rZlLh': "Sigma Mode ON\n",
      'iHfjD': "Commands work without prefix\n",
      'VJxcx': "Example: menu, ping, help",
      'pNPFe': function (_0x532b09, _0x5487a6) {
        return _0x532b09 + _0x5487a6;
      },
      'KVmTA': function (_0x4a72cd, _0x372219) {
        return _0x4a72cd + _0x372219;
      },
      'lAlwl': "Commands now use prefix: ",
      'SGjmQ': "Example: ",
      'VfhJy': "menu",
      'BOLlX': function (_0x4e8b74, _0x37de89) {
        return _0x4e8b74(_0x37de89);
      }
    },
    {
      reply: _0x17228c,
      args: _0x299171,
      isSudo: _0x2ebf4a
    } = _0x51e9a7;
  if (!_0x2ebf4a) return _0x2bbcc9["vWhzS"](_0x17228c, _0x2bbcc9["IfUhm"]);
  const _0x22bbd0 = _0x299171[0]?.["trim"]();
  if (!_0x22bbd0) return _0x2bbcc9["vWhzS"](_0x17228c, _0x2bbcc9["LdCYy"](_0x2bbcc9["fcLPw"](_0x2bbcc9["xGVwQ"], _0x2bbcc9["yCiat"]), _0x2bbcc9["iEmdO"]));
  if (_0x2bbcc9["tFSxP"](_0x22bbd0, '>') || _0x2bbcc9["polVC"](_0x22bbd0, '~')) return _0x2bbcc9["vWhzS"](_0x17228c, _0x2bbcc9["BhWcZ"](_0x2bbcc9["LdCYy"](_0x2bbcc9["AaLyi"](_0x2bbcc9["ewxPM"], _0x2bbcc9["DgQXc"]), _0x2bbcc9["oQakP"]), _0x2bbcc9["GdyYU"]));
  const _0x547f3c = _0x2bbcc9["GFPZP"](loadDb);
  if (_0x547f3c[_0x22bbd0]) return _0x2bbcc9["vWhzS"](_0x17228c, _0x2bbcc9["LdCYy"](_0x2bbcc9["LLVNg"]("\u274C Prefix collision!\n", _0x22bbd0 + " is already mapped to *" + _0x547f3c[_0x22bbd0] + "* via .emojicmd\n"), "Remove it first: .emojicmd del " + _0x22bbd0));
  if (_0x2bbcc9["KhtYQ"](_0x22bbd0["length"], 10)) return _0x2bbcc9["KfUfe"](_0x17228c, _0x2bbcc9["sQCUC"]);
  const _0x219cea = config["prefix"],
    _0x4effeb = _0x2bbcc9["polVC"](_0x22bbd0["toLowerCase"](), _0x2bbcc9["rnPEv"]);
  config["prefix"] = _0x4effeb ? _0x2bbcc9["rnPEv"] : _0x22bbd0;
  let _0x39897d = _0x2bbcc9["LdCYy"](_0x2bbcc9["LLVNg"](_0x2bbcc9["fcLPw"](_0x2bbcc9["ZPUhs"](_0x2bbcc9["LwZmP"](_0x2bbcc9["RtnXp"], _0x2bbcc9["polVC"](_0x219cea, _0x2bbcc9["rnPEv"]) ? _0x2bbcc9["hAPdm"] : _0x219cea), '\x0a'), _0x2bbcc9["lXdYQ"]), _0x4effeb ? _0x2bbcc9["hAPdm"] : _0x22bbd0), '\x0a');
  _0x4effeb ? _0x39897d += _0x2bbcc9["ZPUhs"](_0x2bbcc9["fcLPw"](_0x2bbcc9["rZlLh"], _0x2bbcc9["iHfjD"]), _0x2bbcc9["VJxcx"]) : _0x39897d += _0x2bbcc9["LwZmP"](_0x2bbcc9["pNPFe"](_0x2bbcc9["KVmTA"](_0x2bbcc9["BhWcZ"](_0x2bbcc9["pNPFe"](_0x2bbcc9["lAlwl"], _0x22bbd0), '\x0a'), _0x2bbcc9["SGjmQ"]), _0x22bbd0), _0x2bbcc9["VfhJy"]), await _0x2bbcc9["BOLlX"](_0x17228c, _0x39897d);
};
