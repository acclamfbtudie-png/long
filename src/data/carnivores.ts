export type LanguageMode = 'all' | 'vi' | 'zhTW' | 'en';
export type GeologicalEra = 'triassic' | 'jurassic' | 'cretaceous';
export type CreatureCategory = 'carnivore' | 'herbivore' | 'flying' | 'aquatic';
export type FoodType = 'meat' | 'fish' | 'fern';

export interface TrilingualText {
  vi: string;
  zhTW: string;
  en: string;
}

export interface PrehistoricCreature {
  id: string;
  accessionNumber: string;
  scientificName: string;
  category: CreatureCategory;
  era: GeologicalEra;
  maStart: number;
  maEnd: number;
  lengthMeters: number;
  heightMeters: number;
  weightTons: number;
  biteForceNewtons: number;
  maxSpeedKmh: number;
  acceptedFoods: FoodType[];
  favoriteFood: FoodType;
  name: TrilingualText;
  meaning: TrilingualText;
  eraLabel: TrilingualText;
  cladeLabel: TrilingualText;
  dietRole: TrilingualText;
  region: TrilingualText;
  feedingBehavior: TrilingualText;
  summary: TrilingualText;
  essay: TrilingualText;
  keyTrait: TrilingualText;
  imageUrl: string;
  plateCaption: TrilingualText;
  silhouetteVariant:
    | 'tyrannosaur'
    | 'spinosaur'
    | 'raptor'
    | 'allosaur'
    | 'ceratopsian'
    | 'sauropod'
    | 'pterosaur'
    | 'mosasaur'
    | 'plesiosaur';
}

