# Project-Cache · 生存知識庫

[English](README.md) · **繁體中文**

一個離線優先的實用生存及應急知識網站，提供**繁體中文**及**英文**兩個版本，內容全球通用。

只要開啟網站一次，之後即使沒有網絡也可以繼續閱讀，而這正是最需要這類資訊的時候。

> [!WARNING]
> **本站內容並非醫療或專業意見，亦不能取代緊急服務。**
> 遇到緊急情況，請先致電當地緊急電話（例如 112、911 或 999）。
> 所有文章均為**初稿，尚未經**醫護、救援或安全專業人士**審閱**，可能有錯漏。如與你所在地的官方指引不同，請以官方指引為準。詳見[免責聲明](#免責聲明)。

## 內容

共 14 篇文章，每篇均有中英文版本：

| # | 主題 | # | 主題 |
|---|---|---|---|
| 1 | 急救 | 8 | 風暴及水災 |
| 2 | 食水：儲存、過濾與消毒 | 9 | 火警及疏散 |
| 3 | 應急包及家居儲備清單 | 10 | 通訊及求救訊號 |
| 4 | 停電及停水 | 11 | 酷熱天氣 |
| 5 | 生火與庇護所 | 12 | 迷路時怎麼辦 |
| 6 | 個人衞生及傳染病預防 | 13 | 沒有 GPS 時辨認方向 |
| 7 | 食物儲備及無電煮食 | 14 | 心理急救 |

內容以**全球適用**為原則：不提及個別國家的熱線、機構或預警系統，而是以「當地緊急電話」、「當地氣象部門」等說法代替。

## 特點

- **離線可用**：首次瀏覽時，Service Worker 會儲存所有頁面（PWA），亦可加到手機主畫面。
- **中英雙語**：每篇文章均有中英文版本，並互相連結。
- **簡潔輕巧**：第一版為純文字，任何手機都能閱讀；不追蹤用戶，不連接任何外部網站。
- **零依賴**：建置只需 Node.js 18 或以上版本，毋須 `npm install`。

計劃中：更精美的介面，以及之後的翻書式瀏覽效果。

## 快速開始

```sh
git clone <本 repository>
cd Project-Cache
npm run build   # content/ → dist/
npm run serve   # http://localhost:8080
npm run dev     # 建置並啟動本地伺服器
```

如要在手機上離線使用，請把 `dist/` 資料夾部署到任何支援 **https** 的靜態網站寄存服務（例如 GitHub Pages、Netlify 或 Cloudflare Pages），開啟一次即可；亦可選擇「加至主畫面」。Service Worker 只能在 `https://` 或 `localhost` 上運作。

內容更新後，下次瀏覽時會自動下載新版本。

## 專案結構

```
content/
  en/01-first-aid.md     英文文章
  zh/01-first-aid.md     中文文章（slug 相同即互為翻譯）
static/                  CSS、JS、圖示、manifest（原樣複製到 dist/）
scripts/
  build.mjs              生成 HTML 頁面、content.json 及 sw.js
  markdown.mjs           簡易 Markdown 轉換器
  sw.template.js         Service Worker（預先快取全部內容，優先使用快取）
  serve.mjs              本地測試伺服器
site.config.json         各語言的介面文字（網站名稱、標籤、免責聲明）
REVIEW.md                供專業人士使用的審閱清單
dist/                    建置結果（不納入 git），部署此資料夾即可
```

### 撰寫文章

每篇文章是一個附有 front matter 的 Markdown 檔案：

```md
---
title: 急救
slug: first-aid          # zh/ 及 en/ 使用相同 slug，兩個版本便會互相連結
order: 1                 # 在目錄中的次序
summary: 一句簡介
status: draft            # 顯示「未經審閱」提示
sources:
  - 資料來源（及其授權）
---

## 小標題               ← 每個 ## 會成為獨立的 <section>
- 項目符號、**粗體**、[連結](https://…)
> 警告框
```

如文章只有一種語言版本，建置時會發出警告。每個 `##` 段落及 `dist/content.json` 為日後的新介面預留接口，毋須改動內容。

## 誠邀審閱

最有價值的協助，是由受過專業訓練的人士核對內容，包括醫生、護士、救護員、藥劑師、急救導師、公共衞生、食物安全及消防安全專業人員，以及搜救義工。

- **[REVIEW.md](REVIEW.md)** 逐項列出每篇文章需要核對的地方，風險最高的項目（P1）排在最前。
- **[CONTRIBUTING.md](CONTRIBUTING.md)** 說明如何提交審閱結果。你不需要懂 Git，用「Content review / 內容審閱」表格開一個 issue 就足夠。
- 發現錯誤？請用「Content error / 內容錯誤」表格開 issue。如錯誤可能導致嚴重傷害，請標示為緊急。

## 資料來源

文章以**公有領域**資料及原創文字為基礎，包括：

- 美國陸軍 FM 21-76《Survival Manual》（1992）及 FM 3-25.26《Map Reading and Land Navigation》
- 美國疾病控制及預防中心（CDC）、FEMA / Ready.gov、美國消防管理局、美國農業部、美國國家氣象局、美國國家公園管理局、SAMHSA

世界衞生組織（WHO）、國際紅十字與紅新月會聯合會（IFRC）等機構的資料**只作參考**：用作核對觀點，但從不抄錄原文。每篇文章均在 front matter 及頁末列出資料來源。

## 授權

本 repository 採用兩種授權：

| 範圍 | 授權 | 檔案 |
|---|---|---|
| 文字內容（`content/`）及說明文件 | [創用 CC 姓名標示─相同方式分享 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hant)（CC BY-SA 4.0） | [LICENSE-CONTENT](LICENSE-CONTENT) |
| 程式碼（`scripts/`、`static/`、設定檔） | [MIT](https://opensource.org/license/mit) | [LICENSE](LICENSE) |

簡單來說，你可以複製、翻譯、列印、改編及分享內容（包括商業用途），條件是**註明出處為 Project-Cache**、附上授權連結、說明是否有修改，並以相同授權分享你的改編版本。原本屬於公有領域的資料來源仍然屬於公有領域。

## 免責聲明

本站資訊只供一般參考及教育用途，並非醫療、法律或其他專業意見，亦不能取代專業訓練、專業護理，或緊急服務及當地政府的指示。每個情況都不同，相關指引亦會隨時間更新。內容按「現狀」提供，不附帶任何形式的保證；作者及貢獻者對因使用本站內容而引致的任何損失或傷害，概不負責。請運用自己的判斷，並盡可能接受正式的急救訓練。
