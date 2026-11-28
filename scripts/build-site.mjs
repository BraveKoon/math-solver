// GitHub Pages 사이트를 _site/ 에 만든다.
//   - site/ 의 정적 파일(지원 페이지)을 복사
//   - docs/PRIVACY.md 를 개인정보 처리방침 페이지(/privacy/)로 변환 (정책 원문은 한 곳에서만 관리)
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const root = new URL('../', import.meta.url);
const at = (p) => fileURLToPath(new URL(p, root));

export function renderPrivacy(markdown) {
  const body = marked.parse(markdown, { gfm: true });
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>개인정보 처리방침 · 오일러</title>
<link rel="stylesheet" href="../style.css">
</head>
<body>
<main>
<p class="back"><a href="../">← 오일러</a></p>
${body}
</main>
</body>
</html>
`;
}

export function build() {
  rmSync(at('_site'), { recursive: true, force: true });
  cpSync(at('site'), at('_site'), { recursive: true });
  mkdirSync(at('_site/privacy'), { recursive: true });
  writeFileSync(at('_site/privacy/index.html'), renderPrivacy(readFileSync(at('docs/PRIVACY.md'), 'utf8')));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  build();
  console.log('built _site/');
}
