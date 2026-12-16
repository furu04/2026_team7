# 開発環境のセットアップ

## 前提条件

- Docker と Docker Compose が利用できること
- GitHub OAuth App を作成し、Client ID と Client Secret を取得していること

## 環境変数の設定

リポジトリのルートディレクトリで、サンプルからローカル用の環境変数ファイルを作成します。

```sh
cp infra/.env.example infra/.env
cp backend/.env.example backend/.env
```

`.env` は Git の追跡対象外です。既存ファイルがある場合は上書きせず、必要な値だけ編集してください。

`infra/.env` に次を設定します。

```dotenv
DOMAIN_NAME=127.0.0.1:3000
```

`backend/.env` は本番環境と同じ要領で GitHub OAuth とデータベースなどを設定し、次の値をローカル開発用に指定します。GitHub OAuth App の callback URL にも `REDIRECT_URL` と同じ URL を登録してください。

```dotenv
REDIRECT_URL=http://127.0.0.1:3000/api/v1/auth/callback
FRONTEND_URL=http://127.0.0.1:3000
COOKIE_SECURE=false
```

GitHub OAuth の Client ID・Client Secret や `SESSION_SECRET` には、自分の環境用の値を設定してください。開発用 Compose は MySQL を起動するため、データベース設定は本番環境と同様に MySQL を指定し、ホスト名を Compose のサービス名 `mysql` にします。Compose ファイルに合わせた設定例です。

```dotenv
DB_DRIVER=mysql
DB_DSN=root:password@tcp(mysql:3306)/engineer_card?charset=utf8mb4&parseTime=True&loc=Local
```

## 起動と動作確認

リポジトリのルートで開発用 Compose を起動します。

```sh
docker compose -f docker-compose.yml.dev up
```

初回はイメージのビルドや依存関係のインストールに時間がかかります。コンテナが作成・起動しただけでは準備完了ではありません。出力ログを確認し、MySQL が接続を受け付け、backend にサーバー起動ログが表示され、frontend に Vite の `ready` が表示されるまで待ってください。エラーが出た場合は `.env` と各サービスのログを確認します。

準備ができたらブラウザーで <http://127.0.0.1:3000> を開きます。停止するときは起動中のターミナルで `Ctrl+C` を押してください。

## コンテナ内での作業

開発用 Compose を起動した状態で、各コンテナに入ってコマンドを実行できます。ライブラリの追加など、frontend のコマンドは frontend コンテナで実行してください。

```sh
docker exec -it gxpass-frontend-1 bash
```

backend コンテナには次のコマンドで入れます。

```sh
docker exec -it gxpass-backend-1 sh
```

## Storybook

frontend コンテナ内で次を実行すると Storybook が起動します。

```sh
npm run storybook
```

起動後、ブラウザーで <http://127.0.0.1:6006> を開いてください。終了するときは Storybook を実行しているターミナルで `Ctrl+C` を押します。
