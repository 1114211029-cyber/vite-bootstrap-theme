# Bootstrap 主題網站（Vite）

## 本機執行
1. 安裝 Node.js。
2. 在專案資料夾開啟終端機。
3. 執行 `npm install`。
4. 執行 `npm run dev`，依終端機顯示的網址預覽。

## 建置
執行 `npm run build`，完成後會產生 `dist` 資料夾。

## 發佈到 GitHub Pages
1. 在 GitHub 建立一個新的 **Public** repository。
2. 將本專案所有檔案上傳到 repository（不要只上傳 dist）。
3. 到 Settings → Pages。
4. 在 Build and deployment 選擇 **GitHub Actions**。
5. 新增 `.github/workflows/deploy.yml`（若已存在就不用新增），內容如下：

```yaml
name: Deploy Vite site to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

6. 等待 Actions 執行成功，Pages 網址會顯示在 Settings → Pages。

> `base: './'` 已設定為相對路徑，適用於 GitHub Pages 專案子路徑。
