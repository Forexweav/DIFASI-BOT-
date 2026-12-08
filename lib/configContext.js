const {
    AsyncLocalStorage
  } = require("async_hooks"),
  configContext = new AsyncLocalStorage();
function get() {
  const _0x6cf2db = configContext["getStore"]();
  if (!_0x6cf2db) return {};
  return _0x6cf2db;
}
function run(_0x59eb38, _0x25d4c2) {
  return configContext["run"](_0x59eb38, _0x25d4c2);
}
module["exports"] = {
  'get': get,
  'run': run
};
