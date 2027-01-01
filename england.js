// England expansion: IDs 12–15 intentionally follow the original twelve clubs.
export const englishClubs = [
 ['Arsenal','Emirates Stadium','London, England','2006','60,704',[
  ['West Stand','The main stand houses the tunnel, dugouts and premium seating. The stadium replaced Highbury in 2006.'],
  ['North Bank','Named in tribute to the famous Highbury terrace, the north end rises in a continuous bowl.'],
  ['East Stand','The long east stand looks across the pitch towards the main stand, framed by the roof’s sweeping steel structure.'],
  ['Clock End','The historic Highbury clock was reinstated above the south goal, linking the two Arsenal grounds.']]],
 ['Chelsea','Stamford Bridge','London, England','1877','40,343',[
  ['West Stand','The modern west stand houses hospitality and the main frontage facing Fulham Road.'],
  ['Matthew Harding Stand','The supporters’ end is named for the late Chelsea director. It replaced the old North Stand in the 1990s.'],
  ['East Stand','The tall three-tier east stand dates from the redevelopment of the 1970s.'],
  ['Shed End','The Shed was once the standing terrace at the south end. Today it houses home and visiting fans.']]],
 ['Manchester City','Etihad Stadium','Manchester, England','2002','60,000+',[
  ['Colin Bell Stand','Named for one of City’s finest midfielders, the west stand overlooks the team benches.'],
  ['South Stand','The south end gained a third tier in 2015, adding thousands of seats.'],
  ['East Stand','The curved roof and cable masts reflect the stadium’s original Commonwealth Games design.'],
  ['North Stand','The redevelopment of the north end is intended to expand capacity and add new supporter facilities.']]],
 ['Tottenham Hotspur','Tottenham Hotspur Stadium','London, England','2019','62,850',[
  ['West Stand','The main stand includes the players’ tunnel and hospitality levels beside Tottenham High Road.'],
  ['South Stand','A steep, uninterrupted 17,500-seat end dominates the bowl beneath the golden cockerel.'],
  ['East Stand','The east side surrounds the close-to-pitch seating and the retractable grass pitch.'],
  ['North Stand','The opposite goal end completes the roof ring and allows the stadium to host football and other events.']]]
]
export const englishSources=[
 'https://www.arsenal.com/history',
 'https://www.chelseafc.com/en/mens-trophy-cabinet-asia',
 'https://www.mancity.com/club/honours/team',
 'https://www.tottenhamhotspur.com/the-club/history/club-honours/'
]
export const englishNames=['Arsenal','Chelsea','Manchester City','Tottenham Hotspur']
export const englishCrests=[57,61,65,73].map(n=>'https://crests.football-data.org/'+n+'.png')
export const englishColours=['#d61430','#174ba9','#6cabdd','#e6e8ed']
export const englishAbbreviations=['ARS','CFC','MCI','THFC']
export const englishRecords=[
 {league:'1931 1933 1934 1935 1938 1948 1953 1971 1989 1991 1998 2002 2004 2026',fa:'1930 1936 1950 1971 1979 1993 1998 2002 2003 2005 2014 2015 2017 2020',carabao:'1987 1993',winners:'1994',fairs:'1970',shield:'1930 1931 1933 1934 1938 1948 1953 1991* 1998 1999 2002 2004 2014 2015 2017 2020 2023 2026'},
 {champions:'2012 2021',league:'1955 2005 2006 2010 2015 2017',fa:'1970 1997 2000 2007 2009 2010 2012 2018',carabao:'1965 1998 2005 2007 2015',europa:'2013 2019',winners:'1971 1998',conference:'2025',super:'1998 2021',world:'2021 2025',shield:'1955 2000 2005 2009',second:'1984 1989',fullmembers:'1986 1990'},
 {champions:'2023',league:'1937 1968 2012 2014 2018 2019 2021 2022 2023 2024',fa:'1904 1934 1956 1969 2011 2019 2023 2026',carabao:'1970 1976 2014 2016 2018 2019 2020 2021 2026',winners:'1970',super:'2023',world:'2023',shield:'1937 1968 1972 2012 2018 2019 2024',second:'1899 1903 1910 1928 1947 1966 2002',playoff:'1999'},
 {league:'1951 1961',fa:'1901 1921 1961 1962 1967 1981 1982 1991',carabao:'1971 1973 1999 2008',winners:'1963',europa:'1972 1984 2025',shield:'1921 1951 1961 1962 1967* 1981* 1991*',second:'1920 1950',southern:'1900'}
]
// Individual finals; older editions without a verified match record are marked as archive pending.
const w='Wembley, London'
const r=(opponent,score,venue=w,note='')=>[opponent,score,venue,note]
export const englishResults=[
 {
  league1989:r('Liverpool','76 pts','Anfield','Won on goals scored after a 2–0 victory on the final day'),
  league1998:r('Manchester United','78 pts','Premier League'),league2002:r('Liverpool','87 pts','Premier League'),league2004:r('Chelsea','90 pts','Premier League','Unbeaten: 26 wins, 12 draws'),league2026:r('Manchester City','1st','Premier League'),
  fa1930:r('Huddersfield Town','2–0'),fa1936:r('Sheffield United','1–0'),fa1950:r('Liverpool','2–0'),fa1971:r('Liverpool','2–1',w,'After extra time'),fa1979:r('Manchester United','3–2'),fa1993:r('Sheffield Wednesday','2–1',w,'Replay, after extra time'),fa1998:r('Newcastle United','2–0'),fa2002:r('Chelsea','2–0','Millennium Stadium, Cardiff'),fa2003:r('Southampton','1–0','Millennium Stadium, Cardiff'),fa2005:r('Manchester United','0–0','Millennium Stadium, Cardiff','Won 5–4 on penalties'),fa2014:r('Hull City','3–2',w,'After extra time'),fa2015:r('Aston Villa','4–0'),fa2017:r('Chelsea','2–1'),fa2020:r('Chelsea','2–1'),
  carabao1987:r('Liverpool','2–1'),carabao1993:r('Sheffield Wednesday','2–1'),winners1994:r('Parma','1–0','Parken, Copenhagen'),fairs1970:r('Anderlecht','4–3','Brussels / Highbury','On aggregate'),
  shield2020:r('Liverpool','1–1',w,'Won 5–4 on penalties'),shield2023:r('Manchester City','1–1',w,'Won 4–1 on penalties'),shield2026:r('Manchester City','3–0','Principality Stadium, Cardiff')
 },
 {
  champions2012:r('Bayern Munich','1–1','Munich','Won 4–3 on penalties'),champions2021:r('Manchester City','1–0','Estádio do Dragão, Porto'),
  league2005:r('Arsenal','95 pts','Premier League'),league2006:r('Manchester United','91 pts','Premier League'),league2010:r('Manchester United','86 pts','Premier League'),league2015:r('Manchester City','87 pts','Premier League'),league2017:r('Tottenham Hotspur','93 pts','Premier League'),
  fa1970:r('Leeds United','2–1','Old Trafford','Replay, after extra time'),fa1997:r('Middlesbrough','2–0'),fa2000:r('Aston Villa','1–0'),fa2007:r('Manchester United','1–0',w,'After extra time'),fa2009:r('Everton','2–1'),fa2010:r('Portsmouth','1–0'),fa2012:r('Liverpool','2–1'),fa2018:r('Manchester United','1–0'),
  carabao1965:r('Leicester City','3–2','London / Leicester','On aggregate'),carabao1998:r('Middlesbrough','2–0',w,'After extra time'),carabao2005:r('Liverpool','3–2','Millennium Stadium, Cardiff','After extra time'),carabao2007:r('Arsenal','2–1','Millennium Stadium, Cardiff'),carabao2015:r('Tottenham Hotspur','2–0'),
  europa2013:r('Benfica','2–1','Amsterdam Arena'),europa2019:r('Arsenal','4–1','Baku Olympic Stadium'),winners1971:r('Real Madrid','2–1','Piraeus','Replay'),winners1998:r('VfB Stuttgart','1–0','Råsunda Stadium, Stockholm'),
  super1998:r('Real Madrid','1–0','Monaco'),super2021:r('Villarreal','1–1','Windsor Park, Belfast','Won 6–5 on penalties'),conference2025:r('Real Betis','4–1','Wrocław Stadium'),
  world2021:r('Palmeiras','2–1','Abu Dhabi','2021 edition played in 2022; after extra time'),world2025:r('Paris Saint-Germain','3–0','MetLife Stadium, East Rutherford'),
  fullmembers1986:r('Manchester City','5–4'),fullmembers1990:r('Middlesbrough','1–0')
 },
 {
  champions2023:r('Inter Milan','1–0','Atatürk Olympic Stadium, Istanbul'),league2012:r('Manchester United','89 pts','Premier League','Won on goal difference'),league2014:r('Liverpool','86 pts','Premier League'),league2018:r('Manchester United','100 pts','Premier League'),league2019:r('Liverpool','98 pts','Premier League'),league2021:r('Manchester United','86 pts','Premier League'),league2022:r('Liverpool','93 pts','Premier League'),league2023:r('Arsenal','89 pts','Premier League'),league2024:r('Arsenal','91 pts','Premier League'),
  fa1904:r('Bolton Wanderers','1–0','Crystal Palace'),fa1934:r('Portsmouth','2–1'),fa1956:r('Birmingham City','3–1'),fa1969:r('Leicester City','1–0'),fa2011:r('Stoke City','1–0'),fa2019:r('Watford','6–0'),fa2023:r('Manchester United','2–1'),fa2026:r('Chelsea','1–0'),
  carabao1970:r('West Bromwich Albion','2–1',w,'After extra time'),carabao1976:r('Newcastle United','2–1'),carabao2014:r('Sunderland','3–1'),carabao2016:r('Liverpool','1–1',w,'Won 3–1 on penalties'),carabao2018:r('Arsenal','3–0'),carabao2019:r('Chelsea','0–0',w,'Won 4–3 on penalties'),carabao2020:r('Aston Villa','2–1'),carabao2021:r('Tottenham Hotspur','1–0'),carabao2026:r('Arsenal','2–0'),
  winners1970:r('Górnik Zabrze','2–1','Praterstadion, Vienna'),super2023:r('Sevilla','1–1','Piraeus','Won 5–4 on penalties'),world2023:r('Fluminense','4–0','Jeddah'),playoff1999:r('Gillingham','2–2',w,'Won 3–1 on penalties'),shield2024:r('Manchester United','1–1',w,'Won 7–6 on penalties')
 },
 {
  league1951:r('Manchester United','60 pts','First Division'),league1961:r('Sheffield Wednesday','66 pts','First Division'),
  fa1901:r('Sheffield United','3–1','Burnden Park, Bolton','Replay'),fa1921:r('Wolverhampton Wanderers','1–0','Stamford Bridge'),fa1961:r('Leicester City','2–0'),fa1962:r('Burnley','3–1'),fa1967:r('Chelsea','2–1'),fa1981:r('Manchester City','3–2',w,'Replay'),fa1982:r('Queens Park Rangers','1–0',w,'Replay'),fa1991:r('Nottingham Forest','2–1',w,'After extra time'),
  carabao1971:r('Aston Villa','2–0'),carabao1973:r('Norwich City','1–0'),carabao1999:r('Leicester City','1–0'),carabao2008:r('Chelsea','2–1',w,'After extra time'),
  winners1963:r('Atlético Madrid','5–1','De Kuip, Rotterdam'),europa1972:r('Wolverhampton Wanderers','3–2','Molineux / White Hart Lane','On aggregate'),europa1984:r('Anderlecht','2–2','Brussels / White Hart Lane','On aggregate; won 4–3 on penalties'),europa2025:r('Manchester United','1–0','San Mamés, Bilbao')
 }
]
const timeline=(date,title,body,key='',caption=title)=>[date,title,body,key,caption]
const player=(pos,name,bio,key='')=>[pos,name,bio,key,name]
export const englishStories=[
 [
  [timeline('1886','From the Royal Arsenal','Workers at the Woolwich armaments works formed Dial Square, soon renamed Royal Arsenal. Football League membership followed in 1893.'),
   timeline('1913','Across the Thames','The club moved north to Highbury, beginning a century of football in Islington. The ground’s Art Deco stands became defining landmarks.','ar-highbury','Highbury’s east facade'),
   timeline('1925–1938','Chapman’s revolution','Herbert Chapman reshaped Arsenal’s tactics and identity. The 1930 FA Cup was followed by five league championships during the 1930s.'),
   timeline('1970–1971','Europe and the double','A dramatic Fairs Cup triumph against Anderlecht preceded the 1971 league and FA Cup double under Bertie Mee.'),
   timeline('1989','Anfield, the final night','A late Michael Thomas goal gave Arsenal the two-goal victory they needed to take the title from Liverpool at Anfield.'),
   timeline('1996–2004','The Invincibles','Arsène Wenger transformed the club’s approach. The 2003–04 champions completed all 38 league matches undefeated, winning 26 and drawing 12.','ar-wenger','Arsène Wenger at Arsenal training'),
   timeline('2006','A new cathedral','After a Champions League final appearance, Arsenal left Highbury for the Emirates Stadium.','ar-emirates','The Emirates Stadium in 2006'),
   timeline('2020–2026','A new generation','Mikel Arteta won the 2020 FA Cup and rebuilt the side into title challengers. In 2026 Arsenal lifted a fourteenth English league title.','ar-arteta','Mikel Arteta')],
  [],
  [player('Forward','Thierry Henry','Arsenal’s record goalscorer, a central figure in the Invincibles and four-time Premier League Golden Boot winner.','ar-henry'),
   player('Forward','Dennis Bergkamp','The Dutch forward’s touch, vision and combinations helped define Wenger’s early teams.','ar-bergkamp'),
   player('Defender','Tony Adams','A one-club captain who led Arsenal to league titles across three decades.'),
   player('Midfielder','Patrick Vieira','The powerful French midfielder captained the unbeaten champions.'),
   player('Forward','Ian Wright','A prolific scorer who became Arsenal’s leading goalscorer before Henry surpassed his record.'),
   player('Winger','Robert Pirès','A gifted left-sided attacker, integral to the 2002 double and the unbeaten season.','ar-pires'),
   player('Midfielder','Liam Brady','A technically elegant midfielder who won the 1979 FA Cup.'),
   player('Goalkeeper','David Seaman','The long-serving goalkeeper won three league titles and four FA Cups with Arsenal.'),
   player('Midfielder','Cesc Fàbregas','A gifted academy-era signing who developed into Arsenal captain and a creative midfield force.','ar-cesc'),
   player('Midfielder','Freddie Ljungberg','A dynamic runner who scored in consecutive FA Cup finals and helped win the 2002 double.','ar-freddie')]
 ],
 [
  [timeline('1905','A club built around a ground','Chelsea were founded to play at Stamford Bridge. League football arrived in the same year.','ch-bridge','Inside Stamford Bridge'),
   timeline('1955','The first championship','Ted Drake modernised the club and led Chelsea to its first league crown, fifty years after its formation.'),
   timeline('1970–1971','The first European triumph','Chelsea defeated Leeds in a fiercely contested FA Cup final replay, before overcoming Real Madrid in the Cup Winners’ Cup.'),
   timeline('1997–1998','A continental revival','Ruud Gullit and Gianluca Vialli helped bring a new wave of domestic and European trophies to Stamford Bridge.'),
   timeline('2003–2006','A new era','Investment transformed the club. José Mourinho’s first season brought a 95-point title and a League Cup, followed by another league championship.','ch-terry','John Terry in Chelsea colours'),
   timeline('2012','Munich','Didier Drogba equalised in the Champions League final and converted the decisive penalty in the shootout against Bayern.','ch-drogba','Didier Drogba in action for Chelsea'),
   timeline('2021','European champions again','Thomas Tuchel’s side beat Manchester City 1–0 in Porto, then added the UEFA Super Cup and the 2021 Club World Cup.','ch-kante','N’Golo Kanté during his Chelsea career'),
   timeline('2025','Completing the set','Chelsea beat Real Betis in the Conference League final and Paris Saint-Germain in the expanded FIFA Club World Cup final.')],
  [],
  [player('Midfielder','Frank Lampard','Chelsea’s all-time record goalscorer, with three league titles and the 2012 Champions League.','ch-lampard'),
   player('Forward','Didier Drogba','A decisive big-game striker whose final kick delivered the 2012 Champions League.','ch-drogba'),
   player('Defender','John Terry','Academy graduate and captain of five Premier League-winning Chelsea sides.','ch-terry'),
   player('Goalkeeper','Petr Čech','A commanding goalkeeper who helped establish Chelsea’s defensive dominance.','ch-cech'),
   player('Forward','Gianfranco Zola','A creative Italian forward who helped end Chelsea’s long wait for silverware in 1997.'),
   player('Winger','Eden Hazard','A brilliant dribbler, winner of two Premier League titles and two Europa Leagues.','ch-hazard'),
   player('Defender','Ashley Cole','An elite left-back and member of the 2012 European champions.','ch-cole'),
   player('Defender','César Azpilicueta','The versatile captain won every major club trophy available to Chelsea during his spell.','ch-azpi'),
   player('Forward','Peter Osgood','The beloved King of Stamford Bridge scored in every round of Chelsea’s 1970 FA Cup run.'),
   player('Midfielder','N’Golo Kanté','A tireless ball-winner and key performer in the 2021 Champions League campaign.','ch-kante')]
 ],
 [
  [timeline('1880–1894','From St Mark’s to City','The club began in West Gorton, became Ardwick and adopted the name Manchester City in 1894.'),
   timeline('1904–1937','First national honours','Billy Meredith’s goal beat Bolton in the 1904 FA Cup final. City later became league champions for the first time in 1937.'),
   timeline('1956','The Trautmann final','City beat Birmingham 3–1 at Wembley, with goalkeeper Bert Trautmann famously completing the match despite a serious neck injury.'),
   timeline('1965–1970','Mercer and Allison','A side built around Bell, Lee and Summerbee won the league, FA Cup, League Cup and Cup Winners’ Cup in a remarkable run.'),
   timeline('1999–2003','Back from the third tier','City won promotion through a dramatic playoff against Gillingham, then returned to the top flight and moved from Maine Road to a new ground.','mc-etihad','The Etihad Stadium'),
   timeline('2008–2012','93:20','New ownership changed the club. Sergio Agüero scored in stoppage time against QPR to win the 2012 title on goal difference.'),
   timeline('2016–2023','Guardiola’s treble','City reached 100 league points in 2018, then completed the league, FA Cup and Champions League treble in 2023.','mc-kdb','Kevin De Bruyne in Manchester City colours'),
   timeline('2024–2026','Four in a row','The 2024 crown made City the first English men’s club to win four consecutive top-flight titles. Two more domestic cups followed in 2026.')],
  [],
  [player('Forward','Sergio Agüero','City’s record goalscorer and the author of the most famous goal in the club’s Premier League history.','mc-aguero'),
   player('Midfielder','David Silva','The Spanish playmaker helped transform City into serial champions across a decade.','mc-silva'),
   player('Defender','Vincent Kompany','A commanding captain whose leadership anchored four title-winning campaigns.','mc-kompany'),
   player('Midfielder','Kevin De Bruyne','The Belgian’s passing and chance creation defined Guardiola’s most successful sides.','mc-kdb'),
   player('Midfielder','Yaya Touré','Scored the decisive goal in the 2011 FA Cup final and helped win the 2012 and 2014 league titles.','mc-yaya'),
   player('Midfielder','Colin Bell','The engine of the Mercer and Allison era, remembered in the name of the club’s west stand.'),
   player('Goalkeeper','Bert Trautmann','The German goalkeeper became a City icon after the 1956 FA Cup final.'),
   player('Forward','Francis Lee','A prolific scorer and crucial member of the championship-winning 1968 side.'),
   player('Defender','Pablo Zabaleta','A combative full-back and longstanding supporter favourite.','mc-zabaleta'),
   player('Winger','Mike Summerbee','A key attacking figure during City’s trophy-winning years around 1968–70.')]
 ],
 [
  [timeline('1882–1901','Hotspur is born','A group of local schoolboys founded the club. In 1901 Tottenham famously won the FA Cup while outside the Football League.'),
   timeline('1899–1951','Life at White Hart Lane','Spurs settled at White Hart Lane in 1899. Arthur Rowe’s push-and-run side won the Second Division in 1950 and Football League a year later.','sp-lane','White Hart Lane'),
   timeline('1960–1961','The double','Bill Nicholson’s side completed the first twentieth-century English league and FA Cup double.','sp-1961','Tottenham’s 1961 team'),
   timeline('1963','A British first in Europe','Spurs beat Atlético Madrid 5–1 in Rotterdam to become the first British club to win a major European trophy.','sp-1963','Tottenham with the Cup Winners’ Cup'),
   timeline('1981–1984','European nights return','Two successive FA Cup victories were followed by the UEFA Cup, settled in a penalty shootout against Anderlecht.','sp-hoddle','Glenn Hoddle during his Tottenham career'),
   timeline('2008','Wembley again','Jonathan Woodgate’s extra-time winner against Chelsea ended the wait for the club’s fourth League Cup.'),
   timeline('2019','A new home','The new Tottenham Hotspur Stadium opened on the White Hart Lane site. A Champions League final followed in June.','sp-stadium','The new stadium’s South Stand'),
   timeline('2025','Bilbao','Brennan Johnson scored the only goal against Manchester United as Spurs won the Europa League, their first major trophy in seventeen years.')],
  [],
  [player('Forward','Jimmy Greaves','The outstanding goalscorer of Nicholson’s era and one of the greatest English forwards.'),
   player('Forward','Harry Kane','Tottenham’s record goalscorer, who came through the academy and won three Premier League Golden Boots.','sp-kane'),
   player('Forward','Son Heung-min','A prolific forward who shared the 2022 Premier League Golden Boot and captained the 2025 Europa League winners.','sp-son'),
   player('Midfielder','Glenn Hoddle','A gifted passer and set-piece specialist who helped Spurs win consecutive FA Cups.','sp-hoddle'),
   player('Winger','Gareth Bale','Developed into a devastating attacking player whose European performances made him a global star.','sp-bale'),
   player('Defender','Ledley King','Academy graduate and club captain, a natural defender whose career was limited by injury.','sp-king'),
   player('Midfielder','Danny Blanchflower','Captain of the 1961 double winners and the 1963 European champions.','sp-1963'),
   player('Goalkeeper','Pat Jennings','A legendary goalkeeper whose long Spurs spell included both domestic and European trophies.'),
   player('Midfielder','Ossie Ardiles','The World Cup winner brought creative midfield play to White Hart Lane from 1978.','sp-ardiles'),
   player('Forward','Gary Lineker','A clinical striker who scored 80 goals for Spurs and won the 1991 FA Cup.')]
 ]
]
// Selected seasons, using the same procedural cloth turntable as the original clubs.
// Colour and manufacturer details are approximate, not scans of original shirts.
export const englishKits=[
 ['arsenal', '#d2122e',[[2023,'#faf9f5','Emirates','adidas'],[2019,'#faf9f5','Fly Emirates','adidas'],[2014,'#faf9f5','Fly Emirates','puma'],[2006,'#faf9f5','Fly Emirates','nike'],[2005,'#d9bb61','O2','nike'],[2003,'#faf9f5','O2','nike'],[2000,'#faf9f5','SEGA','nike']]],
 ['chelsea-fc','#1246b0',[[2023,'#faf9f5','','nike'],[2021,'#f2dc23','3','nike'],[2017,'#faf9f5','YOKOHAMA TYRES','nike'],[2012,'#d9b85c','SAMSUNG','adidas'],[2009,'#faf9f5','SAMSUNG','adidas'],[2005,'#faf9f5','SAMSUNG mobile','umbro'],[2000,'#faf9f5','Autoglass','umbro']]],
 ['manchester-city','#6cabdd',[[2023,'#faf9f5','ETIHAD AIRWAYS','puma'],[2019,'#792c81','ETIHAD AIRWAYS','puma'],[2016,'#14294a','ETIHAD AIRWAYS','nike'],[2013,'#faf9f5','ETIHAD AIRWAYS','nike'],[2011,'#faf9f5','ETIHAD AIRWAYS','umbro'],[2009,'#faf9f5','ETIHAD AIRWAYS','umbro'],[2000,'#faf9f5','EIDOS','le-coq']]],
 ['tottenham-hotspur','#f3f2ed',[[2023,'#101e3e','AIA','nike'],[2017,'#101e3e','AIA','nike'],[2016,'#101e3e','AIA','under-armour'],[2011,'#101e3e','Autonomy','puma'],[2008,'#101e3e','MANSION','puma'],[2006,'#101e3e','MANSION','puma'],[2000,'#101e3e','Holsten','adidas']]]
]
