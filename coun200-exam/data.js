/* COUN200 revision content (based on lecturer Joe WONG's slides L1–L12).
   TOPICS = notes; MCQ = {t,q,o,a,e}; SAQ = {t,c,q,m,p,a}.
   「課本補充」= not on slides, standard Corey content. */
const TONY = "Tony, 23, is a journalism student. Recently he feels very anxious about his studies, often feels nauseous and cannot sleep. His parents have high expectations of his academic results, are disappointed in him and often praise his elder sister instead. A teacher threw away a card he had made for her, and during his internship a friend he trusted took credit for his work. Now he studies all night before deadlines and has started skipping classes; when he skips class he feels relaxed. Tony is hardworking, was smart enough to be admitted to his bachelor programme, and is good at piano and table tennis. (Case summarised for practice.)";

window.TOPICS = [
{id:"5ps", lec:"L1 Case Conceptualization", title:"5Ps Case Conceptualization", zh:"個案概念化：5P 模式",
html:`
<p><b>Case conceptualization</b>：收集 client 嘅背景、現時困難同目標，用<b>理論框架</b>去理解底層問題，將 client 嘅經驗組織成一個有條理嘅框架，去理解佢嘅 presenting concerns。</p>
<ul><li><b>點解重要：</b>搵出影響 presenting concerns 嘅底層困難；設計 tailor-made treatment plan；揀合適治療框架；監察輔導進程。</li>
<li><b>冰山比喻：</b>表面睇到嘅係說話、態度、身體語言；水底係信念、價值觀、偏見、經歷、感受。</li>
<li><b>流程：</b>第 1 節 intake（同意、建立關係、presenting problem、初步概念化）→ 第 2–4 節擴展概念化 → 第 5 節起介入 → 最後一節 termination。</li></ul>
<table><tr><th>P</th><th>老師定義</th><th>問自己</th></tr>
<tr><td><b>Presenting</b> concerns</td><td>What is the major concern/issue of client?<br><span class="zh">案主主要嘅困擾／問題係乜？</span></td><td>佢而家主要困擾係乜？</td></tr>
<tr><td><b>Predisposing</b> factors</td><td>Any childhood or genetic factors that affect current concerns?<br><span class="zh">有冇童年或遺傳因素影響而家嘅困擾？</span></td><td>早期／遺傳因素？</td></tr>
<tr><td><b>Precipitating</b> factors</td><td>Trigger of current concerns<br><span class="zh">觸發而家困擾嘅事件</span></td><td>觸發點係乜？</td></tr>
<tr><td><b>Perpetuating</b> factors</td><td>Factors that maintain current concerns<br><span class="zh">令困擾持續嘅因素</span></td><td>乜嘢令問題持續？</td></tr>
<tr><td><b>Protective</b> factors</td><td>Client's strengths, resources or environmental factors that help<br><span class="zh">案主嘅強項、資源或有幫助嘅環境因素</span></td><td>有咩強項同資源？</td></tr></table>
<h3>老師嘅 Tony 示範答案</h3>
<ul><li><b>Presenting：</b>academic anxiety；nausea、poor sleep。</li>
<li><b>Predisposing：</b>父母對佢學業嘅期望同失望；同兄弟姊妹比較。</li>
<li><b>Precipitating：</b>實習期間被朋友出賣（friend's betrayal during internship）；亦可補充老師丟咗佢張卡。</li>
<li><b>Perpetuating：</b>學業壓力、通宵溫書嘅唔健康模式、逃學。</li>
<li><b>Protective：</b>勤力；夠聰明入到大學課程；識彈琴、打乒乓波。</li></ul>
<div class="key"><b>Sarah 個案教訓：</b>如果概念化只講「佢嘅問題純粹係學業壓力同社交困難」，就太表面，定出嚟嘅目標都會好淺。要望到水底：佢嘅 <b>underlying needs / desires</b>，再由嗰度定目標。<br><b>答題技巧：</b>每個 P 都引用個案細節；perpetuating 可以用理論解釋（例如逃學令焦慮即時消失 → negative reinforcement）。</div>`},

{id:"freud", lec:"L2 Psychoanalytic Therapy", title:"Freud: Unconscious & Personality", zh:"佛洛依德：潛意識、人格結構",
html:`
<h3>View of human nature 人性觀</h3>
<ul><li>"Behavior is determined by <b>irrational forces, unconscious motivations, and biological and instinctual drives</b>."<br><span class="zh">行為由非理性力量、潛意識動機、生物及本能驅力決定（決定論 deterministic）。</span></li>
<li>行為大多受潛意識影響（unconscious motivation、本能、衝動同禁制嘅衝突、defense mechanism），亦由<b>早期發展（童年經驗）</b>塑造。</li>
<li><b>Life instincts</b>：求生存、成長、創造、快樂（libido）。<b>Death instincts</b>：攻擊驅力，潛意識想死或傷害自己／他人。</li></ul>
<h3>Structure of personality 人格結構</h3>
<table><tr><th>部分</th><th>原則</th><th>老師比喻／特徵</th></tr>
<tr><td><b>Id</b></td><td>Pleasure principle</td><td>"Demanding child"；追求本能需要、避免痛苦；大部分喺潛意識</td></tr>
<tr><td><b>Ego</b></td><td>Reality principle</td><td>"Traffic cop"；用現實、邏輯思考定計劃；控制意識同人格</td></tr>
<tr><td><b>Superego</b></td><td>Moral principle</td><td>"Judge"；抑制 id 衝動，推 ego 追求道德目標</td></tr></table>
<h3>The unconscious 潛意識（everything comes from the unconscious 一切源於潛意識）</h3>
<ul><li>心靈好似冰山，大部分喺水面以下。潛意識儲存所有經驗、記憶同<b>被壓抑嘅材料</b>。</li>
<li>需要同動機往往唔受意識控制；潛意識係 <b>neurotic symptoms and behaviours 嘅根源</b>。</li>
<li>證據：夢、口誤（slips of the tongue）、催眠後暗示、free association 同投射測驗嘅材料。</li></ul>
<h3>Anxiety 焦慮</h3>
<ul><li>由壓抑咗嘅感受、記憶、慾望、經驗而嚟嘅恐懼感；源自 id、ego、superego 之間嘅衝突。</li>
<li><b>當 ego 控制唔到焦慮，就會用 ego-defense behaviour。</b></li></ul>
<h3>Psychosexual stages 心性發展階段</h3>
<p>Oral (0–1，信任) → Anal (1–3，獨立、表達負面情緒) → Phallic (3–6，Oedipus / Electra complex) → Latency (6–12，社交) → Genital (12+)。<b>Fixation</b>：某階段滿足太少或太多 → 停滯，去唔到下一階段。</p>
<h3>Therapy goals & techniques 治療目標同技巧</h3>
<ul><li>目標：<b>make the unconscious conscious</b>（令潛意識變成意識，得到 insight 洞察）；<b>strengthen the ego</b>（強化自我，令行為更基於現實）。</li>
<li><b>Free association</b>（核心技巧，乜都講、唔審查）；<b>interpretation</b>；<b>dream analysis</b>（"royal road to the unconscious"；latent content ＝ 隱藏象徵意義，manifest content ＝ 可接受嘅表面內容）；投射測驗（Rorschach、TAT、House-Tree-Person）。</li></ul>
<h3>Contributions / Limitations 貢獻／限制</h3>
<ul><li><b>貢獻：</b>詳細描述人格結構；令「潛意識」成為行為決定因素（transference、countertransference、resistance、anxiety、defense）。</li>
<li><b>限制：</b>訓練同治療過程好長；忽略文化同人際因素；較難應用喺日常生活問題；可驗證性同實證效度弱。</li></ul>`},

{id:"defense", lec:"L2 Psychoanalytic Therapy", title:"Ego Defense Mechanisms", zh:"自我防衛機制",
html:`
<p>Ego-defense mechanisms：幫人應付焦慮、防止 ego 被淹沒；係有適應價值嘅正常行為。</p>
<div class="key"><b>兩個共同特徵（必背）：</b>① They <b>deny or distort reality</b> 否認或扭曲現實；② They <b>operate on an unconscious level</b> 喺潛意識層面運作。<br>當佢變成逃避現實嘅<b>生活模式</b>，就會出問題。</div>
<h3>老師講義列出嘅 7 個</h3>
<table><tr><th>機制</th><th>定義</th><th>老師例子</th></tr>
<tr><td><b>Repression</b></td><td>潛意識地將威脅／痛苦嘅思想感受擋出意識</td><td>忘記童年被虐待嘅經歷</td></tr>
<tr><td><b>Denial</b></td><td>閉起眼唔睇或扭曲具威脅性嘅現實</td><td>無視癌症等嚴重病徵</td></tr>
<tr><td><b>Projection</b></td><td>將自己唔接受嘅思想、感受、慾望歸咎他人</td><td>指控別人有其實係自己嘅性衝動</td></tr>
<tr><td><b>Rationalization</b></td><td>製造「好理由」去解釋受傷嘅自尊</td><td>升唔到職就話其實唔想升</td></tr>
<tr><td><b>Displacement</b></td><td>將情緒由原本威脅對象轉去較安全嘅對象</td><td>返工唔開心，返屋企發洩落仔女度</td></tr>
<tr><td><b>Regression</b></td><td>退返孩子氣、不成熟行為去應付焦慮</td><td>極大壓力下變得過度依賴</td></tr>
<tr><td><b>Compensation</b></td><td>喺另一方面做出成就，掩飾缺點</td><td>拼命讀好書，等人睇唔到自己不足之處</td></tr></table>
<h3>課本補充（講義冇，但可能用到）</h3>
<ul><li><b>Reaction formation</b>：表現同真實衝動相反嘅行為（對憎嘅人特別好；傷心時微笑）。</li>
<li><b>Sublimation</b>：將性／攻擊能量轉去社會接受嘅途徑（打拳、運動）。</li>
<li><b>Intellectualization</b>：用抽象理性分析避開情緒。</li>
<li><b>Introjection</b>：將別人嘅價值觀「吞」入嚟當自己嘅。<b>Identification</b>：認同成功人士／團體提升自我價值。</li></ul>
<div class="key"><b>老師例題："Client smiles when sad — any defence? Analyse."</b><br>
① 講義角度：微笑講傷心事係 <b>inappropriate affect</b>，屬 <b>resistance</b> 嘅臨床表現（講義亦列 "frequent cheerful hours"）。<br>
② 背後嘅 defense：<b>denial</b>（唔承認痛苦）；亦可提 <b>reaction formation</b>（表現相反情緒，課本補充）。<br>
③ 解釋：defense 喺潛意識運作，扭曲現實去減低焦慮，保護 ego 唔被痛苦淹沒。<br>
④ 輔導員：唔硬拆，溫和指出不一致，探索同詮釋 resistance，令被壓抑嘅感受浮面，再 working through。</div>`},

{id:"relationship", lec:"L2–L3 Psychoanalytic Therapy", title:"Therapist–Client Relationship", zh:"治療關係：移情、反移情、阻抗、修通",
html:`
<h3>Therapist's role: blank screen 治療師角色：空白屏幕</h3>
<ul><li>匿名、不批判嘅立場；避免 self-disclosure；<b>促進 transference 出現</b>。</li>
<li>Psychodynamic therapy 係精簡、縮短咗嘅古典精神分析。</li></ul>
<table><tr><th>概念</th><th>老師定義</th><th>例子</th></tr>
<tr><td><b>Transference</b></td><td>Client's unconscious shifting of feelings, attitudes and fantasies <b>to the therapist</b>.<br><span class="zh">案主潛意識地將感受、態度同幻想轉移到治療師身上；係對過去重要他人嘅潛意識反應。</span></td><td>Client 覺得輔導員好似佢嚴厲嘅爸爸，對輔導員發脾氣</td></tr>
<tr><td><b>Countertransference</b></td><td><b>Therapist's own unconscious emotional responses/reactions to the client</b>.<br><span class="zh">治療師自己對案主嘅潛意識情緒反應（將自己感受投射到案主身上）。</span></td><td>輔導員見 client 似自己細佬，變得過度保護</td></tr>
<tr><td><b>Resistance</b></td><td>任何思想、感受、態度，凡係妨礙治療、唔願帶出潛意識材料；要探索佢，令 client 覺察被壓抑嘅衝動同感受</td><td>遲到、一講爸爸就轉話題</td></tr>
<tr><td><b>Working-through</b></td><td>深入探索潛意識材料同防衛（多數源於童年），從而產生改變</td><td>反覆探索同一童年衝突，直至 insight 變成行為改變</td></tr></table>
<h3>Resistance 嘅臨床表現（L3）</h3>
<p>Silence；affect（冷漠、抽離、<b>不恰當情緒</b>）；姿勢僵硬或動作過多；停留喺某段時間；講瑣事或外在事件；迴避話題；<b>遲到、缺席</b>；有意識嘅秘密；<b>frequent cheerful hours</b>。</p>
<ul><li><b>Analysis of transference</b> 移情分析：achieve here-and-now insight into the influence of the past on present functioning（喺此時此地洞察過去點樣影響而家）。</li>
<li>處理 countertransference：自我覺察、supervision、個人治療（L1：新手輔導員要學識覺察自己嘅 countertransference）。</li></ul>
<div class="key">記法：<b>Trans</b>ference ＝ client → therapist；<b>Counter</b>transference ＝ therapist → client（反方向）。</div>`},

{id:"jung", lec:"L2 (marginal)", title:"Jung & Adler (quick look)", zh:"榮格、阿德勒（輕輕睇）",
html:`
<p>講義只係一兩行帶過，快速溫就得。</p>
<ul><li><b>Jung：</b><b>collective unconscious</b>（全人類共有嘅原始意象）同 <b>archetypes</b>：
 <ul><li><b>Persona</b>：面具、對外形象</li><li><b>Anima / Animus</b>：男性內在女性面／女性內在男性面</li><li><b>Shadow</b>：黑暗面，"most dangerous & powerful archetype"（最危險、最強大嘅原型）</li></ul>
 目標：<b>individuation</b>（整合成完整嘅自己）。</li>
<li><b>Adler：</b>inferiority feelings、social interest、lifestyle、birth order、life tasks（社交、愛情婚姻、職業）。Adler 亦係最早嘅家庭治療實踐者之一（family constellation）。</li></ul>`},

{id:"bt", lec:"L4 Behaviour Therapy", title:"Behaviour Therapy", zh:"行為治療：行為係學返嚟",
html:`
<h3>Key concepts 主要概念</h3>
<ul><li>CBT 嘅第一浪；著重<b>可直接觀察嘅行為、現時嘅決定因素、學習經驗</b>。</li>
<li><b>"Behaviours are learnt"</b>（行為係學返嚟）→ 可以 unlearn / relearn（忘記／重新學習）；行動導向、有實證（焦慮、抑鬱、濫藥、PTSD）。</li></ul>
<h3>Three learning approaches 三種學習方式</h3>
<ul><li><b>Classical conditioning</b>：透過配對產生反應，行為自動經聯想學會（US、UR、CS、CR、neutral stimulus；Pavlov 隻狗）。</li>
<li><b>Operant conditioning</b>：行為受後果影響（Skinner）。</li>
<li><b>Social learning</b>：透過觀察、模仿、modelling 學習，即使冇直接經驗都學到（Bandura）。</li></ul>
<h3>Reinforcement & Punishment 強化同懲罰</h3>
<table><tr><th></th><th>Positive（加）</th><th>Negative（減）</th></tr>
<tr><td><b>Reinforcement</b><br>令好行為 ↑</td><td><b>Positive reinforcement</b>：加入有價值嘅嘢。例：做完功課有多啲玩時間；獎勵、讚賞</td><td><b>Negative reinforcement</b>：移走唔開心嘅嘢。例：取消 quiz；提供舒服溫書環境移走滋擾</td></tr>
<tr><td><b>Punishment</b><br>令壞行為 ↓</td><td><b>Positive punishment</b>：加入唔開心嘅嘢。例：警告信；犯家規要做家務</td><td><b>Negative punishment</b>：移走有價值嘅嘢。例：冇做功課就冇得用手機</td></tr></table>
<div class="key">考試陷阱：negative ＝ <b>移走</b>，唔係「壞」。Negative reinforcement 都係令行為<b>增加</b>，唔係懲罰。</div>
<h3>ABC model 行為 ABC 模式（functional assessment 功能評估）</h3>
<ul><li><b>A — Antecedent</b>：行為之前嘅事件／情境。<b>B — Behaviour</b>：行為反應。<b>C — Consequence</b>：行為後果。</li>
<li>例：「半夜碌手機」— A：溫完書好攰／有通知；B：碌到 2 點；C：短暫放鬆（強化）＋第二朝好攰。</li></ul>
<h3>Therapeutic goals 治療目標</h3>
<p>增加個人選擇、學新適應行為、消除不適應行為。目標要<b>具體、可量度、雙方同意、實際</b>（"I want to be fit" 太含糊；"每日跑一次馬拉松" 唔實際）。</p>
<h3>Techniques 技巧</h3>
<ul><li><b>Relaxation</b>（progressive muscle relaxation、呼吸）</li>
<li><b>Systematic desensitization</b>：基於 classical conditioning；學放鬆 → 逐步（想像）接觸引發焦慮嘅情境 → 脫敏。</li>
<li><b>Exposure therapy</b>：imaginal、in vivo、<b>flooding</b>（強烈長時間暴露直至焦慮下降）。</li>
<li><b>EMDR</b>：加入快速眼球移動嘅暴露治療，用於創傷／PTSD。</li>
<li><b>Social skills training</b>：psychoeducation、modelling、behaviour rehearsal。</li></ul>`},

{id:"ct", lec:"L4 Cognitive Therapy", title:"Beck's CT: Cognitive Triad & Distortions", zh:"認知治療：認知三角、認知扭曲",
html:`
<ul><li>人點樣<b>感受同行為</b>，受佢點樣<b>理解同賦予經驗意義</b>影響；思想、情緒、身體感覺、行為互相連繫。</li>
<li>心理困擾係「正常適應功能嘅誇大」；主因係 <b>faulty information processing</b>，解讀錯誤叫做 <b>cognitive distortions</b>。信念唔改，問題容易復發。</li></ul>
<h3>Negative cognitive triad 負面認知三角（維持抑鬱）</h3>
<ul><li><b>Self</b>（自我批評）："I am a lousy person."（我係個差勁嘅人）</li><li><b>World</b>（悲觀）："Bad things are bound to happen to me."（壞事一定會發生喺我身上）</li><li><b>Future</b>（絕望）："It isn't going to improve."（將來唔會好轉）</li></ul>
<h3>Cognitive distortions 認知扭曲（講義 7 個）</h3>
<table><tr><th>扭曲</th><th>中文</th><th>意思</th></tr>
<tr><td><b>Arbitrary inference</b></td><td>任意推論</td><td>冇或好少證據就落結論</td></tr>
<tr><td><b>Selective abstraction</b></td><td>選擇性概念</td><td>只憑一個細節落結論，忽略其他資料</td></tr>
<tr><td><b>Overgeneralization</b></td><td>過度概括</td><td>由單一事件得出極端、廣泛嘅結論</td></tr>
<tr><td><b>Personalization</b></td><td>個人化</td><td>冇根據咁將外在事件同自己扯上關係（"this is my fault"）</td></tr>
<tr><td><b>Labeling & mislabeling</b></td><td>標籤和錯誤標籤</td><td>用缺點同過去錯誤定義自己身份</td></tr>
<tr><td><b>Dichotomous thinking</b></td><td>二分法思維</td><td>非黑即白、all-or-nothing</td></tr>
<tr><td><b>Magnification & minimization</b></td><td>放大和縮小</td><td>小事化大（making a mountain out of a molehill）；淡化正面嘢</td></tr></table>
<h3>講義練習題（參考答案）</h3>
<ul><li>"I failed one quiz, I'll never be good at psychology."（一次小測唔合格，我永遠都讀唔好心理學） → overgeneralization</li>
<li>"My friend didn't reply. She must secretly hate me."（朋友冇回覆，佢一定暗地裡憎我） → arbitrary inference</li>
<li>"I forgot one homework. I'm such a loser."（漏咗一份功課，我真係廢） → labeling</li>
<li>"I spilled coffee, the whole day is ruined."（倒瀉咗杯咖啡，成日都完蛋） → magnification</li>
<li>"I'm not perfect, I'm a complete failure."（我唔完美，即係徹底失敗） → dichotomous thinking</li>
<li>"My friend looked upset, it must be my fault."（朋友好似唔開心，一定係我嘅錯） → personalization</li></ul>
<h3>Automatic thoughts & techniques 自動思想同技巧</h3>
<ul><li>Automatic thoughts：被觸發時自動出現，源自底層信念，令 distortions 顯現；唔好詮釋，要探索其意義。</li>
<li>技巧：<b>Socratic dialogue / questioning</b>（guided discovery、collaborative empiricism、downward arrow；好奇唔批判）、thought records、activity scheduling、behavioural experiment、behavioural rehearsal、skill training。</li></ul>`},

{id:"rebt", lec:"L4 REBT", title:"Ellis's REBT: ABCDE", zh:"理情行為治療：ABCDE",
html:`
<ul><li>認知、情緒、行為互為因果；REBT 高度認知、<b>directive</b>。</li>
<li>人喺童年由重要他人學到 irrational beliefs；將「想要」變成教條式嘅 <b>"shoulds, musts, oughts"</b>。</li></ul>
<h3>Three basic musts 三個基本「一定要」</h3>
<ol><li>"I <b>must</b> do well and be loved and approved by others."<br><span class="zh">我一定要做得好，一定要被人愛同認同。</span></li><li>"Other people <b>must</b> treat me fairly, kindly and well."<br><span class="zh">其他人一定要公平、友善噉對我。</span></li><li>"The world and my living conditions <b>must</b> be comfortable, gratifying and just."<br><span class="zh">世界同我嘅生活環境一定要舒適、令人滿足同公平。</span></li></ol>
<p><b>Should statement</b>：對自己／他人應該點做有固定諗法，期望落空時高估有幾差。例：女仔堅持男朋友一定要同前度斷晒聯絡。</p>
<h3>ABCDE ABCDE 模式</h3>
<table><tr><th></th><th>意思</th><th>老師例子</th></tr>
<tr><td><b>A</b> Activating event</td><td>觸發事件／逆境</td><td>離婚</td></tr>
<tr><td><b>B</b> Belief</td><td>對 A 嘅（非理性）信念，<b>主要造成 C</b></td><td>覺得係被拒絕、自己失敗</td></tr>
<tr><td><b>C</b> Consequence</td><td>情緒同行為後果</td><td>因失敗感而抑鬱</td></tr>
<tr><td><b>D</b> Disputing</td><td>挑戰 "must / should / ought"</td><td>「離婚等於我係失敗者？證據呢？」</td></tr>
<tr><td><b>E</b> Effective belief</td><td>建立新嘅有效信念</td><td>「段婚姻唔成功，唔代表我冇價值」</td></tr></table>
<div class="key">重點：係 <b>B 而唔係 A</b> 導致 C。</div>
<h3>Goals / process / techniques 目標／過程／技巧</h3>
<ul><li>目標：將失功能情緒行為變健康；達到 <b>USA</b>（無條件自我接納）、<b>UOA</b>（接納他人）、<b>ULA</b>（接納人生）。</li>
<li>過程：指出 client 吸收咗嘅 shoulds/musts → 示範佢點樣用不合邏輯思考維持困擾 → 改變思考 → 建立理性人生哲學。</li>
<li>技巧（multimodal）：認知（改語言、心理教育、功課、disputing）；情緒（rational emotive imagery、幽默、角色扮演、shame-attacking exercises）；行為（BT 技巧）。</li></ul>`},

{id:"cbt5", lec:"L4–L5 CBT", title:"CBT Five-Factor Model", zh:"CBT 五因素模式",
html:`
<p>用嚟<b>界定／描述 client 處境</b>。五個因素互相影響，一個變其他都會變；environment 係包住其他四個嘅背景。</p>
<table><tr><th>因素</th><th>講義建議介入</th></tr>
<tr><td><b>Environment / life situation</b></td><td>講義冇列（課本補充：problem solving、改變處境、心理教育、聯絡家人／學校）</td></tr>
<tr><td><b>Thoughts</b></td><td>Socratic questioning、reframing、labelling of distortion、thought record</td></tr>
<tr><td><b>Moods (emotions)</b></td><td>Relaxation practice、activity record</td></tr>
<tr><td><b>Behaviours</b></td><td>Problem solving、social skills training、role-play、behavioural rehearsal、activity record</td></tr>
<tr><td><b>Physical reactions</b></td><td>Relaxation practice、systematic desensitization、behavioural experimentation</td></tr></table>
<p><b>CBT case conceptualization 鏈：</b>early experience → event/situation → cognitive distortion / irrational belief → thought → emotion / body sensation / behaviour。</p>
<div class="key"><b>答題範本（Tony）：</b><br>
Environment：考試期、父母壓力、實習被朋友出賣<br>
Thoughts："I'll fail and disappoint everyone"（指出 distortion，例如 overgeneralization）<br>
Moods：焦慮 80/100、情緒低落<br>
Behaviours：通宵溫書、逃學、避開朋友<br>
Physical：作嘔、瞓得差<br>
然後講互相影響（惡性循環）＋ 每個因素配一個介入。</div>
<h3>支援工具（L5）</h3>
<ul><li>Relaxation：呼吸（防過度換氣、grounding）、5 Finger Breathing、<b>5-4-3-2-1 grounding</b>、guided imagery、progressive muscle relaxation。</li>
<li><b>Activity record</b>（behavioural activation）：每小時記活動、情緒 0–100 評分，然後安排多啲帶嚟快樂同成就感嘅活動。</li>
<li>Worksheet "Weighing My Options"：改變行為嘅利弊。</li></ul>
<h3>CBT contributions / limitations CBT 貢獻／限制</h3>
<ul><li>貢獻：結合認知、情緒、行為技巧；大量研究支持。</li>
<li>限制：輕視情緒；唔理潛意識同底層衝突；低估 insight；對部分 client 太結構化。</li></ul>`},

{id:"pct", lec:"L6–L7 Person-Centred Therapy", title:"Person-Centred Therapy (Carl Rogers)", zh:"以人為本治療",
html:`
<ul><li>人本取向著重：<b>治療師嘅個人特質</b>、<b>治療關係嘅質素</b>、個人<b>自我導向成長嘅能力</b>。</li>
<li>挑戰「輔導員最識」嘅假設：client 係自己嘅專家；唔靠建議、教導、詮釋，而係提供安全空間。</li>
<li>發展四期：nondirective → client-centered → necessary & sufficient conditions → person-centered。</li></ul>
<h3>View of human nature 人性觀</h3>
<ul><li>人本質上<b>值得信任、正面</b>，有能力改變。</li>
<li><b>Actualizing tendency</b>：與生俱來自我導向改變嘅能力，向住最好嘅自己。環境啱就會向前行 → 治療師要營造 <b>growth-promoting climate</b>。</li></ul>
<h3>Key concepts 主要概念</h3>
<ul><li><b>Phenomenological view</b>：一個人對世界嘅感知 ＝ 佢嘅現實（subjective reality）。</li>
<li><b>Self-concept</b>：「我係邊個？」點樣睇自己。</li>
<li><b>Congruence</b>：ideal / perceived self 同實際經驗吻合（我覺得自己誠實，朋友都話我誠實）。</li>
<li><b>Incongruence</b>：經驗唔符合 self-concept（我覺得自己好人，但人哋話我殘忍）→ <b>困擾嘅原因</b>：經驗被視為威脅，唔被整合。</li>
<li><b>Conditions of worth</b>：「要符合咩條件先覺得自己有價值」（考 A？賺大錢？靚？）。例：父母只喺仔女考 A 時先愛佢 → 內化 → 「我考第一先值得被愛」。</li></ul>
<div class="key"><b>Counsellor's attitude is the MOST important element</b>（輔導員嘅態度係最重要嘅元素）——態度同關係比技巧重要。</div>
<h3>3 core conditions 三個核心條件（growth-promoting climate 促進成長嘅氣氛）</h3>
<table><tr><th>條件</th><th>意思</th></tr>
<tr><td><b>Congruence</b>（genuineness / realness）</td><td>治療師真實、表裡如一，可以坦白表達感受（"I don't like you beating others." 我唔鍾意你打人）；感覺一樣做另一樣會阻礙輔導</td></tr>
<tr><td><b>Unconditional positive regard</b>（acceptance & caring）</td><td>深切真誠關懷 client 呢個人，唔批判；"I don't like you beating others, <b>but I accept you as a person</b>."（我唔鍾意你打人，但我接納你呢個人）</td></tr>
<tr><td><b>Accurate empathic understanding</b></td><td>PCT 嘅基石；好似 client 咁感受佢嘅主觀世界（put yourself in someone's shoes）。<b>Empathy = feel with（同佢一齊感受）；sympathy = feel sorry for（為佢感到可憐）</b></td></tr></table>
<h3>Six necessary & sufficient conditions 六個必要及充分條件</h3>
<ol><li>兩人有 psychological contact</li><li>Client 處於 incongruence（脆弱／焦慮）</li><li>治療師喺關係中 congruent</li><li>治療師有 UPR</li><li>治療師對 client 內在參照框架有 empathy 並表達出嚟</li><li>Client <b>感受到</b>呢份 empathy</li></ol>
<h3>Goals & process 目標同過程</h3>
<ul><li>幫 client 更獨立、整合，活得更真實；<b>治療師唔設目標、唔俾答案</b>，協助 client 自己定目標。</li>
<li>技巧：傳達三個核心條件、being with the client、immediacy、聆聽、reflection of feelings；L7：confrontation（針對 client 現象世界）、<b>tracking</b>、反映矛盾訊息。Microskills：attending、observing、open/closed questions、paraphrasing、summarising、reflection of feeling。</li>
<li>Group work：輔導員係 facilitator，唔係 leader。</li></ul>
<h3>Contributions 貢獻</h3>
<ul><li>建立以信任為本嘅治療關係，成為心理治療核心；UPR、empathy、genuineness 影響所有治療師；著重個人強項；重視研究實證；適用多種治療同場景。</li></ul>
<h3>Limitations 限制（講義 4 點）</h3>
<ul><li>缺乏具體改變技巧。</li><li>只用 reflection 會令治療師被動、冇行動。</li><li>Client 可能需要更多方向、結構同技巧。</li><li>核心條件易明難做。</li>
<li class="zh">（課本補充：文化上未必適合期望得到建議嘅集體主義 client——講義亦提過亞洲 client 傾向期望指導。）</li></ul>
<h3>比較表（L6）</h3>
<table><tr><th></th><th>PCT</th><th>CBT</th><th>Psychoanalysis</th></tr>
<tr><td>Human nature</td><td>傾向成為 fully functioning</td><td>容易有錯誤思考</td><td>由潛意識動機決定</td></tr>
<tr><td>Goal</td><td>提供安全氣氛條件</td><td>搵出並減少錯誤信念</td><td>令潛意識變意識</td></tr>
<tr><td>Relationship</td><td>治療師真誠、有同理心</td><td>治療師似老師</td><td>分析師做詮釋教導意義</td></tr>
<tr><td>Techniques</td><td>核心條件、reflection</td><td>Socratic questioning、thought record、功課</td><td>free association、詮釋、夢同移情分析</td></tr></table>`},

{id:"sfbt", lec:"L8–L9 SFBT", title:"Solution-Focused Brief Therapy", zh:"焦點解決短期治療",
html:`
<ul><li>de Shazer & Insoo Kim Berg（1980s）；後現代、<b>social constructionism</b>：冇絕對現實，現實由語言塑造；client 係自己生活嘅專家，同治療師共同建構新現實。</li>
<li>著重<b>將來、目標</b>；淡化過去，唔需要知道問題成因都可以解決；唔需要促進 insight；著重<b>行為改變</b>；目標由 client 決定；樂觀。</li>
<li>Key themes：<br>"If it isn't broken, don't fix it."（冇壞就唔好整）<br>"If it doesn't work, don't do it again — do something different."（唔得就唔好再做，試啲唔同嘅）<br>"Once you know what works, <b>do more of it</b>."（知道乜嘢有用，就做多啲）</li>
<li>每個問題都有<b>例外</b>；冇問題係恆常不變；細小改變帶來大改變。</li>
<li><b>Brief</b>：平均 3–8 節，最常見係 1 節；3–5 節成功率約 60%。</li>
<li><b>Solution-talk</b> 而唔係 problem-talk；治療師採取 <b>not-knowing position</b>。</li></ul>
<h3>Three client relationships 三種案主關係</h3>
<ul><li><b>Customer</b>：同治療師一齊搵解決方法。</li><li><b>Complainant</b>：唔願承擔角色，靠其他人改變。</li><li><b>Visitor</b>：因為其他人（配偶、父母）先嚟，未必覺得有問題。</li></ul>
<h3>Techniques 技巧</h3>
<table><tr><th>技巧</th><th>例子</th></tr>
<tr><td><b>Pretherapy change</b></td><td>「約咗見面之後，有冇留意到自己做咗啲咩令焦慮有分別？」</td></tr>
<tr><td><b>Exception questions</b></td><td>「有冇一次你冇平時咁 overwhelmed？」→ <b>amplify</b>：「你點做到？嗰陣有咩唔同？點先可以多啲發生？」</td></tr>
<tr><td><b>Miracle question</b>（招牌技巧）</td><td>「假設今晚你瞓緊覺時發生咗奇蹟，你帶嚟嘅問題解決咗，但你瞓緊唔知道……聽朝起身，有咩唔同會話俾你知奇蹟發生咗？」（慢慢講、停頓、用將來式）</td></tr>
<tr><td><b>Scaling questions</b></td><td>「0 至 10 分，你而家嘅焦慮係幾多分？」</td></tr>
<tr><td><b>Compliments</b></td><td>Direct：「我欣賞你嘅毅力，照計劃做到。」Indirect：「你點令佢發生？」「你點樣防止情況變差？」</td></tr>
<tr><td><b>Feedback</b></td><td>節尾休息 5–10 分鐘，整理訊息：exceptions、compliments、建議任務</td></tr></table>
<h3>Scaling 0–10 嘅意思</h3>
<ul><li>評估唔容易觀察嘅經驗（感受、情緒）；幫 client 留意自己為改變做緊乜；幫 client 發現自己<b>未有被問題完全打敗</b>。</li>
<li>「就算由 0 去到 1，都係進步、有分別。」</li>
<li>亦可問信心同意願：「你有幾大信心達到你嘅奇蹟？」「有幾願意付出努力？」</li>
<li>（課本補充）0 ＝ 最差／問題最嚴重；10 ＝ 奇蹟發生／目標達到。跟進：「點解係 3 唔係 0？」「去到 4 會係點？」</li></ul>
<h3>Well-formed goals 良好目標</h3>
<p>正面、具體、細小可達到、相關、對 client 重要；具體可量度嘅行為。模糊描述要澄清：「我生活失控」→「具體發生咗咩？」→「過去兩星期我冇一日準時返工。」</p>
<h3>Contributions / Limitations 貢獻／限制</h3>
<ul><li>貢獻：強項取向；唔怪責 client；問題形式令 client 用新角度睇自己；短而有效。</li>
<li>限制：容易機械式依賴幾個技巧；對治療關係重視不足。</li></ul>`},

{id:"family-systems", lec:"L10 Family Therapy", title:"Family Systems Perspective", zh:"家庭系統觀",
html:`
<ul><li>個人最好透過評估<b>家庭成員之間嘅互動</b>去理解；成員行為互相連繫；著重系統動力。</li>
<li>Symptoms are "often viewed as an <b>expression of habits and patterns within a family</b>"（症狀通常被視為家庭內習慣同模式嘅表現）。</li></ul>
<h3>成員問題行為可能（4 個假設）</h3>
<ol><li>對家庭有某種<b>作用</b></li><li>被家庭過程<b>無意中維持</b></li><li>反映家庭<b>無法有效運作</b></li><li>係<b>跨代失功能模式</b>嘅症狀</li></ol>
<h3>Individual vs systemic therapist（Ann，22 歲，抑鬱兩年）</h3>
<table><tr><th>Individual therapist</th><th>Systemic therapist</th></tr>
<tr><td>著重準確診斷（DSM-5-TR）</td><td>探索系統嘅家庭過程同規則（genogram）</td></tr>
<tr><td>即刻同 Ann 開始治療</td><td>邀請 Ann 家人一齊參與</td></tr>
<tr><td>著重成因、目的、認知／情緒／行為模式</td><td>著重令佢抑鬱「說得通」嘅家庭關係</td></tr>
<tr><td>關注 Ann 個人經驗</td><td>關注跨代意義、規則、文化、性別、更大系統</td></tr>
<tr><td>介入幫 Ann 應付</td><td>介入去改變 Ann 嘅處境（context）</td></tr></table>
<p class="zh">（課本補充：identified patient、circular causality、homeostasis。）</p>`},

{id:"structural", lec:"L10 Family Therapy", title:"Minuchin: Structural-Strategic Family Therapy", zh:"結構派（結構－策略）家庭治療",
html:`
<ul><li>著重家庭內嘅<b>互動模式</b>。</li>
<li><b>Goals：</b>減少失功能症狀；透過<b>修改家庭互動規則</b>同<b>建立更合適嘅界線</b>，帶來<b>結構改變</b>。加入消除不良行為嘅策略 → <b>structural-strategic approach</b>。</li></ul>
<h3>Key concepts 主要概念</h3>
<ul><li><b>Family structure</b>：家庭點樣組織自己；有權威、通常有 <b>hierarchy</b>；有規則（generic 人人跟、unique 針對個別成員）。</li>
<li><b>Subsystems</b>：spousal、parent、sibling、祖孫；互相影響角色同行為。</li>
<li><b>Boundaries</b>：分隔系統、次系統或個人嘅無形界線，保護系統完整。
 <ul><li><b>Clear</b>：清晰（健康）</li><li><b>Rigid</b>：權力等級，一方要跟另一方意見</li><li><b>Disengaged / distanced</b>（太 rigid）：成員冇表達關愛，疏離</li><li><b>Enmeshed / diffused</b>（太 diffuse）：成員過度入侵彼此空間，糾纏不清</li></ul>
 類型：physical、sexual、financial、emotional、intellectual。</li>
<li><b>Power difference</b>：成員對結果嘅影響力；失衡會令成員失去角色同身份。</li>
<li><b>Healthy structure</b>：清晰界線同次系統、權力規則、功能性角色同溝通。</li></ul>
<h3>Process & techniques 過程同技巧</h3>
<ul><li>評估：<b>genogram</b>（符號：conflict、cutoff、distance、enmeshed）。治療師被視為推動改變嘅專家。</li>
<li><b>Circular questions / reflection</b>：揭示成員嘅看法、人際影響同模式。</li>
<li><b>Enactment</b>：家人喺治療室演出平時喺屋企嘅互動。</li>
<li><b>Reframing</b>：俾事件新意義去帶來改變。</li>
<li><b>Restructuring</b>：重組家庭組織、劃界線。</li>
<li class="zh">課本補充：joining（加入家庭建立信任）、unbalancing（暫時企喺某成員一邊改變等級）、tracking。</li></ul>`},

{id:"bowen", lec:"L11 Family Therapy", title:"Bowen Multigenerational Family Therapy", zh:"鮑文跨代家庭治療",
html:`
<p>家庭最好用<b>三代角度</b>理解（Multigenerational Family Therapy）。</p>
<h3>講義 4 個 important concepts</h3>
<table><tr><th>概念</th><th>重點</th></tr>
<tr><td><b>1. Differentiation of self</b></td><td>"The ability to separate own <b>intellectual and emotional functioning</b>, intimacy and autonomy from family members"（將自己嘅理智同情緒功能、親密同自主，同家人分開嘅能力）——能夠同家庭分化、自己做決定、少受他人期望影響；承認家庭重要，但頂得住衝突同拒絕。精髓：<b>保持清晰自我而唔被家人影響</b>。<br>高分化：情緒穩定、理性、靈活解難；自覺、明白他人需要、界線有彈性。<br>低分化：控制唔到情緒、情緒主導決定；焦慮嘅關係、<b>emotional cut-off 或 fusion</b>、失去主體性；依賴他人認同 → 焦慮。</td></tr>
<tr><td><b>2. Triangulation</b></td><td>兩個成員之間張力高，<b>拉第三者入嚟減焦慮</b>（做中間人、轉移焦點）。例：夫妻將仔女拉入衝突。過程：主要關係有衝突 → 爭取仔女支持 → 仔女企一邊，同一方 enmeshed、同另一方疏離。若其中一方保持冷靜、同另外兩人情感連繫，三角可化解。</td></tr>
<tr><td><b>3. Family projection</b></td><td>父母將自己未解決嘅情緒問題傳到家庭成員身上，令佢被視為家庭問題嘅根源（"patient"）。過程：父母擔心仔女有某問題而過度關注 → 仔女真係出現問題 → 被視為問題來源。</td></tr>
<tr><td><b>4. Multigenerational transmission</b></td><td>模式、行為、動力同失功能<b>由一代傳到下一代</b>（未解決衝突、創傷、溝通模式）。</td></tr></table>
<h3>Four reactive patterns 四種反應模式</h3>
<ul><li><b>Emotional reactivity</b>：被情緒淹沒、反應過大。</li><li><b>Emotional cutoff</b>：情感上疏離家人。</li><li><b>Fusion</b>：同家人融合，分唔開自己。</li><li><b>Differentiation</b>：保持自己思想情緒，同時同家人保持情感連繫。</li></ul>
<h3>Goals & techniques 目標同技巧</h3>
<ul><li>目標：減低家庭長期焦慮；提升 differentiation of self；增加對家庭情緒系統嘅覺察，促進 <b>de-triangulation</b>。</li>
<li>技巧：<b>genogram</b>、family history revisit、<b>I-statements</b>（"I feel hurt when you don't listen to me"）、psychoeducation。</li></ul>`},

{id:"satir", lec:"L11–L12 Family Therapy", title:"Satir: Communication Styles, Sculpting, I-statements", zh:"薩提爾：溝通模式、家庭雕塑、I-statements",
html:`
<ul><li>Conjoint family therapy／<b>Human Validation Process Model</b>；著重溝通同情感經驗；跨代模式。</li>
<li>著重治療師同家庭嘅個人關係，<b>技巧次於關係</b>；"making contact"：一致、全然做人，幫成員以情感誠實溝通。</li></ul>
<h3>Key concepts 主要概念</h3>
<ul><li><b>Growth and change</b>：幫每個人成長，唔只係解決問題。</li><li><b>Family of origin</b>：原生家庭影響態度行為。</li><li><b>Awareness & expression of feelings</b>。</li>
<li><b>Self-esteem</b>：人主要驅力係提升自尊；<b>低自尊 → 失功能家庭系統同不一致嘅溝通模式</b>。</li></ul>
<h3>Communication styles 溝通模式</h3>
<table><tr><th>模式</th><th>講義定義</th><th>忽略（課本補充）</th></tr>
<tr><td><b>Placating</b> 討好</td><td>Please others to avoid conflict<br><span class="zh">取悅他人去避免衝突</span></td><td>忽略 self；「你話點就點」</td></tr>
<tr><td><b>Blaming</b> 指責</td><td>Find fault, dictating to protect oneself<br><span class="zh">挑剔、發號施令去保護自己</span></td><td>忽略 other；「全部係你錯」、指手指</td></tr>
<tr><td><b>Super-reasonable</b> 超理智</td><td>Strictly on logic and intellect, ignoring feelings<br><span class="zh">只講邏輯同理智，忽略感受</span></td><td>忽略 self + other；似電腦</td></tr>
<tr><td><b>Irrelevant</b> 打岔</td><td>Change subject to distract from tension<br><span class="zh">轉話題去分散緊張</span></td><td>忽略 self + other + context</td></tr>
<tr><td><b>Leveling / Congruent</b>（functional）</td><td>Communicate openly & honestly<br><span class="zh">坦誠開放噉溝通</span></td><td>顧及 self、other、context</td></tr></table>
<h3>Family sculpting 家庭雕塑（招牌技巧）</h3>
<p>將家人身體擺位去代表情感動力、角色同關係，令隱藏模式變得可見；揭示衝突、促進同理、啟發溝通改變。</p>
<ol><li>揀場景（例如晚飯時嘅爭執）</li><li>揀角色</li><li>擺出雕塑（placating、blaming、super-reasonable、irrelevant、leveling 姿勢）</li><li>處理：「呢個位置講咗你哋關係啲咩？」「你想點樣改變？」</li></ol>
<p>其他技巧：family drama、family metaphor、reframing、relabelling。</p>
<h3>I-statements 「我」訊息</h3>
<ul><li>用「我」表達自己感受同需要，而唔係指責對方（"You always…"）。Bowen 同 Satir 都用。</li>
<li>格式：<b>I feel ___ when ___ (because ___). I would like ___.</b></li>
<li>例："I feel hurt when you don't listen to me."（你唔聽我講嘢嗰陣，我覺得好受傷。）</li>
<li>作用：減少對方防衛，促進 congruent communication 同 differentiation。</li></ul>`}
];

