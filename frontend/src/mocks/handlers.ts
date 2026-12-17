import { http, HttpResponse } from 'msw';

// QR のサンプル画像（バックエンドと同じ go-qrcode で作った 256×256 の PNG）
const SAMPLE_QR_PNG_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAQAAAAEAAQMAAABmvDolAAAABlBMVEX///8AAABVwtN+AAAB/ElEQVR42uyZMRKjMAxFP+PCpY/go/hmQG7GUXwEly48/B3JTgK7qbZCDGqSkNdo/PUlGTzxxBP/FwtJ1rg58sWSgLgjyDPeCwAwVaAF7r4kVgBhG3/YASS/isSiGTtmAchsEIh0BRO5Nc/dMEBy9QUNcb0loJqMbMBSAce8tB+ivTow/KGFPPuSXI2v9tNALg30iHI8UHvLU/th6RcHFiC9JKmQpxrEH2YniR9P8w6AK5h9Tq0fLHye1UsyTAHkJj9Vmkj6pEitraYABK6IlA9foOOBqpSWAGmjvaO+vVr9oR5q6xYAVZMg8zwMhCUdNGkCWFwRf9AmVJFcVZXyoEkLAIC0+qwqFM5z4DAFOBmmRx0FmeXYwrbjm+YtgGVoUs1cliB0M6cpQHLTiTvkpQbZ6HYgTWcDuT7QwiaNlUU3UR0PdC+lJUAOS4xB01R/mFrYPiK8DSDnJ+UEzL0lydejaC0AvbFmuAII4LMU2NFATABaS1Hs+9NYZQH6itYCsKi95eQo24H4g8TRq28BvHc9nR8C0eW5+wxLwGfvRuTJH1ZTQL88TC3wpX0oviTN095tAOj3UZtefPTtgH+t1fcBpAF/1ge99D25vRlABjjR5PCHQ2WZAIYm3y8Muj/gX9FeG3i/ASnjBleV9+MK1DbwxBNPnONPAAAA//9V/nFRTdq2iwAAAABJRU5ErkJggg==';

export const handlers = [
  http.get('/api/v1/cards/:user_name', ({ params }) => {
    const { user_name } = params;

    return HttpResponse.json({
      user_info: {
        avatar_url:
          'https://avatars.githubusercontent.com/t/16250516?s=116&v=4',
        user_name: String(user_name),
        display_name: 'Tech Taro',
        github_joined_at: '2020-01-01',
        bio: 'サンプルテキスト',
        company: 'Tech Company',
        location: 'Tokyo, Japan',
        website: 'https://example.com',
        social_accounts: [
          { url: 'https://twitter.example.com/tech_taro' },
          { url: 'https://github.example.com/tech-taro' },
        ],
        is_self: true,
        is_update: true,
      },
      card_info: {
        alias_title: '静寂のナイトウォッチ',
        technical_level: 45,
        last_updated_at: '2026-02-17T14:30:00Z',
        stats: {
          repo_count: 25,
          total_char_count: 850000, // ← 修正
        },
        languages: [
          {
            name: 'TypeScript',
            char_count: 500000, // ← 修正
          },
          {
            name: 'Go',
            char_count: 650000, // ← 修正
          },
          { name: 'html', char_count: 300000 }, // ← 修正
        ],
        activity_score: 85,
        charm_score: 70,
      },
    });
  }),

  http.post('/api/v1/cards/:id/update', async ({ params }) => {
    const { id } = params;

    await new Promise((resolve) =>
      setTimeout(resolve, (Math.random() * (15 - 10) + 10) * 1000),
    );

    return HttpResponse.json({
      status: id === '1234567890',
    });
  }),

  // 本物の API（HandleGetQR）と同じく、QR を PNG 画像で返す
  // （https://gxpass.example.com/cards/tech-taro/ を読み取れるサンプル）
  http.get('/api/v1/cards/:user_name/qr', () => {
    const png = Uint8Array.from(atob(SAMPLE_QR_PNG_BASE64), (c) => c.charCodeAt(0));
    return new HttpResponse(png, {
      headers: { 'Content-Type': 'image/png' },
    });
  }),

  http.get('/api/v1/auth/me', () => {
    return HttpResponse.json({
      id: '1234567890',
      user_name: 'user_name',
      avatar_url: 'https://avatars.githubusercontent.com/t/16250516?s=116&v=4',
    });
  }),
];
