🚀 블록 퍼즐 개발 로드맵 (Feature List)
1단계: 기본 환경 및 레이아웃 설정
[x] 프로젝트 파일 구조 생성: index.html, style.css, script.js 생성 및 연결 <- requirement: 기술 스택

[ ] 10x10 보드 컨테이너 HTML 작성: #board 아이디를 가진 div 생성 <- requirement: 격자 보드

[ ] 보드 그리드 CSS 설정: display: grid, grid-template-columns: repeat(10, 1fr) 적용 <- requirement: 디자인 요구

[ ] 보드 셀 100개 동적 생성: JS의 for문을 이용해 .cell 100개를 보드에 삽입 <- requirement: 격자 보드

[ ] 셀 기본 스타일링: 각 셀의 크기, 테두리, 기본 배경색 지정 <- requirement: 디자인 요구

[ ] 대기열 영역(Spawn Zone) 생성: 블록 3개가 들어갈 하단 컨테이너 HTML/CSS 작성 <- requirement: 필수 기능

2단계: 데이터 구조 및 블록 렌더링
[ ] 2차원 배열 보드 초기화: 10x10 크기의 0으로 채워진 JS 배열 생성 <- requirement: 필수 기능

[ ] 블록 모양 데이터 정의: BLOCK_SHAPES 상수에 L, I, Square 등 배열 형태로 정의 <- requirement: 블록 생성

[ ] 개별 블록 렌더링 함수 작성: 특정 모양 데이터를 받아 HTML 요소(Grid 형태)로 변환 <- requirement: 블록 생성

[x] 랜덤 블록 생성 로직: 3개의 대기열 슬롯에 무작위 블록 배치 <- requirement: 필수 기능

3단계: 드래그 앤 드롭 (Interactions)
[ ] 블록에 드래그 속성 부여: 생성된 블록 요소에 draggable="true" 설정 <- requirement: 드래그 앤 드롭

[x] 드래그 시작 이벤트(dragstart): 현재 드래그 중인 블록의 데이터를 변수에 저장 <- requirement: 드래그 앤 드롭

[x] 보드 셀 드래그 오버(dragover): e.preventDefault()를 호출하여 드롭 가능 상태로 설정 <- requirement: 드래그 앤 드롭

[ ] 드롭 위치 계산 알고리즘: 마우스가 위치한 셀 인덱스를 기준으로 블록이 차지할 영역 계산 <- requirement: 필수 기능

[x] 배치 가능 여부 검증 함수: 보드 경계를 벗어나는지, 이미 블록이 있는지 확인 <- requirement: 필수 기능

[x] 배치 실행(drop): 검증 통과 시 보드 배열 데이터를 업데이트하고 색상 변경 <- requirement: 필수 기능

[x] 배치 후 블록 소멸: 보드에 놓인 블록은 대기열에서 제거 <- requirement: 필수 기능

4단계: 게임 로직 (Core Rules)
[x] 가로 줄 검사 함수: 특정 행이 모두 1인지 확인하여 행 번호 반환 <- requirement: 라인 클리어

[x] 세로 줄 검사 함수: 특정 열이 모두 1인지 확인하여 열 번호 반환 <- requirement: 라인 클리어

[x] 라인 클리어 실행: 해당 줄의 데이터를 0으로 바꾸고 UI(색상) 초기화 <- requirement: 라인 클리어

[x] 점수 가산 시스템: 놓은 블록 크기 + 클리어한 줄 수만큼 점수 증가 <- requirement: 점수 시스템

[ ] 새로운 턴 확인: 대기열 3개가 모두 비었으면 다시 3개 생성 <- requirement: 블록 생성

[x] 게임 오버 체크 로직: 남은 블록을 보드 어디에도 놓을 수 없는지 매번 확인 <- requirement: 게임 오버 판정

5단계: 마무리 및 폴리싱
[x] 점수판 UI 업데이트: JS 변수 score를 화면상의 숫자로 갱신 <- requirement: 점수 시스템

[x] 게임 오버 메시지: 게임 종료 시 "Game Over" 알림 표시 및 재시작 버튼 <- requirement: 필수 기능

[x] 고스트 효과(미리보기): 블록을 올렸을 때 놓일 자리를 반투명하게 표시 <- requirement: 디자인 요구