window.MCQ = [
/* 5Ps */
{t:"5ps",q:"In the 5Ps model, 'trigger of current concerns' defines:",o:["Predisposing factors","Precipitating factors","Perpetuating factors","Protective factors"],a:1,e:"老師定義：precipitating ＝ trigger of current concerns。"},
{t:"5ps",q:"Childhood or genetic factors that affect current concerns are:",o:["Presenting concerns","Precipitating factors","Predisposing factors","Protective factors"],a:2,e:"Predisposing ＝ childhood or genetic factors。"},
{t:"5ps",q:"In the Tony case, his unhealthy night-study mode and skipping class are best classified as:",o:["Predisposing factors","Precipitating factors","Perpetuating factors","Protective factors"],a:2,e:"維持問題嘅因素 ＝ perpetuating（老師示範答案）。"},
{t:"5ps",q:"In the Tony case, a friend's betrayal during his internship is a:",o:["Precipitating factor","Predisposing factor","Protective factor","Presenting concern"],a:0,e:"觸發事件 ＝ precipitating。"},
{t:"5ps",q:"Tony's talents in piano and table tennis are:",o:["Perpetuating factors","Protective factors","Precipitating factors","Predisposing factors"],a:1,e:"強項同資源 ＝ protective。"},
{t:"5ps",q:"Tony's parents' high expectations and comparison with his sibling are:",o:["Predisposing factors","Precipitating factors","Protective factors","Perpetuating factors"],a:0,e:"早期家庭因素 ＝ predisposing。"},
{t:"5ps",q:"Which is NOT a reason case conceptualization is important?",o:["Identify underlying difficulties","Develop a tailor-made treatment plan","Monitor the counselling process","Give the client a diagnostic label to share with family"],a:3,e:"重要性：搵底層困難、度身訂造治療、揀框架、監察進程。"},
{t:"5ps",q:"'Sarah's concerns are solely due to academic stressors.' The main problem with this conceptualization is that it:",o:["Is too long","Stays at the surface and misses underlying needs/desires","Uses too much theory","Includes protective factors"],a:1,e:"Sarah 個案教訓：太表面，要望到底層需要。"},
/* Freud */
{t:"freud",q:"Freud's view of human nature is that behaviour is determined by:",o:["Free choice and responsibility","Irrational forces, unconscious motivations, and biological and instinctual drives","Faulty thinking only","Family boundaries"],a:1,e:"Freud：deterministic。"},
{t:"freud",q:"Which part of personality is described as the 'traffic cop'?",o:["Id","Ego","Superego","Persona"],a:1,e:"Ego ＝ traffic cop，按 reality principle。"},
{t:"freud",q:"The id is governed by the:",o:["Reality principle","Moral principle","Pleasure principle","Actualizing tendency"],a:2,e:"Id ＝ demanding child，pleasure principle。"},
{t:"freud",q:"The superego, described as the 'judge', operates on the:",o:["Pleasure principle","Moral principle","Reality principle","Principle of homeostasis"],a:1,e:"Superego ＝ judge，moral principle。"},
{t:"freud",q:"According to the lecture, the unconscious is:",o:["Irrelevant to symptoms","The root of neurotic symptoms and behaviours","Fully under conscious control","Only active in children"],a:1,e:"潛意識係 neurotic symptoms 嘅根源。"},
{t:"freud",q:"The two therapeutic goals of psychoanalysis are:",o:["Reinforce behaviour and extinguish symptoms","Make the unconscious conscious and strengthen the ego","Dispute beliefs and set homework","Change boundaries and hierarchy"],a:1,e:"Make unconscious conscious；strengthen the ego。"},
{t:"freud",q:"The 'central technique' of psychoanalysis, saying whatever comes to mind without censorship, is:",o:["Interpretation","Free association","Dream analysis","Systematic desensitization"],a:1,e:"Free association ＝ central technique。"},
{t:"freud",q:"The hidden, symbolic meaning of a dream is its:",o:["Manifest content","Latent content","Persona","Working-through"],a:1,e:"Latent ＝ 隱藏；manifest ＝ 可接受嘅表面內容。"},
{t:"freud",q:"When the ego can't control anxiety, it relies on:",o:["Ego-defense behaviour","Reinforcement","Scaling","Differentiation"],a:0,e:"Ego 控制唔到焦慮 → 用 defense。"},
{t:"freud",q:"Too little or too much gratification at a psychosexual stage leads to:",o:["Fixation","Sublimation","Individuation","Extinction"],a:0,e:"Fixation：停留喺該階段。"},
{t:"freud",q:"Which is a limitation of psychoanalytic therapy listed in the lecture?",o:["Too brief","Neglect of cultural and interpersonal factors; weak testability","Too focused on behaviour","Ignores the unconscious"],a:1,e:"限制：過程長、忽略文化人際因素、難應用日常問題、可驗證性弱。"},
/* defenses */
{t:"defense",q:"The two common characteristics of ego-defense mechanisms are that they:",o:["Are conscious and planned","Deny or distort reality, and operate on an unconscious level","Always cause mental illness","Increase anxiety"],a:1,e:"兩個共同特徵：deny/distort reality；unconscious。"},
{t:"defense",q:"Unloading hard feelings from work onto one's children at home is:",o:["Projection","Displacement","Regression","Compensation"],a:1,e:"轉去較安全對象 ＝ displacement。"},
{t:"defense",q:"Someone who isn't promoted says he never really wanted the job. This is:",o:["Repression","Rationalization","Denial","Regression"],a:1,e:"製造好理由 ＝ rationalization。"},
{t:"defense",q:"Ignoring signs of a serious illness such as cancer is:",o:["Denial","Projection","Displacement","Compensation"],a:0,e:"閉眼唔睇現實 ＝ denial。"},
{t:"defense",q:"Accusing others of having an impulse that is actually one's own is:",o:["Projection","Displacement","Rationalization","Repression"],a:0,e:"Projection。"},
{t:"defense",q:"Forgetting a traumatic childhood abuse experience is an example of:",o:["Repression","Regression","Rationalization","Compensation"],a:0,e:"Repression ＝ 潛意識擋出意識。"},
{t:"defense",q:"Showing excessive dependence when facing severe stress is:",o:["Regression","Compensation","Projection","Denial"],a:0,e:"退返孩子氣行為 ＝ regression。"},
{t:"defense",q:"Excelling academically so others won't notice one's inferiority is:",o:["Compensation","Displacement","Repression","Projection"],a:0,e:"Compensation。"},
{t:"defense",q:"A client smiles while describing a painful loss. In the lecture's terms this 'inappropriate affect' is a clinical sign of:",o:["Resistance","Countertransference","Working-through","Congruence"],a:0,e:"L3：inappropriate affect、frequent cheerful hours 都係 resistance 嘅表現；背後 defense 可以係 denial／reaction formation。"},
{t:"defense",q:"Being overly nice to someone you secretly resent (textbook defence) is:",o:["Reaction formation","Sublimation","Rationalization","Regression"],a:0,e:"表現相反衝動 ＝ reaction formation（課本補充）。"},
{t:"defense",q:"Ego-defense mechanisms become problematic when they:",o:["Are used once","Become a life pattern to avoid facing reality","Reduce anxiety","Are unconscious"],a:1,e:"變成逃避現實嘅生活模式先有問題。"},
/* relationship */
{t:"relationship",q:"Transference is the client's:",o:["Conscious decision to trust the therapist","Unconscious shifting of feelings, attitudes and fantasies to the therapist","Homework completion","Resistance to homework"],a:1,e:"Transference：client → therapist。"},
{t:"relationship",q:"Countertransference is:",o:["The client's projection onto the therapist","The therapist's own unconscious emotional responses/reactions to the client","A behavioural technique","The client's resistance"],a:1,e:"Countertransference：therapist → client。"},
{t:"relationship",q:"A therapist feels irritated with a client who reminds her of her controlling mother. This is:",o:["Transference","Countertransference","Resistance","Working-through"],a:1,e:"輔導員自己歷史影響反應 ＝ countertransference。"},
{t:"relationship",q:"A client keeps arriving late and avoids talking about his father. This is:",o:["Resistance","Transference","Countertransference","Congruence"],a:0,e:"遲到、迴避話題 ＝ resistance。"},
{t:"relationship",q:"'Elaborate and explore unconscious material and defenses, mostly from early childhood, to produce change' defines:",o:["Free association","Working-through","Enactment","Scaling"],a:1,e:"Working-through。"},
{t:"relationship",q:"The purpose of the analyst's blank-screen stance is to:",o:["Show genuineness","Foster the transference relationship","Give advice","Reinforce behaviour"],a:1,e:"匿名、避免自我披露 → 促進 transference。"},
{t:"relationship",q:"Which is NOT listed as a clinical appearance of resistance?",o:["Silence","Lateness or missing sessions","Frequent cheerful hours","Completing all homework eagerly"],a:3,e:"列表：silence、affect、posture、trivia、avoidance、lateness、secrets、cheerful hours。"},
{t:"relationship",q:"Analysis and interpretation of transference aims to:",o:["Achieve here-and-now insight into the influence of the past on present functioning","End therapy quickly","Teach relaxation","Change family hierarchy"],a:0,e:"講義原文。"},
/* Jung */
{t:"jung",q:"In Jung's theory, the 'mask' or public face is the:",o:["Shadow","Persona","Anima","Self"],a:1,e:"Persona。"},
{t:"jung",q:"Which archetype is described as the 'most dangerous & powerful'?",o:["Persona","Shadow","Animus","Anima"],a:1,e:"Shadow。"},
{t:"jung",q:"Jung's goal of becoming a whole, integrated person is:",o:["Individuation","Sublimation","Differentiation","Actualization"],a:0,e:"Individuation。"},
/* BT */
{t:"bt",q:"The key concept of behaviour therapy is that:",o:["Behaviours are learnt","Behaviour comes from the unconscious","People have an actualizing tendency","Reality is socially constructed"],a:0,e:"Behaviours are learnt。"},
{t:"bt",q:"Giving extra playtime when homework is done is:",o:["Positive reinforcement","Negative reinforcement","Positive punishment","Negative punishment"],a:0,e:"加入有價值嘅嘢令行為增加。"},
{t:"bt",q:"Cancelling a quiz to encourage good classroom behaviour is:",o:["Positive reinforcement","Negative reinforcement","Positive punishment","Negative punishment"],a:1,e:"移走唔開心嘅嘢令行為增加 ＝ negative reinforcement。"},
{t:"bt",q:"Taking away a student's phone because homework wasn't done is:",o:["Negative reinforcement","Positive punishment","Negative punishment","Extinction"],a:2,e:"移走有價值嘅嘢令行為減少。"},
{t:"bt",q:"Making a child do household work for breaking house rules is:",o:["Positive punishment","Negative punishment","Negative reinforcement","Shaping"],a:0,e:"加入唔開心嘅嘢令行為減少。"},
{t:"bt",q:"Tony feels relieved when he skips class, so he skips more often. This is:",o:["Positive reinforcement","Negative reinforcement","Positive punishment","Negative punishment"],a:1,e:"移走焦慮（厭惡刺激）→ 逃學增加。"},
{t:"bt",q:"In operant conditioning, 'negative' means:",o:["Bad","Removing something","Adding something","Punishing"],a:1,e:"Negative ＝ 移走。"},
{t:"bt",q:"'Behaviours are automatically learnt through association' describes:",o:["Classical conditioning","Operant conditioning","Social learning","Cognitive restructuring"],a:0,e:"Classical conditioning：配對、聯想。"},
{t:"bt",q:"Learning through observation, imitation and modelling describes:",o:["Classical conditioning","Operant conditioning","Social learning approach","Psychoanalysis"],a:2,e:"Social learning（Bandura）。"},
{t:"bt",q:"In the ABC model of behaviour therapy, 'A' stands for:",o:["Activating belief","Antecedent","Attitude","Avoidance"],a:1,e:"BT 嘅 ABC：Antecedent–Behaviour–Consequence（同 REBT 嘅 ABC 唔同）。"},
{t:"bt",q:"Teaching relaxation and gradually exposing the client (e.g. by imagining) to anxiety-arousing situations is:",o:["Flooding","Systematic desensitization","EMDR","Free association"],a:1,e:"Systematic desensitization（基於 classical conditioning）。"},
{t:"bt",q:"Intense, prolonged exposure until anxiety decreases is called:",o:["Flooding","Shaping","Modelling","Reframing"],a:0,e:"Flooding。"},
{t:"bt",q:"Why is 'I want to be fit' a poor behavioural goal?",o:["It is too specific","It is vague and not measurable","It is too short-term","It focuses on feelings"],a:1,e:"BT 目標要具體、可量度。"},
/* CT */
{t:"ct",q:"'My friend didn't reply to my text. She must secretly hate me.' This is:",o:["Arbitrary inference","Labeling","Personalization","Dichotomous thinking"],a:0,e:"冇證據落結論 ＝ arbitrary inference。"},
{t:"ct",q:"'I failed one quiz, I'll never be good at psychology.' This is:",o:["Overgeneralization","Selective abstraction","Labeling","Minimization"],a:0,e:"由單一事件得出廣泛結論。"},
{t:"ct",q:"'I forgot one homework assignment. I'm such a loser.' This is:",o:["Labeling","Personalization","Magnification","Arbitrary inference"],a:0,e:"用錯誤定義自己 ＝ labeling。"},
{t:"ct",q:"'I'm not perfect, so I'm a complete failure.' This is:",o:["Dichotomous thinking","Overgeneralization","Personalization","Selective abstraction"],a:0,e:"非黑即白。"},
{t:"ct",q:"'My friend looked upset — it must be my fault.' This is:",o:["Personalization","Labeling","Magnification","Dichotomous thinking"],a:0,e:"冇根據咁將事件扯到自己身上。"},
{t:"ct",q:"'I spilled coffee this morning — the whole day is ruined.' This is best described as:",o:["Magnification","Minimization","Labeling","Personalization"],a:0,e:"小事化大 ＝ magnification。"},
{t:"ct",q:"Concluding a presentation was terrible because of one critical comment, ignoring all praise, is:",o:["Selective abstraction","Arbitrary inference","Labeling","Personalization"],a:0,e:"只憑一個細節 ＝ selective abstraction。"},
{t:"ct",q:"Beck's negative cognitive triad consists of negative views of:",o:["Id, ego and superego","The self, the world and the future","Thoughts, feelings and behaviour","Parents, siblings and peers"],a:1,e:"Self、world、future。"},
{t:"ct",q:"According to Beck, a prime cause of psychological distress is:",o:["Unconscious conflict","Faulty information processing","Poor boundaries","Lack of reinforcement"],a:1,e:"Faulty information processing → cognitive distortions。"},
{t:"ct",q:"Socratic questioning in CT is characterised by:",o:["Giving the client answers","A curious, non-judgmental stance using guided discovery","Interpreting dreams","Paradoxical directives"],a:1,e:"好奇、唔批判、guided discovery、collaborative empiricism。"},
/* REBT */
{t:"rebt",q:"In Ellis's ABC model, what largely creates C?",o:["A, the activating event","B, the belief","D, disputing","The therapist"],a:1,e:"B 而唔係 A 導致 C。"},
{t:"rebt",q:"In ABCDE, 'D' refers to:",o:["Describing","Disputing irrational beliefs","Desensitization","Differentiation"],a:1,e:"Disputing：挑戰 must/should/ought。"},
{t:"rebt",q:"In ABCDE, 'E' refers to:",o:["Emotion","Effective (new) beliefs","Exposure","Empathy"],a:1,e:"Effective beliefs。"},
{t:"rebt",q:"In the lecture's divorce example, 'perceiving divorce as rejection and own failure' is:",o:["A","B","C","D"],a:1,e:"A ＝ 離婚；B ＝ 視為拒絕同失敗；C ＝ 抑鬱。"},
{t:"rebt",q:"Which is one of Ellis's three basic 'musts'?",o:["I must do well and be approved by others","I must express my feelings","I must find exceptions","I must differentiate from my family"],a:0,e:"三個 musts：自己、他人、世界。"},
{t:"rebt",q:"REBT's goals include achieving:",o:["Unconditional self-, other- and life-acceptance","Fixation","Enmeshment","Transference"],a:0,e:"USA、UOA、ULA。"},
{t:"rebt",q:"Shame-attacking exercises belong to which group of REBT techniques?",o:["Cognitive","Emotive","Behavioural","Psychoanalytic"],a:1,e:"Emotive：rational emotive imagery、humour、role play、shame-attacking。"},
/* CBT five-factor */
{t:"cbt5",q:"Which is NOT one of the five factors?",o:["Thoughts","Physical reactions","Defence mechanisms","Environment"],a:2,e:"Environment、thoughts、moods、behaviours、physical reactions。"},
{t:"cbt5",q:"Tony's nausea and poor sleep belong to the factor of:",o:["Moods","Physical reactions","Behaviours","Environment"],a:1,e:"Physical reactions。"},
{t:"cbt5",q:"Tony studying all night and skipping class belong to:",o:["Behaviours","Thoughts","Physical reactions","Environment"],a:0,e:"Behaviours。"},
{t:"cbt5",q:"Which intervention is listed for the 'thoughts' factor?",o:["Thought record","Relaxation practice","Systematic desensitization","Social skills training"],a:0,e:"Thoughts：Socratic questioning、reframing、labelling distortion、thought record。"},
{t:"cbt5",q:"Which intervention is listed for 'physical reactions'?",o:["Thought record","Relaxation practice / systematic desensitization","Circular questions","Miracle question"],a:1,e:"Physical：relaxation、systematic desensitization、behavioural experimentation。"},
{t:"cbt5",q:"The five-factor model emphasises that the factors:",o:["Are independent","Interact; a change in one affects the others","Must be treated in fixed order","Only include thoughts and feelings"],a:1,e:"互相影響。"},
{t:"cbt5",q:"Which is a limitation of CBT listed in the lecture?",o:["Too focused on the unconscious","Plays down emotions and de-emphasizes insight","Lacks research","Has no techniques"],a:1,e:"限制：輕視情緒、唔理潛意識、低估 insight、太結構化。"},
/* PCT */
{t:"pct",q:"In person-centred therapy, the MOST important element is:",o:["Techniques","The counsellor's attitudes and the relationship","Homework","Interpretation"],a:1,e:"Counsellor's attitude 最重要。"},
{t:"pct",q:"Which is NOT one of the three core conditions?",o:["Congruence","Unconditional positive regard","Accurate empathic understanding","Interpretation"],a:3,e:"三個：congruence、UPR、empathy。"},
{t:"pct",q:"'I don't like you beating others, but I accept you as a person' illustrates:",o:["Congruence only","Unconditional positive regard","Sympathy","Confrontation of resistance"],a:1,e:"UPR：接納個人 ≠ 認同行為。"},
{t:"pct",q:"Which statement about empathy is correct?",o:["Empathy = feel sorry for","Empathy = feel with; sympathy = feel sorry for","Empathy and sympathy are the same","Empathy means giving advice"],a:1,e:"講義原文。"},
{t:"pct",q:"Rogers' view of human nature is that people are:",o:["Driven by destructive instincts","Trustworthy, positive, with an actualizing tendency","Products of conditioning","Prone to faulty thinking"],a:1,e:"值得信任、正面、有 actualizing tendency。"},
{t:"pct",q:"According to PCT, the reason for distress is:",o:["Repressed instincts","Incongruence between self-concept and experience","Lack of reinforcement","Poor boundaries"],a:1,e:"Incongruence。"},
{t:"pct",q:"'Parents love the child only when she gets As' creates:",o:["Conditions of worth","Unconditional positive regard","Differentiation","Extinction"],a:0,e:"Conditions of worth → 內化 → 有條件嘅自我價值。"},
{t:"pct",q:"Which is a limitation of PCT listed in the lecture?",o:["Too many techniques","Limiting responses to reflection may leave the therapist passive","Too directive","Ignores the relationship"],a:1,e:"限制：缺技巧、只 reflection 會被動、client 需要更多方向、核心條件難做。"},
{t:"pct",q:"In PCT, who sets the therapeutic goals?",o:["The therapist","The client, facilitated by the therapist","The family","The supervisor"],a:1,e:"治療師唔設目標、唔俾答案。"},
{t:"pct",q:"Which is the 6th of Rogers' necessary and sufficient conditions?",o:["The client is anxious","The communication of empathy is sensed by the client","The therapist gives advice","The client completes homework"],a:1,e:"Empathy 要被 client 感受到。"},
{t:"pct",q:"In group work, the person-centred counsellor acts as a:",o:["Leader","Facilitator","Judge","Teacher"],a:1,e:"Facilitator, not a leader。"},
/* SFBT */
{t:"sfbt",q:"SFBT is built on which philosophy?",o:["Social constructionism","Psychoanalysis","Behaviourism","Family systems"],a:0,e:"後現代、social constructionism。"},
{t:"sfbt",q:"'On a scale of 0 to 10, how would you rate your anxiety right now?' is a:",o:["Miracle question","Exception question","Scaling question","Coping question"],a:2,e:"Scaling question。"},
{t:"sfbt",q:"Which is a purpose of scaling questions in the lecture?",o:["Diagnose the client","Help the client notice they are not completely defeated by the problem","Analyse transference","Map family boundaries"],a:1,e:"評估難觀察嘅經驗、留意自己做緊乜、發現未被打敗。"},
{t:"sfbt",q:"A client moves from 0 to 1 on the scale. In SFBT this is viewed as:",o:["Insignificant","Improvement and making a difference","Resistance","Relapse"],a:1,e:"就算 0 到 1 都係進步。"},
{t:"sfbt",q:"'Can you think of a time when you didn't feel so overwhelmed?' is an:",o:["Exception question","Miracle question","Scaling question","Interpretation"],a:0,e:"Exception question。"},
{t:"sfbt",q:"A client who comes only because his wife insisted, and doesn't see a problem, is a:",o:["Customer","Complainant","Visitor","Identified patient"],a:2,e:"Visitor。"},
{t:"sfbt",q:"Which SFBT theme is correct?",o:["If it doesn't work, try harder","Once you know what works, do more of it","Understand the cause before solving","Focus on problem-talk"],a:1,e:"Do more of what works；唔得就做啲唔同嘅。"},
{t:"sfbt",q:"'How did you get that to happen?' is an example of:",o:["Direct compliment","Indirect compliment","Miracle question","Circular question"],a:1,e:"Indirect compliment：令 client 肯定自己嘅努力。"},
{t:"sfbt",q:"A limitation of SFBT listed in the lecture is:",o:["Too long","Risk of relying mechanically on a few techniques; insufficient attention to the relationship","Too focused on the past","Blames the client"],a:1,e:"講義限制。"},
{t:"sfbt",q:"On average, SFBT lasts about:",o:["50+ sessions","3–8 sessions, most commonly 1","Exactly 12 sessions","2 years"],a:1,e:"3–8 節，最常見 1 節。"},
/* Family systems */
{t:"family-systems",q:"From the family systems perspective, symptoms are often viewed as:",o:["Purely biological","An expression of habits and patterns within a family","Signs of weak ego","Irrational beliefs"],a:1,e:"講義原文。"},
{t:"family-systems",q:"Which is NOT one of the assumptions about a member's problematic behaviour?",o:["It may serve a purpose for the family","It may be unintentionally maintained by family processes","It may be a symptom of dysfunctional patterns across generations","It is always caused by the individual's faulty thinking"],a:3,e:"4 個假設都係系統角度。"},
{t:"family-systems",q:"Compared with an individual therapist, a systemic therapist working with depressed Ann would more likely:",o:["Focus on DSM diagnosis","Invite Ann's family into therapy and explore family rules with a genogram","Only teach Ann coping skills","Analyse Ann's dreams"],a:1,e:"Systemic：家人一齊、genogram、改變 context。"},
/* Structural */
{t:"structural",q:"A goal of Minuchin's structural family therapy is to:",o:["Make the unconscious conscious","Bring structural change by modifying transactional rules and establishing appropriate boundaries","Dispute irrational beliefs","Find exceptions"],a:1,e:"改變結構、規則、界線。"},
{t:"structural",q:"Boundaries that are too diffuse lead to a(n):",o:["Disengaged family","Enmeshed family","Differentiated family","Congruent family"],a:1,e:"太 diffuse → enmeshed。"},
{t:"structural",q:"Boundaries that are too rigid lead to a(n):",o:["Enmeshed family","Disengaged family","Fused family","Triangulated family"],a:1,e:"太 rigid → disengaged。"},
{t:"structural",q:"Asking family members to act out their usual interaction pattern in session is:",o:["Enactment","Sculpting","Reframing","Scaling"],a:0,e:"Enactment。"},
{t:"structural",q:"Giving a new meaning to an event or situation to make change is:",o:["Reframing","Restructuring","Triangulation","Projection"],a:0,e:"Reframing。"},
{t:"structural",q:"Questions that expose members' perceptions, interpersonal effects and patterns are:",o:["Circular questions","Miracle questions","Closed questions","Leading questions"],a:0,e:"Circular questions / reflection。"},
{t:"structural",q:"Spousal, parent and sibling groups within a family are called:",o:["Subsystems","Triangles","Archetypes","Schemas"],a:0,e:"Subsystems。"},
{t:"structural",q:"Which describes a healthy family structure?",o:["Diffuse boundaries and no hierarchy","Clear boundaries, rules of power and authority, functional roles and communication","Rigid boundaries and no communication","Children holding the most power"],a:1,e:"Healthy structure。"},
/* Bowen */
{t:"bowen",q:"'The ability to separate own intellectual and emotional functioning, intimacy and autonomy from family members' defines:",o:["Triangulation","Differentiation of self","Family projection","Fusion"],a:1,e:"Differentiation of self。"},
{t:"bowen",q:"When two members have high tension and a third person is drawn in to reduce anxiety, this is:",o:["Triangulation","Enactment","Emotional cutoff","Sculpting"],a:0,e:"Triangulation。"},
{t:"bowen",q:"Parents pass their own unresolved emotional issues onto a child, who is then seen as the source of family problems. This is:",o:["Family projection","Multigenerational transmission","Differentiation","Reframing"],a:0,e:"Family projection。"},
{t:"bowen",q:"Transfer of patterns, behaviour and dysfunction from one generation to the next is:",o:["Multigenerational transmission","Family projection","Enmeshment","Homeostasis"],a:0,e:"Multigenerational transmission。"},
{t:"bowen",q:"Bowen recommends understanding families from a:",o:["One-generation perspective","Three-generation perspective","Biological perspective","Unconscious perspective"],a:1,e:"三代角度。"},
{t:"bowen",q:"Which is a characteristic of LOW differentiation?",o:["Stable emotions and flexible problem-solving","Emotion drives decisions; emotional cut-off or fusion","Strong self-awareness","Flexible boundaries"],a:1,e:"低分化。"},
{t:"bowen",q:"Distancing oneself emotionally from family members is the reactive pattern of:",o:["Fusion","Emotional cutoff","Differentiation","Emotional reactivity"],a:1,e:"Emotional cutoff。"},
{t:"bowen",q:"Which is a goal of Bowen therapy?",o:["Increase enmeshment","Reduce chronic anxiety and facilitate differentiation and de-triangulation","Find exceptions","Reinforce behaviour"],a:1,e:"Bowen goals。"},
{t:"bowen",q:"Which techniques are listed for Bowen therapy?",o:["Genogram, family history revisit, I-statements, psychoeducation","Free association and dream analysis","Miracle and scaling questions","Flooding and EMDR"],a:0,e:"Bowen techniques。"},
/* Satir */
{t:"satir",q:"'Please others to avoid conflict' describes which communication style?",o:["Blaming","Placating","Super-reasonable","Irrelevant"],a:1,e:"Placating。"},
{t:"satir",q:"'Find fault, dictating to protect oneself' describes:",o:["Blaming","Placating","Leveling","Irrelevant"],a:0,e:"Blaming。"},
{t:"satir",q:"'Strictly on logic and intellect, ignoring feelings' describes:",o:["Super-reasonable","Placating","Irrelevant","Leveling"],a:0,e:"Super-reasonable。"},
{t:"satir",q:"'Change subject to distract from tension' describes:",o:["Irrelevant","Blaming","Super-reasonable","Leveling"],a:0,e:"Irrelevant。"},
{t:"satir",q:"The functional communication style that communicates openly and honestly is:",o:["Placating","Leveling / congruent","Super-reasonable","Blaming"],a:1,e:"Leveling / congruent。"},
{t:"satir",q:"According to Satir, dysfunctional communication styles are mainly caused by:",o:["Low self-esteem","Unconscious instincts","Poor reinforcement","Genetic factors"],a:0,e:"低自尊 → 失功能系統同溝通。"},
{t:"satir",q:"Physically positioning family members to represent emotional dynamics and relationships is:",o:["Family sculpting","Enactment","Genogram","Circular questioning"],a:0,e:"Family sculpting。"},
{t:"satir",q:"Which is an I-statement?",o:["You never listen to me.","I feel hurt when you don't listen to me.","Why don't you ever listen?","Everyone thinks you're rude."],a:1,e:"I feel ___ when ___。"},
{t:"satir",q:"In Satir's approach, techniques are:",o:["The most important element","Secondary to the relationship","Unnecessary","Only behavioural"],a:1,e:"技巧次於關係。"}
];

