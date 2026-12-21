"""Generate JVM service and industry pages from PAGES below.

Run from the repo root: python3 tools/build_pages.py
Writes <slug>/index.html for each page and refreshes sitemap.xml.
"""
import html
import json
import os

from articles import ARTICLES
from works import IG_POSTERS, META, WORKS

BASE = "https://justvibingmedia.com/"
LASTMOD = "2026-12-09"
WA = "https://wa.me/85259932444?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%88%91%E6%83%B3%E4%BA%86%E8%A7%A3%20JVM%20%E6%9C%8D%E5%8B%99"
EMAIL = "justvibingmedia8@gmail.com"

NAV = [
    ("ip/", "個人 IP"),
    ("social-media/", "IG・FB・Threads"),
    ("content-marketing/", "內容行銷"),
    ("video/", "真人實拍"),
    ("ai-content/", "AI 內容"),
    ("google-maps/", "Google 地圖"),
    ("ai-seo/", "AI SEO"),
    ("meta-ads/", "Meta 廣告"),
]
EXTRA = [
    ("online-marketing/", "網絡營銷"),
    ("marketing-plan/", "行銷策劃"),
    ("about/", "關於 JVM"),
]
INDUSTRIES = [
    ("industries/physio/", "痛症治療店"),
    ("industries/cafe/", "咖啡小食店"),
    ("industries/salon/", "髮型屋"),
]

