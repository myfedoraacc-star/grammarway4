"""Build the single-file app: inline src/ data and script into src/shell.html -> index.html."""
from pathlib import Path

root = Path(__file__).parent
src = root / "src"
page = (src / "shell.html").read_text(encoding="utf-8")
data = "".join((src / f).read_text(encoding="utf-8") + "\n" for f in ["data1.js", "data2.js", "data3.js", "lists.js", "cards.js", "topics.js", "examples.js", "ex1.js", "ex2.js", "ex3.js", "tests1.js", "tests2.js", "tests3.js"])
app = (src / "app.js").read_text(encoding="utf-8")
page = page.replace("<!--DATA-->", "<script>\n" + data + "</script>")
page = page.replace('<script src="app.js"></script>', "<script>\n" + app + "</script>")
(root / "index.html").write_text(page, encoding="utf-8")
print(f"built index.html ({len(page):,} bytes)")
