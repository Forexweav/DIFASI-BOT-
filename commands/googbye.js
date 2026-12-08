const {
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
module["exports"] = async _0x26a85b => {
  const _0x3797f1 = {
      'fXkyQ': function (_0x3ab094, _0x19b6d6) {
        return _0x3ab094(_0x19b6d6);
      },
      'kIFUF': "\u274C Groups only!",
      'baFLh': "\u274C Owner/sudo only!",
      'VGwAy': function (_0x5baea0, _0x2c33da) {
        return _0x5baea0 + _0x2c33da;
      },
      'AhhFV': function (_0x20749b, _0x4a0310) {
        return _0x20749b + _0x4a0310;
      },
      'CKTQC': function (_0x1c783c, _0x1ff2fc) {
        return _0x1c783c + _0x1ff2fc;
      },
      'rCjEI': function (_0x101acb, _0x50b74c) {
        return _0x101acb + _0x50b74c;
      },
      'dCmmB': function (_0x582ce2, _0x49fbbb) {
        return _0x582ce2 + _0x49fbbb;
      },
      'OuZiU': "\uD83D\uDC4B *GOODBYE*\n",
      'tCWaA': "\uD83D\uDCCD *Status:* ",
      'WiwKg': "ON \u2705",
      'NkKJR': "OFF \u274C",
      'efhPS': "*Usage:*\n",
      'Ohqrl': ".goodbye on\n",
      'YSACt': ".goodbye off\n",
      'bFtZz': ".goodbye set Your message\n",
      'tfkSC': ".goodbye reset\n",
      'WCVlx': "*Variables:*\n",
      'RDHQu': "{user} \u2014 mention member\n",
      'PjGKj': "{group} \u2014 group name\n",
      'gdtCw': "{count} \u2014 remaining members\n",
      'kJbhS': function (_0x2b1470, _0x4c8e24) {
        return _0x2b1470 === _0x4c8e24;
      },
      'JJWva': function (_0x2da040, _0x2734c4, _0x146406) {
        return _0x2da040(_0x2734c4, _0x146406);
      },
      'Qqknh': function (_0x1c039c, _0xda1330) {
        return _0x1c039c(_0xda1330);
      },
      'BmLkd': "\u2705 _Goodbye messages enabled!_",
      'KYYmP': function (_0x52824a, _0x3ed068) {
        return _0x52824a === _0x3ed068;
      },
      'VUDMM': "off",
      'aTtwg': function (_0x4fe1ad, _0x290dd2, _0x5ce226) {
        return _0x4fe1ad(_0x290dd2, _0x5ce226);
      },
      'czYbu': function (_0x281e7c, _0x4b94de) {
        return _0x281e7c(_0x4b94de);
      },
      'Mrayz': "\u274C _Goodbye messages disabled!_",
      'bMvPj': function (_0xeb1c75, _0x48f42b) {
        return _0xeb1c75 === _0x48f42b;
      },
      'PtSFw': "reset",
      'YhIba': function (_0x2ff9cc, _0x4196f0, _0x25afcb) {
        return _0x2ff9cc(_0x4196f0, _0x25afcb);
      },
      'hWXUE': function (_0x260f88, _0x1d8123) {
        return _0x260f88(_0x1d8123);
      },
      'jQnLX': "\u2705 _Goodbye message reset to default!_",
      'FlAdM': function (_0x377730, _0x3277bc) {
        return _0x377730 === _0x3277bc;
      },
      'njxjC': "set",
      'yqJLP': "\u274C _Provide a message! Example: .goodbye set Bye {user}!_",
      'ARKHc': function (_0x127142, _0x24cb92) {
        return _0x127142 + _0x24cb92;
      },
      'icWNT': "\u2705 _Goodbye message set!_\n_",
      'vycjM': "\u274C _Usage: .goodbye on/off/set/reset_"
    },
    {
      reply: _0x1fc0f6,
      jid: _0x22ec16,
      fromGroup: _0x52518c,
      args: _0x5dbfac,
      isSudo: _0x378f17
    } = _0x26a85b;
  if (!_0x52518c) return _0x3797f1["fXkyQ"](_0x1fc0f6, _0x3797f1["kIFUF"]);
  if (!_0x378f17) return _0x3797f1["fXkyQ"](_0x1fc0f6, _0x3797f1["baFLh"]);
  const _0x154f4a = _0x5dbfac[0]?.["toLowerCase"]();
  if (!_0x154f4a) {
    const _0x26fa3e = _0x3797f1["fXkyQ"](getGroupSettings, _0x22ec16);
    return _0x3797f1["fXkyQ"](_0x1fc0f6, _0x3797f1["VGwAy"](_0x3797f1["VGwAy"](_0x3797f1["VGwAy"](_0x3797f1["VGwAy"](_0x3797f1["VGwAy"](_0x3797f1["VGwAy"](_0x3797f1["AhhFV"](_0x3797f1["VGwAy"](_0x3797f1["AhhFV"](_0x3797f1["CKTQC"](_0x3797f1["rCjEI"](_0x3797f1["dCmmB"](_0x3797f1["rCjEI"](_0x3797f1["OuZiU"], _0x3797f1["tCWaA"]), _0x26fa3e["goodbye"] ? _0x3797f1["WiwKg"] : _0x3797f1["NkKJR"]), '\x0a'), _0x3797f1["efhPS"]), _0x3797f1["Ohqrl"]), _0x3797f1["YSACt"]), _0x3797f1["bFtZz"]), _0x3797f1["tfkSC"]), _0x3797f1["WCVlx"]), _0x3797f1["RDHQu"]), _0x3797f1["PjGKj"]), _0x3797f1["gdtCw"]), ''));
  }
  if (_0x3797f1["kJbhS"](_0x154f4a, 'on')) return _0x3797f1["JJWva"](saveGroupSettings, _0x22ec16, {
    'goodbye': !![]
  }), _0x3797f1["Qqknh"](_0x1fc0f6, _0x3797f1["BmLkd"]);
  if (_0x3797f1["KYYmP"](_0x154f4a, _0x3797f1["VUDMM"])) return _0x3797f1["aTtwg"](saveGroupSettings, _0x22ec16, {
    'goodbye': ![]
  }), _0x3797f1["czYbu"](_0x1fc0f6, _0x3797f1["Mrayz"]);
  if (_0x3797f1["bMvPj"](_0x154f4a, _0x3797f1["PtSFw"])) return _0x3797f1["YhIba"](saveGroupSettings, _0x22ec16, {
    'goodbyeMsg': null
  }), _0x3797f1["hWXUE"](_0x1fc0f6, _0x3797f1["jQnLX"]);
  if (_0x3797f1["FlAdM"](_0x154f4a, _0x3797f1["njxjC"])) {
    const _0x65dd63 = _0x5dbfac["slice"](1)["join"]('\x20')["trim"]();
    if (!_0x65dd63) return _0x3797f1["czYbu"](_0x1fc0f6, _0x3797f1["yqJLP"]);
    return _0x3797f1["aTtwg"](saveGroupSettings, _0x22ec16, {
      'goodbye': !![],
      'goodbyeMsg': _0x65dd63
    }), _0x3797f1["fXkyQ"](_0x1fc0f6, _0x3797f1["ARKHc"](_0x3797f1["ARKHc"](_0x3797f1["icWNT"], _0x65dd63), '_'));
  }
  return _0x3797f1["Qqknh"](_0x1fc0f6, _0x3797f1["vycjM"]);
};
