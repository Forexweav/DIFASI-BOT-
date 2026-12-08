const axios = require("axios");
module["exports"] = async _0x1e65dd => {
  const _0x5f230c = {
      'ThYyc': "4902c0f2550f58298ad4146a92b65e10",
      'KAIfo': function (_0x4e8722, _0x32388b) {
        return _0x4e8722(_0x32388b);
      },
      'FhQfO': function (_0x27ecc3, _0x53b8be) {
        return _0x27ecc3 + _0x53b8be;
      },
      'bJsCC': function (_0x515996, _0x3bbf68) {
        return _0x515996 + _0x3bbf68;
      },
      'yDZAI': function (_0x4f79ce, _0x446106) {
        return _0x4f79ce + _0x446106;
      },
      'PHxAl': function (_0x2e41be, _0x19bd8b) {
        return _0x2e41be + _0x19bd8b;
      },
      'FZjDJ': function (_0x30efd0, _0x46a992) {
        return _0x30efd0(_0x46a992);
      },
      'iToYI': function (_0x18f2c4, _0x4d904e) {
        return _0x18f2c4(_0x4d904e);
      },
      'wYqwC': function (_0x5aa24d, _0x4d6476) {
        return _0x5aa24d + _0x4d6476;
      },
      'SJdTd': function (_0x10ab54, _0x135e86) {
        return _0x10ab54 + _0x135e86;
      },
      'GiEjF': function (_0xc99f7c, _0x3f65b6) {
        return _0xc99f7c + _0x3f65b6;
      },
      'ciRYi': "Weather command error:",
      'VtUep': function (_0x2292f6, _0x2deb87) {
        return _0x2292f6 === _0x2deb87;
      },
      'nAihq': "\u274C *Error:* City not found. Please check the spelling."
    },
    {
      reply: _0x23f9b4,
      args: _0x9099c9,
      prefix: _0x53550f,
      command: _0x306400
    } = _0x1e65dd,
    _0x1aea10 = _0x9099c9["join"]('\x20'),
    _0x496f72 = _0x5f230c["ThYyc"];
  if (!_0x1aea10) return _0x5f230c["KAIfo"](_0x23f9b4, _0x5f230c["FhQfO"](_0x5f230c["FhQfO"](_0x5f230c["bJsCC"](_0x5f230c["yDZAI"](_0x5f230c["PHxAl"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \u2601\uFE0F *VANGUARD WEATHER*\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "*Usage:* `" + _0x53550f + _0x306400 + " <city_name>`\n"), "*Example:* `" + _0x53550f + _0x306400 + " Kampala`\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"));
  await _0x5f230c["FZjDJ"](_0x23f9b4, "\uD83D\uDCE1 *Requesting satellite data for " + _0x1aea10 + "...*");
  try {
    const _0x505eba = "https://api.openweathermap.org/data/2.5/weather?q=" + _0x5f230c["iToYI"](encodeURIComponent, _0x1aea10) + "&appid=" + _0x496f72 + "&units=metric",
      _0x4b9625 = await axios["get"](_0x505eba),
      _0x347a19 = _0x4b9625["data"],
      _0x410664 = _0x5f230c["yDZAI"](_0x5f230c["wYqwC"](_0x5f230c["PHxAl"](_0x5f230c["yDZAI"](_0x5f230c["SJdTd"](_0x5f230c["bJsCC"](_0x5f230c["FhQfO"](_0x5f230c["GiEjF"](_0x5f230c["wYqwC"](_0x5f230c["yDZAI"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \uD83D\uDEF0\uFE0F *WEATHER REPORT: " + _0x347a19["name"] + '*\x0a'), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "\u2503 \uD83C\uDF26\uFE0F *Condition:* " + _0x347a19["weather"][0]["description"] + '\x0a'), "\u2503 \uD83C\uDF21\uFE0F *Temp:* " + _0x347a19["main"]["temp"] + "\xB0C\n"), "\u2503 \uD83C\uDF21\uFE0F *Feels Like:* " + _0x347a19["main"]["feels_like"] + "\xB0C\n"), "\u2503 \uD83D\uDCA7 *Humidity:* " + _0x347a19["main"]["humidity"] + '%\x0a'), "\u2503 \uD83C\uDF2C\uFE0F *Wind Speed:* " + _0x347a19["wind"]["speed"] + " m/s\n"), "\u2503 \uD83C\uDF0D *Country:* " + _0x347a19["sys"]["country"] + '\x0a'), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Environmental Scan_");
    await _0x5f230c["FZjDJ"](_0x23f9b4, _0x410664);
  } catch (_0x3a051c) {
    console["error"](_0x5f230c["ciRYi"], _0x3a051c);
    if (_0x5f230c["VtUep"](_0x3a051c["response"]?.["status"], 404)) return _0x5f230c["iToYI"](_0x23f9b4, _0x5f230c["nAihq"]);
    await _0x5f230c["iToYI"](_0x23f9b4, "\u274C *System Error:* " + _0x3a051c["message"]);
  }
};
