const {
    triggerReload
  } = require("../functions/watcher"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x37022a => {
  const _0x456566 = {
      'xiVln': function (_0x161a47) {
        return _0x161a47();
      },
      'MwmSn': function (_0x23dbc0, _0x34c49d) {
        return _0x23dbc0(_0x34c49d);
      },
      'JsLeI': "\u274C Owner only!",
      'TmmKH': function (_0x18800c, _0x3bfc2b) {
        return _0x18800c(_0x3bfc2b);
      },
      'ZqeRs': "\u274C This command only works on the Master bot.",
      'pabDc': "developer.js",
      'EoRZO': "\u274C Reload is only available in development mode.",
      'gtWky': "\uD83D\uDD04 *Hot Reloading...*\n_Bot will be back online in 1 second._",
      'VjCRq': function (_0x3b2e5a, _0x5acadc, _0x4f65c7) {
        return _0x3b2e5a(_0x5acadc, _0x4f65c7);
      }
    },
    {
      reply: _0x39f462,
      isOwner: _0x2e6a6a,
      isMaster: _0x18b526
    } = _0x37022a;
  if (!_0x2e6a6a) return _0x456566["MwmSn"](_0x39f462, _0x456566["JsLeI"]);
  if (!_0x18b526) return _0x456566["TmmKH"](_0x39f462, _0x456566["ZqeRs"]);
  const _0x2bfde0 = fs["existsSync"](path["join"](__dirname, '..', _0x456566["pabDc"]));
  if (!_0x2bfde0) return _0x456566["TmmKH"](_0x39f462, _0x456566["EoRZO"]);
  await _0x456566["TmmKH"](_0x39f462, _0x456566["gtWky"]), _0x456566["VjCRq"](setTimeout, () => {
    _0x456566["xiVln"](triggerReload);
  }, 1000);
};