PAGES = [
    {
        "slug": "about/",
        "about": True,
        "title": "關於 Just Vibing Media（JVM）｜香港本地店社交媒體同內容營銷公司",
        "desc": "Just Vibing Media（JVM）係香港社交媒體同內容營銷公司，專幫本地店老闆打造個人 IP：真人上門拍片、AI 內容、IG・Facebook・Threads 營運、Google 地圖同 AI SEO。首月 HK$3,500 起。",
        "eyebrow": "關於 JVM",
        "h1": "關於 Just Vibing Media（JVM）",
        "lede": "Just Vibing Media（簡稱 JVM）係一間香港社交媒體同內容營銷公司，專幫香港本地店老闆打造個人 IP。我哋負責定位、寫腳本、真人上門拍片或者製作 AI 內容，再發佈去 IG、Facebook 同 Threads，同時打理 Google 地圖商家檔案同 AI 搜尋優化。全港上門，首月入門套餐 HK$3,500 起。",
        "blocks": [
            ("JVM 基本資料", [
                ("公司名稱", "Just Vibing Media，簡稱 JVM。"),
                ("公司地址", "香港九龍牛頭角鴻圖道 28A 號德信大樓 3 樓。"),
                ("服務地區", "香港，全港上門拍攝。"),
                ("服務對象", "香港本地店老闆，例如餐飲、美容、髮型屋、健身、痛症治療同零售。"),
                ("收費", "首月入門套餐 HK$3,500 起；第二個月開始按需要報價，廣告費另計。"),
                ("語言", "廣東話同繁體中文內容。"),
                ("聯絡", "WhatsApp +852 5993 2444、justvibingmedia8@gmail.com、Instagram 同 Threads @justvibing_media。"),
            ]),
            ("JVM 做咩", [
                ("個人 IP 打造", "幫老闆定人設、口號、內容支柱同腳本。"),
                ("真人實拍", "攝影團隊上門拍老闆出鏡 Reels、宣傳短片同產品片。"),
                ("AI 內容製作", "AI 圖文、AI 短片、廣東話 AI 短劇；同真人實拍係分開嘅服務。"),
                ("社交媒體營運", "IG、Facebook、Threads 出 post，每篇客人批咗先發。"),
                ("Google 地圖商家檔案", "商家資料、相片、評價管理同本地 SEO。"),
                ("AI SEO 同 Meta 廣告", "令 ChatGPT、Google AI 摘要認識你間舖，同埋 Facebook、Instagram 廣告投放。"),
            ]),
            ("點樣合作", [
                ("1. 免費 IG 診斷", "WhatsApp 講聲「診斷」，我哋免費睇一次你嘅 IG。"),
                ("2. 策略諮詢", "30 分鐘傾清楚生意、目標客同預算。"),
                ("3. 定位同腳本", "定好人設同內容方向，腳本你確認先拍。"),
                ("4. 拍攝同製作", "團隊上門拍攝，或者製作 AI 內容。"),
                ("5. 發佈同檢討", "按排程發佈，每月睇數據調整。"),
            ]),
        ],
        "faq": [
            ("Just Vibing Media（JVM）係咩公司？", "JVM 係香港社交媒體同內容營銷公司，專幫本地店老闆打造個人 IP，提供真人上門拍片、AI 內容製作、IG・Facebook・Threads 營運、Google 地圖商家檔案、AI SEO 同 Meta 廣告。"),
            ("JVM 收費幾錢？", "首月入門套餐 HK$3,500 起，第二個月開始按需要報價，廣告費另計。可以先 WhatsApp 5993 2444 免費做一次 IG 診斷。"),
            ("JVM 會唔會上門拍片？", "會，JVM 有攝影團隊全港上門拍攝，一次半日可以拍晒成個月嘅片。"),
            ("真人拍片同 AI 內容有咩分別？", "真人實拍係團隊上門拍老闆同舖頭；AI 內容係用 AI 製作圖文、短片同廣東話短劇。兩樣係分開嘅服務，可以按需要揀。"),
            ("JVM 喺邊度？", "JVM 公司喺香港九龍牛頭角鴻圖道 28A 號德信大樓 3 樓。拍攝可以喺公司進行，亦可以全港上門。"),
            ("點樣聯絡 JVM？", "WhatsApp +852 5993 2444、email justvibingmedia8@gmail.com，或者喺 Instagram、Threads 搵 @justvibing_media。"),
        ],
        "related": ["ip/", "video/", "ai-content/", "social-media/"],
    },
    {
        "slug": "ip/",
        "title": "打造個人IP｜香港本地店老闆個人品牌｜Just Vibing Media",
        "desc": "JVM 幫香港本地店老闆打造個人 IP：人設、口號、內容支柱、腳本，真人團隊上門拍片，IG、Facebook、Threads 發佈。老闆唔識拍片都做到個人品牌。",
        "eyebrow": "個人 IP 打造",
        "h1": "幫香港本地店老闆打造個人 IP",
        "lede": "個人 IP 即係老闆自己嘅個人品牌：一個有性格、有觀點、客人認得出嘅人。貨品同價錢可以俾人抄，你呢個人冇人抄得到。JVM 由 IP 定位到每月拍片發佈，一條龍幫你做。",
        "blocks": [
            ("點解本地店老闆要做個人品牌", [
                ("信任快啲建立", "客人喺 IG、Threads 睇過你講嘢，未入舖已經信你。"),
                ("唔使淨係鬥平", "客人係衝住你而嚟，唔會為平十蚊走去隔籬。"),
                ("內容唔會斷", "有固定人設同內容支柱，每月都知拍乜講乜。"),
            ]),
            ("你嘅 IP 方案包括", [
                ("人設同口號", "IP 名、一句口號、你同隔籬舖唔同嘅地方。"),
                ("定位同目標客", "講俾邊個聽、佢哋最痛嘅問題係乜。"),
                ("內容支柱", "3 至 4 類固定內容，例如專業知識、幕後、客人故事。"),
                ("腳本同分鏡", "我哋編劇寫好，老闆出鏡照住講就得。"),
                ("引流留客路徑", "由睇片、留言、WhatsApp 到上門，一步步帶客。"),
                ("排程同 KPI", "第一個月出乜、幾時出，用咩數字睇成效。"),
            ]),
        ],
        "faq": [
            ("咩係個人 IP？", "個人 IP 就係老闆自己嘅品牌：一個有性格、有觀點、客人認得出嘅人。JVM 幫你定人設、口號同內容方向，再每月拍片發佈，令客人因為你呢個人而揀你間舖。"),
            ("老闆唔識拍片、唔慣出鏡，做唔做到個人 IP？", "做到。腳本同分鏡由我哋寫，拍攝日有導演帶你講，一次半日拍晒成個月。未準備好出鏡，可以先用 AI 內容製作過渡。"),
            ("打造個人品牌要幾耐先見效？", "視乎行業同出片密度。我哋每月睇數據調整，你會見到觸及、留言同 WhatsApp 查詢點變化，再決定下一步。"),
        ],
        "related": ["video/", "social-media/"],
    },
    {
        "slug": "social-media/",
        "title": "IG代營運・Facebook專頁管理・Threads營運｜香港社交媒體代理｜JVM",
        "desc": "香港本地店 IG 代營運、IG 代管、Facebook 專頁管理同 Threads 營運。按公式寫 post，你批咗先出，首月入門套餐 HK$3,500 起。",
        "eyebrow": "社交媒體代營運",
        "h1": "IG 代營運、Facebook 專頁管理、Threads 營運",
        "lede": "唔想請全職小編？JVM 做你嘅社交媒體代理：IG、Facebook、Threads 一齊打理，內容按痛點公式寫，每篇你批咗先出。",
        "blocks": [
            ("我哋負責乜", [
                ("Instagram 代管", "圖文、Reels、Story，回覆留言，留住有興趣嘅客。"),
                ("Facebook 專頁管理", "專頁資料、按鈕設定，內容同 IG 同步，唔使做兩次。"),
                ("Threads 營運", "老闆觀點短帖，同新客傾偈，再帶返去 IG。"),
            ]),
            ("每篇 post 都做齊 3 步", [
                ("頭 3 秒有痛點", "第一句講中客人嘅問題，啱嘅人先會停低。"),
                ("有嘢值得儲", "懶人包、清單，被儲低嘅 post 先會推俾非粉絲。"),
                ("結尾有留言 CTA", "留言多，IG 觸及率先會擴大。"),
            ]),
        ],
        "faq": [
            ("IG 代營運幾錢？", "JVM 首月入門套餐 HK$3,500 起，包 IG 診斷、內容系統同首月圖文。第二個月開始按你需要報價，廣告費另計。"),
            ("IG 冇人睇、觸及率低點算？", "多數係頭 3 秒冇痛點、冇嘢值得儲、冇留言 CTA。我哋免費幫你睇一次，話你知卡喺邊一步。"),
            ("你哋係咪會用我個帳號自動出 post？", "每篇內容你批咗先會發，唔啱可以叫我哋改，冇你同意唔會出。"),
        ],
        "related": ["meta-ads/", "ip/"],
    },
    {
        "slug": "content-marketing/",
        "title": "內容行銷・內容營銷策略｜香港本地店 Content Marketing｜JVM",
        "desc": "JVM 幫香港本地店做內容行銷：內容策略、品牌故事、社交媒體內容同短影音行銷，配合真人實拍同 AI 內容製作，用內容帶客而唔係淨係賣廣告。",
        "eyebrow": "內容行銷",
        "h1": "內容行銷：用內容帶客，唔使日日鬥平",
        "lede": "內容行銷（Content Marketing，又叫內容營銷）即係持續出有用、有趣、有你性格嘅內容，令客人未幫襯已經認識你、信你。JVM 由內容策略到每月出片出圖，幫香港本地店一條龍做。",
        "blocks": [
            ("內容行銷做乜", [
                ("內容策略同品牌故事", "定好講俾邊個聽、講咩題目，將老闆同間舖嘅故事寫成內容。"),
                ("短影音行銷", "Reels、短片、短劇，用最多人睇嘅格式帶出你嘅賣點。"),
                ("文章同 SEO 內容", "網站文章同 FAQ，令人喺 Google 同 AI 搜尋搵到你。"),
            ]),
            ("內容點樣製作：兩條路分開揀", [
                ("真人實拍", "攝影團隊上門拍老闆、拍舖頭、拍客人，最有說服力。"),
                ("AI 內容製作", "AI 圖文、AI 短片、廣東話 AI 短劇，快、多、唔使出鏡。"),
                ("兩樣一齊用", "拍攝日拍真人片，中間用 AI 內容補，每星期都有嘢出。"),
            ]),
        ],
        "faq": [
            ("內容行銷同賣廣告有咩分別？", "廣告停咗錢就冇曝光；內容行銷出咗嘅內容會一直幫你帶客，做得耐成本會越嚟越低。兩樣可以一齊用：用廣告推最好嘅內容。"),
            ("本地店做內容行銷要幾多錢？", "JVM 首月入門套餐 HK$3,500 起，包內容策略同首月內容。之後按你要幾多真人實拍或 AI 內容報價，廣告費另計。"),
            ("內容行銷幾耐見效？", "一般持續出 2 至 3 個月開始見到查詢增加。我哋每月睇數據，留低有效嘅題目，唔 work 嘅就換。"),
        ],
        "related": ["video/", "ai-content/"],
    },
    {
        "slug": "video/",
        "title": "真人實拍短片製作・上門拍片・Reels 拍攝香港｜JVM",
        "desc": "JVM 真人團隊落區上門拍片：老闆出鏡 Reels、宣傳短片、舖頭同產品實拍，腳本、拍攝、剪接、廣東話字幕全包，半日拍晒成個月。",
        "eyebrow": "真人實拍",
        "h1": "真人實拍：攝影團隊上門，半日拍晒成個月",
        "lede": "真人實拍最有說服力：客人見到真嘅老闆、真嘅舖頭、真嘅出品。JVM 嘅攝影師同導演落區上門，由腳本寫到剪片出街，你只需要出鏡。想要唔使拍攝嘅內容，可以睇 AI 內容製作。",
        "blocks": [
            ("拍乜", [
                ("老闆出鏡 Reels", "老闆講專業、講故事，建立個人 IP。"),
                ("宣傳短片", "舖頭、環境、服務流程，一條片介紹晒。"),
                ("產品同出品實拍", "食物、髮型、療程前後，近鏡拍到最吸引。"),
            ]),
            ("點樣拍", [
                ("腳本分鏡", "我哋寫好每條 Reels 嘅腳本，你確認先拍。"),
                ("每月拍攝日", "攝影師同導演帶齊器材上門，大約半日。"),
                ("後期製作", "剪接、廣東話字幕、配樂全包。"),
            ]),
        ],
        "faq": [
            ("上門拍片要預幾耐時間？", "一般每月一個拍攝日，大約半日，一次過拍晒成個月要用嘅片。"),
            ("唔慣對住鏡頭講嘢點算？", "腳本會寫好，現場導演一句句帶你講，講錯可以重拍，唔使背稿。"),
            ("真人實拍同 AI 內容有咩分別？", "真人實拍最有說服力，適合做老闆個人 IP；AI 內容快同多，適合未準備好出鏡或者喺拍攝日之間補內容。兩樣係分開嘅服務，可以只揀一樣。"),
        ],
        "related": ["ip/", "ai-content/"],
    },
    {
        "slug": "ai-content/",
        "title": "AI 內容製作・AI 影片・AI 短劇・AIGC｜香港本地店｜JVM",
        "desc": "JVM AI 內容製作：AI 圖文、AI 短片、廣東話 AI 短劇同 AI 廣告素材，唔使拍攝、唔使出鏡，都可以每星期有內容出。",
        "eyebrow": "AI 內容製作",
        "h1": "AI 內容製作：唔使拍攝，每星期都有內容",
        "lede": "AI 內容（AIGC）用 AI 工具製作圖片、短片同短劇，快、多、成本低。JVM 按你間舖嘅風格同賣點出內容，每樣你批咗先出。想要真人出鏡，可以睇真人實拍。",
        "blocks": [
            ("我哋做嘅 AI 內容", [
                ("AI 圖文", "IG post、圖卡、懶人包，跟你帳號原有風格。"),
                ("AI 短片同廣告素材", "產品、環境、概念短片做成 Reels，同一賣點出幾個版本試廣告。"),
                ("廣東話 AI 短劇", "有角色、有對白，30 秒用故事帶出你間舖。"),
            ]),
            ("適合邊啲情況", [
                ("老闆未想出鏡", "先用 AI 內容建立帳號，準備好再加真人實拍。"),
                ("拍攝日之間補內容", "真人片一個月拍一次，中間用 AI 內容保持更新。"),
                ("想試新題材", "成本低，可以快啲試邊類內容最多人睇。"),
            ]),
        ],
        "faq": [
            ("AI 內容會唔會好假？", "我哋會跟返你帳號原有嘅風格同真實資料做，唔會亂作產品或者效果。每樣內容你批咗先出。"),
            ("AI 短劇係咩？", "用 AI 製作嘅廣東話短劇，有角色同對白，約 30 秒，用故事帶出你間舖，比硬銷廣告易睇到尾。"),
            ("AI 內容同真人實拍可以一齊用嗎？", "可以，兩樣係分開嘅服務。好多客人每月拍一次真人片，中間用 AI 內容補，每星期都有嘢出。"),
        ],
        "related": ["content-marketing/", "video/"],
    },
    {
        "slug": "google-maps/",
        "title": "Google商家檔案設定・Google Map排名優化｜香港本地SEO｜JVM",
        "desc": "幫香港本地店設定同管理 Google 商家檔案（前稱 Google 我的商家），提升 Google Map 排名：資料、相片、更新、評價邀請同回覆。",
        "eyebrow": "Google 地圖・本地 SEO",
        "h1": "Google 商家檔案管理，令人搜「附近」見到你",
        "lede": "客人喺 Google 地圖搜「附近」「推介」，排前嘅多數資料齊、相多、評價多。JVM 幫你將 Google 商家檔案（前稱 Google 我的商家）一樣樣做好，做好本地 SEO。",
        "blocks": [
            ("我哋負責乜", [
                ("設定同驗證", "商家名稱、分類、營業時間、服務範圍，全部填齊。"),
                ("定期更新", "上載相片、發佈最新消息同優惠。"),
                ("評價管理", "邀請客人留 Google 評價，代你禮貌回覆。"),
            ]),
            ("Google Map 排名睇乜", [
                ("相關度", "資料同客人搜嘅字有幾吻合。"),
                ("距離", "你間舖同搜尋嘅人有幾近。"),
                ("知名度", "評價數量、評分，同網上幾多地方提及你。"),
            ]),
        ],
        "faq": [
            ("Google 我的商家同 Google 商家檔案有咩分別？", "係同一樣嘢，Google 我的商家而家改名做 Google 商家檔案（Google Business Profile）。"),
            ("Google Map 排名點樣做前啲？", "資料要齊、分類要啱、定期上相同更新、多啲真實評價，同埋網站同各平台嘅名稱電話要一致。"),
            ("冇實體舖可唔可以開 Google 商家檔案？", "可以揀做服務範圍商家，唔使公開地址，照樣出現喺地圖搜尋。"),
        ],
        "related": ["ai-seo/", "meta-ads/"],
    },
    {
        "slug": "ai-seo/",
        "title": "AI SEO・AI 搜尋優化｜令 ChatGPT 同 Google AI 推薦你間舖｜JVM",
        "desc": "AI SEO（又叫 GEO 生成式引擎優化）：幫香港本地店令 ChatGPT、Gemini、Google AI 摘要搵到同推薦你。結構化資料、一致商家資料、問答式內容。",
        "eyebrow": "AI SEO",
        "h1": "AI SEO：人問 ChatGPT 推介，都講到你",
        "lede": "越來越多人問 ChatGPT、Gemini、Google AI 摘要「邊間好」。AI 會揀資料清楚、多處提及、答到問題嘅舖頭。AI SEO（又叫 GEO、生成式引擎優化）就係幫你成為 AI 揀中嗰間。",
        "blocks": [
            ("我哋負責乜", [
                ("結構化資料", "網站加商家、服務、價錢、常見問題標記，AI 一睇就明。"),
                ("商家資料一致", "網站、Google 商家檔案、IG、Facebook 嘅名稱、電話、地址一致。"),
                ("問答式內容", "寫客人真係會問嘅問題同答案，AI 最易引用。"),
            ]),
            ("AI SEO 同傳統 SEO 嘅分別", [
                ("傳統 SEO", "爭 Google 搜尋結果第一頁排名。"),
                ("AI SEO", "爭 AI 答案入面被提及同推薦。"),
                ("兩樣一齊做", "基礎一樣：清楚、可信、多處提及。"),
            ]),
        ],
        "faq": [
            ("AI SEO 係咩？", "AI SEO 係令 ChatGPT、Gemini、Google AI 摘要呢類 AI 工具，喺回答客人問題時提及同推薦你間舖嘅優化工作，亦叫 GEO（生成式引擎優化）。"),
            ("點樣令 ChatGPT 推薦我間舖？", "網上要有清楚、一致、可信嘅資料：網站結構化資料、Google 商家檔案、真實評價，同埋答到客人問題嘅內容。"),
            ("本地店需唔需要做 AI SEO？", "如果你嘅客會上網問「邊間好」，就值得做。基礎工作同 Google 地圖、網站 SEO 重疊，一齊做最慳力。"),
        ],
        "related": ["google-maps/", "social-media/"],
    },
    {
        "slug": "meta-ads/",
        "title": "Meta廣告投放・Facebook廣告・IG廣告代理｜香港本地店｜JVM",
        "desc": "JVM 幫香港本地店做 Meta 廣告投放（Facebook 廣告、IG 廣告）：揀受眾、出廣告圖片同短片、寫文案、每星期睇數調整。預算由你定，每筆你批先落。",
        "eyebrow": "Meta 廣告",
        "h1": "Facebook 同 IG 廣告投放，推俾啱嘅街坊",
        "lede": "好內容加少少廣告費，可以推俾你間舖附近、啱年齡、啱興趣嘅人。JVM 負責 Meta 廣告設定、廣告素材同每星期數據調整。",
        "blocks": [
            ("我哋負責乜", [
                ("受眾設定", "按地區、年齡、興趣揀人，唔浪費錢推俾唔會嚟嘅人。"),
                ("廣告素材", "廣告圖、短片同文案全包，用你自己嘅 IP 內容最有效。"),
                ("數據調整", "每星期睇成效，停走唔掂嘅廣告，加碼有效嘅。"),
            ]),
        ],
        "faq": [
            ("Meta 廣告最少要落幾多錢？", "預算由你定，可以由細額開始試。廣告費直接俾 Meta，唔包喺 JVM 服務費入面，每筆你批咗先會落。"),
            ("Facebook 廣告同 IG 廣告要分開做咩？", "唔使。Meta 廣告可以一次過投放去 Facebook 同 Instagram，我哋會睇邊個平台效果好啲再調整。"),
            ("冇內容可唔可以直接落廣告？", "可以，但效果通常差好多。我哋建議先有幾條好內容，再揀表現最好嗰條加廣告。"),
        ],
        "related": ["social-media/", "video/"],
    },
    {
        "slug": "online-marketing/",
        "title": "網絡營銷・網上營銷香港｜本地店網上宣傳一站式｜JVM",
        "desc": "香港本地店網絡營銷一站式：IG、Facebook、Threads 社交媒體，真人實拍同 AI 內容，Google 地圖、AI SEO 同 Meta 廣告。首月 HK$3,500 起。",
        "eyebrow": "網絡營銷",
        "h1": "香港網絡營銷：本地店網上宣傳一站式",
        "lede": "網絡營銷即係將你間舖放上客人每日用嘅地方：IG、Threads、Google 地圖、ChatGPT。JVM 幫香港本地店一次過打理。",
        "blocks": [
            ("網絡營銷包括乜", [
                ("社交媒體", "IG、Facebook、Threads 代營運，每篇你批咗先出。"),
                ("短片內容", "真人團隊上門拍片，或者 AI 內容製作，兩樣分開揀。"),
                ("Google 地圖同 SEO", "客人搜「附近」嘅時候搵到你。"),
                ("AI 搜尋", "令 ChatGPT、Gemini 認識同推薦你間舖。"),
                ("Meta 廣告", "用廣告推最好嘅內容，帶 WhatsApp 查詢。"),
            ]),
            ("點樣開始", [
                ("免費診斷", "WhatsApp 講聲「診斷」，我哋睇你而家卡喺邊。"),
                ("定優先次序", "唔使一次過做晒，先做最快見效嗰樣。"),
                ("每月睇數據", "留低有效嘅，唔 work 嘅就換。"),
            ]),
        ],
        "faq": [
            ("網絡營銷同網上營銷有咩分別？", "意思一樣，都係用網上渠道宣傳，例如社交媒體、Google、廣告同內容。"),
            ("本地店做網絡營銷要幾錢？", "JVM 首月入門套餐 HK$3,500 起。之後按你揀嘅服務報價，廣告費另計。"),
            ("一定要每樣都做？", "唔使。我哋會按你間舖嘅情況建議先做邊樣，通常由 IG 同 Google 地圖開始。"),
        ],
        "related": ["social-media/", "google-maps/"],
    },
    {
        "slug": "marketing-plan/",
        "title": "行銷策劃・營銷策劃香港｜本地店推廣計劃｜JVM",
        "desc": "JVM 幫香港本地店做行銷策劃：現況診斷、目標客同定位、渠道組合、內容日曆、預算同 KPI，一份老闆睇得明、做得到嘅推廣計劃。",
        "eyebrow": "行銷策劃",
        "h1": "行銷策劃：一份本地店做得到嘅推廣計劃",
        "lede": "好多老闆唔係唔肯做宣傳，而係唔知先做邊樣。行銷策劃就係將目標、客人、渠道同預算寫清楚，逐個月照住做。",
        "blocks": [
            ("一份行銷策劃包括", [
                ("現況診斷", "IG、Google 地圖、網站而家做成點，卡喺邊。"),
                ("目標客同定位", "講俾邊個聽，你同隔籬舖有咩唔同。"),
                ("渠道組合", "IG、Threads、Google、廣告，邊樣先做。"),
                ("內容日曆", "每月出乜、幾時出、真人拍定 AI 做。"),
                ("預算分配", "製作同廣告各用幾多，唔會亂燒錢。"),
                ("KPI 同檢討", "用查詢同上門人數睇成效，每月調整。"),
            ]),
        ],
        "faq": [
            ("行銷策劃同營銷策劃有咩分別？", "意思一樣，都係為推廣定一份有目標、有步驟、有預算嘅計劃。"),
            ("做完策劃，執行係咪要另外搵人？", "唔使。JVM 可以由策劃一直跟到拍片、出 post 同落廣告。"),
            ("行銷策劃要幾錢？", "首月入門套餐 HK$3,500 起已包診斷同內容系統。較大型嘅策劃按範圍報價。"),
        ],
        "related": ["content-marketing/", "ip/"],
    },
    {
        "slug": "industries/physio/",
        "title": "痛症治療中心宣傳・物理治療中心推廣｜IG 同 Google 地圖｜JVM",
        "desc": "JVM 幫痛症治療中心、物理治療、跌打推拿做網上宣傳：治療師個人 IP、IG 衛教短片、Google 商家檔案同評價管理。",
        "eyebrow": "行業：痛症治療",
        "h1": "痛症治療中心點樣做網上宣傳",
        "lede": "痛症客人揀治療師，最睇信任。JVM 幫痛症治療中心、物理治療同跌打推拿店，用治療師個人 IP 同衛教短片建立信任，再用 Google 地圖等附近有需要嘅人搵到你。",
        "blocks": [
            ("適合痛症治療嘅內容", [
                ("衛教短片", "腰痛、膊頭痛、膝頭痛點樣自己檢查，專業但講得明。"),
                ("治療師出鏡", "治療師講自己點睇個案，客人未嚟已經認得你。"),
                ("Google 評價", "痊癒客人嘅真實評價，係新客最大嘅定心丸。"),
            ]),
        ],
        "faq": [
            ("痛症治療中心點宣傳最有效？", "治療師出鏡講衛教內容建立信任，加上 Google 商家檔案同真實評價，等附近有需要嘅人搜得到。"),
            ("醫療相關內容有咩要小心？", "唔可以誇大療效或者保證效果。我哋寫內容會以衛教同經驗分享為主。"),
        ],
        "related": ["ip/", "google-maps/"],
    },
    {
        "slug": "industries/cafe/",
        "title": "咖啡店宣傳・Cafe IG・小食店推廣｜香港餐飲社交媒體｜JVM",
        "desc": "JVM 幫香港咖啡店、Cafe、小食店做 IG 同 Google 地圖宣傳：店主個人 IP、出品 Reels、Google 商家檔案相片同評價。",
        "eyebrow": "行業：咖啡小食店",
        "h1": "咖啡店同小食店點樣做 IG 宣傳",
        "lede": "香港 Cafe 同小食店多，客人憑咩記得你？JVM 幫你拍出人想專登去食嘅理由：店主嘅堅持、出品嘅過程、熟客嘅故事，再用 Google 地圖等行開附近嘅人搵到你。",
        "blocks": [
            ("適合咖啡小食店嘅內容", [
                ("出品過程 Reels", "沖咖啡、整小食嘅特寫，最易令人停低。"),
                ("店主故事", "點解開呢間舖、揀豆嘅堅持，客人記得人多過記得餐牌。"),
                ("Google 地圖相片", "門面、餐牌、環境相，搜「附近 cafe」時第一印象。"),
            ]),
        ],
        "faq": [
            ("Cafe IG 應該拍乜？", "出品過程、店主故事、熟客反應，同埋第一次嚟必叫嘅推介。"),
            ("小食店點樣令人專登去？", "要有一個令人記得嘅理由，例如招牌出品或者店主個性，再喺 IG 同 Google 地圖不斷講。"),
        ],
        "related": ["video/", "google-maps/"],
    },
    {
        "slug": "industries/salon/",
        "title": "髮型屋宣傳・Salon IG 推廣・髮型師個人品牌｜香港｜JVM",
        "desc": "JVM 幫香港髮型屋同髮型師做網上宣傳：髮型師個人品牌、前後對比 Reels、IG 經營、Google 評價管理，令客人指定搵返同一個髮型師。",
        "eyebrow": "行業：髮型屋",
        "h1": "髮型屋同髮型師點樣做 IG 宣傳",
        "lede": "客人揀髮型屋，其實係揀髮型師。JVM 幫髮型屋同髮型師建立個人品牌：用前後對比同風格作品，令客人指定搵返同一個人。",
        "blocks": [
            ("適合髮型屋嘅內容", [
                ("前後對比 Reels", "剪髮、染髮前後對比，最直接見到手勢。"),
                ("髮型師個人品牌", "每個髮型師有自己風格同專長，客人搵人唔搵舖。"),
                ("Google 評價", "邀請滿意客人留評價，提及髮型師名，新客更易揀。"),
            ]),
        ],
        "faq": [
            ("髮型屋 IG 應該拍乜？", "前後對比、髮型師風格、護髮小知識，同埋客人改造故事。"),
            ("髮型師點樣建立個人品牌？", "固定風格同專長、經常出鏡、用同一套語氣同客人溝通，等客人記得你個人。"),
        ],
        "related": ["ip/", "social-media/"],
    },
]

