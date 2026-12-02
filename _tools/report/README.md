# 申報版文字檔

使用者說「生成申報版的文字檔」時，為指定的那一篇文章產生單篇 Word 檔（只有文字，不含圖片），並遮蔽個資。

## 產生方式

```bash
python3 _tools/report/extract.py /tmp/report.json /文章網址slug/
node _tools/report/build.js /tmp/report.json 輸出資料夾
```

產出後轉成 PDF 看一下版面，再把 .docx 傳給使用者（不要 commit 產出的檔案）。

## 內容規則

- 開頭：文章標題、網頁標題、網址。
- 內文保留：標題（h2–h4）、段落、條列、圖說、表格列（以「｜」分隔）。
- 不放：圖片、選單、頁首頁尾、目錄、按鈕、回頂端鈕。

## 遮蔽規則（幾個字就幾個 o）

| 原文 | 改成 |
|---|---|
| 中文姓名 | ooo |
| KiKi（不分大小寫） | oooo |
| 英文姓 | ooooo |
| 手機 | oooo-ooo-ooo |
| LINE ID | ooooooo |
| 員工編號（信箱、No.、SnY 推薦碼） | oooo |
| 個人分機 | oooo |

- 網址不遮（含 hiiamkiki.com、YouTube、IG、FB 網址）。
- 不遮：公司電話、公司地址、許可證字號、交易室分機。
- 檔名也套用遮蔽。
- 實際比對字串寫在 `extract.py` 的 `MASK`。