export const CREATURES: PrehistoricCreature[] = [
  // ================= CARNIVOROUS DINOSAURS =================
  {
    id: 'tyrannosaurus-rex',
    accessionNumber: 'ACC. CRE-1905-01',
    scientificName: 'Tyrannosaurus rex',
    category: 'carnivore',
    era: 'cretaceous',
    maStart: 68,
    maEnd: 66,
    lengthMeters: 12.3,
    heightMeters: 4.0,
    weightTons: 8.8,
    biteForceNewtons: 57000,
    maxSpeedKmh: 27,
    acceptedFoods: ['meat', 'fish'],
    favoriteFood: 'meat',
    name: {
      vi: 'Khủng long Bạo chúa',
      zhTW: '霸王龍（雷克斯暴龍）',
      en: 'Tyrannosaurus rex',
    },
    meaning: {
      vi: 'Vua thằn lằn bạo chúa',
      zhTW: '暴君蜥蜴王',
      en: 'Tyrant lizard king',
    },
    eraLabel: {
      vi: 'Cuối kỷ Phấn trắng',
      zhTW: '晚白堊世',
      en: 'Late Cretaceous',
    },
    cladeLabel: {
      vi: 'Họ Tyrannosauridae',
      zhTW: '暴龍科',
      en: 'Tyrannosauridae',
    },
    dietRole: {
      vi: 'Động vật ăn thịt đỉnh cao nghiền xương',
      zhTW: '碎骨型頂級肉食掠食者',
      en: 'Bone-crushing apex carnivore',
    },
    region: {
      vi: 'Tây Bắc Mỹ (Montana, Wyoming, Alberta)',
      zhTW: '北美洲西部（蒙大拿州、懷俄明州、亞伯達省）',
      en: 'Western North America (Montana, Wyoming, Alberta)',
    },
    feedingBehavior: {
      vi: 'Phục kích cự ly gần & cắn nghiền xương bằng lực hàm cực đại',
      zhTW: '近距離伏擊，並以極端咬合力直接咬碎獵物骨骼',
      en: 'Close-range ambush with bone-crushing bite mechanics',
    },
    summary: {
      vi: 'Loài khủng long ăn thịt sở hữu lực cắn mạnh nhất lịch sử động vật trên cạn, với hộp sọ dài 1,5 mét và thị giác hai mắt sắc bén.',
      zhTW: '擁有陸棲脊椎動物史上最強咬合力的肉食恐龍，具備長達1.5公尺的厚重頭骨與立體視覺。',
      en: 'The hardest-biting terrestrial predator in Earth history, armed with a 1.5-meter skull and keen binocular vision.',
    },
    essay: {
      vi: 'Tyrannosaurus rex thống trị hệ sinh thái Bắc Mỹ vào 2 triệu năm cuối cùng của kỷ Phấn trắng. Không giống các loài thú ăn thịt cổ đại răng dẹt cắt thịt, răng của T. rex dày như quả chuối và có khía cưa, chuyên dùng để nghiền nát xương của Triceratops và Edmontosaurus. Đôi chân sau đồ sộ giúp nó giữ thăng bằng ổn định khi rình mồi trong rừng dương xỉ.',
      zhTW: '霸王龍在白堊紀最後兩百萬年間主宰北美洲生態系。與多數擁有扁平刀片狀牙齒的獸腳類不同，霸王龍的牙齒粗壯如香蕉且帶鋸齒，專為咬碎三角龍與埃德蒙頓龍的骨骼而演化。其發達的嗅覺葉與朝前的雙眼視角，使其成為效率極高的頂級掠食者。',
      en: 'Tyrannosaurus rex ruled western North America during the final two million years of the Cretaceous. Unlike blade-toothed theropods, T. rex evolved thick, banana-shaped serrated teeth capable of pulverizing solid bone from Triceratops and Edmontosaurus, backed by acute olfaction and forward-facing binocular eyesight.',
    },
    keyTrait: {
      vi: 'Lực cắn ~57.000 N có thể nghiền vỡ xương chậu khủng long sừng.',
      zhTW: '約57,000牛頓的驚人咬合力，足以粉碎大型植食恐龍的骨盆。',
      en: 'Estimated ~57,000 N bite force capable of shattering ceratopsian bone.',
    },
    imageUrl: '/src/assets/images/dino_tyrannosaurus_1796722584875.jpg',
    plateCaption: {
      vi: 'Bản vẽ 01 — Tyrannosaurus rex tại đồng bằng dương xỉ kỷ Phấn trắng',
      zhTW: '圖版 01 — 晚白堊世蕨類林地中的霸王龍復原圖',
      en: 'Plate 01 — Tyrannosaurus rex in a Late Cretaceous fern woodland',
    },
    silhouetteVariant: 'tyrannosaur',
  },
  {
    id: 'spinosaurus-aegyptiacus',
    accessionNumber: 'ACC. CRE-1915-02',
    scientificName: 'Spinosaurus aegyptiacus',
    category: 'carnivore',
    era: 'cretaceous',
    maStart: 99,
    maEnd: 93.5,
    lengthMeters: 14.0,
    heightMeters: 4.3,
    weightTons: 7.4,
    biteForceNewtons: 21000,
    maxSpeedKmh: 24,
    acceptedFoods: ['fish', 'meat'],
    favoriteFood: 'fish',
    name: {
      vi: 'Khủng long Gai Ai Cập',
      zhTW: '埃及棘龍',
      en: 'Spinosaurus',
    },
    meaning: {
      vi: 'Thằn lằn có gai sống ở Ai Cập',
      zhTW: '埃及有棘的蜥蜴',
      en: 'Egyptian spine lizard',
    },
    eraLabel: {
      vi: 'Giữa kỷ Phấn trắng',
      zhTW: '中白堊世',
      en: 'Mid-Cretaceous',
    },
    cladeLabel: {
      vi: 'Họ Spinosauridae',
      zhTW: '棘龍科',
      en: 'Spinosauridae',
    },
    dietRole: {
      vi: 'Khủng long ăn thịt bán thủy sinh săn cá lớn',
      zhTW: '半水棲巨型魚食性掠食恐龍',
      en: 'Semi-aquatic piscivorous carnivore',
    },
    region: {
      vi: 'Bắc Phi (Ai Cập, Maroc, Niger)',
      zhTW: '北非（埃及、摩洛哥、尼日）',
      en: 'North Africa (Egypt, Morocco, Niger)',
    },
    feedingBehavior: {
      vi: 'Tuần tra cửa sông, dùng mõm dài và răng hình nón ngoạm cá khổng lồ',
      zhTW: '於河口水域游泳巡弋，利用狹長吻部與圓錐形牙齒捕捉巨型魚類',
      en: 'Patrolling river deltas with elongated jaws and conical fish-snaring teeth',
    },
    summary: {
      vi: 'Loài khủng long ăn thịt dài nhất từng được biết đến, nổi bật với cánh buồm gai lưng cao hơn 1,6 mét và chiếc đuôi dẹt tựa mái chèo.',
      zhTW: '已知體長最長的肉食性恐龍，背部具有高達1.6公尺以上的神經棘帆狀結構，以及適應水中推進的扁平尾鰭。',
      en: 'The longest known carnivorous dinosaur, distinguished by a 1.6-meter dorsal sail and paddle-like swimming tail.',
    },
    essay: {
      vi: 'Hóa thạch tại hệ tầng Kem Kem (Maroc) cho thấy Spinosaurus sở hữu mật độ xương đặc giúp lặn sâu, lỗ mũi lùi về sau hộp sọ và đuôi linh hoạt như mái chèo. Nó săn các loài cá vây tay và cá đao khổng lồ dài tới 4 mét tại các dòng sông Bắc Phi cổ đại.',
      zhTW: '摩洛哥卡瑪卡瑪地層的新化石發現徹底改寫了學界對棘龍的認識。高密度的骨骼有助於控制水中浮力，後移的鼻孔與宛如船槳的高大尾巴顯示牠高度適應水生生活，能捕食古代巨型鋸鰩與腔棘魚。',
      en: 'Fossils from the Kem Kem beds of Morocco revealed dense ballast-like bones, retracted nostrils, and a tall finned tail. Spinosaurus thrived along ancient North African river systems, ambushing giant coelacanths and four-meter sawfish.',
    },
    keyTrait: {
      vi: 'Cánh buồm lưng cao 1,65 m cùng mật độ xương đặc thích nghi lặn nước.',
      zhTW: '背帆高達1.65公尺，且具高密度骨骼以協助潛水捕獵。',
      en: '1.65 m neural-spine sail paired with dense diving bones.',
    },
    imageUrl: '/src/assets/images/dino_spinosaurus_1796722586076.jpg',
    plateCaption: {
      vi: 'Bản vẽ 02 — Spinosaurus aegyptiacus bên vùng cửa sông Bắc Phi',
      zhTW: '圖版 02 — 駐足於白堊紀北非河口三角洲的埃及棘龍',
      en: 'Plate 02 — Spinosaurus aegyptiacus along a Cretaceous estuary',
    },
    silhouetteVariant: 'spinosaur',
  },
  {
    id: 'giganotosaurus-carolinii',
    accessionNumber: 'ACC. CRE-1995-03',
    scientificName: 'Giganotosaurus carolinii',
    category: 'carnivore',
    era: 'cretaceous',
    maStart: 99.6,
    maEnd: 95,
    lengthMeters: 13.0,
    heightMeters: 4.1,
    weightTons: 8.2,
    biteForceNewtons: 28000,
    maxSpeedKmh: 30,
    acceptedFoods: ['meat'],
    favoriteFood: 'meat',
    name: {
      vi: 'Khủng long Khổng lồ phương Nam',
      zhTW: '南方巨獸龍',
      en: 'Giganotosaurus',
    },
    meaning: {
      vi: 'Thằn lằn khổng lồ phương Nam',
      zhTW: '南方的巨大蜥蜴',
      en: 'Giant southern lizard',
    },
    eraLabel: {
      vi: 'Đầu kỷ Phấn trắng muộn',
      zhTW: '晚白堊世早期',
      en: 'Early Late Cretaceous',
    },
    cladeLabel: {
      vi: 'Họ Carcharodontosauridae',
      zhTW: '鯊齒龍科',
      en: 'Carcharodontosauridae',
    },
    dietRole: {
      vi: 'Sát thủ săn khủng long cổ dài khổng lồ',
      zhTW: '大型蜥腳類恐龍獵手',
      en: 'Giant sauropod-hunting carnivore',
    },
    region: {
      vi: 'Patagonia, Argentina (Nam Mỹ)',
      zhTW: '南美洲阿根廷巴塔哥尼亞地區',
      en: 'Patagonia, Argentina (South America)',
    },
    feedingBehavior: {
      vi: 'Tấn công liên hoàn bằng hàm răng dẹt như dao rạch gây mất máu nghiêm trọng',
      zhTW: '以如手術刀般扁平鋸齒牙連續撕咬，造成獵物大量失血',
      en: 'Repeated slashing bites with blade-like serrated teeth to fell massive prey',
    },
    summary: {
      vi: 'Gã khổng lồ vùng Patagonia với hộp sọ dài tới 1,8 mét và hàm răng dẹt sắc bén chuyên xẻ thịt các loài khủng long ăn cỏ khổng lồ.',
      zhTW: '來自巴塔哥尼亞的巨型掠食者，頭骨長達1.8公尺，擅長以刀片狀利齒切割泰坦巨龍類的厚實皮肉。',
      en: 'A Patagonian titan boasting a 1.8-meter skull and shark-like slicing teeth evolved to bring down giant titanosaurs.',
    },
    essay: {
      vi: 'Được phát hiện tại Argentina năm 1993, Giganotosaurus có hộp sọ dài hơn cả T. rex nhưng hẹp hơn, trang bị hàng loạt răng dẹt có khía cưa hai cạnh chuyên rạch thịt những loài khủng long cổ dài Titanosaur nặng hàng chục tấn.',
      zhTW: '1993年於阿根廷內烏肯省出土的南方巨獸龍，頭骨雖較為狹窄輕巧，長度卻更勝暴龍一籌，上下顎佈滿如鯊魚牙齒般扁平鋒利的鋸齒，專精於切斷肌肉與血管以放倒體型龐大的泰坦巨龍。',
      en: 'Discovered in Patagonia in 1993, Giganotosaurus possessed a longer, narrower skull than T. rex, lined with laterally compressed serrated teeth engineered for tearing deep flesh wounds in colossal herbivorous sauropods.',
    },
    keyTrait: {
      vi: 'Hộp sọ dài gần 1,8 m với răng cắt thịt kiểu răng cá mập.',
      zhTW: '頭骨長度將近1.8公尺，配備鯊齒狀高效切割齒列。',
      en: 'Nearly 1.8 m skull armed with razor-edged slicing dentition.',
    },
    imageUrl: '/src/assets/images/dino_giganotosaurus_1796722585157.jpg',
    plateCaption: {
      vi: 'Bản vẽ 03 — Giganotosaurus carolinii tại cao nguyên Patagonia',
      zhTW: '圖版 03 — 漫步於白堊紀巴塔哥尼亞荒原的南方巨獸龍',
      en: 'Plate 03 — Giganotosaurus carolinii in Cretaceous Patagonia',
    },
    silhouetteVariant: 'allosaur',
  },
  {
    id: 'allosaurus-fragilis',
    accessionNumber: 'ACC. JUR-1877-04',
    scientificName: 'Allosaurus fragilis',
    category: 'carnivore',
    era: 'jurassic',
    maStart: 155,
    maEnd: 145,
    lengthMeters: 9.7,
    heightMeters: 3.1,
    weightTons: 2.3,
    biteForceNewtons: 9500,
    maxSpeedKmh: 34,
    acceptedFoods: ['meat'],
    favoriteFood: 'meat',
    name: {
      vi: 'Khủng long Sư tử kỷ Jura',
      zhTW: '脆弱異特龍',
      en: 'Allosaurus',
    },
    meaning: {
      vi: 'Thằn lằn khác biệt mong manh',
      zhTW: '與眾不同的脆弱蜥蜴',
      en: 'Different lizard',
    },
    eraLabel: {
      vi: 'Cuối kỷ Jura',
      zhTW: '晚侏羅世',
      en: 'Late Jurassic',
    },
    cladeLabel: {
      vi: 'Họ Allosauridae',
      zhTW: '異特龍科',
      en: 'Allosauridae',
    },
    dietRole: {
      vi: 'Kẻ săn mồi thống trị đồng bằng Morrison',
      zhTW: '莫里遜地層生態系主宰者',
      en: 'Dominant Late Jurassic apex predator',
    },
    region: {
      vi: 'Bắc Mỹ & Bồ Đào Nha (Hệ tầng Morrison)',
      zhTW: '北美洲與葡萄牙（莫里遜地層）',
      en: 'North America & Portugal (Morrison Formation)',
    },
    feedingBehavior: {
      vi: 'Há miệng rộng 90 độ dùng hàm trên bổ xuống và giữ mồi bằng vuốt lớn',
      zhTW: '張開達90度的上顎如戰斧般下劈撕咬，並以三指利爪固定獵物',
      en: 'Wide-gape hatchet-like upper jaw strikes combined with three-clawed forelimbs',
    },
    summary: {
      vi: 'Kẻ săn mồi phổ biến và hung dữ nhất cuối kỷ Jura, sở hữu cặp sừng nhỏ trước mắt và đôi chi trước có ba móng vuốt cong sắc nhọn.',
      zhTW: '晚侏羅世最具代表性的頂級掠食者，眼眶上方長有骨質角冠，前肢強壯並生有三根彎曲銳爪。',
      en: 'The quintessential Late Jurassic carnivore, sporting distinctive brow crests and powerful three-fingered grasping claws.',
    },
    essay: {
      vi: 'Hơn 60 cá thể Allosaurus được khai quật tại mỏ đá Cleveland-Lloyd (Utah) cho thấy nó thường xuyên đối đầu với Stegosaurus và các loài chân thằn lằn lớn bằng chiến thuật tấn công nhanh và rứt thịt.',
      zhTW: '猶他州克利夫蘭-勞埃德採石場出土了超過六十具異特龍化石，揭示了晚侏羅世激烈的生存競爭。研究顯示異特龍的顱骨能承受高垂直衝擊力，能猛擊劍龍與梁龍等大型植食恐龍。',
      en: 'Over 60 individuals recovered at the Cleveland-Lloyd Quarry in Utah reveal a fierce predator whose reinforced skull absorbed vertical impact forces during high-speed slashing attacks on Stegosaurus and Jurassic sauropods.',
    },
    keyTrait: {
      vi: 'Chi trước khỏe với ba móng vuốt cong dài tới 15 cm để ghì chặt con mồi.',
      zhTW: '強健前肢與長達15公分的勾狀利爪，能牢牢抓握掙扎的獵物。',
      en: 'Muscular arms tipped with 15 cm curved talons for grappling prey.',
    },
    imageUrl: '/src/assets/images/dino_allosaurus_1796722584702.jpg',
    plateCaption: {
      vi: 'Bản vẽ 04 — Allosaurus fragilis trong rừng tuế và tùng bách kỷ Jura',
      zhTW: '圖版 04 — 穿梭於晚侏羅世蘇鐵與松柏林間的脆弱異特龍',
      en: 'Plate 04 — Allosaurus fragilis in a Late Jurassic conifer floodplain',
    },
    silhouetteVariant: 'allosaur',
  },
  {
    id: 'velociraptor-mongoliensis',
    accessionNumber: 'ACC. CRE-1924-05',
    scientificName: 'Velociraptor mongoliensis',
    category: 'carnivore',
    era: 'cretaceous',
    maStart: 75,
    maEnd: 71,
    lengthMeters: 2.0,
    heightMeters: 0.7,
    weightTons: 0.018,
    biteForceNewtons: 450,
    maxSpeedKmh: 40,
    acceptedFoods: ['meat', 'fish'],
    favoriteFood: 'meat',
    name: {
      vi: 'Khủng long Chim săn mồi Mông Cổ',
      zhTW: '蒙古伶盜龍',
      en: 'Velociraptor',
    },
    meaning: {
      vi: 'Kẻ cướp nhanh nhẹn ở Mông Cổ',
      zhTW: '敏捷的蒙古盜賊',
      en: 'Swift seizer from Mongolia',
    },
    eraLabel: {
      vi: 'Cuối kỷ Phấn trắng',
      zhTW: '晚白堊世',
      en: 'Late Cretaceous',
    },
    cladeLabel: {
      vi: 'Họ Dromaeosauridae',
      zhTW: '馳龍科',
      en: 'Dromaeosauridae',
    },
    dietRole: {
      vi: 'Thợ săn có lông vũ nhanh nhẹn tại sa mạc Gobi',
      zhTW: '戈壁沙漠敏捷型帶羽毛掠食者',
      en: 'Feathered agile desert predator',
    },
    region: {
      vi: 'Sa mạc Gobi (Mông Cổ & Nội Mông)',
      zhTW: '戈壁沙漠（蒙古國與中國內蒙古）',
      en: 'Gobi Desert (Mongolia & Inner Mongolia)',
    },
    feedingBehavior: {
      vi: 'Đuổi bắt tốc độ cao, dùng móng vuốt hình lưỡi liềm ghìm chặt con mồi',
      zhTW: '高速追擊後以第二趾巨大鐮刀爪壓制並刺穿獵物要害',
      en: 'High-speed pursuit followed by pinning prey with curved sickle talons',
    },
    summary: {
      vi: 'Khủng long ăn thịt cỡ nhỏ phủ đầy lông vũ thật sự, nổi tiếng nhờ hóa thạch “Đôi bạn tử chiến” cùng Protoceratops giữa cồn cát cổ đại.',
      zhTW: '體型嬌小但極度致命的帶羽恐龍，以著名的「搏鬥化石」——與原角龍同歸於盡的標本聞名於世。',
      en: 'A turkey-sized feathered dromaeosaur famous for the "Fighting Dinosaurs" fossil locked in combat with Protoceratops.',
    },
    essay: {
      vi: 'Velociraptor ngoài đời thực dài khoảng 2 mét và có các nốt gắn lông vũ trên xương cẳng tay. Bộ lông vũ giúp nó giữ thăng bằng khi nhảy bổ vào con mồi và điều hòa thân nhiệt trên sa mạc Gobi cổ đại.',
      zhTW: '真實的伶盜龍身長約兩公尺、重僅十餘公斤。科學家在其尺骨上發現了明確的羽莖瘤構造，證實牠全身覆蓋發達羽毛；其鐮刀狀後爪主要用於固定獵物並維持撲擊穩定。',
      en: 'In reality, Velociraptor stood just 0.7 meters tall and sported genuine quill knobs on its forearm bones, proving it wore feathered wings for stability during high-speed pounces across ancient Gobi dunes.',
    },
    keyTrait: {
      vi: 'Móng vuốt liềm dài 6,5 cm ở mỗi bàn chân và lớp lông vũ giữ thăng bằng.',
      zhTW: '後腳第二趾具有6.5公分長的鐮刀爪，前肢與尾端長有流線型羽毛。',
      en: '6.5 cm retractable sickle claw and feathered balancing wings.',
    },
    imageUrl: '/src/assets/images/dino_velociraptor_1796722584703.jpg',
    plateCaption: {
      vi: 'Bản vẽ 05 — Velociraptor mongoliensis có lông vũ tại sa mạc Gobi',
      zhTW: '圖版 05 — 身披豐厚羽毛、立於古戈壁砂岩上的蒙古伶盜龍',
      en: 'Plate 05 — Feathered Velociraptor mongoliensis in the ancient Gobi',
    },
    silhouetteVariant: 'raptor',
  },

  // ================= HERBIVOROUS DINOSAURS =================
  {
    id: 'triceratops-horridus',
    accessionNumber: 'ACC. HER-1889-06',
    scientificName: 'Triceratops horridus',
    category: 'herbivore',
    era: 'cretaceous',
    maStart: 68,
    maEnd: 66,
    lengthMeters: 9.0,
    heightMeters: 3.0,
    weightTons: 9.5,
    biteForceNewtons: 16000,
    maxSpeedKmh: 26,
    acceptedFoods: ['fern'],
    favoriteFood: 'fern',
    name: {
      vi: 'Khủng long Ba sừng',
      zhTW: '恐怖三角龍',
      en: 'Triceratops',
    },
    meaning: {
      vi: 'Khuôn mặt ba sừng dữ tợn',
      zhTW: '長著三隻角的恐怖臉孔',
      en: 'Three-horned face',
    },
    eraLabel: {
      vi: 'Cuối kỷ Phấn trắng',
      zhTW: '晚白堊世',
      en: 'Late Cretaceous',
    },
    cladeLabel: {
      vi: 'Họ Ceratopsidae',
      zhTW: '角龍科',
      en: 'Ceratopsidae',
    },
    dietRole: {
      vi: 'Khủng long ăn cỏ bọc giáp cỡ lớn',
      zhTW: '重裝防禦型大型植食恐龍',
      en: 'Armored mega-herbivore',
    },
    region: {
      vi: 'Tây Bắc Mỹ (Hệ tầng Hell Creek)',
      zhTW: '北美洲西部（地獄溪組地層）',
      en: 'Western North America (Hell Creek Formation)',
    },
    feedingBehavior: {
      vi: 'Dùng mỏ sừng cắt đứt cây dương xỉ, tuế và cọ thấp, nhai bằng hàng trăm răng xếp lớp',
      zhTW: '以堅硬喙嘴剪斷蕨類與蘇鐵植物，並以數百顆齒電池研磨纖維',
      en: 'Shearing tough ferns, cycads, and palms with a sharp beak and dental batteries',
    },
    summary: {
      vi: 'Loài khủng long ăn cỏ ba sừng nổi tiếng với diềm cổ xương khổng lồ và cặp sừng trán dài hơn 1 mét dùng để tự vệ trước T. rex.',
      zhTW: '具標誌性厚重頭盾與三隻利角的植食恐龍，能憑藉強大衝撞力與防禦姿態抵禦霸王龍襲擊。',
      en: 'Iconic three-horned herbivore protected by a solid bony frill and meter-long brow horns that rivaled T. rex.',
    },
    essay: {
      vi: 'Triceratops sở hữu một trong những hộp sọ lớn nhất trong thế giới động vật trên cạn, dài tới 2,5 mét. Mỏ vẹt sắc bén kết hợp với hàng trăm chiếc răng tự thay thế giúp nó tiêu hóa những loài thực vật xơ cứng nhất của kỷ Phấn trắng, đồng thời diềm xương đặc bảo vệ vùng gáy khỏi cú đớp của kẻ săn mồi.',
      zhTW: '三角龍擁有陸地動物中最龐大的頭骨之一，連同頭盾可達2.5公尺長。科學家在部分三角龍化石的頭盾上發現與暴龍牙齒吻合的癒合傷痕，證明牠們在真實生態系中經常上演驚心動魄的攻防對決。',
      en: 'Triceratops carried one of the largest skulls of any land animal, reaching 2.5 meters in length. Healed tyrannosaur bite marks on fossilized frills confirm that Triceratops actively stood its ground against Tyrannosaurus rex.',
    },
    keyTrait: {
      vi: 'Ba chiếc sừng mặt kết hợp diềm xương đặc rộng gần 2 mét.',
      zhTW: '額前雙角與鼻角搭配堅實骨質頭盾，兼具防禦與物種辨識功能。',
      en: 'Solid bone frill and twin 1-meter brow horns built for defense.',
    },
    imageUrl: '/src/assets/images/dino_triceratops_1797320961162.jpg',
    plateCaption: {
      vi: 'Bản vẽ 06 — Triceratops horridus gặm dương xỉ cuối kỷ Phấn trắng',
      zhTW: '圖版 06 — 晚白堊世林間啃食蕨類與木蘭植物的恐怖三角龍',
      en: 'Plate 06 — Triceratops horridus browsing Late Cretaceous ferns',
    },
    silhouetteVariant: 'ceratopsian',
  },
  {
    id: 'brachiosaurus-altithorax',
    accessionNumber: 'ACC. HER-1903-07',
    scientificName: 'Brachiosaurus altithorax',
    category: 'herbivore',
    era: 'jurassic',
    maStart: 154,
    maEnd: 150,
    lengthMeters: 22.0,
    heightMeters: 12.5,
    weightTons: 47.0,
    biteForceNewtons: 5200,
    maxSpeedKmh: 16,
    acceptedFoods: ['fern'],
    favoriteFood: 'fern',
    name: {
      vi: 'Khủng long Cổ dài Tay cao',
      zhTW: '高胸腕龍',
      en: 'Brachiosaurus',
    },
    meaning: {
      vi: 'Thằn lằn cánh tay có ngực sâu',
      zhTW: '前肢修長、胸腔高聳的蜥蜴',
      en: 'Arm lizard with deep thorax',
    },
    eraLabel: {
      vi: 'Cuối kỷ Jura',
      zhTW: '晚侏羅世',
      en: 'Late Jurassic',
    },
    cladeLabel: {
      vi: 'Họ Brachiosauridae',
      zhTW: '腕龍科',
      en: 'Brachiosauridae',
    },
    dietRole: {
      vi: 'Khủng long ăn cỏ tầng cao khổng lồ',
      zhTW: '高冠層植食巨型蜥腳類',
      en: 'High-canopy browsing sauropod',
    },
    region: {
      vi: 'Colorado & Utah, Hoa Kỳ (Hệ tầng Morrison)',
      zhTW: '美國科羅拉多州與猶他州（莫里遜地層）',
      en: 'Colorado & Utah, USA (Morrison Formation)',
    },
    feedingBehavior: {
      vi: 'Vươn cổ cao 12 mét tước lá thông và bạch quả trên ngọn cây mà không cần nhai kỹ',
      zhTW: '將長頸伸向12公尺高空採食松柏與銀杏樹冠嫩葉，整口吞嚥後於胃中發酵',
      en: 'Browsing conifer crowns 12 meters high, stripping foliage to ferment in a massive gut',
    },
    summary: {
      vi: 'Gã khổng lồ hiền lành cao hơn tòa nhà 4 tầng với đôi chân trước dài hơn chân sau, giúp cổ hướng tự nhiên lên tán cây kỷ Jura.',
      zhTW: '宛如四層樓高的溫馴巨獸，前肢比後肢更長使背部自然向上傾斜，能輕鬆取食其他恐龍無法觸及的樹冠植物。',
      en: 'A four-story gentle giant whose longer forelimbs elevated its shoulders, granting effortless reach into high Jurassic tree canopies.',
    },
    essay: {
      vi: 'Khác với hầu hết các loài chân thằn lằn cổ dài có lưng nằm ngang, Brachiosaurus có dáng đứng dốc như hươu cao cổ. Mỗi ngày nó tiêu thụ hàng trăm kilogram lá thông, tuế và dương xỉ để duy trì khối lượng cơ thể gần 50 tấn.',
      zhTW: '與多數身體呈水平姿態的蜥腳類不同，腕龍的肩部明顯高於臀部，使其頸部能以極省力的方式直指高空。牠每天必須攝取數百公斤松柏針葉與蕨類植物，以維持近50公噸的龐大身軀。',
      en: 'Unlike horizontally poised diplodocids, Brachiosaurus stood taller at the shoulder than the hip. Its colossal 47-ton frame required hundreds of kilograms of conifer needles, ginkgos, and ferns every single day.',
    },
    keyTrait: {
      vi: 'Chiều cao vươn đầu tới 12,5 m nhờ đôi chi trước dài hơn chi sau.',
      zhTW: '前肢長於後肢的特殊體態，使頭部可高舉至12.5公尺處覓食。',
      en: 'Giraffe-like posture reaching 12.5 m above the Jurassic forest floor.',
    },
    imageUrl: '/src/assets/images/dino_brachiosaurus_1797320961070.jpg',
    plateCaption: {
      vi: 'Bản vẽ 07 — Brachiosaurus altithorax ăn lá trên ngọn thông kỷ Jura',
      zhTW: '圖版 07 — 仰頭採食晚侏羅世高大松柏樹冠的腕龍',
      en: 'Plate 07 — Brachiosaurus altithorax browsing tall Jurassic conifers',
    },
    silhouetteVariant: 'sauropod',
  },

  // ================= FLYING DINOSAURS / PTEROSAURS =================
  {
    id: 'pteranodon-longiceps',
    accessionNumber: 'ACC. FLY-1876-08',
    scientificName: 'Pteranodon longiceps',
    category: 'flying',
    era: 'cretaceous',
    maStart: 86,
    maEnd: 84.5,
    lengthMeters: 6.2,
    heightMeters: 1.8,
    weightTons: 0.035,
    biteForceNewtons: 380,
    maxSpeedKmh: 65,
    acceptedFoods: ['fish', 'meat'],
    favoriteFood: 'fish',
    name: {
      vi: 'Thằn lằn bay Mào dài (Pteranodon)',
      zhTW: '無齒翼龍（長頭無齒翼龍）',
      en: 'Pteranodon',
    },
    meaning: {
      vi: 'Đôi cánh không răng đầu dài',
      zhTW: '無齒且具長頭冠的飛翼',
      en: 'Winged and toothless, long-headed',
    },
    eraLabel: {
      vi: 'Cuối kỷ Phấn trắng',
      zhTW: '晚白堊世',
      en: 'Late Cretaceous',
    },
    cladeLabel: {
      vi: 'Bộ Pterosauria · Pteranodontidae',
      zhTW: '翼龍目 · 無齒翼龍科',
      en: 'Pterosauria · Pteranodontidae',
    },
    dietRole: {
      vi: 'Bò sát bay lượn biển săn cá cổ đại',
      zhTW: '海面滑翔捕魚之飛行爬行動物',
      en: 'Pelagic soaring fish-catching pterosaur',
    },
    region: {
      vi: 'Kansas, Hoa Kỳ (Biển nội địa Tây Bắc Mỹ)',
      zhTW: '美國堪薩斯州（西部內陸海道）',
      en: 'Kansas, USA (Western Interior Seaway)',
    },
    feedingBehavior: {
      vi: 'Lướt theo luồng gió biển, lao xuống dùng mỏ dài không răng gắp cá sát mặt sóng',
      zhTW: '乘著海風長距離滑翔，貼近浪面時以無齒長喙精準叼起游魚',
      en: 'Dynamic soaring over ocean swells and snatching fish near the surface',
    },
    summary: {
      vi: 'Loài thằn lằn bay biểu tượng với sải cánh rộng hơn 6 mét, chiếc mào xương dài vút ra sau gáy và mỏ không răng chuyên bắt cá trên đại dương.',
      zhTW: '翼展超過6公尺的經典翼龍，腦後長有流線型骨質頭冠與無齒長喙，擅長在白堊紀海面上空滑翔捕魚。',
      en: 'An iconic ocean-soaring pterosaur with a 6-meter wingspan, swept-back cranial crest, and toothless fish-snatching beak.',
    },
    essay: {
      vi: 'Dù thường được gọi là khủng long bay, Pteranodon thực chất thuộc nhánh Thằn lằn bay (Pterosauria) tiến hóa song song với khủng long. Xương của nó rỗng mỏng như ống sáo giúp cơ thể chỉ nặng khoảng 35 kg dù sải cánh rộng hơn một chiếc xe buýt nhỏ.',
      zhTW: '翼龍在生物分類上屬於與恐龍親緣極近的飛行爬行動物。無齒翼龍的骨骼內部中空輕盈，雖然翼展寬達6公尺以上，體重卻僅約35公斤，能像現代信天翁般利用海風上升氣流持續滑翔數百公里。',
      en: 'Though popularly called a flying dinosaur, Pteranodon belonged to Pterosauria—a sister clade of flying reptiles. Paper-thin hollow bones kept its weight near 35 kg despite a 6.2-meter wingspan, allowing effortless albatross-like gliding.',
    },
    keyTrait: {
      vi: 'Sải cánh 6,2 m với xương rỗng siêu nhẹ và mào đầu cân bằng khí động học.',
      zhTW: '6.2公尺寬大翼展與極輕量中空骨骼，頭冠有助於飛行轉向平衡。',
      en: '6.2 m wingspan and pneumatic hollow skeleton built for ocean soaring.',
    },
    imageUrl: '/src/assets/images/dino_pteranodon_1797320962898.jpg',
    plateCaption: {
      vi: 'Bản vẽ 08 — Pteranodon longiceps lướt trên vách đá biển kỷ Phấn trắng',
      zhTW: '圖版 08 — 貼近白堊紀海崖迎風滑翔的無齒翼龍',
      en: 'Plate 08 — Pteranodon longiceps soaring past Cretaceous sea cliffs',
    },
    silhouetteVariant: 'pterosaur',
  },
  {
    id: 'quetzalcoatlus-northropi',
    accessionNumber: 'ACC. FLY-1975-09',
    scientificName: 'Quetzalcoatlus northropi',
    category: 'flying',
    era: 'cretaceous',
    maStart: 68,
    maEnd: 66,
    lengthMeters: 10.5,
    heightMeters: 5.0,
    weightTons: 0.22,
    biteForceNewtons: 1100,
    maxSpeedKmh: 95,
    acceptedFoods: ['meat', 'fish'],
    favoriteFood: 'meat',
    name: {
      vi: 'Thằn lằn bay Khổng lồ Quetzalcoatl',
      zhTW: '風神翼龍（諾氏風神翼龍）',
      en: 'Quetzalcoatlus',
    },
    meaning: {
      vi: 'Thần rắn có lông vũ của người Aztec',
      zhTW: '阿茲特克羽蛇神之翼',
      en: 'Feathered serpent god',
    },
    eraLabel: {
      vi: 'Cuối kỷ Phấn trắng',
      zhTW: '晚白堊世',
      en: 'Late Cretaceous',
    },
    cladeLabel: {
      vi: 'Bộ Pterosauria · Azhdarchidae',
      zhTW: '翼龍目 · 神龍翼龍科',
      en: 'Pterosauria · Azhdarchidae',
    },
    dietRole: {
      vi: 'Sinh vật biết bay lớn nhất lịch sử Trái Đất',
      zhTW: '地球史上體型最大的飛行生物',
      en: 'Largest flying animal ever discovered',
    },
    region: {
      vi: 'Texas, Hoa Kỳ (Hệ tầng Javelina)',
      zhTW: '美國德克薩斯州（哈維利納地層）',
      en: 'Texas, USA (Javelina Formation)',
    },
    feedingBehavior: {
      vi: 'Đi bằng bốn chi trên đất liền như hạc khổng lồ, dùng mỏ dài mổ khủng long non và cá',
      zhTW: '於陸地上以四足穩健行走，如巨型鸛鳥般以長喙啄食小型恐龍與魚類',
      en: 'Stalking floodplains on all fours like a giant stork to snatch small vertebrates',
    },
    summary: {
      vi: 'Sinh vật biết bay lớn nhất mọi thời đại với sải cánh hơn 10 mét và chiều cao khi đứng thẳng ngang ngửa một con hươu cao cổ.',
      zhTW: '地球歷史上最龐大的飛行生物，翼展超過10公尺，站立於地面時高度可與現代長頸鹿比肩。',
      en: 'The largest flying creature in history, stretching a 10.5-meter wingspan and standing as tall as a giraffe on land.',
    },
    essay: {
      vi: 'Quetzalcoatlus có thể phóng mình lên không trung bằng cú bật mạnh từ cả bốn chi, đạt tốc độ bay lượn tới gần 100 km/h trên những đồng bằng rộng lớn. Khi hạ cánh, nó gập đôi cánh làm đôi chân trước vững chắc để săn mồi trên mặt đất.',
      zhTW: '風神翼龍起飛時能依靠強壯的四肢同時彈跳躍入空中，滑翔時速可達近百公里。在地面覓食時則如同超大型白鸛，利用長達兩公尺的尖喙捕食小型爬蟲類與幼年恐龍。',
      en: 'Quetzalcoatlus launched itself airborne via a powerful four-limbed vault, cruising effortlessly on continental thermals at speeds approaching 95 km/h before folding its wings to stalk floodplains for fish and small dinosaurs.',
    },
    keyTrait: {
      vi: 'Sải cánh 10,5 m và chiều cao đứng 5 m — tương đương hươu cao cổ.',
      zhTW: '翼展寬達10.5公尺、站立高約5公尺，堪稱白堊紀空中巨神。',
      en: '10.5 m wingspan and 5 m standing height—the largest creature ever to fly.',
    },
    imageUrl: '/src/assets/images/dino_quetzalcoatlus_1797320960275.jpg',
    plateCaption: {
      vi: 'Bản vẽ 09 — Quetzalcoatlus northropi sải bước trên đồng bằng Texas cổ đại',
      zhTW: '圖版 09 — 立於晚白堊世乾燥平原上的風神翼龍',
      en: 'Plate 09 — Quetzalcoatlus northropi striding across a Cretaceous plain',
    },
    silhouetteVariant: 'pterosaur',
  },

  // ================= AQUATIC REPTILES =================
  {
    id: 'mosasaurus-hoffmannii',
    accessionNumber: 'ACC. AQU-1764-10',
    scientificName: 'Mosasaurus hoffmannii',
    category: 'aquatic',
    era: 'cretaceous',
    maStart: 82.7,
    maEnd: 66,
    lengthMeters: 15.0,
    heightMeters: 3.2,
    weightTons: 14.0,
    biteForceNewtons: 45000,
    maxSpeedKmh: 48,
    acceptedFoods: ['meat', 'fish'],
    favoriteFood: 'meat',
    name: {
      vi: 'Thằn lằn biển Khổng lồ (Mosasaurus)',
      zhTW: '滄龍（霍夫曼滄龍）',
      en: 'Mosasaurus',
    },
    meaning: {
      vi: 'Thằn lằn sông Meuse',
      zhTW: '默茲河的巨型蜥蜴',
      en: 'Lizard of the Meuse River',
    },
    eraLabel: {
      vi: 'Cuối kỷ Phấn trắng',
      zhTW: '晚白堊世',
      en: 'Late Cretaceous',
    },
    cladeLabel: {
      vi: 'Họ Mosasauridae (Bò sát biển)',
      zhTW: '滄龍科（海洋爬行動物）',
      en: 'Mosasauridae (Marine Reptile)',
    },
    dietRole: {
      vi: 'Quái thú săn mồi đỉnh cao đại dương',
      zhTW: '白堊紀海洋頂級掠食霸主',
      en: 'Apex oceanic marine reptile',
    },
    region: {
      vi: 'Hà Lan, Bỉ & Bắc Mỹ (Đại Tây Dương cổ)',
      zhTW: '荷蘭、比利時與北美洲古海洋',
      en: 'Netherlands, Belgium & North America',
    },
    feedingBehavior: {
      vi: 'Tăng tốc đột ngột bằng vây đuôi bán nguyệt, ngoạm và nuốt chửng rùa biển, cá mập, ammonite',
      zhTW: '以強勁尾鰭瞬間加速衝刺，雙層顎齒咬碎海龜、菊石與大型魚類',
      en: 'Burst-speed ambushes using its crescent tail fin and double-hinged pterygoid jaws',
    },
    summary: {
      vi: 'Loài bò sát biển ăn thịt dài tới 15 mét thống trị đại dương cuối kỷ Phấn trắng, sở hữu hàm răng kép có thể khóa chặt mọi con mồi.',
      zhTW: '稱霸晚白堊世海洋、體長可達15公尺的巨型海生爬行動物，具備雙排內顎牙齒能將獵物強行拖入喉嚨。',
      en: 'A 15-meter marine apex predator of the Late Cretaceous ocean equipped with a second set of palate teeth to lock onto prey.',
    },
    essay: {
      vi: 'Mosasaurus là họ hàng khổng lồ sống dưới nước của kỳ đà và rắn hiện đại, chứ không phải khủng long. Phát hiện đầu tiên vào năm 1764 tại Maastricht đã mở đầu cho ngành khoa học nghiên cứu sự tuyệt chủng trên Trái Đất.',
      zhTW: '滄龍並非恐龍，而是與現代巨蜥和蛇類親緣相近的海生有鱗目爬行動物。1764年於荷蘭馬斯垂克礦坑出土的滄龍頭骨，更成為人類歷史上確立「物種滅絕」概念的關鍵標本。',
      en: 'Not a dinosaur but a colossal sea-going relative of monitor lizards and snakes, Mosasaurus ruled Late Cretaceous seas. Its 1764 discovery in Maastricht proved to early scientists that prehistoric species could go extinct.',
    },
    keyTrait: {
      vi: 'Chiều dài 15 m, vây đuôi dạng cá mập và hàng răng phụ trên vòm họng.',
      zhTW: '體長15公尺、具新月形尾鰭，以及口腔內側第二排鉤狀翼骨齒。',
      en: '15 m length, shark-like tail fluke, and secondary throat-gripping teeth.',
    },
    imageUrl: '/src/assets/images/dino_mosasaurus_1797320960927.jpg',
    plateCaption: {
      vi: 'Bản vẽ 10 — Mosasaurus hoffmannii săn ammonite giữa lòng đại dương',
      zhTW: '圖版 10 — 穿梭於白堊紀陽光海域與菊石群之間的滄龍',
      en: 'Plate 10 — Mosasaurus hoffmannii hunting ammonites in Cretaceous seas',
    },
    silhouetteVariant: 'mosasaur',
  },
  {
    id: 'plesiosaurus-dolichodeirus',
    accessionNumber: 'ACC. AQU-1821-11',
    scientificName: 'Plesiosaurus dolichodeirus',
    category: 'aquatic',
    era: 'jurassic',
    maStart: 199,
    maEnd: 175,
    lengthMeters: 3.5,
    heightMeters: 1.0,
    weightTons: 0.45,
    biteForceNewtons: 1900,
    maxSpeedKmh: 28,
    acceptedFoods: ['fish'],
    favoriteFood: 'fish',
    name: {
      vi: 'Thằn lằn cổ dài Dưới nước (Plesiosaurus)',
      zhTW: '長頸蛇頸龍',
      en: 'Plesiosaurus',
    },
    meaning: {
      vi: 'Gần giống thằn lằn cổ dài',
      zhTW: '近似蜥蜴的長頸海獸',
      en: 'Near-lizard with long neck',
    },
    eraLabel: {
      vi: 'Đầu kỷ Jura',
      zhTW: '早侏羅世',
      en: 'Early Jurassic',
    },
    cladeLabel: {
      vi: 'Họ Plesiosauridae (Bò sát biển)',
      zhTW: '蛇頸龍科（海洋爬行動物）',
      en: 'Plesiosauridae (Marine Reptile)',
    },
    dietRole: {
      vi: 'Bò sát biển bốn mái chèo săn đàn cá & mực cổ',
      zhTW: '四鰭划水型魚類與箭石獵手',
      en: 'Four-flippered fish & squid hunter',
    },
    region: {
      vi: 'Lyme Regis, Anh Quốc & Đức (Bờ biển Jura)',
      zhTW: '英國萊姆里吉斯與德國早侏羅紀海岸',
      en: 'Lyme Regis, UK & Germany',
    },
    feedingBehavior: {
      vi: 'Đưa chiếc cổ dài uyển chuyển luồn vào đàn cá để đớp mồi bằng răng kim nhọn',
      zhTW: '擺動修長頸部突襲魚群與箭石，並以針狀尖齒牢牢鎖住滑溜獵物',
      en: 'Sweeping its slender neck into schooling fish and snaring prey with interlocking needle teeth',
    },
    summary: {
      vi: 'Loài bò sát biển nổi tiếng với chiếc cổ rắn uyển chuyển và bốn chiếc vây chèo dài giúp nó “bay” nhịp nhàng dưới làn nước kỷ Jura.',
      zhTW: '具備修長頸部與四片對稱寬大鰭肢的早侏羅世海生爬行動物，能如水下飛鳥般優雅巡游並突襲魚群。',
      en: 'An agile Early Jurassic marine reptile famous for its serpentine neck and four broad hydrofoil flippers that "flew" underwater.',
    },
    essay: {
      vi: 'Hóa thạch hoàn chỉnh đầu tiên của Plesiosaurus do nhà cổ sinh vật học tiên phong Mary Anning khai quật năm 1823 tại bờ biển Dorset (Anh). Bốn chiếc vây phối hợp theo nhịp như cánh chim cánh cụt, giúp nó lướt êm ái qua các rạn san hô cổ đại.',
      zhTW: '1823年由英國古生物學先驅瑪麗·安寧在多塞特郡海岸發掘出首具完整蛇頸龍化石。其四片鰭肢宛如水下翼面，配合流線型身軀在早侏羅世淺海靈活穿梭捕魚。',
      en: 'First unearthed as a complete skeleton by pioneering paleontologist Mary Anning in 1823 along England’s Dorset coast, Plesiosaurus propelled itself with four synchronized hydrofoil flippers through shallow Jurassic seas.',
    },
    keyTrait: {
      vi: 'Bốn vây chèo đối xứng và 38–42 đốt sống cổ linh hoạt.',
      zhTW: '四片對稱高效鰭肢，搭配約40節靈活頸椎用以突襲魚群。',
      en: 'Four symmetrical hydrofoil flippers and ~40 flexible neck vertebrae.',
    },
    imageUrl: '/src/assets/images/dino_plesiosaurus_1797320962723.jpg',
    plateCaption: {
      vi: 'Bản vẽ 11 — Plesiosaurus dolichodeirus bơi lội trong vùng biển nông kỷ Jura',
      zhTW: '圖版 11 — 悠游於早侏羅世澄澈海域的長頸蛇頸龍',
      en: 'Plate 11 — Plesiosaurus dolichodeirus gliding through Early Jurassic waters',
    },
    silhouetteVariant: 'plesiosaur',
  },
];

