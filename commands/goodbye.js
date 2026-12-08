const {
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
module["exports"] = async _0x5f19e0 => {
  const _0x1b566e = {
      'VyBaP': function (_0x466ead, _0x399fb5) {
        return _0x466ead(_0x399fb5);
      },
      'QFLqi': "\u274C Groups only!",
      'BiJNO': "\u274C Owner/sudo only!",
      'xibLv': function (_0x38e96b, _0x4d9187) {
        return _0x38e96b + _0x4d9187;
      },
      'QdBeP': function (_0x53fb3a, _0x3422f2) {
        return _0x53fb3a + _0x3422f2;
      },
      'SDVLm': function (_0x3edf81, _0x38ee5b) {
        return _0x3edf81 + _0x38ee5b;
      },
      'EAsrX': function (_0x2104d2, _0x551c47) {
        return _0x2104d2 + _0x551c47;
      },
      'mvBlm': function (_0x676176, _0x408327) {
        return _0x676176 + _0x408327;
      },
      'apKeM': function (_0x371d91, _0x322265) {
        return _0x371d91 + _0x322265;
      },
      'UsxDc': function (_0x178d37, _0xf0478b) {
        return _0x178d37 + _0xf0478b;
      },
      'yKLMo': function (_0x3f4b6c, _0x94e06d) {
        return _0x3f4b6c + _0x94e06d;
      },
      'sCZpM': "\uD83D\uDC4B *GOODBYE*\n",
      'Nltns': "\uD83D\uDCCD *Status:* ",
      'COnFR': "ON \u2705",
      'wyHbs': "OFF \u274C",
      'lFrRm': "*Usage:*\n",
      'Muojb': ".goodbye on\n",
      'zfUMb': ".goodbye off\n",
      'tOkBF': ".goodbye set Your message\n",
      'TARgo': ".goodbye reset\n",
      'WWoLb': "*Variables:*\n",
      'ybQjt': "{user} \u2014 mention member\n",
      'qMqNO': "{group} \u2014 group name\n",
      'LZkzE': "{desc} \u2014 group description\n",
      'kXNKW': "{count} \u2014 remaining members\n",
      'fOtuU': function (_0x3a7838, _0x16bb84) {
        return _0x3a7838 === _0x16bb84;
      },
      'FwehR': function (_0x3a6c11, _0x4b8586, _0x45aa01) {
        return _0x3a6c11(_0x4b8586, _0x45aa01);
      },
      'Uorat': function (_0x39529f, _0x5b3eeb) {
        return _0x39529f(_0x5b3eeb);
      },
      'WuLqA': "\u2705 _Goodbye messages enabled!_",
      'QEdUI': "off",
      'EFcmH': function (_0x125903, _0x4610d5) {
        return _0x125903(_0x4610d5);
      },
      'HJHgE': "\u274C _Goodbye messages disabled!_",
      'PBVnO': "reset",
      'xJofE': function (_0x15b3ef, _0x3c3018) {
        return _0x15b3ef(_0x3c3018);
      },
      'VnPfp': "\u2705 _Goodbye message reset to default!_",
      'uAOLz': function (_0x37c679, _0x45f4fb) {
        return _0x37c679 === _0x45f4fb;
      },
      'CsHTx': "set",
      'eEcAg': function (_0x37fa24, _0x5deea5) {
        return _0x37fa24(_0x5deea5);
      },
      'fthJO': "\u274C _Provide a message! Example: .goodbye set Goodbye {user}!_",
      'KYpSZ': function (_0x55afb9, _0x5f1d02) {
        return _0x55afb9(_0x5f1d02);
      },
      'kcFJK': "\u2705 _Goodbye message set!_\n_",
      'YAxYP': function (_0x4cf6a7, _0x3c8f57) {
        return _0x4cf6a7(_0x3c8f57);
      },
      'DyGoM': "\u274C _Usage: .goodbye on/off/set/reset_"
    },
    {
      reply: _0xd0325,
      jid: _0x44281f,
      fromGroup: _0x258ced,
      args: _0x39b3a8,
      isSudo: _0x3bb8f3
    } = _0x5f19e0;
  if (!_0x258ced) return _0x1b566e["VyBaP"](_0xd0325, _0x1b566e["QFLqi"]);
  if (!_0x3bb8f3) return _0x1b566e["VyBaP"](_0xd0325, _0x1b566e["BiJNO"]);
  const _0x4a46fa = _0x39b3a8[0]?.["toLowerCase"]();
  if (!_0x4a46fa) {
    const _0x4417e2 = _0x1b566e["VyBaP"](getGroupSettings, _0x44281f);
    return _0x1b566e["VyBaP"](_0xd0325, _0x1b566e["xibLv"](_0x1b566e["xibLv"](_0x1b566e["xibLv"](_0x1b566e["xibLv"](_0x1b566e["QdBeP"](_0x1b566e["SDVLm"](_0x1b566e["QdBeP"](_0x1b566e["EAsrX"](_0x1b566e["mvBlm"](_0x1b566e["mvBlm"](_0x1b566e["apKeM"](_0x1b566e["UsxDc"](_0x1b566e["EAsrX"](_0x1b566e["yKLMo"](_0x1b566e["sCZpM"], _0x1b566e["Nltns"]), _0x4417e2["goodbye"] ? _0x1b566e["COnFR"] : _0x1b566e["wyHbs"]), '\x0a'), _0x1b566e["lFrRm"]), _0x1b566e["Muojb"]), _0x1b566e["zfUMb"]), _0x1b566e["tOkBF"]), _0x1b566e["TARgo"]), _0x1b566e["WWoLb"]), _0x1b566e["ybQjt"]), _0x1b566e["qMqNO"]), _0x1b566e["LZkzE"]), _0x1b566e["kXNKW"]), ''));
  }
  if (_0x1b566e["fOtuU"](_0x4a46fa, 'on')) return _0x1b566e["FwehR"](saveGroupSettings, _0x44281f, {
    'goodbye': !![]
  }), _0x1b566e["Uorat"](_0xd0325, _0x1b566e["WuLqA"]);
  if (_0x1b566e["fOtuU"](_0x4a46fa, _0x1b566e["QEdUI"])) return _0x1b566e["FwehR"](saveGroupSettings, _0x44281f, {
    'goodbye': ![]
  }), _0x1b566e["EFcmH"](_0xd0325, _0x1b566e["HJHgE"]);
  if (_0x1b566e["fOtuU"](_0x4a46fa, _0x1b566e["PBVnO"])) return _0x1b566e["FwehR"](saveGroupSettings, _0x44281f, {
    'goodbyeMsg': null
  }), _0x1b566e["xJofE"](_0xd0325, _0x1b566e["VnPfp"]);
  if (_0x1b566e["uAOLz"](_0x4a46fa, _0x1b566e["CsHTx"])) {
    const _0x2aeb4f = _0x39b3a8["slice"](1)["join"]('\x20')["trim"]();
    if (!_0x2aeb4f) return _0x1b566e["eEcAg"](_0xd0325, _0x1b566e["fthJO"]);
    return _0x1b566e["FwehR"](saveGroupSettings, _0x44281f, {
      'goodbye': !![],
      'goodbyeMsg': _0x2aeb4f
    }), _0x1b566e["KYpSZ"](_0xd0325, _0x1b566e["mvBlm"](_0x1b566e["apKeM"](_0x1b566e["kcFJK"], _0x2aeb4f), '_'));
  }
  return _0x1b566e["YAxYP"](_0xd0325, _0x1b566e["DyGoM"]);
};
