// Surat Explorer extras: food, markets, getting around, essentials. Content supplied by the site owner.
// No vendor prices, no distances, no photos. Map links are Google Maps searches built in the page.
const T = (gu, en) => ({ gu, en });

export const suratFood = [
  { id: 'surti-locho', name: T('સુરતી લોચો', 'Surti Locho'), tag: T('સવારનો ખાસ નાસ્તો', 'Signature breakfast'), q: 'Surti Locho', desc: T('સેવ, માખણ/તેલ, લીલી ચટણી અને ખાસ લોચો મસાલા સાથે પીરસાતી સુરતની પ્રખ્યાત વાનગી.', 'Steamed spiced gram-flour delicacy topped with sev, butter/oil, green chutney and special locho masala.') },
  { id: 'khaman', name: T('ખમણ', 'Khaman'), tag: T('આખો દિવસ ફરસાણ', 'All-day farsan'), q: 'Khaman', desc: T('રાઈ, મીઠા લીમડા અને લીલા મરચાના વઘાર સાથેના નરમ અને સ્વાદિષ્ટ ખમણ.', 'Soft, fluffy steamed chana dal cubes tempered with mustard seeds, curry leaves and green chillies.') },
  { id: 'sev-khamani', name: T('સેવ ખમણી', 'Sev Khamani'), tag: T('ખાટી-મીઠી', 'Sweet & tangy'), q: 'Sev Khamani', desc: T('ઝીણી સેવ, દાડમના દાણા અને કોથમીરથી સજાવેલી ખાટી-મીઠી સેવ ખમણી.', 'Crumbled spiced chana dal topped with crisp sev, pomegranate pearls and coriander.') },
  { id: 'ghari', name: T('ઘારી', 'Ghari'), tag: T('પરંપરાગત મીઠાઈ', 'Traditional mithai'), q: 'Ghari', desc: T('માવા, શુદ્ધ ઘી અને પિસ્તા-બદામથી ભરપૂર સુરતની પરંપરાગત મીઠાઈ.', 'Rich traditional Surti sweet filled with mawa, pure ghee and dry fruits.') },
  { id: 'undhiyu', name: T('ઊંધિયું', 'Undhiyu'), tag: T('શિયાળુ ગુજરાતી શાક', 'Winter Gujarati dish'), q: 'Undhiyu', desc: T('સુરતી પાપડી, રતાળુ, મુઠીયા અને લીલા મસાલાથી બનતું પ્રખ્યાત ગુજરાતી શાક.', 'Slow-cooked winter vegetable medley with muthiya, purple yam, Surti papdi and green herbs.') },
  { id: 'ponk', name: T('પોંક (શિયાળુ વિશેષ)', 'Ponk (seasonal)'), tag: T('શિયાળુ વિશેષ (નવે–ફેબ્રુ)', 'Winter specialty (Nov–Feb)'), q: 'Ponk', desc: T('શિયાળામાં લીંબુ, મરી સેવ અને લસણની ચટણી સાથે પીરસાતો તાજો શેકેલો પોંક.', 'Tender roasted sorghum (jowar) grains served fresh with lemon, pepper sev and garlic chutney in winter.') },
];

export const suratMarkets = [
  { id: 'chowk-bazaar', name: T('ચોક બજાર અને જૂના શહેરની ગલીઓ', 'Chowk Bazaar & Old City Lanes'), q: 'Chowk Bazaar, Surat, Gujarat', desc: T('પરંપરાગત હસ્તકલા, જરીકામ અને સ્થાનિક બજાર.', 'Traditional handicrafts, jari work and local market atmosphere.') },
  { id: 'ring-road', name: T('રિંગ રોડ ટેક્સટાઇલ માર્કેટ', 'Ring Road Textile Market'), q: 'Ring Road Textile Market, Surat, Gujarat', desc: T('કાપડ અને ડ્રેસ મટિરિયલનું મોટું બજાર.', 'A large textile and dress-material market.') },
  { id: 'saree', name: T('સુરત સાડી માર્કેટ (સહારા દરવાજા અને ઘોડદોડ રોડ)', 'Surat Saree Markets (Sahara Darwaja & Ghod Dod Road)'), q: 'Sahara Darwaja Textile Market, Surat, Gujarat', desc: T('સિલ્ક, જ્યોર્જેટ અને એમ્બ્રોઇડરી સાડીઓના શોરૂમ.', 'Showrooms for silk, georgette and embroidered sarees.') },
  { id: 'diamond', name: T('સુરત ડાયમંડ બુર્સ અને મહિધરપુરા હીરા બજાર', 'Surat Diamond Bourse & Mahidharpura Diamond Market'), q: 'Surat Diamond Bourse, Khajod, Surat, Gujarat', desc: T('હીરા કટિંગ અને પોલિશિંગનું કેન્દ્ર.', 'A diamond cutting and polishing hub.'), notice: T('મુલાકાતી પ્રવેશ સૂચના: ઉચ્ચ સુરક્ષા ધરાવતો વિસ્તાર. મુલાકાત પહેલાં પૂર્વ મંજૂરી અને ઓળખપત્ર ચકાસણી અનિવાર્ય છે.', 'Visitor access notice: high-security commercial zones. Prior appointment, ID verification and entry permission must be confirmed before visiting.') },
];

