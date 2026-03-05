# 俄羅斯方塊遊戲 - Tetris Game in TDD

一個使用 **測試驅動開發（TDD）** 方式開發的俄羅斯方塊遊戲，並通過 **GitHub Actions** 自動部署到 GitHub Pages。

## 🎮 遊戲特色

- 📱 響應式設計，支援各種螢幕尺寸
- 🎨 彩色方塊系統，每種形狀有獨特顏色
- 📊 分數系統和等級調整
- ⏸️ 暫停/繼續功能
- 🎯 完整的測試覆蓋

## 🕹️ 遊戲控制

| 按鍵 | 功能 |
|------|------|
| ← → | 左右移動方塊 |
| ↑ | 旋轉方塊 |
| ↓ | 加速下落 |
| 空格鍵 | 方塊直接掉落到底部 |
| 暫停按鈕 | 暫停/繼續遊戲 |
| 重新開始 | 重置遊戲 |

## 📋 方塊類型

- **I** (Cyan) - 直線
- **O** (Yellow) - 方塊
- **T** (Purple) - T形
- **L** (Orange) - L形
- **J** (Blue) - J形
- **S** (Green) - S形
- **Z** (Red) - Z形

## 🏗️ 項目結構

```
.
├── src/
│   ├── game.js           # 遊戲核心邏輯
│   ├── index.js          # UI 控制器和渲染器
│   ├── index.html        # HTML 模板
│   └── style.css         # 樣式表
├── tests/
│   └── game.test.js      # 遊戲邏輯測試
├── dist/                 # 建構輸出目錄
├── package.json          # 項目配置
├── webpack.config.js     # Webpack 配置
├── jest.config.js        # Jest 測試配置
└── .github/workflows/
    └── deploy.yml        # GitHub Actions 自動化配置
```

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run serve
```
開啟瀏覽器訪問 `http://localhost:8080`

### 執行測試

```bash
npm test
```

### 測試監視模式

```bash
npm run test:watch
```

### 生成構建

```bash
npm run build
```

## 🧪 TDD 開發方法

本項目遵循 TDD（測試驅動開發）的核心原則：

1. **紅色** - 編寫失敗的測試，定義所需功能
2. **綠色** - 編寫最少代碼使測試通過
3. **重構** - 改進代碼品質，保持測試通過

### 測試覆蓋率

項目設置了最小測試覆蓋率要求：
- **分支覆蓋率** ≥ 70%
- **函數覆蓋率** ≥ 70%
- **行覆蓋率** ≥ 70%
- **語句覆蓋率** ≥ 70%

## 🔄 自動化流程

### GitHub Actions Workflow

檔案: `.github/workflows/deploy.yml`

**觸發條件**：
- 推送到 `main` 分支
- 創建/更新 Pull Request

**執行步驟**：
1. ✅ 檢出代碼
2. ✅ 設置 Node.js 環境
3. ✅ 安裝依賴
4. ✅ 執行測試
5. ✅ 生成測試覆蓋報告
6. ✅ 構建應用
7. ✅ 上傳覆蓋率到 Codecov
8. ✅ 部署到 GitHub Pages

## 📊 分數系統

| 清除行數 | 分數倍數 |
|---------|---------|
| 1行 | 40 × 等級 |
| 2行 | 100 × 等級 |
| 3行 | 300 × 等級 |
| 4行 | 1200 × 等級 |

## ⚙️ 遊戲調整

透過修改 `src/game.js` 中的以下參數調整遊戲難度：

```javascript
// 遊戲棋盤尺寸
new TetrisGame(boardWidth, boardHeight)

// 下落速度 (毫秒)
const dropSpeed = Math.max(100, this.dropInterval - (this.level - 1) * 50);
```

## 🛠️ 技術棧

- **語言**: JavaScript (ES6+)
- **測試框架**: Jest
- **打包工具**: Webpack
- **轉編器**: Babel
- **部署**: GitHub Pages via GitHub Actions
- **樣式**: CSS3

## 📝 提交規範

遵循 Conventional Commits：
```
feat: 新增功能
fix: 修復 bug
test: 添加或修改測試
refactor: 重構代碼
docs: 更新文檔
chore: 更新依賴或配置
```

## 📄 許可證

MIT License

## 👨‍💻 開發者

建立於 2026 年 3 月

---

玩得愉快！🎮