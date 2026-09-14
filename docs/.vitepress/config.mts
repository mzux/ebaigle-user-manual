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
      { text: '스킬업', link: '/skillup' },
      { text: 'NELT', link: '/nelt' },
      { text: '문의하기', link: '/inquiry' },
    ],
    sidebar: [
      {
        text: '시작하기',
        items: [
          { text: '01. 접속 방법', link: '/#_01-접속-방법' },
          { text: '02. 로그인 및 홈 화면', link: '/#_02-로그인-및-홈-화면' },
          { text: '03. 주요 학습 콘텐츠 안내', link: '/#_03-주요-학습-콘텐츠-안내' },
        ],
      },
      {
        text: '과제 수행',
        items: [
          { text: '12. 과제 확인 및 제출', link: '/homework' },
        ],
      },
      {
        text: '교재 및 집중 훈련',
        items: [
          { text: '04. 학습교재 ㅡ 참고서 학습', link: '/textbook' },
          { text: '06. 스킬업 ㅡ 영역별 집중 훈련', link: '/skillup' },
        ],
      },
      {
        text: '진단 및 레벨 평가',
        items: [
          { text: '05. 테스트 ㅡ CEFR 레벨 확인', link: '/test' },
          { text: '14. NELT 안내', link: '/nelt' },
        ],
      },
      {
        text: '자율 트레이닝 & 게임',
        items: [
          { text: '07. AI 매치 ㅡ 실력 경쟁', link: '/ai-match' },
          { text: '08. 단어학습 & 사전', link: '/vocabulary' },
          { text: '09. 발음기호 훈련', link: '/phonics' },
        ],
      },
      {
        text: '미션 및 성장 분석',
        items: [
          { text: '10. 베이글 미션 & 랭킹', link: '/missions-ranking' },
          { text: '11. 학습 리포트', link: '/reports' },
        ],
      },
      {
        text: '고객지원',
        items: [
          { text: '13. 문의하기', link: '/inquiry' },
        ],
      },
    ],
    search: {
      provider: 'local',
    },
  },
})
