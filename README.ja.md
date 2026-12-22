<h1 align="center">animhelp</h1>

<p align="center">アニメーターのための参考資料ライブラリとタイミングツール。</p>

<p align="center">
  <a href="README.md">🇺🇸 English</a> |
  <a href="README.tr.md">🇹🇷 Türkçe</a> |
  <a href="README.de.md">🇩🇪 Deutsch</a> |
  <a href="README.es.md">🇪🇸 Español</a> |
  <a href="README.ja.md">🇯🇵 日本語</a> |
  <a href="README.ar.md">🇸🇦 العربية</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white" alt="Vanilla JavaScript">
  <img src="https://img.shields.io/badge/HTML%20%2F%20CSS-no%20build-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML and CSS, no build step">
  <img src="https://img.shields.io/badge/data-stays%20in%20browser-purple?style=for-the-badge" alt="Data stays in the browser">
  <img src="https://img.shields.io/badge/interface-TR%20EN%20JA%20AR-blue?style=for-the-badge" alt="Interface languages: Turkish, English, Japanese, Arabic">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-all%20rights%20reserved-red?style=for-the-badge" alt="All rights reserved"></a>
</p>

<p align="center">
  <img src="docs/workshop.png" alt="animhelp workshop: frame calculator and rhythm meter" width="800">
  <img src="docs/library.png" alt="animhelp library with sample references" width="800">
</p>

animhelp は、アニメーターが研究する動画や画像の参考資料を一か所にまとめ、コマ単位で観察できるツールです。フレームワークもビルドも使わない素の JavaScript で書かれています。アプリ内の表示名は ANIM REFERANCE です。

## 機能

- **参考資料ライブラリ：** カテゴリ、難易度、アニメーション原則で動画を絞り込めます。
- **研究用プレーヤー：** コマ送り、速度変更、A-B ループ、シーンメモ、動画への描き込み。
- **画像ボード：** 画像資料をブラウザに集められます。
- **ワークショップ：** コマ数と秒数の計算（24、30、60 FPS）、タップ式リズム計測、練習課題。
- **チャンネル統計：** YouTube チャンネルの最新動画を平均と比較します。
- **バックアップ：** すべてのデータを JSON で書き出し、復元できます。

## インストール

インストールするパッケージはありません。最新のブラウザで動きます。

```bash
git clone https://github.com/EOzelkara/animhelp.git
cd animhelp
```

## 使い方

小さなローカルサーバーを起動し、`http://localhost:8000` を開きます。ファイルを直接開くと YouTube 動画が再生されないことがあります。

```bash
python -m http.server 8000
```

## プロジェクト構成

```text
index.html
styles.css
app.js
docs/
```

## 既知の制限

- データはブラウザ内にのみ保存されます。ブラウザのデータを消す前にバックアップしてください。
- 他の言語を選んでも一部の文字はトルコ語のままです。
- チャンネル統計は作者のチャンネル（`app.js` の `YT_CHANNEL_ID`）に設定され、外部のプロキシサービスを使うため、失敗することがあります。
- 自動テストはまだありません。

## クレジット

制作：Efe。プロジェクトとドキュメントの準備に AI ツールを使用しました。

## ライセンス

無断転載・使用を禁じます。コードはここで閲覧できますが、書面による許可なく複製、変更、配布、販売することはできません。詳細は [LICENSE](LICENSE) をご覧ください。

---

<sub>この翻訳は機械翻訳です。</sub>
