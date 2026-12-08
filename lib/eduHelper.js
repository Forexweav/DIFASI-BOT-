const axios = require("axios"),
  BASE_URL = "https://apiskeith2-production-3020.up.railway.app/education";
async function fetchEduData(_0x2ec183, _0x23d319 = '') {
  const _0x1c74ec = {
      'oqrtg': function (_0x2be43f, _0x4c76dd) {
        return _0x2be43f(_0x4c76dd);
      },
      'esWLh': "Failed to fetch data from education API"
    },
    _0x40f25c = "https://apiskeith2-production-3020.up.railway.app/education" + _0x2ec183 + (_0x23d319 ? "?q=" + _0x1c74ec["oqrtg"](encodeURIComponent, _0x23d319) : ''),
    {
      data: _0xfc9cd
    } = await axios["get"](_0x40f25c, {
      'timeout': 0x3a98
    });
  if (!_0xfc9cd || !_0xfc9cd["status"]) throw new Error(_0xfc9cd?.["error"] || _0x1c74ec["esWLh"]);
  return _0xfc9cd["result"];
}
module["exports"] = {
  'fetchEduData': fetchEduData
};
