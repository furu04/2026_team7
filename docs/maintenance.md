# メンテナンスモード

メンテナンス作業のあいだ、通常のシステム（frontend・backend・mysql・nginx）を止め、nginx だけでメンテナンス画面を表示する。

## 仕組み

| ファイル | 役割 |
|---|---|
| `docker-compose.maintenance.yml` | nginx だけを起動する。公開するのはポート 80 だけ（443 は開けない） |
| `infra/maintenance/default.conf.template` | すべての URL・すべてのメソッドに HTTP 503 を返し、本文としてメンテナンス画面を返す |
| `infra/maintenance/index.html` | メンテナンス画面。CSS とアイコン（SVG）は中に書いてあり、外部のファイルを読み込まない |

- `/`、`/login`、`/api/users` のどれにアクセスしても、`/index.html` を直接開いても、503 とメンテナンス画面が返る。
- 画面の「終了予定」には、起動するときに環境変数 `MAINTENANCE_END` で渡した文字列が表示される。nginx の `sub_filter` で、HTML の `{{MAINTENANCE_END}}` をその値に置き換えている。

## 手順

### 1. メンテナンスを始める

通常のシステムを止めて、メンテナンス用の nginx を起動する。

```bash
docker compose down
MAINTENANCE_END="12/20 18:00 頃" docker compose -f docker-compose.maintenance.yml up -d
```

- `MAINTENANCE_END` を指定しないと、終了予定は「未定」と表示される。
- `docker compose down` に `-v` を付けないこと。付けると MySQL のデータ（ボリューム `mysql_data`）が消える。

起動したら、503 が返ることを確かめる。

```bash
curl -I http://localhost/
# HTTP/1.1 503 Service Temporarily Unavailable
```

### 2. メンテナンス作業をする

ソースコードの更新、イメージの再ビルド、DB のマイグレーションなどを行う。

```bash
docker compose build
```

DB のマイグレーションは、backend の起動時に自動で行われる。作業中に起動するのは、必要なサービスだけにする。

```bash
docker compose up -d mysql backend
```

サービス名を付けずに `docker compose up -d` しないこと。メンテナンス用の nginx が通常の nginx に置き換わり、メンテナンス画面が通常の画面に切り替わってしまう。プロジェクト名とサービス名が同じため。

終了予定が変わったときは、新しい値を付けてもう一度 `up -d` する。コンテナが作り直され、数秒で表示が変わる。

```bash
MAINTENANCE_END="12/20 20:00 頃" docker compose -f docker-compose.maintenance.yml up -d
```

### 3. 通常の稼働に戻す

メンテナンス用の nginx を止めて、通常のシステムを起動する。

```bash
docker compose -f docker-compose.maintenance.yml down
docker compose up -d
```

## 注意

- `MAINTENANCE_END` は `infra/.env` に書いても使われない。`docker-compose.maintenance.yml` の `environment:` が優先されるため。コマンドの前に付けて渡す。
- `MAINTENANCE_END` の値に `'`（シングルクォート）や `$` を入れないこと。nginx の設定が壊れて起動しなくなる。
