"""Verify packaged web files and Android start configuration."""
import json
import sys
import zipfile
from pathlib import Path

with zipfile.ZipFile(sys.argv[1]) as package:
    config = json.loads(package.read("assets/capacitor.config.json"))
    assert config["appId"] == "com.akashi.unknownworld"
    assert config["server"] == {"appStartPath": "/novel-stage.html"}
    web = Path("www")
    for file in web.rglob("*"):
        if file.is_file():
            entry = "assets/public/" + file.relative_to(web).as_posix()
            assert package.read(entry) == file.read_bytes(), entry
    assert not any(file.lower().endswith((".keystore", ".jks", ".p12", ".pem", ".env"))
                   for file in package.namelist())
print("Android start path and packaged assets verified")