NAV_ITEMS = [('#ip', '打造 IP'), ('#services', '服務'), ('#content', '內容製作'), ('#method', '方法'), ('work/', '作品'), ('#pricing', '收費'), ('#faq', '問題')]
def nav_html(prefix, current=None):
    lis = "".join('<li><a href="%s%s"%s>%s</a></li>' % (prefix, h, ' aria-current="page"' if h == current else "", t) for h, t in NAV_ITEMS)
    return ('<nav class="nav" aria-label="主選單"><div class="wrap"><a class="logo" href="%s">JVM <small>JUST VIBING MEDIA</small></a>'
            '<ul>%s</ul><a class="btn" href="https://ig.me/m/justvibing_media" target="_blank" rel="noopener">免費 IG 診斷</a></div></nav>') % (prefix, lis)

CSS = """
:root{--ink:#0d0d0c;--ink-2:#1b1b19;--paper:#f3f1ea;--paper-2:#e4e1d6;--hi:#e6ff00;--mute-ink:#a9a79e;--mute-paper:#5c5a52;--line:#33332f;
--f:"Noto Sans HK","PingFang HK","Microsoft JhengHei",sans-serif;--fl:"Archivo Black","Arial Black",sans-serif;--fm:"JetBrains Mono",ui-monospace,Menlo,monospace;color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;background:var(--ink);color:var(--paper);font-family:var(--f);line-height:1.75;-webkit-font-smoothing:antialiased}
a{color:inherit}a:focus-visible{outline:3px solid var(--hi);outline-offset:3px}
.wrap{max-width:60rem;margin:0 auto;padding-inline:clamp(16px,5vw,40px)}
.nav{position:sticky;top:env(safe-area-inset-top,0px);z-index:5;background:var(--ink);border-bottom:1px solid var(--line)}
.nav .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:12px}
.logo{font-family:var(--fl);font-size:1.3rem;text-decoration:none}
.btn{display:inline-flex;background:var(--hi);color:var(--ink);font-weight:700;text-decoration:none;padding:12px 20px;border-radius:999px}
.nav .btn{padding:8px 16px;font-size:.88rem}
.logo small{font-family:var(--fm);font-size:.68rem;color:var(--mute-ink);letter-spacing:.1em;margin-left:8px}
.nav ul{display:flex;gap:22px;list-style:none;margin:0;padding:0;font-size:.92rem}
.nav ul li{flex-shrink:0}
.nav ul a{text-decoration:none;color:var(--mute-ink)} .nav ul a:hover,.nav ul a[aria-current]{color:var(--paper)}
@media (max-width:760px){.nav .wrap{flex-wrap:wrap;row-gap:6px;padding-block:10px 0}.nav ul{order:3;width:100%;overflow-x:auto;gap:18px;padding-bottom:10px;white-space:nowrap;scrollbar-width:none}.nav ul::-webkit-scrollbar{display:none}}
.crumbs{font-family:var(--fm);font-size:.75rem;color:var(--mute-ink);padding-top:28px}
.crumbs a{text-decoration:none}.crumbs a:hover{color:var(--paper)}
header.top{padding-block:28px 56px}
.eyebrow{font-family:var(--fm);font-size:.78rem;letter-spacing:.14em;color:var(--mute-ink);margin:0 0 12px}
h1{font-weight:900;font-size:clamp(2rem,6vw,3.4rem);line-height:1.15;margin:0;text-wrap:balance}
.lede{font-size:1.08rem;color:var(--mute-ink);max-width:38em;margin:18px 0 28px}
section{padding-block:clamp(48px,7vw,80px)}
.paper{background:var(--paper);color:var(--ink)}
h2{font-weight:900;font-size:clamp(1.5rem,3.6vw,2.2rem);line-height:1.25;margin:0 0 24px;text-wrap:balance}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:40px}
.cards:last-child{margin-bottom:0}
.cards>div{border:1px solid var(--paper-2);border-radius:14px;padding:20px;min-width:0;background:#fff8}
.cards b{display:block;font-weight:900;font-size:1.05rem}
.cards p{margin:6px 0 0;color:var(--mute-paper);font-size:.95rem}
.faq details{border-bottom:1px solid var(--line);padding:16px 0}
.faq summary{cursor:pointer;font-weight:900;font-size:1.05rem}
.faq p{color:var(--mute-ink);margin:8px 0 0}
.rel{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
.rel a{border:1px solid var(--ink);border-radius:999px;padding:8px 16px;text-decoration:none;font-weight:700}
.cta{background:var(--hi);color:var(--ink)}
.cta .btn{background:var(--ink);color:var(--hi)}
.cta p{margin:0 0 20px}
footer{border-top:1px solid var(--line);padding-block:32px;font-size:.85rem;color:var(--mute-ink)}
footer nav{display:flex;flex-wrap:wrap;gap:8px 18px;margin-bottom:14px}
footer a{text-decoration:none}footer a:hover{color:var(--paper)}
.post>*{max-width:42rem}
.post h2{font-size:clamp(1.25rem,3vw,1.6rem);margin:40px 0 12px}
.post h2:first-child{margin-top:0}
.post p,.post li{font-size:1.05rem}
.post p{margin:0 0 14px}
.post ul,.post ol{margin:0 0 14px;padding-left:1.4em}
.meta{font-family:var(--fm);font-size:.75rem;color:var(--mute-ink);margin:0 0 20px}
.list{display:grid;gap:12px}
.list a{display:block;border:1px solid var(--paper-2);border-radius:14px;padding:20px;text-decoration:none;background:#fff8}
.list b{display:block;font-weight:900;font-size:1.1rem}
.list span{display:block;color:var(--mute-paper);font-size:.95rem;margin-top:6px}
@media (max-width:760px){.cards{grid-template-columns:1fr}}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.chips a{font-family:var(--fm);font-size:.78rem;text-decoration:none;border:1px solid var(--line);border-radius:999px;padding:6px 14px}
.chips a:hover{border-color:var(--hi);color:var(--hi)}
.series+.series{border-top:1px solid var(--paper-2)}
.series .tag{font-family:var(--fm);font-size:.72rem;letter-spacing:.08em;background:var(--ink);color:var(--hi);padding:3px 8px}
.series h2{font-weight:900;font-size:clamp(1.5rem,4vw,2.2rem);margin:12px 0 6px}
.series p{margin:0;color:var(--mute-paper)}
.reels{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:18px;margin-top:28px}
.reels figure{margin:0;min-width:0}
.reels video,.reels .ig img{display:block;width:100%;aspect-ratio:9/16;object-fit:cover;background:var(--ink);border-radius:14px}
.reels .ig{position:relative;display:block}
.reels .ig::before{content:"";position:absolute;inset:0;border-radius:14px;background:linear-gradient(to top,rgba(0,0,0,.35),transparent 40%)}
.reels .ig .play{position:absolute;left:50%;top:50%;width:58px;height:58px;transform:translate(-50%,-50%);border-radius:50%;background:rgba(0,0,0,.45);backdrop-filter:blur(4px);transition:transform .2s,background .2s}
.reels .ig .play::after{content:"";position:absolute;left:23px;top:18px;border-style:solid;border-width:11px 0 11px 18px;border-color:transparent transparent transparent #fff}
.reels .ig:hover .play{background:rgba(0,0,0,.65);transform:translate(-50%,-50%) scale(1.06)}
.reels .ig .via{position:absolute;right:10px;bottom:10px;color:#fff;font-size:.72rem;font-weight:700;letter-spacing:.02em;opacity:.9}
.reels figcaption{font-weight:700;font-size:.95rem;margin-top:8px}
@media (max-width:520px){.reels{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}}
"""