export const suratAround = [
  { id: 'auto', title: T('ઓટો-રિક્ષા', 'Auto-rickshaws'), body: T('જૂના સુરત (ચોક બજાર) અને આધુનિક વિસ્તારોમાં સહેલાઈથી મળે છે; બેસતાં પહેલાં ભાડું કે મીટર નક્કી કરો.', 'Widely available in Old Surat (Chowk Bazaar) and modern areas; confirm the fare or meter before boarding.') },
  { id: 'cab', title: T('એપ આધારિત કેબ', 'App-based cabs'), body: T('ડુમસ સી ફેસ, જહાંગીરપુરા અને એરપોર્ટ જેવા લાંબા અંતર માટે અનુકૂળ.', 'Convenient for longer stretches such as Dumas Sea Face, Jahangirpura and airport transfers.') },
  { id: 'walk', title: T('ચાલવું', 'Walking'), body: T('ચોક બજારના નાના હેરિટેજ વિસ્તાર (સુરત કિલ્લો, ક્લોક ટાવર, મુઘલ સરાય) માટે ઉત્તમ.', 'Good for the compact Chowk Bazaar heritage cluster (Surat Fort, Clock Tower, Mughal Sarai).') },
];

export const suratEssentials = [
  { id: 'monday', title: T('સોમવારની બંધી', 'Monday closure'), body: T('સુરત કિલ્લો અને સાયન્સ સેન્ટર (સિટી લાઇટ) સોમવારે અને નિર્ધારિત જાહેર રજાઓમાં બંધ રહે છે (સુરત મહાનગરપાલિકા પેજ મુજબ). હેરિટેજ અને મ્યુઝિયમની મુલાકાત મંગળવારથી રવિવાર વચ્ચે ગોઠવો.', 'Surat Fort and the Science Centre (City Light) are closed on Mondays and on some designated holidays (per the Surat Municipal Corporation pages). Plan heritage and museum visits Tuesday to Sunday.') },
  { id: 'best', title: T('મુલાકાત માટે શ્રેષ્ઠ સમય', 'Best time to visit'), body: T('ઓક્ટોબરથી માર્ચ શહેરમાં ફરવા માટે વધુ આરામદાયક છે. ઊંધિયું જેવી શિયાળુ વાનગીઓ અને પોંક (નવેમ્બર–ફેબ્રુઆરી) મોસમી છે. ઉનાળો (એપ્રિલ–જૂન) ગરમ અને ભેજવાળો હોઈ શકે.', 'October to March is more comfortable for exploring the city. Winter dishes like Undhiyu and Ponk (Nov–Feb) are seasonal. Summers (April–June) can be hot and humid.') },
  { id: 'warn', title: T('મહત્વની સૂચનાઓ', 'Important notes'), body: T('ડુમસ સી ફેસ પર સ્થાનિક પોલીસ/મહાનગરપાલિકાની સૂચનાઓ પાળો અને ઊંડા પાણી કે કાદવમાં ન જશો. રિંગ રોડ પરના હોલસેલ ટેક્સટાઇલ ટાવરની મુલાકાત પહેલાં છૂટક ખરીદીની ઉપલબ્ધતા ચકાસો.', 'At Dumas Sea Face follow local police/municipal advisories and avoid deep water and mudflats. Check retail availability before visiting wholesale textile towers on Ring Road.') },
  { id: 'dress', title: T('સલામતી અને ડ્રેસ કોડ', 'Safety & dress code'), body: T('ચિંતામણી જૈન મંદિર, અંબિકા નિકેતન, ISKCON અને BAPS સ્વામિનારાયણ મંદિરમાં શાલીન પોશાક આવકાર્ય છે. જૂના સુરતની ગલીઓ માટે હળવા સુતરાઉ કપડાં, પાણી અને આરામદાયક ચાલવાના બૂટ સાથે રાખો.', 'Modest attire is appreciated at Chintamani Jain Temple, Ambika Niketan, ISKCON and BAPS Swaminarayan Temple. Carry light cotton clothing, water and comfortable walking shoes for the Old Surat lanes.') },
];
