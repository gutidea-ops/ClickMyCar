// UK classic car auction results (UK auction houses only for now).
// Sources (read 3 Dec 2026):
//   Morris Leslie, Errol, Perth: https://auction.morrisleslie.com/classic-auction-results  (price includes buyer's fees)
//   Anglia Car Auctions, King's Lynn: https://angliacarauctions.co.uk/results/Classic  (price includes buyer's premium)
//   Mathewsons, Pickering, North Yorkshire: https://www.mathewsons.co.uk/auction-results  (price as shown by Mathewsons: 'Sold for')
// Vehicles only: memorabilia, number plates, trailers and parts are left out, as are lots sold with no price shown.
// Each line: lot | year (blank if not given or clearly wrong) | make and model | price in £ | x = suspected data error on the source page, left out of values
// To add a new sale: copy one block, change sale/name/url and paste the new lines.
const CLASSIC_SALES = [
{sale:'2026-08c',house:'Anglia Car Auctions',fees:'inc',name:'August 2026 Classic Cars',url:'https://angliacarauctions.co.uk/results/Classic/2774-22-Aug-2026',lots:`
443|1962|AJS 650 Model 31 Cafe Racer|3456
437|1962|AJS 350 Senator|1728
440|1951|AJS 350|3240
358|2009|Alfa Romeo Spider JTS|3780
623|1947|Alvis TA-14|8424
586|1951|Armstrong Siddeley Whitley Limousine|2268
632|2009|Aston Martin Vantage V8 Auto|21330
337|1989|Audi 100 Avant|3564
344|1990|Audi 80 1.8 Auto|4250
306|2004|Audi A3 SE|2160
664|1997|Audi Cabriolet|3348
660|2014|Audi RS6 Tfsi V8 Quattro Auto|24840
277|1999|Audi S4 Quattro|7560
356|2002|Audi TT Quattro 225 BHP|1360
334|1973|Austin Maxi 1500|2060
295|1989|Austin Metro Gs|2268
587|1979|Austin Mini 850 Van|4860
330|1983|Bedford Cf Dropside Lorry|5940
325|1985|Bedford Tk Dropside Lorry|8208
576|1934|Bedford Van|4752
470|2005|Benelli Tornado Tre 900|4860
568|1995|Bentley Brooklands|7668
275|1997|Bentley Turbo R LWB|7992
611|1997|Bentley Turbo R LWB|11664
386|1980|BMW 316 E21|560
366|2000|BMW 325CI E46|2592
314|2010|BMW 530D SE Police|4428
318|2014|BMW 520D SE Auto Police|4212
624|1991|BMW 325I E30 Cabriolet|11340
589|1992|BMW 320I E30 Convertible|15120
355|2009|BMW 325I M Sport|3888
580|1990|BMW 730I SE Auto|4644
350|2000|BMW 528I E39|3780
316|2016|BMW 318I SE Police|3888
449|2007|BMW K1200 GT SE|1728
326|2003|BMW M3 E46 Convertible|8100
468|1979|BMW R80/7 & Sidecar|3780
450|1975|BMW R60/6|2052
364|2002|BMW 316TI Compact|1360
317|2009|BMW X5 3.0D SE Auto Police|5184
315|2007|BMW X5 SE Auto Police|4428
300|2000|BMW Z3|3996
266|2007|BMW Z4 M Coupe|10908
441|1970|BSA A50|1782
412|1973|BSA Ariel 3|375
442|1946|BSA M20|4104
347|1989|Chevrolet Camaro Lhd|5508
264|1990|Chevrolet Corvette Lhd|9936
320|1987|Chevrolet Pick-Up|9828
259|1990|Citroen Bx GTI 16V|5400
582|2000|Daihatsu Hi-Jet 4X4 Tipper|11880
282|1999|Daihatsu Midget II|4860
585|1992|Daimler Double Six V12 Auto|5616
583|1967|Daimler Sovereign 4.2 Auto|6480
563|1969|Daimler V8 250|8208
343|2016|Dodge Ram 1500 Slt Lhd|15768
475|1991|Ducati 750 Super Sport|1836
482|2004|Ducati M800 Dark|3240
257|1994|Fiat Panda Selecta Clx|3888
602|1965|Ford Anglia 105E|9612
564|1980|Ford Capri 3.0 Ghia Auto|12960
389|1986|Ford Capri 2.8 Injection|7776
559|1976|Ford Cortina 2000 Xl|2160
646|1974|Ford Cortina Pick-Up|15876
554|1960|Ford 100E Popular|1960
253|1972|Ford Escort 1300 Estate|7668
555|1979|Ford Escort 1600 Sport MK2|16200
365|1990|Ford Escort 35 Van|2160
659|1998|Ford Escort 55D Van|2916
381|2002|Ford Escort 55D Van|660
596|1994|Ford Escort Mistral Convertible|4212
616|1979|Ford Escort RS Custom|27000
353|2002|Ford Escort Van 75D|1360
319|1972|Ford Escort Van|8640
604|1983|Ford Fiesta L|7992
297|1993|Ford Fiesta Summer|660
615|1984|Ford Fiesta XR2|16200
308|1989|Ford Granada Gli Auto|3780
375|1993|Ford Mondeo 2.0 Ghia|560
361|1999|Ford Mondeo Glx Auto|1660
354|2000|Ford Mondeo ST24 V6 2.5|1360
377|1992|Ford P100 Turbo Diesel|2060
323|1993|Ford P100 V6|5292
362|1990|Ford P100|3240
322|1958|Ford Prefect|2808
328|2000|Ford Puma 1.7 16V|1460
373|1985|Ford Sierra Estate|1060
310|1992|Ford Sierra Ghia I Auto Estate|3996
653|1983|Ford Sierra XR4I|10584
267|1984|Ford Sierra XR4I|8640
329|2004|Ford Streetka Luxury|1160
613|1956|Fordson E83W Van|13716
612|1963|Fordson Super Dexta Tractor|4860
383|1984|Freight Rover Sherpa Pick-Up|1360
409|1978|Garelli Katia|1026
627|1999|Holden Hsv Clubsport R8|13608
408|1981|Honda C70 Passport|1350
438|1969|Honda Cb 350|1674
462|1981|Honda CB250 RS|925
460|1978|Honda CB750 Super Sport|2052
453|2010|Honda CBF1000 GT|3024
448|1981|Honda CX500|1620
407|1981|Honda Motocompo|3780
476|1992|Honda Vfr 400 NC30|4212
485|1986|Honda Nsr 50|3564
481|1989|Honda NS125R|975
451|2009|Honda NT700 Deauville|625
406|1971|Honda QA50 Monkey Bike|800
477|1987|Honda Vfr 400R|1728
426|1995|Honda Vision|1026
423|2002|Italjet F50 Lc|1188
601|1968|Jaguar 240|13716
630|1971|Jaguar D-Type Recreation|31860
605|1966|Jaguar MKII|12096
591|2005|Jaguar S-Type V8 R Auto|6480
268|2002|Jaguar S-Type V6 SE Auto|4320
336|1997|Jaguar XJ6 Sport Auto|2060
665|1989|Jaguar Xjs 3.6 Manual|7560
273|1990|Jaguar XJ-S Convertible Auto|5508
610|1992|Jaguar XJ-S Convertible Auto|11448
648|1987|Jaguar XJ-S He Auto|9720
303|1997|Jaguar XK8 4.0 Auto|4320
291|1997|Jaguar XK8 Convertible Auto|5292
447|1937|James 125CC|1944
479|2000|Kawasaki Gpz 500 S|925
452|1990|Kawasaki GT550|775
466|1991|Kawasaki KE100|2160
464|1982|Kawasaki Z250B|1080
425|1962|Lambretta LI150|3888
281|1935|Lanchester 10|4752
276|1991|Lancia Delta Hf Turbo Ie|9180
575|2009|Land Rover Defender 110|19224
663|2015|Land Rover Defender 90|29700
382|1980|Land Rover Series Iii 88in|2700
388|1971|Leyland Mini 1000|1060
352|2006|London Taxi TX4 Bronze Auto|2060
284|1991|Lotus Elan SE Turbo|2916
649|1995|Lotus Esprit Turbo S4|26190
621|2001|Maserati 3200 GT|12096
302|1993|Mazda 323 LX|710
287|2000|Mazda MX-5|1760
307|1980|Mercedes 280E W123|3672
572|1980|Mercedes 350SL R107 Auto|11556
625|1989|Mercedes 300SL R107 Auto|37260
387|1973|Mercedes 350SLC|760
578|2001|Mercedes SLK 200 Kompressor|1760
304|2001|Mercedes SLK230|1460
643|1957|MG A 1500 Roadster|12096
294|1973|MG B GT Auto|4428
594|1975|MG B GT Jubilee|9288
309|1967|MG B Roadster|3780
270|1972|MG B Roadster|6912
376|1972|MG B Roadster|1960
620|2001|MG F Trophy 160|6588
359|1999|MG F|1060
662|2001|MG F|1860
278|1957|MG Magnette|5400
290|1968|MG Midget|3996
258|1971|MG Midget|4860
384|1972|MG Midget|1060
631|1936|MG Pb|16632
263|1993|MG RV8|13392
332|2005|MG ZT 120+|1860
661|1988|Mitsubishi Minicab Pick-Up|5940
658|1997|Mitsubishi Pajero Evolution|19440
600|1989|Morgan Plus 4|15984
647|1998|Morgan Tourer|12960
562|1981|Morris 575 Pick-Up|7668
636|1934|Morris 10/4 Saloon|7560
551|1938|Morris 8|7560
286|1980|Morris Ital HL|3780
298|1978|Morris Marina 1.3 Sdl Auto|4212
345|1972|Morris Marina 1.3 Sdl Coupe|4752
372|1975|Morris Marina 1.8 Sdl Estate|960
558|1973|Morris Marina 1.3 Super Deluxe|2268
378|1975|Morris Marina 1.8 TC|2060
622|1965|Morris Mini Cooper S|26460
374|1964|Morris Mini Estate|1960
588|1959|Morris Minor 1000 Convertible|15552
371|1958|Morris Minor 1000|460
252|1964|Morris Minor 1000|4212
570|1960|Morris Minor Traveller|7884
628|1967|Morris Minor Traveller|5940
424|1959|Moto Guzzi 192CC|875
603|1985|Naylor TF1700|9720
313|1997|Nissan Patrol Gr SE Auto|3456
571|1990|Nissan S-Cargo|3456
657|2002|Nissan 350Z Fairlady|7776
467|1990|Norton Jps F1|26500
445|1965|Norton 650SS|3132
641|1956|Paramount Roadster|11664
283|2000|Perodua Nippa Ex|1660
626|1991|Peugeot 205 GTI|15120
272|2000|Porsche 911 996 Carrera 4 GT3 Evocation|10584
607|2006|Porsche 911 997 Carrera 2 S|15120
560|1998|Porsche 911 996 Carrera 3.4|10368
644|1988|Porsche 944 S|7344
380|1991|Porsche 944 S2|2268
385|1985|Porsche 924|860
293|2002|Porsche Boxster 2.7|4428
255|2005|Porsche Boxster S 3.2|8856
262|2007|Quantum Xtreme|7128
321|1995|Range Rover Vogue SE Auto|5400
567|1978|Reliant Scimitar GTE Auto|7236
292|1985|Reliant Scimitar SS1|2000
651|1989|Renault Gta V6|9720
351|1984|Rolls-Royce Silver Spirit|2060
327|1997|Rover 100 Ascot SE|2160
279|1939|Rover 12 P2|4644
561|1959|Rover 80 Saloon|2808
556|1977|Rover 2200 SC|2700
368|2005|Rover 75 V8|5508
299|1993|Rover Metro Nightfire|960
269|1964|Rover P4 110|14688
654|1973|Rover P5B 3.5 Coupe|10800
289|1975|Rover 3500S|4320
457|2024|Royal Enfield Himalayan 411|2625
357|1993|Saab 900 Convertible|2808
367|2002|Saab 9-3 SE Convertible|1660
265|1992|Saab 900 Turbo 16V|5832
404|2018|Sherco ST250|2268
339|2003|Smart Brabus Fortwo|4644
333|2007|Smart Fortwo Brabus Auto|2160
593|2005|Smart Roadster 80 Auto|4428
349|2009|Subaru Exiga 2.0 GT Turbo|5940
420|1971|Suzuki A100|1404
419|1977|Suzuki AP50|2160
418|1977|Suzuki AP50|2052
465|1977|Suzuki GS750 Cafe Racer|1026
472|1989|Suzuki Gsx 750|3240
484|1986|Suzuki RB50|4104
480|1987|Suzuki Rg 400 Walter Wolf|4860
471|2004|Suzuki SV 1000|3564
581|2003|Toyota Alphard|2700
280|1996|Toyota Hilux|5400
363|1994|Toyota Land Cruiser 80 Series|9936
311|2003|Toyota Land Cruiser Amazon 4.2TD|9828
639|2011|Toyota Land Cruiser Fj|18792
642|1988|Toyota MR2 AW11|18144
301|1996|Toyota Paseo SI|2484
606|1970|Triumph 2000 MK2|7884
473|1991|Triumph Daytona|975
444|1947|Triumph Speed Twin|3672
341|1982|Triumph Spitfire 1500|3024
553|1967|Triumph Spitfire MK3|3348
251|1971|Triumph Stag Auto|9612
634|1972|Triumph Stag Auto|12744
597|1953|Triumph TR2 Long Door|15552
254|1980|Triumph TR7 V8 Convertible|8964
590|1976|Triumph TR6|13392
459|1996|Triumph Trident 900|1296
652|1964|Trojan Heinkel|8250
645|2000|Tvr Tuscan|19872
331|1992|Tvr V8S|10152
618|1976|Vanden Plas 1500 Auto|3240
261|1968|Vanden Plas 1300 Princess|5724
584|1946|Vauxhall 10-4|2700
360|1997|Vauxhall Calibra V6 24V|960
296|1999|Vauxhall Corsa Breeze 16V|1260
592|1992|Vauxhall Nova Merit Plus|4752
574|1973|Vauxhall Viva Estate|3888
427|1963|Vespa (Douglas) 150|2052
557|1967|Volvo 131 Amazon|4428
338|1987|Volvo 240 GL Auto Estate|2376
565|1991|Volvo 240 GL|6588
256|1967|Volvo Amazon|8532
655|1996|Volvo 850R|6696
566|1972|Volkswagen 1600 Type 3 Squareback|3888
650|1968|Volkswagen Bugatti Type 35 Replica|9828
656|1992|Volkswagen Corrado G60|11664
573|1993|Volkswagen Golf GTI Convertible|8856
348|2002|Volkswagen Golf GTI 25TH Anniversary|4320
260|1982|Volkswagen Golf MK1 Cabriolet GLS|3780
335|2003|Volkswagen Golf R32|7560
285|2007|Volkswagen Polo GTI|6804
640|1974|Volkswagen T2 Camper|11340
552|1977|Volkswagen T2 Pick-Up|9180
417|1974|Yamaha FS1E|6264
416|1976|Yamaha FS1E|5832
413|1982|Yamaha QT50|325
411|1991|Yamaha QT50|325
469|2013|Yamaha R6 Track Bike|3240
456|1982|Yamaha Rd 125 Lc|2484
433|1976|Yamaha Rd 250|2916
435|1983|Yamaha RD125 Lc|2700
458|1984|Yamaha RD250 Lc|5184
434|1980|Yamaha RD200|1620
432|1977|Yamaha RS100|1728
421|1981|Yamaha YB100 Deluxe|700
483|1988|Yamaha YSR50|2808
474|1993|Yamaha Yzf 750|2268`},
{sale:'2026-06c',house:'Anglia Car Auctions',fees:'inc',name:'June 2026 Classic Cars',url:'https://angliacarauctions.co.uk/results/Classic/2763-20-Jun-2026',lots:`
758|2005|Alfa Romeo 147 Gta Selespeed|6480
668|1960|Ariel Leader|675
692|1946|Ariel Nh Red Hunter|2484
765|2010|Audi S4 Quattro|5400
486|2005|Audi TT 3.2 V6 Quattro|2160
489|2002|Audi TT Quattro 225 BHP|2700
794|1933|Austin 10 Tourer|5832
430|1928|Austin 12/4 Heavy Windsor|4104
718|1932|Austin 10|1160
720|1972|Austin 1800|2160
743|1962|Austin A40 Farina|2808
821|1954|Austin A40 Somerset|4320
483|1951|Austin A40|1360
739|1956|Austin A30|3024
510|1957|Austin A35|1560
521|1958|Austin A35|2484
570|1974|Austin Allegro 1100|1760
729|1981|Austin Allegro HL|2754
717|1935|Austin Ascot 12/6|2592
803|1957|Austin Healey 100/6|19710
719|1968|Austin Mini Cooper S|9288
835|1986|Austin Mini Mayfair|5832
403|1989|Austin Mini Mayfair|6588
405|1962|Austin Mini Super De Luxe|6696
779|1979|Austin Mini Van 95L|9396
792|1968|Austin Mini|6480
407|1933|Austin Seven Box Saloon|4860
582|1937|Austin Seven|2484
802|1961|Bedford Ca Van|14256
463|1971|Bedford Ha Ice Cream Van|5066
664|1981|Benelli 125 T Sport|875
634|2018|Benelli Tornado 125|1836
425|2005|Bentley Continental GT|6696
813|1996|Bentley Continental R|18360
808|1962|Bentley S2|7884
436|2000|BMW 330CI E46 Convertible|2646
774|2006|BMW 325CI M Sport Auto|10800
768|1989|BMW 316I E30 Baur Cabrio|8532
434|2001|BMW M5 E39|15228
837|1999|BMW M3 Evolution E36|10260
623|2005|BMW R1150 RT|4806
825|2001|BMW Z3 2.2|6912
769|1999|BMW Z3 M Coupe|22140
673|1960|BSA 250|825
650|1965|BSA 650|1512
690|1927|BSA B27 De Luxe 249cc|2700
652|2024|BSA Gold Star|3402
688|1953|BSA Golden Flash 650CC|2052
654|1962|BSA Goldstar 500CC|4320
646|1966|BSA Spitfire|2592
761|1947|Buick Super 8 Lhd|2160
798|2000|Caterham 7 Classic|13608
842|1928|Chevrolet Four Door Tourer|4752
845|1928|Chevrolet|4320
465|1983|Citroen 2CV6 Special|1860
745|1987|Citroen 2CV6 Special|5616
605|1973|Cz Sport 175|125
823|1980|Daimler 4.2 Sovereign Auto|4212
466|1954|Daimler Conquest|2700
753|1982|Datsun Sunny 1.5 Dx|2160
830|1972|Datsun 240Z|21816
628|2014|Ducati Multistrada 1200 S Touring|2160
772|1971|Fiat 500 Abarth Recreation Lhd|5940
576|1966|Ford Anglia|4644
554|1970|Ford Capri 1600 GT Xlr|9072
734|1961|Ford Consul 375 Convertible|5184
502|1962|Ford Consul Classic|5400
814|1961|Ford Consul MKII 375|6480
503|1979|Ford Cortina Ghia|3240
428|1982|Ford Cortina GL Estate MK5|5616
552|2002|Ford Escort 75D Van|1760
504|1982|Ford Escort L|3780
820|1988|Ford Escort RS Turbo|9612
435|1996|Ford Escort SI|2268
789|1982|Ford Escort XR3|19170
827|1984|Ford Escort XR3I|9504
818|1994|Ford Fiesta Finesse|7020
454|1998|Ford Fiesta Ghia X|1360
526|1999|Ford Fiesta LX|1360
467|2008|Ford Fiesta ST500|2700
500|1988|Ford Fiesta XR2|9828
450|1991|Ford Fiesta XR2I|5400
513|2000|Ford Focus Zetec|1260
816|1979|Ford Granada 2.0L|9936
773|1981|Ford Granada|5400
716|1963|Ford Lotus Cortina Mki|9936
530|1994|Ford Mondeo 2.0 Glx Auto Estate|1760
475|1993|Ford Orion Ghia SI|560
523|1992|Ford P100 Turbo Diesel|6264
440|1952|Ford Prefect|1360
506|1987|Ford Sierra XR4X4|5583
534|2004|Ford Streetka Luxury|1360
691|1932|Francis Barnett Lapwing|3240
629|2007|Gilera Fuoco 500|1296
675|1960|Greeves 197CC|1296
696|1964|Greeves Sportsman|3083
643|1993|Harley-Davidson|4212
686|2007|Harley-Davidson Flstf Fat Boy|4320
660|2015|Herald Classic Xf 125|675
401|1975|Hillman Hunter G Luxe|10368
572|1961|Hillman Super Minx|360
556|1964|Hillman Super Minx|1060
613|1997|Honda C90 Cub|1620
616|1973|Honda C90|1480
693|1966|Honda CB160|1512
612|1975|Honda CB125|325
663|1981|Honda CB100N|825
606|1977|Honda CD175|125
614|1997|Honda C90M|2808
662|1981|Honda CM200T|425
678|2004|Honda Crf 100F|775
648|1980|Honda Cx 500 Deluxe|1134
626|2012|Honda NT700VA Deauville|675
645|1985|Honda Sabre Vf 750|575
637|1991|Honda VFR400 NC24|1944
619|1973|Honda Z50A Monkey|2916
766|1966|Humber Imperial|6480
775|1966|Jaguar 3.4 MKII|8856
796|1962|Jaguar E-Type Series I 3.8 Fhc|45900
402|1968|Jaguar MKII 240 Auto|10368
431|2004|Jaguar S-Type 2.5 V6 SE Auto|1760
494|2004|Jaguar S-Type 3.0 V6 SE Auto|860
490|2007|Jaguar S-Type Xs 2.7 TD|1960
460|1984|Jaguar XJ6 4.2 Auto Siii|4320
741|1994|Jaguar XJ6 Gold Auto|2268
543|1986|Jaguar XJ6 Sovereign 4.2 Auto|1760
746|1992|Jaguar Xjs 4.0 Manual|5508
497|1991|Jaguar Xjs 5.3 V12 Auto Convertible|11448
727|1997|Jaguar XK8 4.0 Convertible|3888
455|2001|Jaguar XK8 4.0 Convertible|2268
801|1956|Jaguar XK140 Fhc|34000
644|1990|Kawasaki EN500|1026
640|1987|Kawasaki GPZ600R|625
633|1986|Kawasaki KE100|1134
635|2011|Kawasaki LX 125 C|625
656|1979|Kawasaki Z1000|3024
670|1996|Lambretta GP150|3780
672|1965|Lambretta Li|3456
831|1965|Lancia Flavia Coupe|7560
738|1972|Land Rover 88in Series Iii|11556
737|2009|Land Rover Defender 90 County|17496
733|1986|Land Rover Defender 110 Ffr Hard Top|3888
541|2001|Land Rover Defender 110|10152
799|1955|Land Rover Series I Fire Engine & Trailer|18360
817|1956|Land Rover Series I|17280
767|1959|Land Rover Series II SWB|2376
571|1966|Land Rover Series Iia SWB|1360
560|1966|Lincoln Continental|17928
567|1973|Lotus Elan 2+2 130|760
411|1992|Lotus Elan SE Turbo|5940
829|1996|Lotus Esprit V8|29500
748|2001|Maserati 3200 GT|5940
694|1962|Matchless G12 650 Csr|2160
651|1954|Matchless G80S|1728
469|2007|Mazda MX-5 Sport|3672
755|2007|Mazda Scrum Pop-Top Camper|8000
557|1992|Mercedes 600 Sel Auto|5616
585|1985|Mercedes 280CE Auto|1460
579|1982|Mercedes 280CE|1660
487|2002|Mercedes CL500 Auto|960
515|1999|Mercedes CLK 320 Elegance Auto|960
555|2007|Mercedes CLK350 Avantgarde Auto|3888
584|1981|Mercedes 300D Auto|660
446|1990|Mercedes 190E 2.6 Auto|5400
751|1995|Mercedes E220 Cabriolet|7884
519|1981|Mercedes 230E|3240
477|1995|Mercedes E300D Estate Auto|860
826|1972|Mercedes 350SL R107|7560
574|1979|Mercedes 450SE Auto|3672
562|1989|Mercedes 500SEC Auto|7344
520|1999|Mercedes SLK 230 Kompressor Auto|1960
484|2007|Mercedes SLK200 Kompressor|1560
456|1991|Mercedes 230CE W124 Auto|4644
788|1956|MG A Roadster|15120
418|1972|MG B GT|6048
516|1975|MG B GT|1060
457|1981|MG B GT|2700
421|1967|MG B Roadster|5940
722|1970|MG B Roadster|3564
787|1970|MG B Roadster|6156
843|1970|MG B Roadster|3780
754|1975|MG B Roadster|2700
724|1978|MG B Roadster|3024
443|1982|MG B Roadster|3888
744|2001|MG F Freestyle|2592
573|1954|MG Magnette Za|510
409|1977|MG Midget 1500|3672
404|1966|MG Midget|3564
569|1966|MG Midget|660
439|1971|MG Midget|3024
408|1953|MG TD|7128
514|2005|MG TF Spark 115|1460
786|1954|MG TF|17010
507|2004|MG TF|1560
459|2004|MG ZT Estate|2268
776|2022|Morgan 3 Wheeler Super Trio|24016
725|1974|Morris 1800 Saloon|3348
558|1966|Morris Fg Truck|5832
414|1975|Morris Marina Pilgrim Bulldog|2060
750|1986|Morris Mini|3672
563|1964|Morris Minor 1000|1060
527|1958|Morris Minor Traveller|2592
669|1962|Moto Guzzi Galletto|825
508|1987|Nissan Micra 1.0L|3348
464|2001|Nissan Navara Double Cab|6480
542|1992|Nissan Patrol Ht Diesel|1960
810|2006|Nissan 350Z GT|16632
424|2003|Nissan 350Z|6588
740|1984|Nissan 300ZX Turbo|6210
649|1960|Norton Model 50|3024
415|1979|Opel Kadett C|6642
522|2000|Peugeot 306 Cabriolet S 16V|1660
417|1990|Peugeot 205 Cj Junior|1960
537|1999|Peugeot 206 GTI|2060
437|1982|Peugeot 505|2060
815|1999|Plymouth Prowler Lhd|27540
505|2001|Porsche 911 996 Carrera 4|13824
805|2005|Porsche 911 Carrera 4S Auto|21168
423|2001|Porsche 911 Carrera 4|9720
723|1965|Porsche 912 Lhd|25920
838|1984|Porsche 928 S Auto|11340
791|2003|Porsche 911 Targa Tiptronic S|16308
491|2003|Porsche Boxster 3.2 S|4860
822|2006|Porsche Boxster 3.4S|8316
442|1992|Racecorp LA1|3240
742|1994|Range Rover Classic Lse|8316
493|2001|Range Rover P38 2.5 Dhse Auto|1760
731|2001|Range Rover Vogue Auto|860
736|2011|Range Rover Vogue SE TDV8|5184
449|1995|Renault 19 Executive 16V|1760
578|1982|Renault 4 Gtl|1460
470|1989|Renault 5 Gts|2160
499|2003|Renault Clio 172 Cup|4320
800|1995|Renault Clio Williams 3|13824
777|1989|Renault Gta V6|9288
780|1968|Riley Kestrel MKII|5292
760|1983|Rolls-Royce Silver Spirit|4104
811|1979|Rolls-Royce Silver Shadow II|9720
473|2004|Rover 75 Cdti Connoisseur Estate|2700
462|2004|Rover 75 Connoisseur 1.8 SE|1960
524|2002|Rover 75 Connoisseur Tourer|1260
492|2003|Rover 75 Connoisseur|660
452|1998|Rover 623 Gsi Auto|860
498|1971|Rover P6 3500 Auto|2592
538|1972|Rover P6 2000 SC|2160
809|1982|Rover SD1 2300S Auto|6750
659|1995|Royal Enfield Bullet 350|775
657|2019|Royal Enfield Interceptor 650|2376
438|1972|Saab 95 Estate|2160
528|2000|Saab 9-3 SE Convertible|860
447|2004|Saab 9-3 Vector Convertible|2484
441|1991|Saab 900I 16V Convertible|1660
539|1998|Skoda Felicia Lxi|510
461|1952|Standard Vanguard|4536
565|1964|Sunbeam Alpine Series Iv GT|2700
797|1954|Sunbeam Alpine|20520
618|1983|Suzuki CL50|825
433|2000|Suzuki Every Mini-Van|3888
474|2002|Suzuki Grand Vitara XL7|3780
658|1975|Suzuki GT250 Ram Air|2160
581|1993|Suzuki Sj Samurai Sport|1160
666|1970|Suzuki TC120|2052
472|1950|Talbot Sunbeam 80|1060
824|1990|Toyota Celica Gt-Four Turbo|7290
735|1992|Toyota Hilux 4X4 Diesel|7830
517|1983|Toyota Hilux|12096
759|2001|Toyota Soarer|4752
806|1989|Toyota Supra 3.0 Manual|13392
730|1973|Triumph 2000|1760
695|1968|Triumph Bonneville|4644
458|1972|Triumph GT6|3024
771|1973|Triumph GT6|11232
422|1970|Triumph Herald 13/60|2484
812|1976|Triumph Stag Auto|15012
577|1971|Triumph Stag|860
655|1952|Triumph Thunderbird 650CC|3132
697|1955|Triumph Tiger 110 650CC|3348
665|1959|Triumph Tiger Cub|1188
721|1971|Triumph TR6 150BHP|3996
509|1980|Triumph TR7 Convertible|1060
419|1982|Triumph TR7 Convertible|8640
784|1975|Triumph TR6|13770
819|1976|Triumph TR6|10368
420|1968|Triumph Vitesse 2.0 Convertible|4500
783|1969|Triumph Vitesse MKII|14310
468|1971|Triumph Vitesse|3240
568|1962|Tvr Grantura MKII A|3456
752|1990|Tvr S3|2376
426|1991|Tvr S3|4050
410|1969|Tvr Vixen|13824
478|2015|Vauxhall Astra Design Cdti|3564
529|1997|Vauxhall Calibra V6|660
536|1983|Vauxhall Carlton S|2700
451|2000|Vauxhall Corsa Envoy 16V Auto|860
687|1961|Velocette Venom 500CC|3348
412|1963|Volkswagen Beach Buggy|7020
785|1968|Volkswagen Beach Buggy|7668
413|1971|Volkswagen Beetle 1300|4968
726|2000|Volkswagen Beetle Pick Up|5292
732|1995|Volkswagen Corrado VR6|5076
545|1988|Volkswagen Golf Cabrio GTI|7128
575|1991|Volkswagen Polo CL|360
471|1993|Volkswagen Polo Coupe Genesis|2592
632|1981|Yamaha DT175|3456
681|1973|Yamaha FS1E|3132
682|1974|Yamaha FS1E|4536
683|1976|Yamaha FS1E|4860
680|1990|Yamaha FS1E|2700
617|1982|Yamaha QT50|525
685|1990|Yamaha Vmax 1200|3132
661|1980|Yamaha XS650|675
653||Triumph Trident 150|2268`},
{sale:'2026-04c',house:'Anglia Car Auctions',fees:'inc',name:'April 2026 Classic Cars',url:'https://angliacarauctions.co.uk/results/Classic/2752-11-Apr-2026',lots:`
666|1956|AJS Cs 500|3888
627|2015|AJS Dd 125|1080
440|2001|Alfa Romeo Spider|3240
646|2005|Aprilia Rsv Mille R Factory|3024
763|2007|Aston Martin V8 Vantage|27000
529|1995|Audi 80 Quattro|1860
534|2002|Audi A3 1.6 SE Auto|1060
501|2002|Audi A3 1.6 Sport|1560
427|2006|Audi A4 Dtm Quattro|7452
411|1936|Austin 10 Sherborne|3888
702|1928|Austin 12/4 Tourer|7452
773|1933|Austin 10/4|5184
494|1959|Austin A35 Saloon|1860
486|1979|Austin Allegro 1500 Sdl|5076
485|1975|Austin Allegro 1500 Special|1860
703|1973|Austin Maxi 1500|1660
470|1981|Austin Maxi 2|1160
792|1979|Austin Mini City|6480
776|1964|Austin Mini Cooper|15333
416|1990|Austin Mini Thirty|6480
797|1937|Austin Seven Special|4212
496|1973|Bedford Pick-Up|5458
436|2004|Bentley Continental GT Auto|7884
814|2006|Bentley Continental Gtc Auto|18916
407|1988|Bentley Mulsanne S|8964
793|1960|Bentley S2|34560
491|1991|Bentley Turbo R Auto|7344
805|1996|Bentley Turbo R LWB|10000
537|2003|BMW 325CI E46 Auto|1560
539|2004|BMW 645CI Auto|2700
535|2004|BMW 318CI SE Auto Convertible|1060
420|1985|BMW 635CSI E24|14256
459|1998|BMW 735I Auto|3888
541|2004|BMW 318I Convertible Auto|2808
747|1990|BMW 325I E30 Convertible|13608
422|1990|BMW 316I E30|6696
511|2002|BMW 535I Sport Auto|3672
601|2008|BMW R1200 R|3024
449|1998|BMW Z3 2.8|4320
517|1998|BMW Z3 1.9|4212
625|1960|BSA A7 And Sidecar|3564
675|1960|BSA A7 Shooting Star|4212
681|1949|BSA ZB32 Gold Star|4752
561|1978|Cadillac Seville Elegant|2376
707|1950|Chevrolet Deluxe Convertible Lhd|1660
785|1949|Chevrolet Pick-Up Lhd|22375
415|1929|Citroen AC4 Torpedo|6156
553|1996|Citroen C15 Diesel Lhd|410
754|1987|Citroen 2CV6 Dolly|8964
456|2003|Citroen Saxo Vtr|4968
560|1980|Crompton Leyland Milk Float|3456
774|2024|Daihatsu Hi-Jet 4WD|11880
771|1966|Daimler V8 250|15984
555|1969|Daimler V8 250|3672
782|1973|Datsun 240Z Lhd|20833
432|1979|Datsun 280ZX Auto|7236
649|1997|Ducati 900 SL Superlight|5184
628|1970|Ducati Mkiii 250|2916
634|1922|Excelsior Lightweight 147CC|2383
417|1988|Fiat 126 Bis|4860
701|1972|Fiat 500|7128
412|1971|Fiat 500L Lhd|6480
708|1993|Fiat Panda 1000 Clx|2160
516|1987|Fiat Panda Sisley 4X4|4320
421|1967|Fiat 1100R Lhd|5832
558|1983|Ford Capri S|1760
743|1973|Ford Cortina 1600 GT|12096
414|1973|Ford Cortina 1600 L|15336
533|2000|Ford Cougar 2.5 V6|1160
401|1988|Ford Escort 1.6 GL|7128
808|1989|Ford Escort 1.6I Cabriolet|10584
435|1985|Ford Escort L|3456
540|1994|Ford Escort LX I|1860
768|1982|Ford Escort RS 1600I|16632
799|1979|Ford Escort RS2000 MKII|31590
472|2001|Ford Escort Van 55D|1960
705|1978|Ford Escort Van MKII|14904
505|1993|Ford Escort XR3I Cabriolet|3240
714|1989|Ford Fiesta Festival|4860
477|1997|Ford Fiesta Ghia X Auto|2484
751|1994|Ford Fiesta RS1800|8856
467|1999|Ford Fiesta Zetec|1760
706|1918|Ford Model T Coupe|8856
507|1993|Ford Mondeo 2.0 Ghia|1960
489|2015|Ford Mondeo Style Tdci Estate|2700
487|2006|Ford Mustang V8 Roush Supercharged|15120
419|1991|Ford Orion Ghia I|4320
800|1955|Ford Popular Special|2268
802|1954|Ford Popular|3456
482|1996|Ford Probe 16V|2808
790|1991|Ford Sierra Sapphire RS Cosworth 4X4|27270
810|1991|Ford Sierra Sapphire RS Cosworth 4X4|23490
454|2006|Ford Streetka Winter|710
480|1961|Ford Thames Pick-Up|6912
493|1972|Ford Transit Pick-Up|6372
723|1963|Fordson Super Dexta Tractor|4644
631|1964|Greeves Silverstone|3888
542|1972|Hillman Hunter Saloon|1860
526|1955|Hillman Minx MK Viii|3024
497|1995|Honda Accord ES Coupe|760
622|2005|Honda Anf 125|1944
609|2001|Honda C90|1620
652|2002|Honda CB600|975
604|1982|Honda CB750K|2484
648|1991|Honda Cbr 400|2808
639|1997|Honda Cbr 600F|1296
645|1996|Honda Cbr Fireblade 900CC|2376
739|1999|Honda Civic VTI-S|5508
820|1998|Honda Integra Type R DC2|9288
465|2004|Honda Mobilio Spike|1760
612|1982|Honda Motocompo|4536
659|1985|Honda Ns 400 R|7776
647|1997|Honda Rvf 400|4860
520|2004|Honda S2000|9828
680|1975|Honda SS50|3780
664|1974|Honda XL100|2268
617|1980|Honda XL185|775
615|1987|Honda XL250|1728
463|1966|Humber Hawk|2916
621|2002|Italjet 125CC|1620
669|1971|Izh Jupiter 2|1080
545|1965|Jaguar 3.8 S-Type|1060
409|1969|Jaguar 240|8640
780|1973|Jaguar E-Type Series 3 V12 2+2 Auto|53000
758|1970|Jaguar E-Type Sii 4.2 2+2|28620
502|1998|Jaguar Sovereign 4.0 V8 Auto|2160
527|2006|Jaguar S-Type Xs 3.0 Auto|3564
532|1998|Jaguar XJ8 3.2 Auto|1560
819|1998|Jaguar XJ8 Auto|7668
787|1985|Jaguar XJ6 Siii 3.4 Auto|9288
817|2009|Jaguar XJ Sovereign V6 TD Auto|11124
462|2003|Jaguar XJ8 V8 SE Auto|2592
515|2003|Jaguar Xjr V8 Auto|5184
492|2003|Jaguar Xjr V8 S/C Auto|5292
818|1991|Jaguar XJ-S LE Mans Edition|9936
777|2006|Jaguar XK 4.2 Auto Convertible|10908
552|1998|Jaguar XK8 Coupe Auto|560
772|1959|Jaguar XK150 Fhc|48600
812|2009|Jaguar Xkr 4.2 Supercharged Auto|18792
525|2007|Jaguar Xkr 4.2 Supercharged|10476
546|2002|Jaguar Xkr 100|2268
624|1957|James Trials Bike|2754
473|2000|Jeep Cherokee 2.5|2808
673|1989|Kawasaki EL250|875
660|1987|Kawasaki Gpx 750R|1620
607|1977|Kawasaki Kh 250 B2|2375
662|1978|Kawasaki Kh 250 B3|1512
677|1975|Kawasaki KH400|4968
614|1993|Kawasaki KLR250|1188
640|1989|Kawasaki Zx 750|3672
656|1999|Kawasaki ZX600|2052
608|1956|Lambretta LD150|3348
550|1963|Lancia Flavia|2160
727|1993|Land Rover 110 Snatch|8100
721|1993|Land Rover Hybrid|4536
732|2013|Land Rover Defender 90 Hard Top|15660
464|1996|Land Rover Defender 90 TDI|6696
479|1993|Land Rover Defender 90 Truck Cab|4536
742|2007|Land Rover Defender 110|25920
724|2009|Land Rover Defender 90|13824
716|1989|Land Rover One Ten County D Turbo|4320
565|1965|Land Rover Series 2A|1860
430|1963|Land Rover Series Iia|10476
650|2000|Laverda 750S|2484
711|1950|Lea Francis 4-LIGHT Saloon|3348
667|2013|Lexmoto Arrow 125|275
619|2018|Lexmoto Fmr 125|525
761|1977|Leyland Princess 1800 HL|5400
478|2009|London Taxi Auto|1860
796|1994|Lotus Elan S2|6804
731|1991|Lotus Elan SE Turbo|6480
730|2002|Lotus Elise|11232
620|2001|Malaguti Yesterday|1134
446|1994|Mazda MX-5|3132
741|2001|Mazda MX-5|5292
548|2005|Mazda MX-5|960
453|1990|Mercedes 500 SL R129|8640
466|2002|Mercedes SLK 320|4104
725|1980|Mercedes 230C Coupe Auto|3888
521|1988|Mercedes 300CE Auto|6588
518|2001|Mercedes CLK 320 Elegance Auto|1460
536|2000|Mercedes CLK230 Kompressor Auto|1460
402|1982|Mercedes 240D W123|10908
734|1995|Mercedes E220 Auto|3456
762|2005|Mercedes G-Wagon AMG|34020
461|1987|Mercedes 420SEL Auto|5184
433|1991|Mercedes 300SL R129 Auto|9396
500|2002|Mercedes SLK 230 Kompressor Auto|2484
759|1960|MG A Coupe|14040
554|1973|MG B GT|1160
803|1974|MG B GT V8|7344
410|1968|MG B GT|7560
405|1972|MG B GT|4104
822|1964|MG B Roadster|10800
778|1972|MG B Roadster|11448
713|1974|MG B Roadster|4644
811|1978|MG B Roadster|5184
748|1980|MG B Roadster|5616
538|2001|MG F Steptronic|1360
452|2002|MG F Steptronic|1860
484|1958|MG Magnette|5616
425|1980|MG Midget 1500|5292
804|1994|MG RV8|15984
704|1935|MG Ta|4536
745|1947|MG TC|14688
794|1954|MG TF|12312
408|2004|MG Zr 160|8208
737|2001|MG ZS 180|2160
753|2012|Mini Cooper|9720
549|1998|Mitsubishi Lancer EVO V Gsr|2376
557|1972|Morris 6 Cwt Van|1960
709|1937|Morris 12 Hp|4212
447|1968|Morris 1100 MKII|3240
437|1936|Morris 10|4536
717|1969|Morris Ld|2592
755|1974|Morris Marina 1300 Van|9720
740|1971|Morris Minor Police Car|3564
429|1948|Morris Y Van|6480
498|1991|Nissan Bluebird Executive I|2808
458|1989|Nissan Bluebird Lxd Diesel|1860
481|1990|Nissan S-Cargo|3348
770|1994|Nissan Skyline R33 GT-ST|20520
637|1962|Norman Nippy Moped|825
750|1991|Peugeot 205 1.6 GTI|9720
795|1973|Peugeot 304 Convertible|4428
733|1994|Peugeot 106 Rallye|5832
531|2011|Peugeot 308 Sport Cc Hdi|1960
768A|1979|Porsche 911 930 Turbo|84510
509|1983|Porsche 944 Auto|3024
809|1989|Porsche 928 S4 Auto|8856
791|1989|Porsche 928 S4 Auto|9933
457|1987|Porsche 944 S|4860
744|2008|Porsche Boxster S 2.7 Tiptronic|10368
495|1997|Porsche Boxster|3564
439|1988|Porsche 944 S|5832
618|1962|Raleigh Roma|775
633|1964|Raleigh Runabout|1188
547|2009|Range Rover Sport HSE TDV6 Auto|1010
499|2003|Range Rover Vogue V8 Auto|2808
474|1991|Range Rover Vogue Turbo D|2060
471|2004|Range Rover Vogue V8 Auto|3240
450|1995|Reliant Robin LX|2592
715|1985|Reliant Scimitar SS1|2700
424|1990|Renault 5 TR|4104
806|1952|Riley Rme 1.5 Saloon|7668
406|1988|Rolls-Royce Silver Spirit|4536
735|1998|Rover 216 Cabriolet|2060
513|2001|Rover 75 Connoisseur Auto|710
528|2005|Rover 75 Connoisseur SE Tourer|4428
475|2003|Rover 25 Impression S3|1260
530|2001|Rover 25 Ixl Stepspeed|2160
413|1968|Rover 3.5 Coupe|11016
783|1993|Rover Maestro Clubman|2808
757|1997|Rover Mini Cooper|9612
752|1992|Rover Mini Era Turbo|20520
788|1998|Rover Mini Paul Smith|10584
451|1968|Rover P6 2000 SC|2700
431|1939|Rover P2 Coupe|7258
665|1959|Royal Enfield Crusader Sports|775
781|2011|Saab 9-3 Aero Carlsson Auto|18360
736|1993|Skoda Favorit Lxi Estate|760
445|1938|Standard Flying 9|1560
562|2003|Subaru Impreza Gx AWD|1360
468|1997|Subaru Legacy Gtb|5076
423|1993|Subaru Vivio|7992
683|1935|Sunbeam 16|2484
682|1938|Sunbeam A23 250cc|1188
765|1964|Sunbeam Alpine Mkiv GT|10584
602|1997|Suzuki Bandit Gsf 1200|1728
610|1983|Suzuki CL50|725
663|2003|Suzuki Gsf 600|875
661|2001|Suzuki Gsf 600|775
644|1990|Suzuki Gsx 750F|1404
643|1997|Suzuki Gsxr 600|2592
653|1986|Suzuki Gsxr 1100|3240
657|1989|Suzuki Gsxr 400|1728
658|1990|Suzuki Gsxr 400|2808
655|2000|Suzuki GSX-R750|2268
651|1986|Suzuki RG400|7560
563|1986|Suzuki SJ413|9612
629|1967|Suzuki T20 Super 6|2376
789|1961|Thames 400E|18576
726|1966|Toyota Corona RT40|4104
722|2011|Toyota Fj Cruiser Auto|17712
784|1979|Toyota Hiace Rio|6372
720|1998|Toyota Hilux 2.4 Turbo 4WD|19440
815|1982|Toyota Land Cruiser|22140
508|2003|Toyota Will Cypha|2160
426|1982|Triumph Acclaim Hls|4752
606|1970|Triumph Bonneville T120|5940
718|1978|Triumph Dolomite 1500 HL|2268
712|1973|Triumph GT6|9936
544|1968|Triumph Herald Saloon|660
523|1972|Triumph Spitfire MK Iv 1300|3348
403|1974|Triumph Stag Auto|12096
551|1971|Triumph Stag|1360
490|1974|Triumph Stag|10152
448|1980|Triumph TR7 Convertible|2484
749|1967|Triumph TR250|29592
766|1969|Triumph TR6|25650
746|1959|Triumph TR3A|12594.67
779|1965|Triumph TR4A|16308
438|1967|Vanden Plas Princess Limousine|4590
455|1989|Vauxhall Astra Convertible|1160
418|1991|Vauxhall Astra GTE|6048
404|1992|Vauxhall Cavalier Auto|3780
506|2000|Vauxhall Corsa GLS 16V|660
442|1962|Vauxhall Cresta Pa|5832
671|1961|Velocette Venom|4752
611|1976|Vespa Super 150|1458
460|1973|Volkswagen Beetle 1300|1160
522|2000|Volkswagen Beetle|1060
514|2001|Volkswagen Golf Cabriolet|610
519|2001|Volkswagen Golf GTI|4104
738|1988|Volkswagen Golf MKII Lhd|2808
443|2003|Volkswagen Golf V6 4MOTION|3672
816|2014|Volkswagen Transporter T28 Highline|27000
678|1974|Yamaha FS1E|8316
672|1975|Yamaha FS1E|3564
676|1976|Yamaha FS1E|4860
654|1989|Yamaha Fzr 1000|1512
641|1990|Yamaha Fzr 1000|1404
642|1995|Yamaha Fzr 600|1404
679|1977|Yamaha RD400|8208
623|1988|Yamaha TZR125|975
616|1989|Yamaha Xt 225 Serow|1944
674|1997|Yamaha YB1|3672
764||Caterham Super Sprint|11772`},
{sale:'2026-01',house:'Anglia Car Auctions',fees:'inc',name:'January 2026 Classic Cars',url:'https://angliacarauctions.co.uk/results/Classic/2741-31-Jan-2026',lots:`
589|1962|AJS Model 31|2268
635|2007|Alfa Romeo 147 Collezione|2268
452|2000|Alfa Romeo Spider Lusso T-Spark 16V|3240
592|1954|Ariel Red Hunter|975
705|1951|Armstrong Siddeley Whitley 18HP Limousine|4104
716|2007|Aston Martin V8 Vantage Roadster|22140
683|2005|Aston Martin Vantage V8|25056
627|1999|Audi 2.6 Cabriolet Final Edition|3024
440|2007|Audi RS4 Quattro|10152
658|2014|Audi RS6 Tfsi V8 Quattro Auto|29160
723|2008|Audi S6 V10 Auto Estate|8640
460|2007|Audi TT 3.2 V6 Quattro Convertible|5400
532|1999|Audi TT Quattro 225 BHP|760
625|1956|Austin A40 Countryman|2268
413|1961|Austin A40 Farina|6804
728|1955|Austin A135 Princess Limousine|7452
607|1959|Austin Healey Frogeye Sprite|2916
500|1979|Austin Morris Mini 850 Pick-Up|1860
409|1962|Austin Seven Mini|8640
616|1969|Bedford Pick-Up|5292
670|2008|Bentley Arnage T Auto|17280
465|1992|Bentley Mulsanne S|2916
684|1991|Bentley Turbo R Auto|13176
495|2003|BMW 318CI Sport Convertible|4320
490|2003|BMW 330CI Sport Convertible Auto|3888
537|1990|BMW 320I E30 Convertible|4644
599|1979|BMW R100 S|9180
602|1934|Buick Series 50 Saloon|6588
695|1973|Chevrolet Corvette Stingray Lhd|14472
412|1990|Citroen BX17 Tzd Diesel Turbo|3672
724|1972|Citroen DS20 Lhd|9720
618|1937|Commer Light Van|3888
555|1952|Corgi|1566
543|1999|Daimler Super V8 Auto|1360
693|2005|Dodge Ram SRT-10 Lhd|29666
595|1997|Ducati 748 Sps|6804
679|1989|Ferrari 328 Gtb|124200
680|1998|Ferrari F355 F1 Berlinetta|151200
443|1998|Fiat Coupe 20V|2700
415|1972|Fiat 500F|7344
691|1970|Fiat 500L Lhd|7776
717|1972|Fiat 500L|7992
427|1979|Fiat X1/9|3996
406|1984|Ford Capri 2.0S|6804
515|1970|Ford Cortina 1600E MKII|5076
433|1970|Ford Cortina 1600E|5400
462|2002|Ford Escort 55D Van|810
522|1991|Ford Escort 1.6I Cabriolet|760
482|1996|Ford Escort Calypso Cabriolet|1560
666|1994|Ford Escort RS Cosworth Monte Carlo|64260
444|1993|Ford Fiesta Freestyle|1560
710|2000|Ford Fiesta LX|3888
629|1999|Ford Focus 1.8 Ghia|2268
540|2000|Ford Focus 1.8 Zetec|710
700|2015|Ford Focus ST-3 Turbo|10908
720|1944|Ford Gpw Jeep Lhd|19710
405|1975|Ford Granada 3.0 Auto Coupe|9180
483|1993|Ford Granada 2.0 Scorpio Auto|2060
526|2006|Ford Ka Design|660
686|1966|Ford Lotus Cortina|35000
703|1926|Ford Model T Runabout Lhd|7668
646|1995|Ford Mondeo Ghia 24V Auto|1460
688|1992|Ford P100 Turbo Diesel Pick-Up|13608
647|1956|Ford Prefect Saloon|1960
531|2000|Ford Puma Millennium|560
631|2001|Ford Puma|1660
514|1985|Ford Sierra Ghia|1860
656|1985|Ford Sierra XR4I|11988
642|2006|Ford Streetka Ice|1860
706|1974|Ford Transit Mki Pick-Up|15984
612|1964|Ford Zodiac Mkiii|4320
601|1958|Heinkel Trojan|8100
668|1936|Hillman Minx|4752
498|1961|Hillman Minx|410
572|1996|Honda C90|1728
585|1987|Honda CB125 TD|275
582|1979|Honda CD185 Benly|1620
576|1974|Honda CD175|2808
573|1999|Honda C90M|2268
575|1980|Honda CR250 Elsinore|3024
563|1997|Honda Joker|800
480|1961|Humber Super Snipe Series Iii|8856
673|1923|Hupmobile R11 Tourer Lhd|7344
665|1961|Jaguar 3.8 MKII|16200
609|1967|Jaguar E-Type Series I 4.2 Roadster|39744
696|1968|Jaguar E-Type Series I 2+2 Lhd|27540
402|1969|Jaguar 420G Mkx|6048
643|1970|Jaguar 420G|2808
614|1964|Jaguar MKII 3.8|14256
641|2004|Jaguar S-Type V6 SE Auto|760
457|1998|Jaguar Xjr V8 Auto|1860
654|1995|Jaguar XJ-S 4.0 Convertible Auto|12852
430|1986|Jaguar XJ-S 5.3 He Convertible Auto|2160
432|2007|Jaguar XK 4.2 Auto|4860
632|1999|Jaguar XK8 4.0 Convertible Auto|1560
525|1998|Jaguar XK8 Coupe Auto|1660
636|1998|Jaguar Xkr 4.0 Auto|3348
644|1999|Jaguar Xkr 4.0 Auto|1960
708|2006|Jaguar Xkr 4.2 Coupe|18792
626|1998|Jeep Cherokee 4.0 Limited Auto|3132
605|1973|Jensen Interceptor Mkiii|16956
594|2001|Kawasaki ZX1200|3456
565|1961|Lambretta Li 125|4104
569|1967|Lambretta LI150|4590
505|1972|Lancia Flavia Coupe|3348
694|1987|Land Rover Defender 90 3.5 V8|16200
615|2016|Land Rover Defender 110 High Capacity TD|20520
671|1988|Land Rover Defender 110|12744
519|1996|Land Rover Discovery 300TDI Auto|4968
709|1998|Land Rover Freelander Xe Di|6264
659|1968|Land Rover Series Iia 109 LWB|21600
468|2002|Lexus SC430 Auto|3888
481|1985|Lotus Eclat Excel|7020
429|1999|Maserati 3200 GT|6588
467|2008|Mazda RX-8|3240
622|1993|Mercedes 220 Ce Auto|1860
448|1988|Mercedes 300 SE W126 Auto|4968
699|1989|Mercedes 420 Sec Auto|8100
512|1989|Mercedes 300 Te 4MATIC|810
521|2003|Mercedes CL500 Auto|1760
527|1999|Mercedes C200 Sport Auto|610
701|1992|Mercedes 300CE-24 Auto|6372
438|2001|Mercedes CL600 Auto|4320
478|2000|Mercedes CLK 230 Kompressor Auto|2268
640|1999|Mercedes CLK230 Avantgarde Convertible Auto|1560
407|2008|Mercedes CLK 200K Elegance Convertible Auto|5400
434|1990|Mercedes 190E 2.0 Auto|7128
546|1999|Mercedes E55 AMG Auto|1760
450|1989|Mercedes 190E Auto|4860
414|1992|Mercedes 190E Auto|5508
637|1997|Mercedes E200 Auto|760
431|1961|Mercedes Ponton 180B|7020
454|1983|Mercedes 280 SL R107 Auto|6480
638|1998|Mercedes S320 Auto|860
485|2002|Mercedes S500 Auto|1010
491|2004|Mercedes SL 350 Auto|2010
466|1992|Mercedes 300SL-24 Auto|5076
639|1990|Mercedes 300SL-24 R129 Auto|7128
441|1991|Mercedes 300SL-24 R129 Auto|6804
484|1998|Mercedes SLK 230 Kompressor Auto|760
451|1999|Mercedes SLK 230 Kompressor Auto|1410
423|1998|Mercedes SLK 230 Kompressor|3240
613|2007|Mercedes SLK280 Auto|1560
651|1981|Mercedes 300 Gd G-Wagon|9936
493|1972|MG B GT|1860
610|1963|MG B Roadster|18792
411|1972|MG Midget|4536
669|2003|MG SV X-Power|42120
634|2004|MG TF|1560
477|2001|Mini Cooper|1060
463|1997|Mitsubishi Shogun GLS V6 SWB Auto|4104
653|1970|Morris 6 Cwt Van|15228
721|1934|Morris 10/6 Saloon|4644
722|1936|Morris Eight|5400
436|1956|Morris Isis Series I|3780
425|1956|Morris Isis Series I|3888
424|1967|Morris Minor 1000 Traveller|6372
403|1969|Morris Minor 1000 Traveller|4104
455|1954|Morris Minor Split-Screen Saloon|3780
509|1965|Morris Minor Van|6000
597|1991|Moto Guzzi California II|925
528|1991|Nissan Figaro 1.0 Auto|1360
523|1998|Nissan Primera GT|560
598|1990|Norton Commander P53 Rotary|3240
611|1972|NSU 1200C|6588
501|1963|NSU Prinz 4|260
645|1993|Peugeot 309 GL Auto|1960
459|1992|Peugeot 205 Style Diesel|2268
617|1997|Peugeot 106 Xnd|1160
404|1998|Peugeot 106 Xr Quicksilver|4860
562|2004|Piaggio Vespa ET4|525
678|2011|Porsche 911 997 Turbo S|56160
707|2002|Porsche 911 Carrera 2 Tiptronic|12096
445|1990|Porsche 944 S2 Cabrio|4428
453|1990|Porsche 944 S2|8532
474|1993|Range Rover Classic Vogue SE Auto|7560
681|1994|Range Rover Lse 4.2 V8 Auto 756 Miles|119880
488|2004|Range Rover Vogue TD6 Auto|3888
469|2007|Range Rover Vogue TDV8 Auto|4320
464|2002|Range Rover Vogue V8 Auto|5832
502|1968|Renault 4|210
544|1996|Renault Clio Rsi|1560
534|1991|Renault Clio RT Auto|510
420|1966|Renault Gordini Dauphine|9288
497|2001|Renault Grand Espace Initiale V6 Auto|1960
603|1935|Rolls-Royce 20/25|17496
676|1959|Rolls-Royce Silver Cloud I|26136
698|1971|Rolls-Royce Silver Shadow I|15336
604|1973|Rolls-Royce Silver Shadow I|11448
542|1985|Rolls-Royce Silver Spirit|3996
624|2002|Rover 75 2.5 Connoisseur Tourer|4536
442|1998|Rover 216 Coupe|2808
628|2000|Rover 45 Ixs 16V|1960
499|1985|Rover 216 S|260
689|1938|Rover 10 Saloon|4212
685|2005|Rover 75 V8 Connoisseur SE|12960
476|2002|Rover 25 16V|760
518|1997|Rover 820 Vitesse Sport|560
529|1997|Rover 618I|560
690|1996|Rover Mini Equinox|7128
456|1995|Rover Mini Sprite|4860
677|1950|Rover P4 75 Cyclops|5616
421|1962|Rover P5 Saloon|4644
621|2000|Saab 9-5 SE Auto|4752
492|1996|Saab 900 SE Turbo|760
620|2001|Saab 9-3 SE Turbo|2592
725|1973|Saab 96 V4|6696
486|1992|Saab 900 Xs|1260
510|1990|Saab 900S 16V|660
507|1966|Seat 600D Lhd|1460
535|2006|Smart Fortwo Brabus Auto|3024
711|1954|Standard Ten Saloon|2916
504|1994|Subaru 284 4WD Pick-Up|960
719|1998|Subaru Impreza Sport AWD|13932
410|1989|Subaru Justy SL 4WD|3780
657|1965|Sunbeam Alpine GT Series Iv|10368
418|1963|Sunbeam Rapier Series Iv|5292
549|1992|Suzuki Cappuccino|3240
558|1983|Suzuki GS750|1944
593|1986|Suzuki RG125 Gamma|1944
506|1979|Talbot Horizon Ls|360
472|2001|Toyota Celica VVT-I Premium|2700
727|1994|Toyota Hilux 4X4 Pick-Up|13608
712|1986|Toyota Supra Auto|8424
417|1968|Triumph 2000 Auto|6048
608|1973|Triumph GT6 Mkiii|9720
516|1971|Triumph Herald 13/60 Convertible|1560
511|1970|Triumph Herald 13/60 Saloon|2160
704|1929|Triumph Seven Convertible|2160
718|1980|Triumph Spitfire 1500|4212
435|1974|Triumph Stag 3.0 Auto|9072
560|2013|Triumph Street Triple 675|2754
559|2013|Triumph Street Triple R 675|3132
570|1966|Triumph T10 Tina|1620
447|1980|Triumph TR7 Auto|1660
408|1971|Triumph Vitesse Convertible|5508
675|1991|Tvr V8S|15120
422|1935|Vauxhall 12/6 Dy|4968
524|2001|Vauxhall Astra Club 16V|760
533|2004|Vauxhall Astra Coupe Convertible|560
419|1986|Vauxhall Belmont 1.6L|5940
547|1990|Vauxhall Calibra 16V|3888
446|1994|Vauxhall Calibra 16V|4320
439|1992|Vauxhall Carlton CDI Auto Estate|2160
545|1993|Vauxhall Cavalier Diplomat Auto|2160
548|1993|Vauxhall Cavalier GLS Auto|1760
416|2001|Vauxhall Omega Cdx V6 Auto Estate|3132
475|1993|Vauxhall Senator Cd 24V Auto|3780
568|1972|Vespa 125|975
566|1975|Vespa Super|2160
473|1991|Volvo 940 GL Estate|1960
541|1989|Volvo 740 Gle Auto|660
520|1989|Volvo 440 Glt|710
426|1995|Volvo 850 T-5R Estate Auto|11016
538|1999|Volvo S40 T4 SE Auto|310
606|1973|Volkswagen Beetle 1303 S|10368
503|1971|Volkswagen Beetle 1200|4212
530|1994|Volkswagen Golf Avantgarde Cabrio|360
539|2001|Volkswagen Golf Cabriolet Avantgarde|560
536|1997|Volkswagen Golf Cabriolet|460
494|1989|Volkswagen Golf Driver MKII|960
496|1987|Volkswagen Polo C|3780
401|1958|Wolseley 1500|5076
577|1974|Yamaha FS1E|3564
578|1975|Yamaha FS1E|4428
579|1976|Yamaha FS1E|5292
587|1974|Yamaha RD250|4536
588|1981|Yamaha RD250|5400
596|2001|Yamaha Xjr 1300|1620
630|1991|Zastava Yugo 55 Lhd|2700`},
{sale:'2026-11c',house:'Anglia Car Auctions',fees:'inc',name:'November 2026 Classic Cars',url:'https://angliacarauctions.co.uk/auctions/2787-07-Nov-2026',lots:`
351|1968|Jaguar 240|8424
352|1982|Ford Cortina GL|4968
353|1969|Wolseley 1300|4428
354|1984|Citroen 2CV6 Special|5616
355|1972|Triumph 2.5 Pi MK2 Saloon|4320
356|1998|Toyota Starlet Sportif|2592
356A|1997|Rover 100 Ascot|2060
357|1973|Morris Marina 1.8 Sdl|3672
358|2006|Mercedes SL350 Auto|5508
360|1980|Triumph TR7 V8 Convertible|3348
361|1961|Rover P4 80|5184
362|1967|Vauxhall Viva SL|4212
363|1967|Morris Minor 1000|5508
364|1998|Bentley Arnage|11772
365|1962|Sunbeam Alpine|8208
366|1962|Alvis TD21 Series II|12096
367|1935|Vauxhall Fourteen-Six Saloon|2268
368|1978|Ford Capri II GL|4752
369|1999|Rover Mini Cooper Monza|7128
370|1947|Morris Half Ton Van|4320
371|1973|Volvo 1800ES|7776
372|2007|Maserati Quattroporte Auto|4968
373|1950|Jeep CJ3A|4320
374|1963|Volkswagen T2 Split Screen Camper Lhd|14040
375|2004|Honda Civic Type-R EP3|17388
376|1988|Volkswagen Transporter Pick-Up|4860
377|1998|Ford Fiesta Ghia X|1460
378|1979|Ford Capri 3.0|9288
379|1968|Morris Minor 1000|1660
380|1970|Austin 1100|3132
381|1993|Volkswagen Golf Clipper Cabrio|3672
382|2000|Jaguar XJ8 Auto|3672
383|1991|Mercedes 190D|3240
384|1966|Daimler 2.5 V8|5508
385|1995|BMW 320I E36 Convertible|2916
386|1992|Mercedes 300E Auto|1560
387|1996|Mazda MX-5 Merlot|4320
389|1966|Austin A40 Farina|3024
390|2003|Toyota Yaris T Sport|3564
393|2005|Mercedes SLK 200 Kompressor Auto|1060
394|1970|Triumph Herald 13/60 Convertible|2160
394A|1994|Mercedes C250 D|2700
395|1998|Volvo S80 T6 Auto|2376
396|1967|Morris Minor 1000|3564
397|1979|Rolls-Royce Silver Shadow II|5508
399|1973|Volkswagen T2 Camper Late Bay|3672
400|2005|BMW M6|13176
402|1988|Renault 5 TR|1960
403|1969|Austin 3 Litre|5616
404|1979|Austin Morris Mini 850|5832
405|2005|Porsche Boxster S 3.2|6264
406|2010|Mercedes CL500 Auto|7452
407|1998|Jaguar XK8 Convertible|3348
409|1992|Ford Granada Ghia I Auto|2160
410|2004|Bentley Continental GT|7668
412|1989|Volkswagen LT35 Dropside|5832
413|1971|Lincoln Continental|10260
414|1979|Rolls-Royce Silver Shadow II|1660
415|1930|Rover 10|3132
416|2002|Bentley Arnage R|11880
417|1963|Rover P4 95|2700
418|1996|BMW 318TI Compact|1660
419|1977|Triumph 2500S|14688
420|1973|Volkswagen Beetle|5400
421|2005|Mercedes CLK500 Avantgarde|6588
422|1981|Ford Cortina L|3132
423|2017|Vauxhall Astra Cdti Police|3166
424|1982|Rolls-Royce Silver Spirit|3564
426|1997|Bentley Turbo Rl|5292
427|1977|MG B Roadster|3888
428|2005|Toyota Hilux 250 Ex MWB|7884
429|1972|MG Midget|2060
430|1990|Toyota Land Cruiser|9612
431|1986|Austin Mini Mayfair|5292
432|1988|Mercedes 300SE Auto|860
433|1966|Ford Transit MK1|5508
434|1958|Morris Minor|5400
435|1994|Jaguar Sovereign|2268
436|1969|Morris Light Van|3348
437|1999|Range Rover P38 4.6|660
438|2004|Mini Cooper S|3996
439|2005|Mercedes SLK280|3024
442|1980|Rolls-Royce Silver Shadow II|2268
444|1966|Commer Qx Recovery Truck|8856
445|1968|Triumph Vitesse Convertible|4320
446|2002|Volkswagen Golf V5 Auto|2808
447|1996|Ford Escort Van 55D|1960
448|1976|Rolls-Royce Silver Wraith II|2060
449|1993|Land Rover Defender 110 Penman|13176
450|2006|BMW Z4 SE|2700
451|2002|Vauxhall Omega V6 Hearse|1760
452|1993|Volkswagen Transporter SWB|8208
453|1991|Land Rover 110 Tithonus|3240
454|1982|Triumph TR7 Convertible|4644
455|1981|Rolls-Royce Silver Spirit|2376
456|1998|Ford Mustang GT V8 Convertible|2484
457|1999|Range Rover P38 Vogue HSE|2060
459|1991|Volkswagen Polo GT|2592
460|1990|Renault 5 TR|4968
462|1954|Land Rover Series 1 86in|5400
463|1988|Austin Mini Designer|3888
464|1994|Mercedes E320 Auto|3672
466|2001|Range Rover P38 Dhse|4104
467|1964|Morris Fg K30 Truck|7236
468|1948|Rover 12|2700
470|1995|Land Rover Defender 110|4860
471|1963|Bedford Ca Truck|2592
472|1988|Ford Transit 120|3024
473|1987|Rolls-Royce Silver Spirit|2376
474|1984|Renault Fuego Turbo|3024
475|1975|Rover 2200TC|3564
476|1986|Toyota MR2 AW11|3780
477|1994|Land Rover 110 Tithonus|1860
478|1980|Land Rover Series 3 Lightweight|1360
479|1969|Rover 2000 TC|1460
480|1978|Mercedes 280SL|4536
481|1952|Austin Sheerline|3240
482|1947|Armstrong Siddeley Typhoon|560
483|1973|Sunbeam Rapier|1160
484|1973|Reliant Scimitar GTE|2060
485|1997|Vauxhall Calibra|1260
486|1973|Daimler Double Six Auto|2060
487|1964|Volvo 121 Amazon|1110
488|1964|Singer Vogue Auto|660
489|1968|Austin 6CWT Pick-Up Project|960
491|1999|Reliant Robin LX|860
492|1990|Ford Fiesta XR2I|2484
493|1969|Commer Pb Motor Caravan|460
494|1936|Bedford Truck|4212
495|1977|Land Rover Series 3 Santana Lhd|1510
501|2005|Suzuki TU250 Grasstracker|1404
502|2001|Ccm 604 E Supermoto|1512
503|1983|Honda TLR200|1188
504|1983|Honda XL500R|1890
505|1979|Honda XL125 S|1350
506|2002|Ccm 604 E Sport|2052
507|2000|Yamaha YZ80|975
508|1993|Yamaha TT250R|1296
510|1975|Yamaha TY80|825
511|1988|Neval 650 Combination|2052
512|1976|Honda Goldwing GL1000|2160
513|1985|Honda VF750 Sabre|675
515|1982|Honda CX500 Turbo|3888
517|1979|Kawasaki Z1300|4644
519|1977|Suzuki AP50|2430
520|1969|Triumph T100S|2484
522|1991|Harley-Davidson XLH1200 Sportster|2376
524|1953|Moto Guzzi Falcone Sport|8856
526|1964|Matchless G2CSR|1674
527|1985|BMW R45|1890
528|1973|Kawasaki Z1|4374
530|2002|Honda XRV750 Africa Twin|3132
531|2010|Triumph Tiger 1050|1836
532|2007|Kawasaki Kle 650|1188
533|2011|Honda Vfr 1200F|2052
534|1988|Honda VFR750F|2160
535|1994|Kawasaki ZZR1100|1080
536|1998|Honda CBR900RR Fireblade|3348
537|2001|Suzuki Gsx R1000|3348
538|1997|Ducati 748 SP|6048
539|2007|Mv Agusta F4 1000 R|5940
540|2019|Honda Z125 Monkey Bike|2500
543|1957|Lambretta Ld 150|875
545|1961|Piaggio Vespa 150|1512
546|2010|Harley-Davidson Xl 1200X Forty-Eight|5724
547|1966|Lambretta Li 150 Special|3564
548|1993|Yamaha FS1E|2430
549|1956|Lambretta 150|1836
550|1959|Triumph 3TA|1836
551|1963|Lambretta Li 125|3186
552|1950|BSA M20|4212
553|2007|Honda Anf 125|1890
554|1996|Suzuki Gn 250|1134
555|2012|Sinnis Spirit 125|675
556|1975|Kawasaki F9 Big Horn 350|2592
557|2001|Moto Roma Road Runner 100|425
559|1985|Honda CH125 Spacy|1836
560|1965|Velocette Vogue|1512
602|1979|Leyland Mini 1275 GT|5508
603|1984|Volkswagen Golf GTI Campaign MK1|10692
604|1988|Ford Escort XR3I|20088
605|1964|Ford Consul Cortina|4644
606|1980|Honda Accord Auto|3240
607|1961|Ford Consul Convertible|7992
608|1988|Nissan Silvia S12 Turbo|5130
609|1971|Land Rover Series 2A|16740
610|1958|Morris J-Type Van|9828
611|1976|Morgan Plus 8|25920
612|1990|Volkswagen Golf GTI MK2|3240
613|1982|Austin Mini Hatchback|3672
614|1972|MG B GT|6480
616|1985|Vauxhall Cavalier Sri|12528
617|1991|Volkswagen Golf GTI Sportline|14580
618|1968|Morris Minor 1000|9936
619|1953|MG TD MKII Competition|14472
620|1965|Morris Mini Cooper S MK1|30348
621|1960|Austin Healey Frogeye Sprite|10044
623|1969|Daimler V8 250|8640
624|1965|MG B Roadster|10152
625|1989|Volkswagen Golf GTI MK2|14364
626|2001|Mercedes SLK 230 Kompressor Auto|4752
627|1990|BMW 525I SE Auto|4536
628|1969|MG C GT|10692
629|1968|Triumph 2.5 Pi MK1|13176
630|2002|Land Rover Defender 90 TD5|14364
631|1998|BMW 840CI Auto|23976
632|1968|Morris Mini Cooper S MKII|19008
633|1952|MG TD|13176
635|1980|Ford Escort RS2000|37152
636|1991|Ford Escort RS2000|12204
637|1958|Austin Healey 100/6 BN4|35100
639|2003|Mercedes SL55 AMG Auto|18360
640|1988|Mercedes 300SL R107|37800
641|1950|Vauxhall Velox|8856
642|1984|Volkswagen Beetle|9720
643|1951|Ford V8 Pilot Police Car|20736
644|1946|Rover 10 P2|7452
645|1978|Toyota Carina 1600|16416
646|1974|Triumph TR6|16416
647|2000|Bentley Arnage Red Label|28728
648|1989|Mercedes 300SL R107 Auto|18360
649|1958|Land Rover Series 1 109in Pick-Up|11664
650|2007|Audi R8 4.2 Quattro|37152
651|1972|Ford Escort Estate|10800
652|2002|Ferrari 360 Modena|54648
653|2006|Mazda MX-5|4536
654|2006|Chevrolet Corvette|15120
658|1978|Toyota Celica TA23|14040
659|1988|Audi Quattro Turbo|36180
660|2005|Bentley Continental Flying Spur|15660
661|1980|Ford Cortina GL|6588
662|2003|Porsche 911 996 Carrera 2|20304
664|1991|Mercedes 420SEL Auto|8640
665|1950|Land Rover Series 1 80in|14000
667|1970|Aws Shopper Goggomobil|2268
671|1982|Morgan 4/4|7938
672|1985|Mercedes 190E 2.3 16V Cosworth|22914
673|1973|Ford Cortina 1600L MK3|5616
674|1984|Land Rover Series 3 SWB|11664
675|1960|Alvis TD21|36180
676|1991|Rover Mini Mayfair|8316
677|1988|Volkswagen Caravelle|8424
678|1929|Citroen AC4 Torpedo|7560
679|1987|Mercedes 500SEC|11016
680|1930|Chevrolet Series Ad Phaeton|4536
681|2015|Suttol 7 Sports|6210
683|1966|Ford Mustang Convertible Auto Lhd|19872
684|2001|Maserati 3200 GT Auto|5940
685|2005|Bentley Arnage T|18900
686|1968|Volvo 121 Amazon Estate|12960
687|1964|Ford Galaxie|7344
688|1967|Daimler 2.5 V8|5616
689|2013|Land Rover Defender 110 Station Wagon|21168
690|1989|Jaguar Railton F28 Fairmile|6696
691|1976|Ford Granada Ghia Auto|19170
692|1989|Jaguar Xjs 3.6|8316
693|1989|BMW 325I E30 Cabriolet Auto|14148
`},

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
900|2001|Ford Crown Victoria Auto|4500`},
{sale:'2026-04',house:'Mathewsons',fees:'sold',name:'April 2026 Classic Vehicles',url:'https://www.mathewsons.co.uk/auction/details/-april-classic-vehicles--memorabilia-auction?au=118',lots:`
4|1932|Triumph Xo|2200
6|2000|Jaguar XJ8 Auto|6800
11|1960|Durkopp Diana|1800
13|1975|Teal Four Seater|7000
14|1979|Fiat 131 Sport|11900
17|2007|Jaguar XK Auto|6750
20|1976|Kawasaki|7200
22|2010|Yamaha Yzf R1|4750
24|1994|Ducati 916|7000
26|1990|Alfa Romeo Spider Veloce Graduate|10250
30|1998|BMW Z3|3600
32|1989|Peugeot 309 Sr Injection|2500
40|1979|Suzuki|3000
44|1975|Land Rover 109in 4 Cyl|9000
46|1997|Honda SLR650|1600
49|1993|Peugeot 205 Xad GL|4400
50|1976|Ford|4000
52|1997|Suzuki|2020
54|2007|Mini Convertible|800
56|1998|Suzuki Gsxr 750|2800
58|1952|Land Rover Series 1 80in|9000
62|2005|MG TF Spark 135|7000
64|2009|Land Rover Range Rover Sport HSE TDV8 A|5600
66|1983|Volkswagen Golf GTI|11400
67|1996|Ford Transit Auto-Sleeper Flair|6900
70|1967|Ford Anglia Super|10000
73|1976|Triumph Spitfire 1500|12800
74|1934|Austin Ruby|3100
76|1947|Humber Snipe|3500
77|1978|Kawasaki|4800
78|1994|Mercedes C250 D|2200
82|1973|Bond Bug 700 ES|6400
84|1995|Harley-Davidson|4000
85|1935|Austin Seven Ruby|4300
86|2009|Alfa Romeo 159 Ti Jtdm|3000
88|1969|Rover 3500|4500
89|2002|Peugeot 406 Gtx Hdi|790
92|2002|Yamaha Fzs 600|1500
100|1936|Velocette|5000
104|1979|Honda|2200
105|1953|Ford Prefect|5000
106|1971|Honda|2000
108|1990|Jaguar XJ-S Auto|1650
113|2004|BMW 325 CI Sport Auto|4100
114|1971|Mercedes 280S Auto|14250
116|1998|Triumph Trident Sprint|1000
118|1972|Austin 1300|8000
120|2012|BMW K 1600 GT|4150
122|1979|Yamaha|3000
126|1985|Honda|950
128|1964|MG Midget|3600
132|1999|Rover Mini Cooper Sports|12500
134|2009|Fiat Panda Active Eco|1000
136|2007|Jaguar X-Type V6 SE|3200
138|1954|Chevrolet GMC|24750
139||Jawa 500 Speedway|1800
140|2021|Garelli Ciclone Dark|800
142|1968|Lambretta Sx 200|5200
146|1978|Triumph Dolomite Sprint|11750
148||Nick Green Ta Kit Car|500
154|2011|Land Rover Range Rover Sport Stormer TD|2000
155|1996|Ford|2300
156|1997|Mercedes CL 420 Auto|6500
162|2021|Garelli Ciclone Dark|750
164|1995|BMW K75RT|1550
165|2006|Aston Martin DB9 Volante|18000
166|1990|Beta Zero|850
168|1995|Mitsubishi Galant 2000 Turbo|2200
170|2009|Citroen C6 Lignage Hdi|3400
172|1993|Toyota MR2 GT|3600
174|2000|Skoda Felicia Pick-Up 1.9D|3600
176|1988|Mercedes 420 Sec Auto|7300
178|1986|Honda Acty Van|3500
180|1976|Triumph Dolomite 1850 HL Auto|6600
184|1971|Honda Cb 500|5000
186|1973|Volkswagen 1303 Super Beetle|4000
192|1968|Lambretta SX150|3400
196|2009|Jaguar X-Type SE Auto|2300
198|1980|Triumph TR7 Convertible|7100
200|1980|Austin Morris Mini|8000
202|1975|Honda Cd 175|1200
207|1991|Mercedes 190E 2.6 Auto|7100
212|1972|BSA A75|7000
213|2006|Volkswagen Passat W8 4MOTION|4800
214|1969|Morris Minor 1000|2900
216|1996|Ford Freda|6000
220|1972|Honda N600 Deluxe|3900
222|2001|Maserati 3200 GT|6900
226|1956|BSA|1200
229|1972|Triumph Stag|9200
230|1972|Triumph Trident|4100
232|2006|Audi A4 S Line Fsi Auto Non-Runner|600
236|1973|Honda|1750
238|1983|Land Rover 88in 4 Cyl|7500
242|1994|Toyota Celica GT-4|7700
244|1978|Honda|3000
246|1981|Citroen Cx Familiale|19000
248|1995|Scorpa 255 Trials Bike|750
250|2001|Mazda MX-5 Conran Platinum|3000
252|1976|International Harvester Tractor|4400
254|1999|Mercedes CLK 320 Elegance Auto|900
255|1974|Honda TL125|3200
256|1999|Mercedes SLK 230 Kompressor Auto|1500
262|1997|Toyota Hilux Surf TD Auto|5800
263|2002|Porsche Boxster|3700
266|1980|Land Rover|7000
268|2003|Subaru Impreza WRX Turbo|5100
272|2001|Vauxhall Omega MV6 Auto|1700
274|1963|Wolseley 6/110|5900
280||Kawasaki Kx 60|500
282|1973|Triumph TR6|9000
284|1979|Ford Escort 1600 Sport|9500
286|1975|Reliant|12600
288|1998|Peugeot 306 Cabriolet|500
290|2004|Honda Nx 400|1400
292|1962|Trojan 603|10100
296|2000|Porsche Boxster S Tiptronic|6800
297||Fordson Standard N Tractor|1150
299|1977|MG Midget 1500|3700
302|1998|Audi Cabriolet 1.8|2700
303|2007|Mazda MX-5|3050
304|1964|Bentley S3|20500
306|1972|Fiat 500L|3600
308|1971|Fiat 500L|4000
312|2007|Jaguar Xkr 4.2 Auto|11250
314|2014|Mercedes C220 AMG Sport|1700
316|1964|Triumph Herald 1200|2800
320|2004|MG ZT+ V6 190|2800
323|1974|Ford Cortina MK3 1600 L|875
325|1988|Ford Sierra RS Cosworth|24250
326|1980|Honda CX500|1900
330|1997|Rover 825 Sterling Auto|4700
332|1978|Chevrolet GMC|4100
333|1973|MG B GT|14100
340|1999|Volkswagen Polo 1.4 CL|3150
341|2005|BMW 630I Auto|1900
342|1978|Vauxhall Viva 1800 GLS Auto|11400
344|1992|Mercedes 300E Auto|2300
348|2004|Volvo C70 T Collection|850
350|1979|Honda|2100
351|2010|Mercedes C63 AMG Auto|16500
352|2000|Land Rover Range Rover 30TH Anniversary|8000
354|1977|Massey Ferguson|11100
360|1999|Jeep Wrangler 4.0 Sahara|2100
362|1975|Triumph TR6|16000
363|1980|Suzuki|500
364|1973|Hillman Avenger|6200
370|2003|Daihatsu Charade SL|700
372|1979|MG Midget 1500|2000
374|1975|Ducati 250 MK3|3900
378|2007|Jaguar S-Type Xs TD Auto|7000
382|1958|Vanden Plas Princess DS7 Saloon|4000
384|2005|Suzuki Wagon R+|2500
386|1961|Rover 100|4750
388|1991|Yamaha Town Mate T80|1300
392|1982|Ford Capri L|3200
396|1999|BMW 318 CI|2300
398|1980|MG B GT|3200
400|1961|Volvo|7500
404|1963|Morris Minor 1000|4300
408|1995|Land Rover 90 Defender County Sw TDI|8500
410|2008|Mercedes|5600
411|1974|Triumph TR6|11100
412|1955|Morris Minor 1000|2700
414|1974|Suzuki GT550|4500
418|1984|Tiger Hawk Kit Car|7200
420|1981|Kawasaki|1100
422|1975|Ford Escort 1300E|16500
424|2003|Suzuki Jimny Jlx|2800
426|1977|Saab 96 V4|9100
432|1997|Rover 825 Sterling|2900
434|2004|Rover 25 Sxi CVT|400
436|1995|BMW 320 I|4100
440|2001|Porsche Boxster|3000
442|1965|Ford Cortina|10000
446|1984|Rover 3500 Vanden Plas EFI Auto|23200
456|1974|Yamaha FS1|5300
458|2003|Land Rover Defender 90 TD5 County|10125
464|1959|Matchless|2300
466|1960|Bianchi Bernina|1600
468|1958|Jaguar XK|7250
470|1956|Bianchi Tonale|2100
472|1963|Ducati 98T|1700
480|1961|Norton|1600
484|1983|Opel|19000
488|2003|Mercedes SLK200|2100
490|1996|Kawasaki ZX600|900
492|1965|Humber Imperial|7500
494|2008|Jaguar XK Auto|3400
498|1997|Rover 100 Ascot SE|1050
500|2002|Land Rover|1900
502|2004|Jaguar Xjr V8 Auto|4900
506|1990|BMW 318 Is|7000
510|1995|MG MGF|2800
514|1950|Ford Prefect|2000
516|1980|Austin Morris Mini 1000|2700
520|1985|Audi Coupe GT5 S|6750
522|1966|Morris Minor 1000|5800
524|2008|Mercedes Vito 115 Sport CDI|2600
526|1967|Triumph|2600
534|1980|MG Midget 1500|3400
536|1997|Rover MG RV8|5750
537|1985|Suzuki TS 125|3300
538|1987|Rover 213 SE Auto|2700
540|2007|Mini Cooper S|1800
542|2003|Jaguar S-Type V6 SE Auto|4300
546|1982|Honda|1300
549|1938|Allis Tractor|1000
550|1982|Honda CBX550|3700
552|1998|Fiat Coupe 20V Turbo|2100
554|1993|Ford Granada Ghia I Auto|1700
560|1995|Volkswagen Corrado VR6|8400
564|1989|Volvo 340 GL|5200
566|1985|Yamaha|1700
577|1973|Volkswagen Karmann Ghia L|12750
582|1966|Singer Gazelle|3800
586|1970|Wolseley 18/85|3200
590|1967|Massey Ferguson|17300
592|1964|Singer Gazelle|3400
594|2000|Jaguar S-Type V8 Auto|2400
595|2010|Fiat Panda 4X4|800
596|1998|Vauxhall Corsa Breeze Hi-Torq|850
597|2014|Vauxhall Astra Vxr|4900
599|1966|Volkswagen Karmann Ghia|10250
606|1952|Austin|6900
607|1979|Honda|900
610|1934|Austin Seven|7250
612|2005|Daihatsu Copen|1800
614|1990|Saab 900 I 16V Convertible|2200
616|1967|Volkswagen 1500|9800
618|2002|Rover 25 Impression S2|1000
620|1999|Honda CR-V ES|1100
622|2005|Porsche 911 Carrera 2 S|19900
626|1972|Triumph Stag|4900
630|2018|Honda 420|3200
632|1987|Bentley Mulsanne|3300
636|1994|Volvo 480 GT|2300
638|2014|Renault Master LL35 Business Dci|14700
642|2004|Rover Streetwise SE|3000
644|1997|Rover Coupe Auto|3100
648|1999|Nissan Almera Ambition|700
656|1956|Ford|7000
660|2009|Mini Cooper S|2400
662|2005|Volvo S60 D5 SE|2500
666|2009|Mercedes C320 Sport CDI Auto|3900
668|1996|Mercedes C180 Classic|1900
672|1995|Rover 620 SI Auto|2500
674|2008|Volvo C70 Sport TD|1450
678|1953|Ford Prefect|2900
688|1968|Morris Minor 1000|3300
690|2004|Audi A2 TDI SE|2000
692|1977|Morris Marina 1.8 Sdl|4500
696|2014|Citroen Nemo 660 Enterprise Hdi|3000
700|1953|Ford Prefect|3600
702|1981|Ford Fiesta Popular Plus|3700
704|1964|Ducati|3500
706|1960|Wolseley 1500|1100
708|2008|Ford Transit Camper|4600
710|1960|Triumph|13000
712|1995|Mazda MX-5|7100
714|2004|Porsche Boxster S Tiptronic S|5800
716|1993|Audi Coupe E|3800
718|1987|Rover 213 S|1500
720|1995|BMW 316 I SE|3700
722|1995|Tvr Chimaera|10250
724|1977|Triumph Stag Auto|12750
726|1982|Ford Fiesta Popular Plus|3550
728|1982|Suzuki Katana|3000
729|1958|MG Magnette|13100
732|1969|Ford Cortina|9000
736|1981|Beauford Open Tourer|7250
740|1976|Ford Escort L|8500
742|1972|MG B GT|6500
744|1985|Mercedes 280 Te Auto|14750
746|1990|Toyota Corolla GL|3600
752|1987|Ford Orion Ghia I|4400
754|1978|Kawasaki|6500
756|1990|Peugeot 205 GTI|10000
760|2006|Jaguar XJ Executive Tdvi Auto|2000
762|1993|Ford Escort RS 2000|7750
764|2008|Volkswagen Urban Fox|2300
768|1982|Honda|2950
776|1989|Lotus Elan SE Turbo|7600
778|2003|Yamaha Fzs 600 Cafe Racer|3800
780|1959|Morris|4200
782|1970|Triumph 1300|700
784|2000|Rover 75 Connoisseur SE Auto|5000
786|2003|BMW Z4 2.5I Auto|2200
790|2009|Mercedes E350 Sport CDI A|2000
792|1973|MG B|8100
794|1990|Rover Mini Cooper|9500
796|1977|Triumph Stag|9000
797|2007|Volkswagen Beetle|4900
800|2004|Lexus SC430 Auto|3100
802|1958|Matchless|4000
806|1971|Land Rover|10000
808|2009|Maserati Granturismo V8 Auto|13207
814|1957|Rover 75|850
820|1956|Daf Truck|4600
822|1963|Massey Ferguson|7750
824|1999|Porsche 911 Carrera|9000
826|1965|Morris Mini Cooper|2800
828|1984|Ford D Series|2000
832|1985|Ford Escort XR3I|8500
834|1966|Sunbeam Alpine|9100
836|1978|Triumph Stag|16100
838|1976|Vespa (Douglas)|2500
840|2002|BMW M3|14750
841|2002|Vauxhall Frontera Limited Dti|1600
842|1972|Austin Maxi 1500|2800
846|1950|Ford V8 Pilot|5500
850|2003|Ford Focus RS|11500
852|2000|Mitsubishi L200 4WD Turbo Diesel|1900
854|1974|Humber Sceptre|5000
856|1994|Honda CBR900RR|1750
858|1985|Honda Civic Crx|10000
860|1961|Morris Minor 1000|5750
861|2007|Audi TT Fsi|700
862|1975|Jba Falcon|4400
864|1991|Nissan Micra Ls|1000
865|1991|Ford Sierra Sapphire Cosworth|27500
868||Kawasaki Ke|700
873|1979|Austin Morris Mini Rally Car|12500
874|1952|Fordson Light Van|6800
876|2008|Toyota RAV4 Xtr D-4D|800
880|1965|Ford Cortina Super|4000
882|2015|BMW F 700 Gs|3300
892|1977|Honda|1400
893|1997|Suzuki Gs 500|300
894|1972|Triumph|4600
896|1988|Ford Escort RS Turbo|10400
898|1990|Pontiac Fiero|7200
899|1978|Alfa Romeo 2000 Spider Veloce|13000`},
{sale:'2026-03b',house:'Mathewsons',fees:'sold',name:'March 2026 Classic Vehicles',url:'https://www.mathewsons.co.uk/auction/details/-march-classic-vehicles--memorabilia-auction?au=117',lots:`
2|1986|Toyota MR2|3200
4|2007|Porsche 911 Carrera 2 Tiptronic S|14500
6|1994|Volkswagen Corrado 16V|5000
7|1996|Rover Mini Equinox|6500
8|1967|Yamaha YCS1|1800
12|1976|Piaggio Vespa Rally|3900
16|1970|Lambretta|1600
20|1975|Vauxhall Viva E|6200
21|1977|Toyota Hiace|150
24|1966|Hillman Imp|3300
26|1931|Austin|2500
27|1961|Vauxhall Cresta Pa|12250
28|2006|Mercedes E320 CDI Avantgarde Auto|1300
32|1990|Daimler 4.0 Auto|5100
34|2001|Toyota Land Cruiser Amazon V8|10500
38|1936|Riley Lynx|14500
42|1974|MG B GT V8|11000
44|1978|Jaguar XJ 4.2 C Auto|16250
46|2006|Mazda MX-5|2800
48|2009|Aston Martin Vantage V8 Auto|24250
52|1979|Toyota Celica GT|7500
56|1955|Land Rover|14500
57|1970|Austin 3 Litre|8250
58|1967|Vauxhall Victor Deluxe|6200
62|1981|Rolls-Royce Silver Shadow II|9400
64|2001|Mercedes E430 Elegance Auto|4300
66|1980|Honda CB400N Super Dream|1600
70|1988|Nissan Bluebird Executive I|16400
72|2012|Land Rover Range Rover Evoque Pure|6300
74|2013|Mercedes SLK55 AMG Auto|30250
76|2008|Toyota RAV4 Xtr D-4D|1200
78|2014|Ktm 390 Duke|1200
80|2003|MG TF|1400
84|2014|Ford Transit Connect 240|3200
86|1999|Yamaha|1000
88|1936|Austin Morris|5500
89|1984|Honda V65 Magna|3100
90|1954|Sunbeam Talbot 90|4000
92|1970|Jaguar E Type|43200
94|1960|Austin A40 Farina|3800
96|1990|Mercedes 308D Ice Cream Van|8600
98|1991|Peugeot 205 GTI|17900
100|1961|Royal Enfield Crusader Sport|2100
102|2003|Volvo V40 SE Estate|1200
104|1972|Land Rover|11200
106|2003|Citroen Saxo Vtr|1700
110|1960|Matchless G3 350|2400
114|1972|Ford Escort|14600
116|1981|Yamaha|1600
120|2002|Peugeot 406 Coupe|1600
124|1968|Land Rover|5500
126|1971|Triumph TR6|23000
128|2006|Ford Mondeo ST Tdci|2400
129|1994|Kawasaki EL250|270
130|2003|Honda Vfr 800|2300
132|1962|Lambretta|3600
134|1979|Honda|2550
139|1981|Kawasaki|1600
140|1982|Honda|2400
142|1974|Ford Escort Camper Van|4600
146|1973|Yamaha FS1|7600
148|1985|Austin Mini Mayfair|3900
154|1972|Triumph T100C|3900
156|1990|Suzuki SJ413 Jx|4100
158|1963|Morris|5500
160|1951|Ford V8 Pilot|6100
164|1965|AJS|2150
166|2007|Honda Civic Type-R GT|3800
168|1963|Jaguar Mkx|16000
170|2006|MG TF|1300
172|1975|Triumph TR6|7000
174|2022|Bateson TR76|6400
176|1984|Volkswagen Golf GTI|7300
178|2011|Volkswagen Golf GTI Edition 35|10100
184|2016|Ktm 390 Duke|600
186|2004|Ford Focus ST170|3900
188|2010|Suzuki Grand Vitara SZ5 Ddis|1450
190|1957|MG A Coupe|8000
192|1970|MG Midget|5600
196|1958|Morris Minor 1000|7000
198|1993|Citroen BX19 GTI|8000
200|1994|Mercedes E280 Auto|4600
204|1934|Matchless D80|5800
206|1979|Opel Monza Auto|3700
210|1963|Rover 95|2200
216|1992|Subaru 4WD Pick Up|5300
222|2002|Suzuki Cafe Racer|3000
226|2007|Audi A8 SE TDI Quattro Auto|2600
228|1973|Volkswagen 1300 Beetle|7700
230|1992|Alfa Romeo Spider 2.0|7100
232|1974|Yamaha|2800
236|1957|Triumph|2000
242|1986|Honda VF1000RF|6100
246|1977|Suzuki Gs 1000 Et|2600
248|2001|Land Rover Defender 110 TD5|11100
250|2002|BMW R1150GS|1900
256|1956|Morris Minor|3200
260|1963|Land Rover Series 2A Forward Control|15100
262|2005|Ford Focus Ghia|1650
266|1975|MG B GT|7000
268|1995|BMW 525 I SE|2600
270|2005|BMW M3|8500
274|1967|Morris Minor 1000|4400
276|2000|Volkswagen Golf V6 4MOTION|2100
280|1978|Suzuki|2100
282|1964|Morris Mini|4050
284|1961|Land Rover|8100
288|1981|Austin Allegro L|9000
292|2015|Land Rover Defender 90 Hard Top|15100
294|1992|Lotus Elan SE Turbo|5000
296|2007|Audi TT Quattro|3600
299|1972|Triumph Spitfire|2100
303|1999|Land Rover Discovery V8|13900
306|1961|Morris Mini Minor|6800
308|1951|Austin Sheerline|10100
310|2023|Ford Transit Courier Limited|10000
312|2005|Ford Mondeo ST220|6200
316|1966|Raleigh Runabout|850
318|1981|Austin Mini|4000
320|1966|Raleigh Runabout|500
322|1982|Gori|1050
323|1949|Austin A40 Devon|5100
325|1967|Fiat 850|3800
330|2006|Ford Fiesta ST|5000
334|2002|Toyota Hilux Vx 4WD|9600
338|2008|Subaru Impreza WRX Sti Type-Uk|7450
340|1992|Rover 216 Cabriolet Auto|750
344|1980|Ford A Series|10400
346|1965|Jaguar 3.4/340|20500
350||Massey Ferguson 135|11150
352|2012|Land Rover Range Rover Sport HSE Sdv|9900
354|2015|Land Rover Range Rover Autobiography SDV8|38500
356|1963|Gentry Tm|5700
360|1953|Morris|9000
362|1978|Volkswagen Pick-Up|3300
366|2012|Audi A3 TDI|2200
368|1946|Jaguar|6000
370|2008|Alfa Romeo 159 Ti V6 JTS|3500
372|1996|Ford Escort Ghia Cabrio|500
374|2000|Toyota Hilux 4X4 Ex TD|9000
380|1959|Standard|1700
382|1957|Norton|7900
384|2019|Harley-Davidson Iron 883|5500
386|1970|BSA|1800
388|1991|Ford Sierra Sapphire Cosworth|19000
390|2002|Mercedes CLK 320 Elegance Auto|2000
392|2002|Land Rover Range Rover SE Auto|4700
394|2003|Alfa Romeo|4900
396|1968|MG Roadster|7100
398|2008|Mazda MX-5 Icon|1700
400|2000|BMW M Coupe|35000
402|1972|Volkswagen Motor Caravan|10500
404|1997|Bentley Turbo R LWB|10000
406|1953|Ford Prefect Hillclimb Car|6750
410|2018|Vauxhall Vivaro 2700 Cdti|11000
412|1988|Ford Escort XR3I|6200
416|2007|Mercedes C320 Elegance CDI|20000
420|2004|Morgan Roadster|20000
424|1964|Citroen|9800
426|2004|Bentley Continental GT Auto|11000
428||Peel P50 Replica|2750
430|1989|Renault 25 Gtx Auto|1750
432|1947|Morgan 4/4|16250
436|1991|Volkswagen Motor Caravan|5200
440|1985|Lotus Eclat Excel|7000
442|1965|Honda|1000
444|1991|Mercedes 190E Auto|2200
446|1996|Vauxhall Calibra SE5|3250
447|1937|Norton|5000
452|1996|Subaru|4000
454|1977|Range Rover Dakar 4X4|3000
456|2003|Mercedes SLK 230 Kompressor Auto|4300
460|1976|Kawasaki|2500
462|2017|Mercedes A Class|12000
470|2021|Garelli Ciclone Scout|900
472|1969|Honda ST50 Monkey Bike|2400
474|1985|Ford Escort RS Turbo|20500
480|1938|Morris|4000
482|1972|Ford Capri 3000 GT Xlr|14000
484|1990|Ford Sierra Laser Estate|2100
488|1979|Malaguti|1300
490|1959|Austin Healey Sebring Sprite Replica|5200
492|1982|Mazda 929 Estate|10000
494|1976|Ford Capri II Ghia Auto|9200
496|1997|BMW Z3|1900
500|1983|Austin Mini 1275 GT|8000
502|1967|Vauxhall Viva Deluxe|2400
504|1997|Subaru Forester GLS Auto|700
506|1999|Ford Escort 55TD|1850
508|2005|Audi S4 Quattro|3800
510|1951|Armstrong Siddeley|4300
512|2009|BMW 120I SE|2300
520|1961|Daimler SP 250|17500
522|2002|BMW 318 CI|1300
524|1995|Mercedes 310 Van|6100
528|1932|Douglas 6|4200
530|1967|Rover 3 Litre|6000
532|1954|BSA|2300
534|2004|Subaru Impreza Gx Sport AWD|2700
536|1955|Triumph|1000
544|2000|Mercedes CL 500|4800
546|1972|Ossa Mar 250 Trials Bike|1350
548|1939|Triumph Dolomite|36000
550|1959|Matchless|2000
552|1982|Honda|920
554|1961|Ariel Arrow SS|1800
560|1958|Rover 105|6300
562|2004|Ford Mondeo ST220|3700
566|1983|Rolls-Royce Silver Spirit|10100
570|2001|Rover 75 Club Auto|3700
572|1959|Norton Manx Racer|7500
574|1992|Lotus Elan SE Turbo|4800
576|2010|Mini Cooper Graphite|3700
580|1954|Armstrong Siddeley Sapphire 346|6600
582|2006|Fiat Panda Dynamic Multijet|1600
584|2008|Land Rover Defender 90 Pick-Up|13750
586|2005|Fiat Ducato Camper Van|9000
588|1988|Mitsubishi L200 4X4|3600
590|2000|Volkswagen Golf GTI Turbo|3700
596|2002|Ford Maverick V6 Auto|1300
598|1956|Hillman Minx|4100
599|1971|Sunbeam Stiletto|3300
602|1992|Peugeot 205 Gentry Auto|4500
604|2005|Piaggio Vespa Gts 250|800
606|1984|Yamaha Rd 125 Lc|2800
608||Atul Rik Tuk-Tuk|5300
610|2007|Jeep Cherokee Limited CRD|3250
614|1972|Triumph Stag|8700
616|2008|Subaru Outback|5700
618|2005|Jaguar S-Type V6 SE Auto|5300
620|2006|Mazda MX-5|2100
624|1926|Morris Cowley Sport|5500
626|2005|Audi TT 3.2|2700
632|1990|Lotus Elan SE Turbo|4900
634|1947|Douglas 350T|2200
636|1991|Lotus Esprit Turbo SE|18450
638|1968|Morris Minor 1000|800
640|2000|Chevrolet Corvette|10000
642|1967|Triumph Tiger Cub|3200
644|2003|Mazda MX-5 Angels|850
646|1978|MG Midget 1500|3500
652|1955|Austin A30|3900
654|1998|BMW M3 EVO E36|23500
656|2007|Audi TT Quattro Coupe|3700
660|1994|Vauxhall Corsa Ls Auto|1800
662|1983|Mini Hustler|5100
666|2009|Fiat 500 Lounge|1800
668|1961|Singer|3600
670|1966|Morris Minor 1000|7600
674|1955|Ariel Red Hunter 500|2900
676|1994|Rover Metro 1.1 Gta|2100
678|1972|Triumph TR6|12600
680|1984|Mazda RX7|5800
682|2012|Jaguar Xf Luxury V6 Auto|4000
684|1978|MG B|12100
686|1958|Bentley S Type|14100
688|1997|Aston Martin DB7 Auto|7750
690|1979|Yamaha RD250|2300
692|1974|Puch|200
694|1966|Fiat 850|11750
696|2006|Porsche Cayman S Tiptronic S|6700
698|2001|Vauxhall Vectra Sri 150|2000
700|2015|Maserati Ghibli V6 Auto|20250
702|1984|Ford Capri Injection|14200
704|1979|Honda|1700
710|1984|Honda XL250R|3500
714|1995|Vauxhall Corsa Merit Auto|1800
716|1965|Triumph Tiger 90|4300
718|2006|Volkswagen T-Porter T30 130 TDI SWB|4400
720|1963|Wolseley 1500|4800
722|1998|BMW 318 Is Auto|5000
724|1979|Yamaha YB100|2250
726|1978|Triumph Stag|15500
732|1972|Vauxhall Victor 2300|10000
734|1959|BSA Bantam D7 175|1650
736|2007|Citroen C5 Vtr Hdi|675
738|2007|Mercedes S320 CDI Auto|2900
741|1998|Nissan Elgrand|1000
742|2007|Toyota Land Cruiser Invincible D4-D|7250
748|1950|Lancia Ardea|5000
750|1994|Vauxhall Calibra 8V|3600
752|1957|Hotchkiss Willys Jeep|14250
756|2002|MG ZT+ 190 2.5 V6|2750
760|2012|Toyota GT86 D-4S Auto|6605
766|1971|Triumph Vitesse MK2 Convertible|10200
768|1992|Ford Granada Ghia I|1800
770|2001|Land Rover Discovery TD5 S|1700
772|1987|Citroen 2CV6|5100
776|1992|Rover Mini Mayfair|3900
777|1994|Toyota Landcruiser II|14000
780|1996|BMW 320 I SE Auto|3900
786|1976|MG B|5600
787|1971|MG B Roadster|5500
790|1977|Honda CB400F|4000
792|2006|Land Rover Range Rover Sport|2500
794|1972|Rolls-Royce Silver Shadow|5300
796|2000|Volkswagen Transporter TD SWB|2400
798|2004|Audi A6 Allroad 4.2 V8 Quattro A|3600
800|2000|BMW Z3|7750
802|2006|BMW 750LI|4050
806|2012|Ford Transit Connect|5500
807|2003|Volkswagen Beetle|8200
808|1963|Sunbeam Alpine|4800
810|1972|Volkswagen Marathon Beetle|5000
814|2005|Bentley Continental GT Coupe Automatic|7750
820|2004|Ford Focus Zetec 1.8|2200
824|1978|Yamaha XT500|5400
826|1997|Harley-Davidson Flsts|5000
827|2003|Mercedes SLK200|1600
830|2007|Audi TT Fsi|800
832|1968|Volkswagen Beetle|6400
833|2001|Ford Fiesta Freestyle|1200
834|1998|Mazda B2500 4WD Crew Cab Pickup|10100
836|1996|Suzuki GSXR1100|4100
838|1951|Triumph|1500
840||Yamaha TY175|2100
842|1999|Ford Mondeo Ghia|1600
844|2019|Dacia Duster Comfort Tce|6500
846|2011|Ford Fiesta S1600|3100
848|2012|Hyundai Veloster Sport Gdi|2500
850|1969|Austin Healey Sprite|1200
852|1974|Datsun 260Z|9200
854|1966|Volkswagen Beetle|2000
856|2020|Rover Mini|2400
860|1975|Morris Mini 1000|6700
862|1973|Land Rover|6600
866|1963|Austin Mini|7000
868|2011|Saab 9-3 Linear SE Turbo|2600
870|1973|Lotus Elan + 2S 130|11000
874|1953|Austin A40 Somerset|4000
880|2000|Honda Vfr 800|3200
882|1950|BSA C11 250|1600
884|2003|Porsche 911 Carrera 2|13300
886|1971|Lotus Seven Series 4|9000
892|2005|Skoda Fabia Vrs TDI|2000
896|1985|Panther Kallista 1.6|5100
898|1968|Bedford Tk|13250
899|1995|Volkswagen Golf GL|400
900|2014|Abarth 500|5300`},
{sale:'2026-02b',house:'Mathewsons',fees:'sold',name:'February 2026 Classic Vehicles',url:'https://www.mathewsons.co.uk/auction/details/-february-classic-vehicles--memorabilia-auction?au=115',lots:`
2|2007|Vauxhall Movano 3500 Cdti LWB|3500
10|1990|Rover Mini Mayfair|4400
12|1964|Humber Sceptre|9900
14|1960|Morris Minor|1100
16|2003|BMW Z4 2.5I|2400
18|1976|Rolls-Royce|20000
20|1981|Kawasaki|950
24|1997|Rover Mini Cooper|10100
26||Honda TL 125|1700
28|1995|BMW 323I Auto|4100
30|2004|Smart Roadster 80 Auto|3100
32|1998|Land Rover Discovery V8I A|4500
40|2003|Ford Streetka|1000
42|2015|Mini Countryman Cooper Sd ALL4|3600
46|1998|BMW 523I SE Auto|4120
47|2024|Maxus Deliver 9 Lux|16900
48|2004|Kawasaki ZR1200|1950
54|1938|Alvis 4.3|24500
56|2005|BMW 630I Auto|3100
62|2004|Ford Mondeo Estate ST220|1800
64|1938|MG Midget|11400
69|2001|Maserati 3200 GT Auto|3800
70|1974|Moto Guzzi 125 Trail|1600
72|1977|Suzuki Ap 50|2400
74|1977|Suzuki TS 125|1700
80|1986|Toyota|1400
82|1972|Puch|1600
84|1990|Honda SA50|500
86|1964|Raleigh Runabout|800
92|1988|Land Rover 110 V8 Sw|9400
94|1980|Austin Morris Maxi 2 1750 L|3700
96|2005|MG ZT+ Turbo|2200
98|1986|Toyota Celica Supra Auto|13300
100|2022|Royal Enfield Classic 350|3000
102|1979|Toyota Celica ST|1900
104|1977|Ford Capri II GL|8500
106|1993|Land Rover 90 Defender Turbo|4500
108|2005|Proton Jumbuck GLS|380
110|1970|Triumph Trophy|4600
114|1981|Moto Guzzi With Sidecar|2800
116|1973|Moto Guzzi Nuovo Falcone|2500
117|1949|Riley Rmc|23750
118|2001|Piaggio Vespa ET4|775
120|2004|Mercedes S500L Auto|8500
122|1954|Iso Sport 125|1900
124|1980|Ford Capri Ghia Auto|3600
126|1971|Laverda Sf|3100
132|2005|Suzuki Grand Vitara 16V SE|3650
134|2007|Ford Sportka SE|1300
139|1960|Triumph TR3|8600
140|1965|Mercedes 230 S|6900
142|2000|Saab 9-3 SE Turbo|750
144|1978|Porsche 924|1600
148|1990|Toyota MR2|8700
152|1980|Midas Bronze|5000
154|1925|Francis Barnett|2000
156|1978|Kawasaki KH400|5850
158|1995|Volkswagen Golf GL|650
162|2004|Bentley Continental GT Auto|10500
164|1999|Jaguar S-Type V6 SE Auto|1200
166|1986|Yamaha|4800
168|2004|Land Rover Range Rover Vogue V8 Auto|2600
174|1996|Aston Martin DB7 Auto|10500
178|1950|Bedford Pcv Van Float|1700
180|1934|Rolls-Royce|9400
182|1988|Mitsubishi Cordia Turbo|800
184|1975|BMW|3000
186|1985|Ford Capri Laser|8500
188|1980|Ford Escort 1300 Sport Rally Car|10750
192|2006|Jaguar X-Type V6 SE Auto|7100
194|1990|Ducati|2000
198|2006|Audi S4 Quattro Auto|7000
200|1996|Vauxhall Corsa Premier|2200
202|1996|Ford Escort RS2000|6600
204|2003|Porsche Cayenne S Tiptronic|900
206|1960|Rover 80|1200
210|2000|Tvr Tuscan MK1|35500
212|1976|Suzuki|2100
214|1996|BMW 523I SE|2400
216|1992|Talbot Express Rambler|6600
218|1979|Ford Granada L|2600
220|2022|Solis 16 Tractor|5500
222|1999|Morgan Plus 8|28000
224|1964|Sunbeam Alpine|3600
226|2004|MG TF 135 Cool Blue|1900
228|1991|Rover Mini Cooper|5400
229|1997|Ford Fiesta Ghia|1500
230|2003|BMW Z4 2.5I|1200
232|1985|Volkswagen Scirocco GT S|6100
234|2001|Mercedes SL280 Auto Designo|7500
236|1995|Rover|18400
240|1987|Land Rover Defender|8900
242|1980|Ford Escort RS Custom|32500
244|1952|Jowett|3000
246|1953|Citroen|7250
250|2008|Land Rover Defender 90 Xs Sw SWB|18400
252|2008|Bentley Continental GT Speed A|20000
254|1968|Triumph Herald 13/60|3100
256|1969|Trabant 601 S Saloon|7100
264|2000|Audi TT Quattro (225 BHP)|2400
266|2003|Jaguar S-Type V6 Auto|1100
270|1976|Suzuki GT380|3800
274|1987|Volkswagen Golf GTI|2800
276|1998|Alfa Romeo Spider T-Spark 16V|1200
280|2008|Ford Fiesta ST|1800
284|1988|Citroen 2CV6 Special|6000
286|1988|Vauxhall Astra S Merit|5000
288|2001|Peugeot 206 LX|3000
290|1967|Gilbern|7000
296|2007|Mazda MX-5|2600
298|2010|Chrysler 300C CRD Auto|2000
299|2006|Saab 9-5 Aero Auto|900
310|2005|Saab 9-3 Linear S-A|2900
312|1984|Saab 99 GL|7300
316|1993|Mercedes 300D Diesel Auto|1100
320|2009|Mini Cooper S Camden|2000
322|1999|Rover Mini Paul Smith|5100
325|1968|Jaguar E Type|9600
326|1989|Land Rover 90 Diesel|21000
328|1956|Austin A30|4200
330|1998|BMW M Roadster|13300
332|2003|BMW M3|23000
334|2016|Land Rover Range Rover Sport HSE Sdv|12000
336|1973|Jensen-Healey|4350
338|2007|BMW Z4 Sport|950
342|1988|Mercedes 190|5500
344|1997|Rover Mini Cooper|12000
346|1979|Lada 1600 ES|5850
348|1935|Singer 9 Ifs Saloon|2900
350|1949|Riley|8600
352|1964|Bentley|20000
356|1961|Austin Healey|35000
360|2003|Porsche Cayenne S Tiptronic|3100
364|1973|Jaguar|45250
366|2010|Peugeot 308 GT Cc Thp 156|1300
370|2009|BMW 325I SE Touring Auto|5600
372|1973|Jensen-Healey|8250
376|1976|Norton Commando MK3 850|6000
378|1917|Albion|22500
380|1990|Ford Escort Bonus Diesel|3700
382|1986|Citroen 2CV6 Special|13000
384|2013|Land Rover Defender 90 Hard Top TD|20250
386|2004|Rover 75 Classic Cdt|2100
394|1993|Rover Mini British Open Classic|6200
396|1954|Triumph|3800
398|1964|Singer Gazelle|3200
400|1948|Vauxhall|5100
402|1997|Volvo V70 TDI|3700
404|1969|Rover 3.5 Litre|20500
408|2000|Porsche Boxster|3800
412|1960|Massey Ferguson|14500
416|1998|Ford Fiesta Ghia|750
420|1969|Morris Minor 1000|2000
424|2009|Mini Cooper S|1700
426|2013|Land Rover Defender 90 Xs TD|20500
432|2004|Jaguar|9200
436|1971|Ford Cortina 2000 Gxl|8100
440|1973|Rover 2000 TC|7500
450|1991|Subaru 284 4WD Pick Up|10300
452|1966|Morris Minor 1000|1500
454|1999|Volkswagen Polo 1.4 CL|3400
458|1988|Ford Sierra LX|2700
460|2009|Saab 9-3 Linear SE 1.8T|1100
462|1951|MG|12000
466|1977|Ford Capri II S|6650
476|2005|Volkswagen Golf GTI Auto|2600
480|1985|Opel Monza Gse 3.0E Auto|2000
482|1955|AJS 500|2400
484|1978|Rolls-Royce|6200
486|1966|Ford Cortina|16500
490|2015|Vauxhall Astra Excite|1150
492|1976|Ford|7500
494|2005|Lexus SC 430 Auto|3100
500|1985|Lambretta|3500
504|2010|Ford Transit 115 T350L Rwd|1800
506|1992|Mercedes SL 500 Auto|6900
512|1986|Porsche 924 Auto|5800
514|1990|Toyota MR2|1300
516|1999|Rover 825 Sterling|3800
518|1995|Fiat|8000
520|2007|Porsche Cayman|6400
524|2009|Dodge Nitro Sxt CRD|1100
526|2006|Mazda MX-5 Sport|3200
534|2007|Land Rover Range Rover Vogue SE A|3200
536|1974|Honda|2700
540|1971|Morris Minor 1000 Traveller|25200
544|1989|Austin Mini 1000 City E|2400
550|1988|Austin Mini Designer|5100
552|1972|Austin Mini|3100
554|1996|BMW 320 I SE Auto|3200
570|2008|Land Rover Defender 90 Hard Top|16400
574|1928|Humber|4800
576|1963|Velocette|5900
580|1959|Borgward T5|7000
582|1982|Ford Cortina L|4800
584|1990|Saab 900 T16S Convertible|2550
586|1942|Buick Special|15400
590|1992|Rolls-Royce Silver Spirit II Auto|1900
592|1951|Alvis|5300
594|1989|Peugeot 405 MI16|1200
598|1964|Honda|4900
601|2004|Isuzu Trooper Duty Dt LWB|2500
602|1957|Austin|4400
608|1979|Austin Morris Mini Clubman|6900
612|2000|MG MGF Steptronic|1500
614|1998|Rover Mini Cooper|12750
616|1983|Austin Mini 1000 City E|6500
620|1990|Rover Metro Gta|4000
622|1956|Wolseley|3800
624|1978|Ford Escort RS|29500
632|2001|Vauxhall Vectra Cdx|1600
634|2003|MG TF|900
638|1984|Porsche 928 S Auto|5000
642|1991|Suzuki|2500
646|1932|Triumph|5400
648|1956|Austin A40|3800
650|2000|Porsche 911 Carrera 4 Tiptronic S|12250
652|2002|Volkswagen Golf TDI SE|3500
656|2003|BMW 730D Sport Auto|4800
660|1976|Rolls-Royce|7700
662|1983|Suzuki|1400
664|1932|Rolls-Royce|5900
666|1934|Austin|3300
672|1996|Tvr Chimaera|10700
674|2005|Renault Clio Renaultsport 182 Trophy|7900
676|2006|Jaguar XJ Executive Tdvi Auto|2900
682|2003|Toyota|1200
684|1972|Ford Escort|25000
690|2007|Mercedes SLK 350 Auto|5300
694|1976|Yamaha|4500
696|1949|Ferguson Tractor|2500
708|1973|Vanden Plas 1300 Princess Auto|7250
710|1997|Yamaha|4900
712|2000|Saab 9-3 S Turbo|3700
720|2002|Renault|3700
724|2020|Ford Ranger Wildtrak|8000
726|2005|Audi A4 SE TDI CVT|2200
732|1968|Morris Minor 1000|3600
734|1962|Malanca Vispetta|1100
736|1963|Lambretta|4100
738|1986|Mercedes 500 Sec Auto|8300
740|2012|Piaggio Vespa Gts 300 Super Sport|2000
744|2002|Maserati 3200 GT|6000
746|1971|Kawasaki|2600
748|1979|MG B|7100
750|1997|Rover Mini Cooper|9000
752|1982|BMW|3000
756|1958|Greeves|2200
766|1968|BSA|1300
768|1974|Triumph Stag Auto|7600
770|2004|Ford Focus Ghia|2700
772|1935|Austin 10|4600
774|1979|Citroen 2CV|2900
776|1971|MG B|8100
778|2005|Land Rover Defender 90 TD5|22250
780|1985|Ford Escort RS Turbo|15200
782|1990|Volkswagen Polo C|900
786|2006|Land Rover Freelander Freestyle TD|1600
788|1968|Jaguar 3.4/340|6700
792|1971|Austin Mini 1000|17000
794|2004|Mercedes CLK 200 Kompressor Elegance|3500
796|1974|Morris Marina 1.8 TC|7900
798|2016|Chevrolet Camaro 50TH Anniversary|19750
800|2014|Vauxhall Astra Vxr|7000
802|1931|Radior|1150
804|1998|Triumph 900 Thunderbird|3300
806|1961|Riley|9600
810|1964|BSA Bantam|1850
812|1984|Alfa Romeo GTV6|16400
814|1975|Leyland Cars Princess 1800 HL|5100
816|1954|Morris J Van|13750
820|1966|Kawasaki|3500
822|2017|Fiat 500L Pop Star|1100
824|1999|Mercedes Vito 113|2200
828|1954|MG TF|19000
830|2003|Suzuki Alto GL|1300
832|1956|Ford Prefect|4700
834|1991|Daihatsu Sportrak Eli|3600
836|1977|Yamaha|1500
840|1996|Volvo 850 SE Auto|1800
844|1993|Honda CBR900RR Fireblade|4500
846|1958|Land Rover 88in 4 Cyl|8100
850|1961|Austin|3600
856|1995|Mercedes SL280 Auto|2500
858|2008|Land Rover Range Rover Vogue TDV8 A|1900
860|1990|Vauxhall Cavalier L|1700
862|1972|Land Rover 88in 4 Cyl|6000
866|2001|Volvo C70 T 20V Auto|500
872|2005|Mercedes SLK 350 Auto|3400
873|1980|Yamaha Rd 125|3600
874|1957|Morris Minor 1000|1300
876|1955|Austin A30 Seven|1500
878|1988|Yamaha|2500
880|1956|AJS|2000
882||Jaguar XK150|7000
884|1979|Talbot Sunbeam Lotus|17600
886|1999|Bentley Arnage Auto|11500
892|2004|Ford Focus Sport Tdci|3300
896|2006|Jaguar X-Type V6 SE Auto|1700
899|1994|Mercedes C200 Auto|2200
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
