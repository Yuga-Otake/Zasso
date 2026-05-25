import type { Weed } from '../types/weed';

export const weeds: Weed[] = [
  {
    id: 1,
    name: 'タンポポ',
    scientificName: 'Taraxacum officinale',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/A_sunflower_Taraxacum_officinale_in_Cuxhaven_Germany.jpg/480px-A_sunflower_Taraxacum_officinale_in_Cuxhaven_Germany.jpg',
    description:
      'キク科タンポポ属の多年草。春に黄色い花を咲かせ、綿毛（冠毛）をつけた種子を風に乗せて広がります。日本には在来種のカントウタンポポと、外来種のセイヨウタンポポがあります。',
    funFact:
      '綿毛一つひとつに種が1粒ずつ付いており、1株から100〜200個の種が飛んでいきます。また、根は乾燥させてタンポポコーヒーとして飲むこともできます！',
    difficulty: 'easy',
    season: '春〜夏（3〜5月が見頃）',
    habitat: '道端・公園・畑の周り',
  },
  {
    id: 2,
    name: 'スギナ',
    scientificName: 'Equisetum arvense',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Equisetum_arvense_frond.jpg/480px-Equisetum_arvense_frond.jpg',
    description:
      'トクサ科トクサ属の多年草。地下茎が深く張り、繰り返し刈っても再生する手強い雑草です。春にはツクシ（胞子茎）を出してから、緑のスギナ（栄養茎）が伸びてきます。',
    funFact:
      'スギナとツクシは同じ植物の別々の茎です。「ツクシ誰の子、スギナの子」という言葉はこの関係を表しています。また恐竜が生きていた時代の植物の仲間で、3億年以上前から地球に存在する「生きた化石」です！',
    difficulty: 'normal',
    season: '春〜秋（ツクシは2〜4月）',
    habitat: '畑・田んぼ・道端の草むら',
  },
  {
    id: 3,
    name: 'カタバミ',
    scientificName: 'Oxalis corniculata',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Oxalis_corniculata_002.JPG/480px-Oxalis_corniculata_002.JPG',
    description:
      'カタバミ科カタバミ属の多年草。ハート形の三つ葉と小さな黄色い花が特徴。「カタバミ」の名は、葉の片側が食べられたように見えることから。石畳や舗装の隙間でも育つほど強靭です。',
    funFact:
      '茎や葉にシュウ酸が含まれており、かじるとすっぱい味がします。昔は葉で銅製の硬貨を磨いてピカピカにしていたため、「銭磨き草」とも呼ばれていました。家紋にも使われる縁起のいい植物です！',
    difficulty: 'normal',
    season: '春〜秋（ほぼ年中）',
    habitat: '道端・庭・石畳の隙間',
  },
  {
    id: 4,
    name: 'ドクダミ',
    scientificName: 'Houttuynia cordata',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Houttuynia_cordata2.jpg/480px-Houttuynia_cordata2.jpg',
    description:
      'ドクダミ科ドクダミ属の多年草。独特の強い臭いがあり、白い花びらのように見える部分は実は苞（ほう）。日陰の湿った場所を好み、一度根付くと非常に繁殖力が強い雑草です。',
    funFact:
      '「毒を矯める（直す）」という意味から「ドクダミ」と名付けられたという説があります。実際に昔から民間薬として重宝され、乾燥させた葉は「十薬（じゅうやく）」と呼ばれ、10種類の薬効があるとされていました！',
    difficulty: 'easy',
    season: '春〜夏（5〜7月が花期）',
    habitat: '日陰の湿った場所・庭の隅',
  },
  {
    id: 5,
    name: 'ハルジオン',
    scientificName: 'Erigeron philadelphicus',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Erigeron_philadelphicus_2.jpg/480px-Erigeron_philadelphicus_2.jpg',
    description:
      'キク科ムカシヨモギ属の多年草。白〜薄ピンクの細い花びらが特徴。北アメリカ原産で大正時代に日本に入ってきた外来種。ヒメジョオンと見た目が似ており区別が難しい植物です。',
    funFact:
      '「春紫苑（ハルジオン）」の名前は春に咲く紫苑という意味ですが、実は外来種。つぼみが下を向いて垂れているのがハルジオン、上を向いているのがヒメジョオン、という区別法があります。また、茎を折ると中が空洞になっています！',
    difficulty: 'hard',
    season: '春（4〜6月）',
    habitat: '道端・空き地・土手',
  },
  {
    id: 6,
    name: 'ヒメジョオン',
    scientificName: 'Erigeron annuus',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Erigeron_annuus_close.jpg/480px-Erigeron_annuus_close.jpg',
    description:
      'キク科ムカシヨモギ属の一年草〜二年草。ハルジオンと非常によく似た白い花を咲かせますが、夏〜秋に多く見られます。北アメリカ原産の外来種で、明治時代に日本へ渡来しました。',
    funFact:
      '「姫女苑（ヒメジョオン）」という名前ですが、もともとは「貧乏草」とも呼ばれていました。茎の中が詰まっていてハルジオンと区別できます。繁殖力がとても強く、1株から約4万〜5万個もの種を作ることができます！',
    difficulty: 'hard',
    season: '夏〜秋（6〜10月）',
    habitat: '道端・空き地・草原',
  },
  {
    id: 7,
    name: 'オオバコ',
    scientificName: 'Plantago asiatica',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Plantago_asiatica_B.jpg/480px-Plantago_asiatica_B.jpg',
    description:
      'オオバコ科オオバコ属の多年草。踏まれても踏まれても立ち上がる強い植物。葉は楕円形で葉脈が平行に走るのが特徴。人や動物に踏まれることで種子を広げる独特の戦略を持ちます。',
    funFact:
      '「大葉子（オオバコ）」の名は大きな葉から来ています。昔から民間薬として使われ、乾燥した全草は「車前草（しゃぜんそう）」と呼ばれる生薬になります。子どもの遊びで茎を絡ませて引っ張り合う「オオバコ相撲」でも有名です！',
    difficulty: 'easy',
    season: '春〜秋（5〜9月が花期）',
    habitat: '踏み固められた土の道・グラウンド脇',
  },
  {
    id: 8,
    name: 'ナズナ',
    scientificName: 'Capsella bursa-pastoris',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Capsella_bursa-pastoris_close.jpg/480px-Capsella_bursa-pastoris_close.jpg',
    description:
      'アブラナ科ナズナ属の越年草。春の七草のひとつで「ぺんぺん草」とも呼ばれます。三角形の実（果実）がシャミセンのバチに似ているのが名前の由来の一つ。白い小さな花を密につけます。',
    funFact:
      '春の七草のひとつで「七草粥」に入れて食べる風習があります。実（さや）を茎に付けたまま持って振ると「ぺんぺん」と音がすることから「ぺんぺん草」と呼ばれます。世界中に広まっている雑草で、南極大陸以外のすべての大陸に存在します！',
    difficulty: 'normal',
    season: '冬〜春（2〜5月）',
    habitat: '畑・道端・空き地',
  },
  {
    id: 9,
    name: 'ヨモギ',
    scientificName: 'Artemisia indica var. maximowiczii',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Artemisia_princeps_var_orientalis.JPG/480px-Artemisia_princeps_var_orientalis.JPG',
    description:
      'キク科ヨモギ属の多年草。独特の香りを持ち、葉の裏は白い綿毛に覆われています。春の若芽は草餅（よもぎ餅）として食べられます。地下茎で広がり、群生することが多い植物です。',
    funFact:
      '「草餅」「よもぎ饅頭」に使われる和菓子に欠かせない植物です。また葉を揉んで傷口に当てると止血効果があるといわれ、昔は「もぐさ」として使われてきました。お灸の「もぐさ」はヨモギの葉を乾燥させて作られます！',
    difficulty: 'easy',
    season: '春〜秋（新芽は3〜5月）',
    habitat: '土手・道端・野原',
  },
  {
    id: 10,
    name: 'エノコログサ',
    scientificName: 'Setaria viridis',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Setaria_viridis_kz02.jpg/480px-Setaria_viridis_kz02.jpg',
    description:
      'イネ科エノコログサ属の一年草。「猫じゃらし」として有名な雑草。穂がふさふさしていて猫にとって魅力的なおもちゃになります。夏〜秋の道端でもっとも目立つイネ科雑草のひとつです。',
    funFact:
      '「狗子（えのこ）」はイヌの子（子犬）という意味で、穂の形が子犬のしっぽに似ていることから名付けられました。英語名は「Green foxtail（緑のキツネの尻尾）」で、キツネのしっぱに見立てています。猫への刺激が強い植物ですが、鳥の大好物でもあります！',
    difficulty: 'easy',
    season: '夏〜秋（7〜10月）',
    habitat: '道端・空き地・畑の縁',
  },
  {
    id: 11,
    name: 'メヒシバ',
    scientificName: 'Digitaria ciliaris',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Digitaria_sanguinalis_kz01.jpg/480px-Digitaria_sanguinalis_kz01.jpg',
    description:
      'イネ科メヒシバ属の一年草。茎が地面を這いながら広がる夏型雑草の代表種。葉や茎に毛が生えていて、エノコログサと並んで最も普通に見られるイネ科雑草です。',
    funFact:
      '「雌日芝（メヒシバ）」という名前で、オヒシバという植物と対になっています。オヒシバより線が細いことから「雌」が付けられました。実は食べられる植物で、種子は古くから穀物として利用されていた歴史があります！',
    difficulty: 'hard',
    season: '夏〜秋（7〜10月）',
    habitat: '道端・畑・公園の草地',
  },
  {
    id: 12,
    name: 'カラスノエンドウ',
    scientificName: 'Vicia sativa',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Vicia_sativa_close_up.jpg/480px-Vicia_sativa_close_up.jpg',
    description:
      'マメ科ソラマメ属の越年草。紅紫色の小さな花を咲かせ、黒く熟したさやが特徴。葉の先がひげ状の巻きひげになっており、他の植物などに絡みついて伸びます。',
    funFact:
      'さやが熟すと真っ黒になることから「カラス（烏）のエンドウ」と呼ばれます。子どものころ、さやの中の種を出して笛を作って遊んだ経験がある方も多いのでは？マメ科なので根粒菌と共生して窒素固定を行い、土を肥やす役割もあります！',
    difficulty: 'normal',
    season: '春（3〜6月）',
    habitat: '道端・草むら・土手',
  },
];

// クイズ用にランダムな4択を生成する関数
export function generateChoices(correctWeed: Weed, allWeeds: Weed[]): { choices: string[]; correctIndex: number } {
  const otherWeeds = allWeeds.filter((w) => w.id !== correctWeed.id);
  const shuffled = [...otherWeeds].sort(() => Math.random() - 0.5);
  const wrongChoices = shuffled.slice(0, 3).map((w) => w.name);

  const choices = [...wrongChoices, correctWeed.name].sort(() => Math.random() - 0.5);
  const correctIndex = choices.indexOf(correctWeed.name);

  return { choices, correctIndex };
}

// クイズ用にランダムな順序で雑草を並べる
export function shuffleWeeds(weedList: Weed[]): Weed[] {
  return [...weedList].sort(() => Math.random() - 0.5);
}
