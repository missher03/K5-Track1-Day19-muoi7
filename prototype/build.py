"""Tạo prototype từ prototype/src.

Chạy:  python prototype/build.py
- prototype/index.html: bản gộp, mở ra có màn hình chọn A/B/C và ô "Đổi option" trong ứng dụng.
- prototype/option-a|b|c/index.html: từng option riêng.
Sửa giao diện hoặc dữ liệu trong prototype/src rồi chạy lại để mọi bản luôn giống nhau.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
shell = (SRC / "shell.html").read_text(encoding="utf-8")
css = (SRC / "style.css").read_text(encoding="utf-8")
js = (SRC / "app.js").read_text(encoding="utf-8")
chooser = (SRC / "chooser.js").read_text(encoding="utf-8")

PICK = "(location.hash.slice(1).toUpperCase().match(/^[ABC]$/)||[''])[0]"
OUT = [
    (ROOT / "index.html", "Sổ họp · Prototype A/B/C", PICK, "true", chooser + "\nif(!OPTION)chooser();else\n" + js),
    (ROOT / "option-a" / "index.html", "Sổ họp · Option A", "'A'", "false", js),
    (ROOT / "option-b" / "index.html", "Sổ họp · Option B", "'B'", "false", js),
    (ROOT / "option-c" / "index.html", "Sổ họp · Option C", "'C'", "false", js),
]

for path, title, opt, multi, code in OUT:
    html = (shell.replace("__CSS__", css).replace("__JS__", code)
            .replace("__OPTION__", opt).replace("__MULTI__", multi).replace("__TITLE__", title))
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(html, encoding="utf-8")
    print("built", path.relative_to(ROOT.parent).as_posix())
