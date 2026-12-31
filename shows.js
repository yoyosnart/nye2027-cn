const lineup = "https://www.thepaper.cn/newsDetail_forward_34823824";
const biliList = "https://hz.bendibao.com/jieri/20261230/174453.shtm";
const yt = id => "https://www.youtube.com/watch?v=" + id;
const holoSource="https://hololive.hololivepro.com/schedule";
const krChannel = ([station,title,time,youtube,sub,guests])=>({
 station,title,time,youtube,sub,guests:guests||title,event:sub,ref:yt(youtube),kr:true
});
const korea=[
 ["KBS Kpop","2027 LIGHT NOW","22:00","7Sly_RPEJHU","STAYC、KISS OF LIFE、SF9、權恩妃","MC 李燦元、池睿恩｜STAYC、KISS OF LIFE、SF9、權恩妃、NouerA、WE DEM BOYZ、李昇基、Bada、孫泰鎮、全宥真｜首爾明洞廣場跨年特番（KBS 1TV 同步）"],
 ["企鵝妹 Jinnytty","YT 跨年活動","21:00","Ty50dVSgR_Q","企鵝妹 2027 跨年直播","企鵝妹 Jinnytty（柳允進）｜2027 YouTube 跨年活動直播"],
 ["首爾市政府","光化門 · QWER","20:00","B1h2q4gIJS8","QWER、崔載林 · 首爾光之祭跨年","QWER、崔載林（최재림）｜2026 首爾光之祭光化門跨年倒數演出"],
 ["海邊跨年 LIVE","三陟 · Ailee / 高耀太","19:35","VDdK8_VLEwI","Ailee、高耀太 · 煙火無人機秀","Ailee（에일리）、高耀太（Koyote / 코요태）｜2027 三陟海邊跨年演唱會"],
 ["釜山廣安里","2027 釜山跨年","20:40","UmW2KdsN6bo","AtHeart、Kassy、金朝漢、Azzy","AtHeart（앳하트）、Kassy（케이시）、金朝漢（김조한）、Azzy｜廣安里海邊跨年演唱會與無人機秀"],
 ["首爾市政府","DDP · 張基河煙火","20:20","yRyYbJipSfQ","張基河演出 · 東大門午夜煙火","張基河（장기하）｜2026 首爾光之祭 DDP 跨年演出與煙火秀"],
 ["首爾市政府","普信閣除夕敲鐘","20:10","iRVuCQgnMi4","首爾除夕 33 聲敲鐘與慶典舞台","首爾普信閣 2026 除夕敲鐘儀式「모두의 빛」暨慶典表演"]
].map(krChannel);
korea.forEach(s=>{if(s.youtube!=="Ty50dVSgR_Q")s.endOffset=-30});
korea.find(s=>s.youtube==="7Sly_RPEJHU").note="KBS 1TV 跨年特別生放送（韓國 23:00 開播），明洞廣場戶外舞台＋倒數煙火。";
korea.find(s=>s.youtube==="VDdK8_VLEwI").slots=[
 ["19:35","三陟海邊跨年舞台","暖場與現場樂團演出"],
 ["21:30","高耀太 Koyote","預估登台時段（韓國 22:30）"],
 ["22:00","Ailee","預估登台時段（韓國 23:00）"],
 ["23:00","韓國跨年倒數","無人機與海邊煙火秀"]
];
const jpChannel = ([station,title,time,youtube,sub,guests])=>({
 station,title,time,youtube,sub,guests:guests||title,event:sub,ref:yt(youtube),jp:true
});
const vtubers=[
 ["hololive","年末超特番","14:30","1hEmuJOxNTI","21:30 倒數演唱會","hololive production"],
 ["hololive","三期生跨年","16:32","VBnggasAqBY","兔田佩克拉、寶鐘瑪琳等","兎田ぺこら Pekora、不知火フレア、白銀ノエル、宝鐘マリン"],
 ["hololive","AR 攝影棚","15:59","WrdbAriAPps","官方連線 · 同步視聽"],
 ["彩虹社","學院 24 時","19:00","HBLuL8XS-8U","NIJISANJI 年末體育祭","にじさんじ NIJISANJI"],
 ["hololive","大空昴","17:07","s9A381JC2Zw","年末特番同步視聽","大空スバル Subaru"],
 ["hololive ID","Ollie","20:30","wbSkJRAIL78","年末特番與演唱會陪看","Kureiji Ollie"],
 ["ReGLOSS","音乃瀨奏","21:00","iDq7dM5INic","演唱會同步視聽","音乃瀬奏 Kanade"],
 ["FLOW GLOW","水宮樞","21:00","GU3JfKFs9JU","聊天與演唱會陪看","水宮枢 Su"],
 ["hololive ID","Vestia Zeta","21:00","JmLQzGoZAPs","年末特番與演唱會陪看"],
 ["hololive EN","IRyS × Bae","21:10","xq4DrqxVpXM","線下聚會 · 同步視聽","IRyS、Hakos Baelz"],
 ["hololive","博衣小夜璃","21:20","9h1tBRC2sCY","年度回顧與演唱會轉播","博衣こより Koyori"],
 ["hololive","雪花菈米","22:30","vWvTw3A_yeU","一起倒數迎接 2027","雪花ラミィ Lamy"],
 ["hololive","戌神沁音","22:30","ZAJ7U8FLYPc","新年倒數直播","戌神ころね Korone"]
].map(jpChannel);
vtubers[0].ref=holoSource;
const japan=[
 ["偶像聯演","HEROINES","17:00","1D6qmm3ITWw","COUNTDOWN 26/27 · 東京"],
 ["NICO 聯播","YOSHIKI","17:30","Wk3MRdY4pRs","除夕特番 · 日語公開版"],
 ["NICO NEWS","冬季 Comiket",null,"Mda3WRQaRhU","三日會場影像回顧 · 至 23:00","ニコニコニュース文化部"],
 ["網路歌手","澄 / sumi","21:00","t3VhXp3Z6bg","年越しカウントダウン"],
 ["STPR","すにすて","22:00","UXao-zTmqb0","SneakerStep 真人跨年特番"],
 ["team KSC","REINA ＆ SUZUKO","22:00","ICcArOtcapM","雙人跨年倒數"],
 ["聲優歌手","茅原實里","22:45","ZTF51NytTBE","跨年倒數生放送","茅原実里 Minori Chihara"],
 ["音樂聯演","I LOVE YOU","22:50","r7kNl6YWWa4","I LOVE YOU COUNTDOWN"]
].map(jpChannel);
japan[1].ref="https://jp.yoshiki.net/info/9095/";
japan[2].startUnknown=true;
japan[2].endOffset=-60;

