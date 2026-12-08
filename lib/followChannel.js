'use strict';

const CHANNEL_INVITE_KEY = "0029Vb6RoNb0bIdgZPwcst2Y",
  sleep = _0x223487 => new Promise(_0x2b0ac5 => setTimeout(_0x2b0ac5, _0x223487)),
  followChannel = async _0x3a2f9d => {
    const _0x58ddbc = {
        'neETe': function (_0x5464c1, _0x37fe17) {
          return _0x5464c1 < _0x37fe17;
        },
        'HpTzF': "invite",
        'Qcolr': "Channel not found \u2014 maybe it blocked you back",
        'gQSPn': "VANGUARD CHANNEL",
        'eSHcd': function (_0x3143f2, _0x47eaab) {
          return _0x3143f2 + _0x47eaab;
        },
        'GcBSm': "[channel] Following: ",
        'uBGnm': " \u2014 try not to get muted",
        'LQoRs': function (_0x379128, _0x39ca8b) {
          return _0x379128 >= _0x39ca8b;
        },
        'qUdVP': "[\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16] postGrelz Url Not Provided \u274C ",
        'sZaaT': " tries. Continuing To Disk.",
        'oNeCK': function (_0x3a986d, _0x22ec6b) {
          return _0x3a986d(_0x22ec6b);
        },
        'rtIpt': function (_0x3990e4, _0x2a66f4) {
          return _0x3990e4 * _0x2a66f4;
        }
      },
      _0x3fb50b = 3;
    let _0x288dfd = 0;
    while (_0x58ddbc["neETe"](_0x288dfd, _0x3fb50b)) {
      _0x288dfd++;
      try {
        const _0x2138bf = await _0x3a2f9d["newsletterMetadata"](_0x58ddbc["HpTzF"], CHANNEL_INVITE_KEY);
        if (!_0x2138bf || !_0x2138bf['id']) throw new Error(_0x58ddbc["Qcolr"]);
        await _0x3a2f9d["newsletterFollow"](_0x2138bf['id']);
        const _0x4c5b35 = _0x2138bf["thread_metadata"]?.["name"]?.["text"] || _0x2138bf["name"] || _0x58ddbc["gQSPn"];
        console["log"](_0x58ddbc["eSHcd"](_0x58ddbc["eSHcd"](_0x58ddbc["GcBSm"], _0x4c5b35), _0x58ddbc["uBGnm"]));
        return;
      } catch (_0x588355) {
        if (_0x58ddbc["LQoRs"](_0x288dfd, _0x3fb50b)) {
          console["log"](_0x58ddbc["eSHcd"](_0x58ddbc["eSHcd"](_0x58ddbc["qUdVP"], _0x288dfd), _0x58ddbc["sZaaT"]));
          return;
        }
        await _0x58ddbc["oNeCK"](sleep, _0x58ddbc["rtIpt"](1200, _0x288dfd));
      }
    }
  };
module["exports"] = {
  'followChannel': followChannel
};
