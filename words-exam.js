// 英検1級 過去問PDF(2025年度第3回、2026年度第1回・第2回の一次試験 大問1)の語彙問題の選択肢から作成。
// 形式: 英語|品詞(動/名/形/副/熟)|日本語
const RAW_EXAM = `
backlog|名|(仕事・注文の)未処理分 / 滞留
upheaval|名|大変動 / 激変
outreach|名|地域支援活動 / 啓発活動
hindsight|名|後知恵 / 後から分かること
appease|動|なだめる / 譲歩して静める
expound|動|詳しく説明する
peddle|動|行商する / 売り歩く
rescind|動|(法律・決定を)撤回する
grime|名|こびりついた汚れ
ridge|名|尾根 / 隆起
glaze|名|うわぐすり / つや出し
niche|名|隙間市場・ニッチ / (壁などの)くぼみ / 適所
posterity|名|後世の人々
quarantine|名|隔離 / 検疫
tempest|名|大嵐
saturation|名|飽和
incursion|名|侵入 / 襲撃
grievance|名|不満 / 苦情
enigma|名|謎 / 不可解な人
query|名|質問 / 疑問
fastidious|形|気難しい / 細かいことにうるさい
exuberant|形|活気にあふれた
unassuming|形|控えめな
anonymous|形|匿名の
brusquely|副|ぶっきらぼうに
surreptitiously|副|こっそりと
cordially|副|心から / 親しみを込めて
ploddingly|副|とぼとぼと / 地道に
impasse|名|袋小路 / 打開できない状況
contempt|名|軽蔑
jeopardy|名|危険 / 危機
futility|名|無益 / むなしさ
plantation|名|大農園
socket|名|差し込み口 / (関節などの)受け口・眼窩
provision|名|備え / 規定 / (複数で)食料
venture|名|冒険的事業
percolate|動|染み込む / じわじわ広がる
contort|動|ゆがめる / ねじ曲げる
tarnish|動|曇らせる / (名声を)汚す
appraise|動|評価する / 鑑定する
buttress|動|補強する / 支持する
cajole|動|甘言で説得する
redeem|動|(名誉を)挽回する / 償う / (クーポンなどを)引き換える
gratify|動|満足させる / 喜ばせる
translucent|形|半透明の
fortuitous|形|偶然の / 思いがけず幸運な
inane|形|愚かな / 無意味な
pamper|動|甘やかす
scamper|動|ちょこちょこ走る
wrest|動|もぎ取る
peek|動|のぞき見する
belittle|動|見くびる / 小さく見せる
rotund|形|丸々と太った
malevolent|形|悪意のある
ascetic|形|禁欲的な
tacit|形|暗黙の
vertical|形|垂直の
intangible|形|無形の / 触れられない
squeamish|形|神経質な / 吐き気を催しやすい
enraptured|形|うっとりした
lanky|形|ひょろ長い
vivacious|形|快活な
mutinous|形|反乱を起こしそうな / 反逆的な
dilapidated|形|荒れ果てた
caustic|形|辛辣な / 腐食性の
ticklish|形|くすぐったがりの / 扱いにくい
subversive|形|体制転覆的な / 破壊的な
impromptu|形|即興の
repulse|動|撃退する / 不快にさせる
extol|動|褒めたたえる
conciliate|動|懐柔する / 和解させる
bungle|動|下手にやり損なう
consolidate|動|統合する / 固める
equivocate|動|あいまいな言い方をする
alleviate|動|軽減する
emanate|動|発散する / 放射される
mutter|動|つぶやく
bolster|動|補強する / 後押しする
lament|動|嘆く
spar|動|スパーリングする / 言い争う
defer|動|延期する / 従う
elucidate|動|解明する
solicit|動|懇願する / 募る
dissipate|動|消散する / (財産を)散財する
torment|名|苦痛 / 責め苦
busker|名|大道芸人 / 路上演奏家
vestige|名|名残 / 痕跡
envoy|名|使節 / 特使
stooge|名|手先 / 子分
extraterrestrial|名|地球外生命体
incumbent|名|現職者
pilgrim|名|巡礼者
inherent|形|本来備わっている / 生来の
eccentric|形|風変わりな / 常軌を逸した
auspicious|形|縁起のよい
ornate|形|華麗な / 装飾的な
pertinent|形|関連のある / 適切な
contrite|形|深く後悔した
dubious|形|疑わしい
lucrative|形|もうかる
obliterate|動|跡形もなく消す
concoct|動|でっち上げる / 調合する
acclimate|動|順応させる / 慣れる
deduce|動|演繹する / (結論を)導き出す
queasy|形|吐き気がする / 落ち着かない
staunch|形|忠実な / 筋金入りの
porous|形|多孔質の / 水を通しやすい
scruffy|形|みすぼらしい
ditch|名|溝
gist|名|要点
omen|名|前兆
loot|名|略奪品
sentiment|名|感情 / 意見
coup|名|クーデター / 大成功
dearth|名|欠乏
ward|名|病棟 / 区
entail|動|伴う / 必然的に含む
placate|動|(相手の怒りを)静める / 機嫌を取る
mull|動|熟考する
avert|動|避ける / 防ぐ
alacrity|名|敏速さ / 乗り気
prevarication|名|言い逃れ
convergence|名|収束 / 一点に集まること
nostalgia|名|郷愁
flout|動|(規則を)無視する
deify|動|神格化する
ferment|動|発酵させる
coax|動|なだめすかして~させる
pungent|形|(においが)刺激の強い
ambivalent|形|相反する感情を持つ
lustrous|形|光沢のある
boisterous|形|騒々しい
disheveled|形|乱れた / だらしない
incisive|形|鋭い / 的確な
suave|形|洗練された
perennial|形|絶えず繰り返される / 多年生の
clemency|名|寛大さ / 慈悲
solvency|名|支払い能力
tenure|名|在職期間 / 終身在職権
censure|名|非難
unruly|形|手に負えない
stolid|形|無感動な / 冷静な
lackluster|形|精彩を欠く
nebulous|形|漠然とした
brandish|動|振りかざす
subvert|動|(体制などを)覆す
procure|動|入手する
mangle|動|めちゃくちゃにする
destitute|形|極貧の
fervent|形|熱烈な
abusive|形|口汚い / 虐待的な
reticent|形|無口な / 遠慮がちな
irrevocable|形|取り消せない
inimical|形|敵意のある / 有害な
irascible|形|怒りっぽい
inestimable|形|計り知れない
animosity|名|敵意
capitulation|名|降伏
ingenuity|名|創意工夫の才
captivation|名|魅了
penchant|名|強い好み
congregation|名|(教会の)会衆 / 集合
precedent|名|前例
epitaph|名|墓碑銘
cluster|名|群れ / 集団
downfall|名|没落
rampage|名|大暴れ
pretext|名|口実
adjourn|動|休会する / 散会する
flounder|動|もがく / まごつく
recant|動|(前言を)撤回する
detonate|動|爆発する / 爆発させる
pasture|名|牧草地
sojourn|名|短期滞在
caricature|名|風刺画 / 戯画
foliage|名|(集合的に)葉
recklessly|副|無謀に
sheepishly|副|きまり悪そうに
eloquently|副|雄弁に
amiably|副|愛想よく
leverage|名|てこの作用 / 交渉上の強み
palate|名|味覚 / 口蓋
acrimony|名|辛辣さ / とげとげしさ
decorum|名|礼儀 / 作法
caucus|名|党員集会 / 幹部会議
substantiate|動|実証する
pigeonhole|動|分類する / レッテルを貼る
pulsate|動|脈打つ
trifling|形|取るに足りない / わずかな
sullen|形|不機嫌な
derelict|形|放置された / 職務怠慢の
enticing|形|魅力的な
reclusive|形|隠遁した
resplendent|形|きらびやかな
complacent|形|自己満足の
erratic|形|不規則な / 予測できない
valiant|形|勇敢な
defunct|形|機能していない / 消滅した
serene|形|穏やかな
despicable|形|卑劣な
obstinate|形|頑固な
insipid|形|風味のない / 面白みのない
expel|動|追い出す / 退学させる
catapult|動|急に押し上げる
modulate|動|調節する
mutilate|動|切断する / 損なう
constellation|名|星座
deluge|名|大洪水 / 殺到
tenet|名|(基本的な)信条 / 主義
combustion|名|燃焼
clatter|動|ガチャガチャ音を立てる
spurn|動|はねつける
hoard|動|買いだめする / 溜め込む
repudiate|動|拒絶する / 否認する
`;
