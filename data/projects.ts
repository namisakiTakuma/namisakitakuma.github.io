// 一覧のカードに出す項目。どのプロジェクトにも共通
interface ProjectCardFields {
  id: string;
  title: string;
  category: string;
  // 一覧のカードに出す、ひとことの説明
  summary: string;
  // 一覧のカードで目立たせる成果。==…== で囲むと蛍光ペンが引かれる
  highlight?: string;
  // 一覧のカードの上に出す画像（1200:630 にそろえて public/images/projects/ に置く）。ないときは薄いアイコンだけの枠になる
  image?: { src: string; alt: string };
  // 誰と作ったか。個人か、シーみる（チーム）か。一覧はこれで2つに分けて並べ、詳細ページでは分類の前に出す。
  // 企業との共同制作は、タグの「企業との協業」で示す
  team: "solo" | "cmiru";
  // 企画の側から見たタグ（何をしたか・どう始まったか）。技術は詳細ページの「技術の見どころ」の文に書く
  tags: string[];
  status?: "ongoing";
}

// 詳細ページ（/projects/<id>/）を作るプロジェクト
export interface ProjectItem extends ProjectCardFields {
  // 詳細ページの最初に出す短い動画（MP4）。自動では音なしで流れ、見た人が音を出せる。src は Cloudflare R2 の URL（サイト内の /videos/… でもよい）。
  // poster は読み込む前と動きを減らす設定のときに出す表紙で、public/images/projects/ に置く。width と height は動画の縦横で、縦長なら幅を狭めて出す。label は動画の中身の説明
  video?: { src: string; poster: string; width: number; height: number; label: string };
  // 始まり方。課題から始まったものは「背景課題」、人の声から始まったものは「きっかけ」という見出しになる
  originKind: "problem" | "trigger";
  // 詳細ページは、作ったものの面白さと技術を見せる。始まり → できること → 技術の見どころ → 担当 → 結果 の順に出す。
  // 始まりは1〜2文に縮める
  origin: string;
  // 作った本人に聞く形の対話。あるときは、始まり（origin）の代わりに詳細ページの最初に出す。
  // 対談記事のように、q（聞き手の問い）は左に、a（本人の答え）は右に、それぞれアイコンと一緒に出す。a は答えを行ごとに分けたもので、最初の行は少し濃くする
  interview?: { q: string; a: string[] }[];
  // 使う人から見て、何ができるか・どう遊ぶか
  features: { label: string; text: string }[];
  // 技術の工夫。何をどう解いたか
  techPoints: { label: string; text: string }[];
  // 担当。チームで作ったものだけ書く
  role?: string;
  // 結果。一覧のカードの highlight だけでは伝わりきらないときに書く
  result?: string;
  url?: string;
  // 配っているプロダクトなら、data/apps.ts の slug。詳細ページに紹介ページ（/apps/<slug>/）へのリンクが出る
  app?: string;
}

// 詳細ページを作らず、カードから外のページを直接開くもの。企画や運営で関わり、作ったもの自体の技術は見せないときに使う
export interface ProjectLinkItem extends ProjectCardFields {
  // カードを押すと、新しいタブで開くページ
  link: string;
}

export type ProjectEntry = ProjectItem | ProjectLinkItem;

// 詳細ページがあるか
export function hasDetail(project: ProjectEntry): project is ProjectItem {
  return !("link" in project);
}

export type Locale = "ja" | "en";