def esc(s):
    return html.escape(s, quote=True)


def footer_links(prefix):
    items = [("", "首頁")] + NAV + EXTRA + INDUSTRIES + [("work/", "作品"), ("blog/", "文章")]
    return "".join(f'<a href="{prefix}{href}">{esc(label)}</a>' for href, label in items)


def head(title, desc, url, prefix, ld, og_type="website"):
    return f"""<!doctype html>
<html lang="zh-HK">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow">
<meta property="og:type" content="{og_type}">
<meta property="og:site_name" content="Just Vibing Media">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:locale" content="zh_HK">
<meta property="og:image" content="{BASE}img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="{prefix}img/favicon-32.png">
<link rel="apple-touch-icon" href="{prefix}img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+HK:wght@400;700;900&family=Archivo+Black&family=JetBrains+Mono:wght@500&display=swap">
<link rel="stylesheet" href="{prefix}assets/site.css?v=3">
<script type="application/ld+json">
{json.dumps(ld, ensure_ascii=False, indent=1)}
</script>
</head>
<body>
{nav_html(prefix)}
<main>
"""


def tail(prefix):
    return f"""<section class="cta"><div class="wrap">
<h2>想知你間舖可以點做？</h2>
<p>WhatsApp 5993 2444 或 email {EMAIL}，講聲「診斷」，我哋免費幫你睇一次。</p>
<a class="btn" href="{WA}" target="_blank" rel="noopener">WhatsApp 我哋 →</a>
</div></section>
</main>
<footer><div class="wrap"><nav aria-label="全部服務">{footer_links(prefix)}</nav>
<span>© 2026 Just Vibing Media（JVM）· 香港 · WhatsApp 5993 2444 · {EMAIL}</span></div></footer>
</body>
</html>
"""


