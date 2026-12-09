// 英検1級で頻出のイディオム・句動詞。形式: 英語表現|熟|日本語
const RAW_IDIOM2 = `
bank on|熟|~を当てにする
barge in|熟|乱入する / 割り込む
bear out|熟|裏付ける
bog down|熟|行き詰まらせる
boil down to|熟|結局~ということになる
bring about|熟|引き起こす
brush off|熟|はねつける / 無視する
call off|熟|中止する
carry out|熟|実行する
cash in on|熟|~に便乗して利益を得る
chip in|熟|(金・手を)出し合う
come across|熟|偶然見つける / 出くわす
come by|熟|手に入れる
come down with|熟|(病気に)かかる
come to terms with|熟|~と折り合いをつける
cut back on|熟|~を削減する
die out|熟|絶滅する
dwell on|熟|~をくよくよ考える
fall through|熟|失敗に終わる
fend off|熟|撃退する
fizzle out|熟|しりすぼみに終わる
fall back on|熟|~に頼る
get across|熟|(考えを)伝える
get by|熟|何とかやっていく
get away with|熟|(悪事を)うまく逃れる
give in|熟|屈する
give rise to|熟|~を引き起こす
go along with|熟|~に賛成する / 従う
hold back|熟|抑える / 控える
hold off|熟|延期する / 寄せつけない
iron out|熟|(問題を)解決する
keep up with|熟|~に遅れずついていく
knuckle down|熟|本腰を入れる
lash out|熟|激しく非難する
lay off|熟|一時解雇する
leave out|熟|省く
live up to|熟|(期待に)応える
look into|熟|調査する
make up for|熟|埋め合わせる
make do with|熟|~で間に合わせる
mull over|熟|じっくり考える
opt for|熟|~を選ぶ
pass up|熟|(機会を)見送る
phase out|熟|段階的に廃止する
pick up on|熟|気づく
play down|熟|軽視する
pull off|熟|やってのける
pull through|熟|切り抜ける
rack up|熟|(得点・負債を)重ねる
rein in|熟|抑制する
rule out|熟|除外する
scale back|熟|縮小する
set back|熟|遅らせる / 後退させる
settle for|熟|~で妥協する
shed light on|熟|~を解明する
shy away from|熟|~を避ける
size up|熟|評価する / 見極める
slip up|熟|ミスをする
snap up|熟|飛びついて買う
stand for|熟|~を表す / 容認する
stand out|熟|目立つ
stand up to|熟|~に立ち向かう
step down|熟|辞任する
stem from|熟|~に由来する
step up|熟|強化する
swear by|熟|~を絶対的に信頼する
sweep away|熟|一掃する
take on|熟|引き受ける / 雇う
tap into|熟|~を活用する
tone down|熟|和らげる
touch on|熟|~に軽く触れる
track down|熟|追跡して見つける
usher in|熟|(新時代を)到来させる
wade through|熟|苦労して読み進む
walk out|熟|退席する / ストライキをする
weed out|熟|取り除く / ふるい落とす
wear off|熟|次第に消える
wind up|熟|結局~になる
write off|熟|見限る / 帳消しにする
at the drop of a hat|熟|すぐに / ためらいなく
bite the bullet|熟|歯を食いしばって耐える
break the ice|熟|場を和ませる
by the book|熟|規則どおりに
cut corners|熟|手を抜く
drive a hard bargain|熟|厳しい条件で交渉する
go the extra mile|熟|さらに努力する
hit the nail on the head|熟|的を射る
in a nutshell|熟|要するに
in the long run|熟|長い目で見れば
jump the gun|熟|先走る
keep tabs on|熟|~を監視する
let the cat out of the bag|熟|うっかり秘密を漏らす
on the fence|熟|どっちつかずで
once in a blue moon|熟|ごくまれに
play it by ear|熟|臨機応変にやる
pull strings|熟|コネを使う
read between the lines|熟|行間を読む
the last straw|熟|堪忍袋の緒を切らす最後の一撃
throw in the towel|熟|あきらめる
turn a blind eye to|熟|~を見て見ぬふりをする
under the weather|熟|体調がすぐれない
up in the air|熟|未定で
with flying colors|熟|見事に
in the nick of time|熟|間一髪で
at stake|熟|危機にさらされて
for the time being|熟|当分の間
on the verge of|熟|~の寸前で
in the wake of|熟|~の後を受けて / ~の余波で
by virtue of|熟|~のおかげで / ~の力によって
in lieu of|熟|~の代わりに
at odds with|熟|~と対立して
in tandem with|熟|~と連動して
at the expense of|熟|~を犠牲にして
in the face of|熟|~に直面して
`;
