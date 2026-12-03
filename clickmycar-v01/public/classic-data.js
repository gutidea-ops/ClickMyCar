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

{sale:'2026-08b',house:'Mathewsons',fees:'sold',name:'Mathewsons Live! August 2026',url:'https://www.mathewsons.co.uk/auction/details/-mathewsons-live-22nd--23rd-august-2026?au=128',lots:`
4|1958|Austin Healey 100/6|36000
6|1968|Morris Minor 1000|6200
8|2005|Vauxhall VX220 Turbo|19450
10|1976|Austin Morris Mini|10300
12|1963|Massey Ferguson 35X|13400
13|2015|Jaguar Xe Portfolio I Auto|8750
18|1990|Tvr 280 S|6100
20|1969|Wolseley Hornet|5400
21|1976|Honda C70|3200
22|1961|Rover P4 100|8900
26|1969|Ford Galaxie 500XL Nypd Police Car|8400
28|2010|Land Rover Defender 90 Xs Sw SWB|35000
29|1973|Ford Escort Mexico|28000
30|1963|MG|12600
32|1953|Horex Regina|3950
34|1962|BSA Goldstar Clubman|7200
36|1998|Peugeot 106 Rallye|10000
38|1992|Tvr Griffith|11000
39|1959|Austin Healey Frogeye Sprite|10950
40|2007|Ford Fiesta ST150|4000
43|2000|Ford Puma 1.7 16V|13000
47|1997|Ducati 748|4200
48|2008|Ford Focus ST500|8800
52|1999|Yamaha YZF-R1|3800
55|2006|Bentley Continental GT Auto|11750
58|1972|Kawasaki H2 750|5700
60|1988|Ford Fiesta XR2|18900
62|1979|Yamaha XT500|7500
64|1975|Kawasaki H1F 500|5700
66|1989|Ford Escort XR3I|7200
67|1975|Ford Cortina 1600 Xl|12500
70|1965|Massey Ferguson 135|13500
72|2016|Sebring Sx|27600
74|1987|Ford Sierra Ghia 4X4|7700
75|1978|Chevrolet Corvette|8250
76|1995|Subaru Impreza|6750
78|2015|Citroen Relay 35 L3H2 Enterprise|25000
80|1965|Ford Cortina MK1 Lotus|25849
82|1958|Triumph TR3|12000
86|2010|Land Rover Range Rover Sport HSE TDV6 A|10500
89|1990|Vauxhall Astra|7600
90|2000|Subaru Impreza Turbo 2000 AWD|16200
92|1970|Rover 3.5 Litre Auto|38500
94|2001|Kawasaki ZX600-J1|1600
95|1998|Rover Mini Cooper Sports LE|11500
96|1968|Triumph TR5|24250
100|1989|Honda CB450DX-K|1600`},
{sale:'2026-09b',house:'Mathewsons',fees:'sold',name:'September 2026 Classic Vehicles',url:'https://www.mathewsons.co.uk/auction/details/-september-classic-vehicles--memorabilia-auction?au=129',lots:`
1|1992|Land Rover Range Rover Lse Auto|8750
2|1990|Toyota MR2|7000
4|2000|Ducati ST4|1700
6|1992|Land Rover 90 Defender Turbo|10000
7|1980|Ford Escort Popular|5500
8|1982|Honda Melody|650
9|1998|Toyota Starlet Sol|1300
10|1973|Volkswagen 1300 Beetle|10100
13|2004|Montesa Cota 314R Trials Bike|950
14|2004|Audi TT Coupe Quattro|1300
15|1985|Ford Capri Laser|9250
16|1974|Triumph Stag|3800
19|1983|Triumph Acclaim Hls|4800
20|2002|Audi A2 SE|2900
23|1989|Volkswagen Corrado 16V|8700
24|1958|Massey Ferguson|4300
26|1986|Jaguar Sovereign 4.2 Auto|4300
27|1997|Subaru Impreza Turbo 2000 AWD|14500
30|2001|Bentley Arnage Red Label Auto|13000
34|1971|Morris Minor 1000|1800
36||Ariel Square 4|525
37|2005|Suzuki Gsx R750 K5|5800
38|1988|Suzuki Savage|1100
40|2004|Suzuki Gsf 1200 SK4|1600
42|2003|Ford Focus LX|4700
44|2003|Volkswagen Golf R32|6500
48|1970|Lambretta J50|2400
49|1992|Ford Sierra Sapphire Cosworth|18750
50|1972|BMW Csl E9|37250
52|1980|Moto Guzzi|1400
54|1968|Jaguar MK2 340|6500
58|1977|Puch Sport|820
60|1964|Ford Zephyr Zodiac MK II|5250
61|1988|Mercedes 190|7000
62|1980|Austin Morris Mini 1000|9250
66|1983|Mercedes 230 E Auto|8900
67|1973|Ford Escort 1300E|19000
69|2003|Vauxhall VX220 Turbo|11000
70|2005|Audi TT Quattro (250 BHP) Auto|8000
72|2007|Triumph Daytona 955I SS|2500
74|2005|Audi TT Roadster (150 BHP)|1000
76|1970|Morris 6 Cwt Van|8100
77|1961|BSA A7 SS Special|3600
78|2002|Ford Focus ST170|1050
80|1963|Ford Galaxie 500XL|15500
82|1984|Ford Capri Ls|1900
84|1972|Saab 96 V4|4100
86|2006|Mercedes CL500 Auto|2800
88|1972|Triumph GT6|4100
89|2000|Harley-Davidson Xlh 883 Hugger|3000
91||Grey Ferguson Tractor|700
92|2010|Citroen Berlingo 625 LX Hdi 75|900
94|2004|Volvo XC90 D5 SE AWD|3000
96|1983|Austin Mini 1000 City E Auto|5000
98|1976|Leyland Cars Mini 850|3900
100|1976|Ford Escort Popular|19600
102|1956|BSA B31|2400
104|1995|MG MGF|1700
108|1973|Triumph 2000|5250
110|2007|Mercedes S550 Saloon|11200
111|1988|Vauxhall Astra S Merit|5200
114|2007|Renault Clio Renault Sport 197|3000
116|2007|Bentley Continental Gtc Auto|13000
122|2016|BMW R 1200 RT|5200
123|1935|BSA B352|3000
125|1997|Lotus Elise S1|12200
126|1973|Vauxhall Vx 4/90 (FE)|10200
128|2008|Alfa Romeo Spider JTS LE|5500
130|1976|MG B|2800
134|2010|Fiat Panda Active Eco|1800
136|1980|Yamaha RD400|5600
138|1959|Morris Minor|4500
140|1990|Ford Sierra Ghia I Auto|2400
146|1971|Jaguar 2+2 E Type|16500
154|2010|Saab 9-3 Aero V6 Xwd Auto|4000
156|1933|Morgan|16000
158|1973|Kawasaki Z1|10000
160|1987|Reliant Rialto GLS Estate|3800
161|1988|Land Rover 101 Forward Control|10000
162|1950|Vincent Comet|9900
163|1987|Kawasaki Zx 600A2|1200
164|1958|Massey Ferguson|5400
168|2017|Isuzu D-MAX E/C Twin Turbo TD|6200
172|2010|Mercedes SLK 200 Kompressor Auto|7500
174|1999|BMW|7750
176|1979|Muir-Hill|20250
178|1966|Triumph 1300|3800
180|1956|Austin Healey 100/4 BN2|18250
184|1958|Wolseley 1500|6750
186|1996|Honda VFR750|1700
188|1979|Alfa Romeo Alfasud Ti|7600
190|1951|Land Rover Series 1|18000
194|2013|Toyota Hilux HL2 D-4D 4X4|17100
195|1994|Toyota Celica GT4 ST205|3000
196|1981|Suzuki TS 250|2700
198|1975|Jensen GT|14000
200|1992|Honda Civic Crx Esi|4300
202|1981|Yamaha RD350LC|6700
204|1968|Triumph TR4A|4300
206|2008|BMW Z4 2.0I Sport|2900
210|1974|Hillman Avenger 1600 GLS|10750
212|1988|Volkswagen Golf GTI|9500
214|1974|Yamaha RD60 B|2600
218|2011|Honda CR-Z SP Hybrid|2600
222|1978|Triumph Stag Auto|11600
223|1990|Peugeot 205 Grd|1100
225|1979|Honda Cbx|9400
226||Bultaco Trials Bike|700
228|1987|Ford Fiesta XR2|8200
229|1926|Willys Overland|4000
230|2006|Jaguar X-Type V6 SE Auto|3700
232|1967|Triumph Herald 1200|4100
233|1993|Rover Mini Italian Job|11050
236|1973|Bond Bug 700 ES|2700
238|1952|Norton ES2|6500
244|1974|Yamaha DT250 A|3600
246|1926|Albion|13500
250|1972|Lancia Fulvia Coupe 1.3 S2|15750
252|2003|MG ZT|4000
254|1960|Ford Anglia|13500
256|1965|Renault Estafette|6000
258|1936|Bentley Derby|22000
260|1972|Honda CB350F|4600
262|1999|Porsche Boxster|4600
272|1970|Morris Mini Cooper S|16500
276|1982|Alfa Romeo Alfasud Hatch|3700
282|2010|Suzuki Grand Vitara SZ4|1600
284|2005|Nissan 350Z|3400
286|1987|Honda NCZ50 Motocompo|3400
288|1975|Triumph Trident T160|8250
290|1979|Austin Morris Mini Clubman Auto|4400
292|1958|Ford Anglia|6300
294|1975|Citroen AK400 2CV Van|6900
296|1976|Kawasaki Z900|7100
300|2005|Honda Accord VTEC Executive A|2000
301|2000|MG MGF SE|3200
302|2002|Toyota RAV4 Nv VVTI|3050
308|1980|Suzuki GS850|3100
310|1961|Morris 1000 Traveller|5500
312|1984|Jaguar XJ6 4.2 Series 3 LWB|3750
314|2005|Harley-Davidson Xl 1200 C Custom Sport|3000
316|1962|Zak MR2 Moped|900
318|1938|Bentley 4 1/4 Litre Pillarless Saloon|19500
322|1972|Saab 99|6000
323|2007|Audi A8 Sport TDI Quattro Auto|3700
324|2003|Ford Focus RS|14000
325|2007|Ford Focus ST-3|4300
326|1925|Morris Oxford|7000
330|1986|Austin Mini Chelsea|6000
332|1995|BMW 840 CI Auto|7000
334|1976|Cadillac|5000
339|1973|Kawasaki H1 500 Mach Iii|5300
340|2000|Gas Gas Txt 2000|800
344|1949|Triumph|10250
346|1975|Solex 3800|450
347|1987|Renault Gta V6|4400
348|1957|Austin A35|1600
350|2003|MG TF 135 Sunstorm|2400
352|2004|MG TF 160|4300
353|2004|Mercedes SLK 350|3250
354|1987|Peugeot 205 GTI|1750
360|1987|Kawasaki GPZ900R|1700
362|2005|Toyota MR2 Roadster VVTI|4200
364|2008|Mini Cooper|1300
366|1966|Land Rover Series 2A|8100
368|2004|BMW R 1150 RT|1700
370|2005|Mercedes SLK 200 Kompressor|1700
374|1972|Rover P6 2000 TC|3250
375|2007|Land Rover Defender 110 Hard Top|11400
377|1962|AJS|2300
378|1953|Ariel 4G|5000
380|2004|Moto Guzzi California Ev 1100|1900
381|2010|Ford Fiesta Zetec S 120|2700
384|1976|Triumph Stag Automatic|9250
385|1952|Triumph Renown|3700
386|1973|Triumph Stag|8200
388|1993|Mercedes 280 E Auto|3100
389|2019|Audi Q7 S Line 45 TDI Quattro|17000
390|1997|Harley-Davidson|6600
392|2004|Suzuki Jimny Jlx|650
396|2001|Land Rover Range Rover 30TH Anniversary A|7900
400|2007|Mercedes SLK 200 Kompressor Auto|2000
402|1995|BMW 318TI Compact Auto|4450
404|1976|Alfa Romeo Alfetta GTV|12000
406|1993|Ford Escort RS Cosworth|39000
408|1999|Mercedes CLK 230|400
410|1989|Ford Escort RS Turbo|16700
413|1934|Rover 10|3100
414|1946|Standard Flying 8|5300
418|1985|Honda 1200 Goldwing|1900
419|1977|Vespa Sprint Veloce 150|2300
422|1983|Ford Fiesta XR2|15600
424|1987|Ford Sierra XR4X4 Turbo|10100
425|2007|Aston Martin DB9 Volante Auto|33500
426|1999|Vauxhall Tigra|2900
427|1999|Vauxhall Astra Envoy 8V Auto|1250
428|1963|Austin Mini|13500
430|1985|Porsche 911 Targa|31000
434|1977|Ford Escort MK2|20000
436|2022|NIU Nqi GT Pro Cargo|500
440|1965|Humber Sceptre MK1|8300
442|1970|Triumph Spitfire|3400
444|2011|Audi TT S Line Tfsi Convertible|4300
448|2004|Porsche 911 Carrera 2 Tiptronic S|20250
450|1936|Morris Eight Two Seater|7750
454|2012|Mazda MX-5 Powershift|12300
456|1985|Volkswagen Beetle|3400
458|1991|Toyota Celica|11750
462|1992|Audi Cabriolet|1600
465|1989|Lancia Delta Hf Integrale 4WD|27000
470|2009|Fiat Ducato 35 130 M-JET LWB|18000
471|2005|BMW F 650 Gs Dakar|1600
472|1965|Triumph 2000|4400
476|2010|BMW Z4 SDRIVE23I|2700
478|1967|Jaguar E Type|47000
480|2015|Peugeot Partner 850 Professional|1400
484|1980|Land Rover 88in 4 Cyl|10100
486|1985|Land Rover 90 SWB|7000
490|1993|Mercedes SL320 Auto|4300
492|1996|Yamaha YZF600 Thundercat|1600
496|2021|Mev Exocet|5200
497|1996|Volkswagen Golf GTI|7000
500|1995|Ldv 200 Series D 2.8T|4000
502|1975|Citroen DS20|9600
504|1986|Kawasaki KH100EX|1600
506|1977|MG B GT|2200
508|1966|Austin A35|7250
510|1979|MG B GT|8300
512|1989|Honda Civic Crx|2600
520|1981|Land Rover Light 4X4 Utility|1500
522|2010|Renault Clio Gordini|4700
524|1956|Ford Zodiac|2800
526|2005|Porsche Boxster 987 S Convertible|8900
528|1979|Garelli KI100|2400
530|1977|Ford Capri II Ghia Auto|4000
532|1970|Austin 6 Cwt Van|2600
536|1967|Mercedes 250SL|42000
540|1964|Triumph TR4|5000
542|1979|Chrysler Sunbeam Rally Car|15000
544|1993|Rover Mini Cabrio|8250
546|1976|BMW R60/6|3200
548|1957|AJS 16MS|800
550|1989|Audi 100 E|3600
552|2012|Land Rover Range Rover Sport Autobiography|2500
554|2024|Mooncool TK1|825
555|1953|Ariel Red Hunter|2200
556|1960|Triumph Thunderbird 6T|3700
560|1984|Volkswagen Beetle|4400
562|1979|Volvo 244 Dl|1700
563|1932|Rolls-Royce 20/25|15500
566|1988|Rolls-Royce Silver Spirit|16100
570|1966|Lambretta LI125 Special|4400
572|1990|Rover Mini Era Turbo|10200
576|1993|Toyota Supra MK4 Turbo Auto|22750
578|1958|MG Magnette|7750
580|2000|Jaguar S-Type|5100
581|1986|Ford Capri Injection|11250
582|1971|MG B|8100
584|1952|Citroen|10100
586|1987|Volvo 480 ES|3000
588|1965|Ariel Leader|2800
590|2019|Jaguar Xf R-Sport D Auto|5700
592|2003|Royal Enfield 350 Bullet|1200
594|1969|Ford Cortina MK2 1600E|14200
595|2008|Bentley Continental Flying Spur A|17250
596|1972|Lancia 2000 Sedan|5000
598|2010|Land Rover Range Rover Vogue TDV8 A|8000
599|2006|Volkswagen Beetle Cabriolet Tiptronic|4600
600|2000|Rover 75 Club Auto|2600
601|1979|Rolls-Royce Silver Shadow|11000
603|1979|Ford Transit Autosleeper Motor Caravan|15000
604|1969|Yamaha YR3|3050
605|1976|Triumph 2500 TC|6500
606|2007|Lexus RX400 H SE CVT|3600
608|1955|Alvis Greylady|6500
610|2009|Land Rover Range Rover Sport HSE TDV8 A|3000
612|2004|Mercedes SL 350 Auto|5100
616|2011|BMW K 1300 S|2300
617|1973|Ford Escort|8100
618|1968|Triumph Tiger 90|1700
619|1967|Triumph Tina T10 Scooter|850
620|1980|Ossa TR77 250 Trials|2200
622|1993|Subaru 284 4WD Pick Up|6000
624|2001|BMW Z3 Roadster Auto|6700
627|2007|Peugeot 206 Look S-A|2200
628|1958|Austin Healey BN6 100/6|31500
629|1981|Austin Morris Mini 95|6100
630|1997|Honda Vfr 750 F|1900
636|1982|Montesa Cota 200|825
638|2010|Land Rover Defender 110 Hcpu TD|9300
642|1987|Citroen 2CV6 Special|7700
644|1933|Vauxhall 12/6 Asy Light 6|7600
646|1991|Volkswagen Golf GTI|14300
650|1956|Ford Zephyr|5400
652|2005|Porsche Boxster S|6500
654|1957|Lambretta LD125|2200
659|1958|Ariel Huntmaster|3300
660|1970|MG B GT|4900
662|1980|Ford Escort RS Custom|20000
665|1992|Mercedes 300SL Auto|8300
666|1973|Ford Capri 1300 L|8900
668|1993|Land Rover Range Rover Vogue TDI|4000
670|1977|Ford Escort L|11500
672|1961|Standard 10 Pick-Up|10000
676|2005|Bentley Continental Flying Spur A|5500
678|1958|Lambretta|2100
686|1953|Fordson|9000
690|1979|MG B GT|11750
692|2012|Ford Transit 125 T280 Trend|1000
694|1959|Austin A55|12500
696|2001|Subaru Impreza WRX|2500
700|1988|Land Rover 90 V8 Sw|22250
701|1978|Leyland Cars Princess 1800|4100
702|1956|BSA M33|1900
703|1978|MG B GT|7200
704|2002|Volkswagen Polo SE|2000
706|1947|MG TC|12500
710|2007|Volvo C30 SE Sport T5 A|4800
712|1978|Datsun 120Y|6750
716|2001|Vauxhall Omega MV6|6100
718|1978|Suzuki GS750|5800
720|2005|Audi RS6 Quattro Auto|11950
724|1995|Mercedes S600 Auto|7750
726|1971|Triumph TR6|1800
728|2003|Piaggio Px 200 E|5500
729|2000|Audi Final Edition Cabriolet|1600
730|1955|Austin Champ|12700
732|1979|Pilgrim Family Tourer|4500
734|1969|Vauxhall Victor|6000
738|1996|Jaguar XJ6 Sport Auto|2800
740|1983|Talbot Sunbeam Lotus|39000
741|1985|Suzuki RG500|14100
742|2002|Jaguar XJ8 3.2|4600
745|2010|Mercedes E350 Sport CDI A|1300
746|1979|Talbot Sunbeam|21500
748|2006|Rolls-Royce Phantom Auto|65000
754|1993|Tvr Chimaera|8250
756|2000|Porsche Boxster S|6600
758|1972|Triumph TR5MX Avenger|4400
763|1986|Yamaha Rd 500LC|16000
764|1959|MG A Twin Cam|24100
766|2003|BMW M3|13600
768|1999|Maserati 3200 GT|8100
770|1979|Ford Cortina MK4 2.3 S|9100
772|2002|Mini Cooper S|1900
776|1974|Opel Manta 1900|15250
778||Armatrac Tractor|20000
780|1971|Alfa Romeo 1750 Spider|15000
782|1998|Mazda MX-3 SE V6|3500
784|1971|Volkswagen Beetle|9500
785|1965|Lambretta SX200 Replica|3100
786|1983|Ac 3000 Me|16500
791|2017|Nissan Navara Tekna Dci|8850
792|1967|Triumph TR4A|10100
794|1967|Jaguar 2.4/240|5000
797|2004|Smart Roadster 80 Auto|3700
800|1954|Morris Minor 1000|2500
804|1981|Daimler Sovereign 4.2 Auto|2500
807|1970|MG B Roadster|6000
808|2001|Ducati 748 Biposto|3900
810|2007|Volkswagen Golf R32|5000
812|1973|Volkswagen 1300 Beetle|4700
814|2022|Toyota Proace Icon|9750
815|2009|Saab 9-3 Vector Sport|1400
820|1999|Ldv 200 Pilot Diesel|5000
822|2002|Vauxhall Corsa 1.4 Automatic|550
824|2012|Smart Fortwo|3900
825|1978|Lancia Beta Hpe|6400
826|1999|BMW Z3 Convertible|4600
830|1971|MG B Roadster|2700
831|1961|BMW Isetta 300|8200
840|1963|Ford Zodiac|4700
842|2005|Mercedes CL500|4300
844|1985|Mercedes 230 Ce Coupe|7200
846|1959|Austin A35|3300
848|1985|Ford Transit 190|3500
849|1959|BSA Road Rocket|2100
850|2004|Citroen C15 Champ 600 D|2600
856|1969|Austin Healey Sprite|5600
858|1985|Jaguar Sovereign 4.2 Auto|5100
862|1991|Audi 80 1.8 SE|3000
864|2003|Land Rover Defender 110 TD5|14250
866|1972|Mercedes 350 SL|7000
868||Montesa 349 Trials Bike|950
872|2009|Land Rover Range Rover Vogue 3.6 V8|4200
873|1995|Jaguar Sovereign|2300
874|1971|Triumph Vitesse MKII|11200
875|1991|Nissan Figaro|2600
876|1979|Morgan 4/4|7150
878|2007|Saab 9-3 Vector Sport 1.8T|800
882|2007|Skoda Fabia Vrs TDI|8400
884|1986|Vauxhall Nova Sr|16400
886|1991|Saab 900 16V Turbo Carlsson|16200
890|2006|Subaru Impreza WRX|12600
891|2004|Mercedes CLK 320 Elegance Auto Cabriolet|2100
892|1977|Honda CT90|1700
894|1970|Morris 1300|2100
898||Montesa 123 Trials Bike|580
899|1972|MG B|5000
900|1997|Mitsubishi|10200`},
{sale:'2026-07',house:'Mathewsons',fees:'sold',name:'July 2026 Classic Vehicles',url:'https://www.mathewsons.co.uk/auction/details/-july-classic-vehicles--memorabilia-auction?au=125',lots:`
3|1969|BSA A75R Rocket 3|7200
7|1928|Ford Model A Phaeton|9000
8|1992|Sebring Sx|10000
10|1976|Moto Guzzi 50cc Cross|2450
12|1947|Willys Jeep|6000
14|1931|Rudge|3000
16|1955|Kerry Capitano|575
18|1962|BSA Dandy|975
20|1998|Ford Escort LX|2000
21|2003|Land Rover Range Rover HSE TD6 Auto|7100
24|1975|Reliant Scimitar GTE|3400
26|2007|Skoda Fabia Vrs TDI|7300
27|1980|MG B|3200
30|1981|Beauford Open Tourer|2900
31|1934|Daimler Db 17/2|3100
32|1969|Triumph TR6|4400
33|2013|Ktm Duke R|2000
34|1973|Peugeot 304|8600
38|1974|Peugeot 304 Cabriolet|6750
40|1995|Jaguar XJ6 3.2 X300|3200
42|1971|Honda CB500 Four|4400
45|1953|MG TD/TF|10250
46|1995|Land Rover Range Rover 2.5 Dt|2600
47|2016|Triumph Bonneville America 865|4300
48|2000|Toyota MR2 Roadster VVTI|3000
50|1972|Rover P6 2000 TC|6100
52|1976|Triumph Stag|9000
53|1970|Wolseley 18/85|2500
54|2010|Audi TT Tfsi|2700
56|1990|Nissan Micra Gs|1000
58|2006|Mazda MX-5|1200
60|1971|MG B|3600
63|2006|Audi RS4 Quattro|31000
64|2020|Ccm Bobber Spitfire|6000
66|1997|Subaru Svx 4WD Auto|4600
70|1966|Humber Sceptre|3000
72|1991|Nissan Figaro|8000
74|1975|Saab 99 L Combi Coupe|10500
75|1966|Triumph Herald 12/50|2800
76|2008|Honda Cb 900 F|3100
77|1997|Aprilia 6.5 Moto|2200
78|1983|Ford Capri Injection|10250
81|1979|Ford Escort RS Custom|29000
82|2006|Mercedes SLK 350 Auto|2800
84|2006|Piaggio Porter 1.3 16V|3700
86|2020|Volkswagen Transporter T32 Highline|28750
88|1991|Honda Crx|5800
90|1968|Fiat 125 Vignale Samantha|19700
91|1964|Sunbeam Alpine|8450
92|1965|Greeves 24 Tfs|2500
93|2001|Suzuki Jimny Jlx|500
96|1992|Peugeot 205 GTI|12300
99|2009|Honda Xl 700 V|2200
100|1956|Ariel 350 Red Hunter|2000
103|1955|BSA B34 Goldstar Clubmans Lookalike|4500
104|1975|Peugeot 304|5300
108|2005|Iveco Eurocargo Horsebox|7300
109|1960|Velocette|4400
110|1961|Norton Navigator|2000
114|2004|Smart Roadster Brabus Auto|3100
117|1962|Velocette Venom|3950
120|1988|Nissan Bluebird Lxd Diesel|9700
124|2005|Saab 9-3 Linear|5400
125|2020|Royal Enfield Interceptor|2600
126|1969|Yamaha YR3|2600
128|1959|NSU Quickly|1200
130|1941|Cadillac|16000
131|2002|Moto Guzzi 750 Nevada|850
132|1977|Yamaha Rd 400D|7500
133|2004|Jaguar XJ6 V6 SE Auto|4400
134|1981|Alfa Romeo Giulietta|4700
138|1977|Triumph Bonneville 750 Silver Jubilee|3500
139|2005|Mini Cooper|4600
140|2001|Bentley Arnage Red Label Auto|10000
142|2006|Volkswagen T-Porter T30 TDI SWB|2500
145|1985|Audi Quattro RHD|70500
146|1994|Land Rover 90 Defender TDI|12100
148|1963|Triumph Herald 1200|800
150|1939|Sunbeam B24S|3600
152|2003|Aston Martin DB7 Vantage Volante Auto|17000
154|1957|BSA|600
156|1990|Rover Mini Racing Flame Checkmate|4000
157|2000|Toyota MR2 Roadster VVTI|20250
158|1976|MG B|2100
164|1964|Austin Mini|600
166|1998|Mercedes C180 Elegance Auto|1900
167|1960|Austin Healey|24500
168|1964|Lambretta Li 150|4400
174|1972|Volkswagen 1303 Super Beetle|9100
176|1928|Ford Phaeton|4300
177|1959|Hillman Minx De-Luxe|6600
180|1971|Morris Minor Van|8000
182|1983|Fiat Uno 55 Super|3400
184|1954|Alvis Grey Lady|18250
185|1987|Renault 4 Gtl|5250
186|1964|Triumph 350|3800
188|1989|Lotus Eclat Excel|1500
190|2007|Renault Megane Privilege Cc Dci|1150
192|1983|Land Rover 88in|12600
194|2001|Citroen Xsara Sx Hdi|1600
195|2002|BMW 330 CI Sport Auto|6250
203|1993|Jaguar Sovereign 4.0 Auto|3000
204|1983|Ford Capri Injection|15600
205|2005|Morgan Plus Four|22500
206|2006|Smart Roadster Auto|4700
209|2003|Ducati Multistrada 1000 S|1600
212|1995|Suzuki Cappuccino|8750
214|1986|Suzuki SJ413|11250
215|1972|Lotus Elan + 2S 130|14500
218|1991|Volkswagen Golf GTI|13000
219|1993|Harley-Davidson 350|2100
220|2008|Morgan 4/4|23300
222|1969|Jaguar E Type Challenger Replica|16000
223|1992|Rover Metro C|2600
224|2005|Audi TT Quattro (250 BHP) Auto|1400
226|1954|Jaguar XK120 Fhc|24000
228|1966|Renault Caravelle|2300
230|1992|Mercedes 190E Auto|5800
231|1958|Matchless 350|2000
232|1928|Morris Cowley|5300
233|1956|Bedford|9000
234|1985|Toyota MR2|500
235|1991|Volkswagen Golf GTI|3200
236|1992|Toyota MR2|720
238|1960|BSA Golden Flash|3450
240|1959|Mercedes 180D|2800
244|1987|Volkswagen Golf GTI|4500
246|1993|Honda CBR900RR|4300
248|1963|Alvis TD21|14000
250|1971|Triumph TR6|5750
252|1970|MG B GT|10100
253|1993|Suzuki|1800
254|2012|Porsche Cayenne V6 D Tiptronic|10000
256|1953|Morris Minor|5250
258|2004|Chrysler Crossfire|1000
260|2011|Mercedes SL 350 Auto|15700
262|2005|Jaguar XJ8 V8 Sport Auto|7100
266|2004|Jaguar S-Type V8 R Auto|5000
269|1980|Honda CB750|1200
270|1960|Vauxhall Cresta|6200
272|2006|Mitsubishi Pajero Mini SWB Auto|4400
274|1958|Standard Vanguard|9900
276|1990|Bedford Rascal|7500
280|1992|Isuzu Bighorn|1800
284|2006|Toyota RAV4 XT-R D-4D|500
288|2000|Honda S2000|7000
291|1991|Volkswagen Golf GTI|7500
292|2011|Land Rover Defender 110 County TD|15250
295|2005|Suzuki An 400|1050
296|2006|Audi A4 Fsi Quattro|3000
300|1957|Austin A35|1500
301||Yamaha Yz 125|1350
302|1954|Vauxhall Velox|5200
303|2010|Aston Martin Vantage V8 Auto|28500
304|1975|Reliant Scimitar GTE|2500
305|2015|Abarth 500|5500
308|1974|Honda Xl 250K1|2500
310|1975|Triumph Spitfire|2900
316|1986|Volkswagen Passat GL5|5100
317|1992|Vauxhall Nova Gsi|17900
318|2002|Land Rover Defender 130 TD5|18500
319|1957|Gilera GT Militare|2000
320|1997|Peugeot 306 GTI 6|8800
322|1965|Rover 3 Litre|3750
323|2004|Jaguar XK8 Coupe Auto|4000
325|1959|Ford Zodiac|16600
326|1991|Peugeot 205 GTI|10250
328|1990|BMW 325I Cabriolet Auto|14100
330|2011|Peugeot Boxer Motorhome|23500
332|2001|Volkswagen Beetle|3000
334|1958|Singer Gazelle|2500
336|2005|Audi TT Quattro (250 BHP) Auto|3300
338|1950|Wolseley 4/50|3800
342|2004|MG TF|2700
344|1976|Rover 3500 Auto|3100
348|1972|MG Midget|6500
350|1970|Lancia Fulvia|15250
352|2006|BMW Z4 SI Sport Auto|7000
354|2002|MG TF|1800
355|2019|BMW R 1250 RT Police|4300
360|1959|Land Rover Series 2 109|7000
362|1967|Triumph Vitesse|6400
364|2016|Suzuki Vitara SZ5 Allgrip|5200
368|1959|Matchless 650 Twin|1900
370|1966|Honda C110|1300
372|2006|Audi TT Fsi|3100
374|2002|MG ZT+ Auto|3700
376|1965|Vauxhall Viva Deluxe|2700
377|1981|Suzuki TS250ER|2650
378|1953|Austin A40|2300
380|2020|Volkswagen Crafter CR35 Trendline TD|19000
382|1970|Morris Minor Traveller|10100
383|1971|Morris Minor|5200
384|1969|Morris Mini Cooper|11700
388|1944|Morris Y Type|4600
390|1985|Porsche 924|7000
392|1997|Rover Mini Cooper|8000
394|1984|Opel Monza Gse|4400
395|1981|Ford Fiesta Supersport|17000
396|1974|Lotus Europa Twin-Cam|20250
398|1972|Rover 3500|12000
400|1935|Austin Light 12/4 Ascot|7100
404|1998|Mercedes CL420 Auto|6100
406|1956|Land Rover Series 1|14750
408|1966|Ford Cortina|925
410|2003|Citroen Berlingo Multispace Forte|2500
412|1930|Chevrolet Phaeton|7300
415|1982|Honda CB250|900
416|1968|Ford Corsair|3000
418|2005|Yamaha FZ6 Fazer|2200
420|1996|Fiat Cinquecento Sx|1000
422|1969|Ford Cortina De Luxe|4500
423|1995|BMW R1100RS|600
424|1999|Saab 9-3 SE Turbo|1200
426|1950|Velocette LE|1300
430|2000|Ford Cougar V6|1600
431|1955|Excelsior Consort|1000
432|1999|Jaguar Xkr Auto|4250
434|1975|MG B GT|5100
436|2008|BMW 330I M Sport|8700
437|1993|Ducati 900 SS|3100
438|1998|Rover Mini|6000
440|1984|Land Rover 90|19000
442|2008|Mercedes CLS 320 CDI Auto|2500
444|1978|Datsun 120Y Auto|3600
446|1999|Audi 80 Cabriolet Final Edition|7600
448|1960|Massey Ferguson 35|3600
449|2004|Mercedes CLK 240 Avantgarde|2400
450|1997|Rover Mini Cooper|1600
451|2022|NIU Nqi GT Pro Cargo|600
454|1967|Triumph TR4A|11900
458|1993|Morgan 4/4|13000
459|1990|Yamaha Bop|500
460|1969|Morris Minor 1000|4000
461|1989|Honda 750|1056
466||Nick Green Ta Kit Car|600
467|1978|Triumph Bonneville|2550
468|1999|BMW 323 CI SE Auto|1200
469|2009|Ktm 990 Supermoto T|2300
470|1979|MG B|4500
472|2014|Morgan 3 Wheeler|18000
474|2003|Mercedes SLK 230 Kompressor Auto|3000
475|2016|Royal Enfield Bullet Electra|1500
476|2006|Mercedes SLK 55 AMG Auto|9100
477|1958|Lambretta Ld 125 MK3|2700
480|1993|Rover Mini Mayfair Auto|5200
482|1976|Opel Manta 1900|5600
484|1972|MG B GT|10200
488|1990|Bentley Turbo R|6600
490|1974|Ford Escort RS 2000|72000
492|1972|MG Midget|10000
494|1968|Lotus Cortina|19000
495|1995|Audi Coupe 16V|2450
496|1993|Jaguar XJ-S Convertible Auto|8100
498|1980|MG Midget 1500|2150
499|1974|Ford Escort Mexico|35500
501|1964|BSA B40|2600
502|1972|MG Midget|3200
505|2009|Abarth 500|2350
506|1966|Fiat 500 D|5500
511||Norman Nippy|300
512|1980|Suzuki Gsx 250E|900
514|2002|Mazda MX-5 Sport|1900
518|2001|Citroen|450
519|1979|MG B GT|2500
520|1994|Hutson TF1700|10750
521|2010|Land Rover Discovery Xs TDV6 Auto|4200
522|1971|MG Midget|5250
524|2008|Vauxhall Astra Vxr Nurburgring|2400
528|2009|Alpina|5800
530|1990|Alfa Romeo Spider|6900
533|1974|MG B|2800
536|1983|Volkswagen Golf GTI|11000
538|1973|MG B|5750
540|1970|Morris Minor|11200
542|1970|Morris Minor Pickup|10700
546|1976|MG Midget 1500|4100
548|1984|Ford Escort L|1900
552|2006|Jaguar XJ Executive Tdvi Auto|1600
553|1983|Moto Guzzi SP1000 Spada|1700
554|2000|Porsche Boxster S|3500
556|2015|Honda Civic I-Vtec Sr|8950
560|2003|Porsche Boxster S|9400
562|1951|Studebaker|4400
563|1995|Harley-Davidson Dyna Super Glide|5200
564|1964|Ford Anglia|15000
566|1977|Lotus Elite 503|3500
573|1968|BSA B21|1200
576|1989|Nissan Bluebird Gsx I|4400
577|2011|Beauford|8700
582|1975|Rolls-Royce Silver Shadow|8650
584|1970|Morris|13650
587|1997|Alfa Romeo Spider T Spark 16V|1200
588|1980|Honda|1150
589|2006|Mercedes CLK200 K Avantgarde Auto|1900
590|1978|MG B GT|3600
592|1974|Jaguar XJ 4.2|10100
594|1984|Mercedes 280 Te Auto|18400
597|2002|Honda Civic Type-R|3100
599|2011|Renault Twingo Renaultsport Cup|2200
600|2002|Toyota MR2 Roadster VVTI|3900
601|1982|Lancia Beta Montecarlo|5600
602|1950|Standard Vanguard Beetleback|6500
604|2017|Maserati Ghibli DV6 Auto|7750
605||Comet Grasstrack|900
606|1993|Rover Mini Italian Job|6000
610|2007|Mercedes CL63 AMG Auto|19000
612|1995|Renault 19 Executive 16V|1600
613|1951|Triumph|1850
618|2021|Ford Transit Custom 320 Leader|7350
620|1985|Ford Orion Ghia Auto|3000
622|1985|Ford Fiesta XR2|6200
623|1997|Rover 114 Sli Auto|1700
624|1965|Ford Mustang|17200
628|2010|Land Rover Range Rover Vogue SE TDV8 A|5000
633|1994|Rover Mini 35|4100
636|1990|Volkswagen Golf Clipper Cabrio|2900
637|1983|Honda VF400FD|3700
640|1991|Mercedes 420 SE Auto|10100
642|1953|Ford Popular|2500
644|1998|Kawasaki KL250|2100
646|1992|Volvo 940 SE Turbo|2450
647|1974|MG B GT V8|12700
648|1997|Marcos Mantara 2.0 Gts Turbo|10000
650|1950|Ford Truck|3000
652|1985|BMW 735 I SE Auto|10000
656|2006|Mini Cooper S Convertible|6200
660|1936|Austin 10 Sherbourne|6550
664|2008|Mini Cooper S|6600
665|2000|Suzuki|1600
669|2010|Land Rover Range Rover Sport SE TDV6 A|2600
670|2000|Volvo V70 Classic Auto|4700
672|1936|Morris|3300
678|1961|BSA|8400
680|2005|Lexus SC430 Auto|4800
682|2004|Ford Fiesta LX|1200
684|2010|Chevrolet Spark Lt|1200
686|2005|Alfa Romeo GTV JTS Lusso|1600
687|1955|Royal Enfield Bullet|2900
688|1989|Toyota MR2|9300
690|2012|Honda Civic I-Dtec ES|2000
692|1990|Ford Transit|17500
694|1964|Triumph 2000|6600
695|1968|Daimler V8 250|9000
698|1946|Austin 10 GS1|1600
700|1998|BMW Z3|2900
702|1932|MG Midget|10600
704|2005|Mini Cooper S|2925
705|1972|Honda Cb 500-4|1700
706|1974|Lotus Elan Plus 2 130S|15100
710|2000|Peugeot 306 LX|500
712|2007|Land Rover Range Rover Vogue SE A|4100
716|2002|Saab 9-5 Aero Auto Estate|6700
718|1978|Honda 400 Four|3100
720|1969|Land Rover|3100
722|1988|Land Rover 88in 4 Cyl|7650
724|1983|BMW 528I|10500
725|1986|Porsche 911 Carrera Wide Body|26500
726|1989|Ford Escort RS Turbo|26700
728|2012|Mercedes SLK250 AMG Sport CDI|15750
730|1971|Land Rover|9000
733|1991|Rover Mini Lamm Cabriolet|9000
734|1996|Asquith|8800
736|2008|Beauford|4000
740|1966|Austin Healey 3000 MK3|31500
741|1990|Kawasaki En 500 Vulcan|1200
742|1938|Austin 8 Tourer|5500
743|1975|BMW 1602|10000
744|1995|Rover Mini Mayfair|7000
748|1969|Volkswagen Bay Campervan|10000
750|2003|Lexus SC430 Auto|4600
754|2006|Jaguar XK Auto|8000
758|2001|Suzuki Gsx R600|2600
759|1995|Suzuki Supercarry|6000
760|1952|Daimler|3200
761|2007|Jaguar XK Auto|7600
763|2008|Mazda MX-5|1000
769|1972|MG B|5000
771|2003|Volkswagen Beetle|5800
772|2003|Bentley Arnage R Auto|11300
773|2001|Maserati 3200 GT Auto|3700
774|1979|MG B GT|12400
776|1938|Chrysler Coupe|20000
778|1996|Rover 114 Cabrio|1800
780|1998|Saab 9-3 SE Auto|1350
786|1998|Subaru Impreza|4700
789|2008|BMW 635D Sport Auto|2200
790|1968|Morris|1900
792|1979|Austin Morris Mini 1275 GT|13000
793|1956|MG Magnette|8000
794|1978|MG B|4300
796|2003|Audi TT Quattro (180 BHP)|3100
797|1990|Vauxhall Astra GTE Convertible|8700
800|2005|Ford Mondeo ST220|6500
802|2000|Saab 9-3 SE Turbo|6400
807|1987|Austin Maestro City|3600
809|1986|Ford Fiesta Ghia|2600
810|1987|Volkswagen|3200
815|2005|Audi A2 Special Edition|1800
816|1955|Morris Minor|6200
817|2002|Volkswagen Passat SE TDI Auto|3700
818|1957|Ford Popular|6500
820|2007|Land Rover Discovery TDV6 Xs|2100
822|1983|Cadillac Deville|5200
824|2005|Ford Fiesta Zetec Climate|5750
829|1979|Opel Manta Sr Auto|5600
830|2008|Mercedes ML420 Sport CDI A|2500
831|1980|Honda CB250 Custom Cafe Racer|1950
832|2022|NIU Nqi GT Pro Cargo|800
834|1994|Jaguar XJ-S 4.0 Auto|4800
835|2001|Smart Pulse Auto|3500
836|1972|Saab 96 V4|2500
838|2006|Saab 9-3 Aero V6 S-A|1800
840|1986|Lotus Excel SE|2100
842|2008|Mercedes E280 CDI Classic Auto|7100
844|1991|Lotus Eclat Excel|4500
846|2009|Honda S2000|16100
849|1968|Citroen|18500
850|2007|Mercedes S320 CDI L Auto|5250
853|1980|Triumph Bonneville T140|3500
854|1965|MG B|8000
855|1998|Mercedes SL 280 Auto|4600
856|1966|Vanden Plas 1100 Princess|2500
857|1982|Yamaha Rd 125|3700
858|2005|Land Rover Range Rover Sport V8 SC|3700
862|2007|Ford Focus CC-3|1500
866|1973|Triumph GT6|8800
868|1997|Honda Vfr 750 F|2100
870|1972|MG Roadster|18000
871|1980|Suzuki GT125|3200
873|1997|Mercedes C180 Esprit Auto|2400
874|2001|Volkswagen Golf V5|2000
876|2006|Land Rover Defender 90 TD5|10500
877|1978|Triumph Spitfire 1500|2600
878|1995|Triumph|1300
881|2001|Mercedes E280 Elegance A|5100
882|2002|Land Rover Defender 110 County TD5|3200
884|1982|Ford Cortina|8250
885|1977|Honda CB200|2100
887|1972|Volkswagen Gp Buggy|3300
892|1989|Vauxhall Astra GTE|7600
894|1962|Morris Minor 1000|1200
896|1982|Porsche 944|4800
897|2007|Volvo XC70 SE Lux A|3300
898|1967|BSA Thunderbolt|2600
899|1973|Rover 3500 S|7750
900|2007|Land Rover|2000`},
{sale:'2026-06b',house:'Mathewsons',fees:'sold',name:'June 2026 Classic Vehicles',url:'https://www.mathewsons.co.uk/auction/details/-june-classic-vehicles--memorabilia-auction?au=124',lots:`
1|1973|Ford Capri 1600 GT|10250
7|1995|Land Rover Range Rover 2.5 Dt|1200
8|2000|Lexus IS200 SE|1400
10|1999|Yamaha R6|1500
12|1948|Morris|4200
14|2018|Skoda Fabia Colour Edition|3600
18|2005|Toyota Celica Vvtl-I GT|4500
20|1991|Volvo 240|5600
24|1989|Yamaha Fsm|2600
26|1982|Mercedes 380 SL Auto|6750
28|1981|Renault 4TL|2800
30|1989|Jaguar XJ-S Convertible Auto|8800
31|2003|Mazda MX-5 1.8I|2450
32|2005|Mercedes CLK 240 Avantgarde|2100
34|1999|Land Rover Discovery TDI|4500
36|1972|Ford|13100
38|1935|Austin Seven|4600
39|1978|Bultaco 250 Sherpa|2100
40|1964|Thames|10050
42|2005|Volkswagen T-Sporter T30 130 TDI LWB|6250
44|1992|BMW|1600
45|1957|Daf Truck|1700
46|1966|Sunbeam Alpine|8500
48|1957|MG Roadster|10000
50|1982|Honda|3000
54|1952|David Brown Tractor|2700
56|2012|Land Rover Discovery Xs SDV6 Auto|6000
57|1968|Daimler V8 250|6000
58|2004|BMW Z4 2.2I SE|1600
60|1980|MG Midget 1500|4400
63|1996|BMW M3 Coupe|10100
64|2006|Lexus SC 430 Auto|6100
66|1990|BMW 320I SE|5100
68|1974|Land Rover|3600
70|2003|Land Rover Defender 90 TD5 County|13800
72|1975|Ford Granada Ghia Coupe Auto|6200
73|1976|Honda CB400 Four|3700
74|2011|Audi A5 S Line TDI|2850
77|2001|Harley-Davidson Flhtcui|4300
78|1991|Yamaha|3400
81|2006|Saab 9-3 Vector|1500
82|2010|Land Rover Range Rover Sport HSE TDV6 A|7100
84|2007|Volkswagen Golf GTI Edition 30|5000
85|2007|Alfa Romeo GT Blackline JTS|1200
86|2002|Mercedes CL500 Auto|4800
88|2003|Renault Avantime Dynamique|2600
89|1953|AJS|2500
90|1959|Bedford|6800
91|2002|Kawasaki VN1500|3000
92|2005|MG TF Spark 135|5700
93|1996|Yamaha Thunderace 1000|2350
95|1998|Mitsubishi Shogun GLS TD|8000
96|2009|BMW 120I SE|1400
98|1986|Yamaha YX600 Radian|950
101|1996|Mercedes SL280 Auto|4700
104|1979|Honda CB400N|1750
106|1980|MG Midget 1500|2600
108|1989|Alfa Romeo|3000
110|1955|Sunbeam Talbot|3300
116|1966|Land Rover 88in 4 Cyl|5700
117|1977|Leyland Cars Mini 1275 GT|7100
118|2005|Audi TT Quattro (250 BHP) Auto|2500
120|1979|Mz TS 250|1400
122|1953|BSA Golden Flash A10|2700
123|1998|BMW Z3|3400
126|1952|Ferguson TEF20|2800
128|2002|BMW 530I SE|900
129|2017|Volkswagen Crafter CR35 TDI|19150
136|2009|BMW Z4 SDRIVE30I|19000
138|2004|Renault Vel Satis Initiale V6 Dci|800
139|1975|Austin Gtm|2900
140|1953|Jowett|3100
142|1976|Triumph Dolomite Sprint|20100
144|1976|Toyota Corolla|2500
146|2005|Volvo C70 T GT Auto|2100
147|1998|Jaguar XJ Sport V8 Auto|1000
150|1994|Honda Ntv|1550
154|1981|Honda|2100
156|2007|Yamaha DT125R Sm|2650
158|2009|Volkswagen Golf SE TDI|2200
162|2004|Jaguar S-Type V6 SE Auto|1800
164|1981|Honda C70|1150
166|1992|Tvr Griffith|8000
167|1971|Triumph Herald 13/60|1200
168|1974|Volkswagen|6500
170|1958|Buick Special|13900
172|1987|Land Rover 90 Diesel|2900
176|2003|Mercedes CLK 240 Avantgarde|6250
178|1974|Ford Escort RS 2000|30000
180|2003|BMW 318 CI|2200
185|1974|Volkswagen T2 Camper|2200
186|1996|Yamaha XT225 Serow Trail Bike|1400
187|2018|Kia Picanto 2|5400
190|1988|Tvr 350i|10700
192|2009|Toyota Aygo Rally Car|2500
193|1987|Ford Escort RS Turbo|4900
194|1939|Packard Coupe|9450
196|1959|BSA Road Rocket|4100
200|2004|Volkswagen Transporter T28 85 TDI|7500
202|1990|Honda VFR400R NC30|3300
204|2000|Rover Mini Cooper|5200
205|2002|Subaru Impreza WRX Sti Prodrive|10250
206|2004|Rover 25 SI|1100
207|1997|Toyota Hilux Surf Ssrx|2750
208|2006|Lexus|4900
210|1999|Ford Mondeo Zetec|950
218|2012|Volkswagen Golf GTI Edition 35|7100
220|2003|Alfa Romeo 156 V6 24V Gta|5000
222|1971|Jaguar Xjs|12800
223|1978|Suzuki GT250X7|6800
224|1982|Puch Pedal And Pop|460
225|1997|Jaguar XK8 Convertible Auto|4600
226|1995|Jaguar Xjr Auto|6000
229|1972|Land Rover 109in 4 Cyl|6700
230|1992|BMW 318 I Convertible|2500
231|1983|Ford Fiesta XR2|20750
232|1966|Sunbeam Tiger|14250
233|1963|Jaguar MK 2 3.8 Manual Overdrive|12250
234|2007|Ford Focus ST-2|5800
236|2015|Mercedes SLK200 AMG Sport|5300
239|1952|Riley|8250
240|1995|Morgan 4/4|13500
242|2006|Mazda MX-5 Sport|3600
244|1988|Rolls-Royce Silver Spirit|3800
246|1935|Austin 12/4 Ascot|6800
247|1997|Suzuki RC80|1150
249|1987|Austin Mini 1000 City E|2500
250|1958|Vauxhall Cresta|17000
255|1972|MG B GT|4200
256|1966|Jaguar E Type|29500
260|1994|Renault 5 Campus Prima|2500
262|1960|BSA C15|1400
264|1952|MG TD/TF|1000
266|1987|Land Rover 90 Diesel|16000
268|1966|Porsche|26750
270|1972|Wolseley 1300|2100
274|1979|MG Midget 1500|3500
280|1951|Austin Morris|9100
282|1978|Morris|17250
284|1996|Alfa Romeo 145 Cloverleaf|2100
290|1912|Lorraine Dietrich Slf Torpedo Spyder|10000
292|1923|Wolseley|6750
294|1957|Standard 8|2000
296|1957|Ford Thunderbird|20300
297|2006|Porsche Cayman S Tiptronic S|4500
300|1964|Lambretta|3200
301|1979|Suzuki GS850GN|2900
302|2000|Alfa Romeo Spider Lusso T-Spark 16V|1200
304|1972|Jaguar XJ6|3550
306|1991|Rover Mini Neon|2000
308|1960|Triumph 3TA|2850
312|1968|Triumph Herald 13/60|6950
313|1972|Alfa Romeo 2000 GT Veloce|21300
314|2000|Volkswagen Golf V6 4MOTION|3100
316|1955|BSA C12|2000
318|2001|Land Rover Defender 110 TD5|6250
319|1998|Rover 620 Gsi|1450
320|2010|Jinling JLA-21E|1100
321|1942|Willys Jeep|25600
323|1991|Yamaha XT600|2300
324|1980|Austin Morris Mini 95|4600
326|1954|Aec Mammoth Major|6800
328|2021|Garelli Ciclone Passion|750
330|1990|Volvo 340 GL Auto|3000
331|1985|Alfa Romeo Giulietta RS|6500
332|1919|Ford|7600
333|2008|Westfield Seiw Sports 2000|9000
334|1935|Morris 8|6650
336|1967|Triumph Spitfire MK3|4400
338|2012|BMW R 1200 Gs Tu|5250
340|1967|BSA Bantam|1200
342|1952|Chevrolet GMC|6200
344|1976|Chevrolet Corvette Stingray|8500
348|1955|Ford Zodiac|9000
350|1936|Jaguar SS|15000
351|1955|Sunbeam Talbot|4250
352|2007|Harley-Davidson Fxdc Super Glide Custom|5000
354|1961|Bianchi Tonale|2200
358|1997|Kawasaki Er 500|850
360|1958|Triumph T100|3400
361|1960|Ford Zodiac|13750
368|1968|BSA Bantam|1100
370|1950|Ferguson Tractor|2000
372|2007|Ford Focus ST-2|5600
374|1963|Sunbeam Alpine Series 3|4650
376|1973|Honda Cb 500|1600
378|2004|Bentley Continental GT Auto|15250
380|1969|Honda Cd 175|1250
382|1961|Cotton Trial Bike|600
384|1986|Suzuki SJ413 Vx|4100
385|2003|Mercedes SLK 230 Kompressor Auto|500
386|1989|Saab 900 T16 Convertible A|4100
387|1991|Kawasaki Zephyr ZR750|2800
388|2004|Land Rover Discovery Pursuit TD5|1300
390|1985|Ford Granada Ghia X Auto|10050
392|1975|Suzuki RE5|4300
394|2009|Porsche Panamera S|14000
396|1962|Francis Barnett|400
399|2010|Renault Megane Renaultsport Cup|4700
400|2019|Mondial Hps 125|1300
402|1957|BSA B31|2000
404|2005|BMW 645 CI Auto|4800
406|1962|Velocette Venom|1900
410|1987|Ford Fiesta XR2|9000
416|1971|BSA B50|1600
418|1959|BSA Bantam|1750
422|1967|MG B GT|3600
424|1973|Massey Ferguson 135 Tractor|8000
428|2005|Suzuki Gsx R750|7250
430|1978|Mercedes 350 SL Auto|13500
432|2001|Mercedes SLK32 AMG|7600
434|2001|BMW Z3 Roadster|2200
442|1999|Jaguar XK8 Convertible Auto|5000
445|2000|Land Rover Range Rover Vogue Auto|2000
448|2016|Ford Focus RS|28000
452|1989|Daimler 3.6|4200
456|2002|BMW 530 I Sport Edition Auto|5900
458|2000|Bentley Arnage Red Label Auto|11000
462|1980|BMW R65 With Sidecar|2300
466|1985|Suzuki|6000
472|1994|Audi Cabriolet|2600
474|1996|Mercedes 814|2500
476||Kubota B7100 D Tractor|4100
477|2006|Honda Nt 700 Va|2000
484|2012|Land Rover Range Rover Sport HSE Sdv|4600
486|1970|Ford Corsair De Luxe|3500
490|1960|Morgan Plus 4 Coupe|8250
492|1939|Lancia Aprilia|9500
494|2020|Jaguar E-Pace R-Dynamic D|7000
498|2004|Jaguar S-Type Diesel|1300
503|1977|Honda Monkey Bike|2300
504||Yamaha TY80|900
508|1983|Austin Morris Mini 95L|10050
510|2001|Kawasaki ZX900|2500
512|1987|Fiat X1/9 Vs|6700
516|1973|Norton Commando 750|3000
517|2013|Land Rover 110 Defender TDI|20000
518|1967|Triumph Spitfire|5200
520|1956|Berkeley Sa 328|4700
523|1977|Suzuki GT 500|2600
524|1996|Ducati|3150
526|1988|Locost Seven|3500
528|2018|Abarth 595|7800
530|1978|MG B|5300
534|2005|Honda Cb 1300|2600
536|1986|Ford Capri Laser|9000
540|1968|Rover 3.5 Litre Auto|10250
542|1968|Lambretta SX150|4000
544|1986|BMW M535I|3300
546|1965|Lambretta Li150|1900
547|1950|Vauxhall Wyvern|4600
548|1966|Triumph TR4A|13000
550|1985|Dodge Ram Rv Van|3300
552|2007|Mercedes CLK280 Sport Auto|1400
554|1983|Morgan 4/4|7150
558|2004|Aston Martin DB9 Auto|16250
560|2022|Mutt Mongrel 125|800
564|1967|Greeves 360 MX|2500
566|1987|Midas Gold|3800
567|2006|Jaguar XJ6 2.7 Tdvi|5100
568|1975|Ford Granada Ghia|13000
570|1959|Lambretta Li150|3400
572|1988|Ford Sierra Sapphire L Diesel|2500
574|2011|Mercedes B160 Sport|1500
578|1967|MG B GT|2900
580|2000|Peugeot 206 GTI|1900
586|2005|Mini Cooper S Auto|2100
587|1988|Jaguar XJ-S Convertible Auto|5400
588|2011|BMW 318D Exclusive Edition|2900
591|2003|Saab 9-3 SE Turbo Convertible|2000
592|2007|Saab 9-3 Vector|2500
593|1969|Ford Corsair 3000|5200
594|1976|Piaggio Ape|3700
595|1991|Volkswagen Golf GTI|4100
596|2002|Mercedes C320 Elegance Auto|1900
598|1987|Citroen Cx 22RS Safari|3400
600|1988|Ford Orion L|3700
601|1973|Volkswagen Karmann Ghia|12500
602|1968|MG B|5000
604|1955|Austin A30|6900
607|1980|Triumph TR7 V8|12800
608|1989|Jaguar XJ-S Convertible Auto|3200
610|2022|NIU Nqi GT Pro Cargo|440
612|2022|NIU Nqi GT Pro Cargo|520
614|1987|Honda PXR50|700
616|1968|Ford Cortina MK2 1600E|1250
618|1955|Ferguson Tef 20|4000
620|1976|Alfa Romeo GT Junior 1.6|15750
621|2004|Honda Civic VTEC SE Auto|1400
622|1961|Rover P4 80|2900
624|2006|Citroen Relay 1500 TD Hdi SWB|4000
632|2002|Fiat Seicento Sporting|2200
634|1992|Saab 900 I 16V Auto|3400
636|1994|Rover Maestro Clubman D|4000
637|1969|MG C GT|11750
640|2006|Land Rover Freelander HSE TD A|2600
646|1990|Ford Sierra Sapphire Cosworth|17250
647|1982|Triumph Acclaim Hls Trio Auto|5700
650|1997|BMW Z3 Auto|1600
652|2009|Abarth Grande Punto|3800
653|2006|Ford Focus ST-3|2850
656|1966|Triumph TR6 Trophy|3000
658|1999|Harley-Davidson Flhrci Road King|2800
660|1995|Toyota Supra|15100
662|1992|Rover Maestro Clubman|4000
664|1962|Morris Minor|2450
667|1988|Volkswagen Golf Cabrio GTI|3900
670|2007|Vauxhall Tigra Exclusiv|1900
672|2004|BMW 330CI SE|2100
674|1994|MG RV8|14500
678|1986|Audi Coupe Quattro|7900
680|2006|Subaru Outback S|1600
682|1960|Greeves Silverstone|1400
684|2002|Honda Vfr 800 F|1700
690|1955|Sunbeam|3500
692|1931|Hillman Wizard|15500
694|1990|Peugeot 205 GTI|9250
696|2006|Toyota Celica Vvtl-I GT|5600
698|2017|Ford Ecosport Zetec Turbo|1900
700|1997|Ducati 750 SS|2500
702|2002|MG TF|2200
704|1973|Triumph T140V|2200
706|2000|Land Rover Discovery TD5 ES Auto|5300
708|1981|Citroen Cx Athena|5500
709|1970|Vanden Plas 1300 Princess|6100
714|1979|BMW R45|1600
715|1963|Lambretta|4300
718|1992|Mazda MX-5|4700
722|2010|Harley-Davidson Xl 1200 N Nightster|3200
724|1996|Ford Fiesta Encore|1400
726|2008|Land Rover Range Rover Sport HSE TDV8 A|3100
729|1991|Citroen Ax GT|8800
734|1996|BMW 750I Auto|10500
736|1962|Volkswagen|17050
738|2004|Bentley Continental GT Auto|9500
739|1967|Jaguar 2.4/240|9300
740|2011|Toyota Landcruiser V8 D-4D A|45250
742||Cooper 500 Racing Car|10000
745|2007|Jaguar S-Type SE TD Auto|7100
748|2000|Jaguar S-Type V6|1300
750|1965|Lambretta|2800
754|2007|Triumph Bonneville|3000
756|1984|Honda Prelude Gxl|4200
762|1992|Nissan|10700
764|1974|Rolls-Royce|8700
766|1973|Austin Mini Clubman Estate|2450
770|1986|Volkswagen Transporter|2400
776|1972|Triumph Stag|9500
778|1976|Suzuki|2100
782|1947|Indian Chief|16250
784|1947|AJS 16M|2500
786|1968|Morris Minor Traveller|11900
789|1957|Morris Minor|4500
794|1999|Mercedes SLK 230 Kompressor Auto|2500
796|1982|Mercedes 500 SL Auto|7000
800|1946|Harley-Davidson|16000
802|1991|Mercedes 190E Auto|2800
804|1976|Honda|3400
806|1965|Honda C200|1950
808|1975|MG B|1100
810|1963|Ford Anglia|4000
812|1972|Honda CB250|600
814|1974|Ford Capri 3000 GT|19750
816|2005|Mercedes SL500 Auto|4600
817|2005|Morgan|21750
818|1996|Volkswagen Golf VR6|6500
820|1970|Honda|710
822|1980|Vauxhall Carlton Auto|4100
825|1980|Laverda|2800
830|1995|Volkswagen T4 Transporter Campervan|14500
832|1961|MG A|13600
834|2013|Mercedes E250 Sport CDI A|4000
835|2003|Jaguar S-Type V6 SE Auto|2000
836|1969|Austin 1800 S|9500
837|1946|Morris|3400
840|1966|Morris Minor 1000|5200
842|1963|NSU|600
844|2006|Honda Fmx 650|2000
845|1960|MG A|17500
846|2002|Volkswagen Transporter TDI SWB|2800
848|1970|MG Midget|3500
852|1973|MG B GT|3550
853|1990|Porsche 911 Carrera 2 Cabrio A|28750
855|2010|Volkswagen Phaeton 4MOTION TDI|9250
858|1951|Humber Autocycle|440
859|1995|Toyota Granvia|4900
860|2000|Yamaha|3100
864|1956|Mv Agusta|2900
865|1960|Lambretta|3000
866|1973|Citroen Fourgonette|5500
867|1970|Ford Escort|12000
870|2009|Bentley Continental Flying Spur Speed A|16000
871|1978|Honda CB50|1200
874|1997|BMW Z3 Auto|5400
876|1967|Vauxhall Viva Deluxe|4700
880|1956|Nuffield Universal D4 Tractor|850
882|2007|Peugeot 307 Sport Hdi Cc|3000
883|2021|Royal Enfield Continental GT 650|2800
884|1964|Triumph TR4|13000
886|2004|Ford Fiesta LX|1500
888|2004|Bentley Continental GT Auto|12900
890|2005|Audi A4 S Line Quattro|3100
892|1999|Dodge|15000
893|2001|Peugeot 306 Meridian|1500
894|1964|Lambretta|2700
899|1983|Ak Ac Cobra Replica|20000`},
{sale:'2026-05b',house:'Mathewsons',fees:'sold',name:'May 2026 Classic Vehicles',url:'https://www.mathewsons.co.uk/auction/details/-may-classic-vehicles--memorabilia-auction?au=121',lots:`
1|1973|Ford Escort 1300 L|23800
4|1995|Toyota Granvia|5800
6|1987|Ford Escort RS Turbo|27500
7|1972|Triumph Dolomite|550
8|2006|Ford Fiesta Zetec Climate|825
10|1981|Yamaha RD250|5000
12|2007|Mercedes SLK 200 Kompressor Auto|9200
14|2001|Morgan 4/4|13600
16|1993|Rover Maestro Clubman|6500
18|1997|BMW Z3|2500
28|1972|Vauxhall Firenza Rally Car|26000
34|1964|Fiat 600 D|7600
36|1988|Kawasaki ZX750|1500
38|1958|Austin A35|5200
40|1947|Triumph Roadster|25250
41|1957|Mv Agusta 175 Sport|1700
42|1952|Morris Cowley|16250
45|2004|Ford Mondeo ST220|850
48|2002|Porsche Boxster|6250
50|1951|Bedford Dropside Lorry|6000
52|1972|Volkswagen Beetle|14200
53|1980|Austin Morris Mini 95 Ice Cream Van|18200
54|1967|Austin Healey|3600
56|1992|Ford Fiesta LX|5400
57|1999|Rover 200 Brm|4600
58|2018|Sym Fiddle Iii 200|900
59|1977|Volvo F89 Lorry|18500
60|1966|Austin Mini Cooper|14000
61|2014|Gardner Douglas 427|26000
64|1995|Jaguar XJ6|4000
66|2013|Daf Lf Truck|6000
68|1980|Porsche 924|1500
70|2002|Harley-Davidson Xlh 883|3300
73|2011|Jeep Wrangler 70TH Anniversary|14250
78|1949|Harley-Davidson|11500
84|1972|Volkswagen Beach Buggy|8800
87|1989|Nissan 300ZX|1500
89||Standard Based Roadster|750
90|1962|Willys Jeep M201|10300
91|1999|Subaru Impreza Turbo 2000 AWD|8000
92|1976|Triumph 1500 TC|8600
98|1955|Morris Minor Convertible|6100
100|1958|Ariel Export Sports|2800
102|1951|Morris Fv|500
104|1937|MG Ta|10000
106|1968|Austin 3 Litre|1900
107|1994|Ford Escort XR3I|1000
108|1960|Bianchi Bernina|2600
112|1971|Citroen Sm|10000
114|1966|David Brown 770 Selectamatic Tractor|7250
115|1989|Peugeot 309 GTI|6500
118|2009|Audi A3 Sport TDI Quattro|4550
120|1959|Austin Healey Sprite|10200
121|2002|BMW Z3 Sport Roadster|5300
122|2019|Nissan Navara Tekna Dci Auto|15900
125|1968|Bedford Tk|11550
127|2013|Ford Fiesta ST-2 Turbo|6300
130|2003|Mercedes SLK 230 Kompressor Auto|1300
134|1965|Scott Flying Squirrel|3500
136|1961|BSA A10|2700
138|1994|Rover 216 Coupe Auto|7500
139|1995|Quantum H4|1900
142|1975|Yamaha FS1E|7100
152|1984|Honda VT250FD|1150
154|1977|Honda CB550F1|2600
155|1991|Nissan 300ZX Twin Turbo|6500
156|1981|Honda NF75|650
158|2009|Vauxhall Tigra Exclusiv|1600
160|1969|Triumph 1300|1150
162|1995|Volvo 850 T5 Auto|3600
164|1960|Massey Ferguson 35|9200
166|1997|Fiat Coupe 20V Turbo|1250
170|1972|Rover 2000 SC|3200
174|2006|Vauxhall Tigra Twinport|850
175|1970|Triumph Spitfire MK3|11000
177|1950|Douglas|1700
180|1987|Honda Gb 250 Clubman|1300
182|1982|Yamaha XJ650|1000
184|1985|Fiat 131 Abarth|8200
186|1965|Austin Healey 3000 MK3 BJ8|6200
190|1966|Honda CA77 305 Dream|3400
192|1954|Ford Consul|600
194|1956|Matchless|3100
197|1998|Lotus Elise|13000
198|1987|MG Metro|6500
200|1954|Riley Rme|8100
204|1996|Audi A4 2.6 V6 SE|2200
206|1998|Grinnall Scorpion 3|5000
208|2003|Ford Mondeo ST220|1400
210|1993|Honda Vfr|1800
214|2002|Land Rover Range Rover Vogue SE|3200
215|1979|Honda|1400
216|1969|Morris Mini Cooper S|12000
218|1995|BMW 520I SE Auto|5800
222|1999|Audi Cabriolet|2100
224|1954|Austin Champ|5400
226|1973|MG B|13500
228|2004|Smart Roadster Bluewave|3600
230|2006|Smart Roadster Light Auto|1500
234|1959|Lambretta|3100
235|2006|BMW 730D SE Auto|1339
236|1966|Lambretta|6600
238|1983|Ford Capri S|18200
240|1997|Bentley Turbo R LWB|8300
242|2016|Healey Enigma|14600
243|2005|Land Rover Range Rover Vogue|700
244|1991|Mercedes 300SL-24 Auto|5100
245|2008|Suzuki Gsf Bandit 1250|2000
246|1949|Jaguar|5500
248|1994|Jaguar XJ-S Convertible Auto|8300
252|1990|Volkswagen Polo Country|2500
254|1994|Rover Mini Mayfair|5300
258|2000|Mercedes SLK 200 Kompressor|1800
260|1985|Ford Capri Injection|24000
262|1968|Royal Enfield|2900
264|1962|Austin Mini|11250
266|1957|Massey Ferguson|10050
268|2016|Ford Fiesta ST-3 Turbo|5300
272|1979|Honda|1900
273|2007|Jaguar X-Type S D|3100
275|1992|Nissan S-Cargo|2600
278|1991|Alfa Romeo Spider 2.0|5700
280|1980|Lambretta Gp 200|2300
282|1975|Ford 5000 Tractor|9750
284|2006|Kawasaki|2000
286|1989|Kawasaki Zxr 750|1600
290|1970|BSA Flash 650|2100
292|1958|BSA Golden Flash|1600
299|1991|Peugeot 205 GTI|4650
302|2004|Yamaha|2200
303|1967|Daimler Sovereign|6300
304|1973|Vauxhall Victor|4000
305|1991|Eunos Roadster|2500
306|2009|Ford Fiesta Style Plus Auto|4550
308|1929|Ford Model A|8100
309|1965|Honda CB160|900
310|1972|MG B GT|3650
312|2004|Mercedes SLK 350 Auto|2700
316|1964|Ford Anglia|7500
318|1981|Austin Mini|3000
320|1968|Daimler|9000
321|2008|BMW 535D M Sport Touring A|5900
322|1959|MG Magnette|1800
323|1988|Mercedes 420 SL Auto|34000
325|2001|Jaguar Xkr Auto|5000
326|1999|Suzuki Gsx 1300 R|3600
329|2013|Land Rover Range Rover Vogue SE SDV8 4.4|13250
330|2000|Suzuki Gsx 1300 R|3400
332|1977|Ford Cortina 1300 L|3400
334|1957|Lambretta LD125|1400
336|1952|Monet Goyon Type 10D|750
338|1984|Porsche 924|3800
342|1979|Bedford|10250
344|1966|Morris Minor Traveller|6200
348|1975|Suzuki|2000
350|2012|Volvo C30 SE Lux D2|1500
351|1978|Ford Cortina Ghia Auto|15000
354|1955|Velocette|900
356|2004|Volkswagen T-Sporter T30 104 TDI LWB|6500
358|1971|Norton|3000
360|1980|Yamaha Dt 100|1800
362|2006|Saab 9-3 Vector|1300
364|2002|BMW R-Series Trike|6750
366|1970|Land Rover|13000
370|1983|Ford Capri S|4600
372|2005|Peugeot 307 Cc S|3900
373|1952|Triumph Mayflower|4100
374|1984|Opel Manta Berlinetta|3600
378|2002|Piaggio Px 200 E|3800
382|1971|MG B|3400
384|1994|Suzuki Vitara Rossini|6000
390|1998|Peugeot 106 Look Diesel|1800
392|2004|Volvo V70 T5 SE Auto|5300
394|1971|Triumph TR6|10500
406|1996|Fiat Cinquecento Sporting|2700
414|2000|Porsche Boxster|10000
416|2006|Robin Hood|2900
418|1972|Alfa Romeo Montreal|42000
424|1933|Austin|12250
426|1996|Volvo 940 Classic Turbo Auto|2000
428|1955|Morris Minor|3200
430|2001|Audi A2 1.4|4900
432|2004|Land Rover Range Rover Vogue V8 Auto|3200
434|1960|Land Rover|7800
438|1966|Austin Mini De Luxe|7750
442|1995|Vauxhall Monterey RS 3.1 TD|4500
444|2005|Nissan Micra Essenza C+C|1300
446|1999|Rover Mini Paul Smith|16100
448|1960|Morris Mini|7500
450|2008|Honda Jazz SE|1600
452|1961|Vespa (Douglas)|2100
454|2003|BMW M3|19250
456|1993|Jaguar XJ-S 4.0 Auto|3200
460|1966|Ford Anglia 307E Van|16000
462|1973|Norton Wasp Scrambler|3100
464|1964|Sunbeam|3300
466|1953|MG TD/TF|10250
468|1954|Rolls-Royce|16000
471|1992|Jaguar XJ-S 4.0 Auto|5250
474|1960|Jaguar MK2 2.4|12250
478|1996|Ducati|9900
480|1983|Mercedes 280 Ge|8300
482|1966|Ducati|5200
488|1969|Triumph TR6|12100
490|1966|Morris Minor 1000|6300
492|1972|Austin 1300 GT|12600
494|2013|BMW M6 Auto|21000
496|1954|MG TF|12500
498|2001|Toyota Hilux 2.4D 2WD|3700
500|1972|Mv Agusta|5300
502|2004|Ducati 999 Biposto|6800
503|1950|Royal Enfield 125|1050
504|2008|Suzuki Gsxr 1000|6500
510|1997|Ford Escort Ghia Cabrio Auto|500
512|1996|BMW R1100RS SE|1800
518|1995|Yamaha|1000
520|1973|Ford Escort 1300 L|13250
524|1990|Ford Transit Bonus|5700
526|1988|Citroen 2CV6 Dolly|7200
528|1973|Kawasaki|4800
532|1952|Velocette LE|850
538|2000|Rover 45 Club 16V Auto|350
539|1992|Talbot Motor Caravan|5500
540|2004|Mercedes CLK 320 Elegance Auto|5000
542|1974|Land Rover 88in 4 Cyl|6600
544|1982|Mercedes 230 E|8900
546|1993|Vauxhall Nova Luxe Plus|3000
548|2016|Land Rover Range Rover Autobiography L SDV8|17250
550|1994|Rover 216 Cabriolet Auto|2600
552|2007|Ford Focus ST-2|6400
554|2000|Citroen Xantia Forte Hdi|3700
556|1997|Ford Escort Ghia Cabrio|6700
558|2008|Mini Cooper S Clubman|1600
560|1964|Massey Ferguson 35X|10700
562|2017|Honda Crf 250|2400
564|1976|Ford Granada 2.0 Automatic|4100
566|2005|Jeep Cherokee Renegade CRD A|900
568|2006|Porsche Cayman S Tiptronic S|6100
569|1970|Lambretta|1500
570|1999|Daihatsu Hi-Jet 1300|6900
572|2006|Mercedes C280 Avantgarde SE Auto|700
576|1982|BMW 316|8500
580|1994|Vauxhall Corsa Ls|1300
582|1967|Jaguar E Type|33000
586|2004|Alfa Romeo 147 V6 24V Gta|10000
587|1990|Volkswagen Transporter|6800
588|1963|Jaguar MK II|20500
594|1983|Suzuki GP100|1200
596|1980|Triumph Spitfire 1500|9000
598|1969|Ford Escort Competition Car|27500
600|2003|Volkswagen Golf R32|12000
602|1994|Mercedes E200|4900
606|1967|MG B GT|7400
607|1979|Honda|5000
608|1996|Jaguar XK8 Convertible Auto|3000
614|1962|Ariel|1500
616|1991|Volkswagen Golf GTI 16V|13300
618|1953|Ford Prefect|2500
622|1948|Norton ES2|5000
624|1967|Triumph Spitfire MK3|4200
626|2002|Ford Maverick V6 Auto|350
627|1990|Ford Escort XR3I Convertible|7800
628|2021|Garelli Ciclone Metal|850
630|1974|Ford Escort RS 2000|21950
632|1999|Mercedes|4800
633|2001|Porsche Boxster|8000
634|1972|Ford Cortina 1600|6250
636|2001|Ford Puma 1.7 16V|1850
638|2004|Jaguar S-Type V8 R Auto|4000
640|1990|Ford Escort XR3I|4100
642|2005|Mini Cooper S Auto|4200
644|1979|MG B GT|8100
646|2004|Dodge|8100
648|2021|Garelli Ciclone Passion|800
650|1999|Bentley Arnage Red Label Auto|8400
652|2000|Porsche 911 Carrera 4 Tiptronic S|8700
654|1973|Ford Escort|6100
656|1986|Austin Maestro 1.6 Auto|1250
658|2015|Sinnis Apache 250|1100
660|1968|Morris Minor 1000|2800
662|1953|MG Midget|9500
664|2009|Iveco Daily 65C18|14800
666|1988|Bedford|3600
668|1981|Laverda|5000
670|1979|Yamaha|4200
672|2003|Kawasaki Zr 1200|2300
676|1976|Triumph Spitfire|5400
678|1980|Vauxhall Chevette 2300 Hs|25250
679|2005|Chrysler Crossfire|800
680|2013|Land Rover Defender 110 Xs TD D/C|32500
682|1980|Dax Tojeiro|23000
686|1932|Austin 10|4600
692|1973|Rolls-Royce Silver Shadow|4000
696|2004|Jaguar X-Type Sport AWD|1200
699|2005|Mercedes SL 350 Auto|8500
700|1983|Ford Escort 55L|6100
702|1999|Tribute California Z Series|11500
704|1971|Honda CB750 K1|6600
706|2011|Renault Twingo Gordini|1600
708|2008|Nissan 350Z|9200
710|1982|Ford Cortina Carousel|3500
712|1993|Fiat Panda 1000 Clx Ie|3400
714|1994|Ford Mondeo Glx|1100
715|1968|Austin Mini|4100
718|2004|Mercedes SL 350 Auto|7000
720|2003|Porsche Boxster|7000
721|1974|MG Midget|7000
724|1999|Porsche Boxster|5300
726|2005|Volkswagen Polo S 75 Auto|2350
728|1991|Kawasaki ZX900|2450
730|2007|Jaguar S-Type SE TD Auto|4500
736|1983|Ford Sierra XR4I|9300
739|2003|Rover 75 Connoisseur Cdti|2000
742|1967|Triumph|4000
743|1991|Volkswagen Golf Clipper Cabrio|5200
746|1968|Daimler V8 250|8250
749|1994|Suzuki|2750
750|2004|Suzuki Jimny|2100
752|2004|Vauxhall Corsa Energy 16V|3500
754|1998|Volvo 940 Celebration|3550
758|2014|Mitsubishi L200 Trojan 4X4|7200
760|1997|Jaguar XK8 Convertible Auto|4700
762|2003|Audi TT Quattro (225 BHP)|1500
764|2009|MG TF 135 LE 500|5100
766|2014|Suzuki|2900
767|2007|Ford Fiesta ST|2600
769|2018|BMW X2 XDRIVE20D M Sport Auto|17700
770|2000|Blackjack Avion|3900
772|1957|Triumph|2000
773|1999|Land Rover Range Rover 2.5 Dt Auto|1200
774|1960|Triumph|2200
775|1991|Fiat 126 Bis|8250
776|1953|Ferguson T20|1200
778|1991|Rover Mini 1000 City E|4700
780|1978|Triumph Spitfire 1500|4300
784|1972|MG B|6800
785|1980|Austin Morris Mini 1000|2500
786|2002|BMW Z3 Roadster Auto|6600
788|1969|MG B|5600
790|1971|Kawasaki|650
793|1974|MG Midget|4300
798|1974|MG B GT V8|15950
799|2006|Audi A4 S Line Fsi Auto Non-Runner|650
800|1976|Triumph Stag|10100
802|2006|Mercedes CLK200 K Avantgarde Auto|5100
804|2007|Alfa Romeo Spider JTS|6100
808|1993|Mercedes 190E Auto|2750
811|1969|Ford Cortina|8000
812|2007|Ford Focus ST-3|4450
815|1984|Porsche 928 S|14500
816|1990|Vauxhall Cavalier Gsi 16V|1700
817|1984|Porsche 911|28750
820|1966|Morris Minor 1000|6000
821|1948|Corgi|1200
822|1983|Honda C70|2000
823|1922|Omega 3|5100
824|1969|Morris|9000
826|2006|Saab 9-3 Linear|1700
828|2003|Mini One|200
830|1986|Ford F350 Dually Xlt King Cab|13500
832|1999|BMW 328I Cabrio|3500
833|1961|BSA Spitfire Scrambler Replica|2200
834|1958|Triumph|2300
836|2006|Mercedes E320 Avantgarde Estate|3200
838|1957|Douglas Dragonfly|2000
840|1971|Ford Cortina 1600 Gxl|13200
842|1964|Sunbeam Alpine|12750
843|1955|Land Rover Pick Up|6850
848|1980|Yamaha XS250SE|800
852|2004|Suzuki Ignis GL|2500
854|1962|Ford Consul|9500
860|2006|Mercedes SLK 350|5000
862|1933|Austin 10/4|4400
864|2000|BMW R1100 RT|1900
865|1923|Triumph|8800
867|1972|Honda Cb 500|4000
868|1999|Toyota Avensis SE|3200
872|1992|Bedford Rascal|3100
874|2014|Honda Nc 750 X|2500
878|1975|Kawasaki|8500
880|1952|Massey Ferguson|1200
882|1997|Ford Escort SI|2400
884|2009|Harley-Davidson|4400
886|1970|Ford|12100
888|1976|Honda 500/4|2300
889|2015|Peugeot 208 GTI Thp|2900
890|1986|Ford Escort RS Turbo|25000
894|1966|Humber Sceptre|2500
895|1939|Vauxhall|13500
896|2001|Porsche Boxster S Tiptronic|5800
898|1997|Mitsubishi Minicab|3300
899|2008|Mitsubishi Outlander|3600
900|2001|Ford Crown Victoria Auto|4500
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
