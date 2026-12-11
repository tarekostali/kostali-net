(function(){
"use strict";
var T = {
 en: {
  buy_h:"Buy", ebook:"eBook", 
  upcoming_h:"Coming soon · New novel", catalog_h:"Available now · Illustrated fables",
  soon_novel:"Coming soon", soon_novel_h:"Release", soon_novel_btn:"Coming soon · 2027",
  camellos_tag:"Young adult novel · Book & audiobook · 2027",
  camellos1_alt:"Cover: Tres camellos y un sueño — Book One: The Sea Was Witness",
  camellos1_t:"Tres camellos y un sueño", camellos1_s:"Book One · The Sea Was Witness",
  camellos1_p:"In Merzouga, sixteen-year-old Rayan gazes north every dawn while his family gets by renting out three camels. When word spreads that the Ceuta border is open, he makes a choice that will change his life and test a father’s love.",
  camellos2_alt:"Cover: Tres camellos y un sueño — Book Two: The Spanish Dream",
  camellos2_t:"Tres camellos y un sueño", camellos2_s:"Book Two · The Spanish Dream",
  camellos2_p:"To keep the promise he made by the sea, Rachid sacrifices everything so his son can reach Spain. Across Barbate, Málaga, and Barcelona, Rayan discovers fear, unexpected kindness, and that real dreams are built step by step.",
  brand:"Tarek's Fables", books_soon:"Tarek's books in English are on the way.", videos_soon:"Story videos in English are coming soon. For now, the stories are on the YouTube channel in Spanish and Arabic.", 
  menu:"Menu", menu_close:"Close menu", sections:"Sections",
  skip:"Skip to content", nav_books:"Books", nav_videos:"Videos", nav_about:"About the author",
  photo_alt:"Tarek Kostali", eyebrow:"Illustrated stories for children", name:"Tarek Kostali",
  tagline:"Fables with values: friendship, forgiveness and family. To read together and listen to at bedtime.",
  langs_line:"In Spanish, Arabic, English and French.", cta_books:"See the books", cta_videos:"▶ Stories on video",
  values_h:"Values", v1_t:"Friendship", v1_p:"Caring for those who walk beside you.", v2_t:"Forgiveness", v2_p:"Opening your heart and starting again.", v3_t:"Family", v3_p:"The real treasure is being together.",
  books_h:"The books", books_p:"Illustrated fables to read aloud, as a family.",
  leon_alt:"Cover: The Lion Who Healed a Heart", leon_tag:"Ages 4 to 8", leon_t:"The Lion Who Healed a Heart", leon_s:"A Fable About Kindness and Gratitude",
  leon_p:"One stormy night, Trueno the lion finds Ámbar, a wounded lioness, and cares for her until she is strong again. From their love come Sol and Chispa… A tender story about kindness, gratitude and a father's love.",
  in_es:"In Spanish", in_en:"In English", in_fr:"In French", in_ar:"In Arabic", in_de:"In German", kindle:"Kindle", pb_es:"Paperback",
  hormiga_alt:"Cover: The Ant Who Left Home", hormiga_tag:"Inspired by a true story · Young adults and adults", hormiga_t:"The Ant Who Left Home", hormiga_s:"The Price of Chasing a Dream",
  hormiga_p:"Alma, a little ant with a huge imagination, leaves everything behind to chase her dream in Crystal Crown, the colony across the river. A fable about ambition, dignity and the courage to start again.",
  danki_alt:"Cover: Where Is Danki?", danki_tag:"Ages 3 to 8", danki_t:"Where Is Danki?", danki_s:"A Story About Family and Friendship",
  danki_p:"Every morning, Danki the donkey carries Leo to school along a long, stony path. But one day, when school is out, Danki is gone… A tender story about family, friendship with animals and the real treasure: being together.",
  erizo_alt:"Cover: The Hedgehog Who Was Everyone's Friend", erizo_tag:"Ages 3 to 6", erizo_t:"The Hedgehog Who Was Everyone's Friend", erizo_s:"A story about friendship and boundaries",
  erizo_p:"Nico the hedgehog loves giving hugs, but with his friends he learns something very important: my body is mine, we ask before hugging, and a “no” is respected.",
  soon:"Coming soon", soon_long:"Coming soon to bookstores", watch_story:"▶ Watch the story",
  quote:"“Being strong isn't about roaring the loudest, it's about taking care of the ones you love.”", quote_src:"The Lion Who Healed a Heart",
  videos_h:"Stories on video", videos_p:"On the YouTube channel “Fábulas de Tarek”, the stories come to life with voices and music.",
  play:"Play video", v_leon_es:"The Lion Who Healed a Heart", v_full_es:"Full story · Spanish", v_danki:"Where Is Danki?", v_full_ar:"Full story · Arabic", v_short:"The lion, in one minute",
  channel:"Visit the YouTube channel", yt_note:"Videos load from YouTube only when you tap ▶.",
  about_h:"About the author",
  bio:"Tarek Kostali is a Moroccan author who lives in Catalonia. He writes children's fables about values such as friendship, forgiveness and family, and publishes them in Spanish, Arabic, English and French. He also tells them on his YouTube channel “Fábulas de Tarek”.",
  chip1:"🇲🇦 Morocco → Catalonia", chip2:"📚 4 languages", chip3:"▶ Fábulas de Tarek",
  _title:"Tarek Kostali · Fábulas de Tarek"
 },
 fr: {
  buy_h:"Acheter", ebook:"eBook", 
  upcoming_h:"Bientôt disponible · Nouveau roman", catalog_h:"Déjà disponibles · Fables illustrées",
  soon_novel:"Bientôt disponible", soon_novel_h:"Parution", soon_novel_btn:"Bientôt disponible · 2027",
  camellos_tag:"Roman jeunesse · Livre et livre audio · 2027",
  camellos1_alt:"Couverture : Tres camellos y un sueño — Livre premier : La mer fut témoin",
  camellos1_t:"Tres camellos y un sueño", camellos1_s:"Livre premier · La mer fut témoin",
  camellos1_p:"À Merzouga, Rayan, seize ans, regarde chaque matin vers le nord tandis que sa famille vit en louant trois chameaux. Quand la nouvelle tombe que la frontière de Ceuta est ouverte, il prend une décision qui changera sa vie et mettra à l’épreuve l’amour d’un père.",
  camellos2_alt:"Couverture : Tres camellos y un sueño — Livre deuxième : Le rêve espagnol",
  camellos2_t:"Tres camellos y un sueño", camellos2_s:"Livre deuxième · Le rêve espagnol",
  camellos2_p:"Pour tenir la promesse faite face à la mer, Rachid sacrifie tout afin que son fils puisse rejoindre l’Espagne. Entre Barbate, Malaga et Barcelone, Rayan découvre la peur, une solidarité inattendue et que les vrais rêves se construisent pas à pas.",
  brand:"Les Fables de Tarek", books_soon:"Les livres de Tarek en français arrivent bientôt.", videos_soon:"Les histoires en vidéo en français arrivent bientôt. En attendant, elles sont sur la chaîne YouTube en espagnol et en arabe.", 
  menu:"Menu", menu_close:"Fermer le menu", sections:"Rubriques",
  skip:"Aller au contenu", nav_books:"Livres", nav_videos:"Vidéos", nav_about:"L'auteur",
  photo_alt:"Tarek Kostali", eyebrow:"Histoires illustrées pour enfants", name:"Tarek Kostali",
  tagline:"Des fables qui transmettent des valeurs : l'amitié, le pardon et la famille. À lire ensemble et à écouter avant de dormir.",
  langs_line:"En espagnol, arabe, anglais et français.", cta_books:"Voir les livres", cta_videos:"▶ Histoires en vidéo",
  values_h:"Valeurs", v1_t:"Amitié", v1_p:"Prendre soin de ceux qui marchent à nos côtés.", v2_t:"Pardon", v2_p:"Ouvrir son cœur et recommencer.", v3_t:"Famille", v3_p:"La vraie richesse, c'est d'être ensemble.",
  books_h:"Les livres", books_p:"Des fables illustrées à lire à voix haute, en famille.",
  leon_alt:"Couverture : Le lion qui guérit un cœur", leon_tag:"De 4 à 8 ans", leon_t:"Le lion qui guérit un cœur", leon_s:"Une fable sur la bonté et la gratitude",
  leon_p:"Par une nuit d'orage, le lion Trueno trouve Ámbar, une lionne blessée, et la soigne jusqu'à ce qu'elle redevienne forte. De leur amour naissent Sol et Chispa… Une histoire tendre sur la bonté, la gratitude et l'amour d'un père.",
  in_es:"En espagnol", in_en:"En anglais", in_fr:"En français", in_ar:"En arabe", in_de:"En allemand", kindle:"Kindle", pb_es:"Broché",
  hormiga_alt:"Couverture : La fourmi qui quitta son foyer", hormiga_tag:"Inspiré d'une histoire vraie · Ados et adultes", hormiga_t:"La fourmi qui quitta son foyer", hormiga_s:"Le prix d'un rêve",
  hormiga_p:"Alma, une petite fourmi à l'imagination immense, quitte tout pour poursuivre son rêve à Couronne de Cristal, la colonie de l'autre côté de la rivière. Une fable sur l'ambition, la dignité et le courage de recommencer.",
  danki_alt:"Couverture : Où est Danki ?", danki_tag:"De 3 à 8 ans", danki_t:"Où est Danki ?", danki_s:"Une histoire de famille et d'amitié",
  danki_p:"Chaque matin, l'âne Danki emmène Leo à l'école par un long chemin de pierres. Mais un jour, à la sortie de la classe, Danki n'est plus là… Une histoire tendre sur la famille, l'amitié avec les animaux et la vraie richesse : être ensemble.",
  erizo_alt:"Couverture : Le hérisson ami de tous", erizo_tag:"De 3 à 6 ans", erizo_t:"Le hérisson ami de tous", erizo_s:"Une histoire sur l’amitié et les limites",
  erizo_p:"Nico le hérisson adore faire des câlins, mais avec ses amis il apprend une chose très importante : mon corps m’appartient, on demande avant de faire un câlin, et un « non » se respecte.",
  soon:"Bientôt", soon_long:"Bientôt en librairie", watch_story:"▶ Voir l'histoire en vidéo",
  quote:"« Être fort, ce n'est pas rugir le plus fort, mais prendre soin de ceux qu'on aime. »", quote_src:"Le lion qui guérit un cœur",
  videos_h:"Histoires en vidéo", videos_p:"Sur la chaîne YouTube « Fábulas de Tarek », les histoires prennent vie avec des voix et de la musique.",
  play:"Lire la vidéo", v_leon_es:"Le lion qui guérit un cœur", v_full_es:"Histoire complète · Espagnol", v_danki:"Où est Danki ?", v_full_ar:"Histoire complète · Arabe", v_short:"Le lion, en une minute",
  channel:"Voir la chaîne YouTube", yt_note:"Les vidéos se chargent depuis YouTube seulement quand vous appuyez sur ▶.",
  about_h:"L'auteur",
  bio:"Tarek Kostali est un auteur marocain qui vit en Catalogne. Il écrit des fables pour enfants sur des valeurs comme l'amitié, le pardon et la famille, et les publie en espagnol, en arabe, en anglais et en français. Il les raconte aussi sur sa chaîne YouTube « Fábulas de Tarek ».",
  chip1:"🇲🇦 Maroc → Catalogne", chip2:"📚 4 langues", chip3:"▶ Fábulas de Tarek",
  _title:"Tarek Kostali · Fábulas de Tarek"
 },
 ar: {
  buy_h:"شراء", ebook:"كتاب إلكتروني", 
  upcoming_h:"قريبًا · رواية جديدة", catalog_h:"متوفّرة الآن · حكايات مصوّرة",
  soon_novel:"قريبًا", soon_novel_h:"الإصدار", soon_novel_btn:"قريبًا · 2027",
  camellos_tag:"رواية لليافعين · كتاب ورقي وصوتي · 2027",
  camellos1_alt:"غلاف: ثلاثة جمال وحلم — الكتاب الأول: البحر كان شاهدًا",
  camellos1_t:"ثلاثة جمال وحلم", camellos1_s:"الكتاب الأول · البحر كان شاهدًا",
  camellos1_p:"في مرزوكة، ينظر ريان ذو الستة عشر عامًا كل فجرٍ نحو الشمال بينما تعيش عائلته من تأجير ثلاثة جمال. وحين ينتشر خبر انفتاح حدود سبتة، يتّخذ قرارًا سيغيّر حياته ويختبر عمق محبّة الأب.",
  camellos2_alt:"غلاف: ثلاثة جمال وحلم — الكتاب الثاني: الحلم الإسباني",
  camellos2_t:"ثلاثة جمال وحلم", camellos2_s:"الكتاب الثاني · الحلم الإسباني",
  camellos2_p:"لوفاء الوعد الذي قطعه أمام البحر، يضحّي رشيد بكل ما يملك ليصل ابنه إلى إسبانيا. وبين بارباتي ومالقة وبرشلونة، يكتشف ريان الخوف والتضامن غير المتوقّع، وأن الأحلام الحقيقية تُبنى خطوةً بعد خطوة.",
  brand:"حكايات طارق", books_soon:"كتب طارق باللغة العربية قريبًا. وحتى ذلك الحين، شاهد قصة الأسد بالعربية في قسم الفيديو.", videos_soon:"قصص الفيديو بالعربية قريبًا.", 
  menu:"القائمة", menu_close:"إغلاق القائمة", sections:"الأقسام",
  skip:"انتقل إلى المحتوى", nav_books:"الكتب", nav_videos:"الفيديوهات", nav_about:"عن الكاتب",
  photo_alt:"طارق القسطالي", eyebrow:"قصص مصوّرة للأطفال", name:"طارق القسطالي",
  tagline:"حكايات تحمل قيمًا جميلة: الصداقة والتسامح والعائلة. لنقرأها معًا ونستمع إليها قبل النوم.",
  langs_line:"بالإسبانية والعربية والإنجليزية والفرنسية.", cta_books:"تصفّح الكتب", cta_videos:"▶ قصص بالفيديو",
  values_h:"القيم", v1_t:"الصداقة", v1_p:"أن نرعى من يسير إلى جانبنا.", v2_t:"التسامح", v2_p:"أن نفتح قلوبنا ونبدأ من جديد.", v3_t:"العائلة", v3_p:"الثروة الحقيقية أن نكون معًا.",
  books_h:"الكتب", books_p:"حكايات مصوّرة للقراءة بصوت عالٍ مع العائلة.",
  leon_alt:"غلاف: الأسد الذي شفى قلبًا", leon_tag:"من 4 إلى 8 سنوات", leon_t:"الأسد الذي شفى قلبًا", leon_s:"حكاية عن الطيبة والوفاء",
  leon_p:"في ليلة عاصفة، يجد الأسد رعد لبؤةً جريحة اسمها عنبر، فيعتني بها حتى تستعيد قوتها. ومن حبّهما يولد شبلان مرحان… قصة رقيقة عن الطيبة والوفاء وحبّ الأب.",
  in_es:"بالإسبانية", in_en:"بالإنجليزية", in_fr:"بالفرنسية", in_ar:"بالعربية", in_de:"بالألمانية", kindle:"كيندل", pb_es:"غلاف ورقي",
  hormiga_alt:"غلاف: النملة التي غادرت بيتها", hormiga_tag:"مستوحاة من قصة حقيقية · لليافعين والكبار", hormiga_t:"النملة التي غادرت بيتها", hormiga_s:"ثمن مطاردة الحلم",
  hormiga_p:"ألما نملة صغيرة بخيال واسع، تترك كل شيء لتطارد حلمها في المستعمرة الكبيرة على الضفة الأخرى من النهر. حكاية عن الطموح والكرامة وشجاعة البدء من جديد.",
  danki_alt:"غلاف: أين دانكي؟", danki_tag:"من 3 إلى 8 سنوات", danki_t:"أين دانكي؟", danki_s:"قصة عن العائلة والصداقة",
  danki_p:"كل صباح يحمل الحمار الطيب دانكي يوسف إلى المدرسة عبر طريق طويل في الغابة. لكن في يوم من الأيام، حين يخرج يوسف من الصف… لا يجد دانكي! قصة دافئة عن العائلة والصداقة، والثروة الحقيقية: أن نكون معًا.",
  erizo_alt:"الغلاف: القنفذ صديق الجميع", erizo_tag:"من 3 إلى 6 سنوات", erizo_t:"القنفذ صديق الجميع", erizo_s:"حكاية عن الصداقة والحدود",
  erizo_p:"يحبّ القنفذ نيكو أن يعانق الجميع، لكنه يتعلّم مع أصدقائه شيئًا مهمًا جدًا: جسدي ملكي، نستأذن قبل العناق، وكلمة «لا» تُحترم.",
  soon:"قريبًا", soon_long:"قريبًا في المكتبات", watch_story:"▶ شاهد القصة بالفيديو",
  quote:"«القوة ليست في الزئير الأعلى، بل في رعاية من نحب.»", quote_src:"الأسد الذي شفى قلبًا",
  videos_h:"قصص بالفيديو", videos_p:"على قناة يوتيوب «\u2068Fábulas de Tarek\u2069» تنبض القصص بالحياة بالأصوات والموسيقى.",
  play:"تشغيل الفيديو", v_leon_es:"الأسد الذي شفى قلبًا", v_full_es:"القصة كاملة · بالإسبانية", v_danki:"أين دانكي؟", v_full_ar:"القصة كاملة · بالعربية", v_short:"الأسد في دقيقة",
  channel:"زر القناة على يوتيوب", yt_note:"لا تُحمَّل الفيديوهات من يوتيوب إلا عند الضغط على ▶.",
  about_h:"عن الكاتب",
  bio:"طارق القسطالي كاتب مغربي يعيش في كتالونيا. يكتب حكايات للأطفال عن قيم مثل الصداقة والتسامح والعائلة، وينشرها بالإسبانية والعربية والإنجليزية والفرنسية. ويرويها أيضًا على قناته في يوتيوب «\u2068Fábulas de Tarek\u2069».",
  chip1:"🇲🇦 المغرب ← كتالونيا", chip2:"📚 أربع لغات", chip3:"▶ Fábulas de Tarek",
  _title:"طارق القسطالي · Fábulas de Tarek"
 },
 de: {
  buy_h:"Kaufen", ebook:"E-Book", 
  upcoming_h:"Demnächst · Neuer Jugendroman", catalog_h:"Fabeln & Bilderbücher",
  soon_novel:"Demnächst", soon_novel_h:"Veröffentlichung", soon_novel_btn:"Demnächst · 2027",
  camellos_tag:"Jugendroman · Buch & Hörbuch · 2027",
  camellos1_alt:"Cover: Tres camellos y un sueño — Erstes Buch: Das Meer war Zeuge",
  camellos1_t:"Tres camellos y un sueño", camellos1_s:"Erstes Buch · Das Meer war Zeuge",
  camellos1_p:"In Merzouga blickt der sechzehnjährige Rayan jeden Morgen nach Norden, während seine Familie vom Verleih dreier Kamele lebt. Als sich herumspricht, dass die Grenze von Ceuta offen ist, trifft er eine Entscheidung, die sein Leben verändert und die Liebe seines Vaters auf die Probe stellt.",
  camellos2_alt:"Cover: Tres camellos y un sueño — Zweites Buch: Der spanische Traum",
  camellos2_t:"Tres camellos y un sueño", camellos2_s:"Zweites Buch · Der spanische Traum",
  camellos2_p:"Um sein Versprechen am Meer zu halten, opfert Rachid alles, damit sein Sohn Spanien erreichen kann. Zwischen Barbate, Málaga und Barcelona entdeckt Rayan Angst, unerwartete Hilfsbereitschaft und dass wahre Träume Schritt für Schritt wachsen.",
  brand:"Tareks Fabeln", books_soon:"Tareks Bücher auf Deutsch sind bald erhältlich.", videos_soon:"Die Geschichten als Video auf Deutsch kommen bald. Bis dahin gibt es sie auf dem YouTube-Kanal auf Spanisch und Arabisch.",
  menu:"Menü", menu_close:"Menü schließen", sections:"Bereiche",
  skip:"Zum Inhalt springen", nav_books:"Bücher", nav_videos:"Videos", nav_about:"Über den Autor",
  photo_alt:"Tarek Kostali", eyebrow:"Illustrierte Geschichten für Kinder", name:"Tarek Kostali",
  tagline:"Fabeln mit Werten: Freundschaft, Vergebung und Familie. Zum gemeinsamen Lesen und Zuhören vor dem Einschlafen.",
  langs_line:"Auf Spanisch, Arabisch, Englisch, Französisch – und bald auf Deutsch.", cta_books:"Zu den Büchern", cta_videos:"▶ Geschichten als Video",
  values_h:"Werte", v1_t:"Freundschaft", v1_p:"Für die da sein, die mit dir gehen.", v2_t:"Vergebung", v2_p:"Das Herz öffnen und neu anfangen.", v3_t:"Familie", v3_p:"Der wahre Reichtum ist, zusammen zu sein.",
  books_h:"Die Bücher", books_p:"Illustrierte Fabeln zum Vorlesen, in der Familie.",
  leon_alt:"Cover: Der Löwe, der ein Herz heilte und sein Zuhause verlor", leon_tag:"4 bis 8 Jahre", leon_t:"Der Löwe, der ein Herz heilte und sein Zuhause verlor", leon_s:"Eine Fabel über Güte und Dankbarkeit",
  leon_p:"In einer stürmischen Nacht findet der Löwe Trueno die verletzte Löwin Ámbar und pflegt sie, bis sie wieder stark ist. Aus ihrer Liebe werden Sol und Chispa geboren … Eine zärtliche Geschichte über Güte, Dankbarkeit und die Liebe eines Vaters.",
  in_es:"Auf Spanisch", in_en:"Auf Englisch", in_fr:"Auf Französisch", in_ar:"Auf Arabisch", in_de:"Auf Deutsch", kindle:"Kindle", pb_es:"Taschenbuch",
  hormiga_alt:"Cover: Die Ameise, die ihr Zuhause verließ", hormiga_tag:"Nach einer wahren Begebenheit · Jugendliche und Erwachsene", hormiga_t:"Die Ameise, die ihr Zuhause verließ", hormiga_s:"Der Preis eines Traums",
  hormiga_p:"Alma, eine kleine Ameise mit riesiger Fantasie, lässt alles zurück, um ihrem Traum nach Kristallkrone zu folgen, der Kolonie auf der anderen Seite des Flusses. Eine Fabel über Ehrgeiz, Würde und den Mut, neu anzufangen.",
  danki_alt:"Cover: Wo ist Danki?", danki_tag:"3 bis 8 Jahre", danki_t:"Wo ist Danki?", danki_s:"Eine Geschichte über Familie und Freundschaft",
  danki_p:"Jeden Morgen trägt der Esel Danki den kleinen Leo auf einem langen, steinigen Weg zur Schule. Doch eines Tages, nach dem Unterricht, ist Danki nicht da … Eine zärtliche Geschichte über Familie, die Freundschaft mit Tieren und den wahren Reichtum: zusammen zu sein.",
  erizo_alt:"Cover: Der Igel, der allen ein Freund war", erizo_tag:"3 bis 6 Jahre", erizo_t:"Der Igel, der allen ein Freund war", erizo_s:"Eine Geschichte über Freundschaft und Grenzen",
  erizo_p:"Igel Nico verschenkt am liebsten Umarmungen – doch mit seinen Freunden lernt er etwas sehr Wichtiges: Mein Körper gehört mir, vor dem Umarmen wird gefragt, und ein Nein wird respektiert.",
  soon:"Bald erhältlich", soon_long:"Bald im Buchhandel", soon_de:"Bald erhältlich · tolino", watch_story:"▶ Die Geschichte als Video",
  quote:"„Stark sein heißt nicht, am lautesten zu brüllen, sondern für die zu sorgen, die man liebt.“", quote_src:"Der Löwe, der ein Herz heilte",
  videos_h:"Geschichten als Video", videos_p:"Auf dem YouTube-Kanal „Fábulas de Tarek“ werden die Geschichten mit Stimmen und Musik lebendig.",
  play:"Video abspielen", v_leon_es:"Der Löwe, der ein Herz heilte", v_full_es:"Ganze Geschichte · Spanisch", v_danki:"Wo ist Danki?", v_full_ar:"Ganze Geschichte · Arabisch", v_short:"Der Löwe in einer Minute",
  channel:"Zum YouTube-Kanal", yt_note:"Die Videos werden erst von YouTube geladen, wenn du auf ▶ tippst.",
  about_h:"Über den Autor",
  bio:"Tarek Kostali ist ein marokkanischer Autor, der in Katalonien lebt. Er schreibt Kinderfabeln über Werte wie Freundschaft, Vergebung und Familie und veröffentlicht sie auf Spanisch, Arabisch, Englisch und Französisch – bald auch auf Deutsch. Auf seinem YouTube-Kanal „Fábulas de Tarek“ erzählt er sie auch.",
  chip1:"🇲🇦 Marokko → Katalonien", chip2:"📚 5 Sprachen", chip3:"▶ Fábulas de Tarek",
  _title:"Tarek Kostali · Fábulas de Tarek"
 },
};
var LANGS = ["es","en","fr","ar","de"];
var nodes = document.querySelectorAll("[data-i18n]");
var altNodes = document.querySelectorAll("[data-i18n-alt]");
var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
var es = {_title: document.title};
nodes.forEach(function(n){ var k=n.getAttribute("data-i18n"); if(!(k in es)) es[k]=n.textContent; });
altNodes.forEach(function(n){ var k=n.getAttribute("data-i18n-alt"); if(!(k in es)) es[k]=n.getAttribute("alt"); });
ariaNodes.forEach(function(n){ var k=n.getAttribute("data-i18n-aria"); if(!(k in es)) es[k]=n.getAttribute("aria-label"); });
T.es = es;

function setLang(lang){
  if(LANGS.indexOf(lang)<0) lang="es";
  var d = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang==="ar") ? "rtl" : "ltr";
  nodes.forEach(function(n){ var k=n.getAttribute("data-i18n"); if(d[k]!=null) n.textContent=d[k]; });
  altNodes.forEach(function(n){ var k=n.getAttribute("data-i18n-alt"); if(d[k]!=null) n.setAttribute("alt", d[k]); });
  ariaNodes.forEach(function(n){ var k=n.getAttribute("data-i18n-aria"); if(d[k]!=null) n.setAttribute("aria-label", d[k]); });
  document.querySelectorAll("img[data-cover]").forEach(function(img){
    var have=(img.getAttribute("data-langs")||"es").split(" ");
    var l = have.indexOf(lang)>=0 ? lang : (have.indexOf("es")>=0 ? "es" : have[0]);
    var src="img/cover-"+img.getAttribute("data-cover")+"-"+l+".webp";
    if(img.getAttribute("src")!==src) img.setAttribute("src",src);
  });
  document.querySelectorAll("[data-only]").forEach(function(n){ n.hidden = (n.getAttribute("data-only").split(" ").indexOf(lang)<0); });
  document.querySelectorAll(".video-grid").forEach(function(g){ var n=g.querySelectorAll(".video:not([hidden])").length; g.hidden = !n; g.classList.toggle("one", n===1); g.setAttribute("data-count", String(n)); });
  document.title = d._title || es._title;
  document.querySelectorAll(".langs button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-lang")===lang)); });
  try{ localStorage.setItem("lang",lang); }catch(e){}
}
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click", function(){ setLang(b.getAttribute("data-lang")); });
});
var start = null;
var m = /[?&]lang=(es|en|fr|ar|de)/.exec(location.search);
if(m) start=m[1];
if(!start){ try{ start=localStorage.getItem("lang"); }catch(e){} }
setLang(start||"es");

