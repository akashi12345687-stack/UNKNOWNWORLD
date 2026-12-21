"""Verify signed APK identity without printing credentials or package contents."""
import argparse
import re
import subprocess
import sys
from pathlib import Path

APP = 'com.akashi.unknownworld'


def identity(apk):
    info = subprocess.check_output(['aapt', 'dump', 'badging', apk], text=True)
    package = re.search(r"^package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'", info)
    if not package or package[1] != APP:
        raise ValueError('Unexpected application ID')
    report = subprocess.check_output(['apksigner','verify','--print-certs', apk], text=True)
    signers = re.findall(r'^Signer #\d+ certificate SHA-256 digest: ([0-9a-f]{64})$', report, re.M)
    if len(signers) != 1:
        raise ValueError('Expected a single verified signer')
    return int(package[2]), package[3], signers[0]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('apk', type=Path)
    parser.add_argument('--installed', type=Path, help='Original or installed base APK')
    parser.add_argument('--pin')
    parser.add_argument('--code', type=int)
    parser.add_argument('--version')
    args = parser.parse_args()
    code, name, signer = identity(args.apk)
    print(f'{APP} versionCode={code} versionName={name} certificate SHA-256={signer}')
    if args.pin is not None and signer != args.pin:
        raise ValueError('Signing certificate mismatch')
    if args.code is not None and code != args.code:
        raise ValueError('Unexpected versionCode')
    if args.version is not None and name != args.version:
        raise ValueError('Unexpected versionName')
    if args.installed:
        old, _, previous = identity(args.installed)
        if signer != previous:
            raise ValueError('Different signer: do not uninstall or overwrite the installed app')
        if code <= old:
            raise ValueError('versionCode must increase')
        print(f'Update metadata compatible: {old} -> {code}')


if __name__ == '__main__':
    try:
        main()
    except (ValueError, subprocess.CalledProcessError) as e:
        sys.exit(str(e))
