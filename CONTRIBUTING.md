# 함께 작업하는 방법

달력 위젯과 그 위젯이 들어갈 페이지를 이 저장소에서 따로 만듭니다.

## 폴더 나누기

| 작업 | 위치 | 브랜치 예 |
| --- | --- | --- |
| 달력 위젯 | `calendar-widget/` | `calendar-widget` |
| 위젯이 들어갈 페이지 | 별도 폴더 (예: `page/`) | `page` |

상대방 폴더의 파일은 직접 고치지 않습니다. 고칠 것이 있으면 이슈를 만들어 알립니다.
루트의 공용 파일(`CONTRIBUTING.md`, `CLAUDE.md`, `.gitattributes`, `docs/`)은 고치기 전에 서로 알립니다.

## 작업 순서

`main`에는 직접 푸시하지 않고 Pull Request로만 합칩니다.

1. 최신 `main`에서 브랜치를 만듭니다.

       git switch main
       git pull
       git switch -c page

2. 자기 폴더의 파일만 커밋하고 푸시합니다.

       git add page
       git commit -m "Add page layout"
       git push -u origin page

3. GitHub에서 Pull Request를 만들고, 상대방이 확인한 뒤 합칩니다.
4. 합친 브랜치는 지우고, 다음 작업은 1번부터 다시 시작합니다.

작업 중에 `main`이 바뀌면 자기 브랜치에서 `git pull origin main`으로 가져옵니다.

## 위젯과 페이지의 약속

- 위젯 코드의 원본은 `calendar-widget/widget.html`입니다. 페이지에 복사해 넣은 사본은 고치지 않고, 원본이 바뀌면 다시 복사합니다.
- `inha-cal` id와 `ic-`로 시작하는 class는 위젯이 씁니다. 페이지에서는 쓰지 않습니다.
- 페이지의 공통 스타일(`table`, `td`, `li`, `button` 등)은 위젯 모양에 영향을 줄 수 있습니다. 위젯을 넣은 뒤 화면을 확인합니다.
