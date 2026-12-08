const axios = require("axios"),
  path = require("path"),
  fs = require('fs'),
  tzMgr = require("../lib/timeZonesManager"),
  formatDateInTz = (_0x20deb0, _0x5ae9bd) => {
    const _0x2a626a = {
        'ocybt': "en-GB",
        'ExJGf': "2-digit",
        'foRjY': function (_0x57b5b7, _0x1b2c87) {
          return _0x57b5b7(_0x1b2c87);
        },
        'coiCK': "day",
        'mlKNq': function (_0xfdc1b3, _0x10cf8f) {
          return _0xfdc1b3(_0x10cf8f);
        },
        'PojfV': "month",
        'QqsPG': "year",
        'thVYK': "hour",
        'Qfhur': function (_0x454044, _0x4e09e2) {
          return _0x454044(_0x4e09e2);
        },
        'BWoLu': "minute",
        'NsoIM': function (_0x34edb4, _0x51557e) {
          return _0x34edb4(_0x51557e);
        },
        'hLvSD': "second"
      },
      _0x10bd28 = new Date(_0x20deb0),
      _0x379e6d = _0x5ae9bd || tzMgr["defaultTz"](),
      _0x2dc877 = new Intl["DateTimeFormat"](_0x2a626a["ocybt"], {
        'timeZone': _0x379e6d,
        'day': _0x2a626a["ExJGf"],
        'month': _0x2a626a["ExJGf"],
        'year': _0x2a626a["ExJGf"],
        'hour': _0x2a626a["ExJGf"],
        'minute': _0x2a626a["ExJGf"],
        'second': _0x2a626a["ExJGf"],
        'hour12': ![]
      })["formatToParts"](_0x10bd28),
      _0x590b89 = _0x1d9cd4 => _0x2dc877["find"](_0x1adb0e => _0x1adb0e["type"] === _0x1d9cd4)?.["value"] || '00';
    return _0x2a626a["foRjY"](_0x590b89, _0x2a626a["coiCK"]) + '/' + _0x2a626a["mlKNq"](_0x590b89, _0x2a626a["PojfV"]) + '/' + _0x2a626a["foRjY"](_0x590b89, _0x2a626a["QqsPG"]) + " - " + _0x2a626a["foRjY"](_0x590b89, _0x2a626a["thVYK"]) + ':' + _0x2a626a["Qfhur"](_0x590b89, _0x2a626a["BWoLu"]) + ':' + _0x2a626a["NsoIM"](_0x590b89, _0x2a626a["hLvSD"]);
  };
