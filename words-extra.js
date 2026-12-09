// 英検1級で頻出の語(過去問傾向・1級対策の定番語彙をもとに追加)。形式: 英語|品詞(動/名/形/副/熟)|日本語
const RAW_EXTRA = `
abdicate|動|(王位を)退く / 退位する
abolish|動|廃止する
aggravate|動|悪化させる / いらだたせる
allude|動|ほのめかす
amass|動|蓄積する / 大量に集める
ameliorate|動|改善する
annihilate|動|全滅させる
assuage|動|和らげる
bequeath|動|遺贈する
berate|動|厳しく叱る
bestow|動|授ける
castigate|動|厳しく非難する
circumvent|動|回避する / 迂回する
coerce|動|強制する
condone|動|大目に見る
corroborate|動|裏付ける
curtail|動|削減する / 短縮する
debilitate|動|衰弱させる
decry|動|公然と非難する
delineate|動|輪郭を描く / 詳しく述べる
denounce|動|糾弾する
deplete|動|使い果たす / 枯渇させる
deride|動|あざ笑う
disparage|動|けなす / 軽んじる
dispel|動|(疑い・不安を)払いのける
disseminate|動|広める / 普及させる
divulge|動|(秘密を)漏らす
eradicate|動|根絶する
evade|動|(追及・義務などを)かわす / 逃れる
exonerate|動|無罪とする / 潔白を証明する
expedite|動|促進する / 迅速化する
extricate|動|(困難から)救い出す
fathom|動|(深く)理解する
foster|動|育成する / 助長する / 里子として育てる
galvanize|動|活気づける / 駆り立てる
hamper|動|妨げる
impede|動|(進行を)遅らせる / 阻む
implicate|動|関与を示す / 巻き込む
incite|動|扇動する
infringe|動|侵害する
inundate|動|水浸しにする / (要請などが)殺到して圧倒する(be inundated with)
instigate|動|引き起こす / そそのかす
lambaste|動|酷評する
meddle|動|干渉する
mollify|動|(怒り・不安を)和らげる
nurture|動|養育する / 育てる
obstruct|動|妨害する / ふさぐ
ostracize|動|仲間外れにする
perpetuate|動|永続させる
pervade|動|行き渡る / 充満する
plunder|動|略奪する
precipitate|動|急に引き起こす
preclude|動|(あらかじめ)不可能にする / 排除する
procrastinate|動|先延ばしにする
proliferate|動|急増する
quell|動|鎮圧する / 抑える
rebuke|動|厳しく叱責する
reconcile|動|和解させる / 調和させる
refute|動|反論する / 論破する
relinquish|動|手放す / 放棄する
reprimand|動|叱責する
squander|動|浪費する
stifle|動|抑え込む / 窒息させる
stipulate|動|(条件として)規定する
supplant|動|取って代わる
thwart|動|阻止する
transcend|動|超越する
usurp|動|(地位などを)奪う
vindicate|動|正しさを証明する / 疑いを晴らす
wane|動|次第に衰える
waver|動|ぐらつく / ためらう
whittle|動|少しずつ削る / 減らす
yearn|動|切望する
acumen|名|洞察力 / 鋭い感覚
adversity|名|逆境
affinity|名|親近感 / 類似性
altercation|名|口論
ambiguity|名|あいまいさ
anomaly|名|異常 / 変則
antidote|名|解毒剤 / 対抗策
apathy|名|無関心
aptitude|名|適性 / 素質
arsenal|名|兵器庫 / (手段の)蓄え
atrocity|名|残虐行為
bureaucracy|名|官僚制 / 官僚主義
calamity|名|大災害
camaraderie|名|仲間意識
clout|名|影響力
conundrum|名|難問 / 頭を悩ませる問題
cynicism|名|冷笑的な態度
debacle|名|大失敗 / 崩壊
discrepancy|名|食い違い
dogma|名|教義 / 独断
embargo|名|禁輸
euphemism|名|婉曲表現
facade|名|(建物の)正面 / 見せかけ
fallacy|名|誤った考え / 誤謬
fiasco|名|惨憺たる失敗 / 笑い物になる失敗
fervor|名|熱情
flair|名|才能 / 持ち前の勘
fugitive|名|逃亡者
gamut|名|全範囲
hegemony|名|覇権
hiatus|名|中断 / 空白期間
hurdle|名|障害 / 難関
hypocrisy|名|偽善
idiosyncrasy|名|特異性 / 癖
impetus|名|推進力 / 勢い
inception|名|開始 / 発端
indignation|名|憤慨
juncture|名|時点 / 重大な局面
lethargy|名|無気力 / 倦怠
loophole|名|抜け穴
malice|名|悪意
mandate|名|(民意による)権限 / 命令
melancholy|名|憂うつ
mogul|名|大物 / 実力者
moratorium|名|一時停止 / 猶予
nuance|名|微妙な違い
oblivion|名|忘却 / 無意識状態
oversight|名|見落とし / 監督
paradox|名|逆説 / 矛盾
perpetrator|名|加害者 / 犯人
pittance|名|わずかな金額
platitude|名|陳腐な決まり文句
plight|名|窮状
predicament|名|苦境
premise|名|前提
prerogative|名|特権
prestige|名|威信
propensity|名|傾向
prowess|名|優れた腕前
quandary|名|板挟み / 困惑
rapport|名|信頼関係
rationale|名|根本的な理由
rebuttal|名|反論
remorse|名|後悔 / 良心の呵責
repercussion|名|(悪い)影響 / 反動
retaliation|名|報復
rhetoric|名|修辞 / 美辞麗句
scrutiny|名|綿密な調査
solace|名|慰め
stalemate|名|膠着状態 / (チェスの)ステイルメイト
stigma|名|汚名 / 烙印
stipend|名|手当 / 奨学金
synopsis|名|あらすじ
taboo|名|タブー
tirade|名|長々しい非難
trepidation|名|不安 / 恐れ
turmoil|名|混乱
tycoon|名|大物実業家
utopia|名|理想郷
vendetta|名|根深い復讐 / 確執
vigilance|名|警戒
volatility|名|不安定さ / 変動性
whim|名|気まぐれ
windfall|名|思わぬ収入
zeal|名|熱意
abrasive|形|不快なほど荒々しい / 研磨性の
adamant|形|断固とした
affable|形|愛想のよい
apathetic|形|無関心な
arbitrary|形|恣意的な
arduous|形|骨の折れる
audacious|形|大胆な / 図々しい
austere|形|質素な / 厳格な
bland|形|(味が)薄い / 当たり障りのない
blatant|形|露骨な
bleak|形|暗い / 荒涼とした
candid|形|率直な
clandestine|形|秘密の
coherent|形|筋の通った
conspicuous|形|目立つ
contentious|形|議論を呼ぶ / 論争好きな
covert|形|ひそかな / 隠れた
culpable|形|非難されるべき
cursory|形|ざっとした / おざなりな
daunting|形|気がひるむような
deft|形|巧みな
discreet|形|目立たず慎重な / 分別のある
disparate|形|全く異なる
dormant|形|休眠中の / 潜在的な
elusive|形|とらえどころのない
eminent|形|著名な
endemic|形|(その地域に)特有の / 風土病の
ephemeral|形|つかの間の
erroneous|形|誤った
exemplary|形|模範的な
exorbitant|形|法外な
extravagant|形|ぜいたくな / 浪費的な
feasible|形|実現可能な
flamboyant|形|派手な / 華やかな
formidable|形|手ごわい / 恐るべき
frugal|形|倹約的な
futile|形|無駄な
gaudy|形|けばけばしい
gregarious|形|社交的な
grueling|形|過酷な
gullible|形|だまされやすい
haphazard|形|行き当たりばったりの
illicit|形|違法な / 不倫の
impartial|形|公平な / 偏りのない
impeccable|形|非の打ちどころのない
imminent|形|差し迫った
impervious|形|影響されない / 通さない
inadvertent|形|不注意による
incessant|形|絶え間ない
indigenous|形|土着の / 固有の
indispensable|形|不可欠な
infamous|形|悪名高い
innate|形|生まれつきの
insatiable|形|飽くことを知らない
intrepid|形|恐れを知らない
jaded|形|飽き飽きした
jovial|形|陽気な
lavish|形|豪華な / 惜しみない
lenient|形|寛大な
lethal|形|致死の
lucid|形|明快な / 意識がはっきりした
lukewarm|形|生ぬるい / 熱意のない
meager|形|乏しい
meticulous|形|細心の
mundane|形|ありふれた / 世俗的な
naive|形|世間知らずの
notorious|形|悪名高い
oblivious|形|気づかない
ominous|形|不吉な / 悪い予感がする
opulent|形|ぜいたくで華麗な / 富裕な
ostensible|形|表向きの
overt|形|公然の
parsimonious|形|けちな
pervasive|形|広く行き渡った
placid|形|平穏な / 波風の立たない
plausible|形|もっともらしい
poignant|形|胸を打つ / 痛切な
pompous|形|もったいぶった
potent|形|強力な
precarious|形|不安定な / 危うい
prodigious|形|驚異的な / 莫大な
prolific|形|多作の / 多産の
prudent|形|慎重な / 賢明な
quaint|形|古風で趣のある
rampant|形|(悪いことが)蔓延した
recalcitrant|形|言うことを聞かない / 強情な
redundant|形|余剰の / 不要な
rife|形|(悪いことが)はびこった
robust|形|頑丈な / 力強い
rudimentary|形|初歩的な
sanguine|形|楽観的な
scant|形|不十分な / ごくわずかな
scrupulous|形|良心的な / 誠実で几帳面な
sedentary|形|座りがちな
sinister|形|邪悪な / 不気味な
sluggish|形|不活発な
solemn|形|厳粛な
sporadic|形|散発的な
spurious|形|偽の / もっともらしいが誤った
stagnant|形|停滞した
stringent|形|厳しい
succinct|形|簡潔な
sumptuous|形|(費用がかかった)豪勢な
superfluous|形|余分な / 不必要な
tangible|形|具体的な / 触れられる
tenacious|形|粘り強い
tenuous|形|薄弱な / 根拠の乏しい
trivial|形|ささいな / 重要でない
ubiquitous|形|至る所にある
unanimous|形|満場一致の
unscrupulous|形|不道徳な / 悪徳の
vehement|形|激しい / 猛烈な
verbose|形|冗長な / 言葉数の多い
versatile|形|多才な / 用途の広い
viable|形|実行可能な / 生存可能な
vigilant|形|警戒を怠らない
vindictive|形|執念深い / 復讐心の強い
volatile|形|(情勢・性格が)変わりやすい / 揮発性の
whimsical|形|気まぐれな / 奇抜な
wily|形|ずる賢い
wistful|形|物悲しげな / 名残惜しそうな
zealous|形|熱心な
inadvertently|副|うっかり
ostensibly|副|表向きは
invariably|副|常に / 例外なく
ardently|副|熱烈に
vehemently|副|激しく
concurrently|副|同時に
steadfastly|副|断固として
hastily|副|急いで / 軽率に
meticulously|副|細心の注意を払って
profoundly|副|深く / 非常に
tentatively|副|暫定的に / 試験的に
stealthily|副|忍び足で / 気づかれないように
reluctantly|副|しぶしぶ
adamantly|副|頑として / 一歩も譲らずに
`;
