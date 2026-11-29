# 空間を、デザインする。（オフィス移転の実務サイト）

- 記事は Claude の定期実行が毎日1本追加します（手順：automation/DAILY.md、ルール：CLAUDE.md）
- 広告リンクは _data/affiliates.yml の url に入れると、関係する記事に自動で表示されます
- 相談フォームのURLは _config.yml の contact_form_url に入れると、全記事の下に表示されます
- 訪問者数を見るには、アクセス解析のIDを _config.yml に入れます（管理画面は各サービス側で見ます）
  - GoatCounter：https://www.goatcounter.com/signup で登録し、決めたコードを goatcounter_code に入れる。管理画面は https://（コード）.goatcounter.com
  - Google アナリティクス：プロパティを作り、測定ID（G-…）を ga_measurement_id に入れる。管理画面は https://analytics.google.com
- 止めたいときは、Claude の「スケジュールされたタスク」を無効にしてください