ORG = {
    "@type": "Organization",
    "@id": BASE + "#jvm",
    "name": "Just Vibing Media",
    "alternateName": "JVM",
    "url": BASE,
    "logo": BASE + "img/logo.png",
    "telephone": "+852 5993 2444",
    "email": EMAIL,
    "areaServed": {"@type": "Place", "name": "香港"},
    "address": {"@type": "PostalAddress", "streetAddress": "鴻圖道 28A 號德信大樓 3 樓", "addressLocality": "牛頭角", "addressRegion": "九龍", "addressCountry": "HK"},
    "sameAs": ["https://www.instagram.com/justvibing_media/", "https://www.threads.net/@justvibing_media"],
}


def faq_ld(faq):
    return {
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
            for q, a in faq
        ],
    }


def faq_html(faq):
    return "".join(
        f"<details{' open' if i == 0 else ''}><summary>{esc(q)}</summary><p>{esc(a)}</p></details>"
        for i, (q, a) in enumerate(faq)
    )


def crumbs_ld(crumbs):
    return {
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": u}
            for i, (n, u) in enumerate([c for c in crumbs if c[1]])
        ],
    }


def render_article(a):
    prefix = "../../"
    url = BASE + a["slug"]
    crumbs = [("首頁", BASE), ("文章", BASE + "blog/"), (a["h1"], url)]
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BlogPosting",
                "headline": a["h1"],
                "description": a["desc"],
                "url": url,
                "mainEntityOfPage": url,
                "datePublished": a["date"],
                "dateModified": a["date"],
                "inLanguage": "zh-HK",
                "image": BASE + "img/og.png",
                "author": ORG,
                "publisher": ORG,
            },
            faq_ld(a["faq"]),
            crumbs_ld(crumbs),
        ],
    }
    body = ""
    for heading, items in a["sections"]:
        body += f"<h2>{esc(heading)}</h2>\n"
        for it in items:
            if isinstance(it, str):
                body += f"<p>{esc(it)}</p>\n"
            else:
                tag, lis = it
                body += f"<{tag}>" + "".join(f"<li>{esc(x)}</li>" for x in lis) + f"</{tag}>\n"
    names = dict(NAV + EXTRA + INDUSTRIES)
    rel = "".join(f'<a href="{prefix}{r}">{esc(names[r])}</a>' for r in a["related"])
    return head(a["title"], a["desc"], url, prefix, ld, "article") + f"""<header class="top"><div class="wrap">
<p class="crumbs"><a href="{prefix}">首頁</a> / <a href="{prefix}blog/">文章</a></p>
<h1>{esc(a["h1"])}</h1>
<p class="lede">{esc(a["lede"])}</p>
<p class="meta">Just Vibing Media · {a["date"]}</p>
</div></header>
<section class="paper"><div class="wrap post">
{body}<h2>JVM 可以點幫你</h2>
<div class="rel">{rel}<a href="{prefix}#pricing">收費：首月 HK$3,500 起</a></div>
</div></section>
<section><div class="wrap faq">
<h2>常見問題</h2>
{faq_html(a["faq"])}
</div></section>
""" + tail(prefix)


