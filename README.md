# 2026 校園回顧（Campus Rewind）

國立臺中科技大學的年度回顧網頁。選自己的班級，看這一年上了幾小時的課、最常待的教室。

純靜態網頁，不用安裝、不用後端。用 GoatCounter 匿名統計瀏覽次數，不使用 cookie，不記錄姓名、學號、IP。

## 在自己電腦上看

```bash
python3 -m http.server 8000
```

打開 http://localhost:8000

## 放上 GitHub Pages

1. 把這個資料夾的內容推到公開 repo 的 `main`。
2. Settings → Pages → Source 選 `Deploy from a branch`，選 `main` 和 `/ (root)`。
3. 網址會是 `https://帳號.github.io/repo名稱/`。
4. 換網址時，`index.html` 裡的 `og:image` 要一起改成新的完整網址，分享時才會出現預覽圖。

正式網址：https://rewind2026.nutc.edu.tw （學校 DNS 用 CNAME 指到 `aznitro.github.io`，不加 repo 名稱）。

`CNAME` 這個檔案不能刪，刪了正式網址就會打不開。

## 檔案

| 檔案 | 內容 |
|---|---|
| `index.html` | 16 頁的內容 |
| `style.css` | 樣式和動畫 |
| `app.js` | 程式和 429 班的統計（只到班級，含公開課表上的老師姓名，沒有學生的個人資料） |
| `card.js` | 在手機上把最後的卡片做成 12 秒的 IG 限動影片（配樂〈Heavenly〉），不會上傳 |
| `assets/` | 影片、字體、圖片 |

## 瀏覽統計

- 後台：GoatCounter，代碼 `nutc-rewind`。只記總次數，**不要在後台打開「逐筆紀錄」（individual pageviews）**，不然會和網站上的說明不一致。
- 記的事件：`page/02`–`page/16`（走到第幾頁）、`type/…`（學制）、`class/…`（班級，博士班不記）、`share`（按分享）。
- 校門口大電視的 QR code 網址結尾加 `?tv`，來源會顯示「校門口大電視」。
- 用途以網站上的「瀏覽統計說明」為準：不做其他研究，不用於廣告或推銷，不賣給或交給別人。

## 新年煙火

信看完後會出現，只在 2027 年 1 月（台灣時間），2 月起自動消失。程式在 `app.js` 的 `isNY()`、`fire()`。

## 背景音樂

第 1–8 頁和第 9–16 頁各一首，音量 50%，第 1 頁可以關掉。兩首已調成一樣響，並和本站畫面合成影片檔（`music-1.mp4`、`music-2.mp4`）。

## 素材與授權

- 夜晚天空：Pexels 影片 5149320（Pexels License）
- 白天天空：Mixkit 影片 51102（Mixkit License）
- 音樂：Aakash Gandhi〈Heavenly〉〈Borderless〉（YouTube 音樂庫授權，只能隨本站使用，請勿單獨取出或散布）
- 字體：Noto Serif TC、辰宇落雁體（SIL OFL 1.1）
- 影片打包：mp4-muxer（MIT，© 2023 Vanilagy）
- 地圖：Natural Earth（公有領域）
- 校名書法：國立臺中科技大學，經學校同意使用，請勿另作他用
- 卡片和第 5、7 頁部分句子：NUTC Nexus（AI），經人工修改；其他句子與程式：Claude（AI）協助

意見：nutcnexus@ad1.nutc.edu.tw
