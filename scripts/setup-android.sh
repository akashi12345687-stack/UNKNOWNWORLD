#!/usr/bin/env bash
set -Eeuo pipefail
umask 077
R=${UW_ROOT:-/workspace/.unknownworld}
[[ "$R" = /* && "$R" != / ]] || exit 2
mkdir -p "$R/logs"
exec 9>"$R/setup.lock"
flock 9
log=$(mktemp "$R/logs/$(date -u +%Y%m%dT%H%M%SZ).XXXXXX")
echo "UNKNOWNWORLD log $log"
exec > >(sed -E '/^(Picked up (JAVA_TOOL_OPTIONS|_JAVA_OPTIONS)|NOTE: Picked up JDK_JAVA_OPTIONS):/d' | tee -a "$log") 2>&1
echo RUNNING > "$R/status"
trap 'rc=$?; if ((rc)); then echo "FAILED $rc" > "$R/status"; echo "FAILED exit=$rc"; fi' EXIT
echo "START $(date -u) uw-1"
node -e 'if (+process.versions.node.split(".")[0]<20) process.exit(1)'
node -v
npm -v
D=$(mktemp -d "$R/stage.XXXXXX")
fetch(){
  curl --proto '=https' --proto-redir '=https' -fsSL --retry 3 "$1" -o "$D/archive"
  echo "$2  $D/archive" | sha256sum -c -
}
if [[ ! -x $R/jdk/bin/javac ]]; then
  fetch 'https://github.com/adoptium/temurin21-binaries/releases/download/jdk-21.0.13.1%2B2/OpenJDK21U-jdk_x64_linux_hotspot_21.0.13.1_2.tar.gz' bb8a93f9ae6e7a693b2b721e85dbeff26ae1a77447985a8d7afcdd9c7cf6222e
  mkdir "$D/jdk"
  tar xzf "$D/archive" --strip-components=1 -C "$D/jdk"
  mv -T "$D/jdk" "$R/jdk"
fi
if [[ ! -x $R/sdk/cmdline-tools/latest/bin/sdkmanager ]]; then
  fetch https://dl.google.com/android/repository/commandlinetools-linux-13114758_latest.zip 7ec965280a073311c339e571cd5de778b9975026cfcbe79f2b1cdcb1e15317ee
  unzip -q "$D/archive" -d "$D"
  mkdir -p "$R/sdk/cmdline-tools"
  mv -T "$D/cmdline-tools" "$R/sdk/cmdline-tools/latest"
fi
if [[ -f $D/archive ]]; then unlink "$D/archive"; fi
rmdir "$D"
cat > "$R/env.sh.new" <<'ENV'
root=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd) || return 1
export JAVA_HOME="$root/jdk"
export ANDROID_HOME=$root/sdk
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export GRADLE_USER_HOME=$root/gradle
export ANDROID_USER_HOME=$root/android-user
export npm_config_cache=$root/npm
_uw_path="$JAVA_HOME/bin:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/build-tools/34.0.0"
case "$PATH:" in "$_uw_path:"*) ;; *) export PATH="$_uw_path:$PATH";; esac
if [[ ! -v _UW_BASE ]]; then export _UW_BASE="${JAVA_TOOL_OPTIONS:-}"; fi
_uw_opts=$(python3 - <<'PY'
import os,re,urllib.parse
opts=[]
store='/etc/ssl/certs/java/cacerts'
if os.path.isfile(store) and os.path.getsize(store):
    opts.append('-Djavax.net.ssl.trustStore='+store)
elif not os.path.isfile(os.path.join(os.environ['JAVA_HOME'],'lib/security/cacerts')):
    raise SystemExit('No usable Java certificate store')
for proto in ('http','https'):
    raw=os.getenv(proto.upper()+'_PROXY') or os.getenv(proto+'_proxy')
    if not raw: continue
    p=urllib.parse.urlsplit(raw)
    if p.scheme!='http' or not re.fullmatch('[a-zA-Z0-9.-]+',p.hostname or '') or p.username is not None:
        raise SystemExit('Unsupported proxy configuration')
    opts.extend([f'-D{proto}.proxyHost={p.hostname}',f'-D{proto}.proxyPort={p.port or 80}'])
print(' '.join(opts))
PY
) || return 1
if [[ -s /etc/ssl/certs/java/cacerts ]]; then
  echo "Using system CA store" >&2
else
  test -s "$JAVA_HOME/lib/security/cacerts" || return 1
  echo "Using Temurin CA store" >&2
fi
export JAVA_TOOL_OPTIONS="${_UW_BASE:+$_UW_BASE }$_uw_opts"
unset _uw_opts _uw_path root
ENV
mv "$R/env.sh.new" "$R/env.sh"
source "$R/env.sh"
java -version
javac -version
sdkmanager --version
# A hosted runner may already hold an accepted SDK license.
if [[ -n ${UW_LICENSE_DIR:-} && -s $UW_LICENSE_DIR/android-sdk-license && ! -s $ANDROID_HOME/licenses/android-sdk-license ]]; then
  mkdir -p "$ANDROID_HOME/licenses"
  cp "$UW_LICENSE_DIR/android-sdk-license" "$ANDROID_HOME/licenses/"
fi
if [[ ! -s $ANDROID_HOME/platforms/android-35/android.jar || ! -x $ANDROID_HOME/build-tools/34.0.0/apksigner || ! -x $ANDROID_HOME/platform-tools/adb ]]; then
  packages=('platforms;android-35' 'build-tools;34.0.0' platform-tools)
  if [[ ${UW_ACCEPT_ANDROID_LICENSES:-0} == 1 ]]; then
    sdkmanager --sdk_root="$ANDROID_HOME" "${packages[@]}" < <(yes)
  else
    sdkmanager --sdk_root="$ANDROID_HOME" "${packages[@]}" </dev/null
  fi
fi
test -s "$ANDROID_HOME/platforms/android-35/android.jar"
grep -Eq '^AndroidVersion.ApiLevel=35[[:space:]]*$' "$ANDROID_HOME/platforms/android-35/source.properties"
grep -Eq '^Pkg.Revision=34[.]0[.]0[[:space:]]*$' "$ANDROID_HOME/build-tools/34.0.0/source.properties"
javac -version | grep '^javac 21[.]'
aapt2 version
apksigner version
adb version
echo "SUCCESS uw-1 $(date -u) $log" > "$R/status"
cat "$R/status"