// Time is the advertised start of the programme. Network-specific exceptions are separate.
const shows = [
  {station:"Bilibili", title:"最美的夜", time:"19:30", endOffset:0, room:21738461, partialSlots:true,
   sub:"五月天阿信、陶喆、周深", event:"2026 最美的夜 · bilibili 跨年晚會",
   guests:"五月天阿信、陶喆、周深、蔡琴、張震嶽、韋禮安、洛天依、譚晶、黃霄雲、張新成、希林娜依·高、王錚亮、鞠婧禕、金志文、筷子兄弟、艾熱AIR、寶石Gem、沙一汀EL、方錦龍、Kelly Clarkson、Imagine Dragons、Jason Mraz",
   note:"19:30–20:35 依 B 站實播單品順序對齊時間軸；其餘為官方全拼完整節目單，順序以直播為準。", ref:biliList,

   slots:[
     ["19:30","方錦龍、黃霄雲、譚晶、韋禮安、張新成等","優雅，實在是優雅（創意音樂開場秀 · 06:38）"],
     ["19:38","黃霄雲 × 飛天小女警","Who's Got the Power（飛天小女警特別舞台 · 04:40）"],
     ["19:44","舞蹈家 DANCEHOME","這次一定！（創意鬼畜舞蹈秀 · 04:53）"],
     ["19:50","六代鎧甲勇士集結","鎧甲召喚！星夜初臨？（06:45）"],
     ["19:58","譚晶","Run！（04:10）"],
     ["20:03","洛天依等","三分拙勁 一身奇招（05:12）"],
     ["20:09","絳州鼓樂 × 貓和老鼠","老鼠娶親（《貓和老鼠》特別版 · 06:20）"],
     ["20:16","Chevy × 于梓貝","______，啟動！（03:40）"],
     ["20:21","張震嶽","跟著感覺走、思念是一種病（08:38）"],
     ["20:31","張新成 × 喜羊羊與灰太狼","我一定會回來的！（別看我只是一隻羊等）"],
     ["20:38","後續節目進行中","官方未預先公開順序 · 點「節目單」看全部 39 組"]
   ],
   acts:[
     ["五月天阿信","翻過2026，見信如面（盛夏光年、我心中尚未崩壞的地方、倔強、乾杯、笑忘歌）"],
     ["周深","如約"],
     ["周深、全體觀眾","Satisfied"],
     ["周深","YiLiLi! 一起乾杯！（孤獨的牧羊人）"],
     ["陶喆","Angel"],
     ["陶喆","Run Away"],
     ["蔡琴","人生舞台（讀你 · 青春封箱舞台）"],
     ["韋禮安","如果可以（告白版）"],
     ["鞠婧禕","花"],
     ["金志文","自娛自樂"],
     ["艾熱AIR、寶石Gem、沙一汀EL、希林娜依·高、顏安","兒時·遠方·故鄉（中場秀：江湖青紅、平凡之路、千里萬里）"],
     ["黃霄雲","定玄（《鳴潮》合作節目）"],
     ["希林娜依·高","Life Will Change（《女神異聞錄》30週年合作節目）"],
     ["方錦龍、劉迦、二十四伎樂等","歸（《燕雲十六聲》合作節目）"],
     ["方錦龍、郭雅志、劉迦、趙兆等","水滸（非遺融合音樂表演秀）"],
     ["華宵一、浙江歌舞劇院等","千年初醒（舞劇《詠春》選段）"],
     ["王錚亮","旅人（《凡人修仙傳》動畫紀念曲）"],
     ["王錚亮、舞蹈家 DANCEHOME","這屆凡人太難帶了（創意舞蹈唱演秀）"],
     ["筷子兄弟（肖央、王太利）","遊戲怎麼會和誰玩都一樣呢？（雙人小遊戲創意秀）"],
     ["Loger陳樂一、趙兆、交響樂團","全體都有，南門集合！（《仙境傳說3》合作節目）"],
     ["趙兆、ZZ Music 跨界交響大樂團","復仇者聯盟英雄再集結（系列電影主題音樂秀）"],
     ["上海迪士尼度假區","迪士尼派對夜（好朋友專列駛向 2027）"],
     ["Kelly Clarkson","Because of You"],
     ["Kelly Clarkson","Stronger (What Doesn't Kill You)"],
     ["Imagine Dragons","Believer"],
     ["Imagine Dragons","Enemy"],
     ["Imagine Dragons","Shots"],
     ["Jason Mraz","93 Million Miles、I'm Yours"],
     ["CORSAK胡夢周、孟慧圓、沙一汀EL、雙笙、徐子未、顏安等","永遠都會在"]
   ]},
  {station:"北京衛視", title:"跨年超創之夜", time:"19:30", youtube:"JQ_NsjAxuiM",
   event:"踏上新征程 · 2027 北京衛視跨年超創之夜",sub:"竇靖童、周深、胡彥斌",
   guests:"竇靖童、周深、胡彥斌、梁博、楊坤、劉宇、劉忻、水木年華、胡兵、王凱、許飛、蒲熠星、蔣敦豪、何浩楠"},
  {station:"江蘇衛視", title:"更好 2027", time:"19:45",tv:"19:30",youtube:"9BKa_FgV80Q",
   event:"更好 2027 · 江蘇衛視跨年演唱會",sub:"周華健、莫文蔚、周深",
   guests:"周華健、莫文蔚、周深、任賢齊、王俊凱、李宇春、單依純、薛之謙、黃子弘凡、劉宇寧、張碧晨、李佳薇、徐明浩、侯明昊",
   },
  {station:"央視 CCTV", title:"啟航 2027", time:"20:00", youtube:"aiulafIyiOY",
   event:"啟航 2027 · 中央廣播電視總台跨年晚會",sub:"易烊千璽、劉詩詩、周深",
   guests:"易烊千璽、劉詩詩、周深、白鹿、成毅、王鶴棣、譚松韻、劉雨昕、郁可唯、許嵩、周傳雄、周筆暢、單依純、毛曉彤、于適",
   },
  {station:"羅輯思維", title:"時間的朋友", time:"20:30", youtube:"CKQ5szYsA0w",
   event:"羅振宇 2027 跨年演講 · 深圳衛視同步播出",sub:"羅振宇談「中國縱深」",
   guests:"羅振宇",ref:"https://weibo.com/2/detail/5381972067093031"},
];

