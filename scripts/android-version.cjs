const fs = require('node:fs');
const { version } = require('../package.json');
const [, minor] = /^0\.(\d+)\.0$/.exec(version);
const name = '0.' + minor;
const code = Number(process.env.UW_VERSION_CODE ?? 10000);
if (!Number.isSafeInteger(code) || code < 10000 || code > 2100000000) {
  throw Error('Invalid Android versionCode');
}
const file = 'android/app/build.gradle';
const src = fs.readFileSync(file, 'utf8');
if (!/versionCode \d+/.test(src) || !/versionName "[^"]+"/.test(src)) {
  throw Error('Unexpected Android version configuration');
}
fs.writeFileSync(file, src.replace(/versionCode \d+/, 'versionCode ' + code)
  .replace(/versionName "[^"]+"/, 'versionName "' + name + '"'));
