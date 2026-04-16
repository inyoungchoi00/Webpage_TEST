# 2026 GS Field Forum

## 프로젝트 개요
건축주택사업본부의 2026 GS Field Forum 운영 웹사이트입니다.
붉은 열정으로 나를 RedeXign하다 — 2026년 5월 28일(목) ~ 29일(금), 용인 엘리시안러닝센터

---

## 현재 완료된 기능

### 공통 (모든 페이지)
- 전체 사이트에 붉은색 외곽 박스 적용 (border: 3px solid #c0392b)
- 좌상단 고정 레이블 "건축주택사업본부" 표시 (position: fixed)
- 상단 네비게이션: 홈 / 행사 소개 / 프로그램 일정 / 분반 신청 (4개)
  - "만족도 조사", "관리자" 메뉴 항목 제거됨

### index.html (메인 홈)
- 원형 배지 문구: ★ 붉은 열정으로 나를 RedeXign하다 (RedeXign은 #f0b97a 강조색)
- 행사명 "2026 GS Field Forum" 크게 표시 (clamp 2rem ~ 3.2rem, 900)
- 건축주택사업본부 태그가 행사명 박스 좌상단에 위치
- 카운트다운, 공지사항, 프로그램 하이라이트, 미니 일정, CTA 섹션

### about.html (행사 소개)
- 행사 소개 개요 박스: 행사일시·장소 항목 제거
- 텍스트: "2026 GS Field Forum의 취지와 개요, 장소 안내를 확인하세요."
- 참가 대상: "본부 시공/공무 구성원" (관리자 site_settings > event_target 키로 수정 가능)
- 슬로건 항목 유지
- 인사말: 다중 인사말 지원 (관리자에서 greeting_count, greeting, greeting_name, greeting_role 등 설정)
- 행사장 안내: 엘리시안러닝센터, KakaoMap 링크

### schedule.html (프로그램 일정)
- Day 1 (2026-05-28): 프로그램1~7
  - 프로그램6: 3개 분반(6-1/6-2/6-3) 동시 진행 (16:30~18:00)
- Day 2 (2026-05-29): 프로그램8~12
- 타임라인 카드 형태, 분반 병렬 레이아웃

### registration.html (분반 신청)
- 사번+이름으로 대상자 확인 (DB participants 테이블)
- 입력 예시: 사번 12345, 이름 홍길동 (테스트 계정 표기 없음)
- 분반 순서 6-1 → 6-2 → 6-3 좌→우 정렬
- 좌석 상태 배지("0석 남음") 카드 하단 우측에 별도 표시 (헤더와 겹침 없음)
- 내 신청 현황, 취소 기능

### survey.html (만족도 조사)
- 사번+이름으로 본인 확인
- 테스트 계정 예시 문구 제거
- **응답 완료 후 수정 기능 추가**: "응답 수정하기" 버튼 → 기존 응답 삭제 후 재응답 가능
- 7점 척도 만족도 + 주관식 3문항

### admin.html (관리자)
- 로그인: admin / forum2026! (자동 채워지는 value 속성 제거됨, 직접 입력 필요)
- 테스트 계정 안내 박스 제거
- 대시보드, 프로그램/분반/공지사항 관리, 분반 신청 현황, 설문 결과, 사이트 설정, 참가자 관리
- 사이트 설정: event_target(참가 대상) 항목 추가됨

---

## 진입 경로 (URI)
| 페이지 | 경로 |
|---|---|
| 메인 홈 | index.html |
| 행사 소개 | about.html |
| 프로그램 일정 | schedule.html |
| 분반 신청 | registration.html |
| 만족도 조사 | survey.html |
| 관리자 | admin.html |

---

## 데이터 구조 (DB 테이블)
| 테이블 | 설명 |
|---|---|
| participants | 참가자 (emp_id, name, department, email, is_active) |
| programs | 프로그램 정보 12개 |
| sessions | 분반 정보 6개 (6-1/6-2/6-3, 6-1/6-2/6-3) |
| registrations | 분반 신청 내역 |
| surveys | 만족도 조사 응답 |
| notices | 공지사항 |
| site_settings | 사이트 설정 (event_target, greeting_count 등) |

---

## 관리자 설정 키 목록 (site_settings)
| 키 | 설명 |
|---|---|
| event_name | 행사명 |
| event_target | **참가 대상** (행사 소개 페이지 표시) |
| event_intro | 행사 소개 본문 |
| greeting | 인사말 (1번째) |
| greeting_name | 인사말 작성자 이름 |
| greeting_role | 인사말 작성자 직함 |
| greeting_count | 인사말 인원 수 (2 이상 입력 시 다중 인사말) |
| greeting_2, greeting_name_2 ... | 2번째 인사말 |
| slogan | 슬로건 |
| venue_address | 행사장 주소 |
| venue_transport | 교통 안내 |
| registration_open | 분반 신청 오픈 여부 |
| allow_cancel | 신청 취소 허용 여부 |

---

## 미구현 / 향후 개선 권장 사항
- 참가자 Excel(.xlsx) 업로드 기능 (현재: CSV 텍스트 붙여넣기 방식)
- 분반 신청 데이터 Excel 다운로드 (현재: CSV 다운로드)
- 행사장 실제 지도 임베드 (카카오맵 API 키 필요)
- 이메일 알림 기능 (서버사이드 필요)
