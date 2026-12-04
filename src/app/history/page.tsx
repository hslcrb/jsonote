// Generated from docs/development/integrated-history.md. Do not edit.
const sections = [
  {
    "id": "S01",
    "refs": [
      {
        "id": "E01",
        "url": "https://github.com/hslcrb/jsonote/blob/cf2952ceca621ff737dc1cce1b585269cb1f8b42/README_ko.md"
      },
      {
        "id": "E02",
        "url": "https://github.com/hslcrb/jsonote/blob/cf2952ceca621ff737dc1cce1b585269cb1f8b42/src/types/note.ts"
      }
    ],
    "translations": {
      "ko": {
        "title": "파일을 중심으로 한 노트 모델",
        "paragraphs": [
          "README는 JSON 파일을 개인 저장소와 연결하는 노트 앱을 제시한다 [E01]. 실제 Note 타입은 metadata, content, 선택적인 data를 구분한다. metadata에는 id, title, 생성·수정 시각, tags, parentId와 데이터베이스 설정이 포함된다 [E02]. 사용자 요구의 최초 발언은 아직 확보하지 못했다."
        ]
      },
      "en": {
        "title": "A file-centered note model",
        "paragraphs": [
          "The README presents a note app that connects JSON files to a personal repository [E01]. The Note type separates metadata, content and optional data; metadata includes id, title, creation and update times, tags, parentId and database settings [E02]. The original user request has not yet been recovered."
        ]
      },
      "ja": {
        "title": "ファイルを中心とするノートモデル",
        "paragraphs": [
          "README は JSON ファイルを個人のリポジトリと接続するノートアプリを示す [E01]。Note 型は metadata、content、任意の data を分離し、metadata に id、title、作成・更新時刻、tags、parentId、データベース設定を含む [E02]。当初のユーザー要求はまだ確認できていない。"
        ]
      }
    }
  },
  {
    "id": "S02",
    "refs": [
      {
        "id": "E03",
        "url": "https://github.com/hslcrb/jsonote/blob/cf2952ceca621ff737dc1cce1b585269cb1f8b42/src/lib/storage.ts"
      },
      {
        "id": "E04",
        "url": "https://github.com/hslcrb/jsonote/blob/cf2952ceca621ff737dc1cce1b585269cb1f8b42/src/app/api/github/sync/route.ts"
      }
    ],
    "translations": {
      "ko": {
        "title": "저장과 동기화의 경계",
        "paragraphs": [
          "GitHubStorage는 notes 아래 JSON을 읽고 쓰며 저장을 최대 3회 시도한다. LocalStorage는 Electron 파일 시스템, 브라우저 폴더 API, localStorage 경로를 구분한다. GitLab 및 S3 클래스는 현재 빈 구현이므로 실제 동기화 지원으로 계산하지 않는다 [E03]. 서버는 기존 파일 SHA를 조회하여 GitHub Contents API를 호출하지만 실제 다중 편집 충돌 해결을 시험하지 않았다 [E04]."
        ]
      },
      "en": {
        "title": "Storage and synchronization boundaries",
        "paragraphs": [
          "GitHubStorage reads and writes JSON under notes and attempts saves up to 3 times. LocalStorage distinguishes Electron files, the browser directory API and localStorage. GitLab and S3 classes are empty implementations, not verified synchronization providers [E03]. The server looks up existing file SHAs for GitHub Contents API calls; concurrent edit conflict resolution has not been tested [E04]."
        ]
      },
      "ja": {
        "title": "保存と同期の境界",
        "paragraphs": [
          "GitHubStorage は notes 内の JSON を読み書きし、保存を最大 3 回試行する。LocalStorage は Electron のファイル、ブラウザーのフォルダー API、localStorage を区別する。GitLab と S3 のクラスは空の実装であり、検証済みの同期機能には数えない [E03]。サーバーは既存ファイルの SHA を取得して GitHub Contents API を呼ぶが、同時編集の競合解決は未検証である [E04]。"
        ]
      }
    }
  },
  {
    "id": "S03",
    "refs": [
      {
        "id": "E05",
        "url": "https://github.com/hslcrb/jsonote/blob/cf2952ceca621ff737dc1cce1b585269cb1f8b42/src/lib/mcp/server.ts"
      },
      {
        "id": "E06",
        "url": "https://github.com/hslcrb/jsonote/blob/cf2952ceca621ff737dc1cce1b585269cb1f8b42/package.json"
      }
    ],
    "translations": {
      "ko": {
        "title": "에이전트와 실행 환경",
        "paragraphs": [
          "MCP 서버 코드는 list_notes, read_note, create_note를 저장소 추상화에 연결한다 [E05]. package.json은 Next 16.1.3, React 19.2.3, Electron 및 Node 22.12.0 이상 조건을 명시한다 [E06]. 웹과 데스크톱의 실제 배포·외부 도구 연동 성공은 이 조사에서 확인하지 않았다."
        ]
      },
      "en": {
        "title": "Agent and runtime boundaries",
        "paragraphs": [
          "The MCP server connects list_notes, read_note and create_note to the storage abstraction [E05]. package.json specifies Next 16.1.3, React 19.2.3, Electron and Node 22.12.0 or newer [E06]. Successful web or desktop deployment and live external tool integration have not been verified in this investigation."
        ]
      },
      "ja": {
        "title": "エージェントと実行環境",
        "paragraphs": [
          "MCP サーバーは list_notes、read_note、create_note をストレージ抽象化に接続する [E05]。package.json は Next 16.1.3、React 19.2.3、Electron、Node 22.12.0 以上を指定する [E06]。ウェブ・デスクトップの実配布と外部ツール連携の成功は今回未確認である。"
        ]
      }
    }
  },
  {
    "id": "S04",
    "refs": [
      {
        "id": "E07",
        "url": "https://github.com/hslcrb/jsonote/blob/cf2952ceca621ff737dc1cce1b585269cb1f8b42/src/app/globals.css"
      },
      {
        "id": "E08",
        "url": "https://github.com/hslcrb/jsonote/blob/cf2952ceca621ff737dc1cce1b585269cb1f8b42/src/contexts/LanguageContext.tsx"
      },
      {
        "id": "E09",
        "url": "https://github.com/hslcrb/jsonote/commit/88e55f5e3a792d2e3322180d7343852ef67400e6"
      }
    ],
    "translations": {
      "ko": {
        "title": "시각 체계와 언어",
        "paragraphs": [
          "현재 CSS는 다크·라이트 테마 변수와 나눔고딕·나눔명조 서체 선택을 정의한다 [E07]. LanguageContext는 ko, en, ja 선택을 저장하고 브라우저 언어를 참고한다 [E08]. 2026-04-01 커밋 메시지는 과한 UI를 되돌리고 미니멀한 푸터를 복원했다고 기록한다 [E09]. 이는 당시 기록이며 과거 화면의 실측 비교는 남아 있다."
        ]
      },
      "en": {
        "title": "Visual system and language",
        "paragraphs": [
          "The current CSS defines dark/light theme variables and Nanum Gothic/Myeongjo font choices [E07]. LanguageContext stores ko, en or ja and consults the browser language [E08]. A 2026-04-01 commit message records reverting an overdesigned UI and restoring a minimalist footer [E09]. That is a historical record, not a measured comparison of earlier screens."
        ]
      },
      "ja": {
        "title": "視覚体系と言語",
        "paragraphs": [
          "現在の CSS はダーク・ライトのテーマ変数と Nanum Gothic・Myeongjo の書体選択を定義する [E07]。LanguageContext は ko、en、ja の選択を保存し、ブラウザー言語を参照する [E08]。2026-04-01 のコミットメッセージは過剰な UI を戻し、ミニマルなフッターを復元したと記録している [E09]。これは当時の記録であり、旧画面の実測比較ではない。"
        ]
      }
    }
  },
  {
    "id": "S05",
    "refs": [
      {
        "id": "E10",
        "url": "https://github.com/hslcrb/jsonote/commit/7d79f958def71a98a1ae1a2a2df1a8c197c5c240"
      },
      {
        "id": "E11",
        "url": "https://github.com/hslcrb/jsonote/commit/0322b29cdcbd3fda058601faaeb3d6ad8bb54288"
      },
      {
        "id": "E12",
        "url": "https://github.com/hslcrb/jsonote/commit/e011b058e63468f8776a21d97f946441e313f173"
      },
      {
        "id": "E13",
        "url": "https://github.com/hslcrb/jsonote/commit/cf2952ceca621ff737dc1cce1b585269cb1f8b42"
      }
    ],
    "translations": {
      "ko": {
        "title": "관측된 성장의 시간축",
        "paragraphs": [
          "2026-02-01 기록은 마크다운 표 편집을, 2026-04-01 기록은 일기 템플릿과 NoteMetadata version 필드의 정식 추가를 언급한다 [E10] [E11] [E12]. 2026-11-03 기록은 Actions 워크플로를 텍스트로 보존하며 비활성화했다는 변경이다 [E13]. 커밋 메시지 기준의 부분 연표이며 부모별 전체 diff와 기여 배분은 미확인이다."
        ]
      },
      "en": {
        "title": "Observed development timeline",
        "paragraphs": [
          "Records dated 2026-02-01 mention Markdown table editing, and records dated 2026-04-01 mention diary templates and formally adding the NoteMetadata version field [E10] [E11] [E12]. The 2026-11-03 record describes disabling Actions while preserving the workflow as text [E13]. This is a partial commit-message timeline; full parent-by-parent diffs and contribution attribution remain unverified."
        ]
      },
      "ja": {
        "title": "観測された開発の時間軸",
        "paragraphs": [
          "2026-02-01 の記録は Markdown 表編集を、2026-04-01 の記録は日記テンプレートと NoteMetadata の version フィールドの正式追加を述べる [E10] [E11] [E12]。2026-11-03 の記録は Actions のワークフローをテキストで保存し無効化した変更を示す [E13]。コミットメッセージに基づく部分的な年表であり、全親差分と貢献者別の帰属は未確認である。"
        ]
      }
    }
  },
  {
    "id": "S06",
    "refs": [
      {
        "id": "E14",
        "url": "https://github.com/hslcrb/jsonote/blob/cf2952ceca621ff737dc1cce1b585269cb1f8b42/src/lib/storage.ts"
      },
      {
        "id": "E15",
        "url": "https://github.com/hslcrb/jsonote/blob/cf2952ceca621ff737dc1cce1b585269cb1f8b42/src/types/note.ts"
      }
    ],
    "translations": {
      "ko": {
        "title": "실패에서 얻는 다음 설계 과제",
        "paragraphs": [
          "저장소 코드의 오류 처리와 파일 이름 변경 경로를 읽었지만, 데이터 보존 및 복구를 실험하지 않았다 [E14]. 다음 검증은 격리된 임시 데이터로 이름 변경, 동시 편집, 네트워크 실패, 재시작 후 재열람을 확인하는 것이다. 모델의 version 필드만으로 호환성이나 무손실을 보장하지 않는다 [E15]. 이번 문서는 원본 기능을 바꾸지 않는 부분 조사 기록이다."
        ]
      },
      "en": {
        "title": "Design questions raised by failure",
        "paragraphs": [
          "Storage error handling and file rename paths were reviewed, but data preservation and recovery were not experimentally verified [E14]. The next tests should use isolated temporary data for rename, concurrent edits, network failure and reopening after restart. The version field alone does not guarantee compatibility or lossless recovery [E15]. This document is a partial investigation that does not change original product features."
        ]
      },
      "ja": {
        "title": "失敗から得られる次の設計課題",
        "paragraphs": [
          "ストレージのエラー処理とファイル名変更経路を読んだが、データ保全と復旧は実験していない [E14]。次の検証では隔離した一時データを用いて名前変更、同時編集、ネットワーク障害、再起動後の再閲覧を確認する。version フィールドだけで互換性や無損失を保証できない [E15]。本文は既存製品の機能を変更しない部分調査記録である。"
        ]
      }
    }
  }
] as const;
const languages = [{code:"ko",label:"한국어"},{code:"en",label:"English"},{code:"ja",label:"日本語"}] as const;

