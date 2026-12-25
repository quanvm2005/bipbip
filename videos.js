// Danh sách video của Bíp Bíp.
// Mỗi dòng: mã YouTube | tên | số giây | v (nếu là video dọc)
// Thêm video: chép mã sau "watch?v=" trong link YouTube rồi thêm một dòng mới.
window.VIDEOS = {
xe: `
7CLltoGO9zA|Porsche 911 chạy mãi trên sa mạc|36000
0MZ-3VGnicI|Porsche 911 chạy mãi trong đêm Tokyo|36000
WrA9azc0-lU|Xe cứu hỏa siêu phàm|224
Sry-pW1XYJc|Porsche 911 chạy đêm không dừng|3605
eSpkeaZP_yQ|Người hùng dập lửa|1256
IbJ_WssrWXQ|Porsche GT3 RS chạy bên hoa anh đào|10796
EjlSxc0Mwbg|Xe cảnh sát đuổi bắt|176
cJnpE0rwTtg|Porsche 911 chạy lúc hoàng hôn|3600
ysoFlg5aZ-s|Xe công trình xây nhà kẹo|2220
k6tGMIKA9hc|Porsche GT3 RS chạy đêm mưa|7200
WiVRy3G1ZTA|Xe cảnh sát đi rửa xe|244
ag2OHo_sidc|Porsche 911 chạy bên bờ biển hồng|10800
v4j7Ds2qEfA|Tayo: Tập hợp xe cứu hỏa!|137
9sg5QwL0O4c|Lamborghini chạy mãi giữa hàng cọ|36000
SmzmW7Ns3Vw|Cứu hộ chiếc xe chở dầu|2559
fhFk4_7leVg|Ferrari chạy mãi lúc hoàng hôn|36033
cfoM4k7uWAI|Xe cứu hỏa đến giải cứu|1685
laWeTwpA8Uc|Porsche 911 drift trong hầm|915
CHda54rcxHY|Siêu xe tải Carl: Xe năng lượng mặt trời|1652
BgC1zYrUmVw|Porsche GT3 drift đèn neon|43200
AQaYQr2EWQ4|Siêu xe tải Carl: Xe khủng long|2236
MLjOfaDsENI|Porsche 911 và nhạc hoàng hôn|3697
UGoOJIKlLbM|Máy xúc, tháp cẩu, xe ben|3688
_ynoccQ-soc|Xe cổ chạy mãi đèn neon|36000
X31ueYLc3tE|Xe cảnh sát và xe tải|2084
HVf28fVK5Xk|Porsche GT3 RS chạy đường núi|108
Bng-hGbycg0|Tayo: Gặp các bạn của Tayo|2660
DZAdVY9kKbc|Porsche 911 GT3 đỏ trong rừng|57
GWzEM2nPjmg|Tayo: Sứ mệnh của Ace|2875
9j3mEUh7QV4|Porsche GT3 RS chạy đêm|133
LVCGwkE21cA|Tayo: Đội cứu hộ trái đất|3970
uFXox1thvQs|Flycam đuổi theo Porsche 911|60
OqyaOpCaGbo|Poli: Biệt đội xe cứu hộ|3438
c5LeLdbK_-A|Lái Porsche 911 qua Rừng Đen|490
tXQJnciYnSM|Poli: Giải cứu sa mạc|1538
iuhXwVNdz4w|Ngồi lái Porsche 911 dưới mưa|3742
8VNwSM4VZkU|Xe chở rác chăm chỉ|1284
uCV4QXCxrfU|Porsche GT3 RS đỏ|41
WkJw3Fno_A8|Gecko sửa xe buýt|1770
Vjd4NJaoxIs|Ferrari F40 chạy đêm|133
8rt5qXFQLBg|Gecko và xe tải quái vật|2533
4gkfYynak1o|Ferrari F40 chạy trên núi|127
LvUr9gRtfBo|Blaze và xe tải quái vật|1475
IEQkph1dmmo|LaFerrari chạy trên núi|155
Ujb_x3PvsyM|Cuộc đua xe tải quái vật|2063
5RYYt4gS7LA|Ferrari 812 ở dãy núi Dolomites|241
HYnXKF56-3g|Đua xe bìa các-tông|738
g-MX2u-DiMo|Lamborghini Revuelto xanh|110
Dx6tmgs8W_w|Tiệm rửa xe của Lia và ChaCha|1559
VNCnUpAmrCo|Lamborghini phun lửa trong đêm|519
7bgmSdXLoIU|Xe tải nhỏ Leo|2102
YAWt-gktZqM|Đua xe Lamborghini|265
W8kXOhNudcQ|Gogobus: Đội trưởng cảnh sát|6005
NMThdHhrLoM|Bugatti Chiron drift|111
PkkV1vLHUvQ|Bugatti Chiron chạy siêu nhanh|143
5-0BwZ1r6H4|Nissan GT-R ở Tokyo|250
B-BHskIaDuc|BMW M4 trong đêm mưa|204
x2fSiGotjjU|6 tiếng siêu xe|22839`,
dochoixe: `
23Tz4MLovkE|Vlad và Niki chơi xe Monster Truck|391
n8lC7T59eEs|Niki và thành phố Hot Wheels|332
sLmLhlIRz9U|Đường đua Hot Wheels có thác nước|226
A65YUhlkXwQ|Blippi: Bài hát máy xúc|199
lB7C4of8h1w|Xe trộn bê tông, xe cẩu, máy xúc|825
Bi-3HrxOCOI|Xe cẩu múc cát|482
q9xlaXoAIyg|Máy xúc điều khiển từ xa|911
mKhbq1rkCu4|Máy xúc thật làm việc|1504
_PZkXR_K9Pc|Máy xúc và xe ben ở công trường|1424
3KV7lEsgQYQ|Các chú máy xúc cùng làm việc|1026
PHGwHp86Y1o|Monster Jam: Xe quái vật bay nhảy|1118
bflhzGveiu4|Blippi: Xe Monster Truck|478
0xTyKc6LGdY|Blippi: Xe chở rác|795
fysFwSfdQzc|Blippi: Bài hát xe chở rác|290
ILQrr7uu0VI|Xe chở rác dọn thành phố|556
aY0RFfbDh1I|Vlad và Niki xây thành phố xe|459
xehyGXDHLts|Chris chơi xe Hot Wheels|412
FpFJv3LeXTs|Niki và các bộ đường đua|1479
pCS_8-YHbN4|Đường đua Hot Wheels trong phòng khách|2112
kUNzdh_iu0I|Xây thành phố Hot Wheels khổng lồ|1332
35fnvB2ILjQ|Mở hộp 20 siêu xe|1610
RAW-Xmo4gv8|Ô tô biến hình thành robot|623
m8NMauMZ3d0|40 xe đỏ biến hình|2178`,
avengers: `
cILXVO90DeI|Avengers đánh quân Chitauri|290
e2tZ-u9dWsk|Avengers tập hợp!|298
DV8kxIXZUgc|Hulk đập phá!|283
qaeHKoq_CLM|Iron Man mặc giáp|860
ooOSFvBa55w|Hulkbuster đấu Hulk|290
rgFjcUXyWW0|Ai nhấc được búa Thor?|131
GV9AEEIeHrQ|Trận chiến ở sân bay|463
VySv2xHVsBc|Spider-Man mặc giáp mới|81
oDUa1Bw-hok|Iron Man giáp nano|251
CCWEkf24Mew|Iron Man, Spider-Man và Doctor Strange|198
5v0ZA47ZL8Y|Captain America cầm búa Thor|187
zCzkhuW0SQ8|Thor đấu Hulk|189
GlKbCEJrJwY|Thor và Hulk ở đấu trường|278
Bj0GbEv3hHw|Captain America gặp Spider-Man|104
hU-VBdjqudI|Ant-Man khổng lồ|217
sfsMq3DWZHg|Hai Captain America đấu nhau|119
oTa63T0DeZE|Black Panther rượt đuổi ô tô|302
XqzPe--I9OE|Iron Man ở đường đua|314
Fg-FXVnp5KY|Đội quân giáp Iron Man|215
IYOrqTGXzGs|Hulk búng tay|316
BEPbXYzE5_Y|Baby Groot nhảy|43
jrCLoWlqWGU|Những cảnh hay của Groot|333
UTwKF7iqiPs|Groot khám phá|217
8akr6_oQTV4|Groot và người tuyết|254
el2Ta39jbow|Groot ăn kẹo|241
1-weD4HZ_UM|Các siêu anh hùng hợp sức|718
EL1F-rkSwas|Những cảnh hoành tráng nhất|749
NxLdl4ijrN0|Những cảnh phép thuật|762
U63QbnmTVLI|Những cảnh vui nhất|300
_vaC2DlxP3s|Lego Avengers ở sân bay|153
8eMv1yXgDS0|Avengers: Ngày Tận Thế|195
irVNGjRFZGk|Avengers: Doomsday, trailer tiếng Anh|146
Grd_L0JjeOk|Thor và Steve trong Doomsday|47`,
huss: `
ZlXLqKaS4C4|Ở thị trấn này... Huss Huss Huss|153|v
-Ydg2Tn8vrI|Ai cũng có khủng long, trừ tôi|69|v
pn2ZJ2H6E5U|Ô tô tự chọn chủ nhân|174|v
PPWB-VH9nyY|Huss Huss Huss bản gốc|18
gq79b1U0aew|Ô tô chạy bằng Huss|33|v
rKgWAd-epuQ|Càng Huss càng cao|60|v
k3tobJTa42o|Ai cười sẽ bay lên|118|v
IOr3HZhvGos|Ai vui quá là bay lên|140|v
u-v0bRLQ7to|Ăn rau là cao thêm|61|v
TtrTukZKLlw|Nấc cụt là kêu tiếng con vật|55|v
TNZCZ5re270|Ăn gì hóa nấy|64|v
nrkjc_9Y6uA|Ngủ ngáy, giấc mơ hiện lên trần nhà|63|v
jOzOCxB1sIw|Thú cưng biết nói|59|v
4PWcuoxt3K4|Ô tô chọn bạn|77|v
Hoba4sc_Mn4|Ai cũng là ô tô, trừ tôi|139|v
E0838wlclxA|Diều đứt dây là bay cả người|90|v
Yd4WLQzHi1g|Ai khóc là trời đổ mưa|65|v
IDpOcaPqZIE|Quần áo tự đi dạo|69|v
lDk5FOB_hr0|Đồ thất lạc mọc chân tay|139|v
heUFlhQJgpY|Tóc bố mẹ thành tổ chim|107|v
lt72zig-9UM|Ai giận tóc cũng bốc lửa|116|v
EJZMwucezdI|Mâm cơm bỏ chạy|103|v
zuscKK_s7j4|Bố bị gói thành hộp quà|116|v
YxOEvubgx8c|Bố hết pin|104|v
-12uwgODDDU|Mẹ nằm gọn trong túi áo|120|v
7HPPpKTlVuY|Gấp nhà vào vali|162|v
Qj2F3dEe5Z4|Ai cũng có robot làm hộ|113|v
9ry2GZMs5Bs|Cãi nhau là mây đen kéo tới|112|v
VwR_Bfta5-A|Nói dối là mũi phát nhạc|161|v
CAS8YYMNE6s|Nói dối là bay lên trời|35|v
baIHDwqn8vg|Được khen là bay lên|69|v
WfVwkbwN01w|Vì sao tôi tên là Tí?|129|v
7CnPB61pvi4|Ai ngáp to nhất được làm vua|96|v
BqFVMDTzKOM|Thị trấn trên bập bênh|137|v
MV6Ecri5jog|Cả làng sống trong ấm trà|78|v
8xgUvgD2ziM|Ai cũng nuôi chó mèo, trừ tôi|70|v
-vjIZomGlT0|Dùng phép thuật là hóa cóc|174|v
5aPIBQaPlec|Cuộc thi làm bánh to nhất|44|v
oPPjdsK-n0g|Mẹ thành người tuyết|114|v
vlOHhqqVeys|Người tuyết giống người nặn|57|v
ENPkOJwpOr0|Đèn Noel sáng khi cả nhà cười|64|v
gAnPunj7reQ|Chiếc tất đêm Noel|64|v
8Rd0Vr62ToY|Xe tuần lộc|113|v
UGqBNOgJANs|Tàu Giáng sinh khổng lồ|122|v
rzJX8BK_K6g|Tàu nhỏ chở đồ chơi về nhà|42|v
AiU4Kus200M|Đồ chơi sống dậy|56|v
K_Q9hXNoZK0|Cưỡi khủng long đi học|30|v
X5rk-UcGrmI|Ai cũng có khủng long, tôi có hamster|68|v
5Q6Ym-mHRXI|Ai cũng được bế, trừ tôi|35|v
yYNyMj59Omc|Hắt hơi là nảy lên trời|164|v
aSZAhXtVDJM|Huss là đầu to ra|56|v
yoR8gm0hfAg|Huss là bay lên|43|v
yaBVXbagk2A|Ai cũng khổng lồ, trừ tôi|26|v
lOOkZF-wsYI|Ai cũng là siêu anh hùng, trừ tôi|38|v
VV_ERC00SQk|Ai cũng đi lùi, trừ tôi|59|v
RHY90nm2Src|Con trai tôi tập bóng Huss Huss|84|v
n2RvQfTaQkw|Huss Huss 3D|27|v
sDHCNLbC0gU|Huss làm người tuyết sống dậy|37|v
MXXzBj8-Tt4|Người tuyết của tôi|28|v
Bq-1htrFmuc|Ông già Noel thích Huss|43|v
UMI6rof0S1s|Huss lớn lên khi tuyết rơi|24|v
wlq83Uxll00|Huss to quá, không vào được nhà|27|v
XaHmxgU_udU|Gói quà Noel|35|v`,
meo: `
ORxT5NqphR8|Cả nhà mèo làm bánh|96
MQmlsreGn6g|Mèo vàng nấu ăn|297
zBeVak5fD9o|Mèo con thích phô mai|952
UGVdrkd_H7U|Mèo ra vườn làm đồ nướng|484
hZpm-lUkWVs|Bài hát Capybara|120
lYHVmjANvtU|Nhảy như Capybara|124
s5cVxhGvhow|Cùng hát với Capybara|122
7O0Zw04oRek|Mèo vàng đi chợ nấu ăn|960
L2GQU3SR2oQ|Mèo đầu bếp|527
OVy2UlhNbbM|Mèo nấu mì ngày mưa|317
T_PQIrsap7E|Mèo nấu món Nhật|504
x09Qab1uJzI|Mèo Ginger và Tiny làm bánh mì|1561
QF5a2Cj8rVk|Em bé Leo và các con vật|1232
xlYsJHcO7cg|Mèo làm gà rán giòn|3622
K2g8NWgjziA|Mèo mẹ làm pizza Giáng sinh|3701`,
brainrot: `
l4hf3zKshNY|Em bé nhảy với Brainrot|149
AkOq7R6LN7o|Em bé bay cùng Brainrot|149
UaS3y2O02AI|Lego Brainrot tí hon|1604
pxhmFBJcVKA|Bộ Lego Brainrot|1736
C9vRU9wAY_E|Nặn đất sét Brainrot|820
upAI6thVbpo|Nặn Brainrot Giáng sinh|954
3j6c_DvkcKs|Vẽ em bé Tung Tung Sahur|503
_k1URe1n5ug|Vẽ Tung Tung Sahur cho bé|214
fTC5SplcXOg|Vẽ và tô màu Tung Tung|161
bzEaCJVgq2M|Cách vẽ Tung Tung Tung Sahur|179
oR1f7Nf0Amk|Vẽ Ballerina và Tung Tung|482
ffEHAIxk3Bc|Tô màu Brainrot|722
NsbRGrRugPU|Vẽ 15 bạn Brainrot|1835
L-NtHS2ruYA|Vẽ 16 bạn Brainrot|2095
4LFTTfewf94|Mở hộp đồ chơi Brainrot|417
me3t87wxhhc|Đố vui: Đoán tên Brainrot|483
mENeHtflM0U|Min Min thi vẽ Brainrot|2305
N12eUqnEG4w|Min Min vào thế giới Brainrot|625
yQLR2y9Mxt4|Tê Tê mua Lego Brainrot|873`,
dochoi: `
CUt0sAkI2oI|Diana, Roma và trứng khổng lồ|480
a99Bzj7QXfg|Vlad và Niki chơi đồ chơi|948
Rs2Gmq6vTLA|Xe trong quả trứng bất ngờ|1211
YRL-5ICmBes|Săn trứng khủng long|778
Nbhn0rckFwQ|Lắp ráp xe cứu hỏa|608
P_fyKyOrsWk|Tàu hỏa Lego Duplo|617
YLOWagaDHcc|Đoàn tàu Lego cỡ lớn|529
xpVVJ6V55cs|Bộ tàu Lego đầu tiên|901
pFG1UMM1PnI|Bé làm đầu bếp trưởng|875
wtv2A_gj-ds|Bộ đồ chơi nhà bếp|612
v8hukAf1BbU|Pizza, đùi gà, bánh bao đồ chơi|330
o-gu42qFjyM|Bộ đồ chơi nấu ăn|559
zRU9ark0Nfs|Làm kem bằng đất nặn|556
rIQbhRD3Mu4|Bữa sáng bằng đất nặn|628
ut3b--b_jUk|Làm mì bằng đất nặn|882
h1wdUlSSc-4|Nặn chú khủng long|441
JJKjqnYmN_k|Nặn con sâu, con bướm, con ốc|454
I-yuZrMLz40|Vlad và Niki xây nhà đồ chơi|863
lBGunmy_EGU|Robot Miniforce|2269
ykxPAIGSQ9Q|Robot Tobot|1785
yx-9i37ZePE|15 con vật biển đồ chơi|788
Wd_XT1gnuUE|Diana và Roma tổng hợp|2810
j8NM-lCX_-0|Những câu chuyện của Diana và Roma|740`,
hoathinh: `
eg4G6WinAIs|Paw Patrol: Công trình mùa đông|3480
1n5c7TMl4PU|Paw Patrol: Xe rừng rậm|3484
n-1AfJORpoM|Paw Patrol: Giải cứu trên biển|3486
UAaap9hetjY|Heo Peppa: Bữa trưa|3811
AXdIhYTn9f4|Heo Peppa: Trường mẫu giáo|3270
Inwe290YO0s|Heo Peppa: Khủng long đặc biệt|3542
vGVwM4G94Ec|Wolfoo: Pizza nào ngầu nhất|1254
iAgnpKN4QMU|Wolfoo: Tiệm pizza hai anh em|1314
5CEY-iZ28No|Chim cánh cụt Pororo|660
n3nLXh6IbjE|Pororo đi cắm trại|661
xwrFr0FuwGE|Pororo và cá mập|1182
zGDX4a9f8LQ|Masha và Gấu: Ngày hè|1126
yrg97TLabd4|Masha và Gấu: Học màu sắc|2700
e6OIbqJY_o8|Masha và Gấu: Những tập hay nhất|3878
-l-HZXD59vI|Doraemon: Khu phố trong mơ|1469
KPBgQdpbhBE|Doraemon: Máy móc thần kỳ|3999
dFWljnUE9ak|Doraemon: Ăn cơm cùng Doraemon|3272
t0Q2otsqC4I|Tom và Jerry|1298
3YHO81QWQmU|Tom và Jerry ở Singapore|1451
bshREZx6vdY|Bluey|2315
aP-qKaig84M|Bluey: Nhiều tập liền|6939
WwGYDA8RYZc|Cừu Shaun|7216
nmehyPSaUe4|Cừu Shaun và chú bò|7200
C4qHVWbbTGM|Ấu trùng tinh nghịch Larva|2068
GY_sujqyYn8|Larva mùa 1|10748
45QLb6M_6A0|Oggy đá bóng|2010
qgkG0H3K7L4|Oggy đến trường|1197`,
canhac: `
n8J5SDK2yAc|Cá mập con|99
bADpiLWn50A|Một con vịt|189
4P24LE0T_u4|Chú ếch con|156
C_nELcdB11A|Bánh xe của xe buýt|227
jO2vrSXVDo0|Con cò bé bé - Xuân Mai|273
nh-GFjnLM7w|Bài hát rửa xe|157
Fu7r3P85-zg|Một con vịt xòe ra hai cái cánh|202
i5AWmf4u0kQ|Hai con thằn lằn con|147
aV7Eww6Kmfk|Gà trống, mèo con và cún con|295
8tEoU14jW4I|Chú ếch con, Cái Bống|251
5sI15XqaHs0|Ba chú lợn con|206
KZBt73pgd10|Bài hát bữa trưa|203
SV8wxlDLu_A|Bánh xe buýt quay tròn|316
ex6qWpDpnIk|Mười bạn nhỏ trên giường|247
3-hUZly44qc|Chú vịt con, Con lợn éc|719
zh_PH_XmS4A|Chú vịt con lông vàng|2049
mhrGj4ZAuyY|Cá mập con: 1 tiếng nhạc vui|3599
GFZkZChMVU0|CoComelon: Những bánh xe buýt|3755
Swp3685cMR8|CoComelon: Đi bơi|3888
5TbBjT-_zaA|CoComelon: Gia đình ngón tay|3609`,
khunglong: `
hnOiPorOXyw|Khủng long bạo chúa T-Rex|103
4d_ShAEW_Qc|Nhà thám hiểm khủng long|231
lZHfyfpVkj4|Khủng long con|114
Ln5frvH-a_g|Mười chú khủng long nhỏ|244
rbsEaqvUjmY|Bài hát T-Rex tiếng Anh|111
p2nBq0ElBR4|Trường học khủng long con|2465
K1zH1b0bFt0|Bài hát khủng long|1718
lzw59F0zW_E|Ăn cơm cùng khủng long|1457
0LMZv3PkhO8|Phiêu lưu trong rừng rậm|1413
jV6PxZn-EXI|Ô tô và khủng long|2011
62SPR0EpnCA|Chú khủng long vui nhộn|1487
Htl5hvA3xL0|Nhạc khủng long cho bé|1807
nGzjbjk4gHc|Pororo và khủng long|3736
LIzZ_Arv52I|Khủng long con, khủng long lớn|3624
9UIN9mqkvQ8|23 bài hát khủng long|1819
x-yvMwGz5uo|Tuyển tập khủng long Pinkfong|6077`,
convat: `
tuvO4c6YmUI|Con vật và tiếng kêu|400
pyg2pqMYB2I|Con gì đây?|630
Jfw7ub0vjwI|Nông trại của bác MacDonald|183
CnuLAgOBCPk|Các con vật đi xe buýt|174
O-UZTbNvK34|Năm con vật nhảy múa|237
W9oS6rTKeA8|Các con vật trong sở thú|965
OE83tS6dxxk|Động vật dưới biển|581
4-eXcYtmzbk|Sở thú vui nhộn|495
EkHqBoBT9Yo|Các con vật con ở nông trại|183
5ypnUSo4XUI|Điệu nhảy trong rừng|160
cfdSD1PVHhY|Mèo con dễ thương|111
BIzY1yoiveA|100 con vật cho bé|897
xnpSUU0ZOH0|Sư tử, hổ, gấu, khỉ|869
h-ZBeJ_6xcI|Khám phá sở thú|1082
8fOU6KzUwHM|Tàu choo-choo và các con vật|2049
RYbyZDsyGM4|Bánh xe quay với các con vật|1818
JglDdu2MbkI|Các con vật cùng nhảy|2013
L9YTUZAOcEI|50 con vật cho bé|2516`,
tau: `
J27j35rXDJc|Tàu nhỏ Toot Toot chở hoa quả|181
XP5QfUXF_74|Thomas: Mùa thu của Diesel|667
rSItCz4_XaM|Máy bay trực thăng nhiều màu|176
6J_boBZIaXc|Máy bay bay cao|193
yaWPj0Y6Te8|Tàu hỏa Việt Nam chạy qua|498
jIewLzFQeL8|Đoàn tàu lăn bánh thật nhanh|214
ymDQjnhUwKk|Thomas: Những đầu máy sặc sỡ|599
OcE2hiJzWtA|Thomas: Terence và băng tuyết|568
8_MkK-gqFwk|Thomas: Người bạn cần cẩu mới|597
8emp0kJFZk4|Thomas: Con tàu chở động vật|599
MHnXlotFrUM|Thomas: Emily hòa giải|598
knW1TxXfnGA|Các loại tàu hỏa|510
JqTf2SeqaP0|Vlad và Niki sửa tàu hỏa|760
jvxnxfBuxoE|Tàu hỏa đồ chơi qua đường|407
IWXLor5Krqo|Tàu hơi nước đi giao hàng|1300
tinUTlsXKms|Bé ơi máy bay bay cao|231
NPVV-z-YOKI|Chuyến tàu Choo Choo|3059
a1YPVkBeGHM|Phi công Dodo cất cánh|2975
qWveJelZNUU|Siêu xe tải Carl: Máy bay phản lực|2549
5zHOD6gWwgM|Bé đi máy bay|2086
X1rUVnPL3ac|Xe lửa Bob|3639`,
hoc: `
yqsux6Y1D1M|Bài hát ABC tiếng Việt|366
UtUZpkxJezU|Màu gì đây?|373
F7Knymx-u_4|Đếm từ 1 đến 10|345
WrtY7jXfCnk|Vẽ xe ô tô|143
JPxBY8u0f14|Vẽ và tô màu xe cảnh sát|521
m9A4xXjTzLM|Vẽ và tô màu xe cứu hỏa|746
k9oD8vl0rCo|Tô màu ô tô|176
-fvetcHEva4|Vẽ máy xúc, máy ủi|778
gDb6MCGUShI|Học màu cùng Voi|180
fxwKTqt_tUg|Cùng đếm số|203
RFXrPwsV1kM|123 ta cùng đếm|347
N5aazRGzxfo|Bài hát bảng chữ cái|200
bdJClWSh7MM|Học chữ cái dễ nhớ|166
hzSa-dUKl5o|Bảng chữ cái tiếng Việt|485
FxX5pTGW2dQ|Nhạc ABC vui nhộn|475
4JzGMMX61ww|Tập đếm số cơ bản|503
IYH-W2ZK6kk|Đếm từ 1 đến 20|831
UJjvahyWW_4|Tô màu những chiếc xe|1199
4qu-G0JIuMo|Học màu qua những chiếc xe|1204
8hHFJyqz8Co|Mười chiếc xe xây dựng nhỏ|1834
GgRp9p6p8wE|Lia và ChaCha học màu|2190
n0rhgcNz8zU|Học màu cùng Hogi|1307
9jIJCxzvuTs|Học màu với nước ép|1953
PGYNVvav5oQ|Vẽ con gà|2158`,
noel: `
4YBGRGBj7_w|Jingle Bells|155
YF8FHAouvc0|Nhảy cùng Jingle Bells|192
S_CpT1d-kGU|CoComelon: Liên khúc Giáng sinh|194
u7xX4z1h0Ds|Gecko giải cứu Giáng sinh|912
R8L_YnVMpz4|Kiki mừng Giáng sinh|1216
Qn3z3jZfzFE|Nhạc Giáng sinh sôi động|1368
vNIWbLHr4Cs|Mèo mẹ nấu tiệc Giáng sinh|1317
jqMGqbFN_P4|Mở 4 quả trứng quà Giáng sinh|2414
-rZV3gzY4cg|Heo Peppa: Mua sắm Giáng sinh|3808
fbNAIvPdsdw|CoComelon: Trang hoàng nhà cửa|3572
qqwRkhwrJek|Một tiếng nhạc Giáng sinh|3655
tVWRR07676M|Bluey và cây đàn Giáng sinh|5086
sabKSj3tMe4|Bluey ngắm đèn Giáng sinh|4308
rOQkPy7v8n8|Bé chúc Tết mọi người|190
bAHY46yLwXc|Ngày Tết quê em|274
Gl9O7A2l6OA|Những bài hát về Tết|1006
uZJYkBlEgKo|Nhạc Tết thiếu nhi|2395`
};
