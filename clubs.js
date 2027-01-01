import {englishClubs,englishCrests,englishColours,englishAbbreviations} from './england.js'
export const crest=i=>i>=12?englishCrests[i-12]:i<3?['lfc','mufc','bvb'][i]+'.svg':[86,83,132,160,176,103,110,1929,437][i-3]+'.png'
export const clubs=[
 ['Real Madrid','Santiago Bernabéu','Madrid, Spain','1947','83,186',[
 ['Castellana','The stadium’s west side runs along the Paseo de la Castellana. Its curved steel skin wraps around the corner towers.'],
 ['Fondo Sur','A steep wall of white seats overlooks the south goal. The stadium opened here as Nuevo Chamartín.'],
 ['Padre Damián','The east side faces Calle del Padre Damián. Its expansion completed the high ring of seats around the pitch.'],
 ['Fondo Norte','Above the north goal, the retractable roof can close the central opening. The giant screen follows the pitch around all four sides.']]],
 ['FC Barcelona','Camp Nou','Barcelona, Spain','1957','62,652',[
 ['Tribuna','The main stand housed the original covered seats. Its roof became the defining feature of the old Camp Nou skyline.'],
 ['Gol Sud','This end looks back across the pitch towards the northern goal. Rebuilding began with the removal of the old third tier.'],
 ['Lateral','The words Més que un club appeared across this broad bank of seats. The redevelopment takes the stadium towards a planned 105,000 capacity.'],
 ['Gol Nord','Behind the north goal, the bowl curves into the long lateral stand. Camp Nou hosted the 1999 Champions League final.']]],
 ['Bayern Munich','Allianz Arena','Munich, Germany','2005','75,024',[
 ['West stand','The main stand houses the dugouts and media areas. The arena opened in 2005 to replace the Olympiastadion as Bayern’s home.'],
 ['Südkurve','The south curve is the centre of Bayern’s vocal support. Standing areas change configuration for European matches.'],
 ['East stand','Three continuous tiers pull spectators close to the pitch. The club installed red seats and Bayern lettering in 2018.'],
 ['North end','The exterior is built from inflated membrane panels. Thousands of lights turn them red for Bayern home games.']]],
 ['Paris Saint-Germain','Parc des Princes','Paris, France','1972','47,929',[
 ['Tribune Présidentielle','Roger Taillibert designed the present ground. Its concrete supports also carry the lighting around the roof.'],
 ['Tribune Boulogne','The Kop of Boulogne took shape behind this goal in the late 1970s.'],
 ['Tribune Paris','From the long side the repeating concrete ribs are especially clear. The ground sits above part of the Paris ring road.'],
 ['Virage Auteuil','The north curve is home to the Collectif Ultras Paris. Large choreographies often cover both tiers before kick-off.']]],
 ['Olympique de Marseille','Stade Vélodrome','Marseille, France','1937','67,394',[
 ['Jean Bouin','Named after a Marseille-born distance runner, the main stand was rebuilt ahead of Euro 2016.'],
 ['Virage Sud','The south curve bears the name of Patrice de Peretti, a supporter remembered as Depé.'],
 ['Ganay','The Ganay stand rises under the sweeping white roof. The stadium originally included a cycling track.'],
 ['Virage Nord','The Virage Nord brings several supporters’ groups together behind the goal. Their flags and drums face the Virage Sud across the pitch.']]],
 ['AC Milan','San Siro','Milan, Italy','1926','75,817',[
 ['Tribuna Rossa','Milan president Piero Pirelli commissioned the ground. The red stand houses the benches and the main hospitality areas.'],
 ['Curva Sud','Milan’s most vocal supporters occupy the blue end. Their banners span the tiers on derby nights.'],
 ['Tribuna Arancio','The orange side has two tiers. The neighbouring racecourse limited the 1990 expansion on this side.'],
 ['Curva Nord','Spiral ramps wind around concrete towers. Four corner towers carry the red roof structure added for Italia 90.']]],
 ['Inter Milan','Giuseppe Meazza','Milan, Italy','1926','75,817',[
 ['Tribuna Rossa','Inter moved here in 1947. The shared stadium took the name of Giuseppe Meazza in 1980.'],
 ['Curva Sud','The blue end faces Inter’s north curve. The two ends trade elaborate displays during the Derby della Madonnina.'],
 ['Tribuna Arancio','The lower orange side is the only stand without a third tier. It gives the stadium its asymmetric outline.'],
 ['Curva Nord','The green end is the traditional home of Inter’s organised support. Eleven spiral towers ring the stadium.']]],
 ['SL Benfica','Estádio da Luz','Lisbon, Portugal','2003','68,100',[
 ['Presidential stand','The new ground opened beside the previous stadium in 2003. Both share the nickname A Catedral.'],
 ['South end','The red seats follow a continuous bowl. The steep end brings supporters close to the goal.'],
 ['East stand','Four steel arches support a translucent roof that admits sunlight onto the pitch.'],
 ['North end','An eagle traditionally flies over the stands before home matches. This ground hosted the Euro 2004 final.']]],
 ['FC Porto','Estádio do Dragão','Porto, Portugal','2003','50,033',[
 ['West stand','Architect Manuel Salgado designed the replacement for the Estádio das Antas. It opened with a friendly against Barcelona.'],
 ['South stand','The Super Dragões gather behind the south goal. The low end leaves views beyond the bowl.'],
 ['East stand','The long roof reaches over the upper seats. Blue tiles connect the stadium to Porto’s architectural traditions.'],
 ['North stand','The two long stands rise above the ends. The ground staged the opening match of Euro 2004 and the 2021 Champions League final.']]]
]


clubs.push(...englishClubs)
export const crestFallback=i=>i<12?crest(i):'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect x="12" y="12" width="176" height="176" rx="88" fill="'+englishColours[i-12]+'"/><circle cx="100" cy="100" r="82" fill="none" stroke="#fff" stroke-width="3"/><text x="100" y="114" fill="'+(i===14||i===15?'#122540':'#fff')+'" font-family="Arial,sans-serif" font-size="43" font-weight="bold" text-anchor="middle">'+englishAbbreviations[i-12]+'</text></svg>')