export const projectsDataByLocale: Record<Locale, ProjectEntry[]> = {
  ja: [
    {
      id: "picotouch",
      title: "アニマル ピコタッチ",
      category: "新規事業 / 企画開発 / エンタメ",
      summary:
        "カードをスマホにタッチして遊ぶ数字推理ボードゲーム。家族や友達と、勝負にしてみてね。",
      highlight: "==幕張メッセのボードゲームマーケットで展示==、Amazonで販売中",
      image: {
        src: "/images/projects/picotouch.webp",
        alt: "アニマル ピコタッチのロゴと、動物が描かれたカード",
      },
      team: "cmiru",
      tags: ["企業との協業", "ゲーム企画", "展示会出展"],
      originKind: "problem",
      origin:
        "役員として経営に携わるシーみるに、取引先企業から、NFCカードの販売を広げたいという相談があった。NFC名刺などのビジネス向けが中心だったため、自分たちも作ってみたかったゲームとして、家族で遊べる形にすることにした。",
      interview: [
        {
          q: "どんなゲームなんですか？",
          a: [
            "Hit&Blowのようにみんなで1つの数字を当てるゲームです！",
            "答えるたびに、数字も場所も合っている「Hit」と、数字だけ合っている「Blow」の2つのヒントが出ます。それを手がかりに、最初に当てた人の勝ちです。",
            "答える権利は、カードをスマホにタッチした人のものです。",
          ],
        },
        {
          q: "どうしてカードをタッチする形にしたんですか？",
          a: [
            "カードを使ってタッチしてもらうことで新しいゲーム性を演出することができました。",
            "順番に答えるのではなく、答えたい人がタッチして答えます。答えが分かりかけてくる終盤は、全員が一気にタッチしにくるので、一瞬の速さの勝負になるんです。",
            "それに、ゲームの進行は1つのスマホの画面にまとめているので、全員が同じ場所を見るようになります。答えた履歴は、それぞれのスマホのブラウザから見られます。",
          ],
        },
        {
          q: "実際に遊んでもらって、どうでしたか？",
          a: [
            "思っていたより幅広い人に楽しんでもらえました。",
            "幕張メッセのボードゲームマーケットに出展して、家族連れだけでなく、海外から来た方にも遊んでもらえました。",
            "今はAmazonで販売しているので、気になった方はぜひ。",
          ],
        },
      ],
      features: [
        {
          label: "相棒を選ぶ",
          text: "アプリを起動して、6枚のプレイヤーカードから相棒を選んでタッチする。各プレイヤーには体力があり、その回数分だけ行動できる。難易度も選べる。",
        },
        {
          label: "数字を当てる",
          text: "1つの数字をみんなで当てて、最初に当てた人が勝ち。回答すると、数字も場所も合っている数の「Hit」と、数字は合っているが場所が違う数の「Blow」の、2つのヒントが出る。",
        },
        {
          label: "回答権は早い者勝ち",
          text: "回答権は、カードをスマホにタッチして取る。",
        },
        {
          label: "ヒントを見る",
          text: "アプリに出るQRコードを読み込むと、ほかのスマホからもヒントを見られる。",
        },
        {
          label: "イベント",
          text: "ゲームが進むと、まれにイベントが起きる。参加したいときは、カードをスキャンする。",
        },
      ],
      techPoints: [
        {
          label: "タッチする手ざわり",
          text: "NFCならではの、カードを手に取ってタッチする操作を軸に、短い時間でも盛り上がる画面と流れを設計した。",
        },
        {
          label: "アプリとWebで分ける",
          text: "ゲームはアプリで遊び、履歴はWebで見る形に分けた。ゲーム画面はFlutterで作り、バックエンドと履歴の管理はGCPに置いた。",
        },
      ],
      role:
        "ターゲットをファミリー層へ広げる方針を立て、NFCカードを使ったHit&Blow形式のボードゲームを企画した。アプリとWebの役割分担も設計した。",
      result:
        "2025年12月に==幕張メッセ開催のボードゲームマーケットで展示==し、海外来場者からファミリー層まで幅広く好評を得た。現在はAmazonで販売中。",
      url: "https://www.amazon.co.jp/dp/B0GTYYW9NG",
    },
    {
      id: "yes-or-no",
      title: "YES or NO",
      category: "Webサービス / リアルタイム通信 / エンタメ",
      summary:
        "普段聞けないことを、匿名のYESとNOでこっそり聞いてみよう。誰が答えたかは、誰にも分かりません。",
      highlight: "99人の一斉回答で==失敗した操作0件・集計の不一致0件==",
      image: { src: "/images/projects/yes-or-no.webp", alt: "YES or NO のロゴ" },
      video: {
        src: "https://portfolio-media.ta-namisaki.workers.dev/yes-or-no-promo-v1.mp4",
        poster: "/images/projects/yes-or-no-video.webp",
        width: 720,
        height: 1280,
        label: "YES or NO の紹介動画。スマホから匿名で質問を出し、みんなが匿名で答え、結果発表で盛り上がる",
      },
      team: "cmiru",
      tags: ["ゲーム企画", "友人の声から"],
      originKind: "trigger",
      origin:
        "友人から、みんなで集まる場で遊べるゲームがほしいという声を聞いたのが始まり。人前では答えにくい質問でも本音が聞けて、事前準備のいる匿名アンケートと違い、その場で質問を出し合える、登録なしのゲームとして作った。",
      interview: [
        {
          q: "どうして作ったんですか？",
          a: [
            "チームメンバーの友人からの要望でした。匿名で質問できるゲームがほしいと言われたのがきっかけですね。",
            "人前だと答えにくい質問ってありますよね。でも匿名なら本音が聞けるんです。誰が答えたかはわからないので、ちょうど良いハラハラ感があります。",
          ],
        },
        {
          q: "大人数で遊んでも大丈夫ですか？",
          a: [
            "大丈夫です！",
            "実は最初の作りだと、大人数が一斉に答えたときにうまく動かなかったんです。そこで仕組みごと作り直しました。",
            "99人で一斉に答える試験をして、失敗も集計のずれも0件だったので、安心して遊んでもらえると思います。",
          ],
        },
        {
          q: "遊んだデータは残るんですか？",
          a: [
            "ゲームのデータは24時間で消えます！",
            "ニックネームや、誰がどう答えたかは、ルームを作ってから24時間で消すようにしています。名前やメールアドレスの登録もありません。",
            "ただ、お題を良くしていくために、お題の文とYES・NOの人数だけは、誰のものか分からない形にして残しています。",
          ],
        },
      ],
      features: [
        {
          label: "参加する",
          text: "登録なしで、スマホからルームコードかQRコードで参加する。",
        },
        {
          label: "答える",
          text: "参加者が投稿した質問に、順番に匿名でYES/NOで答える。",
        },
        {
          label: "結果を見る",
          text: "誰が何と答えたかは分からず、集計した結果だけが画面に出る。",
        },
      ],
      techPoints: [
        {
          label: "99人の一斉回答でも壊れない",
          text: "最初のFirebaseの構成では、大人数が一斉に答えると書き込みが競合した。そこでCloudflare WorkersとDurable Objectsへ移り、ルームごとに処理を1本にまとめた。99人・10問の負荷試験では、一斉参加・一斉回答で==失敗した操作0件・集計の不一致0件==を確かめた。",
        },
        {
          label: "答えを読ませない",
          text: "質問と投票は利用者から読めないようにし、匿名化した集計結果だけを配る。不正な利用は、Turnstileとレート制限で防ぐ。",
        },
        {
          label: "裏に回しても戻る",
          text: "状態はWebSocketで配る。iPhoneのSafariやChromeでアプリを裏に回して戻しても、自動で最新の状態に戻ることを実機で確かめた。",
        },
        {
          label: "お題を良くする",
          text: "利用データはD1にためてBigQueryへ毎日送り、お題の改善に使っている。",
        },
      ],
      role:
        "株式会社シーみるのプロダクトとして、開発メンバーとともにサービスの方向性を検討した。バックエンドのCloudflare移行や本番切り替え、プライバシーポリシー改定などのプルリクエストをレビューし、リリース判断を担当した。",
      url: "https://yesno.cmiru.com",
    },
    {
      id: "machinaka-bingo",
      title: "街なかビンゴ",
      category: "モバイルアプリ / 企画開発 / 地域・おでかけ",
      summary:
        "いつもの散歩道が、ちょっとした宝探しになるかも。一人でも友達とでも。ぜひ遊んでみてね。",
      highlight: "==App StoreとGoogle Playで公開==",
      image: {
        src: "/images/projects/machinaka-bingo.webp",
        alt: "街なかビンゴのアプリ画面と、街並みのイラスト",
      },
      team: "cmiru",
      tags: ["サービス企画", "友人の声から"],
      originKind: "trigger",
      origin:
        "友人たちが普段から遊んでいた、街で見つけたものでマスを埋めていく手作りのビンゴを、本人たちの声を受けてアプリにした。既存のビンゴアプリは抽選型が中心で、街歩きと組み合わせて遊べるものは少なかった。",
      interview: [
        {
          q: "どうやって遊ぶんですか？",
          a: [
            "見つけたら写真を撮るだけです。",
            "まずビンゴカードを作ります。自分で好きな言葉を入れてもいいですし、おすすめのテーマから選んだり、おまかせで作ったりもできます。",
            "あとは街を歩いて、見つけたものを写真付きでマスに記録していきます。完成したカードは画像で残せるので、思い出にもなりますよ！",
          ],
        },
        {
          q: "友達と一緒に遊べますか？",
          a: [
            "遊べます。同じカードでどっちが先にビンゴになるか、競ってみるのも楽しいと思います。",
            "作ったカードをリンクで送れる機能も実装予定です。",
          ],
        },
        {
          q: "どんな場面で遊んでほしいですか？",
          a: [
            "いつもの散歩や、旅行先で遊んでほしいです。",
            "知っている道でも、探しながら歩くと意外と見つからなかったり、今まで気づかなかったものが見つかったりするんです。",
            "友達との街歩きや、子どもとのお出かけにもぜひ！",
          ],
        },
      ],
      features: [
        {
          label: "カードを作る",
          text: "好きな言葉を入れる、おすすめのテーマから選ぶ、単語群からランダムに作る、の3通りでカードを作れる。3×3〜5×5のサイズやFREEマスも選べる。",
        },
        {
          label: "見つけて埋める",
          text: "見つけたマスは写真付きで記録できる。完成したカードは画像として保存できる。",
        },
        {
          label: "友達に送る",
          text: "作ったカードをリンクで友達に送る機能は、これから実装する予定。",
        },
      ],
      techPoints: [
        {
          label: "リンク1本で共有（予定）",
          text: "カードをリンクで共有し、受け取った人がWeb版からも遊べるようにする機能は、これから実装する予定。",
        },
        {
          label: "公開した後も育てる",
          text: "FlutterでiOSとAndroidのアプリを作った。Remote Configで更新を案内し、GA4では同意を得てから計測する。ランディングページはCloudflare Pagesで公開した。",
        },
      ],
      role:
        "株式会社シーみるのプロダクトとして、開発メンバーとともに企画・サービス設計に関わった。",
      url: "https://bingo.cmiru.com",
    },
    {
      id: "pictogram-workshop",
      title: "伝わるピクトグラムをデザインしよう！",
      category: "イベント出展 / ワークショップ / 教育",
      summary:
        "言葉を使わずに、形の組み合わせだけで伝えられるかな？ 小学生のみんなと一緒に、ピクトグラムを作るワークショップをしました。",
      highlight: "==堺市主催の探究イベントに出展==、作品は特設サイトで公開",
      image: {
        src: "/images/projects/pictogram-workshop.webp",
        alt: "作品展示特設サイトの表紙。「これ、どんな状況!? 伝わるピクトグラムをデザインしよう！」の題字と、色とりどりの丸・三角・四角",
      },
      team: "cmiru",
      tags: ["ワークショップ企画", "講師", "ピクトグラム"],
      originKind: "trigger",
      origin:
        "堺市主催の、小学生のための夏の探究イベントに出展した。出された状況を、形と色だけで伝えるピクトグラムを作るワークショップを企画し、当日は講師として進めた。",
      interview: [
        {
          q: "どんなワークショップなんですか？",
          a: [
            "形の組み合わせだけで、状況を伝える絵を作るワークショップです！",
            "「バナナの皮注意」、「雲の上です」などのお題を出して、言葉を使わなくても伝わるピクトグラムを、小学生のみんなに考えてもらいました。",
            "堺市が開いた、小学生のための夏の探究イベントで実施しました。",
          ],
        },
        {
          q: "どうしてピクトグラムを題材にしたんですか？",
          a: [
            "ピクトグラムにはシンプルながらも伝わる工夫が施されていて、人に伝えることを考える題材としてピッタリだと考えました。",
            "ピクトグラムは言葉が使えないので、何を残して何を削るかを自分で考えないといけません。絵が得意かどうかは関係なく、誰でも考えるところから楽しめるのが良いなと思いました。",
          ],
        },
        {
          q: "子どもたちの作品はどうでしたか？",
          a: [
            "想像以上に伝わるピクトグラムでした。",
            "僕だと思いつかないような使い方がたくさん出てきて、僕のほうが勉強になりましたね。",
            "みんなの作品は特設サイトで見られるので、ぜひ見てみてください。",
          ],
        },
      ],
      features: [],
      techPoints: [],
      url: "https://pictogram.cmiru.com/",
    },
    {
      id: "memo-sync",
      title: "ちょこメモ",
      category: "ブラウザ拡張 / 生産性",
      summary:
        "ブラウザ上からちょこっとメモを書ける。そんなChrome拡張機能です。",
      image: {
        src: "/images/projects/memo-sync.webp",
        alt: "ちょこメモのアイコンと、チェックリストと表を書いたメモの画面",
      },
      video: {
        src: "https://portfolio-media.ta-namisaki.workers.dev/chocomemo-promo-v1.mp4",
        poster: "/images/projects/memo-sync-video.webp",
        width: 1280,
        height: 720,
        label: "ちょこメモの紹介動画。メモを書き、番号のタブで切り替え、2台のPCで同期し、画像ごとAIに渡し、秘密を伏せてコピーする",
      },
      team: "solo",
      tags: ["自分の不便から", "道具づくり"],
      originKind: "trigger",
      origin:
        "使っていたメモの拡張機能は、日本語での使いやすさや、複数のPCでの同期に物足りなさがあった。そこで、開いてすぐ書けて、どのPCでも同じメモが見られる道具を、自分で作ることにした。",
      interview: [
        {
          q: "メモの拡張機能はたくさんありますが、どうして自分で作ったんですか？",
          a: [
            "今まで使っていたメモの拡張機能は、日本語だと使いにくかったり、PCを変えるとメモが見られなかったりしたんです。",
            "Notionだったり、Googleドキュメントだとタブを切り替えないとですが、メモって思いついたときにすぐ書きたいですよね。",
            "だから、開いてすぐ書けて、どのPCでも同じメモが見られるものを自分で作りました。",
          ],
        },
        {
          q: "AIにそのまま渡せる機能があるそうですね？",
          a: [
            "そうなんです！",
            "僕はAIにコードを書いてもらうことが多いので、メモに書いた文章と画像を、まとめてコピーして貼れるようにしました。",
            "ただ、メモにはパスワードとかを書いてしまうこともありますよね。なので、それらしい文字を見つけたら、コピーする前に伏せられるようにもしています。",
          ],
        },
        {
          q: "メモの中身は、どこに保存されるんですか？",
          a: [
            "自分のPCと、Chromeの同期かGoogleドライブの中だけです。",
            "僕の元には何も送られません。なので、安心してお使いください。",
          ],
        },
      ],
      // できることは、紹介ページ（app/apps/chocomemo/page.tsx）の文を写したもの。紹介ページを直したら、ここも合わせる
      features: [
        {
          label: "書く",
          text: "番号のタブでメモを切り替える。書いたそばから保存する。日時や、表示中のページのタイトルとURLをボタンで入れられる。右クリックで、選んだ文字をメモに送れる。サイドパネルでも開ける。",
        },
        {
          label: "Markdown",
          text: "書式を付けて表示に切り替えると、見出しや表が整った見た目のまま書ける。「#」や「**」の記号は、カーソルのある所だけに出る。チェックボックスは押すだけで入れ替わり、箇条書きはEnterで次の行にも続く。行の頭で「/」を打つと、表・見出し・チェックボックスなどを選んで入れられる。「書式付きでコピー」で、Slack・Googleドキュメント・Gmailに貼っても書式が残る。",
        },
        {
          label: "探す・置換",
          text: "すべてのメモから探して、置換できる。大文字と小文字、全角と半角、ひらがなとカタカナは区別しない。置換の直後は「元に戻す」で戻せる。",
        },
        {
          label: "画像",
          text: "貼り付けとドラッグで画像を足せる。四角・矢印・文字で印を付けられる。書いている場所に「[画像 1]」の印が入る。",
        },
        {
          label: "AIに渡す",
          text: "「コピー」で、文章と画像の保存場所をまとめてコピーする。Claude CodeなどのコーディングAIにそのまま貼れる。",
        },
        {
          label: "整理",
          text: "グループで絞り込める。メモのタブもグループも、ドラッグで並べ替えられる。削除したメモと画像は、ゴミ箱から30日間戻せる。テキストやZIPで書き出し・取り込みができる。",
        },
        {
          label: "守る",
          text: "パスワード・APIキー・個人情報らしい文字を見つけて知らせる。コピーの前に、見つけた文字を伏せられる。メモを隠して、画面に出さないこともできる。隠すのは画面だけで、暗号化はしない。",
        },
      ],
      techPoints: [
        {
          label: "同期でメモを消さない",
          text: "メモは番号ではなく固定のIDで扱い、メモごとに新しいほうを採用する。両方のPCで書き換わっていたときは、負けたほうをバックアップに取って知らせ、消えたことも印を残して伝える。同期の動きは、自動テストで確かめられるようにした。",
        },
        {
          label: "2つの同期方式",
          text: "同期は、Chromeの同期機能か、Googleドライブのアプリ専用の見えない場所から選べる。Chromeの同期機能は合計100KB、日本語でおよそ3万字までで、画像は貼れない。Googleドライブなら容量を気にせず、画像も貼れる。ドライブのほかのファイルは読まない。",
        },
        {
          label: "メモを外に出さない",
          text: "メモは利用者のPCとGoogleアカウントの中だけに置き、開発者のサーバー・利用状況の記録・広告のない形にした。パスワードやAPIキーらしい文字も、PCの中だけで見つける。外部のライブラリは編集欄のCodeMirrorだけにし、外のサーバーからスクリプトを読み込むこともない。",
        },
      ],
      url: "https://github.com/namisakiTakuma/memo-sync",
      app: "chocomemo",
      status: "ongoing",
    },
    {
      id: "my-travel",
      title: "たくまっぷ",
      category: "Webサービス / 地図",
      summary:
        "僕が遊びに行った先を記録するところ。ただ記録するだけじゃなくて、一緒に遊んだ人やサイトを訪れた人に面白いと思ってもらえるサイトにできたらいいなあ。",
      highlight: "本番で公開し、==26の旅・156か所の足あとを記録==",
      image: {
        src: "/images/projects/my-travel.webp",
        alt: "My Travel Map の題字と、旅の写真と、絵本風の日本地図",
      },
      team: "solo",
      tags: ["自分のための記録", "体験設計"],
      originKind: "trigger",
      origin:
        "旅行や登山、食べ歩きで行った場所を、あとから振り返る場所がなかった。行った場所を地図で一目で見られて、眺めるだけでも楽しい自分用の記録を作ることにした。",
      interview: [
        {
          q: "他にも旅行記録アプリってありそうですが、どうして作ったんですか？",
          a: [
            "言うなれば自己満です！",
            "旅行が好きなので、それを見返せるようなものが欲しいというのが一番にありますね。",
            "今まで人が経験してきたことって本当に価値があると思うんです。ただ、僕は記憶力がいい方ではなくて、忘れっぽいところがあります。だからよく色んなことを記録するようにしてます。",
            "けど、ただ記録するだけじゃ面白くないですよね。だから作りました。",
          ],
        },
        {
          q: "せっかく作ったのに、サービス化はしないんですか？",
          a: [
            "しないです！",
            "本当は皆も使えるようにしたいですけど、似たサービスは多く存在していますし、人に使って満足してもらえるほど良いものであるとは思っていません。",
            "ただ、友達からの使いたいという声が思ったよりも多かったので、僕の友達が使えるようにはするかも？です笑",
          ],
        },
        {
          q: "あなたのことを知らない人が見ても、楽しめますか？",
          a: [
            "楽しめると思います！",
            "知らない人でも、場所のクイズだったり、おまかせで旅をお見せする機能があるので、行く場所の参考になったり、楽しんでもらえるかなと思います。",
            "ぜひ見に来てください！",
          ],
        },
      ],
      features: [
        {
          label: "本のようにめくる",
          text: "表紙が本のようにめくれる。旅を開くと、ねこが道のりを歩いて足あとを残す。",
        },
        {
          label: "旅ごとの絵日記",
          text: "旅ごとの挿絵は旅のデータから組み立てるので、写真がない旅でも1ページになる。",
        },
        {
          label: "ふりかえる",
          text: "都道府県のスタンプ、年ごとのふりかえり、前の年の同じころの旅を出す「あの日の旅」で、行った旅を振り返れる。",
        },
      ],
      techPoints: [
        {
          label: "続けられる形に作り直す",
          text: "最初はJSONファイルを手で直す静的サイトにしたが、更新の手間が重いと続かないと分かり、DBと管理画面「旅の編集室」に作り直した。旅の追加、場所の検索、立ち寄り先の並べ替え、写真の追加を画面からできる。写真に撮影日や場所を入れる設計もやめ、続けられる最小の形にした。",
        },
        {
          label: "Cloudflareの上で動かす",
          text: "Next.jsをCloudflare Workersで動かし、データはDrizzleを通してD1に、写真はR2に置く。地図はMapLibreとOpenFreeMapで描き、色はパレットの定義から作った。",
        },
        {
          label: "写真から場所を漏らさない",
          text: "写真はブラウザで縮小し、位置情報の入ったEXIFを消してから送る。",
        },
      ],
      url: "https://my-travel.ta-namisaki.workers.dev",
      status: "ongoing",
    },
  ],
  en: [
    {
      id: "picotouch",
      title: "Animal PicoTouch",
      category: "New Business / Product Planning / Entertainment",
      summary:
        "A number-deduction board game you play by tapping cards on a phone. Make it a match with family or friends!",
      highlight:
        "==Showcased at Board Game Market at Makuhari Messe==; now available on Amazon",
      image: {
        src: "/images/projects/picotouch.webp",
        alt: "The Animal PicoTouch logo and illustrated animal cards",
      },
      team: "cmiru",
      tags: ["Corporate Collaboration", "Game Design", "Trade Show"],
      originKind: "problem",
      origin:
        "CMIRU, where I serve as an executive, was approached by a partner company that wanted to expand sales of its NFC cards. NFC cards were mostly used for business, such as NFC business cards, so we turned them into a game for families, something we had wanted to make ourselves.",
      interview: [
        {
          q: "What kind of game is it?",
          a: [
            "It's a game where everyone tries to guess one number, like Hit & Blow!",
            "Each time you answer, you get two hints: \"Hit\" for digits that are right and in the right place, and \"Blow\" for digits that are right but in the wrong place. Using those, the first person to get it wins.",
            "The right to answer goes to whoever taps their card on the phone.",
          ],
        },
        {
          q: "Why did you make it about tapping cards?",
          a: [
            "Having people tap with a card let us create a new kind of gameplay.",
            "You don't answer in turn. Whoever wants to answer taps and answers. Toward the end, when the answer is almost clear, everyone rushes to tap at once, so it comes down to a split second.",
            "And because the game itself runs on a single phone screen, everyone ends up looking at the same place. The history of answers can be viewed in the browser on each person's own phone.",
          ],
        },
        {
          q: "How did it go when people actually played it?",
          a: [
            "A wider range of people enjoyed it than I expected.",
            "We exhibited at Board Game Market at Makuhari Messe, and not only families but also visitors from overseas played it.",
            "It's on sale on Amazon now, so if you're curious, please take a look.",
          ],
        },
      ],
      features: [
        {
          label: "Pick a partner",
          text: "Launch the app, choose a partner from six player cards, and tap it. Each player has stamina, which sets how many moves they can make. You can also choose the difficulty.",
        },
        {
          label: "Guess the number",
          text: "Everyone tries to guess one number, and the first to get it wins. Each answer gives two hints: \"Hit\" is the count of right digits in the right place, and \"Blow\" is the count of right digits in the wrong place.",
        },
        {
          label: "First tap answers",
          text: "The right to answer goes to whoever taps their card on the phone first.",
        },
        {
          label: "See the hints",
          text: "Scan the QR code shown in the app to see the hints from another phone.",
        },
        {
          label: "Events",
          text: "As the game goes on, events occasionally happen. To join one, scan your card.",
        },
      ],
      techPoints: [
        {
          label: "The feel of a tap",
          text: "Designed the screens and flow around the tactile act of picking up a card and tapping it, which only NFC allows, so even short games get lively.",
        },
        {
          label: "App and web, each with its job",
          text: "The game is played in the app, and the history is viewed on the web. Gameplay was built with Flutter, and the backend and history management run on GCP.",
        },
      ],
      role:
        "Proposed a family-focused direction and planned a Hit&Blow-style board game using NFC cards. Also designed how the work is split between the app and the web.",
      result:
        "==Showcased at Board Game Market in Makuhari Messe== (Dec 2025), receiving strong traction from both international visitors and families. Now available on Amazon.",
      url: "https://www.amazon.co.jp/dp/B0GTYYW9NG",
    },
    {
      id: "yes-or-no",
      title: "YES or NO",
      category: "Web Service / Real-time Communication / Entertainment",
      summary:
        "Quietly ask what you normally can't, with anonymous YES and NO answers. Nobody can tell who answered what.",
      highlight:
        "==Zero failed operations and zero result mismatches== with 99 players answering at once",
      image: { src: "/images/projects/yes-or-no.webp", alt: "The YES or NO logo" },
      video: {
        src: "https://portfolio-media.ta-namisaki.workers.dev/yes-or-no-promo-v1.mp4",
        poster: "/images/projects/yes-or-no-video.webp",
        width: 720,
        height: 1280,
        label: "YES or NO promo video: asking a question anonymously from a phone, everyone answering anonymously, and the results reveal",
      },
      team: "cmiru",
      tags: ["Game Design", "From Friends' Requests"],
      originKind: "trigger",
      origin:
        "It started when a friend told us they wanted a game to play when everyone gets together. We built a sign-up-free game that draws out honest answers to questions that are hard to answer in front of others and, unlike anonymous surveys that need advance setup, lets people ask questions on the spot.",
      interview: [
        {
          q: "Why did you make it?",
          a: [
            "It was a request from a friend of one of our team members. They said they wanted a game where you can ask questions anonymously, and that's how it started.",
            "Some questions are hard to answer in front of people, right? But when it's anonymous, you hear what people really think. You can't tell who answered what, so there's just the right amount of suspense.",
          ],
        },
        {
          q: "Does it hold up with a large group?",
          a: [
            "It does!",
            "Actually, the first version didn't work well when a large group answered all at once. So we rebuilt how it works from the ground up.",
            "We ran a test with 99 people answering at the same time, and there were zero failures and zero mismatches in the tally, so I think you can play with peace of mind.",
          ],
        },
        {
          q: "Is the data from a game kept?",
          a: [
            "Game data is deleted after 24 hours!",
            "Nicknames and who answered what are set to be deleted 24 hours after the room is created. There's no sign-up with a name or email address either.",
            "That said, to make the question prompts better, we keep just the question text and the YES and NO counts, in a form that can't be traced back to anyone.",
          ],
        },
      ],
      features: [
        {
          label: "Join",
          text: "Join a room from your phone with a room code or QR code, with no sign-up.",
        },
        {
          label: "Answer",
          text: "Answer questions posted by participants in turn, with an anonymous YES or NO.",
        },
        {
          label: "See the results",
          text: "No one can tell who answered what; only the totals appear on screen.",
        },
      ],
      techPoints: [
        {
          label: "Holds up with 99 players at once",
          text: "In the first Firebase setup, writes collided when many players answered at once. So the backend moved to Cloudflare Workers and Durable Objects, processing each room in a single line. A load test with 99 players and 10 questions showed ==zero failed operations and zero result mismatches== for simultaneous joins and answers.",
        },
        {
          label: "Answers no one can read",
          text: "Questions and votes are never readable by clients; only anonymized totals are delivered. Abuse is prevented with Turnstile and rate limiting.",
        },
        {
          label: "Back in sync after the background",
          text: "State is pushed over WebSocket. Verified on real iPhones, in Safari and Chrome, that the app returns to the latest state automatically after coming back from the background.",
        },
        {
          label: "Better questions",
          text: "Usage data is buffered in D1 and sent to BigQuery daily to improve the questions.",
        },
      ],
      role:
        "As a CMIRU product, worked with the development team on the service direction. Reviewed pull requests for the backend migration to Cloudflare, the production cutover, and the privacy policy revision, and made release decisions.",
      url: "https://yesno.cmiru.com",
    },
    {
      id: "machinaka-bingo",
      title: "Machinaka Bingo",
      category: "Mobile App / Product Planning / Local & Outings",
      summary:
        "Your usual walk might turn into a little treasure hunt. On your own or with friends. Give it a try!",
      highlight: "==Released on the App Store and Google Play==",
      image: {
        src: "/images/projects/machinaka-bingo.webp",
        alt: "The Machinaka Bingo app screen with an illustrated townscape",
      },
      team: "cmiru",
      tags: ["Service Planning", "From Friends' Requests"],
      originKind: "trigger",
      origin:
        "Some friends of ours already played a homemade bingo, filling in squares with things they found around town, and when they asked for an app, we built one. Most bingo apps are draw-based, and few are designed to be played while walking around town.",
      interview: [
        {
          q: "How do you play?",
          a: [
            "When you find something, you just take a photo.",
            "First you make a bingo card. You can type in any words you like, pick from the suggested themes, or let the app make one for you.",
            "Then you walk around town and record what you find on the squares, with photos. You can save the finished card as an image, so it becomes a keepsake too!",
          ],
        },
        {
          q: "Can you play with friends?",
          a: [
            "You can. I think it's fun to use the same card and race to see who gets bingo first.",
            "A feature for sending a card you made by link is also planned.",
          ],
        },
        {
          q: "When would you like people to play it?",
          a: [
            "On your usual walk, or when you're traveling.",
            "Even on a street you know, once you start looking, things can be surprisingly hard to find, and you notice things you never noticed before.",
            "It's great for walking around town with friends, or an outing with kids too!",
          ],
        },
      ],
      features: [
        {
          label: "Make a card",
          text: "Create a card in three ways: enter your own words, pick a recommended theme, or generate one at random from word sets. Choose a size from 3x3 to 5x5, with an optional FREE cell.",
        },
        {
          label: "Find and fill",
          text: "Record each square you find with a photo. Save the finished card as an image.",
        },
        {
          label: "Send to friends",
          text: "Sending the card you made to friends with a link is planned.",
        },
      ],
      techPoints: [
        {
          label: "Share with one link (planned)",
          text: "Sharing cards by link, so recipients can also play on the web, is planned.",
        },
        {
          label: "Keeps growing after release",
          text: "Built the iOS and Android apps with Flutter. Update prompts come through Remote Config, GA4 tracking starts only after consent, and the landing page is published on Cloudflare Pages.",
        },
      ],
      role:
        "As a CMIRU product, took part in planning and service design together with the development team.",
      url: "https://bingo.cmiru.com",
    },
    {
      id: "pictogram-workshop",
      title: "Let's Design Pictograms That Communicate!",
      category: "Event / Workshop / Education",
      summary:
        "Can you get it across just by combining shapes, with no words? I ran a workshop making pictograms together with elementary school kids.",
      highlight:
        "==Exhibited at a summer inquiry event hosted by Sakai City==; the kids' works are shown on a special website",
      image: {
        src: "/images/projects/pictogram-workshop.webp",
        alt: "Cover of the exhibition website, with the Japanese title \"Let's design pictograms that communicate!\" and colorful circles, triangles and squares",
      },
      team: "cmiru",
      tags: ["Workshop Planning", "Instructor", "Pictograms"],
      originKind: "trigger",
      origin:
        "Exhibited at a summer inquiry event for elementary school students hosted by Sakai City. Planned a workshop on designing pictograms that convey a given situation using only shapes and colors, and led the sessions as the instructor.",
      interview: [
        {
          q: "What kind of workshop is it?",
          a: [
            "It's a workshop where you make a picture that conveys a situation just by combining shapes!",
            "We gave prompts like \"Watch out for banana peels\" and \"Above the clouds\", and had elementary school kids come up with pictograms that get the message across without words.",
            "We ran it at a summer inquiry event for elementary school students held by Sakai City.",
          ],
        },
        {
          q: "Why did you choose pictograms as the theme?",
          a: [
            "Pictograms are simple, yet full of ideas that make them understood, so I thought they were a perfect subject for thinking about how to get something across to people.",
            "You can't use words in a pictogram, so you have to decide for yourself what to keep and what to cut. It doesn't matter whether you're good at drawing. I liked that anyone can enjoy it, starting from the thinking.",
          ],
        },
        {
          q: "How were the kids' works?",
          a: [
            "The pictograms got the message across better than I imagined.",
            "They came up with so many ways of using shapes that I would never have thought of. I was the one learning from them.",
            "You can see everyone's works on the special website, so please have a look.",
          ],
        },
      ],
      features: [],
      techPoints: [],
      url: "https://pictogram.cmiru.com/",
    },
    {
      id: "memo-sync",
      title: "Choco Memo",
      category: "Browser Extension / Productivity",
      summary:
        "Jot down a quick note right from your browser. That's the kind of Chrome extension it is.",
      image: {
        src: "/images/projects/memo-sync.webp",
        alt: "The Choco Memo icon and a note with a checklist and a table",
      },
      video: {
        src: "https://portfolio-media.ta-namisaki.workers.dev/chocomemo-promo-v1.mp4",
        poster: "/images/projects/memo-sync-video.webp",
        width: 1280,
        height: 720,
        label: "Choco Memo promo video: writing a note, switching tabs, syncing between two PCs, passing a note with images to an AI, and masking secrets before copying",
      },
      team: "solo",
      tags: ["From My Own Needs", "Tool Making"],
      originKind: "trigger",
      origin:
        "The note extensions I used fell short on ease of use in Japanese and on syncing across several PCs. So I decided to build my own: one that is ready to write in the moment it opens and shows the same notes on every PC.",
      interview: [
        {
          q: "There are lots of note extensions. Why did you build your own?",
          a: [
            "The note extensions I had been using were awkward in Japanese, and I couldn't see my notes when I switched PCs.",
            "With Notion or Google Docs you have to switch tabs, but a note is something you want to write the moment it comes to mind, right?",
            "So I built my own: it opens ready to write, and shows the same notes on any PC.",
          ],
        },
        {
          q: "I hear you can hand your notes straight to an AI?",
          a: [
            "That's right!",
            "I often have AI write code for me, so I made it possible to copy the text and images in a note together and paste them in.",
            "But sometimes you end up writing things like passwords in a note, don't you? So when it finds text that looks like one, you can mask it before copying.",
          ],
        },
        {
          q: "Where are the notes stored?",
          a: [
            "Only on your own PC, and in Chrome sync or Google Drive.",
            "Nothing is sent to me. So please use it with peace of mind.",
          ],
        },
      ],
      features: [
        {
          label: "Write",
          text: "Switch notes with numbered tabs. Notes are saved as you type. Buttons insert the date and time, or the title and URL of the page you are viewing. Right-click to send selected text to a note. It also opens in the side panel.",
        },
        {
          label: "Markdown",
          text: "Switch to the formatted view to write with headings and tables already laid out. Symbols such as \"#\" and \"**\" appear only where the cursor is. Checkboxes toggle with a click, and lists continue onto the next line when you press Enter. Type \"/\" at the start of a line to insert a table, heading, checkbox, and more. \"Copy with formatting\" keeps the formatting when you paste into Slack, Google Docs, or Gmail.",
        },
        {
          label: "Search & Replace",
          text: "Search and replace across all notes. It treats upper and lower case, full-width and half-width characters, and hiragana and katakana as the same. Right after a replace, \"Undo\" puts it back.",
        },
        {
          label: "Images",
          text: "Add images by pasting or dragging. Mark them up with boxes, arrows, and text. A marker for each image is inserted where you are writing.",
        },
        {
          label: "Hand Off to AI",
          text: "\"Copy\" copies the text together with where the images are saved, ready to paste into a coding AI such as Claude Code.",
        },
        {
          label: "Organize",
          text: "Filter notes by group. Reorder note tabs and groups by dragging. Deleted notes and images can be restored from the trash for 30 days. Export and import as text or ZIP.",
        },
        {
          label: "Protect",
          text: "Finds text that looks like a password, API key, or personal information and tells you. You can mask it before copying. You can also hide notes from the screen; hiding only affects the screen and is not encryption.",
        },
      ],
      techPoints: [
        {
          label: "Sync that never loses a note",
          text: "Notes are tracked by fixed IDs rather than tab numbers, and the newer version of each note wins. When a note changed on both PCs, the losing version is backed up and the user is told, and deletions are passed on as markers. The sync behavior is covered by automated tests.",
        },
        {
          label: "Two ways to sync",
          text: "Sync runs through either Chrome sync or a hidden app-only folder in Google Drive. Chrome sync holds 100KB in total, about 30,000 Japanese characters, and cannot carry images. Google Drive has room to spare and carries images too. It never reads any other files in the Drive.",
        },
        {
          label: "Notes stay with the user",
          text: "Notes stay only on the user's PC and in their Google account, with no developer server, usage tracking, or ads. Text that looks like a password or API key is also detected on the PC only. The only external library is CodeMirror for the editor, and no scripts are loaded from outside servers.",
        },
      ],
      url: "https://github.com/namisakiTakuma/memo-sync",
      app: "chocomemo",
      status: "ongoing",
    },
    {
      id: "my-travel",
      title: "Takumap",
      category: "Web Service / Maps",
      summary:
        "A place to record where I have gone to have fun. More than just a record, I hope it becomes a site that the people I went with, and anyone who visits, find fun.",
      highlight: "Live in production, ==recording 26 trips and 156 places==",
      image: {
        src: "/images/projects/my-travel.webp",
        alt: "The My Travel Map title, a travel photo, and a picture-book map of Japan",
      },
      team: "solo",
      tags: ["A Record for Myself", "Experience Design"],
      originKind: "trigger",
      origin:
        "I had no place to look back on where I had been for trips, hikes, and food outings. I decided to make a record for myself that shows every place on a map at a glance and is fun just to browse.",
      interview: [
        {
          q: "There seem to be plenty of travel log apps already. Why did you make your own?",
          a: [
            "Honestly, it's just for my own satisfaction!",
            "I love traveling, so more than anything, I wanted something that lets me look back on my trips.",
            "I think the things people have experienced are truly valuable. But my memory isn't great, and I tend to forget things, so I try to record all sorts of things.",
            "Still, just recording isn't much fun, is it? So I built this.",
          ],
        },
        {
          q: "You went to the trouble of building it. Won't you turn it into a service?",
          a: [
            "Nope!",
            "I'd love for everyone to be able to use it, but there are already plenty of similar services, and I don't think it's good enough to satisfy other people.",
            "That said, more friends than I expected told me they want to use it, so I might open it up to my friends. Maybe? haha",
          ],
        },
        {
          q: "Can someone who doesn't know you still enjoy it?",
          a: [
            "I think so!",
            "There is a guess-the-place quiz, and a mode that picks a trip and shows it to you. So even if you don't know me, it might give you ideas for where to go next, and I hope it's fun to look through.",
            "Please come and have a look!",
          ],
        },
      ],
      features: [
        {
          label: "Turn the pages",
          text: "The cover turns like a book. Opening a trip sends a cat walking along the route, leaving footprints.",
        },
        {
          label: "A picture diary for each trip",
          text: "Each trip's illustration is assembled from its data, so even trips without photos make a full page.",
        },
        {
          label: "Look back",
          text: "Look back on past trips with prefecture stamps, a yearly look back, and \"On this day\", which brings up trips from around this time in past years.",
        },
      ],
      techPoints: [
        {
          label: "Rebuilt to keep it going",
          text: "I first built it as a static site edited by hand in a JSON file, but found that heavy updates do not last, so I rebuilt it with a database and an admin screen. Adding trips, searching for places, reordering stops, and adding photos all happen on screen. I also dropped per-photo dates and places to keep it at the smallest form I could keep up.",
        },
        {
          label: "Running on Cloudflare",
          text: "Next.js runs on Cloudflare Workers, with data in D1 through Drizzle and photos in R2. The map is drawn with MapLibre and OpenFreeMap, with colors generated from a palette definition.",
        },
        {
          label: "No location leaks from photos",
          text: "Photos are resized in the browser and stripped of location EXIF data before upload.",
        },
      ],
      url: "https://my-travel.ta-namisaki.workers.dev",
      status: "ongoing",
    },
  ],
};