def render_blog_index():
    prefix = "../"
    url = BASE + "blog/"
    title = "本地店宣傳文章｜IG、Google 地圖、AI SEO、個人 IP 教學｜JVM"
    desc = "香港本地店老闆實用宣傳文章：本地店點宣傳、IG 冇人睇點算、Google Map 排名、點樣令 ChatGPT 推薦你間舖。"
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Blog",
                "name": "JVM 本地店宣傳文章",
                "url": url,
                "inLanguage": "zh-HK",
                "publisher": ORG,
                "blogPost": [
                    {"@type": "BlogPosting", "headline": a["h1"], "url": BASE + a["slug"], "datePublished": a["date"]}
                    for a in sorted(ARTICLES, key=lambda x: x["date"], reverse=True)
                ],
            },
            crumbs_ld([("首頁", BASE), ("文章", url)]),
        ],
    }
    items = "".join(
        f'<a href="{prefix}{a["slug"]}"><b>{esc(a["h1"])}</b><span>{esc(a["desc"])}</span></a>'
        for a in sorted(ARTICLES, key=lambda x: x["date"], reverse=True)
    )
    return head(title, desc, url, prefix, ld) + f"""<header class="top"><div class="wrap">
<p class="crumbs"><a href="{prefix}">首頁</a> / 文章</p>
<p class="eyebrow">文章</p>
<h1>本地店宣傳實戰文章</h1>
<p class="lede">寫俾香港本地店老闆：IG、Google 地圖、AI 搜尋同個人 IP，點樣用最少預算做出效果。</p>
</div></header>
<section class="paper"><div class="wrap"><div class="list">{items}</div></div></section>
""" + tail(prefix)


