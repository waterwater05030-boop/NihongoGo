# NihongoGo - 日本旅遊學習助手

<div align="center">

![NihongoGo](https://img.shields.io/badge/NihongoGo-日本旅遊助手-FF5A5F?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.1-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF?style=for-the-badge&logo=vite)

**專為旅遊者設計的日文學習 Web 應用程式**

[功能特色](#功能特色) • [快速開始](#快速開始) • [專案結構](#專案結構) • [技術架構](#技術架構)

</div>

---

## 專案簡介

**NihongoGo** 是一款專為計劃前往日本旅遊的學習者設計的互動式日語學習應用程式。透過手機優先的設計理念，提供假名學習、實用旅遊會話、語音朗讀及互動測驗等功能，讓您在出發前快速掌握旅遊日語的核心技能。

### 為什麼選擇 NihongoGo？

- **手機優先設計** - 完美適配手機螢幕，隨時隨地學習
- **語音朗讀功能** - 內建 TTS 語音系統，正確學習發音
- **情境分類學習** - 依照實際旅遊場景分類短語
- **系統化學習路徑** - 6個月完整學習計畫
- **互動測驗系統** - 透過遊戲化測驗鞏固學習成果

---

## 功能特色

### 1. 學習路線圖 (Roadmap)

提供完整的 **6個月學習計畫**，分為三大階段：

| 階段 | 時程 | 學習重點 |
|------|------|----------|
| **Phase 1: 基礎奠定** | 第 1-2 個月 | 五十音（平假名與片假名）記憶與發音 |
| **Phase 2: 旅遊生存** | 第 3 個月 | 核心旅遊會話：購物、點餐、問路 |
| **Phase 3: 文法與沉浸** | 第 4-6 個月 | 基礎文法 (N5/N4) 與沉浸式學習 |

### 2. 假名學習 (Kana)

- **平假名（Hiragana）** - 完整的五十音表
- **片假名（Katakana）** - 常用片假名字符
- **互動式學習** - 點擊即可發音，加深記憶
- **羅馬拼音對照** - 輔助初學者學習

### 3. 旅遊會話短語 (Phrases)

精選 **60+ 實用旅遊短語**，依情境分為四大類別：

#### 基礎萬用（Universal）
- 問候語、道歉、感謝等日常用語
- 包含：すみません、ありがとうございます、わかりません 等

#### 購物血拼（Shopping）
- 購物、殺價、退稅相關用語
- 包含：いくらですか、免税できますか、試着できますか 等

#### 美食饗宴（Dining）
- 點餐、結帳、餐廳常用語
- 包含：お会計お願いします、英語のメニューはありますか 等

#### 交通求助（Help）
- 問路、求助、交通相關用語
- 包含：トイレはどこですか、駅はどこですか 等

**每個短語包含：**
- 日文原文
- 羅馬拼音
- 中文翻譯
- 一鍵語音朗讀

### 4. 互動測驗 (Quiz)

- **隨機題目** - 從短語庫隨機抽選測驗題目
- **即時回饋** - 答題後立即顯示正確答案
- **進度追蹤** - 顯示答題進度和正確率

---

## 快速開始

### 環境需求

- **Node.js** 16.0 或以上版本
- **npm** 或 **yarn** 套件管理器

### 安裝步驟

1. **Clone 專案到本地**
```bash
git clone https://github.com/waterwater05030-boop/NihongoGo.git
cd NihongoGo
```

2. **安裝相依套件**
```bash
npm install
```

3. **設定環境變數**（可選）

如果需要使用 Gemini API，請在 `.env.local` 檔案中設定：
```bash
GEMINI_API_KEY=your_api_key_here
```

4. **啟動開發伺服器**
```bash
npm run dev
```

5. **開啟瀏覽器**

訪問 `http://localhost:5173` 即可開始使用！

### 建置生產版本

```bash
npm run build
```

建置完成的檔案會輸出到 `dist/` 目錄。

### 預覽生產版本

```bash
npm run preview
```

---

## 專案結構

```
NihongoGo/
├── components/              # React 元件
│   ├── BottomNav.tsx       # 底部導航列
│   ├── KanaView.tsx        # 假名學習頁面
│   ├── PhraseView.tsx      # 旅遊短語頁面
│   ├── QuizView.tsx        # 測驗頁面
│   └── RoadmapView.tsx     # 學習路線圖頁面
├── services/               # 服務模組
│   └── audioService.ts     # TTS 語音服務
├── App.tsx                 # 主應用元件
├── constants.tsx           # 常數資料（假名、短語、路線圖）
├── types.ts                # TypeScript 型別定義
├── index.tsx              # 應用程式進入點
├── index.html             # HTML 模板
├── vite.config.ts         # Vite 配置
├── tsconfig.json          # TypeScript 配置
├── package.json           # 專案相依套件
└── README.md              # 專案說明文件
```

---

## 技術架構

### 核心技術棧

| 技術 | 版本 | 說明 |
|------|------|------|
| **React** | 19.2.1 | UI 框架 |
| **TypeScript** | 5.8.2 | 型別安全的 JavaScript |
| **Vite** | 6.2.0 | 快速的前端建置工具 |
| **Lucide React** | 0.556.0 | 圖標庫 |

### 主要特色

- **手機優先 (Mobile-First)** - 採用響應式設計，專為手機使用者優化
- **TailwindCSS** - 使用 Utility-First CSS 快速構建介面
- **Web Speech API** - 整合瀏覽器原生 TTS 語音功能
- **TypeScript** - 完整的型別定義，提升程式碼品質

---

## 使用指南

### 主要頁面導覽

應用程式包含四個主要頁面，可透過底部導航列切換：

1. **首頁 (Home)** - 學習路線圖
2. **假名 (Kana)** - 假名學習
3. **旅遊 (Travel)** - 旅遊短語
4. **測驗 (Quiz)** - 互動測驗

### 語音朗讀功能

- 在「假名學習」頁面，點擊任意假名字符即可聽取發音
- 在「旅遊短語」頁面，點擊任意短語卡片即可聽取日文朗讀
- 語音功能使用瀏覽器內建的 TTS，支援日文語音

### 測驗系統

1. 點擊底部導航的「測驗」進入測驗頁面
2. 系統會隨機選取短語作為題目
3. 從四個選項中選擇正確的中文翻譯
4. 答題後會立即顯示是否正確
5. 可查看當前答題進度和正確率

---

## 學習建議

### 推薦學習路徑

1. **第一步：熟悉假名**
   - 先從「假名學習」頁面開始
   - 每天練習 10-15 分鐘，重複點擊發音
   - 建議從平假名開始，再學片假名

2. **第二步：記憶常用短語**
   - 前往「旅遊短語」頁面
   - 從「基礎萬用」類別開始學習
   - 每個類別每天學習 5-10 個短語
   - 善用語音朗讀功能練習發音

3. **第三步：測驗鞏固**
   - 使用「測驗」功能檢視學習成果
   - 答錯的題目可回到短語頁面複習
   - 建議每天至少完成 10 題測驗

4. **進階學習**
   - 參考「學習路線圖」規劃長期學習
   - 搭配日劇、動漫進行沉浸式學習
   - 考慮報名 N5/N4 日檢課程

---

## 瀏覽器支援

- Chrome / Edge (推薦)
- Firefox
- Safari
- 任何支援 Web Speech API 的現代瀏覽器

**注意：** 語音朗讀功能需要瀏覽器支援 Web Speech API。

---

## 未來規劃

- [ ] 新增更多旅遊情境短語
- [ ] 支援離線使用（PWA）
- [ ] 加入學習進度記錄功能
- [ ] 新增假名書寫練習
- [ ] 支援多語言介面（英文、日文）
- [ ] 加入社群分享功能

---

## 貢獻指南

歡迎任何形式的貢獻！

1. Fork 此專案
2. 創建您的功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的變更 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

---

## 授權條款

本專案採用 MIT 授權條款 - 詳見 LICENSE 文件

---

## 聯絡資訊

專案維護者：waterwater05030-boop

專案連結：[https://github.com/waterwater05030-boop/NihongoGo](https://github.com/waterwater05030-boop/NihongoGo)

---

## 致謝

- 感謝所有為日語學習付出努力的學習者
- 圖標由 [Lucide](https://lucide.dev/) 提供
- 使用 [React](https://react.dev/) 與 [Vite](https://vitejs.dev/) 構建

---

<div align="center">

**祝您學習愉快！日本旅遊順利！**

如果覺得這個專案有幫助，請給個 Star 支持一下！

Made with love for Japanese learners

</div>
