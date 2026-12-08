const {
    getContactsDb
  } = require("../lib/contactsDatabase"),
  fs = require('fs'),
  path = require("path"),
  os = require('os');
module["exports"] = async _0x28bf4b => {
  const _0x407356 = {
      'bQYUo': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'RoTAn': function (_0x5b7c57, _0xc58550) {
        return _0x5b7c57(_0xc58550);
      },
      'HWldt': function (_0x397ac0) {
        return _0x397ac0();
      },
      'mMFGx': "SELECT * FROM contacts ORDER BY last_updated DESC",
      'JQvdL': function (_0x47ab68, _0x2a3834) {
        return _0x47ab68 === _0x2a3834;
      },
      'xkoIq': "SELECT * FROM contacts",
      'qiqGd': "contacts",
      'jSmPF': "contacts.json",
      'ZAsGV': "utf8",
      'btJbp': function (_0x5b7a20, _0x37e1d4) {
        return _0x5b7a20 === _0x37e1d4;
      },
      'xMuBB': "\u274C No contacts found in database",
      'luSCd': "application/json",
      'gDphf': "[contactsdump]",
      'GJbZg': function (_0x56bd40, _0x1b1164) {
        return _0x56bd40 + _0x1b1164;
      },
      'varke': "\u274C Error exporting contacts: "
    },
    {
      sock: _0x42a65c,
      jid: _0x4877bd,
      msg: _0x63590c,
      reply: _0x556bbb,
      react: _0x57ed87
    } = _0x28bf4b,
    _0x2adb1e = _0x407356["bQYUo"];
  await _0x407356["RoTAn"](_0x57ed87, '⏳'), await _0x407356["RoTAn"](_0x556bbb, "\uD83D\uDCC7 *Exporting " + _0x2adb1e + " contacts...*");
  try {
    const _0x426bbc = _0x407356["HWldt"](getContactsDb);
    let _0x299914 = [];
    if (_0x426bbc["prepare"]) {
      const _0xa41c83 = _0x426bbc["prepare"](_0x407356["mMFGx"]);
      _0x299914 = _0xa41c83["all"] ? _0xa41c83["all"]() : [], _0x407356["JQvdL"](_0x299914["length"], 0) && _0x426bbc["transaction"] && (_0x299914 = _0x426bbc["prepare"](_0x407356["xkoIq"])["getAll"]?.() || []);
    }
    if (_0x407356["JQvdL"](_0x299914["length"], 0)) {
      const _0x6b80aa = path["join"](__dirname, '..', _0x407356["qiqGd"], _0x407356["jSmPF"]);
      if (fs["existsSync"](_0x6b80aa)) {
        const _0x23fe5d = fs["readFileSync"](_0x6b80aa, _0x407356["ZAsGV"]),
          _0x557c5b = JSON["parse"](_0x23fe5d);
        _0x299914 = _0x557c5b["contacts"] || [];
      }
    }
    if (_0x407356["btJbp"](_0x299914["length"], 0)) return await _0x407356["RoTAn"](_0x57ed87, '❌'), _0x407356["RoTAn"](_0x556bbb, _0x407356["xMuBB"]);
    const _0x15abb0 = {
        'exported_at': new Date()["toISOString"](),
        'total_contacts': _0x299914["length"],
        'bot': _0x2adb1e,
        'contacts': _0x299914
      },
      _0x45e7af = path["join"](os["tmpdir"](), "contacts_" + Date["now"]() + ".json");
    fs["writeFileSync"](_0x45e7af, JSON["stringify"](_0x15abb0, null, 2)), await _0x42a65c["sendMessage"](_0x4877bd, {
      'document': fs["readFileSync"](_0x45e7af),
      'fileName': "phina_contacts_" + _0x299914["length"] + ".json",
      'mimetype': _0x407356["luSCd"],
      'caption': "\u2705 *Contacts Export Complete*\n\n\uD83D\uDCCA *Total:* " + _0x299914["length"] + "\n\uD83D\uDCC5 *Exported:* " + new Date()["toLocaleString"]()
    }, {
      'quoted': _0x63590c
    }), fs["unlinkSync"](_0x45e7af), await _0x407356["RoTAn"](_0x57ed87, '✅');
  } catch (_0x9bfa32) {
    console["error"](_0x407356["gDphf"], _0x9bfa32), await _0x407356["RoTAn"](_0x57ed87, '❌'), _0x407356["RoTAn"](_0x556bbb, _0x407356["GJbZg"](_0x407356["varke"], _0x9bfa32["message"]));
  }
};