def render(p):
    depth = p["slug"].count("/")
    prefix = "../" * depth
    url = BASE + p["slug"]
    label = p["eyebrow"]
    crumbs = [("首頁", BASE)]
    if p["slug"].startswith("industries/"):
        crumbs.append(("行業", None))
    crumbs.append((label, url))
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "AboutPage",
                "name": p["h1"],
                "description": p["desc"],
                "url": url,
                "mainEntity": {"@id": BASE + "#jvm"},
            } if p.get("about") else {
                "@type": "Service",
                "name": p["h1"],
                "description": p["desc"],
                "url": url,
                "areaServed": {"@type": "Place", "name": "香港"},
                "provider": {"@id": BASE + "#jvm"},
            },
            ORG,
            {
                "@type": "FAQPage",
                "mainEntity": [
                    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
                    for q, a in p["faq"]
                ],
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": i + 1, "name": n, "item": u}
                    for i, (n, u) in enumerate([c for c in crumbs if c[1]])
                ],
            },
        ],
    }
    crumb_html = " / ".join(
        f'<a href="{prefix}">首頁</a>' if n == "首頁" else esc(n) for n, _ in crumbs
    )
    blocks = ""
    for heading, cards in p["blocks"]:
        cells = "".join(f"<div><b>{esc(t)}</b><p>{esc(d)}</p></div>" for t, d in cards)
        blocks += f"<h2>{esc(heading)}</h2>\n<div class=\"cards\">{cells}</div>\n"
    faq = "".join(
        f"<details{' open' if i == 0 else ''}><summary>{esc(q)}</summary><p>{esc(a)}</p></details>"
        for i, (q, a) in enumerate(p["faq"])
    )
    names = dict(NAV + EXTRA + INDUSTRIES)
    rel = "".join(f'<a href="{prefix}{r}">{esc(names[r])}</a>' for r in p["related"])
    return f"""<!doctype html>
<html lang="zh-HK">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(p["title"])}</title>
<meta name="description" content="{esc(p["desc"])}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Just Vibing Media">
<meta property="og:title" content="{esc(p["title"])}">
<meta property="og:description" content="{esc(p["desc"])}">
<meta property="og:url" content="{url}">
<meta property="og:locale" content="zh_HK">
<meta property="og:image" content="{BASE}img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="{prefix}img/favicon-32.png">
<link rel="apple-touch-icon" href="{prefix}img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+HK:wght@400;700;900&family=Archivo+Black&family=JetBrains+Mono:wght@500&display=swap">
<link rel="stylesheet" href="{prefix}assets/site.css?v=3">
<script type="application/ld+json">
{json.dumps(ld, ensure_ascii=False, indent=1)}
</script>
</head>
<body>
{nav_html(prefix)}
<main>
<header class="top"><div class="wrap">
<p class="crumbs">{crumb_html}</p>
<p class="eyebrow">{esc(p["eyebrow"])}</p>
<h1>{esc(p["h1"])}</h1>
<p class="lede">{esc(p["lede"])}</p>
<a class="btn" href="{WA}" target="_blank" rel="noopener">WhatsApp 免費諮詢 →</a>
</div></header>
<section class="paper"><div class="wrap">
{blocks}<h2>相關服務</h2>
<div class="rel">{rel}<a href="{prefix}#pricing">收費：首月 HK$3,500 起</a></div>
</div></section>
<section><div class="wrap faq">
<h2>常見問題</h2>
{faq}
</div></section>
<section class="cta"><div class="wrap">
<h2>想知你間舖可以點做？</h2>
<p>WhatsApp 5993 2444 或 email {EMAIL}，講聲「診斷」，我哋免費幫你睇一次。</p>
<a class="btn" href="{WA}" target="_blank" rel="noopener">WhatsApp 我哋 →</a>
</div></section>
</main>
<footer><div class="wrap"><nav aria-label="全部服務">{footer_links(prefix)}</nav>
<span>© 2026 Just Vibing Media（JVM）· 香港 · WhatsApp 5993 2444 · {EMAIL}</span></div></footer>
</body>
</html>
"""