module["exports"] = async _0x3d68ae => {
  const _0x4e4eb9 = {
      'vBVBG': "https://api.github.com/repos/YOUR_NAME/vanguardmd",
      'laMAt': "VanguardBot/2.0",
      'dxGhK': function (_0x2c6032, _0x45796e, _0x5b9392) {
        return _0x2c6032(_0x45796e, _0x5b9392);
      },
      'ntGVT': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'MoWXD': "\u2503 \uD83E\uDD16 *\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16*\n",
      'iVzft': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'sWyMd': "\uD83D\uDCA5 *\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16* \uD83D\uDCA5 ",
      'AEOoy': "assets",
      'iyuRr': "backup",
      'jZcQT': "botimage.jpg",
      'hvezg': function (_0x1bf529, _0x4da3cc) {
        return _0x1bf529(_0x4da3cc);
      },
      'KWVpb': function (_0x165c9f, _0x391a2f) {
        return _0x165c9f(_0x391a2f);
      },
      'MSdVO': function (_0x1b3784, _0x212c96) {
        return _0x1b3784 + _0x212c96;
      },
      'yWDnK': function (_0x159a8d, _0x43772d) {
        return _0x159a8d + _0x43772d;
      },
      'ZsjEN': function (_0xd273ab, _0x244aaa) {
        return _0xd273ab + _0x244aaa;
      },
      'nqpsp': function (_0x2e40e1, _0x527c98) {
        return _0x2e40e1 + _0x527c98;
      },
      'XBWyQ': "\u2503 \u274C *REPO INFO*\n",
      'WJaXg': "\u2503 _Repository data temporarily unavailable_\n",
      'EbuJc': "\u2503 _Please try again later_\n",
      'aGZaw': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"
    },
    {
      sock: _0x43b5df,
      msg: _0x37cf9c,
      jid: _0x43923a,
      senderNum: _0x89921e,
      reply: _0x22c847
    } = _0x3d68ae;
  try {
    const _0x3a8d9e = tzMgr["getTzOrDefault"](_0x89921e),
      {
        data: _0x69172c
      } = await axios["get"](_0x4e4eb9["vBVBG"], {
        'headers': {
          'User-Agent': _0x4e4eb9["laMAt"]
        },
        'timeout': 0x2710
      }),
      _0x1ea871 = _0x69172c["size"],
      _0x3b1be7 = _0x69172c["html_url"] + "/fork",
      _0x152ab8 = _0x4e4eb9["dxGhK"](formatDateInTz, _0x69172c["updated_at"], _0x3a8d9e);
    let _0xb8eeef = _0x4e4eb9["ntGVT"];
    _0xb8eeef += _0x4e4eb9["MoWXD"], _0xb8eeef += _0x4e4eb9["iVzft"], _0xb8eeef += _0x4e4eb9["ntGVT"], _0xb8eeef += "\u2503 \u2729 *Name*     : " + _0x69172c["name"] + '\x0a', _0xb8eeef += "\u2503 \u2729 *Watchers* : " + (_0x69172c["subscribers_count"] || 0) + '\x0a', _0xb8eeef += "\u2503 \u2729 *Size*     : " + _0x1ea871 + " KB\n", _0xb8eeef += "\u2503 \u2729 *Updated*  : " + _0x152ab8 + '\x0a', _0xb8eeef += "\u2503 \u2729 *Timezone* : " + _0x3a8d9e + '\x0a', _0xb8eeef += "\u2503 \u2729 *Forks*    : " + _0x69172c["forks_count"] + '\x0a', _0xb8eeef += "\u2503 \u2729 *Stars*    : " + _0x69172c["stargazers_count"] + '\x0a', _0xb8eeef += _0x4e4eb9["iVzft"], _0xb8eeef += _0x4e4eb9["ntGVT"], _0xb8eeef += "\u2503 \uD83D\uDD17 *Fork and Star The Repo*\n", _0xb8eeef += "\u2503 \uD83D\uDD87\uFE0F *Repo:* " + _0x3b1be7 + '\x0a', _0xb8eeef += _0x4e4eb9["iVzft"], _0xb8eeef += _0x4e4eb9["sWyMd"];
    try {
      const _0x38b423 = path["join"](__dirname, '..', _0x4e4eb9["AEOoy"], _0x4e4eb9["iyuRr"], _0x4e4eb9["jZcQT"]);
      if (fs["existsSync"](_0x38b423)) {
        const _0x5fe061 = fs["readFileSync"](_0x38b423);
        await _0x43b5df["sendMessage"](_0x43923a, {
          'image': _0x5fe061,
          'caption': _0xb8eeef
        }, {
          'quoted': _0x37cf9c
        });
      } else await _0x4e4eb9["hvezg"](_0x22c847, _0xb8eeef);
    } catch (_0x91cdb6) {
      await _0x4e4eb9["KWVpb"](_0x22c847, _0xb8eeef);
    }
  } catch (_0x207576) {
    await _0x4e4eb9["hvezg"](_0x22c847, _0x4e4eb9["MSdVO"](_0x4e4eb9["MSdVO"](_0x4e4eb9["yWDnK"](_0x4e4eb9["yWDnK"](_0x4e4eb9["ZsjEN"](_0x4e4eb9["nqpsp"](_0x4e4eb9["ntGVT"], _0x4e4eb9["XBWyQ"]), _0x4e4eb9["iVzft"]), _0x4e4eb9["ntGVT"]), _0x4e4eb9["WJaXg"]), _0x4e4eb9["EbuJc"]), _0x4e4eb9["aGZaw"]));
  }
};
