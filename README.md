# MotionVisualize

OpenPoseを使用した骨格解析と可視化のWebアプリケーション

## 機能

- 画像ファイルの骨格解析と可視化
- 動画ファイル（MP4）の骨格解析と可視化
- リアルタイムでの骨格キーポイントの表示
- 解析結果の動画再生

## 技術スタック

### フロントエンド
- React
- TypeScript
- Material-UI
- Axios

### バックエンド
- Flask
- OpenCV
- OpenPose
- NumPy

## 必要条件

- Python 3.8以上
- Node.js 14以上
- OpenPose（インストール手順は後述）

## セットアップ

### 1. リポジトリのクローン

```bash
git clone [リポジトリURL]
cd MotionVisualize
```

### 2. バックエンドのセットアップ

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windowsの場合: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. フロントエンドのセットアップ

```bash
cd frontend
npm install
```

### 4. OpenPoseのインストール

1. [OpenPoseの公式リポジトリ](https://github.com/CMU-Perceptual-Computing-Lab/openpose)からクローン
2. インストール手順に従ってセットアップ
3. 環境変数の設定:
```bash
export OPENPOSE_PATH=/path/to/openpose
```

## 実行方法

### 1. バックエンドの起動

```bash
cd backend
source venv/bin/activate  # Windowsの場合: venv\Scripts\activate
python app.py
```

### 2. フロントエンドの起動

```bash
cd frontend
npm start
```

ブラウザで http://localhost:3000 にアクセスしてアプリケーションを使用できます。

## 使用方法

1. 画像解析
   - 「画像解析」タブを選択
   - 「画像をアップロード」ボタンをクリック
   - 解析したい画像ファイルを選択

2. 動画解析
   - 「動画解析」タブを選択
   - 「動画をアップロード」ボタンをクリック
   - 解析したい動画ファイル（MP4）を選択
   - 解析が完了すると、骨格が可視化された動画が表示されます

## 注意事項

- 動画ファイルはMP4形式のみ対応しています
- 大きなファイルの処理には時間がかかる場合があります
- OpenPoseのインストールが必要です

## ライセンス

MIT License

## 貢献

1. このリポジトリをフォーク
2. 新しいブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成 