# NanoLab 홈페이지 수정 안내

GitHub에서 아래 파일을 열고 연필 아이콘을 누르세요. **Preview**에서 변경한 줄을 확인한 뒤 **Commit changes**에서 main에 저장하면 GitHub Pages가 자동으로 배포합니다. [배포 상태](https://github.com/Yangjin-Lee/NanoLab/actions)를 확인한 뒤 [홈페이지](https://yangjin-lee.github.io/NanoLab/)를 새로고침하세요.

| 수정할 내용 | 파일 |
| --- | --- |
| 홈 제목과 소개 | [home.js](home.js) |
| 최신 소식과 뉴스 | [news.js](news.js) |
| 학회 활동 및 사진 | [activities.js](activities.js) |
| 연구 설명, 그림, 대표 논문 번호 | [research.js](research.js) |
| 연구책임자 소개와 이력 | [pi.js](pi.js) |
| 현재 구성원과 졸업생 | [members.js](members.js) |
| 논문과 원문 링크 | [publications.js](publications.js) |
| 장비 목록 | [facilities.js](facilities.js) |
| 연락처, 모집 안내, 하단 갱신일 | [contact.js](contact.js) |

## 항목 추가하기

- 뉴스는 첫 항목 위에 아래 형식으로 한 줄을 추가하세요.
  ```js
  ["2027.03", "A new student joined our lab."],
  ```
- 논문은 첫 번째 `{ ... },` 전체를 복사해 바로 위에 붙이고 번호, 인용문, 연도, 링크를 바꾸세요. 맨 위 논문에 NEW가 표시됩니다. 기존 번호는 연구 페이지에서 사용합니다.
- 구성원은 같은 목록의 한 사람을 복사하고 항목 사이에 쉼표를 넣으세요. 따옴표, 괄호, 쉼표를 지우지 마세요.
- 공개 가능한 사진만 [images](../images)에 올리세요. 연구 그림은 research 폴더에 올리고 research.js의 figure.src를 바꾸세요. members와 facilities 폴더는 향후 사진용이며 업로드만으로 표시되지는 않습니다.
- 수정 후 문제가 생기면 해당 파일의 History에서 이전 내용을 확인한 뒤 복원해 저장하세요.