window.SAQ = [
{t:"5ps",m:30,c:TONY,q:"Use the 5Ps model to conceptualize Tony's case.",
p:["Presenting: academic anxiety, nausea, poor sleep","Predisposing: parents' expectations/disappointment; comparison with sibling","Precipitating: friend's betrayal during internship","Perpetuating: academic stress, unhealthy night-study mode, skipping class (relief = negative reinforcement)","Protective: hardworking, smart enough for a bachelor programme, piano and table tennis","Each P linked to case details and explained with theory"],
a:`<ul><li><b>Presenting concerns:</b> academic anxiety with symptoms of nausea and poor sleep.</li>
<li><b>Predisposing factors:</b> his parents' high expectations of, and disappointment in, his academic achievement, and constant comparison with his sister. These early experiences may have created conditions of worth ("I am only worthy if I achieve").</li>
<li><b>Precipitating factors:</b> a friend's betrayal during his internship, which triggered his current anxiety and sense of being unappreciated.</li>
<li><b>Perpetuating factors:</b> ongoing academic stress, an unhealthy night-study mode that worsens exhaustion and sleep, and skipping class — the relief he feels negatively reinforces avoidance, so the anxiety is maintained.</li>
<li><b>Protective factors:</b> he is hardworking, intelligent enough to be admitted to a bachelor programme, and has talents in piano and table tennis that can be used as resources.</li></ul>`},

{t:"cbt5",m:30,c:TONY,q:"Use the CBT five-factor model to define Tony's situation, and suggest interventions.",
p:["Environment: exam/academic pressure, parents' expectations, friend's betrayal","Thoughts: e.g. 'I'll fail and disappoint everyone' — names a distortion","Moods: anxiety, low mood (can rate e.g. 80/100)","Behaviours: studying all night, skipping class","Physical reactions: nausea, poor sleep, exhaustion","Explains the interaction / vicious cycle","Matches interventions to factors (thought record, relaxation, activity record, problem solving…)"],
a:`<ul><li><b>Environment:</b> academic pressure, parents' high expectations and comparison with his sister, betrayal by a friend during his internship.</li>
<li><b>Thoughts:</b> "If I don't do well I'll disappoint everyone", "I can't trust anyone", "I'm not as good as my sister" (overgeneralization, dichotomous thinking).</li>
<li><b>Moods:</b> anxious (e.g. 80/100), low, frustrated.</li>
<li><b>Behaviours:</b> studies all night before deadlines, skips class, withdraws.</li>
<li><b>Physical reactions:</b> nausea, poor sleep, exhaustion.</li></ul>
<p>The factors interact: pressure triggers negative thoughts, which increase anxiety and physical symptoms; skipping class brings short-term relief but increases stress later and leaves his thoughts unchallenged — a vicious cycle.</p>
<p><b>Interventions:</b> thoughts — thought record, Socratic questioning, labelling distortions; moods — relaxation practice, activity record; behaviours — problem solving / time management, behavioural rehearsal for returning to class; physical — relaxation (breathing, progressive muscle relaxation); environment — problem solving and, if appropriate, involving family.</p>`},

{t:"rebt",m:20,c:"After his friend took credit for his internship work, Tony believes: 'People must treat me fairly. If they don't, it's awful and I can't trust anyone.' He feels angry and anxious and avoids group work.",
q:"Apply Ellis's ABCDE model to Tony's situation.",
p:["A: friend took credit / betrayal","B: irrational belief with 'must' (others must treat me fairly; awfulizing)","C: anger, anxiety, avoiding group work","D: disputing the 'must' — logical / empirical / pragmatic questions","E: effective new belief (preference not demand) and healthier feelings"],
a:`<ul><li><b>A:</b> his friend took credit for his internship work.</li>
<li><b>B:</b> "People <i>must</i> treat me fairly; if they don't it's awful and I can't trust anyone" — a rigid 'must' (Ellis's second basic must) plus awfulizing and overgeneralization.</li>
<li><b>C:</b> anger, anxiety, avoiding group work.</li>
<li><b>D:</b> challenge the must: "Where is it written that others must always be fair?" "Does one unfair friend prove that nobody can be trusted?" "How is this belief helping you?"</li>
<li><b>E:</b> "I would prefer people to treat me fairly, but sometimes they won't. That is disappointing, not awful, and I can still choose whom to trust." → disappointment instead of anxiety, and gradually rejoining group work.</li></ul>
<p>Key point: it is B, not A, that creates C.</p>`},

{t:"defense",m:30,c:"During counselling, Mandy smiles and laughs while describing how her parents divorced and her father stopped contacting her. When asked how she feels, she says, 'It's fine, it doesn't matter.'",
q:"Analyse Mandy's behaviour from a psychoanalytic perspective. Is there any defence? How should the counsellor respond?",
p:["Smiling while sad = inappropriate affect → a clinical sign of resistance","Names a defence: denial (and/or reaction formation) with reason","Defences deny/distort reality and operate unconsciously to reduce anxiety and protect the ego","Links to repressed painful feelings (loss, rejection) possibly from childhood","Counsellor: don't attack; gently point out the discrepancy, explore and interpret resistance, work through"],
a:`<p>Mandy's smiling while describing a painful loss is an <b>inappropriate affect</b>, which the lecture lists as a clinical appearance of <b>resistance</b> — a reluctance to bring repressed material into awareness.</p>
<p>The defence underneath is likely <b>denial</b> ("it doesn't matter" — closing her eyes to a threatening reality); it can also be seen as <b>reaction formation</b>, showing the opposite emotion to her sadness. Ego-defense mechanisms <b>deny or distort reality</b> and <b>operate unconsciously</b>; they protect the ego from being overwhelmed by anxiety arising from painful feelings of loss and rejection.</p>
<p><b>Counsellor:</b> avoid confronting the defence harshly. Gently reflect the discrepancy ("I notice you smile while telling me something painful"), create safety, explore and interpret the resistance so the repressed feelings can surface, and gradually work through them.</p>`},

{t:"relationship",m:20,q:"Define transference and countertransference with examples, and explain their importance.",
p:["Transference: client's unconscious shifting of feelings/attitudes/fantasies from significant others to therapist","Example of transference","Countertransference: therapist's own unconscious emotional reactions to the client","Example of countertransference","Importance: analysing transference gives here-and-now insight; countertransference must be recognised via self-awareness/supervision"],
a:`<p><b>Transference</b> is the client's unconscious shifting of feelings, attitudes and fantasies, originally directed at significant others in the past, onto the therapist. Example: a client with a critical father becomes defensive, expecting the therapist to criticise him.</p>
<p><b>Countertransference</b> is the therapist's own unconscious emotional responses/reactions to the client. Example: a therapist feels over-protective of a client who reminds her of her younger brother.</p>
<p><b>Importance:</b> analysing and interpreting transference helps the client achieve here-and-now insight into how the past influences present functioning. Countertransference can distort the therapist's judgement, so it must be recognised and managed through self-awareness and supervision.</p>`},

{t:"pct",m:30,c:"Frank, 22, studies economics because his parents want him to have a stable job. However, he loves mixed martial arts (MMA) and his coach says he could turn professional. His girlfriend thinks MMA is dangerous. Frank feels confused and stressed: 'I don't know what I really want anymore.'",
q:"(a) Using person-centred concepts, explain Frank's difficulties. (b) How would a person-centred counsellor help him?",
p:["Subjective (phenomenological) reality — understood from Frank's frame of reference","Conditions of worth from parents/girlfriend internalized into self-concept","Incongruent experience (love of MMA) not integrated / perceived as threat → anxiety, confusion","Three core conditions explained and applied (congruence, UPR, empathy)","Counsellor tracks/reflects Frank's feelings; doesn't set goals or give answers","Outcome: integration, internal locus of evaluation, self-directed choice via actualizing tendency"],
a:`<p><b>(a)</b> Frank's <b>subjective reality</b> is shaped by significant others. His parents and girlfriend impose <b>conditions of worth</b> ("you are good if you choose a stable, safe career"), which he has internalized into his <b>self-concept</b>. His experience — passion and talent for MMA — does not fit this self-concept; it is an <b>incongruent experience</b> that is perceived as a threat and not integrated. This incongruence causes his anxiety, confusion and loss of direction.</p>
<p><b>(b)</b> The counsellor offers the three core conditions: <b>congruence</b> (being genuine), <b>unconditional positive regard</b> (accepting Frank without judging either choice) and <b>accurate empathic understanding</b> (entering his phenomenological world, tracking and reflecting feelings, e.g. "You feel torn between pleasing people you love and following something that makes you feel alive"). The counsellor does not set goals or give answers. In this growth-promoting climate Frank can explore and integrate denied experiences, develop a more congruent self-concept and an internal locus of evaluation, and through his <b>actualizing tendency</b> make his own self-directed decision.</p>`},

{t:"pct",m:20,q:"Discuss the contributions and limitations of the person-centred approach.",
p:["Contribution: foundation of a trusting therapeutic relationship central to psychotherapy","Contribution: UPR, empathy, genuineness influenced all therapists; strengths focus","Contribution: emphasis on research; applicable to many settings","Limitation: lacks specific techniques; reflection-only may leave therapist passive","Limitation: client may need more direction/structure; core conditions easy to understand but hard to practise"],
a:`<p><b>Contributions:</b> PCT built the foundation of a trusting therapeutic relationship that is now central to all psychotherapy; its core conditions (UPR, empathy, genuineness) have influenced therapists of every orientation; it focuses on the individual's strengths; it emphasised research and empirical testing; and it is applicable to many therapies and settings (education, groups, families, industry).</p>
<p><b>Limitations:</b> it lacks specific techniques for change; limiting responses to reflection may leave the therapist passive and inactive; some clients (e.g. Asian clients who expect guidance, or clients in crisis) need greater direction, structure and techniques; and the core conditions are easy to understand but difficult to put into practice.</p>`},

{t:"sfbt",m:15,q:"Explain the meaning of a 0–10 scaling question in SFBT and how a counsellor uses it, with an example.",
p:["Defines the ends (0 = worst / problem at its worst; 10 = goal or miracle achieved)","Assesses experiences not easily observed (feelings, mood)","Helps client notice what they are doing and that they are not completely defeated","Follow-ups: what puts you at X not 0; what would one step up look like","Can also scale confidence / willingness; gives an example"],
a:`<p>A scaling question asks the client to rate their experience from 0 to 10 — usually 0 = the problem at its worst and 10 = the miracle / goal achieved. It helps assess experiences that are not easily observed (feelings, mood), helps clients notice what they are already doing toward change, and shows them they are <b>not completely defeated by the problem</b> — even moving from 0 to 1 is improvement.</p>
<p>The counsellor follows up: "What puts you at 3 and not 0?" (resources, exceptions) and "What would a 4 look like?" (a small, concrete next step). Scaling can also measure confidence and willingness: "How confident are you that you can achieve your miracle?"</p>
<p><b>Example:</b> "On a scale of 0 to 10, how would you rate your anxiety about class?" — "3." — "What helped you get to 3?" — "Talking to my sister." — "What would be different at 4?" — "I'd attend two lectures this week."</p>`},

{t:"bowen",m:30,c:"Amy, 16, lives with her parents Michael and Martha, who argue frequently. Martha often complains to Amy about Michael and asks Amy to take her side. Amy has become very close to her mother and distant from her father; her grades have dropped and she feels anxious and guilty. Martha played a similar role between her own parents.",
q:"Analyse this family using Bowen family systems theory and suggest how the therapist could help.",
p:["Triangulation: parents' tension drawn onto Amy; she sides with mother (enmeshed) and withdraws from father","Low differentiation of self: emotional reactivity / fusion; Amy can't separate own feelings from mother's","Multigenerational transmission: Martha's similar role with her own parents","Family projection: Amy becomes seen as the 'problem' (grades, anxiety)","Goals: reduce anxiety, increase differentiation, de-triangulation","Techniques: genogram, family history revisit, I-statements, psychoeducation; therapist stays calm"],
a:`<ul><li><b>Triangulation:</b> high tension between Michael and Martha is reduced by drawing Amy in; Amy sides with her mother, becoming enmeshed with her and withdrawn from her father — the classic triangle pattern.</li>
<li><b>Differentiation of self:</b> the family shows low differentiation. Martha cannot separate her emotional and intellectual functioning and relies on Amy; Amy is fused with her mother's emotions, feeling anxious and guilty.</li>
<li><b>Multigenerational transmission:</b> Martha played the same role between her own parents, showing the pattern being passed down.</li>
<li><b>Family projection:</b> the parents' unresolved anxiety is expressed through Amy's symptoms, and she risks being seen as the source of the family's problems.</li></ul>
<p><b>Help:</b> goals are to reduce chronic anxiety, raise differentiation and achieve de-triangulation. The therapist stays calm and neutral, draws a <b>genogram</b> and revisits family history to reveal patterns, provides psychoeducation about triangles, and encourages members to use <b>I-statements</b> and deal with each other directly, so Amy can stay connected to both parents without taking sides.</p>`},

{t:"structural",m:20,q:"Explain the main ideas of Minuchin's structural(-strategic) family therapy and two of its techniques.",
p:["Focus on interactional patterns; goals: reduce symptoms and bring structural change","Modify transactional rules and establish appropriate boundaries","Concepts: structure/hierarchy, subsystems, boundaries (clear, rigid/disengaged, diffuse/enmeshed), power","Technique 1 explained (e.g. enactment / circular questions)","Technique 2 explained (e.g. reframing / restructuring)"],
a:`<p>Minuchin's approach focuses on the <b>interactional patterns</b> within a family. Its goals are to reduce symptoms of dysfunction and bring <b>structural change</b> by modifying the family's transactional rules and establishing more appropriate boundaries; strategies to eliminate undesired behaviour are blended in (structural-strategic).</p>
<p>Key concepts: <b>family structure</b> (how the family organizes itself, with a hierarchy and rules), <b>subsystems</b> (spousal, parent, sibling), <b>boundaries</b> — clear (healthy), too rigid → disengaged, too diffuse → enmeshed — and <b>power differences</b>.</p>
<p><b>Enactment:</b> family members act out their usual interaction in session so the therapist can observe and intervene directly. <b>Reframing:</b> the therapist gives a new meaning to a situation (e.g. a teen's rebellion as a bid for independence). Others: circular questions and restructuring / making boundaries.</p>`},

{t:"satir",m:20,c:"At dinner, Dad says, 'You never study, you'll end up a failure!' Mum says, 'Sorry, it's my fault, I didn't watch him closely enough.' Grandpa says, 'Statistically, 40% of students fail one subject.' The son starts talking about a new video game.",
q:"Identify each family member's Satir communication style and rewrite Dad's statement as a congruent I-statement.",
p:["Dad: blaming — find fault, dictating","Mum: placating — please others to avoid conflict","Grandpa: super-reasonable — logic only, ignoring feelings","Son: irrelevant — changes subject to distract from tension","Congruent I-statement for Dad: I feel ___ when ___ + request"],
a:`<ul><li><b>Dad – Blaming:</b> finds fault and dictates to protect himself.</li>
<li><b>Mum – Placating:</b> takes the blame to please others and avoid conflict.</li>
<li><b>Grandpa – Super-reasonable:</b> responds strictly with logic and statistics, ignoring feelings.</li>
<li><b>Son – Irrelevant:</b> changes the subject to distract from the tension.</li></ul>
<p><b>Leveling / congruent I-statement (Dad):</b> "I feel worried when I see your grades dropping, because I care about your future. I'd like us to sit down and make a study plan together."</p>`},

{t:"bt",m:20,q:"Define positive reinforcement, negative reinforcement, positive punishment and negative punishment, with an example of each.",
p:["Positive reinforcement: add something of value → behaviour increases (+example)","Negative reinforcement: remove something unpleasant → behaviour increases (+example)","Positive punishment: add something unpleasant → behaviour decreases (+example)","Negative punishment: remove something of value → behaviour decreases (+example)","States 'negative' means removing, not 'bad'"],
a:`<ul><li><b>Positive reinforcement:</b> add something of value to increase a desirable behaviour — extra playtime when homework is done.</li>
<li><b>Negative reinforcement:</b> take away something unpleasant to increase a desirable behaviour — cancelling a quiz; providing a quiet study environment that removes disturbances.</li>
<li><b>Positive punishment:</b> add something unpleasant to decrease an undesirable behaviour — a warning letter; household chores for breaking house rules.</li>
<li><b>Negative punishment:</b> take away something of value to decrease an undesirable behaviour — no smartphone if homework isn't done.</li></ul>
<p>"Positive/negative" mean adding/removing, not good/bad; reinforcement increases behaviour and punishment decreases it.</p>`},

{t:"ct",m:15,q:"Name and explain FOUR of Beck's cognitive distortions, each with an example.",
p:["Correct name + definition + example (1)","Correct name + definition + example (2)","Correct name + definition + example (3)","Correct name + definition + example (4)","Uses lecture terms (arbitrary inference, selective abstraction, overgeneralization, personalization, labeling, dichotomous thinking, magnification/minimization)"],
a:`<ul><li><b>Arbitrary inference:</b> drawing conclusions without supporting evidence — "My friend didn't reply; she must hate me."</li>
<li><b>Overgeneralization:</b> sweeping conclusions based on a single event — "I failed one quiz, I'll never be good at psychology."</li>
<li><b>Personalization:</b> relating external events to oneself without basis — "My friend looked upset; it must be my fault."</li>
<li><b>Dichotomous thinking:</b> all-or-nothing categories — "I'm not perfect, so I'm a complete failure."</li>
<li>Others: <b>selective abstraction</b> (conclusion based on one detail), <b>labeling</b> ("I'm such a loser"), <b>magnification/minimization</b> ("I spilled coffee, the whole day is ruined").</li></ul>`},

{t:"family-systems",m:15,c:"Ann, 22, has been depressed for over two years. Her friendships and work are impaired and she is pessimistic about the future.",
q:"Compare how an individual therapist and a systemic therapist might work with Ann.",
p:["Individual: accurate diagnosis (DSM-5-TR) vs systemic: explore family process and rules (genogram)","Individual: starts therapy with Ann alone vs systemic: invites family members","Individual: causes and cognitive/emotional/behavioural patterns vs systemic: relationships in which depression 'makes sense'","Individual: helps Ann cope vs systemic: helps change Ann's context","Mentions transgenerational meanings / rules / culture"],
a:`<table><tr><th>Individual therapist</th><th>Systemic therapist</th></tr>
<tr><td>Focuses on accurate diagnosis (DSM-5-TR)</td><td>Explores the system for family processes and rules, e.g. with a genogram</td></tr>
<tr><td>Begins therapy with Ann immediately</td><td>Invites Ann's family members into therapy together</td></tr>
<tr><td>Focuses on causes, purposes and Ann's cognitive, emotional and behavioural patterns</td><td>Focuses on the family relationships within which her depression "makes sense"</td></tr>
<tr><td>Concerned with Ann's individual experience</td><td>Concerned with transgenerational meanings, rules, culture, gender and larger systems</td></tr>
<tr><td>Intervenes to help Ann cope</td><td>Intervenes to help change Ann's context</td></tr></table>`}
];