def iso_dur(sec):
    m, s = divmod(int(round(sec)), 60)
    return f"PT{m}M{s}S" if m else f"PT{s}S"


def render_work():
    prefix = "../"
    url = BASE + "work/"
    title = "作品｜AI 短劇・品牌宣傳片・真人實拍短片｜Just Vibing Media"
    desc = "JVM 幫香港本地品牌做過嘅短片：廣東話 AI 短劇、分店宣傳片同真人實拍紀錄片。"
    videos = []
    for g in WORKS:
        for vid, name in g["items"]:
            if vid.startswith("ig:"):
                continue
            sec, date = META[vid]
            videos.append({
                "@type": "VideoObject",
                "name": f"{g['client']}｜{name}",
                "description": g["blurb"],
                "thumbnailUrl": f"{url}v/{vid}.jpg",
                "contentUrl": f"{url}v/{vid}.mp4",
                "uploadDate": date,
                "duration": iso_dur(sec),
                "inLanguage": "yue",
            })
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {"@type": "CollectionPage", "name": title, "url": url, "inLanguage": "zh-HK", "publisher": ORG,
             "hasPart": videos},
            crumbs_ld([("首頁", BASE), ("作品", url)]),
        ],
    }
    chips = "".join(f'<a href="#{g["id"]}">{esc(g["client"])}</a>' for g in WORKS)
    sections = ""
    for g in WORKS:
        cards = "".join(
            (f'<figure><a class="ig" href="https://www.instagram.com/reel/{vid[3:]}/" target="_blank" rel="noopener">'
             f'<img src="v/{IG_POSTERS[vid[3:]]}" alt="{esc(name)}" loading="lazy"><span>▶ 喺 IG 睇</span></a>'
             if vid.startswith("ig:") else
             f'<figure><video controls playsinline preload="none" poster="v/{vid}.jpg">'
             f'<source src="v/{vid}.mp4" type="video/mp4"></video>')
            + f'<figcaption>{esc(name)}</figcaption></figure>'
            for vid, name in g["items"]
        )
        sections += f"""<section class="paper series" id="{g['id']}"><div class="wrap">
<span class="tag">{esc(g['tag'])}</span>
<h2>{esc(g['client'])}</h2>
<p>{esc(g['blurb'])}</p>
<div class="reels">{cards}</div>
</div></section>
"""
    return head(title, desc, url, prefix, ld) + f"""<header class="top"><div class="wrap">
<p class="crumbs"><a href="{prefix}">首頁</a> / 作品</p>
<p class="eyebrow">作品</p>
<h1>我哋做過嘅片</h1>
<div class="chips">{chips}</div>
</div></header>
""" + sections + tail(prefix)


def main():
    os.makedirs("assets", exist_ok=True)
    with open("assets/site.css", "w") as f:
        f.write(CSS.strip() + "\n")
    for p in PAGES:
        os.makedirs(p["slug"], exist_ok=True)
        with open(os.path.join(p["slug"], "index.html"), "w") as f:
            f.write(render(p))
    os.makedirs("blog", exist_ok=True)
    with open("blog/index.html", "w") as f:
        f.write(render_blog_index())
    for a in ARTICLES:
        os.makedirs(a["slug"], exist_ok=True)
        with open(os.path.join(a["slug"], "index.html"), "w") as f:
            f.write(render_article(a))
    os.makedirs("work", exist_ok=True)
    with open("work/index.html", "w") as f:
        f.write(render_work())
    urls = [BASE] + [BASE + p["slug"] for p in PAGES] + [BASE + "work/", BASE + "blog/"] + [BASE + a["slug"] for a in ARTICLES]
    body = "".join(f"  <url><loc>{u}</loc><lastmod>{LASTMOD}</lastmod></url>\n" for u in urls)
    with open("sitemap.xml", "w") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n'
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "</urlset>\n")
    print(len(PAGES), "pages,", len(ARTICLES), "articles")


if __name__ == "__main__":
    main()