// UTC+8 event times and official broadcast links, based on the reference remote.
const world = [
 ["雪梨","第一輪煙火","18:00","澳洲 ABC","mz-QvjKEcxs"],
 ["雪梨","午夜煙火","21:00","澳洲 ABC","AqN4OWOlQkA"],
 ["首爾","東大門煙火","23:00","首爾市政府","yRyYbJipSfQ"],
 ["香港","維港煙火","00:00","香港旅遊發展局","9ZmGmObEO5g"],
 ["新加坡","濱海灣煙火","00:00","Marina Bay","g092OWItdyI"],
 ["曼谷","跨年煙火","01:00","ICONSIAM","gb88OJ8A-IM"],
 ["杜拜","哈里發塔煙火","04:00","Emaar Dubai","e9eUa-Ab06Q"],
 ["倫敦","泰晤士河煙火","08:00","BBC","M-HzzLqE8O0"],
 ["紐約","水晶球降落","13:00","Times Square NYC","ndBNcbSdlQk"]
].map(([title,event,time,sub,youtube])=>({title,event,time,sub,youtube,station:event,world:true,ref:yt(youtube)}));

// The published running orders do not specify individual act times.
// Use the number of songs per block as a weight, including changeovers.
function order(s, ref, list, endMinute=0){
 s.ref=ref;
 s.estimate=true;
 s.endOffset=endMinute;
 s.acts=list.trim().split("\n").map(line=>line.split("|"));
}
order(shows[1],"https://www.sina.cn/news/detail/5382141535066097.html",`
胡彥斌|Fun Run、愛我的就拍拍手
王赫野|找自己
城市開場秀|北京·開秀
維妮娜|Born Brave 生而無畏
周深|生如歌
劉宇|雪落下的聲音
胡彥斌|對歌點
許飛|我要的飛翔
秦昊|不說再見
鹿先森樂隊|春風十里
水木年華|一生有你
許飛、秦昊等|平凡之路
許飛|到哪兒了
楊坤、王琳凱|生命像塊石頭
鹿先森樂隊|我想當風
王琳凱|擁抱吧北京
楊坤|酒醉的探戈
王赫野|Rain to Fire
周深|Enough
ONER|D200
喻言|遙望1999
劉忻|北京北京
蔣敦豪|她
小柯、喻言等|等你愛我
竇靖童|鐘鼓樓、煙花
梁博|日落大道、精氣神、出現又離開
高瑞璇|時空的花朵
何浩楠|別想那麼多
燕智星、蔣敦豪|你曾是少年
水木年華|在他鄉
蘭天奇等|關於明天
張鈺琪|噢！乖
ZaZaZsu|螞蟻螞蟻
遺忘俱樂部|Don't Break My Heart
ONER|黃金精神 Yellow
張英席、平安、金聖權|Rising in Beijing
李允兒等|四條胡同
小阿七、鄧恩熙|從前說
敬紫琦|晚安北京城
高瑞璇、王凱|新北京`);
order(shows[2],"https://www.sina.cn/news/detail/5382124069719843.html",`
R.E.D、A2O MAY|Voltage Shock、武斷、美麗新世界
王俊凱|疑疑疑、Badi Badi
周深|Edge of the Knife
張碧晨|不要忘記我愛你、光的方向、生鏽
周華健|寂寞的眼、親親我的寶貝
周華健、蔣敦豪|沿途有你、若不是因為你
劉宇寧|無明宙、她
薛之謙|天外來物、我的雅典娜
王俊凱|那項夏天
莫文蔚|一生所愛、如果沒有你、這世界那麼多人
顏人中|慢慢
顏人中、陸雨萱|夏夜最後的煙火
周深|萬物錄
姚曉棠、喻言|Training Season
魏晨|無夢鎮、讓我為你唱首歌
希林娜依·高|Ghost、BONBON GIRLS
任賢齊|對面的女孩看過來、我是一隻魚
任賢齊、劉宇寧|心太軟
黃子弘凡|除了快樂禁止入內、卡路里
薛之謙|還是要幸福
單依純|純妹妹、本來就不可能、管好我自己、愁啊，福了
黃子弘凡|4EVER or Never
李佳薇、黃子弘凡|我不難過
侯明昊|今晚就睡在野火旁、慢半拍
任賢齊|更好的自己
李佳薇、侯明昊|甲乙丙丁
周深|大夢歸
徐明浩|Star Crossing Night、8DM、girlsnboys
李宇春|燃燒、冬季來的女人、下個路口見、向野
希林娜依·高、盛梅、蔣敦豪|是我，也是我們`,5);
order(shows[3],"https://www.sina.cn/news/detail/5382253068944337.html",`
R.E.D、奔赴少年|快樂舞曲
蔣敦豪、鷺卓等|向陽而聲
黃子弘凡|萬物在唱歌
孫楠|給所有朋友們的歌
劉詩詩|人間「瓷」話
易烊千璽|新年「新」願
井朧|長路當歌
姚曉棠|丹霞
李昀銳|小城謠
陳妍希、唐藝昕等|愛的魔法、地球最可愛
陸虎、張彬彬|渡千關
成毅|赴星海
王櫟鑫、翟子路|整個宇宙將為你閃爍
毛曉彤、劉宇|信自己
周傳雄|花香
于文文、王琳凱|旗開得勝
李若彤等|元氣好食光
王鶴棣|情非得已
段駿、應俊俊等|割豬草
劉雨昕、何芸希等|大山的小孩
娜扎、周雨彤|一畝晚田
黃齡、王琳野等|過海、永遠不回頭
單依純|最難得
銀河快遞|越過時間的海
白舉綱、林墨等|閃耀
沙一汀、卓沅|此刻當燃
徐夢潔、何與|我的田野開滿花
李雲霄|春澗
孟子義|最炫民族風
管樂、孫天宇|向光奔跑
烏蘭圖雅|跟我一起搖擺
張馨予、陸柯燃|天涯客
段興華、戴羽彤|爾連手
AI 歌手暖暖|半壺紗
王曉晨等|浣花請長纓
許文楓、符龍飛等|熱愛很簡單
蘇醒、理想人聲|人兒啊，莫忙
尚雯婕、尤長靖等|很高興遇見你
張遠、烏英嘎等|雁過天邊
海來阿木|心頭草
佟大為等|只做我的小孩、你會永遠愛我、大手拉小手
王錚亮、徐子堯|奔赴
青年官兵代表|青春戰位
宋軼、張哲華|所有美好奔你而來
彭昱暢、周也、陳建斌等|乾杯、天下第一好、時光慢慢
關曉彤、陳飛宇、白鹿等|目及之處、我要找到你、卡農
喻言、姚琛|你要跳舞嗎
苗圃、張英席|是的我們跳著舞
郁可唯|三百六十五里路
石倚潔、趙珈婧芸|望月
王祖藍、周筆暢等|獅子山下、萬水千山總是情、花開有聲、真的愛你
歐陽娜娜、顏人中等|青青河邊草、情深深雨濛濛
王凱沐、劉蕭旭等|卡拉永遠 OK
許嵩|一見如故
譚松韻、任重、蔣欣|花開滿籬院、最近的你是我最近的愛
閻鶴祥、易大千|熱乎乎的日子
甄子丹、范十三|真英雄
吳碧霞|樂鳴東方
周深|鄉音萬里
王凱、李允兒|聽見世界聽見你
曹駿、阿如那|第一天
于適|一瞬間
筷子兄弟|每天都有好消息
AI 短片|非遺山河圖
金聖權、張月等|我的機器人「搭子」
葉一茜、扎西頓珠|時間的風
閆澤歡、焦邁奇等|小城夏天、風吹麥浪、我期待的不是雪、春暖花開
希林娜依·高等|絲路共此時
段奧娟|當世界年紀小
毛華鋒、歡子等|你好 2027
代斯、夏之光、姜潮、孫怡|新年主打歌
褚海辰、耿婕妤等|許你所願`,8);
vtubers[0].slots=[
 ["14:30","年末超特番","ゆくホロくるホロ"],
 ["21:30","倒數演唱會","hololive COUNTDOWN LIVE"],
 ["23:30","新年特番","ゆくホロくるホロ 後半場"]
];
vtubers[0].endOffset=130;
vtubers[0].ref="https://hololive.hololivepro.com/news/20261120-02-87/";