export default function HistoryPage() {
  return <main style={{height:"100dvh",overflowY:"auto",padding:"clamp(1rem, 4vw, 3rem)",background:"var(--bg-primary)",color:"var(--text-primary)",fontFamily:"var(--font-family-primary)",lineHeight:1.8,overflowWrap:"anywhere"}}>
    <div style={{maxWidth:800,margin:"0 auto"}}>
      <h1 lang="en" style={{fontSize:"clamp(1.5rem, 4vw, 2.25rem)"}}>JSONOTE — Integrated development history</h1>
      <nav aria-label="Language" style={{display:"flex",flexWrap:"wrap",gap:"1rem",marginBlock:"1rem"}}>{languages.map(({code,label})=><a key={code} href={"#"+code} lang={code} hrefLang={code}>{label}</a>)}</nav>
      {languages.map(({code,label})=><article key={code} id={code} lang={code} style={{marginBlock:"2rem"}}>
        <h2 style={{fontSize:"1.4rem",marginBlock:"1rem"}}>{label}</h2>
        {sections.map(section=><section key={section.id} className="glass-card" style={{padding:"clamp(1rem, 3vw, 1.5rem)",marginBlock:"1rem"}}>
          <h3 style={{fontSize:"1.1rem",marginBottom:".7rem"}}>{section.translations[code].title}</h3>
          {section.translations[code].paragraphs.map((p,i)=><p key={i} style={{marginBlock:".5rem"}}>{p}</p>)}
          <ul style={{display:"flex",flexWrap:"wrap",gap:"1rem",listStyle:"none",marginTop:".75rem"}}>{section.refs.map(ref=><li key={ref.id}><a href={ref.url}>{ref.id}</a></li>)}</ul>
        </section>)}
      </article>)}
      <a href="/" aria-label="JSONOTE home">JSONOTE ↗</a>
    </div>
  </main>;
}
