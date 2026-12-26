# NEON LANE / 01-8

3レーンのオリジナル障害物回避ゲーム。外部ライブラリ・音声・通信なし。

## 遊び方
- 左右矢印または A/D、画面左右タップ・操作ボタンでレーン変更
- スペースまたはボタンで一時停止・再開
- スコアは生存時間。難易度を選択して再挑戦。最高記録は端末内に保存されます。

## 起動
`index.html` をブラウザで開くだけで遊べます。サーバーやビルドは不要です。

## GitHub Pages
リポジトリ Settings → Pages → Build and deployment の Source を Deploy from a branch にし、`main` / `/ (root)` を選んで保存してください。公開完了後、Pages の表示URLから遊べます。このコードには公開設定の変更は含みません。

## 回帰テスト
実行時依存はありません。開発時に実ブラウザを使って確認する場合のみ、リポジトリ直下で次を実行します。

```sh
npm install --no-save --package-lock=false playwright
npx playwright install webkit
node tests/browser-check.cjs
```

320×568、568×320、1280×800で盤面の縦横比、全操作ボタンの表示、キーボード・タッチ操作、停止・再開、衝突、異常な最高記録の処理を検証し、ページエラーとHTTP外部通信がないことを確認します。
