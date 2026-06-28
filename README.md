# M_DESIGN Portfolio

M_DESIGNの「Webサイト制作・情報設計・デザイン実績」を紹介する1ページの静的ポートフォリオサイトです。

## ファイル構成

- `index.html`: ページ本体
- `style.css`: デザイン、レスポンシブ設定
- `script.js`: 実績カテゴリの絞り込み

## 実績を追加する方法

1. `index.html` の `.works-grid` 内にある `<article class="work-card">` をコピーします。
2. `data-category` をカテゴリ名に合わせます。
3. 案件名、URL、担当範囲、制作ポイント、使用ツールを差し替えます。
4. 画像を入れる場合は、`.work-image` の中に `<img src="images/example.jpg" alt="案件名の画面イメージ">` を追加します。

カテゴリは以下のいずれかに合わせると、フィルターがそのまま使えます。

- `学校・教育`
- `医療・福祉`
- `企業・店舗`
- `LP`
- `チラシ・パンフレット`
- `制作協力`
- `その他`

## 公開方法

### GitHub Pages

1. GitHubで新しいリポジトリを作成します。
2. `index.html`、`style.css`、`script.js`、`README.md` をアップロードします。
3. リポジトリの `Settings` から `Pages` を開きます。
4. `Deploy from a branch` を選び、`main` ブランチの `/root` を指定します。
5. 表示されたURLで公開ページを確認します。

### Netlify

1. Netlifyにログインします。
2. `Add new site` から `Deploy manually` を選びます。
3. このフォルダ一式をドラッグアンドドロップします。
4. 発行されたURLで公開ページを確認します。

### Vercel

1. Vercelにログインします。
2. `Add New Project` からGitHubリポジトリを選びます。
3. Framework Presetは `Other` のままで公開できます。
4. `Deploy` を押して公開ページを確認します。

## 変更しておくとよい箇所

- `index.html` 内の `mailto:b1ue7ribb0n77@gmail.com` を変更すると、お問い合わせ先を差し替えられます。
- 実績画像を入れる場合は、`images` フォルダを作って画像を管理すると分かりやすいです。
- 掲載許可が必要な案件は、公開前に担当範囲や表現を確認してください。
