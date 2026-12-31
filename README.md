# 2027 跨年直播遙控器 · 台／中／日／韓跨年

公開網站 https://yoyosnart.github.io/nye2027-cn/

使用 Node.js 在專案目錄執行 `node preview.cjs`，用瀏覽器開啟 http://127.0.0.1:18277/。YouTube 內嵌需要有效的 HTTP 來源資訊。請使用網站或本機伺服器，直接雙擊 HTML 檔可能無法播放。

靜態網站部署需要 index.html、style.css、lights.js、shows.js、remote.js、bold.woff2、neon.woff2 和兩份 OFL 授權檔。無需編譯，可直接拖放或部署至 Cloudflare Pages、Netlify Drop、Vercel 或 GitHub Pages 等靜態託管服務，即可把公開網址分享給朋友。

活動日期為 2026 年 12 月 31 日至 2027 年 1 月 1 日。全部頻道集中於同一頁面，採用台灣時間 UTC+8，日本與韓國活動時間已換算（當地午夜為台灣 23:00）。公開頁支援 `#頻道編號` 直達連結（例如 `#2` 直達台東跨年），亦相容舊版 `#shows`、`#korea`、`#japan`、`#vtuber`、`#world` 連結。點擊播放區的「分享這台」即可呼叫系統分享或複製目前頻道的直達連結。

節目表及官方影片代碼在 shows.js：
- **熱門主舞台（單頁置頂）**：Bilibili《2026 最美的夜》、台東跨年《東漂去旅行》（`tE_Ggfhwon0`）、第77回 NHK 紅白歌合戰（企鵝直播間 `10208625`，若內嵌受限可點「另開企鵝直播 ↗」）、企鵝妹 Jinnytty YT 跨年活動（`Ty50dVSgR_Q`）、KBS LIGHT NOW、光化門 QWER、三陟 Ailee／高耀太、釜山廣安里、北京／江蘇／央視／羅輯思維、首爾 DDP 張基河煙火與普信閣敲鐘。
- **Bilibili《2026 最美的夜》**：前 10 組依實播單品順序對齊時間軸（19:30–20:35），其餘 29 組依官方全拼完整節目單收錄（共 39 組）。
- **北京、江蘇、央視**：按節目單順序，依各組曲目數分配估計時間，協助選台；實際進度可能因廣告、轉場及串流延遲而不同。
- **MBC 歌謠大祭典**：無免費 YouTube 官方全程直播（台灣由 TVBS／CATCHPLAY+ 轉播）。
- **hololive 官方主台**：按公布時段切換標題。

按數字鍵或點選頻道可直接更換內嵌播放器。按 Esc 關閉播放。頁面只在使用者選台後載入外部播放器，實際可用性取決於播放平台與瀏覽器。煙火提醒需要保持網頁開啟。

版面及煙火轉播資料參考 https://nye2027-party.pages.dev/ 。字型為 Google Fonts 的 Noto Sans TC 及 Tilt Neon 子集，依 SIL Open Font License 發布。
