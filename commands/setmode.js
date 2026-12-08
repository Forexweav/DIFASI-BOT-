const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("../lib/configContext");
module["exports"] = async _0x418e35 => {
  const _0x3e24cf = {
      'hkPTF': function (_0x2f2f6c, _0x52cf6a) {
        return _0x2f2f6c(_0x52cf6a);
      },
      'NNSom': "\u274C This command only works on the master bot.",
      'BmSCT': function (_0x2ce93c, _0x220642) {
        return _0x2ce93c(_0x220642);
      },
      'kqzZx': "\u274C Only the master owner can change mode.",
      'MTLpk': "self",
      'gmSSA': "open",
      'hRExh': function (_0xedd91f, _0x6728d8) {
        return _0xedd91f(_0x6728d8);
      },
      'hlcED': function (_0x3fd7d3, _0x2776c1) {
        return _0x3fd7d3 + _0x2776c1;
      },
      'SGQdh': function (_0x1717f8, _0x474a7d) {
        return _0x1717f8 + _0x474a7d;
      },
      'WriJx': "\u274C Usage: .setmode <self|open>\n\n",
      'dRRqJ': "\u2022 `self` \u2014 only master owner can add bots (default)\n",
      'BvXsl': "\u2022 `open` \u2014 anyone can add themselves",
      'JfFjo': function (_0x44bec4, _0x397610) {
        return _0x44bec4 !== _0x397610;
      },
      'hszqV': "function",
      'EPphc': "\u274C BotManager is not available."
    },
    {
      reply: _0x27cd07,
      args: _0x4b92c2,
      isMaster: _0x52964d,
      isOwner: _0x31fdc4
    } = _0x418e35;
  if (!_0x52964d) return _0x3e24cf["hkPTF"](_0x27cd07, _0x3e24cf["NNSom"]);
  if (!_0x31fdc4) return _0x3e24cf["BmSCT"](_0x27cd07, _0x3e24cf["kqzZx"]);
  const _0x32c11a = (_0x4b92c2[0] || '')["toLowerCase"]();
  if (![_0x3e24cf["MTLpk"], _0x3e24cf["gmSSA"]]["includes"](_0x32c11a)) return _0x3e24cf["hRExh"](_0x27cd07, _0x3e24cf["hlcED"](_0x3e24cf["SGQdh"](_0x3e24cf["WriJx"], _0x3e24cf["dRRqJ"]), _0x3e24cf["BvXsl"]));
  const _0x432fbe = _0x418e35["manager"];
  if (!_0x432fbe || _0x3e24cf["JfFjo"](typeof _0x432fbe["setMode"], _0x3e24cf["hszqV"])) return _0x3e24cf["hkPTF"](_0x27cd07, _0x3e24cf["EPphc"]);
  return _0x432fbe["setMode"](_0x32c11a), _0x3e24cf["hRExh"](_0x27cd07, "\u2705 Multi-session mode set to *" + _0x32c11a["toUpperCase"]() + '*');
};