export interface UILabels {
  brandTitle: string;
  navExhibition: string;
  navCatalog: string;
  navFeeding: string;
  navScale: string;
  navTimeline: string;
  headerCta: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroCaption: string;
  ribbonPeriod: string;
  ribbonSpecimens: string;
  ribbonProvenance: string;
  catalogHeading: string;
  catalogLead: string;
  languageLabel: string;
  categoryLabel: string;
  catAll: string;
  catCarnivore: string;
  catHerbivore: string;
  catFlying: string;
  catAquatic: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  eraAll: string;
  eraTriassic: string;
  eraJurassic: string;
  eraCretaceous: string;
  sortLabel: string;
  sortLengthDesc: string;
  sortWeightDesc: string;
  sortOldestFirst: string;
  sortNameAsc: string;
  resultCountSuffix: string;
  emptyTitle: string;
  emptyDesc: string;
  resetFilters: string;
  viewSpecimenBtn: string;
  feedBtn: string;
  compareAddBtn: string;
  compareActiveBtn: string;
  feedingHeading: string;
  feedingLead: string;
  feedingSelectCreature: string;
  feedingFoodLabel: string;
  feedingThrowBtn: string;
  feedingSatietyLabel: string;
  feedingMealsLabel: string;
  feedingHint: string;
  foodMeat: string;
  foodFish: string;
  foodFern: string;
  scaleSectionHeading: string;
  scaleSectionLead: string;
  humanRefLabel: string;
  timelineSectionHeading: string;
  timelineSectionLead: string;
  modalClose: string;
  modalAccession: string;
  modalCategory: string;
  modalEra: string;
  modalClade: string;
  modalRegion: string;
  modalDimensions: string;
  modalBiteForce: string;
  modalSpeed: string;
  modalMeaning: string;
  modalStrategy: string;
  modalKeyTrait: string;
  footerNote: string;
}

