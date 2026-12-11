# CNU IMPT 홈페이지 설치 방법

1. ZIP 압축 풀기. CNU-IMPT-website 폴더 **안의 파일과 폴더**를 GitHub 저장소 최상단에 업로드 (index.html, css, js, pages, images, .nojekyll).
2. GitHub 저장소 Settings → Pages → Source: Deploy from a branch → main (실제 브랜치명 확인) → /(root) → Save. Actions에서 배포 성공 확인.
3. https://cnu-impt.github.io/ 접속. 배너 사진 원본을 images/hero.jpg 이름으로 업로드하면 자동 적용. JPG가 아니라면 실제 JPG로 변환하거나 css/style.css의 hero.jpg 확장자를 변경.
4. 연구 사진: images/research/resistance.jpg, honeybee.jpg, fumigants.jpg. 교수님: images/professor.jpg. 사진이 없으면 자리 표시만 나옴.
5. 구성원 사진 파일명은 아래 목록과 일치시키기. 사진 파일은 직접 준비한 원본만 사용.
6. 행사 사진은 images/events에 넣고 js/events.js의 events 배열에 행사 제목, 날짜, 사진 파일명 추가. News는 pages/news.html의 예시 주석을 참고하여 실제 소식 등록.
7. 디자인 색상은 css/style.css 첫 줄 :root 변수로 조정. 각 페이지 내용은 pages 폴더에서 수정. 메뉴는 각 HTML의 header에서 동일하게 변경.

## 구성원 사진 파일명 (images/members/)
- Yu Jaesang: `yu-jaesang.jpg`
- Shin junwon: `shin-junwon.jpg`
- Hee jin Jung: `hee-jin-jung.jpg`
- Oh sheungtack: `oh-sheungtack.jpg`
- KyungEun Lee: `kyungeun-lee.jpg`
- Song byeong seob: `song-byeong-seob.jpg`
- Kim youngsu: `kim-youngsu.jpg`
- Jang woohyeok: `jang-woohyeok.jpg`
- 정용석: `jung-yongseok.jpg`
- 윤주영: `yoon-jooyoung.jpg`
- Oh Chaeeun: `oh-chaeeun.jpg`
- Lee jeongmin: `lee-jeongmin.jpg`
- Hoe Nan Jeong: `hoe-nan-jeong.jpg`
- Rashmi Manohar Mahalle: `rashmi-manohar-mahalle.jpg`
- Lee wonseok: `lee-wonseok.jpg`
- Na-Ri Shin: `na-ri-shin.jpg`

## 확인 사항
- 내용은 기존 CNU IMPT Owlstown 웹사이트의 연구, 구성원 및 논문 페이지를 참고하여 작성. 교수님 경력과 이름, 구성원 영문 표기, 논문 연도/서지정보는 게시 전에 확인 권장. 논문은 제목/학술지 중심이며 전체 저자 및 DOI는 미기재, 일부 검색 링크 사용.
- PCGL은 메뉴 구성과 여백의 참고 자료로만 사용. 소스코드는 새로 작성했으며 다른 연구실의 사진 및 콘텐츠는 포함하지 않음.
- 색상은 녹색·아이보리·골드의 근사 테마. 실제 사진 원본은 제공되지 않았으므로 미포함. 뉴스, 행사, 모집 공고는 실제 자료가 확인되면 추가.
- 외부 참조: https://cnuimpt.owlstown.net/ · https://pcglcnu.github.io/pages/events.html
