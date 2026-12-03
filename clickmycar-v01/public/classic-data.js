// UK classic car auction results (UK auction houses only for now).
// Sources (read 3 Dec 2026):
//   Morris Leslie, Errol, Perth: https://auction.morrisleslie.com/classic-auction-results  (price includes buyer's fees)
//   Mathewsons, Pickering, North Yorkshire: https://www.mathewsons.co.uk/auction-results  (price as shown by Mathewsons: 'Sold for')
// Vehicles only: memorabilia, number plates, trailers and parts are left out, as are lots sold with no price shown.
// Each line: lot | year (blank if not given or clearly wrong) | make and model | price in £ | x = suspected data error on the source page, left out of values
// To add a new sale: copy one block, change sale/name/url and paste the new lines.
const CLASSIC_SALES = [
{sale:'2026-10',house:'Mathewsons',fees:'sold',name:'October 2026 Classic Vehicles',url:'https://www.mathewsons.co.uk/auction/details/-october-classic-vehicles--memorabilia-auction?au=130',lots:`
2|1981|Triumph TR7 Convertible|9500
3|1956|New Hudson|390
4|1995|Lotus Esprit S4S|27000
6|2005|Subaru Impreza WRX Turbo|5100
7|1958|BSA|4800
8|1972|Land Rover 88in 4 Cyl|7700
11|1968|Honda CB450 K1|1900
12|1961|Ford Zephyr|5500
14|1933|Singer Nine|6000
16|2008|Mercedes SLK 350 Auto|5100
17|2006|Ford Transit 350 LWB|4500
20|1990|Peugeot 205 GL|1600
24|2010|Land Rover Range Rover SP HSE TDV8 A|3000
26|1994|Jaguar XJ-S V12 Auto|7500
30|2005|Mercedes CLK350 Avantgarde Auto|2300
32|1963|Ford Zodiac|8600
34|1962|Norton Navigator|3000
36|1978|Leyland Cars Mini 1000|12800
37|1982|Yamaha|3900
38|2006|Santana PS10|3300
39|1956|Ford|5100
40|2006|Jaguar XJ Executive Tdvi Auto|1500
42|2000|Ford Fiesta LX Zetec|2800
44|1980|Triumph Dolomite Sprint|16750
46|1998|Rover Mini Cooper|5600
47|1997|Robin Hood|2300
48|2006|Vauxhall Vectra Design Auto|6100
50|1969|Jaguar E Type Fixed Head Coupe|45500
52|1980|Suzuki Pe 175|2400
53|1951|Douglas|4950
54|1969|Jaguar E Type|26500
56|1936|Austin|3578
57|1972|Toyota Celica|23000
58|1970|MG B Roadster|5750
62|2008|Mercedes E220 Avantgarde CDI A|1000
63|1982|Honda|2000
64|1952|MG|6900
68|1969|Jaguar E Type|29000
69|1962|Bentley S3|17500
70|1960|Land Rover Series 2|5300
72|1975|Alfa Romeo|1400
73|2009|Benelli Tornado Tre 900|3400
74|1973|Volkswagen Delivery Van|6600
77|1953|James Comet|1300
80|1991|Toyota MR2 GT|10750
82|2004|Audi TT|8300
84|1992|Volkswagen Polo CL|3600
85|1954|Austin A40|2500
86|2003|Audi S8 4.2 Quattro Auto|7900
88|1994|Rover Metro S|3200
89|1960|BMW R60|6600
90|2004|Audi TT Quattro (250 BHP)|5400
91|1993|Mercedes 320 Ce Cabriolet A|6500
92|1963|Bedford|7700
93|1939|Fordson N|2000
94|1992|Nissan New Cabstar Pick-Up|11600
96|2011|Aston Martin Rapide V12 Auto|15000
97|1972|Yamaha RT360|1500
98|1962|Vauxhall Cresta|13250
106|1983|Porsche 924|4700
108|2003|Citroen Berlingo Multispace Forte|900
110|1958|Excelsior S8 Super Talisman|2250
112|2022|MAN Tge 3.140 Lion XP Auto|29000
114|1997|Mazda MX-3 Auto|4000
115|2004|MG TF|3600
116|1998|Rover Mini Paul Smith|10500
118|1972|Zip Silverstone Racing Kart|700
120|2007|Mercedes C180 Kompressor SE|800
122|1936|Fiat Topolino|6200
128|2003|Land Rover Discovery TD5 Gs|4400
129|1960|Ford Zodiac|10000
131|1977|Kawasaki KH675|13000
132|1988|Volkswagen Scirocco GT|4000
134|1989|Peugeot 205 GTI|8200
136|1961|Rover 100|2900
137|1962|BSA B40 Star|2300
138|1966|Ford Anglia|6000
142|2006|Ford Mondeo ST220|6000
143|1974|Suzuki GT550|5000
144|2005|Ford Mondeo|5750
146|2000|Subaru Impreza P1|30000
150|2018|BMW G 310 R|2000
152|1959|Ford Popular|4500
153|1997|Rover 825 Sterling Auto|4800
154|2004|Porsche 911 Carrera 4S Tip S|10000
156|2005|Land Rover Discovery 3 TDV6|6000
158|1995|Audi Cabriolet Auto|1400
159|1990|HMW 235|2750
162|2003|Volkswagen Golf GTI|2100
164|1972|Land Rover 88in 4 Cyl|3700
165|1935|Singer LE Mans 1.5 Litre|30000
166|2011|Citroen DS3 Dsport|3100
168|1973|Honda Cb 175|2600
170|1995|Fiat Ducato 10 MWB|2100
172|1957|Austin A35|4450
178|1975|Rolls-Royce|9500
180|1991|Peugeot|700
182|1969|Jaguar 2+2 E Type|28000
184|1972|Rover 3500 Auto|17500
185|1953|BSA Wingwheel|1100
186|1983|Ford Fiesta GL|4000
188|2005|Ford Mondeo Ghia X|3000
190|1998|BMW 540I Auto|3900
194|2008|Mini One|1400
196|2004|Honda Goldwing GL1800|5600
198|1999|Jeep Cherokee|3400
200|1985|Austin Mini 1000 City E|8500
201|2005|Bentley Continental Flying Spur A|9000
202|2005|Aston Martin DB9|20000
203|1993|Kawasaki AR50-C9|3500
204|1968|Jaguar E Type|32000
207|2000|Kawasaki ZX400-L9|950
208|1946|Morris Y Type Van|8500
209|2007|Land Rover Range Rover Vogue SE A TD V8|3600
210|1992|Sebring Sx|12250
211|1990|Audi Quattro Turbo 20V|65500
212|2004|Mercedes SL500 Auto|5200
215|1996|Honda CR250|1850
216|2015|Toyota GT86 Giallo D-4S|13500
217|1986|Mercedes 300 SE Auto|3000
218|1981|Ford Fiesta Supersport|18600
222|1998|Toyota Avensis S|3900
224|1997|BMW 323I|2100
226|2001|Volkswagen Golf V6 4MOTION|2950
228|1965|Daimler|5500
230|1968|Daimler V8 250|12200
231|2024|Jiajue|800
234|1981|Ford Capri S|6800
238|1980|Honda Cb 900FA|4200
244|1979|Ford Capri S|10500
245|1977|Bultaco 325 Sherpa|1700
246|2006|Lexus|3600
252|1937|Rudge|6300
254|2005|BMW K 1200 GT|1000
256|1998|Vauxhall Corsa Breeze Hi-Torq|750
257|1978|MG B|12500
260|1989|Lotus Esprit Turbo|28200
264|1979|Lincoln|11600
265|1975|Montesa Cota 248|800
268|1979|Ford Escort RS Custom|16000
270|1973|Volkswagen 1200 Beetle|14000
272|1994|Rover Mini Sprite|3200
274|1992|Daimler Double Six Auto|12000
276|1990|Reliant Scimitar SS1|3300
278|1978|Honda CB550 Four|2400
282|1960|Bentley|9600
288|1967|BSA Trials B40|1700
290|1958|Austin A35|2600
294|1965|Lotus Cortina|21000
296|2007|Ford Mondeo ST Tdci|2100
298|1958|Triumph 3TA Twenty One|1700
301|2000|Jaguar XK8 Convertible Auto|4000
302|1969|Jaguar 2.4/240|10900
303|2000|Gas Gas|1000
304|2009|BMW 320I ES|1800
305|2001|Honda CR125|1400
306|1969|Ford Cortina|12750
307|1991|Volkswagen Golf GTI|15000
308|1960|Triumph Tiger 110|2850
316|1956|MG A Roadster|16600
320|1955|Triumph TR2|14000
322|1949|Massey Ferguson|2300
325|1973|Rover 3.5 Litre Auto|13000
326|2015|Honda Civic I-Dtec Sr|5750
327|1961|Vespa (Douglas)|2300
328|1959|Norton Dominator|2600
330|1955|MG T F|14000
332|1952|Jowett Javelin|4500
337|1964|Citroen Ami 6|2350
338|2001|Alfa Romeo GTV T.Spark|1100
344|1983|Ford Escort RS 1600 I|27000
346|2000|Skoda Felicia Classic|2000
349|1953|Sun|1250
352|2010|Chrysler 300C SRT CRD Auto|4100
354|1972|Austin 8 Cwt Van|5500
356|2002|Vauxhall Astra Club 8V|750
357|1978|Honda CX500|1700
360|1978|MG Midget 1500|2300
364|1995|Toyota Hilux 4X4 Diesel|10100
365|1975|Opel Kadett|3900
367|2008|Volkswagen Tr-Porter T26 84 TDI SWB|10750
368|1976|Bultaco Sherpa 350|2200
370|1982|Rolls-Royce Silver Spirit|6000
376|1979|Ford Escort|25250
377|1974|Austin Maxi 1750|3500
378|1988|Pontiac Fiero|2800
379|1974|Vespa (Douglas)|2300
380|1970|Ford Capri 3000 GT|10000
386|2003|Suzuki|3400
388|2000|Ford Racing Puma|12000
390|1973|Rolls-Royce Silver Shadow|6000
392|1975|Triumph Spitfire 1500|4300
394|2000|Reliant Robin LX|1900
396|2000|Mercedes ML 430 Auto|3600
400|1973|Jensen Interceptor|11000
402|1954|Citroen Light 15 Traction Avant|6100
404|1980|Land Rover 88in 4 Cyl|8000
405|2008|Mercedes Sprinter 311 CDI LWB|4200
409|2004|Honda CRF450|1050
410|1984|Renault 5 TL|10700
416||MG ZT V6 190|2200
418|1978|Honda|4300
420|1993|Land Rover Discovery TDI|4800
422|1975|Yamaha FS1E|5000
426|1949|Chevrolet|21750
430|1986|Jaguar 4.2 XJ6 Auto|8000
432|1960|Austin Healey Sprite|7000
434|1981|Renault 4 GT L|12700
436|1994|Vauxhall Cavalier Turbo 4X4|35250
438||Ford Fiesta Ghia|1700
444|1973|MG B GT|8000
445|2010|Harley-Davidson Xl 1200 N Nightster|3300
447|2003|MG ZT-T+|2300
450|1938|Austin 10|5300
451|1996|Ducati Monster 600|1400
452|1967|Ford 307E|7000
454|1997|Ford Transit 80 SWB|6900
455|1977|Triumph Trident T160|6300
457|1999|Ford Fiesta Courier|2400
458|1994|Rover Mini Sprite|2300
461|1998|Demm|900
462|1960|Ford Prefect|6000
464|1958|Buick Special|10600
466|2002|Jaguar S-Type V6 SE Auto|2250
467|1959|Moto Guzzi Lodola 235|800
468|1979|Ford Cortina GL MK 5|4600
470|1994|Ford Granada Scorpio I A|2300
471|1996|Subaru Justy Gx AWD|2300
472|1935|Standard|2000
476|1984|Volkswagen Golf Driver|5200
477|1985|Moto Morini 3.5 Strada K2|800
480|2006|Mini Cooper S|1900
482|1923|Columbia 6|4300
484|1975|MG B GT Limited Edition Jubilee|8000
485|1976|Ford Transit MK1|7750
486|1996|Land Rover 110 Defender Sw TDI|7000
490|1991|Rover 216 GTI TC|7100
491|1989|BMW 635 CSI Auto|19500
492|1963|Austin Healey Sprite MK2 1100|4300
496|1966|Triumph|5400
498|1977|Triumph Dolomite 1850 HL|4900
499|1980|Moto Morini 3.5 Sport|2200
500|1973|Rover 3.5 Litre Auto|20000
502|1963|Hillman Super Minx|5200
504|1994|Reliant Rialto Estate SE|2800
507|1955|Triumph|4600
509||Montesa Childrens Trials Cota 25|350
510|1994|Volkswagen Corrado VR6|14800
511|1997|Mitsubishi Carisma Gli|600
512|1966|Rover 3 Litre|12750
514|2005|Toyota MR2 Roadster VVTI|3600
516|1959|Rover 90|7500
520|2004|Citroen C2 GT|6300
522|1978|MG B|3000
530|2003|Honda S2000|6350
532|1972|Triumph Stag|8900
534|1989|Volkswagen Golf GTI|4400
538|1950|Ferguson Ted|2200
539|1990|Porsche 944 S2|3900
540|2005|Audi TT Auto|2100
542|2008|Fiat Ducato 35 MAXI160 M-J LWB - Campervan|17750
550|1991|Nissan Pulsar GTI R|12200
552|2000|Rover 75 Connoisseur|5500
555|1985|Honda XL250RF|2150
556|2006|Audi|20250
558|2015|Triumph Bonneville T 100 (865)|7500
560|1963|Morris Minor 1000|4200
561||Francis Barnett 39 JAP|700
564|1999|BMW Z3|1300
565|1997|Suzuki Gsf 600 V|1700
566|2006|Mercedes CLK500 Avantgarde A|7600
568|1995|BMW R 850 R|1900
572|2005|Audi TT Quattro (250 BHP) Auto|3300
573|1995|Audi RS2|36000
574|1962|Morris J4 Bluebird Campervan|15000
575|2008|Ducati 900S FF|3500
576|1990|Rover Metro MG|9800
577|1991|Suzuki LT50|1500
578|1972|Triumph TR6|8750
580|1981|Ford Escort L|14250
581|2001|Kawasaki ZX900-E1|2000
582|2005|MG ZT+ V6 190|3400
584|2007|Alfa Romeo Spider JTS|9400
586|1961|Massey Ferguson 35 Deluxe|7750
588|1976|Kawasaki|6900
590|2008|Fiat 500 Lounge M-JET RHD|850
593|1948|Morris|8000
594|1989|Volkswagen Caravelle 78PS|2900
596|1996|Jaguar XJ6 Sport Auto|1900
598|1972|Volkswagen Motor Caravan|9500
599|2007|Secma Fun Extreme 500|3400
601|1992|Kawasaki|3000
602|2005|Audi TT Quattro Sport|10750
604|1988|Porsche 924 S|9300
606|2013|Mini Roadster Cooper|3600
608|2004|MG TF|1000
611|1971|Honda C90 Cub|2000
616||Peugeot Moped|275
620|1986|Volvo 240 GL|4000
622|1966|MG B|13100
623|1976|Triumph Stag Auto|13750
625|1975|Suzuki RE5 Rotary|2850
627|1975|Austin Mini Hustler|2000
632|1988|Fiat X1/9|950
634|2002|Mercedes|7100
636|1986|Audi 100 Cd Auto|3000
637|1963|Velocette LE|850
638|2022|NIU Nqi GT Pro Cargo|600
639|1996|Toyota Corolla Cd|1100
640|2015|Mini Cooper Sd|5700
642|1977|Triumph|4000
644|2012|Jeep Grand Cherokee Limited CR|3200
647|1963|Cotton Telstar MK2|2000
648|1975|Suzuki RE5|4900
649|2000|Mercedes CLK55 AMG Auto|1900
650|1973|Volkswagen Karmann Ghia|7000
654|1979|Lambretta Gp 200|2200
656|1958|Wolseley 1500|6100
657|2011|Jaguar XJ Portfolio V6 D Auto|4700
660|2012|Mini Cooper S|3400
662|1991|BMW 318I Auto|5000
664|1936|Ford Cx Deluxe|6400
666|2006|Mercedes E320 CDI Sport Auto|2700
668|2005|BMW 630I Auto|2750
670|1976|Triumph Spitfire 1500|5000
672|2011|Mercedes ML350 Grd Edn CDI A|2400
674|2007|Vauxhall Monaro V8 Vxr|14700
676|1977|Triumph Spitfire 1500|4200
678|1964|Lambretta|2700
680|1991|Peugeot 205 GTI|7200
682|1970|Challenger E-Type Replica|28300
684|1947|Ferguson|3600
686|1979|MG B GT|12500
687|1977|Yamaha|3200
688|1999|Mercedes SL320 Auto|5250
693|2003|BMW 330 CI|3600
694|2010|Triumph Thunderbird 1600|3900
700|2009|Mini Cooper|3200
702||Sherco 125 Trials|700
704|1983|Ford Fiesta XR2|13250
706|1992|Toyota Celica GT4 Turbo|5200
708|1986|Harley-Davidson|3100
710|2007|Mercedes SL350 Auto|9500
712|2007|Lexus RX400 H SE CVT|2300
713|1989|Ford Fiesta XR2|11000
714|1998|BMW 328I Coupe|8300
718|2013|Piaggio Vespa Px 125|2400
720|1991|Bentley Turbo R Auto|6600
723|1994|Ford Escort RS Cosworth|45000
727|1965|BSA B40|1700
733|2007|Mazda MX-5|7700
737|1980|BMW|4000
738|1954|Morris Minor|3200
744|2008|Mazda MX-5|2700
745|1960|Lambretta Li150|4600
746|2006|Land Rover Range Rover V8 SC Auto|2500
747|2012|Jaguar XK Portfolio Auto|10000
749|1980|Ducati 900 SS|11250
750|2009|Jaguar XK Portfolio Auto|11100
754|2014|Toyota Landcruiser V8 D-4D Auto|60000
756|1977|Jaguar 4.2 XJ6 L Auto|1100
758|1975|Triumph Trident T 160V|4750
760|2015|Renault Kangoo ML19 Dci|3700
762|1957|Austin A55|1250
764|1965|Daimler|3200
765|1972|Hillman Imp Super|8200
766|1971|Volkswagen Buggy|4200
768|1983|Ford Escort RS 1600 I|19250
772|1980|Rolls-Royce Silver Shadow 2|8250
773|1997|Honda Vtr 1000 F|2300
778|1948|Riley|5400
779|1997|Yamaha Szr 660|600
782|1969|Austin 8 Cwt Van|4100
784|1978|MG B|3000
786|1967|Austin Healey Sprite|2800
787||Jawa Babbet|300
788|2014|MG 6 S GT Turbo|1600
790|1972|Ford Escort 1100 Standard|10000
794|1953|Ford Zephyr|5250
798|1960|Austin Healey Frogeye Sprite|8800
800|1967|MG B|3400
802|2008|BMW 130I M Sport|4100
803|1974|MG B GT|5500
804|1967|Austin Healey Sprite|2750
810|2006|Subaru Legacy GT Spec B|3900
816|2006|Volkswagen Passat|5500
817|1939|MG Ta|15400
820|1957|Norton Dominator|2600
824|2002|Ford Puma 1.7 16V|3600
825||Piaggio SI|250
829|1965|Riley 1.5|7000
830|2006|Smart Roadster Brabus Auto|5600
832|2008|BMW Z4 SI Sport|3800
834|2007|Mini Cooper S|4000
838|1978|Rolls-Royce Silver Shadow 2|5000
839||Honda Camino|500
844|2006|Mini Cooper Park Lane|2700
848|1997|Lotus Esprit Turbo GT3|19750
857|1972|Lotus Elan + 2S 130|11250
860|1976|MG Midget 1500|5200
863|1997|Jeep Wrangler 2.5|9600
864|2006|MG TF 120 CVT|3300
868|1977|Suzuki|3100
873|1950|Armstrong Siddeley|5500
874|2004|Audi A8 TDI Quattro Auto|1000
876|1952|Bentley|15800
880|2004|Rover 75 Connoisseur Auto|1400
886|1968|Daimler Sovereign|11000
888|1966|Ford Corsair|3000
891|1981|Yamaha|2800
894|2002|Renault Clio Expression+ 16V|2400
898|1981|Kawasaki|3200
899|1995|Ford Transit 190 LWB - Tipper|4000`},
{sale:'2026-11',house:'Mathewsons',fees:'sold',name:'October 2026 Timed Auction',url:'https://www.mathewsons.co.uk/auction/details/-october-timed-auction?au=133',lots:`
10|2005|Smart Roadster 80 Auto|2900
18|1999|Honda Civic VTI-S Jordan|8000
45|1966|Morris Minor Traveller|10500
78|1999|Peugeot 306 Rallye 16V|7000
100|1963|AJS 14CSR|1900
104|1938|Hillman Minx|250
236|1977|Triumph Spitfire 1500|2000
242|1991|Rover Mini Mayfair|5750
250|1999|Subaru Impreza GL|500
251|1959|Ford Popular|6500
258|1963|Standard 10 Van|7000
312|1981|MG B GT|5750
348|1964|Jaguar MK II|12000
384|1981|Land Rover 88in 4 Cyl|4500
399|2005|BMW K 1200 Lt|1150
403|2010|Land Rover Defender 110 Xs TDI D/C|17500
442|2001|Mercedes SLK 320|1900
456|1979|Vauxhall Viva 1300 L|6000
562|1970|Morris Minor 1000|6500
618|1960|Ariel|1400
628|1988|Moto Guzzi Mkv LE Mans|2200
699|2003|Jaguar S-Type V6 SE Auto|1800
716|1972|Volkswagen 1303 Super Beetle|7750
722|2016|Vauxhall Insignia Design Nav Cdti|3400
730|1965|Ford Mustang|14500
732|1975|MG B|6000
822|1999|Honda Accord VTEC SE Exec Auto|2800
846|2002|MG ZS|2500
854|2008|Land Rover Range Rover SP HSE TDV8 A|2000
856|1978|MG B|3500
884|2016|Fiat Ducato 35 Multijet MWB|5750`},
{sale:'2026-09',house:'Mathewsons',fees:'sold',name:'September 2026 Timed Auction',url:'https://www.mathewsons.co.uk/auction/details/-september-timed-auction?au=132',lots:`
65|2004|Mini Cooper S|13250
85|2004|Bentley Continental GT Auto|8500
90|2001|Daimler V8 Auto|3000
97|1966|Triumph|2050
103|1995|Mitsubishi Lancer EVO 4|8500
208|1996|Jaguar XK8 Convertible Auto|1000
240|1984|Land Rover 90|11250
270|1973|Ford Capri 1600 Xl|10000
315|2003|Honda TRX400EX Sportrax|4000
336|1949|Morris Dropside Lorry|5500
376|2009|Kia Sportage Xs Crdi Auto|2000
420|2002|Porsche Boxster 2.7|4500
437|2001|Ford Mondeo Ghia X 24V|1550
438|1960|Daimler SP 250|14000
460|1996|Morgan 4/4|9250
534|2003|Mercedes SL500 Auto|5500
558|2000|Indian Chief|7000
611|1968|Daimler V8 250|5500
614|2010|Mercedes ML350 Sport CDI A|2000
634|2016|Mini Countryman Cooper Sd|5000
637|2004|Fiat Ducato Auto-Trail Chieftain Motorhome|10250
656|1958|Standard Vanguard Van|12500
664|1967|Sprite 250 Trials MK2|1700
682|1964|Austin Healey 3000 BJ8|25000
688|1952|Fordson Ice Cream Van|16500
722|1964|Hillman Minx De-Luxe|2500
790|2010|Bentley Continental Flying Spur A|8000
816|1972|Aston Martin DBS V8|13500
832|2013|Mercedes CLS350 AMG Sport|7000
836|1989|Bentley Mulsanne S|15000
839|2000|Honda CG125|2800
841|1950|BSA A7 Star Twin|4700
870|2007|Land Rover Range Rover Autobiography TDV8|2600
871|2007|Harley-Davidson VRSCX|7500
893|1974|MG B|8000`},
{sale:'2026-08',house:'Mathewsons',fees:'sold',name:'July 2026 Timed Auction',url:'https://www.mathewsons.co.uk/auction/details/-july-timed-auction?au=127',lots:`
22|1994|Renault Trafic Hds|3500
28|2005|Ford Fiesta ST|5500
36|1957|Bentley|13500
62|1983|Kawasaki KC100|1250
118|2004|MG TF|6000
119|2003|Mercedes SL 350 Auto|3300
122|1977|Honda CB750/4|3200
144|1967|Bedford|5750
162|2001|MG MGF|1000
196|1975|Chevrolet GMC|8500
210|1999|Rover Mini Cooper|9000
242|1979|Triumph TR7|4000
298|1960|Austin Healey Sprite|9250
356|1987|Ford Capri 280|15000
456|1964|Austin Mini 1000|12000
534|2004|Audi RS6 Quattro Auto|13000
544|1968|Volkswagen T2 Early Bay|7500
574|1967|Morris Minor 1000|4100
578|1960|Triumph TR3|10000
598|1970|MG C GT|8000
666|1954|Bedford Fire Engine|4000
683|1994|Land Rover 90 Defender TDI|8500
714|2004|Bentley Continental GT Auto|10000
757|1935|Austin 12/6 Tourer|7000
764|1984|Beety Royale Deville|3500
784|2005|Bentley Continental GT Auto|12500
808|2001|Audi TT Quattro (180 BHP)|1950
814|1981|Porsche 924|2400
821|2012|Honda Vt 1300 CX-A Fury|5750
825|1983|Vauxhall Astra GTE|21000
828|1972|Trident Venturer V6|10500`},
{sale:'2026-06',house:'Mathewsons',fees:'sold',name:'June 2026 Timed Auction',url:'https://www.mathewsons.co.uk/auction/details/-june-timed-auction?au=126',lots:`
22|1930|Singer|4000
53|2004|Suzuki Jimny|6750
58|2004|BMW Z4 2.2I SE|2200
76|2008|Mazda MX-5|1500
94|2000|Jaguar S-Type V6 SE Auto|1800
103|1997|Jaguar XJ6 Sport Auto|1800
112|1977|MG B Roadster|6000
174|1959|Austin Healey|5250
248|1980|Honda|3800
325|1959|Lambretta Tv 175 Series 2|4150
366|1974|Morris Marina 1.8 TC|6500
408|1962|Austin Mini Seven|7000
420|1969|Triumph TR6|12000
460|1992|BMW R80RT With Sidecar|2000
464|2013|Ford Focus ST-3 Turbo|5100
478|1987|Austin Mini 1000 City E|7000
488|1978|MG B GT|4000
576|1978|Triumph Spitfire 1500|3500
582|1968|Bedford Tk|8500
654|1976|Norton Commando|3900
659|1954|Triumph TR2|9000
705|2004|Honda Accord VTEC SE Auto|1950
720|1989|Jaguar XJ-S Auto|3000
760|2004|Mercedes E270 CDI Avantgarde Auto|2200
774|1971|MG B|12000
780|2007|Jaguar S-Type Xs V6 Auto|1010
790|2005|Mercedes SLK 350 Auto|7000
889|1990|Mini Cooper|2350
895|1989|Porsche 944 S2|3000`},
{sale:'2026-05',house:'Mathewsons',fees:'sold',name:'May 2026 Timed Auction',url:'https://www.mathewsons.co.uk/auction/details/-may-timed-auction?au=123',lots:`
20|2001|Ford Puma 1.7 16V|1750
44|1969|MG C|9000
86|1956|Ariel|1750
97|1998|Mazda MX-5|10000
140|1976|Kawasaki Z650 B1|3000
148|1976|Cossack BMW R71 Replica Combination|2000
176|1978|Laverda Jota|6500
185|2024|Polaris Sportsman 570 Eps|6000
188|2006|Ford Focus ST-2|7000
212|1999|Alfa Romeo 166 V6 24V|2500
229|1976|Suzuki T500|3000
335|2005|Audi A4 S Line Quattro|4400
346|1990|Ford Escort RS Turbo|11500
368|1993|Ford Granada Scorpio I A|5800
398|1971|Rover 3.5 Litre|5000
402|1983|Ford Granada Ghia X|8000
412|1972|Volkswagen Speedster 356 Replica|16250
530|2003|Mercedes CLK270 CDI Avantgarde A|1250
575|1960|Sunbeam Alpine MK1|4500
584|1990|Alfa Romeo 2.0 Spider Quadrifoglio|8000
734|1938|Morris|3500
792||Honda CB400|450
796|2011|Saab 9-3 Linear SE Turbo|2000
810|1984|Volkswagen Golf Cabrio GTI|4000
814|2004|Ford Focus ST170|1600
849||Home Made 500CC Formula 3 Racing Car|1500`},
{sale:'2026-03',house:'Mathewsons',fees:'sold',name:'March 2026 Timed Auction',url:'https://www.mathewsons.co.uk/auction/details/-march-timed-auction?au=120',lots:`
136|1976|Suzuki 250|1000
144|1998|Rover 214 SI|2000
152|1979|Suzuki|3000
208|1986|Vauxhall Cavalier GLS 1.8I|900
212|1995|Rover 216 Convertible|1850
414|1995|Volkswagen Caravelle SWB|4500
518||Yamaha TTR125|1500
594|1975|MG B|6000
672|1955|Jaguar XK140|40500
744|2003|BMW 318 CI Auto|1000
746|2007|Jaguar S-Type Xs V6 Auto|1000
804|1998|MG MGF 1.8I Vvc|800
888|1999|Toyota Celica VVTI|1500`},
{sale:'2026-02',house:'Mathewsons',fees:'sold',name:'February 2026 Timed Auction',url:'https://www.mathewsons.co.uk/auction/details/-february-timed-auction?au=119',lots:`
36|1983|Colt Cordia Turbo|6000
76|1970|Morris Minor|3000
136|2009|Land Rover Range Rover Sport SE TDV6 A|2000
138|1982|Ford Cortina GL|1000
294|2002|Vauxhall Astra Club 8V|1010
354|1952|Alvis|9500
392|1965|Morris Minor 1000|2800
430|1996|Saab 900 SE Turbo Auto|500
522|1978|Honda|2100
546|1980|Peugeot|4000
596|1999|Rover Mini Cooper|7500
606|1975|MG B GT|2500
636|2000|Audi Cabriolet|1500
`},

{house:'Morris Leslie',fees:'inc',sale:'2026-11',name:'November 2026',url:'https://auction.morrisleslie.com/november-2026',lots:`
701|2016|Standard Vanguard Phase 2|1300
703|1939|Singer Nine Roadster|700
704|1939|Austin 8 Tourer 4 Seater|450
705|1935|Austin 10/4 Lichfield|2450
706|1984|Lea Francis 14|1850
707|1994|Honda CB 550|1000
708|1973|MG B|1125
709|2002|Vauxhall Frontera|1450
710||OSI Ford 20M TS 2.3|750
711|1998|Audi Cabriolet|900
712|2004|Piaggio ET2|700
713|1976|Mobylette|500
716|2009|Hyundai Coupe|1800
717|2008|Vauxhall Vectra|1250
719|1992|Citroen BX|2970
721|2004|BMW 5 Series|3025
722|2000|Ford Fiesta|1850
723|1954|Triumph Terrier|1650
724|1979|Morris Minor|1750
725|2006|Aston Martin DB9|11287.5
726|1994|Volkswagen Corrado|2860
727|1999|Skoda Felicia|2860
728|2004|Rover 75|2150
729|1987|Skoda Estelle Two|1050
731|2000|Mercedes SL|6880
734|1997|Peugeot 106|1400
737|1961|Hillman Minx Series III B|2650
741||Land Rover Series 1 86in Basic|12362.5
742|1968|Morris Minor 1000|1750
749|1955|Austin A40|4510
750|1973|Daimler Sovereign 4.2 Auto|6450
752|2011|BMW Z4|6235
757||Miniature Showmans Special|20532.5
762|1950|Ford Prefect|2860
764|2008|Ford Focus|5375
765|1979|Datsun 240 Z|16877.5
767|2008|Ford Focus|5375
768|2001|Jaguar S-Type|2750
771|2023|Polaris Ranger 150 EFI SXS|4730
773|2022|Polaris RZR 200 EFI SXS|4290
774||Childs Petrol Land Rover|3300
775|1989|BMW 3 Series|5115
777|2001|Peugeot Boxer 270 TD SWB|7632.5
779|2012|Can-Am Spyder|4620
783|2005|Mercedes CLK|2970
784|2001|BMW X5|1750
785|1965|Triumph Herald 1200|2450
788|1967|Rover 2000 SC|3410
790|1987|Royale Windsor|9890
792|1972|Volkswagen T2|8170
793|1976|Royale Drophead|9997.5
795|1978|MG B GT|3685
796|1974|Peugeot 304|2450
797|1990|Jaguar XJS|3300
798|2018|Jaguar F-Pace|10105
803|1998|Citroen Saxo|950
804|1996|Land Rover Defender 90|4400
805|1987|Ford 4610 Tractor|4180
806|1984|Ford 6610 Tractor|9030
807|1994|Mercedes SL|2450
808|1982|Ford Cortina 1.6 L|4620
809|2010|Mercedes SL 500|11287.5
811|2020|Polaris RZR 170 EFI|2750
816|1997|Suzuki Supercarry|2550
818|1978|MG B GT|3960
819|1993|Honda Goldwing 1500|5280
822|2004|Toyota Land Cruiser|4400
823|2006|Mercedes S Class|1650
824|2001|Ford Transit|4125
828|2009|Mitsubishi Colt|1700
829|1955|Ford Popular|3520
831|2012|MINI Coupe|2250
832|2012|BMW 1 Series|1650
833|2007|Land Rover Discovery|1950
834|1963|Vauxhall Cresta|1750
836|1988|Ford Popular|750
837|1990|Volkswagen Golf|1400
838|2003|Peugeot 106 GTI|4180
839|1982|Mercedes 280 CE Auto|375
850|1959|Austin LCST A|5375
852|1966|ERF LGK 44 Lorry|8170
853|1975|Seddon Atkinson Lorry|1950
854|1960|Austin FFK Lorry|6450
`},
{house:'Morris Leslie',fees:'inc',sale:'2026-09',name:'September 2026',url:'https://auction.morrisleslie.com/september-2026',lots:`
700|2012|BMW R1000|1050
701|1998|Suzuki GSXF 750|700
702|1994|Yamaha TDM|650
703|1996|Honda ST1100 Pan European|600
704|2003|BMW 3 Series|4620
705||Mercedes 350 SLC|650
707||Petrol buggy|1250
708|1985|Ford Escort Ghia|4180
709|1997|Dennis F12|1100
711|1996|Volvo 900|1550
712|1991|Mercedes SL|2650
713||Armstrong MT500 Military|950
714||Mercedes 220 SE Cabriolet|2450
715|1990|Yamaha DT 125 LC|1750
716|2008|Land Rover Freelander|1550
717|1959|Austin Healey Sprite|4840
718|2008|Chrysler Sebring|1450
719|1987|Jaguar XJS|1450
721|1997|Pontiac Firebird|1450
722|2009|Mercedes E Class|2350
725|2002|LDV Convoy|3410
726|2006|Chrysler 300C|5060
727|2018|Smart Fortwo Coupe|3190
728|2001|Jaguar V8 XJ SRS|1250
729|2007|Jaguar X-Type|1050
730|2004|Saab 9-5|1800
731|2009|Jeep Cherokee|1950
733|2009|Alfa Romeo Brera|1750
735|1963|Ford Anglia|4840
736|1983|Triumph Acclaim HL|2250
737|1965|Morris Minor 1000|4400
741|2005|Bentley Continental Flying Spur|7525
742|2005|Volkswagen Beetle|6235
743|1999|Porsche 911 Carrera 4 Tiptronic S|10857.5
744|1999|Bentley Arnage|4840
745|1978|Leyland Mini 1000|7525
746|1992|Volkswagen Corrado|3960
747|1967|Ford Cortina|9460
748|2004|Rover 75|2860
749|1970|MG B GT|11825
750|2011|Subaru WRX STI|10105
756|1981|Ford Fiesta Bravo|7095
757|1992|Honda Prelude|3300
758|1991|Nissan Micra|2050
761|1967|Humber Imperial|5375
762|1955|Morris 1000|9460
763|2002|Jaguar XK8|4180
764|2003|Volvo S60 R|4070
767|1973|Triumph TR6|9460
769|1979|Ducati 900 Mike Hailwood Replica|6665
771|1955|Sunbeam Talbot Supreme Mk III|4400
772|2017|Ford Focus RS|30368.75
773|2017|BMW 1 Series|29025
774|1996|Bentley Turbo R|15587.5
775|2001|Jaguar XK8|10212.5
776|2001|Jaguar XK8|12631.25
777|1998|Chevrolet Corvette|17737.5
779|1995|Porsche 911|43537.5
780|2017|Jaguar F-Type|58856.25
781|2008|Ferrari 599|151575
783|2013|Toyota Hilux|19135
785|1957|MG A|11825
791|2011|Mercedes SLK|5375
793|1968|Lotus Elan +2|13115
794|2003|Volvo 70 Series|8815
795|1973|Bond Bug 700|9675
796|2008|Mercedes SLK|4000
797|2008|Mercedes S Class|4840
798|1967|Ford Cortina De Luxe|9890
801|2011|Land Rover Range Rover Sport|3740
802|1960|MG A|8600
803|2010|Mercedes R Class|2150
804|1998|Citroen Saxo|1350
805|2000|Volvo S/V/C 70|3410
806|1991|Mazda 323|2250
807|2006|Fiat Stilo|3740
808|1974|William|3740
812|2005|Mercedes CL|3960
813|1956|Ford Prefect|4400
814||Mercedes E220|1850
815|2004|Jaguar XJ|2250
817|2008|Mitsubishi Lancer Evolution X|11333.33
818|2008|Jaguar X-Type|2350
820|1979|BMW R 100 RT|850
821|1973|Cadillac Eldorado 8.2|4290
822|2005|Toyota MR2|2970
824|2007|BMW 6 Series|3850
827|2009|BMW 3 Series|5912.5
832|2006|Ford Focus|950
836|1989|Volkswagen Golf|1950
837|2004|BMW 6 Series|2650
840|2014|Mercedes A Class|12685
841|1995|SEAT Ibiza|1400
843|2005|Mercedes E Class|2050
844|2008|Mercedes Econic|14781.25
847|2006|Renault Laguna|3080
848|2009|Volkswagen Touareg|3300
851|1998|Mitsubishi Lancer Evolution V|13007.5
852|2000|Jaguar XK8|5912.5
853|2002|BMW Z Series|4730
855|1999|Vauxhall Tigra|1600
858|1993|Rover 800|600
860|2013|Land Rover Range Rover Sport|2860
861|2004|Audi TT|2450
862|2002|Audi TT|2700
864|1998|Ford Transit Auto Sleeper Excelsior|8385
865|2006|Ford Focus|2150
866|1989|Volvo 700 Series|5170
867|1990|Volvo 340 GL Automatic|4840
869|2007|Mazda Bongo Friendee|1250
871|2008|Audi A3|1650
873|1990|Volkswagen Golf|9890
874|2003|Morgan 4/4|18490
875|2012|Audi TT Quattro|4620
`},
{house:'Morris Leslie',fees:'inc',sale:'2026-05',name:'May 2026',url:'https://auction.morrisleslie.com/may-2026',lots:`
696|2000|Ford Cougar|850
697|2004|Volkswagen Beetle|750
699|2001|Saab 9-3|750
700|1971|Land Rover Series IIA 88in|1350
702|2010|Saab 9-3|1250
703|1986|Austin Mini Mayfair|850
704|1995|Rover Metro|400
705|2004|Citroen C2|400
706|1989|Land Rover 110|500
707|2009|Hyundai Coupe|450
708|2006|Mercedes CLK|700
709|2007|Land Rover Range Rover Sport|1150
710|1998|Audi Cabriolet|1150
711|1994|Volkswagen Golf Mk3|1150
712|1995|Honda VFR 750 FS|1250
713|1979|Volkswagen Type 2 T2|3190
714|1980|Austin Morris Mini 1275 GT|1750
715|2004|Fiat Barchetta|900
716|2007|Nissan Micra C+C|950
717|1990|Volvo 200 Series|1200
718|2009|Ford Fairlane Coleman Milne Dorchester|1350
719|1990|Porsche 944|10857.5
720|1980|MG B GT|2970
721|2004|Suzuki VL 800|2050
722|2001|Honda VFR 800 F|1550
723|1999|Honda ST 1100|1750
724|1971|Triumph Spitfire Mk4|2805
725|1989|Austin Metro 1.3 L Auto|3080
726|2009|Mercedes CLC|1650
727|2005|Mercedes CL|3450
730|2012|Renault Megane|3080
733|1982|Ford Model Y|4730
734|1998|Jaguar V8 XJ SRS|3080
736|1935|Standard Ten|4620
738|1995|Ford Fiesta|6127.5
740|1988|BMW 5 Series|7095
741|1976|Ford Granada Ghia Auto|5280
742|1970|Volkswagen 1300 Beetle|3080
744|1997|Mercedes C Class|2860
745|1971|Wolseley 18/85 S|4950
746|2002|Jaguar XK8|4950
747|2006|Mitsubishi Lancer Evolution|15695
748|1992|Sunbeam Talbot 90 Mk III Supreme|4400
749|1996|Jaguar XJ SALS|10320
751|2002|Porsche 911|23865
752|1971|Jaguar XJ6 4.2|12685
753|1971|Triumph TR6|10965
754|1980|Vauxhall Cavalier 2.0 GLS Coupe|9675
755|1992|Honda Prelude|3960
757|2000|Mercedes SL|7310
759|1964|Rover 95|5482.5
760|2009|Volkswagen Transporter T28 TDI SWB|5590
762|1989|Peugeot 205|7740
765|2001|Porsche Boxster|5170
766|1971|Jaguar E Type 5.3|22790
767|2010|Jaguar XJ|3410
768|2001|MG Midget|6020
769|1980|Ford Escort|15695
770|1992|Land Rover Range Rover|750
772|2000|Jaguar V8 XJ SRS|3300
774|1983|Ford Fiesta XR2|14835
778|1974|Volvo 144 DL|3520
779|2004|Ford Mondeo|1750
780|2001|Jeep Wrangler|3960
781|2009|Audi A3|2050
782|1962|Steyr Haflinger 700 AP|7000
783|2000|Peugeot 306|3520
786|2005|BMW 3 Series|3025
787|1977|MG Midget 1500|2860
789|1936|Austin Seven Ruby|6450
790|2021|Mercedes E 320|5280
791|1995|Lexus LS|3520
793|1991|Rover Mini Cooper|3740
794|1986|Rolls-Royce Silver Spirit|7955
795|1996|Alfa Romeo Spider T Spark 16V|1250
803|1984|Mercedes 280 SL Auto|4620
804|1971|Triumph TR6|9675
807|1963|Bentley S3|20855
808|1994|Mercedes E Class|2750
809|2003|BMW 5 Series|1665
810|1950|Rover 75|5390
811|2007|Mercedes SL|11005
813|2005|Mercedes CLS|1850
814|2008|Mercedes SLK|5375
815|1957|Morris Minor 1000|1250
816|1997|Alfa Romeo Spider|1850
818|2002|Jaguar V8 XJ SRS|800
819|2004|Mercedes SL|3960
820|1998|Mercedes C Class|1850
821|1989|Volkswagen Transporter Pick-Up|9890
823|2008|Alfa Romeo Spider|5390
824|2005|Mercedes CLS|2600
829|1934|Ford Y Type|3740
830|1986|Daimler DB18|1150
831|2005|Subaru Impreza|4730
833|2007|Volkswagen Polo|1550
835|1990|Audi 100|1800
837|1989|Lotus Eclat Excel|5698
838|2012|Pilgrim Sumo|21500
842|1981|Triumph TR7 Convertible|6450
843|2004|Mercedes E Class|1700
845|2009|Volvo XC90|1650
847|2004|Mercedes E Class|750
848|2001|Jaguar XK8|2300
`},
{house:'Morris Leslie',fees:'inc',sale:'2026-02',name:'February 2026',url:'https://auction.morrisleslie.com/february-2026-results',lots:`
706|1972|Rover 2000 TC|550
707||Morris Minor|700
708|2014|Trabant 601 S Kombi|1950
710||Paloma Lavalette Type P|300
712||Velocette LE Mk III|1000
714|1999|Jaguar XK8|2250
716|1964|Morris Minor 1000|3135
717||Kawasaki GPZ 500 S|550
719|1985|Austin Metro City|3355
720||Jaguar XJ SALS|1450
721|2010|Land Rover Range Rover Sport|3300
722||Suzuki RV 90|1800
724|2005|Volkswagen Beetle 1200|7525
726|1992|Mercedes 190|1550
728|1970|MG B GT|3300
729|2002|Audi A2|1650
730|2000|Mercedes C Class|1900
731||Austin 1100|2050
732|1990|Mercedes 260|1350
733|1984|Ford Popular|2100
735|1997|Mercedes SLK|750
736|1954|Riley RMA 1.5 Litre|3630
737|1986|Peugeot 309|2860
738|2008|Ford Focus|5590
739|2001|Ford Puma|1950
741|1977|MG B GT|7310
742||Bedford CF|4180
743|1966|Hillman Super Minx|3300
744|1973|Ford Escort|6450
745|2008|Mercedes SLK|1050
747|2008|Volvo XC70|3740
748|1969|Riley RMA 1.5 Litre|2860
749|1974|Jensen Interceptor III Auto|22252.5
750|1989|Vauxhall Nova|4290
752|1936|Invicta Special|3630
753|1985|Ford Granada GL Auto|4180
754|1951|Armstrong Siddeley Lancaster 18|2050
755|1961|Hillman Minx Series III B|1750
756|1987|Vauxhall Cavalier GLS Auto|1350
757|1985|Land Rover 110 V8|7740
759|1989|Rover 800|1050
760|2022|Toyota Alphard|4400
761|2011|Audi A4|5060
765|2008|Chrysler Sebring|3630
768|1980|MG B GT|4180
769|1972|Austin FX4 Taxi|1000
771|1995|BMW 3 Series|750
772|1978|Leyland Mini Clubman 1100|7780
776|1989|Fiat Belvedere|6665
777|2000|Ford Mondeo|1950
779|2019|Land Rover Range Rover|3555.84
780||Woodford Trailer|2966.67
781|1991|Volkswagen Golf GTI|5375
782|2004|BMW 5 Series|3080
785|2004|Peugeot 307|1250
787|2008|Mini Hatchback|2200
789||Bedford CF2|3190
790||Kawasaki Z1000 A2|4400
791|2003|Jaguar XJ|2550
792|2008|Mercedes M-Class|4620
796|1973|Triumph Dolomite HL Auto|3080
800||Mercedes L311 Lorry|7525
804||ERF LV Lorry|2050
810||Ruston Hornsby Class PB Engine|240
812||Ruston Hornsby Class PB Engine|240
814||Fairbanks Morse Z Engine|336
815||Massey Harris No 2|480
`},
{house:'Morris Leslie',fees:'inc',sale:'2025-11',name:'November 2025',url:'https://auction.morrisleslie.com/november-2025-results',lots:`
701|2001|Mercedes SLK|950
702|2004|Mercedes S Class|1150
703|1998|Fiat Coupe|450
704|2005|MG ZT-T|1850
705|2004|BMW 5 Series|1200
706|2008|Mini Hatchback|2450
707|2002|MG TF|1750
708|2000|Ford Cougar|1450
710|1974|MG B GT|1550
711|2003|BMW Z4|1750
712|1989|Austin Maestro|750
713|1989|Honda Accord|950
714|1989|Vauxhall Astra|850
715|1964|Singer Vogue|2970
716|1989|Volvo 300 Series|850
717|1991|Volkswagen Polo|1850
718|1975|Rover 2200 TC|4730
719|1992|Mercedes 300 CE 24 Auto|2980
720|1985|Volkswagen Polo C|950
722|1990|Land Rover Range Rover Vogue EFI|750
723|1980|Mercedes 450 SLC Auto|2450
724|1965|Ford Thames 15 CWT 400E|3960
725|2008|Saab 9-3|2617
726|1986|Austin Metro|1350
727|1986|Renault 5|1253.5
729|1987|Reliant Rialto|2350
732|1988|Vauxhall Belmont|3300
735|2005|Volkswagen Golf|2450
736|2003|Mercedes C Class|1850
738|2000|Peugeot 306|1650
739|1987|Audi 100|1730
740|2000|Volvo S/V/C 70|950
741|1968|Volkswagen Beetle 1500|3520
745|1966|Austin Mini Cooper|15050
747|2009|Vauxhall Tigra|2550
748|1979|Ford Cortina|6450
749|1959|Rover 90|1050
750|1980|MG Midget 1500|4950
751|1979|Triumph Spitfire 1500|3740
753|1990|Mercedes 260|2250
755|2021|Land Rover Defender 90 XS|16125
758|2006|Jaguar XK|4180
761|2008|Mercedes Viano|6880
762|1971|Morris Half Ton Van|12096
767|1997|Volvo S/V/C 70|3109.7
769|2000|Saab 9-5|3740
771|2012|Mercedes SLK|6450
773|2008|Audi A8|3990
777|1971|Land Rover 88in|4730
778|1996|Ford Transit 100 SWB|3000
782|1972|Wolseley 1300|6450
784|2008|Chrysler 300C Estate|1750
785|1991|Citroen AX|7525
786|1980|Austin Morris Mini 1000|7310
787|2005|BMW Z4|2250
788|2001|Jeep Cherokee|3740
789|2004|BMW 3 Series|2768.5
792|2005|Porsche 911|21715
793|1989|Vauxhall Nova|5280
794|1972|MG B GT|5375
795|1973|Triumph Dolomite|5590
796|2002|BMW 3 Series|2550
803|1999|BMW Z Series|2100
804|2001|Nissan Figaro|4180
805|1976|Triumph 1500 TC|1450
806|1959|Austin A55|800
811|2004|Ford Focus|3630
`},
{house:'Morris Leslie',fees:'inc',sale:'2025-09',name:'September 2025',url:'https://auction.morrisleslie.com/september-2025-results',lots:`
700|2004|Mazda MX-5|850
701|2003|Mercedes SLK|960
702|2000|Jaguar XK8|950
703|1994|Jaguar XJ SALS|650
704|1953|Daimler Conquest Century|1150
705|1963|Triumph Herald 1200|350
707|1988|Renault 5|650
708|1967|Triumph Herald 13/60|1150
709||Mercedes SLK|3080
710|2009|Jaguar XJ|5390
712|2000|Mercedes S Class|750
713|1989|Mercedes 500 SL|750
714||BMW Z4|1450
715|1979|Mercedes 280 E Auto|550
717||Mini Hatchback|3850
719|2004|Mercedes CLK|1550
721|2005|BMW Z4|1750
724|1996|Saab 900|3300
725|2007|Mercedes CLK|2860
726|1949|MG Y-Type|6665
727|2007|Nissan Micra C+C|1350
729|1998|Jaguar V8 XJ SRS|2050
731|2004|BMW M3|12362.5
732|1998|Porsche 911 Carrera 4|9030
735|2006|Saab|2750
736|2002|BMW 3 Series|3080
737|2003|Jaguar S-Type|1950
739|1996|Jaguar XJ SALS|1550
740|1989|Ford Model A|6880
741|1977|Mercedes 450 SL Auto|6450
742|1985|Rolls-Royce Silver Spirit|5375
743|1979|Bedford TK|3520
744|1980|MG B GT|4400
745|1975|Triumph Stag|6235
746|1959|Austin A35|2050
749|1970|Volkswagen|2650
750|1983|Volkswagen Golf GTI|6450
755||Jaguar E Type 5.3 V12|37087.5
756|1967|Jaguar 340|10750
758|1989|Austin FL1 Hire Car|4400
759|1959|Austin Healey Sprite|11825
760|1998|Mercedes SL|6020
761|1966|Jaguar E Type S1 2+2|24187.5
762|1994|Scania 113M Lorry|6450
763|1964|MG B|4840
765||Crossley Landaulette|13975
766|2008|Mercedes C Class|3740
769|1999|Land Rover Range Rover|2650
771|1993|Mercedes 190|1950
772|1978|Jaguar XJ6 4.2 L Auto|7525
773|2007|Jaguar SS100 Replica|4620
775|2007|Mazda MX-5|6020
776|2008|Mercedes Viano|6665
777|2006|Audi TT|1550
780|1978|MG B|750
782|1992|BMW 8 Series|6450
783|1997|Daimler V8 XJ SRS|12900
784|2008|Mazda MX-5|900
785|2010|Jaguar XJ|4620
792|1970|Gilbern Invader|4620
793|1989|Alfa Romeo|6450
794|1990|Jaguar XJS|12040
796|1995|Porsche 928|13975
800|1985|Opel Manta Berlinetta|7847.5
803|1969|Volkswagen Beetle 1300|5375
804|2004|Smart Roadster|4290
806|2003|BMW 318ci|1750
807|1977|Austin Seven|6020
809|1998|Volkswagen Golf Mk4|900
810|1994|Fiat Panda|2650
812|2007|Volkswagen Beetle|950
813|2007|Audi TT|950
814|1992|Rover Mini|4840
815|1982|JBA Falcon|6235
819|1998|Peugeot 106|650
820|1966|Singer Gazelle|1750
821|2002|Peugeot 406|1850
822|1989|Ford Escort|17200
826|1967|Rover 2000|1350
827|2001|Volkswagen Beetle|5280
830|2010|Jaguar XK|8385
832|2004|BMW 5 Series|4015
833|1999|BMW Z Series|1150
835|2009|Volkswagen Polo|2650
837|1997|Volvo S/V/C 70|4785
838|1996|Volvo 900|1150
840|2019|Ford Escort 1600 Sport|11180
843|2007|Jaguar XJ|2750
844|1999|Saab 9-3|550
`},
{house:'Morris Leslie',fees:'inc',sale:'2025-05',name:'May 2025',url:'https://auction.morrisleslie.com/may-2025-results',lots:`
701|1973|Triumph Spitfire|2250
702|2001|Mercedes CLK 230|383.33
703|2006|Toyota MR2|550
704|1975|Rolls-Royce Silver Shadow|1212.5
705||Birchwood Boat|450
707|1995|Toyota Celica GT|1700
708||Catamaran Boat|275
709|2002|Audi A4|750
712|1989|BMW 325i Sport|2200
713|2007|Toyota Celica GT4 WRC|2250
714|2008|Vauxhall Combo|1150
717|2005|Jaguar XJ|2350
718|2005|Saab 9-3|1250
719|2003|Saab 9-3|1400
720|1995|Volkswagen Golf|950
721|1971|Morris Oxford|6020
723|1961|Wolseley 1500|1300
724|1959|Morris Minor|1750
725|2006|Chrysler 300C|1250
726||Ice Cream Vendors Bicycle|1550
728||Austin FG|4455
730||Brewers Dray|2050
732|1960|BSA Triumph SA700|4510
733|1976|Mercedes 450 SL Auto|1500
734|1996|Mercedes S320|1750
735|2007|Mazda MX-5|1950
736|1989|Porsche 924 S|4510
737|1989|Mercedes 300 SL Auto|16125
738|2001|Ford Escort|850
739|1999|Mercedes SLK 230|3740
740|1961|Rover 100|3630
741|1986|Jaguar E Type 2+2 4.2|20210
743|1995|Land Rover Series III|4400
744|1970|Triumph Spitfire|4070
745|1987|Peugeot 205|5280
746||Conway Continental DL|300
747|1990|Rover Metro|7310
750|1997|Volvo 123 GT|9782.5
751|1987|Jaguar XJ-SC|3740
753|1994|Porsche 968 Cabriolet|7740
755|2008|Mercedes SLK 200|5280
757|1959|Land Rover 109|8600
758|1998|Porsche Boxster|5375
759|1997|Jeep Wrangler 4.0|3666
761|2003|Volkswagen Beetle|2200
764|1983|Range Rover Auto|8062.5
765|2000|Jaguar XK8|3355
770|2004|Mercedes ML|12470
773|1992|Mercedes 300 SL|7525
775|2004|Audi S4 Quattro|2650
779|2006|Ford Fiesta Zetec|2970
782|2011|Toyota Land Cruiser|38162.5
783|1997|Mercedes SL|6020
785|2023|Honda Integra Type R DC5|9675
786|1996|Austin A35|6772.5
787|1969|Austin Pick Up|8015
788|1959|Thames Trader 400E|7525
790|2004|Volkswagen Passat|1950
792|2004|Bentley Continental GT|6335
793|1989|Austin Mini Racing Flame|4950
794|1961|Mercedes 190 SL|4400
795|2010|Saab 9-3|2250
797|1979|MG Midget 1500|4020
799|1973|Triumph Spitfire IV|2450
800|2007|Nissan Micra C+C|1650
801||Perle Adonis|450
803|1985|Bedford CF2 250P|2750
804|1999|Subaru Impreza|11072.5
806|1969|Morris Minor 1000|8600
807|1999|Jaguar V8 XJ SRS|1850
808|1990|Vauxhall Cavalier|2250
810|1986|Jaguar XJ6 3.4 Auto|950
811|2005|Mercedes CLK|4510
812|2009|Mercedes SLK|3850
813|2003|Ford Focus|16555
814|1972|Mercedes 280 SE 4.5|10320
815|2011|Jaguar XJ8 4.2|4675
821|1971|Bedford TK|6235
822|2007|Ford Focus|3740
825|2005|MG ZS V6|1850
`},
{house:'Morris Leslie',fees:'inc',sale:'2025-02',name:'February 2025',url:'https://auction.morrisleslie.com/february-2025-classic-results',lots:`
642||Petter Universal Oil Engine|210
644||Lister Junior Engine|210
651|1942|Farmall Model A Tractor|725
654|1937|Fordson Model N Tractor|900
658||Fordson Major Tractor|2600
701|1978|MG B GT|500
702|1971|Royale T125 Super Clubman|750
703|1971|Volkswagen 1302 S Beetle|233.33
704|1996|Citroen ZX|1400
705|1999|MG MGF|2300
706|1972|Wolseley 1300|1150
708|1986|Porsche 944|1850
709|1980|Honda Z50R|4510
711|2001|MG MGF|1050
715|2002|BMW 525D|800
718|1992|Vauxhall Nova|1850
719|2000|Rover Maestro|1950
720|1998|Vauxhall Astra|950
721|2001|BMW Z3|1800
722|1997|Mercedes SLK 230|500
723|1970|Morris 1300|950
725|2005|Audi TT Quattro|1450
726|2005|MG TF 135|2860
728|2004|Toyota RAV4|1950
734|1995|Land Rover 90|5912.5
735|2002|Mercedes SL500|5912.5
739|1960|Land Rover 88in|9030
740|1951|Morris Eight|9675
741|1956|Land Rover Series 1|16447.5
743|1994|Mercedes SL320|3960
744|1981|Triumph TR7|7740
745|1997|BMW 323i Touring|4400
748|2001|Mercedes E240|2550
751|2000|Darracq TL|20962.5
752|1989|Mercedes 190|5500
753|1978|Triumph Dolomite|5170
754|1987|Jaguar XJ-SC|6450
755|1999|Peugeot 106|2150
758|2008|Mercedes SLK 200|6127.5
759|2007|Alfa Romeo Brera|4730
767|1985|Mercedes 500 SL|15050
768|1989|Vauxhall Nova|2650
770|2012|Triumph Stag|7847.5
773|1992|Mercedes 500 SL|6020
776|2005|Jaguar X-Type|950
778|1989|Bentley Turbo|4400
779|1982|Rolls-Royce Silver Spirit|5060
781|2007|Porsche Cayenne|4620
783||Niewiadow Trailer|2350
784|2005|Volkswagen Golf GTI|2050
785|1932|Lanchester|10750
787|1999|Land Rover Range Rover Vogue|3960
789|1968|Jaguar S-Type|4308.33
792|1987|Volkswagen T25|5280
793|1993|Audi Coupe|3080
795|2007|Jaguar X-Type|3355
798|1967|Rover 2000|3190
800|1936|Morris 12|3740
801|2001|Peugeot Boxer|12900
802|2012|Saab 9-3|3190
803|2004|Volkswagen Golf V5|1650
804|2006|Porsche Cayenne Tiptronic|2350
805|2004|MG TF 135|1850
806|1981|Volkswagen Type 2|2250
807|1997|Toyota Granvia|2050
808|1974|Norton Commando|6235
811|1981|Velocette Vogue|950
813|2007|Volkswagen Polo|1350
814|1999|Vauxhall Astra|2750
815|1997|Volvo S70 CD|2860
852|1964|Morris WF Lorry|13706.25
853|1982|Ford Transit|5500
`},
{house:'Morris Leslie',fees:'inc',sale:'2024-11',name:'November 2024',url:'https://auction.morrisleslie.com/november-2024-classic-results',lots:`
700|2002|Nissan Cabstar|2450
703|1975|Morris Minor|1450
704||Vauxhall Viva SL90|2450
705|2005|Toyota Celica T Sport|650
706|1989|Ford Sierra|950
707|2004|Saab 9-3 Vector|950
709|1967|Morris Minor|1900
710|1996|Rolls-Royce Silver Shadow|2450
713|1969|Morris Minor|1850
714|2001|Volkswagen Polo|2050
715|1979|Triumph Dolomite 1300|7955
717|1989|Volvo 740 Turbo Diesel|3520
719|2004|BMW 330 Cd Sport|2050
720|1968|Rover 2000|900
722|2004|BMW 645 Ci|1650
725|1954|Land Rover Series 1 86in|7525
726|1996|BMW 320i|1950
727|1981|Ford Escort Ghia|5590
730|1955|Standard 8|3300
731|2006|Vauxhall Vectra|7202.5
732|2004|Jeep Wrangler Sahara|4290
733|2004|Audi S4 Quattro|4180
734|1948|Austin Sixteen|4620
735|1963|Austin A35|7310
736|1977|Triumph Stag|7095
737|2007|Ford Mustang GT|6557.5
738|1972|Vauxhall Victor SL|3960
739|1996|BMW M3 Evolution|12147.5
741|1964|Triumph Vitesse|5060
742|1971|Morris Minor Traveller|4400
743|2005|Honda Civic SE|1900
745|1951|Lea Francis 14HP Four Light|8062.5
752|1990|Austin Healey 3000 MkII|38162.5
753|1966|Ford Cortina MkI|6772.5
755|1970|Volkswagen 1300 Beetle|6880
764|1931|Morris Minor|5590
765|1991|Peugeot 309 GTI|8170
766|1985|Audi Quattro RHD|31390
769|2004|Ford Focus RS|19081.25
771|1934|Austin Ascot Light|7847.5
773|2005|Ford F150 Flareside|7256.25
774|2004|Mercedes CLK 320 Avantgarde|2050
775|1986|Jaguar XJS HE Auto|6987.5
778|2000|Saab 9-3 SE Turbo|4180
781|1995|Ford Escort Ghia|3850
783|2005|BMW 630i Auto|2050
786|1928|Armstrong Siddeley Long 15|7955
787|1961|Austin A40|3300
791|2011|Mazda MX-5 Roadster SE|2750
793|1995|Rover Mini Cooper 1.3|6020
794|2006|Mercedes CLK 350 Avantgarde|2350
795|2007|Jaguar X-Type V6 Sport Auto|2650
798|2000|Rover Mini John Cooper|10212.5
800|2003|Audi TT Quattro|2250
801|2000|Land Rover Range Rover Vogue|3740
802||Honda Accord|2650
803|2002|MG TF|6020
804|2004|Land Rover Range Rover Vogue|5060
806|1960|Wolseley 1500|3520
807|2005|BMW 630i Auto|3850
811|2004|Audi TT Roadster|1750
813|2004|Audi S4 Quattro|2350
815|1990|Rolls-Royce Silver Spur|8170
816|2011|Porsche Cayman S|18543.75
822|1969|Austin 8 CWT Van|7208.33
824|1997|Vauxhall Vectra S|6235
825|2001|BMW Z3|1450
828|1998|Rover 114 GSi|1750
829|1998|Mercedes C280 Elegance Auto|1750
834|2005|Jaguar S-Type V6 SE|2250
837|1989|Bentley Mulsanne S|5060
838|1991|Vauxhall Astra Merit Auto|2350
840|2005|Jaguar S-Type V6 S D|2050
842|1998|Peugeot 106 XL|2050
847|1954|Riley RME|650
848|1998|Vauxhall Omega Elite V6 Auto|1450
849|1997|Rover 820 Si|2650
851|2007|Mercedes|6880
`},
{house:'Morris Leslie',fees:'inc',sale:'2024-09',name:'September 2024',url:'https://auction.morrisleslie.com/september-2024-classic-results',lots:`
700|1992|Mercedes 300 CE|800
701|1990|Mercedes 500 SL|1050
702|2005|Mercedes E320 CDI Avantgarde Auto|200
703|1989|Audi 100 Avant Quattro|1300
705|1997|Mercedes SLK 230 Kompressor Auto|950
706|2002|Citroen Saxo VTR|1700
707|2003|Fiat Punto|1300
708|1999|Mercedes SL320 Auto|1300
709|1999|Jeep Cherokee Limited|1600
710|1966|Massey Ferguson 130 Tractor|2500
712|1970|Triumph Stag|1300
713|1969|Ford Zodiac|2450
714||Kawasaki ZG1000|550
715|1986|Rolls-Royce Silver Spirit|800
716|1998|Jaguar XKR Auto|850
717|1998|Jaguar XK8 Convertible Auto|550
718|1991|Peugeot 205 GTI|4950
719|2005|Jaguar S-Type V6 SE Auto|900
720|1964|Sunbeam Rapier Series IV|2250
722|1983|Mercedes 230 E Auto|1750
723|2006|Alfa Romeo Brera SV JTS|1250
725|1997|BMW Z3 Convertible|1100
728|2007|Jaguar XKR 4.2 Auto|6450
729|1997|BMW Z3 Auto|1300
730|1968|Triumph Herald 13/60|3520
731|1980|Rolls-Royce Silver Shadow II|5697.5
733|1955|Morris Minor|2200
734|1989|TVR 280 S|1950
738|1959|Morris Minor|1650
740|2003|Mercedes S500 Auto|2350
741|1988|Citroen 2CV6 Special|4180
742|1985|Ford Thames E83W|6880
743||Lancia Flavia Vignale|3410
744|1956|Morris Minor|1250
746|1953|Riley 2.5 Saloon|7740
747|1983|Rover 3500|10427.5
751|1976|Daimler Sovereign 4.2 Auto|8600
752|1923|Citroen Type C|4620
753|1961|Daimler SP250|21822.5
754||Ford Model A|99890|x
755|1999|Ford Fiesta LX Zetec|3960
757|2004|Vauxhall Corsa Life 16V|2915
758|1979|Mercedes 230 Auto|6020
760|2000|Mercedes C240 Sport Auto|1550
761|1988|Mercedes 190 D|3465
762|1967|MG B|5390
763|1931|Morris Minor|5500
764|1935|Morris Eight|5500
765||Morris Cowley Tourer|8815
766|1951|Singer Roadster|5697.5
767|1954|Austin A40 Somerset|2970
768|1934|Vauxhall Fourteen Deluxe 6 Light|2970
770|2006|Bentley Continental GTC Auto|18705
771|2006|Porsche Cayenne Tiptronic S|2860
772||Armstrong Siddeley Sapphire 234|6450
773|1973|Ford Escort Mexico|24187.5
774|1956|Standard Super 10|5060
775|1932|Morris Major|7310
776|2000|Jaguar XK8 Coupe Auto|3410
777|1979|Ford Escort Popular Plus|8600
778|1996|Subaru Impreza Series McRae|11833.33
779|1991|Rover 414 SLi|2000
782|2003|Bentley Arnage R Auto|14405
783|2003|Mercedes SL55 AMG|10320
785|2006|Bentley Continental GT Auto|13437.5
787|1999|Rolls-Royce Silver Seraph Auto|25800
790|1997|Bentley Turbo R LWB|9890
791|2000|Saab 9-5|1400
792|1990|Porsche 944|5590
800|1999|Moto Guzzi California 1100|2650
801|1991|Morgan Plus 8|20855
805|2007|Renault Megane Dynamique|1150
807|2001|Volkswagen Golf GTI|2250
808|2004|Volkswagen Golf V5|2000
811|1973|Rover 3.5 Litre Auto|4840
812|1965|Morris Minor 1000|5060
815|2009|Land Rover Range Rover Vogue TDV8|22650|x
814|1989|Rolls-Royce Silver Spirit|800
815||Victorian Dog Cart|1250
819|1980|Mercedes 200|4180
822|2004|BMW 645 Ci Auto|3520
823|1993|Mercedes 300 SL Auto|1150
825|1972|Land Rover 88in|7095
828|1995|Mercedes C220 Auto|6020
829|2007|BMW 630i Sport Auto|3740
831|2004|Bentley Continental GT Auto|8922.5
833|1991|Peugeot 205 GTI|4620
834||Douglas WD21|3080
835|1981|Velocette Vogue|650
836|2002|Volkswagen Beetle|1750
839|2006|Mercedes SL350 Auto|4840
`}
];