export const CATEGORY_NAMES: Record<CreatureCategory, TrilingualText> = {
  carnivore: {
    vi: 'Khủng long Ăn thịt',
    zhTW: '肉食性恐龍',
    en: 'Carnivorous Dinosaurs',
  },
  herbivore: {
    vi: 'Khủng long Ăn cỏ',
    zhTW: '草食性恐龍',
    en: 'Herbivorous Dinosaurs',
  },
  flying: {
    vi: 'Khủng long Bay (Thằn lằn bay)',
    zhTW: '翼龍類（空中爬行動物）',
    en: 'Flying Reptiles (Pterosaurs)',
  },
  aquatic: {
    vi: 'Bò sát Dưới nước',
    zhTW: '水生爬行動物',
    en: 'Aquatic Reptiles',
  },
};

export const UI_COPY: Record<LanguageMode, UILabels> = {
  all: {
    brandTitle: 'THEROPODA · 古生物 · PALEO',
    navExhibition: 'Triển lãm · 展覽',
    navCatalog: 'Danh mục · 圖鑑',
    navFeeding: 'Cho ăn · 餵食',
    navScale: 'Tỷ lệ · 對比',
    navTimeline: 'Niên đại · 年代',
    headerCta: 'Ném thịt · Feed',
    heroKicker: 'BẢO TÀNG CỔ SINH HỌC ĐA NGÔN NGỮ · 遠古生物典藏圖鑑 · MESOZOIC ARCHIVE',
    heroTitle: 'Khủng Long & Sinh Vật Tiền Sử · 遠古恐龍與史前巨獸 · Prehistoric Archive',
    heroSubtitle:
      'Bách khoa bảo tàng Việt – 繁體中文 – English chia theo 4 nhóm: khủng long ăn thịt, ăn cỏ, khủng long bay và bò sát dưới nước — kèm khu vực ném thịt cho ăn tương tác.',
    heroCtaPrimary: 'Khám phá 4 nhóm loài · 瀏覽四大分類',
    heroCtaSecondary: 'Ném thức ăn cho khủng long · 投擲餵食區',
    heroCaption: 'Mẫu trưng bày 01 — Bộ xương Tyrannosaurus rex · 展廳主標本 01 — 霸王龍骨架 · Mounted T. rex skeleton',
    ribbonPeriod: '231 – 66 Ma · 距今2.31–0.66億年',
    ribbonSpecimens: '4 nhóm: Ăn thịt · Ăn cỏ · Bay · Dưới nước',
    ribbonProvenance: 'Ngôn ngữ: Tiếng Việt · 繁體中文 · English',
    catalogHeading: 'Danh Mục Sinh Vật Cổ Đại · 遠古生物典藏圖鑑 · Prehistoric Catalog',
    catalogLead:
      'Chọn từng nhóm sinh vật (ăn thịt, ăn cỏ, bay, dưới nước), lọc theo kỷ địa chất hoặc nhấn Cho ăn để tương tác trực tiếp.',
    languageLabel: 'Ngôn ngữ · 語言 · Language',
    categoryLabel: 'Phân loại · 分類 · Category',
    catAll: 'Tất cả · 全部 · All',
    catCarnivore: 'Ăn thịt · 肉食 · Carnivores',
    catHerbivore: 'Ăn cỏ · 草食 · Herbivores',
    catFlying: 'Khủng long bay · 翼龍 · Flying',
    catAquatic: 'Dưới nước · 水生 · Aquatic',
    searchPlaceholder: 'Tìm Việt, 繁體中文, English hoặc Latin...',
    searchAriaLabel: 'Search dinosaurs in Vietnamese, Traditional Chinese, English, or Latin',
    eraAll: 'Tất cả kỷ · All Eras',
    eraTriassic: 'Tam Điệp · 三疊紀 · Triassic',
    eraJurassic: 'Jura · 侏羅紀 · Jurassic',
    eraCretaceous: 'Phấn trắng · 白堊紀 · Cretaceous',
    sortLabel: 'Sắp xếp · 排序 · Sort',
    sortLengthDesc: 'Dài nhất · 體長最長 · Longest',
    sortWeightDesc: 'Nặng nhất · 體重最重 · Heaviest',
    sortOldestFirst: 'Cổ xưa nhất · 年代最久 · Oldest',
    sortNameAsc: 'Tên Latin A–Z · 學名 · Name A–Z',
    resultCountSuffix: 'mẫu vật · 件標本 · specimens',
    emptyTitle: 'Không tìm thấy mẫu vật · 查無符合標本 · No matching specimens',
    emptyDesc: 'Hãy đổi từ khóa hoặc đặt lại bộ lọc để xem toàn bộ 4 nhóm sinh vật.',
    resetFilters: 'Đặt lại · 重置 · Reset',
    viewSpecimenBtn: 'Hồ sơ · 檔案 · Details',
    feedBtn: 'Cho ăn · 餵食 · Feed',
    compareAddBtn: 'So sánh · 對比',
    compareActiveBtn: 'Đã chọn · 已選',
    feedingHeading: 'Khu Ném Thức Ăn Cho Khủng Long · 恐龍投擲餵食區 · Feeding Sanctuary',
    feedingLead:
      'Chọn loài vật và loại thức ăn (thịt tươi, cá cổ đại hoặc lá dương xỉ), sau đó nhấp vào sân hoặc nhấn nút để ném thức ăn theo quỹ đạo vật lý!',
    feedingSelectCreature: 'Chọn loài · 選擇物種 · Creature',
    feedingFoodLabel: 'Thức ăn · 食物 · Food',
    feedingThrowBtn: 'Ném thức ăn · 投擲食物 · Throw Food',
    feedingSatietyLabel: 'Độ no · 飽食度 · Satiety',
    feedingMealsLabel: 'Đã ăn · 已餵次數 · Fed',
    feedingHint: 'Nhấp hoặc kéo trong khung để ngắm hướng ném · 點擊或拖曳場地即可投擲 · Click or drag in the arena to throw',
    foodMeat: 'Thịt tươi · 鮮肉 · Meat',
    foodFish: 'Cá cổ đại · 古魚 · Fish',
    foodFern: 'Dương xỉ · 蕨葉 · Ferns',
    scaleSectionHeading: 'Đối Chiếu Tỷ Lệ · 體型比例對照 · Size Comparison',
    scaleSectionLead:
      'So sánh chiều dài và khối lượng với người trưởng thành cao 1,75 m · 與 1.75 公尺成人對比 · Compared against a 1.75 m adult human.',
    humanRefLabel: 'Người trưởng thành · 現代成人 · Human (1.75 m)',
    timelineSectionHeading: 'Trục Thời Gian Địa Chất · 地質年表 · Mesozoic Timeline',
    timelineSectionLead:
      'Phân bố niên đại các loài ăn thịt, ăn cỏ, bay và bò sát biển · 各時代分布 · Chronological distribution.',
    modalClose: 'Đóng · 關閉 · Close',
    modalAccession: 'Mã lưu trữ · 館藏編號 · Accession',
    modalCategory: 'Phân nhóm · 分類 · Category',
    modalEra: 'Kỷ địa chất · 地質時期 · Era',
    modalClade: 'Phân loại · 生物分類 · Clade',
    modalRegion: 'Hóa thạch · 發現地 · Provenance',
    modalDimensions: 'Kích thước · 體型 · Dimensions',
    modalBiteForce: 'Lực cắn · 咬合力 · Bite Force',
    modalSpeed: 'Tốc độ · 時速 · Top Speed',
    modalMeaning: 'Ý nghĩa · 含義 · Etymology',
    modalStrategy: 'Tập tính ăn · 覓食策略 · Diet Behavior',
    modalKeyTrait: 'Đặc điểm · 解剖特徵 · Key Trait',
    footerNote: 'Theropoda Archive — Bảo tàng Cổ sinh học Đa ngôn ngữ (Tiếng Việt · 繁體中文 · English).',
  },
  vi: {
    brandTitle: 'THEROPODA · Cổ Sinh Học',
    navExhibition: 'Triển lãm',
    navCatalog: 'Danh mục',
    navFeeding: 'Cho ăn',
    navScale: 'Đối chiếu',
    navTimeline: 'Niên đại',
    headerCta: 'Ném thịt cho ăn',
    heroKicker: 'HỒ SƠ BẢO TÀNG TRUNG SINH ĐẠI · 231 – 66 TRIỆU NĂM TRƯỚC',
    heroTitle: 'Khủng Long & Sinh Vật Tiền Sử Thời Cổ Đại',
    heroSubtitle:
      'Khảo cứu khoa học chia theo 4 nhóm: khủng long ăn thịt, khủng long ăn cỏ, khủng long bay và bò sát dưới nước — kèm sân ném thức ăn tương tác.',
    heroCtaPrimary: 'Khám phá 4 nhóm loài',
    heroCtaSecondary: 'Ném thức ăn cho khủng long',
    heroCaption: 'Mẫu trưng bày 01 — Bộ xương Tyrannosaurus rex trên bệ đá vôi tại phòng triển lãm',
    ribbonPeriod: 'Niên đại: 231 – 66 triệu năm trước',
    ribbonSpecimens: '4 nhóm: Ăn thịt · Ăn cỏ · Bay · Bò sát nước',
    ribbonProvenance: 'Ngôn ngữ hỗ trợ: Tiếng Việt · 繁體中文 · English',
    catalogHeading: 'Danh Mục Sinh Vật Cổ Đại',
    catalogLead:
      'Chọn nhóm khủng long ăn thịt, ăn cỏ, khủng long bay hoặc bò sát dưới nước; lọc theo kỷ địa chất và nhấp để xem hồ sơ hoặc cho ăn.',
    languageLabel: 'Ngôn ngữ',
    categoryLabel: 'Phân loại sinh vật',
    catAll: 'Tất cả nhóm',
    catCarnivore: 'Khủng long Ăn thịt',
    catHerbivore: 'Khủng long Ăn cỏ',
    catFlying: 'Khủng long Bay',
    catAquatic: 'Bò sát Dưới nước',
    searchPlaceholder: 'Tìm theo tên Việt, Trung, Anh hoặc Latin...',
    searchAriaLabel: 'Tìm kiếm sinh vật tiền sử',
    eraAll: 'Tất cả kỷ',
    eraTriassic: 'Kỷ Tam Điệp',
    eraJurassic: 'Kỷ Jura',
    eraCretaceous: 'Kỷ Phấn trắng',
    sortLabel: 'Sắp xếp',
    sortLengthDesc: 'Chiều dài giảm dần',
    sortWeightDesc: 'Khối lượng giảm dần',
    sortOldestFirst: 'Cổ xưa nhất trước',
    sortNameAsc: 'Tên khoa học A–Z',
    resultCountSuffix: 'mẫu vật hiển thị',
    emptyTitle: 'Không tìm thấy mẫu vật phù hợp',
    emptyDesc: 'Hãy thử từ khóa khác hoặc đặt lại bộ lọc để xem toàn bộ danh mục.',
    resetFilters: 'Đặt lại bộ lọc',
    viewSpecimenBtn: 'Xem hồ sơ',
    feedBtn: 'Cho ăn',
    compareAddBtn: 'So sánh',
    compareActiveBtn: 'Đang so sánh',
    feedingHeading: 'Khu Ném Thức Ăn Cho Khủng Long',
    feedingLead:
      'Chọn loài vật và thức ăn (thịt tươi cho loài ăn thịt, cá cho loài bay/nước, dương xỉ cho loài ăn cỏ), sau đó nhấp hoặc kéo trong khung để ném!',
    feedingSelectCreature: 'Chọn loài cho ăn',
    feedingFoodLabel: 'Chọn loại thức ăn',
    feedingThrowBtn: 'Ném thức ăn',
    feedingSatietyLabel: 'Độ no',
    feedingMealsLabel: 'Số lần cho ăn',
    feedingHint: 'Nhấp hoặc kéo trong sân để ngắm hướng ném thức ăn',
    foodMeat: 'Thịt tươi',
    foodFish: 'Cá cổ đại',
    foodFern: 'Lá dương xỉ',
    scaleSectionHeading: 'Đối Chiếu Tỷ Lệ Cơ Thể',
    scaleSectionLead:
      'So sánh chiều dài và khối lượng ước tính của các loài được chọn so với người trưởng thành (1,75 m).',
    humanRefLabel: 'Người trưởng thành (1.75 m)',
    timelineSectionHeading: 'Trục Thời Gian Kỷ Trung Sinh',
    timelineSectionLead:
      'Phân bố niên đại của các loài qua kỷ Tam Điệp, Jura và Phấn trắng.',
    modalClose: 'Đóng hồ sơ',
    modalAccession: 'Mã lưu trữ',
    modalCategory: 'Phân nhóm',
    modalEra: 'Kỷ địa chất',
    modalClade: 'Họ phân loại',
    modalRegion: 'Địa điểm hóa thạch',
    modalDimensions: 'Kích thước & Khối lượng',
    modalBiteForce: 'Lực cắn ước tính',
    modalSpeed: 'Vận tốc tối đa',
    modalMeaning: 'Ý nghĩa tên gọi',
    modalStrategy: 'Tập tính kiếm ăn',
    modalKeyTrait: 'Đặc điểm nổi bật',
    footerNote: 'Lưu trữ Cổ sinh học Theropoda — Dữ liệu khoa học tổng hợp cho mục đích khảo cứu và giáo dục.',
  },
  zhTW: {
    brandTitle: 'THEROPODA · 古生物檔案',
    navExhibition: '典藏展覽',
    navCatalog: '生物圖鑑',
    navFeeding: '互動餵食',
    navScale: '體型對比',
    navTimeline: '地質年代',
    headerCta: '投擲餵食',
    heroKicker: '中生代古生物博物館特展檔案 · 距今 2.31 億至 6,600 萬年',
    heroTitle: '遠古恐龍與史前海陸空巨獸',
    heroSubtitle:
      '系統收錄肉食性恐龍、草食性恐龍、翼龍類與水生爬行動物四大門類，並設有物理軌跡互動投擲餵食區。',
    heroCtaPrimary: '瀏覽四大分類標本',
    heroCtaSecondary: '進入互動投擲餵食區',
    heroCaption: '展廳主標本 01 — 矗立於石灰岩基座上的暴王龍（Tyrannosaurus rex）完整骨架',
    ribbonPeriod: '涵蓋年代：距今 2.31 億 – 0.66 億年',
    ribbonSpecimens: '四大類群：肉食恐龍 · 草食恐龍 · 翼龍類 · 水生爬行動物',
    ribbonProvenance: '支援語言：繁體中文 · Tiếng Việt · English',
    catalogHeading: '遠古生物典藏圖鑑',
    catalogLead:
      '依肉食、草食、飛天翼龍與水生爬行動物分類篩選，點擊標本檢視詳細檔案，或直接前往互動場地餵食。',
    languageLabel: '顯示語言',
    categoryLabel: '生物門類篩選',
    catAll: '全部門類',
    catCarnivore: '肉食性恐龍',
    catHerbivore: '草食性恐龍',
    catFlying: '翼龍類（飛天）',
    catAquatic: '水生爬行動物',
    searchPlaceholder: '搜尋繁中、英文、越南文或學名...',
    searchAriaLabel: '搜尋史前生物物種',
    eraAll: '全部年代',
    eraTriassic: '三疊紀',
    eraJurassic: '侏羅紀',
    eraCretaceous: '白堊紀',
    sortLabel: '排序方式',
    sortLengthDesc: '體長由大到小',
    sortWeightDesc: '體重由重到輕',
    sortOldestFirst: '年代最久遠優先',
    sortNameAsc: '拉丁學名 A–Z',
    resultCountSuffix: '件標本',
    emptyTitle: '查無符合條件的標本',
    emptyDesc: '請嘗試更改搜尋關鍵字，或重置篩選條件以檢視全部四大門類。',
    resetFilters: '重置篩選條件',
    viewSpecimenBtn: '檢視檔案',
    feedBtn: '餵食互動',
    compareAddBtn: '加入對比',
    compareActiveBtn: '已選對比',
    feedingHeading: '遠古巨獸互動投擲餵食區',
    feedingLead:
      '選擇喜愛的史前生物與食物（鮮肉、古魚或蕨類），點擊或拖曳場地即可沿拋物線投擲食物！',
    feedingSelectCreature: '選擇餵食物種',
    feedingFoodLabel: '選擇食物種類',
    feedingThrowBtn: '投擲食物',
    feedingSatietyLabel: '飽食度',
    feedingMealsLabel: '已餵食次數',
    feedingHint: '點擊或拖曳場地內任一位置即可瞄準投擲',
    foodMeat: '新鮮肉塊',
    foodFish: '遠古魚類',
    foodFern: '蕨類植物',
    scaleSectionHeading: '體型與重量比例對照',
    scaleSectionLead:
      '將所選恐龍與史前爬行動物的體長與體重，與身高 1.75 公尺的現代成年人進行直觀比例對比。',
    humanRefLabel: '現代成年人 (1.75 m)',
    timelineSectionHeading: '中生代地質年代年表',
    timelineSectionLead:
      '橫跨三疊紀、侏羅紀與白堊紀的陸地、天空與海洋代表性生物演化脈絡。',
    modalClose: '關閉檔案',
    modalAccession: '館藏編號',
    modalCategory: '生物類別',
    modalEra: '地質時期',
    modalClade: '生物分類',
    modalRegion: '化石發現地',
    modalDimensions: '體長、身高與體重',
    modalBiteForce: '推估咬合力',
    modalSpeed: '最高移動時速',
    modalMeaning: '學名含義',
    modalStrategy: '覓食策略',
    modalKeyTrait: '關鍵解剖特徵',
    footerNote: 'Theropoda 雙語古生物檔案館 — 彙整現代古生物學研究之教育與典藏資源。',
  },
  en: {
    brandTitle: 'THEROPODA · Archive',
    navExhibition: 'Exhibition',
    navCatalog: 'Catalog',
    navFeeding: 'Feed Arena',
    navScale: 'Scale',
    navTimeline: 'Timeline',
    headerCta: 'Feed Dinosaurs',
    heroKicker: 'MESOZOIC NATURAL HISTORY ARCHIVE · 231 – 66 MILLION YEARS AGO',
    heroTitle: 'Prehistoric Dinosaurs & Ancient Apex Reptiles',
    heroSubtitle:
      'A curated trilingual paleontology catalog organized across four clades—carnivores, herbivores, flying pterosaurs, and aquatic reptiles—featuring an interactive food-throwing sanctuary.',
    heroCtaPrimary: 'Explore 4 Creature Groups',
    heroCtaSecondary: 'Throw Food to Dinosaurs',
    heroCaption: 'Exhibit 01 — Articulated Tyrannosaurus rex skeleton mounted on limestone plinth',
    ribbonPeriod: 'Time Span: 231 – 66 Million Years Ago',
    ribbonSpecimens: '4 Groups: Carnivores · Herbivores · Flying · Aquatic',
    ribbonProvenance: 'Languages: English · Tiếng Việt · 繁體中文',
    catalogHeading: 'Prehistoric Specimen Catalog',
    catalogLead:
      'Browse by ecological group (carnivores, herbivores, flying pterosaurs, aquatic reptiles), filter by geological era, or jump straight into the feeding arena.',
    languageLabel: 'Language',
    categoryLabel: 'Creature Group',
    catAll: 'All Groups',
    catCarnivore: 'Carnivores',
    catHerbivore: 'Herbivores',
    catFlying: 'Flying Reptiles',
    catAquatic: 'Aquatic Reptiles',
    searchPlaceholder: 'Search English, Vietnamese, Chinese, or Latin...',
    searchAriaLabel: 'Search prehistoric creatures',
    eraAll: 'All Eras',
    eraTriassic: 'Triassic',
    eraJurassic: 'Jurassic',
    eraCretaceous: 'Cretaceous',
    sortLabel: 'Sort by',
    sortLengthDesc: 'Longest First',
    sortWeightDesc: 'Heaviest First',
    sortOldestFirst: 'Oldest Era First',
    sortNameAsc: 'Scientific Name A–Z',
    resultCountSuffix: 'specimens shown',
    emptyTitle: 'No matching specimens found',
    emptyDesc: 'Try a different search query or reset filters to view all four creature groups.',
    resetFilters: 'Reset Filters',
    viewSpecimenBtn: 'View Profile',
    feedBtn: 'Feed',
    compareAddBtn: 'Compare',
    compareActiveBtn: 'Selected',
    feedingHeading: 'Interactive Dinosaur Feeding Sanctuary',
    feedingLead:
      'Pick a prehistoric creature and food item (fresh meat, fish, or ferns), then click or drag anywhere in the enclosure to toss food along a physics arc!',
    feedingSelectCreature: 'Select Creature',
    feedingFoodLabel: 'Choose Food',
    feedingThrowBtn: 'Throw Food',
    feedingSatietyLabel: 'Satiety',
    feedingMealsLabel: 'Meals Fed',
    feedingHint: 'Click or drag inside the sanctuary canvas to aim and throw',
    foodMeat: 'Fresh Meat',
    foodFish: 'Prehistoric Fish',
    foodFern: 'Cretaceous Ferns',
    scaleSectionHeading: 'Body Scale Comparison',
    scaleSectionLead:
      'Compare estimated body length and mass of selected prehistoric species against a 1.75 m adult human.',
    humanRefLabel: 'Adult Human (1.75 m)',
    timelineSectionHeading: 'Mesozoic Stratigraphy Timeline',
    timelineSectionLead:
      'Chronological distribution across the Triassic, Jurassic, and Cretaceous periods.',
    modalClose: 'Close Profile',
    modalAccession: 'Accession No.',
    modalCategory: 'Creature Group',
    modalEra: 'Geological Era',
    modalClade: 'Taxonomic Clade',
    modalRegion: 'Fossil Provenance',
    modalDimensions: 'Dimensions & Mass',
    modalBiteForce: 'Estimated Bite Force',
    modalSpeed: 'Top Speed',
    modalMeaning: 'Name Etymology',
    modalStrategy: 'Feeding Behavior',
    modalKeyTrait: 'Key Anatomical Trait',
    footerNote: 'Theropoda Archive — Trilingual Paleontology Exhibition & Educational Reference.',
  },
};

// Re-export legacy aliases so existing test imports continue to work seamlessly if referenced
export type CarnivoreDinosaur = PrehistoricCreature;
export const CARNIVORES = CREATURES;
