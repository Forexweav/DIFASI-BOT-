'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x256c68) {
  const _0x9dc32f = {
    'mMiLj': function (_0x2d01d5, _0x5be001) {
      return _0x2d01d5 === _0x5be001;
    },
    'IPCqz': "none",
    'gaGBi': function (_0x43e2be, _0x14573c) {
      return _0x43e2be === _0x14573c;
    },
    'VSuWF': function (_0x56bd71, _0xcfbee1) {
      return _0x56bd71 == _0xcfbee1;
    }
  };
  return _0x9dc32f["mMiLj"](_0x256c68, _0x9dc32f["IPCqz"]) || _0x9dc32f["gaGBi"](_0x256c68, '') || _0x9dc32f["VSuWF"](_0x256c68, null) ? '' : _0x256c68;
}
module["exports"] = async _0x8f15ea => {
  const _0xbf5447 = {
      'uLcca': function (_0x5107f3, _0x4aa51f) {
        return _0x5107f3(_0x4aa51f);
      },
      'HqHDk': function (_0x35995c, _0x582626) {
        return _0x35995c + _0x582626;
      },
      'qgOZX': function (_0x4c24a1, _0x4d0195) {
        return _0x4c24a1 * _0x4d0195;
      },
      'yrwHn': function (_0x44b693, _0x2d78a6) {
        return _0x44b693 * _0x2d78a6;
      },
      'LOxer': function (_0x3d31e2, _0x2f986c) {
        return _0x3d31e2 * _0x2f986c;
      },
      'oHtcs': function (_0x3a12ef, _0x322711) {
        return _0x3a12ef !== _0x322711;
      },
      'Njqnu': function (_0x201d7b, _0x49dd71) {
        return _0x201d7b + _0x49dd71;
      },
      'NakGu': function (_0x522a18, _0x4aaf70) {
        return _0x522a18 + _0x4aaf70;
      },
      'JluWK': function (_0xf3f923, _0x321a8f) {
        return _0xf3f923 + _0x321a8f;
      }
    },
    {
      args: _0x9ce6d9,
      senderNum: _0x46b1a5,
      prefix: _0x58593e,
      reply: _0x2916fb
    } = _0x8f15ea,
    _0x6d0ec2 = _0xbf5447["uLcca"](displayPrefix, _0x58593e),
    _0x353bba = _0x6d0ec2 + "tzsearch",
    _0x2fa612 = _0x6d0ec2 + "timezones";
  let _0x31cd3d;
  if (_0x9ce6d9["length"]) {
    const _0x1d2810 = _0x9ce6d9["join"]('\x20')["trim"]();
    _0x31cd3d = tzMgr["isValidTz"](_0x1d2810) ? _0x1d2810 : tzMgr["suggest"](_0x1d2810, 1)[0] || null;
    if (!_0x31cd3d) return _0xbf5447["uLcca"](_0x2916fb, _0xbf5447["HqHDk"](_0xbf5447["HqHDk"]("\u274C Zone not found: *" + _0x1d2810 + "*\n\n", "\u2022 `" + _0x353bba + '\x20' + _0x1d2810 + "` \u2014 search\n"), "\u2022 `" + _0x2fa612 + "` \u2014 full list"));
  } else _0x31cd3d = tzMgr["getTzOrDefault"](_0x46b1a5);
  const _0x1d22b6 = new Date(),
    _0x3588ae = tzMgr["currentOffset"](_0x31cd3d, _0x1d22b6),
    _0x3ebf02 = new Date(_0xbf5447["HqHDk"](_0x1d22b6["getTime"](), _0xbf5447["qgOZX"](_0xbf5447["yrwHn"](_0xbf5447["LOxer"](_0xbf5447["yrwHn"](180, 24), 60), 60), 1000))),
    _0x5743ee = tzMgr["currentOffset"](_0x31cd3d, _0x3ebf02),
    _0x3accaa = _0xbf5447["oHtcs"](_0x3588ae, _0x5743ee);
  return _0xbf5447["uLcca"](_0x2916fb, _0xbf5447["HqHDk"](_0xbf5447["HqHDk"](_0xbf5447["HqHDk"](_0xbf5447["Njqnu"](_0xbf5447["NakGu"](_0xbf5447["JluWK"]("\uD83D\uDCCD *Offset Info*\n\n", "\uD83C\uDF0D Zone: `" + _0x31cd3d + '`\x0a'), "\uD83D\uDD50 Now: *" + tzMgr["formatTime"](_0x31cd3d, _0x1d22b6) + '*\x0a'), "\uD83D\uDCC5 Today: " + tzMgr["formatDate"](_0x31cd3d, _0x1d22b6) + '\x0a'), "\uD83D\uDCCD Current offset: *" + _0x3588ae + '*\x0a'), _0x3accaa ? "\uD83D\uDD01 DST observed \u2014 6 mo from now: " + _0x5743ee + '\x0a' : "\u2600\uFE0F No DST observed for this zone\n"), "\n_Offsets computed live by Node's ICU \u2014 never stale._"));
};
