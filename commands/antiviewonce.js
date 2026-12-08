'use strict';

const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x2edc6a => {
  const _0x19a787 = {
      'DzYzy': function (_0x2243be, _0x439ec1) {
        return _0x2243be(_0x439ec1);
      },
      'SrqlS': "\u274C Only owner/sudo can use this command!",
      'iUubm': function (_0xa904cc, _0x78d34f) {
        return _0xa904cc === _0x78d34f;
      },
      'gthQQ': "chat",
      'vJoBn': function (_0x502d9d, _0x136b02) {
        return _0x502d9d === _0x136b02;
      },
      'qLaMi': "private",
      'hbzwu': function (_0x7c7bbc, _0x45c436) {
        return _0x7c7bbc !== _0x45c436;
      },
      'OyATA': function (_0x1345a2, _0x1a3326) {
        return _0x1345a2 !== _0x1a3326;
      },
      'UqFFi': "off",
      'KegXL': function (_0x5e137, _0x3ae186) {
        return _0x5e137(_0x3ae186);
      },
      'imiNO': function (_0x3312db, _0x13f14a) {
        return _0x3312db + _0x13f14a;
      },
      'BHtVL': function (_0x3d840d, _0x45076a) {
        return _0x3d840d + _0x45076a;
      },
      'WRDsc': function (_0x396a7e, _0x51c659) {
        return _0x396a7e(_0x51c659);
      },
      'CMCWk': "\u274C Use: `.antiviewonce on` or `.antiviewonce off`",
      'TKUuK': function (_0x5ad432, _0x1b9f81) {
        return _0x5ad432 === _0x1b9f81;
      },
      'FEncm': "function",
      'uxcNc': "antiViewOnce"
    },
    {
      reply: _0x42b57d,
      isSudo: _0x4621e5,
      args: _0x301374
    } = _0x2edc6a;
  if (!_0x4621e5) return _0x19a787["DzYzy"](_0x42b57d, _0x19a787["SrqlS"]);
  const _0x15cd1c = _0x301374[0]?.["toLowerCase"]();
  let _0x36594a = config["antiViewOnce"];
  if (_0x19a787["iUubm"](_0x36594a, _0x19a787["gthQQ"]) || _0x19a787["vJoBn"](_0x36594a, _0x19a787["qLaMi"])) _0x36594a = 'on';
  if (_0x19a787["hbzwu"](_0x36594a, 'on') && _0x19a787["OyATA"](_0x36594a, _0x19a787["UqFFi"])) _0x36594a = _0x19a787["UqFFi"];
  if (!_0x15cd1c) return _0x19a787["KegXL"](_0x42b57d, _0x19a787["imiNO"](_0x19a787["BHtVL"](_0x19a787["imiNO"]("\uD83D\uDC41\uFE0F *Anti-ViewOnce* is *" + _0x36594a["toUpperCase"]() + "*\n\n", "Usage:\n"), "\u2022 `.antiviewonce on` \u2014 Save and forward VOs to your DM.\n"), "\u2022 `.antiviewonce off` \u2014 Disable auto-forwarding (still saves for .vv)"));
  if (!['on', _0x19a787["UqFFi"]]["includes"](_0x15cd1c)) return _0x19a787["WRDsc"](_0x42b57d, _0x19a787["CMCWk"]);
  if (_0x19a787["iUubm"](_0x36594a, _0x15cd1c)) return _0x19a787["WRDsc"](_0x42b57d, "\u2705 Anti-ViewOnce is already *" + _0x15cd1c["toUpperCase"]() + '*');
  return _0x19a787["TKUuK"](typeof config["set"], _0x19a787["FEncm"]) ? config["set"](_0x19a787["uxcNc"], _0x15cd1c) : config["antiViewOnce"] = _0x15cd1c, _0x19a787["DzYzy"](_0x42b57d, "\u2705 Anti-ViewOnce turned *" + _0x15cd1c["toUpperCase"]() + "*\n_View-once messages will now be instantly sent to your DM._");
};
