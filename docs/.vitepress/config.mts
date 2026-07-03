import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '이베이글 학생 매뉴얼',
  description: '이베이글 LMS 학생용 사용 매뉴얼',
  lang: 'ko-KR',
  base: '/ebaigle-user-manual/',
  themeConfig: {
    nav: [
      { text: '홈', link: '/' },
      { text: '과제 확인', link: '/homework' },
      { text: '집중 훈련(스킬업)', link: '/skillup' },
      { text: 'FAQ', link: '/inquiry' },
    ],
    sidebar: [
      {
        text: '시작하기',
        items: [
          { text: '접속 및 로그인', link: '/' },
        ],
      },
      {
        text: '과제 수행',
        items: [
          { text: '과제 확인 및 제출', link: '/homework' },
        ],
      },
      {
        text: '주요 학습 영역',
        items: [
          { text: '학습교재 (교과서·참고서)', link: '/textbook' },
          { text: '테스트 (CEFR 레벨)', link: '/test' },
          { text: '스킬업 (영역별 집중 훈련)', link: '/skillup' },
          { text: 'AI 매치 (실력 경쟁)', link: '/ai-match' },
          { text: '단어 학습 & 사전', link: '/vocabulary' },
          { text: '발음기호 훈련', link: '/phonics' },
        ],
      },
      {
        text: '미션 및 성장 분석',
        items: [
          { text: '베이글 미션 & 랭킹', link: '/missions-ranking' },
          { text: '학습 리포트', link: '/reports' },
        ],
      },
      {
        text: '고객지원',
        items: [
          { text: '문의하기 및 오류 해결', link: '/inquiry' },
        ],
      },
    ],
    search: {
      provider: 'local',
    },
  },
})