const taitung = {
 station:"台東跨年", title:"東漂去旅行", time:"17:30", endOffset:60, youtube:"tE_Ggfhwon0",
 sub:"圭賢、徐佳瑩、蔡健雅、告五人",
 event:"2027 台東跨年晚會 · 東漂去旅行（台東海濱公園）",
 guests:"SUPER JUNIOR 圭賢、徐佳瑩、蔡健雅、彭佳慧、韋禮安、告五人、滅火器、SAYA 張惠春、DJ Ken Lin",
 note:"17:30–01:00 台東市國際地標（海濱公園）現場直播，含午夜煙火秀。",
 ref:yt("tE_Ggfhwon0")
};

const nhk = {
 station:"NHK 紅白", title:"第77回紅白歌合戰", time:"18:20", endOffset:-75,
 url:"https://www.qie.tv/10208625", provider:"企鵝直播", jp:true,
 sub:"Mrs. GREEN APPLE、MISIA、YOASOBI、Ado",
 event:"第77回 NHK 紅白歌合戰 · 企鵝直播間 10208625",
 guests:"主持：堺雅人、二宮和也、芦田愛菜｜Mrs. GREEN APPLE、MISIA、YOASOBI、Ado、Vaundy、L'Arc-en-Ciel、ILLIT、サカナクション、稻葉浩志、中島みゆき、福山雅治、乃木坂46、AKB48、SixTONES、King & Prince、FRUITS ZIPPER、CUTIE STREET、Aぇ! group、ちいかわ特別企劃",
 note:"日本時間 19:20–23:45（台灣 18:20–22:45）。點選播放器右下角「网页全屏」即可滿版觀看（因瀏覽器跨域限制無法自動代點與解除靜音）。",
 ref:"https://www.qie.tv/10208625",
 slots:[
  ["18:20","紅白前半場","開場組曲、Aぇ! group、CUTIE STREET、FRUITS ZIPPER、ちいかわ特別企劃等"],
  ["19:55","NHK 新聞插播","台灣 19:55–20:00（日本 20:55–21:00）"],
  ["20:00","紅白後半場","EBiDAN、ILLIT、L'Arc-en-Ciel、Ado、Vaundy、YOASOBI、稻葉浩志、中島みゆき、MISIA、Mrs. GREEN APPLE（大壓軸）"]
 ]
};

const sections = [
 {id:"main", title:"熱門跨年主舞台（台／中／日／韓）", items:[
  shows[0],
  taitung,
  nhk,
  korea.find(s=>s.youtube==="Ty50dVSgR_Q"),
  korea.find(s=>s.youtube==="7Sly_RPEJHU"),
  korea.find(s=>s.youtube==="B1h2q4gIJS8"),
  korea.find(s=>s.youtube==="VDdK8_VLEwI"),
  korea.find(s=>s.youtube==="UmW2KdsN6bo"),
  shows[1],
  shows[2],
  shows[3],
  shows[4],
  korea.find(s=>s.youtube==="yRyYbJipSfQ"),
  korea.find(s=>s.youtube==="iRVuCQgnMi4")
 ]},
 {id:"japan", title:"日本跨年演出", items:japan},
 {id:"vtuber", title:"VTuber 跨年直播", items:vtubers},
 {id:"world", title:"世界煙火倒數", items:world}
];

