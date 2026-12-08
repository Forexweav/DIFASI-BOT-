const express = require("express"),
  path = require("path"),
  fs = require('fs'),
  axios = require("axios"),
  tokenStore = require("./tokenStore"),
  activeSockets = require("./activeSockets"),
  PAIR_SITE = "https://vanguardmdpair.onrender.com";
function createDashboardServer({
  manager: _0x39ed77
}) {
  const _0x45296d = {
      'iLmOt': "Token required",
      'psOUj': "NOT_FOUND",
      'WfWjw': "Token doesn't exist. Contact master or cross-check and try again.",
      'rMvyM': function (_0x23f4bb, _0x74066d) {
        return _0x23f4bb === _0x74066d;
      },
      'RNztB': "master",
      'wBlkH': "sub",
      'MCVRw': function (_0x5371d7, _0x3b2fd3) {
        return _0x5371d7 || _0x3b2fd3;
      },
      'Bnigk': "Token and phone required",
      'uRUXd': "Token doesn't exist",
      'QPwds': function (_0x519f48, _0x5eab5e) {
        return _0x519f48(_0x5eab5e);
      },
      'MMQzz': function (_0x17abd5, _0x520c55) {
        return _0x17abd5 < _0x520c55;
      },
      'bgFrk': "Invalid phone number",
      'tenHY': "Pairing site rejected request",
      'cBpuJ': "Pairing service unavailable",
      'sjLgu': function (_0x1822a8, _0x139905) {
        return _0x1822a8 - _0x139905;
      },
      'nLbRu': "base64",
      'YkgGR': "utf8",
      'gMQsP': function (_0x49845b, _0x2f94f0) {
        return _0x49845b(_0x2f94f0);
      },
      'TcTDX': "./masterSession",
      'VraTo': "function",
      'ghXAh': "creds.json",
      'chHxt': "PAIRING",
      'zAFmt': function (_0x331191, _0x46a4ff, _0x3b3f6d) {
        return _0x331191(_0x46a4ff, _0x3b3f6d);
      },
      'DsjMa': "Master restart error:",
      'jbgcw': "LOGGEDOUT",
      'ZmQQC': function (_0x53ace9, _0x4b5cfa) {
        return _0x53ace9 || _0x4b5cfa;
      },
      'GQysE': "Missing fields",
      'eqgrm': "Token does not exist",
      'Hkeju': "session",
      'xHhTM': function (_0xc7ade8) {
        return _0xc7ade8();
      },
      'UZOVP': "dashboard",
      'Jocqw': "/check",
      'HTzPg': "/pair",
      'hMrKL': "/pair-qr",
      'Iihxa': "/code/:sessionId",
      'oyVrD': "/qr/:sessionId",
      'ywkJt': "/finish"
    },
    _0x2c2d0b = _0x45296d["xHhTM"](express);
  return _0x2c2d0b["use"](express["json"]()), _0x2c2d0b["use"](express["static"](path["join"](__dirname, _0x45296d["UZOVP"]))), _0x2c2d0b["post"](_0x45296d["Jocqw"], (_0x347d59, _0x3d981b) => {
    const {
      token: _0x1427e4
    } = _0x347d59["body"];
    if (!_0x1427e4) return _0x3d981b["status"](400)["json"]({
      'error': _0x45296d["iLmOt"]
    });
    const _0x43d750 = tokenStore["getToken"](_0x1427e4);
    if (!_0x43d750) return _0x3d981b["json"]({
      'status': _0x45296d["psOUj"],
      'message': _0x45296d["WfWjw"]
    });
    return _0x3d981b["json"]({
      'status': _0x43d750["status"],
      'botId': _0x43d750["botId"],
      'kind': _0x45296d["rMvyM"](_0x43d750["botId"], _0x45296d["RNztB"]) ? _0x45296d["RNztB"] : _0x45296d["wBlkH"],
      'phone': _0x43d750["phone"],
      'panel_id': tokenStore["getPanelId"](),
      'dashboard_url': tokenStore["getPublicUrl"]()
    });
  }), _0x2c2d0b["post"](_0x45296d["HTzPg"], async (_0x2e2c7c, _0x143f2f) => {
    const {
      token: _0x678553,
      phone: _0x49c942
    } = _0x2e2c7c["body"];
    if (_0x45296d["MCVRw"](!_0x678553, !_0x49c942)) return _0x143f2f["status"](400)["json"]({
      'error': _0x45296d["Bnigk"]
    });
    const _0x480144 = tokenStore["getToken"](_0x678553);
    if (!_0x480144) return _0x143f2f["status"](404)["json"]({
      'error': _0x45296d["uRUXd"]
    });
    const _0xb9e775 = _0x45296d["QPwds"](String, _0x49c942)["replace"](/[^0-9]/g, '');
    if (!_0xb9e775 || _0x45296d["MMQzz"](_0xb9e775["length"], 9)) return _0x143f2f["status"](400)["json"]({
      'error': _0x45296d["bgFrk"]
    });
    try {
      const {
        data: _0x522548
      } = await axios["post"]("https://vanguardmdpair.onrender.com/generate-max", {
        'phone': _0xb9e775
      }, {
        'timeout': 0x2710
      });
      if (!_0x522548["success"]) throw new Error(_0x45296d["tenHY"]);
      return _0x143f2f["json"]({
        'success': !![],
        'sessionId': _0x522548["sessionId"],
        'botId': _0x480144["botId"]
      });
    } catch (_0x5c68de) {
      return _0x143f2f["status"](502)["json"]({
        'error': _0x45296d["cBpuJ"]
      });
    }
  }), _0x2c2d0b["post"](_0x45296d["hMrKL"], async (_0x21317d, _0x12e9c7) => {
    const {
      token: _0x2c8035
    } = _0x21317d["body"];
    if (!_0x2c8035) return _0x12e9c7["status"](400)["json"]({
      'error': _0x45296d["iLmOt"]
    });
    const _0x43ba1b = tokenStore["getToken"](_0x2c8035);
    if (!_0x43ba1b) return _0x12e9c7["status"](404)["json"]({
      'error': _0x45296d["uRUXd"]
    });
    try {
      const {
        data: _0x2a58be
      } = await axios["post"]("https://vanguardmdpair.onrender.com/generate-qr-max", {}, {
        'timeout': 0x2710
      });
      if (!_0x2a58be["success"]) throw new Error(_0x45296d["tenHY"]);
      return _0x12e9c7["json"]({
        'success': !![],
        'sessionId': _0x2a58be["sessionId"],
        'botId': _0x43ba1b["botId"]
      });
    } catch (_0x3831c2) {
      return _0x12e9c7["status"](502)["json"]({
        'error': _0x45296d["cBpuJ"]
      });
    }
  }), _0x2c2d0b["get"](_0x45296d["Iihxa"], async (_0x21a91, _0x22ce02) => {
    try {
      const {
        data: _0x307b99
      } = await axios["get"]("https://vanguardmdpair.onrender.com/getcode/" + _0x21a91["params"]["sessionId"], {
        'timeout': 0x1f40
      });
      return _0x22ce02["json"](_0x307b99);
    } catch (_0x4fbc19) {
      return _0x22ce02["status"](502)["json"]({
        'error': _0x45296d["cBpuJ"]
      });
    }
  }), _0x2c2d0b["get"](_0x45296d["oyVrD"], async (_0x2f164d, _0x1f1323) => {
    try {
      const {
        data: _0x58abd6
      } = await axios["get"]("https://vanguardmdpair.onrender.com/getqr/" + _0x2f164d["params"]["sessionId"], {
        'timeout': 0x1f40
      });
      return _0x1f1323["json"](_0x58abd6);
    } catch (_0x1c930b) {
      return _0x1f1323["status"](502)["json"]({
        'error': _0x45296d["cBpuJ"]
      });
    }
  }), _0x2c2d0b["post"](_0x45296d["ywkJt"], async (_0x266248, _0x1080c0) => {
    const {
      token: _0x1bc073,
      sessionId: _0x1dad55,
      phone: _0x3704ef
    } = _0x266248["body"];
    if (_0x45296d["ZmQQC"](!_0x1bc073, !_0x1dad55)) return _0x1080c0["status"](400)["json"]({
      'error': _0x45296d["GQysE"]
    });
    const _0x191d28 = tokenStore["getToken"](_0x1bc073);
    if (!_0x191d28) return _0x1080c0["status"](404)["json"]({
      'error': _0x45296d["eqgrm"]
    });
    const _0x11c7bc = _0x3704ef ? _0x45296d["QPwds"](String, _0x3704ef)["replace"](/[^0-9]/g, '') : null,
      _0x29193e = _0x45296d["rMvyM"](_0x191d28["botId"], _0x45296d["RNztB"]),
      _0x49c91d = _0x29193e ? path["join"](__dirname, '..', _0x45296d["Hkeju"]) : path["join"](_0x39ed77["sessionsDir"], _0x191d28["botId"]);
    return (async () => {
      const _0xca89e7 = Date["now"](),
        _0x27c2ae = 180000;
      while (_0x45296d["MMQzz"](_0x45296d["sjLgu"](Date["now"](), _0xca89e7), _0x27c2ae)) {
        await new Promise(_0x263ee4 => setTimeout(_0x263ee4, 4000));
        try {
          const {
            data: _0x3f029d
          } = await axios["get"]("https://vanguardmdpair.onrender.com/getcreds/" + _0x1dad55, {
            'timeout': 0x1f40
          });
          if (!_0x3f029d?.["success"] || !_0x3f029d["creds"]) continue;
          const _0x2bbec6 = JSON["parse"](Buffer["from"](_0x3f029d["creds"], _0x45296d["nLbRu"])["toString"](_0x45296d["YkgGR"])),
            _0x586f17 = _0x2bbec6?.['me']?.['id'] ? _0x2bbec6['me']['id']["split"](':')[0]["split"]('@')[0] : null,
            _0x120f20 = _0x45296d["MCVRw"](_0x11c7bc, _0x586f17);
          if (_0x29193e) {
            try {
              const _0x2a24b3 = _0x45296d["gMQsP"](require, _0x45296d["TcTDX"]);
              _0x45296d["rMvyM"](typeof _0x2a24b3["beginReplace"], _0x45296d["VraTo"]) && _0x2a24b3["beginReplace"]();
            } catch (_0x40bb53) {}
            await activeSockets["shutdown"](_0x45296d["RNztB"], {
              'logout': !![]
            }), await new Promise(_0x33bbcd => setTimeout(_0x33bbcd, 2000));
            try {
              const _0x2fa451 = _0x45296d["gMQsP"](require, _0x45296d["TcTDX"]);
              _0x45296d["rMvyM"](typeof _0x2fa451["endReplace"], _0x45296d["VraTo"]) && _0x2fa451["endReplace"]();
            } catch (_0x5780d7) {}
          } else {
            if (_0x39ed77["bots"]["has"](_0x191d28["botId"])) try {
              await _0x39ed77["logoutBot"](_0x191d28["botId"]);
            } catch (_0x1c09c6) {} else {
              await activeSockets["shutdown"](_0x191d28["botId"], {
                'logout': !![]
              });
              try {
                fs["rmSync"](_0x49c91d, {
                  'recursive': !![],
                  'force': !![]
                });
              } catch (_0x1833b8) {}
            }
          }
          try {
            fs["rmSync"](_0x49c91d, {
              'recursive': !![],
              'force': !![]
            });
          } catch (_0x1c8ca2) {}
          fs["mkdirSync"](_0x49c91d, {
            'recursive': !![]
          }), fs["writeFileSync"](path["join"](_0x49c91d, _0x45296d["ghXAh"]), JSON["stringify"](_0x2bbec6, null, 2));
          if (_0x120f20) tokenStore["linkPhone"](_0x1bc073, _0x120f20);
          try {
            tokenStore["setStatus"](_0x1bc073, _0x45296d["chHxt"]);
          } catch (_0x19cbb4) {}
          await new Promise(_0x5af94e => setTimeout(_0x5af94e, 1000));
          if (_0x29193e) try {
            const {
              restartMasterAfterPair: _0x6314de
            } = _0x45296d["gMQsP"](require, _0x45296d["TcTDX"]);
            await _0x45296d["zAFmt"](_0x6314de, _0x39ed77["commands"], _0x39ed77);
          } catch (_0x26e720) {
            console["error"](_0x45296d["DsjMa"], _0x26e720["message"]);
          } else try {
            await _0x39ed77["startExistingBot"](_0x191d28["botId"]);
          } catch (_0x31c186) {}
          return;
        } catch (_0xa4ae88) {}
      }
      try {
        tokenStore["setStatus"](_0x1bc073, _0x45296d["jbgcw"]);
      } catch (_0x1baf3e) {}
    })(), _0x1080c0["json"]({
      'success': !![]
    });
  }), _0x2c2d0b;
}
function startDashboardServer({
  manager: _0x141a20,
  port: _0x343e9c
}) {
  const _0x5bbc16 = {
      'dWGLP': function (_0x38ddf2, _0x2104d0) {
        return _0x38ddf2(_0x2104d0);
      }
    },
    _0x5ae6a0 = _0x5bbc16["dWGLP"](createDashboardServer, {
      'manager': _0x141a20
    }),
    _0x5d10c1 = _0x343e9c || process["env"]["SERVER_PORT"] || process["env"]["PORT"] || 3000;
  _0x5ae6a0["listen"](_0x5d10c1, () => {
    console["log"]("\uD83C\uDF10 Dashboard: " + tokenStore["getPublicUrl"]());
  });
}
module["exports"] = {
  'startDashboardServer': startDashboardServer
};
