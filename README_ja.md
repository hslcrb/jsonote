# JSONOTE

<p align="center">
  <img src="public/logo.svg" alt="JSONOTE Logo" width="400">
</p>

[![English](https://img.shields.io/badge/Language-English-blue)](./README.md) [![Korean](https://img.shields.io/badge/Language-Korean-red)](./README_ko.md)
[![Version](https://img.shields.io/github/v/release/hslcrb/jsonote?color=green&label=Version)](https://github.com/hslcrb/jsonote/releases/latest)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey)](https://github.com/hslcrb/jsonote/releases/latest)
[![Docker](https://img.shields.io/badge/Docker-ghcr.io-blue)](https://github.com/hslcrb/jsonote/pkgs/container/jsonote)

> **GitHub統合とMCPサポートを備えた究極のJSONベースのノート作成アプリケーション。**

現在のソースのバージョンと実行環境は [package.json](package.json) を参照してください。公開リリースの配布状況は以下で別に案内します。

---

## 🛠️ インストールとセットアップ

### 1. 💻 デスクトップパッケージ (Windows, macOS, Linux)
ダウンロード前に[公開リリース](https://github.com/hslcrb/jsonote/releases/latest)の Assets を確認してください。2026年12月7日に確認した最新公開リリース [v1.0.10](https://github.com/hslcrb/jsonote/releases/tag/v1.0.10) には、デスクトップのインストーラーが添付されていません。ローカルで実行する場合は、以下のソースビルド手順を利用してください。

リポジトリには各プラットフォーム用の Electron パッケージ設定があります。設定の存在だけでは、インストーラーの公開やすべての OS での動作確認を意味しません。

### 2. 🐳 Docker (コンテナ)
Docker環境で即座に実行可能です:
```bash
# イメージのプルと実行
docker pull ghcr.io/hslcrb/jsonote:latest
docker run -d -p 3000:3000 --name jsonote-local ghcr.io/hslcrb/jsonote:latest
```
`http://localhost:3000` でアクセスして開始します。

### 3. 🏗️ 開発者向けクイックスタート (ビルド)
Node.js **v22.12.0** 以上が必要です。
```bash
# 1. クローン
git clone https://github.com/hslcrb/jsonote.git
cd jsonote

# 2. セットアップ
npm install

# 3. 実行モード選択
npm run dev          # Web開発モード
npm run electron:dev # Electronデスクトップ開発モード

# 4. プロダクションビルド
npm run build
npm run start
```

---

## 🚀 主な機能

### 1. ユニバーサルストレージ同期
- **GitHubネイティブ**: ノートをプライベートGitHubリポジトリに `.json` ファイルとして保存。
- **ローカル / ブラウザ**: デスクトップアプリでのローカルフォルダ連動はもちろん、ウェブ版でもブラウザの File System Access API を通じて実際のローカルフォルダを直接同期できます。
- リアルタイム同期と視覚的なフィードバック。

### 2. Notionにインスパイアされたワークスペース
- **無限の階層構造**: ページ内にページをネストしてナレッジベースを構築できます。
- **データベースビュー**: **リスト**、**テーブル**、**ボード**ビューを切り替えられます。
- **カスタムプロパティ**: 任意のノートにメタデータフィールド（テキスト、数値、日付など）を追加できます。

### 3. MCP (Model Context Protocol) 統合
- エディタ内から直接外部AIツール（Notion、GitHubなど）に接続できます。

### 4. 開発者向けのUI
- **グラスモーフィズムデザイン**: プレミアムなObsidianダークの美学。
- **Markdownサポート**: シンタックスハイライト、標準URL画像、簡単なフォーマット。

---

## ⚙️ インストール後のセットアップ
1. アプリの **Settings (設定)** を開きます。
2. **GitHub Personal Access Token** を入力します (Repo権限が必要です)。
3. `Owner`, `Repo`, `Branch` を指定します。
4. **Test Connection (接続診断)** をクリックして確認します。
5. 準備完了です！ノートは自動的に同期されます。

---

## 📝 ドキュメント
- [韓国語・英語・日本語の統合開発記録](docs/development/integrated-history.md): 実装の根拠、過去の変更と検証範囲。
- 📘 [スタートガイド](./docs/GUIDE_ja.md)
- ⚙️ [MCP セットアップガイド](./docs/MCP_SETUP_ja.md)
- 🛡️ [セキュリティとプライバシー](./docs/SECURITY_ja.md)
- 🤝 [貢献ガイド](./CONTRIBUTING_ja.md)

---

## ビルドと配布の状況

以前の Auto-CD ワークフローは現在 [auto-cd.yml.txt](.github/workflows/auto-cd.yml.txt) として保存されており、GitHub Actions が実行する YAML ワークフロー形式ではありません。ソースを push しただけでは、新しいデスクトップパッケージやコンテナイメージがビルドされたとは確認できません。バイナリを利用する前に、公開リリースの Assets とイメージタグを確認してください。

## ⚖️ ライセンス
Licensed under the **Apache License 2.0**.
Copyright 2008-2026 Rheehose (Rhee Creative). All rights reserved.