/* YouTube: privacy-friendly, loaded only on tap */
document.querySelectorAll("a.yt[data-yt]").forEach(function(a){
  a.addEventListener("click", function(ev){
    ev.preventDefault();
    var id=a.getAttribute("data-yt");
    var f=document.createElement("iframe");
    f.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(id)+"?autoplay=1&rel=0&playsinline=1";
    f.title=a.parentNode.querySelector("figcaption strong").textContent;
    f.allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.allowFullscreen=true;
    f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");
    a.replaceWith ? (function(){ var w=document.createElement("div"); w.className=a.className; w.appendChild(f); a.replaceWith(w); })() : a.parentNode.replaceChild(f,a);
  });
});

/* Cortina: full-screen curtain menu */
(function(){
  var btn=document.querySelector(".menu-btn"), cur=document.getElementById("cortina");
  if(!btn||!cur) return;
  var closeBtn=cur.querySelector(".curtain-close");
  var outside=[document.querySelector("main"),document.querySelector(".foot"),document.querySelector(".bar"),document.querySelector(".skip")];
  var html=document.documentElement, savedY=0, open=false;
  function focusables(){ return [].slice.call(cur.querySelectorAll("a[href],button")).filter(function(e){return e.offsetParent!==null;}); }
  function lock(){ savedY=window.scrollY||window.pageYOffset; html.classList.add("menu-open");
    document.body.style.position="fixed"; document.body.style.top=(-savedY)+"px"; document.body.style.left="0"; document.body.style.right="0"; }
  function unlock(){ html.classList.remove("menu-open");
    document.body.style.position=""; document.body.style.top=""; document.body.style.left=""; document.body.style.right="";
    var sb=html.style.scrollBehavior; html.style.scrollBehavior="auto"; window.scrollTo(0,savedY); html.style.scrollBehavior=sb; }
  function setOpen(v, opts){
    if(v===open) return; open=v; opts=opts||{};
    btn.setAttribute("aria-expanded",String(v));
    cur.setAttribute("aria-hidden",String(!v));
    outside.forEach(function(el){ if(!el) return; if(v){ el.setAttribute("inert",""); el.setAttribute("aria-hidden","true"); } else { el.removeAttribute("inert"); el.removeAttribute("aria-hidden"); } });
    if(v){ lock(); cur.classList.add("is-open"); setTimeout(function(){ closeBtn.focus({preventScroll:true}); },60); }
    else { cur.classList.remove("is-open"); unlock(); if(opts.target){ var t=document.querySelector(opts.target);
        if(t){ setTimeout(function(){ t.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth", block:"start"}); },260); } }
      if(!opts.target) btn.focus({preventScroll:true}); }
  }
  btn.addEventListener("click",function(){ setOpen(true); });
  closeBtn.addEventListener("click",function(){ setOpen(false); });
  cur.querySelectorAll("a[data-jump]").forEach(function(a){
    a.addEventListener("click",function(ev){ ev.preventDefault(); var href=a.getAttribute("href");
      setOpen(false,{target:href}); try{ history.replaceState(null,"",href); }catch(e){} });
  });
  document.addEventListener("keydown",function(ev){
    if(!open) return;
    if(ev.key==="Escape"){ ev.preventDefault(); setOpen(false); return; }
    if(ev.key==="Tab"){ var f=focusables(); if(!f.length) return; var first=f[0], last=f[f.length-1];
      if(ev.shiftKey && document.activeElement===first){ ev.preventDefault(); last.focus(); }
      else if(!ev.shiftKey && document.activeElement===last){ ev.preventDefault(); first.focus(); } }
  });
})();
})();
