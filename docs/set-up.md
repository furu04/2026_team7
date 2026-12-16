# セットアップ

## 前提条件

- Docker と Docker Compose がインストールされていること
- GitHub アカウントを持っていること

この手順は `docker-compose.yml` を使い、Nginx がポート `80` でフロントエンドと API を配信する構成です。現在の Nginx 設定には TLS 証明書がないため、初期セットアップは `http://` で行います。

## 1. 環境変数ファイルを用意する

サンプルをコピーして、各 `.env` ファイルを作成します。

```sh
cp infra/.env.example infra/.env
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

`.env` は Git 管理対象外です。OAuth のシークレットなどをコミットしないでください。

### `infra/.env`

```dotenv
DOMAIN_NAME=localhost
```

公開ドメインで運用する場合は、`DOMAIN_NAME` をそのドメイン名（例: `gxpass.example.com`）に変更します。DNS がサーバーを指していることも確認してください。

### `frontend/.env`

```dotenv
VITE_USE_MSW=false
```

`false` にすると、フロントエンドはモックではなく実際の API を使用します。

### GitHub OAuth App を登録する

1. [GitHub Developer settings](https://github.com/settings/developers) を開き、「OAuth Apps」から「New OAuth App」を選択します。
2. 初期セットアップでは、次の URL を入力します。
   - **Application name**: 任意のアプリ名
   - **Homepage URL**: `http://localhost`
   - **Authorization callback URL**: `http://localhost/api/v1/auth/callback`
3. 「Register application」をクリックします。
4. 表示された **Client ID** を控えます。
5. 「Generate a new client secret」で作成した **Client secret** を控えます。Secret は再表示されないため、安全に保管してください。

公開ドメインを使う場合は、Homepage URL と callback URL の両方をそのドメインに置き換えてください。callback URL は `REDIRECT_URL` と完全に一致する必要があります。

### `backend/.env`

`GITHUB_CLIENT_ID` と `GITHUB_CLIENT_SECRET` に、先ほど控えた値を設定します。Docker Compose の MySQL を使うため、データベース設定も MySQL 用にします。

```dotenv
GITHUB_CLIENT_ID=取得したClient_ID
GITHUB_CLIENT_SECRET=取得したClient_secret
REDIRECT_URL=http://localhost/api/v1/auth/callback

SESSION_SECRET=ここに生成したランダムな値

DB_DRIVER=mysql
DB_DSN=root:password@tcp(mysql:3306)/engineer_card?charset=utf8mb4&parseTime=True&loc=Local

FRONTEND_URL=http://localhost
COOKIE_SECURE=false
```

`SESSION_SECRET` は次のコマンドで生成し、出力された値を設定します。

```sh
python3 -c "import secrets; print(secrets.token_hex(32))"
```

`COOKIE_SECURE=false` は、現在の HTTP 構成でログインセッション Cookie を使用するための設定です。HTTPS を提供するよう TLS を別途構成した場合は、Homepage URL・`REDIRECT_URL`・`FRONTEND_URL` を `https://` に変更し、`COOKIE_SECURE=true` にしてください。TLS が未構成のまま `true` にすると、HTTP では Cookie が送信されずログインできません。

> Compose の MySQL はこのリポジトリの設定では `root` / `password` を使用します。本番運用では、MySQL の認証情報を安全な値に変更し、ここに設定する `DB_DSN` も合わせて変更してください。

## 2. 起動する

リポジトリのルートディレクトリで実行します。

```sh
docker compose up --build -d
```

ブラウザーで [http://localhost](http://localhost) を開きます。GitHub OAuth によるログインを確認してください。

ログを確認する場合:

```sh
docker compose logs -f
```

## 3. 停止する

```sh
docker compose down
```

データベースのボリュームは通常この操作では削除されません。
