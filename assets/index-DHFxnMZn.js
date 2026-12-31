(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var o={light:`#fbc6b4`,tan:`#eeb193`,mid:`#d9977f`,dark:`#a86a55`},e=(e,t,n,r,i,a=.1)=>({pace:e,shoot:t,pass:n,def:r,control:i,gk:a}),t=(e,t,n,r,{bio:i,...a}={})=>({name:e,num:t,face:null,placeholder:!0,stats:n,look:r,...a,...i&&{bio:{ms:i[0],en:i[1]}}}),n=(e,t,n,r={})=>({skin:o[e],hair:t,hairColor:n,eye:`#33282a`,...r}),i=[{id:`tiger`,name:`TIGER TEKKERZ`,short:`TTZ`,school:`SMK Kampung Dato Harimau`,crest:`crest-tiger.png`,color:`#fbb80f`,dark:`#1d1a16`,accent:`#e8157b`,tagline:{ms:`Tiada yang mustahil!`,en:`Nothing is impossible!`},rating:{atk:86,mid:88,def:79},kit:{style:`tiger`,body:`#fdb913`,sleeve:`#1d1a16`,mark:`#14110d`,shorts:`#211d18`,sock:`#1d1a16`,sockTop:`#fdb913`,boot:`#fdb913`,number:`#d8262c`,under:`#fdb913`},light:`#fdb913`,tactic:{style:`short`},art:`sq-tiger.webp`,artPos:`50% 30%`,taunt:{ms:`Harimau sudah bangun. Bersedia!`,en:`The tiger is awake. Get ready!`},gkKit:{style:`tiger`,body:`#8363bd`,sleeve:`#1d1a16`,mark:`#14110d`,shorts:`#46309a`,sock:`#46309a`,sockTop:`#8363bd`,boot:`#5aa8dc`,number:`#ffffff`,under:`#46309a`,gloves:`#f6f2fa`,longSleeve:!0},power:{ms:`NGAUMAN HARIMAU`,en:`TIGER ROAR`,art:`roar.webp`,sfx:`ROARRR!`},goalArt:{Umar:`goal-umar.webp`,Farhan:`goal-farhan.webp`,Syed:`goal-head.webp`},saveArt:`save-tiger.webp`,winArt:`win.webp`,players:[{name:`Saga`,num:1,face:`face-saga.webp`,star:!0,bio:{ms:`Tenang menghadapi cabaran`,en:`Calm under pressure`},stats:e(.62,.3,.6,.5,.5,.88),look:{skin:o.dark,hair:`afro`,hairColor:`#17110f`,eye:`#7a5a78`,brow:8,slit:!0,h:1.05}},{name:`Wei`,num:3,face:`face-wei.webp`,stats:e(.74,.4,.66,.68,.62),look:{skin:o.light,hair:`wei`,hairColor:`#6a5f5c`,eye:`#3a2d2a`,smile:!0,mole:!0,bareKnee:!0,h:.97}},{name:`Syed`,num:2,face:`face-syed.webp`,star:!0,bio:{ms:`Tembok pertahanan`,en:`The defensive wall`},stats:e(.72,.5,.68,.92,.62),look:{skin:o.mid,hair:`swept`,hairColor:`#43170f`,eye:`#2a1c1c`,h:1.09,stern:!0}},{name:`Hafiz`,num:4,face:`face-hafiz.webp`,stats:e(.68,.4,.64,.76,.58),look:{skin:o.light,hair:`sprout`,hairColor:`#17141a`,eye:`#2a2526`,h:1.02}},{name:`Kamil`,num:5,face:`face-kamil.webp`,stats:e(.73,.4,.66,.7,.6),look:{skin:o.light,hair:`neat`,hairColor:`#7c5652`,eye:`#2c2222`,h:1}},{name:`Eric`,num:6,face:`face-eric.webp`,stats:e(.74,.58,.76,.74,.7),look:{skin:o.light,hair:`tufts`,hairColor:`#17141a`,eye:`#201c1e`,mouth:`open`,brow:12,h:.99}},{name:`Danish`,num:8,face:null,placeholder:!0,stats:e(.74,.6,.76,.64,.72),look:{skin:o.tan,hair:`soft`,hairColor:`#211b22`,eye:`#33282a`,h:1}},{name:`Farhan`,num:10,face:`face-farhan.webp`,star:!0,captain:!0,bio:{ms:`Bijak, cool, berkepimpinan`,en:`Smart, cool, a born leader`},stats:e(.82,.86,.94,.55,.93),look:{skin:o.light,hair:`farhan`,hairColor:`#17141c`,eye:`#6fae3f`,eyeTop:`#2f6fa8`,slit:!0,brow:12,h:1}},{name:`Ah Chun`,num:11,face:`face-ahchun.webp`,star:!0,bio:{ms:`Rasional, stamina tinggi`,en:`Rational, endless stamina`},stats:e(.88,.74,.84,.5,.84),look:{skin:o.light,hair:`bowl`,hairColor:`#46672c`,eye:`#2b2a2c`,glasses:!0,mouth:`flat`,h:1}},{name:`Umar`,num:9,face:`face-umar.webp`,star:!0,bio:{ms:`Nakal, aktif dan berani`,en:`Cheeky, restless, fearless`},stats:e(.95,.92,.68,.35,.84),look:{skin:o.light,hair:`umar`,hairColor:`#7d5753`,eye:`#8f9468`,eyeTop:`#6f7550`,bandage:!0,mouth:`grin`,brow:16,h:.95}},{name:`Akmal`,num:7,face:`face-akmal.webp`,stats:e(.88,.7,.72,.45,.74),look:{skin:o.light,hair:`mop`,hairColor:`#a3535a`,eye:`#1d181c`,bigEyes:!0,h:.91}}]},{id:`barbarian`,name:`BARBARIAN FC`,short:`BBR`,school:`SMK Seri Giga`,crest:`crest-barb.png`,color:`#c8304f`,dark:`#4a1524`,accent:`#e8b64a`,tagline:{ms:`Johan zon musim lalu`,en:`Reigning zone champions`},rating:{atk:87,mid:83,def:86},kit:{style:`plain`,body:`#c04a63`,sleeve:`#c04a63`,mark:`#4f1a29`,shorts:`#692737`,sock:`#692737`,sockTop:`#fbf7fb`,boot:`#cf4157`,number:`#4b1826`,under:`skin`,trim:`#ffffff`},light:`#ff8ba3`,tactic:{form:`4231`,style:`direct`},art:`sq-barbarian.webp`,artPos:`50% 27%`,taunt:{ms:`Huh. Selamat berjaya. Kamu akan perlukannya!`,en:`Huh. Good luck. You will need it!`},gkKit:{style:`plain`,body:`#571826`,sleeve:`#fbf7fb`,mark:`#c04a63`,shorts:`#cf4a66`,sock:`#cf4a66`,sockTop:`#fbf7fb`,boot:`#571826`,number:`#f0788f`,under:`#fbf7fb`,trim:`#e0607a`,gloves:`#b39a5c`,longSleeve:!0},power:{ms:`LIBASAN KAPAK`,en:`AXE STRIKE`,art:`power-barb.webp`,sfx:`SWOOOSH!`},goalArt:{Taufan:`goal-barb.webp`,Luqman:`power-barb.webp`},saveArt:`save-barb.webp`,winArt:`power-barb.webp`,players:[{name:`Zarif`,num:1,face:`face-b1.webp`,star:!0,placeholder:!0,bio:{ms:`Rekod tanpa bolos tertinggi`,en:`Clean-sheet record holder`},stats:e(.62,.3,.6,.5,.5,.92),lowWeak:!0,look:{skin:o.light,hair:`shaggy`,hairColor:`#17151d`,eye:`#4d86bd`,half:!0,mouth:`flat`,h:1.06,stern:!0}},{name:`Haikal`,num:3,face:null,placeholder:!0,stats:e(.75,.4,.64,.74,.6),look:{skin:o.tan,hair:`spiky`,hairColor:`#241d22`,eye:`#33282a`,h:1.02}},{name:`Rayyan`,num:5,face:`face-b5.webp`,star:!0,captain:!0,placeholder:!0,bio:{ms:`Pemain pertahanan terbaik`,en:`Best defender award`},stats:e(.76,.55,.7,.95,.66),look:{skin:o.light,hair:`buzz`,hairColor:`#c98079`,eye:`#e08a22`,h:1.1,stern:!0}},{name:`Iskandar`,num:4,face:null,placeholder:!0,stats:e(.7,.4,.62,.8,.56),look:{skin:o.mid,hair:`neat`,hairColor:`#241d22`,eye:`#33282a`,mouth:`flat`,h:1.06}},{name:`Jiven`,num:2,face:null,placeholder:!0,stats:e(.76,.4,.64,.72,.6),look:{skin:o.dark,hair:`tufts`,hairColor:`#17141a`,eye:`#33282a`,h:1.02}},{name:`Khai`,num:6,face:null,placeholder:!0,stats:e(.72,.55,.74,.78,.68),look:{skin:o.tan,hair:`buzz`,hairColor:`#5b413c`,eye:`#33282a`,stern:!0,h:1.03}},{name:`Wafi`,num:8,face:null,placeholder:!0,stats:e(.76,.64,.74,.66,.7),look:{skin:o.light,hair:`spiky`,hairColor:`#5b3a35`,eye:`#4a3431`,h:1}},{name:`Adam`,num:10,face:`face-b10.webp`,star:!0,placeholder:!0,bio:{ms:`Sentiasa cari jalan ke depan`,en:`Always finds a way forward`},stats:e(.9,.78,.88,.55,.88),look:{skin:o.light,hair:`bun`,hairColor:`#241d1e`,eye:`#33282a`,mouth:`flat`,h:1.02}},{name:`Luqman`,num:7,face:`face-b7.webp`,placeholder:!0,stats:e(.88,.72,.72,.48,.76),look:{skin:o.light,hair:`soft`,hairColor:`#17141a`,eye:`#33282a`,mouth:`open`,h:1}},{name:`Taufan`,num:9,face:`face-b9.webp`,star:!0,placeholder:!0,bio:{ms:`Tendangan paling berkuasa`,en:`The most powerful shot`},stats:e(.88,.95,.68,.4,.82),look:{skin:o.light,hair:`headband`,hairColor:`#67505f`,eye:`#17121a`,mouth:`o`,bigEyes:!0,h:1.03}},{name:`Reza`,num:11,face:null,placeholder:!0,stats:e(.87,.7,.74,.45,.76),look:{skin:o.tan,hair:`mop`,hairColor:`#3b2a26`,eye:`#4a3431`,h:.98}}]},{id:`flaming`,name:`FLAMING CUBS`,short:`FLC`,school:``,crest:`crest-flaming.png`,color:`#2f86c9`,dark:`#123a5c`,accent:`#f4601c`,light:`#7cc4f5`,tagline:{ms:`Kecil-kecil cili api!`,en:`Small, but we burn!`},taunt:{ms:`Kami muda, tapi kami laju!`,en:`We are young, but we are fast!`},rating:{atk:78,mid:74,def:68},tactic:{form:`442`,press:2,style:`counter`},art:`sq-flaming.webp`,artPos:`50% 27%`,kit:{style:`plain`,body:`#3a8fd0`,sleeve:`#3a8fd0`,sleeveLines:`#ffffff`,mark:`#1f5f96`,shorts:`#26221f`,sock:`#26221f`,sockTop:`#3a8fd0`,boot:`#f4601c`,number:`#ff7a33`,edge:`#17324a`,under:`skin`,trim:`#ffffff`},gkKit:{style:`plain`,body:`#f4701c`,sleeve:`#f4701c`,mark:`#a53d08`,shorts:`#26221f`,sock:`#f4701c`,sockTop:`#ffd21f`,boot:`#26221f`,number:`#fff4d6`,edge:`#7a2c05`,under:`#26221f`,trim:`#ffd21f`,gloves:`#fff4d6`,longSleeve:!0},power:{ms:`BOLA API`,en:`FIREBALL`,art:`sq-flaming.webp`,sfx:`FWOOOSH!`},goalArt:{},players:[t(`Irfan`,1,e(.6,.25,.55,.45,.45,.74),n(`light`,`soft`,`#2b2521`,{h:.95}),{star:!0,bio:[`Refleks kucing`,`Cat-like reflexes`]}),t(`Aqil`,3,e(.82,.35,.58,.58,.58),n(`light`,`bowl`,`#17141a`,{h:.88})),t(`Haris`,4,e(.76,.35,.58,.68,.52),n(`tan`,`buzz`,`#2b2226`,{h:.93,stern:!0})),t(`Danial`,5,e(.75,.4,.6,.7,.54),n(`light`,`neat`,`#3b2c28`,{h:.94})),t(`Ravin`,2,e(.84,.35,.6,.58,.6),n(`dark`,`tufts`,`#17141a`,{h:.9})),t(`Ziyad`,6,e(.78,.5,.66,.62,.64),n(`tan`,`soft`,`#211b22`,{h:.9})),t(`Luth`,8,e(.82,.56,.7,.55,.7),n(`light`,`mop`,`#4a3a34`,{h:.88,smile:!0})),t(`Adi`,10,e(.9,.74,.76,.4,.8),n(`light`,`sprout`,`#2b2c4c`,{h:.88,bigEyes:!0}),{face:`face-f10.webp`,star:!0,bio:[`Lincah macam lipas kudung`,`Quick feet, never still`]}),t(`Faiz`,7,e(.94,.68,.66,.36,.76),n(`light`,`bowl`,`#17141a`,{h:.87,bigEyes:!0}),{face:`face-f7.webp`,star:!0,bio:[`Pelari paling laju bawah 12`,`Fastest runner under 12`]}),t(`Rizqi`,9,e(.92,.8,.64,.34,.78),n(`light`,`neat`,`#4b4841`,{h:.92,stern:!0}),{face:`face-f9.webp`,star:!0,captain:!0,bio:[`Ketua anak beruang`,`Leader of the cubs`]}),t(`Boon`,11,e(.9,.66,.66,.36,.74),n(`light`,`spiky`,`#17141a`,{h:.87,mouth:`open`}))]},{id:`wonder`,name:`WONDER GIRLS`,short:`WGS`,school:``,crest:`crest-wonder.png`,color:`#dd3f97`,dark:`#6b1246`,accent:`#ffd9ec`,light:`#ff9ccd`,tagline:{ms:`Hantaran kami, padang kami!`,en:`Our passes, our pitch!`},taunt:{ms:`Jangan pandang rendah pada kami!`,en:`Do not underestimate us!`},rating:{atk:77,mid:85,def:74},tactic:{form:`433`,style:`short`,width:0},art:`sq-wonder.webp`,artPos:`50% 32%`,kit:{style:`plain`,body:`#dd3f97`,sleeve:`#f07cbb`,sleeveLines:`#dd3f97`,mark:`#a92370`,shorts:`#fbf3f7`,sock:`#dd3f97`,sockTop:`#fbf3f7`,boot:`#fbf3f7`,sole:`#dd3f97`,number:`#ffffff`,edge:`#8a1a59`,under:`#1f1a20`,trim:`#f7a3d0`,longSleeve:!0},gkKit:{style:`plain`,body:`#26a7a0`,sleeve:`#1d7f7a`,mark:`#0e4b48`,shorts:`#1f1a20`,sock:`#26a7a0`,sockTop:`#fbf3f7`,boot:`#fbf3f7`,number:`#ffffff`,edge:`#0e4b48`,under:`#1f1a20`,trim:`#9be3de`,gloves:`#fbf3f7`,longSleeve:!0},power:{ms:`SEMANGAT SRIKANDI`,en:`HEROINE SPIRIT`,art:`sq-wonder.webp`,sfx:`WHAMMM!`},goalArt:{},players:[t(`Balqis`,1,e(.62,.3,.66,.48,.56,.8),n(`light`,`hijab`,`#2a2723`,{h:1}),{star:!0,bio:[`Tangan emas`,`Golden gloves`]}),t(`Mei Ling`,3,e(.78,.4,.72,.62,.7),n(`light`,`ponytail`,`#17141a`,{h:.94})),t(`Hana`,4,e(.7,.4,.7,.74,.64),n(`tan`,`hijab`,`#241f2a`,{h:.99,stern:!0})),t(`Kavitha`,5,e(.76,.5,.74,.78,.72),n(`dark`,`knot`,`#17141a`,{h:1.01,stern:!0}),{face:`face-w5.webp`,star:!0,bio:[`Tenang di belakang`,`Calm at the back`]}),t(`Sofea`,12,e(.79,.4,.72,.62,.7),n(`light`,`hijab`,`#2a2723`,{h:.95})),t(`Irdina`,6,e(.76,.56,.8,.66,.78),n(`light`,`hijab`,`#2a2723`,{h:.95,glasses:!0,mouth:`flat`}),{face:`face-w2.webp`,star:!0,bio:[`Otak pasukan`,`Brain of the team`]}),t(`Jia Yi`,2,e(.78,.58,.8,.56,.8),n(`light`,`soft`,`#17141a`,{h:.97})),t(`Aisyah`,8,e(.82,.78,.9,.52,.9),n(`light`,`hijab`,`#2a2723`,{h:1,eye:`#5b4a44`}),{face:`face-w8.webp`,star:!0,captain:!0,bio:[`Kapten, ratu futsal`,`Captain, futsal ace`]}),t(`Nurin`,7,e(.87,.68,.78,.42,.82),n(`tan`,`hijab`,`#3a2036`,{h:.94,smile:!0})),t(`Puteri`,9,e(.86,.82,.74,.36,.84),n(`mid`,`ponytail`,`#2c1d1c`,{h:.98})),t(`Shalini`,11,e(.88,.68,.78,.42,.82),n(`dark`,`ponytail`,`#17141a`,{h:.95}))]},{id:`jiran`,name:`JIRAN SUPER`,short:`JRS`,school:``,crest:`crest-jiran.png`,color:`#24418f`,dark:`#121f4a`,accent:`#e8344a`,light:`#8fabf5`,tagline:{ms:`Otai tak pernah kalah!`,en:`Veterans never lose!`},taunt:{ms:`Budak-budak, balik rumah buat kerja sekolah!`,en:`Kids, go home and do your homework!`},rating:{atk:82,mid:81,def:85},tactic:{form:`532`,press:0,style:`counter`},art:`sq-jiran.webp`,artPos:`50% 32%`,kit:{style:`half`,body:`#efecf4`,sleeve:`#24418f`,mark:`#24418f`,shorts:`#1b2f6b`,sock:`#24418f`,sockTop:`#e8344a`,boot:`#efecf4`,number:`#1b2f6b`,edge:`#efecf4`,under:`skin`,trim:`#e8344a`},gkKit:{style:`plain`,body:`#e8b52a`,sleeve:`#e8b52a`,mark:`#8a6410`,shorts:`#1b2f6b`,sock:`#1b2f6b`,sockTop:`#e8b52a`,boot:`#efecf4`,number:`#1b2f6b`,under:`skin`,trim:`#1b2f6b`,gloves:`#efecf4`,longSleeve:!0},power:{ms:`PENANGAN OTAI`,en:`VETERAN BLAST`,art:`sq-jiran.webp`,sfx:`DUSHHH!`},goalArt:{},players:[t(`Pak Din`,1,e(.5,.35,.62,.55,.55,.84),n(`mid`,`bald`,`#2c2226`,{h:1.07,stache:!0,stern:!0})),t(`Abang Man`,3,e(.7,.45,.66,.74,.62),n(`tan`,`neat`,`#17141a`,{h:1.05,stache:!0})),t(`Haji Zul`,4,e(.64,.5,.7,.88,.64),n(`light`,`buzz`,`#4a3f46`,{h:1.12,cap:`#ece6f0`,beard:!0,stern:!0}),{face:`face-j4.webp`,star:!0,bio:[`Benteng taman perumahan`,`The neighbourhood wall`]}),t(`Uncle Lim`,5,e(.62,.4,.66,.84,.58),n(`light`,`swept`,`#6b6468`,{h:1.09,glasses:!0})),t(`Bang Mat`,2,e(.7,.45,.66,.74,.62),n(`mid`,`buzz`,`#17141a`,{h:1.06,beard:!0})),t(`Cikgu Rosli`,6,e(.64,.56,.76,.82,.68),n(`tan`,`bald`,`#2c2226`,{h:1.08,stache:!0})),t(`Abang Fendi`,8,e(.72,.66,.78,.66,.74),n(`light`,`soft`,`#2c2226`,{h:1.06,beard:!0})),t(`Uncle Raju`,10,e(.7,.82,.86,.6,.84),n(`dark`,`bald`,`#17141a`,{h:1.1,stache:!0,beard:!0}),{face:`face-j10.webp`,star:!0,bio:[`Sentuhan masih berbisa`,`Still has the touch`]}),t(`Abang Lan`,7,e(.78,.74,.74,.5,.76),n(`tan`,`headband`,`#2c2226`,{h:1.04})),t(`Abang Joe`,9,e(.78,.9,.72,.56,.82),n(`light`,`umar`,`#3a1a20`,{h:1.12,stache:!0,beard:!0,mouth:`grin`,stern:!0}),{face:`face-j9.webp`,star:!0,captain:!0,bio:[`Penyerang nombor satu taman`,`Number one striker in town`]}),t(`Pak Hassan`,11,e(.72,.7,.74,.54,.74),n(`mid`,`buzz`,`#7a7378`,{h:1.05,cap:`#2c2a33`,stache:!0}))]},{id:`capayam`,name:`CAP AYAM FC`,short:`CAP`,school:`SMK Air Dingin`,crest:`crest-capayam.png`,color:`#565055`,dark:`#1d1b1d`,accent:`#ffffff`,light:`#d9d3d8`,tagline:{ms:`Bangun sebelum subuh!`,en:`Up before the sun!`},taunt:{ms:`Siapa pasukan baru ini? Tak kenal pun.`,en:`Who is this new team? Never heard of them.`},rating:{atk:76,mid:75,def:77},tactic:{form:`442`,style:`wing`,width:2},art:`sq-capayam.webp`,artPos:`50% 24%`,kit:{style:`stripes`,body:`#f7f4f6`,sleeve:`#3a3638`,mark:`#3a3638`,shorts:`#2a2729`,sock:`#2a2729`,sockTop:`#f7f4f6`,boot:`#f7f4f6`,number:`#ffffff`,edge:`#2a2729`,under:`skin`,trim:`#f7f4f6`},gkKit:{style:`plain`,body:`#c93434`,sleeve:`#c93434`,mark:`#701414`,shorts:`#2a2729`,sock:`#c93434`,sockTop:`#f7f4f6`,boot:`#f7f4f6`,number:`#ffffff`,edge:`#701414`,under:`#2a2729`,trim:`#ffc9c9`,gloves:`#f7f4f6`,longSleeve:!0},power:{ms:`KOKOKAN PAGI`,en:`DAWN CROW`,art:`sq-capayam.webp`,sfx:`KOKOKOOO!`},goalArt:{},players:[t(`Naufal`,1,e(.6,.3,.58,.5,.48,.8),n(`light`,`soft`,`#17141a`,{h:1.05})),t(`Imran`,3,e(.76,.4,.64,.68,.6),n(`tan`,`neat`,`#241d22`,{h:1})),t(`Syafiq`,4,e(.68,.4,.6,.8,.54),n(`mid`,`buzz`,`#17141a`,{h:1.07,stern:!0})),t(`Wong`,5,e(.7,.4,.62,.78,.56),n(`light`,`bowl`,`#17141a`,{h:1.05})),t(`Deva`,2,e(.77,.4,.64,.68,.6),n(`dark`,`spiky`,`#17141a`,{h:1.01})),t(`Hakimi`,6,e(.74,.54,.7,.7,.66),n(`light`,`soft`,`#17141a`,{h:1})),t(`Azri`,8,e(.75,.58,.72,.64,.68),n(`tan`,`tufts`,`#3b2c28`,{h:1})),t(`Megat`,11,e(.82,.74,.78,.48,.8),n(`light`,`buzz`,`#8d8a92`,{h:1,bigEyes:!0,mouth:`flat`}),{face:`face-c11.webp`,star:!0,bio:[`Senyap tapi berbahaya`,`Silent but dangerous`]}),t(`Ilham`,7,e(.89,.68,.76,.42,.78),n(`light`,`shaggy`,`#17141a`,{h:1.02,half:!0,mouth:`flat`}),{face:`face-c7.webp`,star:!0,bio:[`Raja hantaran lintang`,`King of the cross`]}),t(`Arman`,9,e(.84,.82,.66,.4,.76),n(`light`,`swept`,`#3d1c20`,{h:1.05,stern:!0}),{face:`face-c9.webp`,star:!0,captain:!0,bio:[`Kapten yang yakin diri`,`A confident captain`]}),t(`Kumar`,10,e(.88,.68,.74,.42,.76),n(`dark`,`mop`,`#17141a`,{h:.99}))]},{id:`bulldozer`,name:`BULLDOZER FC`,short:`BDZ`,school:`SMK Seri Harta`,crest:`crest-bulldozer.png`,color:`#3f9b3a`,dark:`#0f4f2f`,accent:`#f6e02c`,light:`#a6e05c`,tagline:{ms:`Kami rempuh semua!`,en:`We run through walls!`},taunt:{ms:`Tepi! Jentolak nak lalu!`,en:`Move! Bulldozer coming through!`},rating:{atk:83,mid:80,def:84},tactic:{form:`352`,press:2,style:`direct`,ment:1},art:`sq-bulldozer.webp`,artPos:`50% 36%`,kit:{style:`corner`,body:`#4cab3e`,sleeve:`#13683c`,mark:`#13683c`,shorts:`#13683c`,sock:`#f6e02c`,sockTop:`#13683c`,boot:`#f7f4f6`,number:`#f6e02c`,edge:`#0d4a2a`,under:`skin`,trim:`#f6e02c`},gkKit:{style:`plain`,body:`#e8e3da`,sleeve:`#e8e3da`,mark:`#8d867a`,shorts:`#4a463f`,sock:`#4a463f`,sockTop:`#e8e3da`,boot:`#f6e02c`,number:`#0d4a2a`,under:`#4a463f`,trim:`#4cab3e`,gloves:`#f6e02c`,longSleeve:!0},power:{ms:`REMPUHAN JENTOLAK`,en:`BULLDOZER CHARGE`,art:`act-bulldozer.webp`,pos:`50% 6%`,sfx:`VROOOOM!`},goalArt:{Hazim:`act-bulldozer.webp`},players:[t(`Shahrul`,1,e(.58,.35,.58,.58,.48,.85),n(`tan`,`neat`,`#17141a`,{h:1.1,stern:!0})),t(`Bakri`,3,e(.72,.4,.6,.84,.55),n(`mid`,`tufts`,`#17141a`,{h:1.08,stern:!0})),t(`Gopal`,4,e(.68,.45,.6,.9,.54),n(`dark`,`buzz`,`#17141a`,{h:1.12,stern:!0})),t(`Jefri`,5,e(.71,.4,.6,.84,.55),n(`light`,`swept`,`#2c2226`,{h:1.09})),t(`Nazmi`,2,e(.85,.5,.68,.66,.66),n(`tan`,`soft`,`#17141a`,{h:1.02})),t(`Azlan`,6,e(.74,.55,.7,.84,.64),n(`tan`,`headband`,`#17141a`,{h:1.07})),t(`Chong`,8,e(.77,.64,.74,.72,.7),n(`light`,`spiky`,`#17141a`,{h:1.03})),t(`Khairul`,10,e(.82,.76,.82,.58,.8),n(`light`,`neat`,`#17141a`,{h:1.03}),{face:`face-u1.webp`,star:!0,bio:[`Pengatur serangan`,`Runs the attack`]}),t(`Suria`,7,e(.89,.66,.76,.56,.78),n(`light`,`sidetail`,`#3a2034`,{h:1,mouth:`flat`}),{face:`face-u7.webp`,star:!0,bio:[`Enjin di sayap`,`Engine on the wing`]}),t(`Hazim`,9,e(.86,.9,.7,.52,.8),n(`light`,`umar`,`#17141a`,{h:1.06,nose:!0,stern:!0,mouth:`open`}),{face:`face-u10.webp`,star:!0,captain:!0,bio:[`Tak pernah berhenti berlari`,`Never stops running`]}),t(`Farid`,11,e(.84,.8,.66,.5,.74),n(`mid`,`mop`,`#241d22`,{h:1.05}))]},{id:`panthera`,name:`PANTHERA FC`,short:`PTR`,school:``,crest:`crest-panthera.svg`,color:`#6b3fd0`,dark:`#1a1230`,accent:`#35e0c8`,light:`#b79bff`,tagline:{ms:`Senyap. Pantas. Menang.`,en:`Silent. Swift. Winning.`},taunt:{ms:`Hanya ada satu raja rimba. Kami.`,en:`The jungle has one king. Us.`},rating:{atk:90,mid:89,def:88},tactic:{form:`4231`,press:2,style:`short`,backs:2},art:null,kit:{style:`claw`,body:`#6b3fd0`,sleeve:`#1a1526`,mark:`#1a1526`,shorts:`#1a1526`,sock:`#1a1526`,sockTop:`#35e0c8`,boot:`#35e0c8`,number:`#eafffb`,edge:`#1a1230`,under:`#1a1526`,trim:`#35e0c8`},gkKit:{style:`claw`,body:`#35c9b4`,sleeve:`#1a1526`,mark:`#12675c`,shorts:`#1a1526`,sock:`#35c9b4`,sockTop:`#1a1526`,boot:`#6b3fd0`,number:`#ffffff`,edge:`#0d4740`,under:`#1a1526`,trim:`#6b3fd0`,gloves:`#eafffb`,longSleeve:!0},power:{ms:`CAKARAN KUMBANG`,en:`PANTHER CLAW`,art:null,sfx:`SRAAASH!`},goalArt:{},players:[t(`Aryan`,1,e(.66,.35,.7,.55,.6,.93),n(`tan`,`swept`,`#1b1830`,{h:1.09,eye:`#2fb8a6`,stern:!0}),{star:!0,bio:[`Gawang terkunci`,`Locks the goal`]}),t(`Zack`,3,e(.84,.5,.74,.78,.72),n(`light`,`spiky`,`#e6e2ee`,{h:1.03})),t(`Hugo`,4,e(.76,.5,.74,.93,.68),n(`dark`,`buzz`,`#17141a`,{h:1.11,stern:!0}),{star:!0,bio:[`Tiada yang lepas`,`Nobody gets past`]}),t(`Irham`,5,e(.77,.5,.74,.9,.68),n(`mid`,`neat`,`#241d22`,{h:1.08})),t(`Leong`,2,e(.85,.5,.76,.77,.74),n(`light`,`soft`,`#1b1830`,{h:1.02})),t(`Sudin`,6,e(.8,.62,.82,.84,.78),n(`mid`,`headband`,`#17141a`,{h:1.04})),t(`Ming`,8,e(.82,.68,.86,.74,.82),n(`light`,`shaggy`,`#5a5368`,{h:1.02,half:!0})),t(`Raqib`,10,e(.88,.86,.94,.58,.93),n(`tan`,`bun`,`#17141a`,{h:1.03,eye:`#8a5cf0`,slit:!0,stern:!0}),{star:!0,captain:!0,bio:[`Otak di sebalik kemenangan`,`The mind behind the wins`]}),t(`Kai`,7,e(.94,.8,.82,.48,.88),n(`light`,`umar`,`#d8d2e4`,{h:1,eye:`#2fb8a6`,mouth:`grin`}),{star:!0,bio:[`Kilat di sayap`,`Lightning on the wing`]}),t(`Dzul`,9,e(.92,.95,.76,.44,.88),n(`mid`,`tufts`,`#17141a`,{h:1.07,eye:`#e0a020`,stern:!0}),{star:!0,bio:[`Pemburu gol`,`Hunts for goals`]}),t(`Theva`,11,e(.93,.8,.82,.46,.88),n(`dark`,`mop`,`#17141a`,{h:1}))]}],a=[`barbarian-wonder`,`flaming-jiran`,`jiran-panthera`],r=e=>e.map(([e,t,n])=>({role:e,x:t,z:n})),s={433:r([[`GK`,-.97,0],[`LB`,-.6,-.68],[`CB`,-.7,-.24],[`CB`,-.7,.24],[`RB`,-.6,.68],[`DM`,-.34,0],[`CM`,-.12,-.36],[`AM`,.02,.26],[`LW`,.34,-.74],[`ST`,.46,0],[`RW`,.34,.74]]),442:r([[`GK`,-.97,0],[`LB`,-.6,-.68],[`CB`,-.7,-.23],[`CB`,-.7,.23],[`RB`,-.6,.68],[`CM`,-.28,-.2],[`CM`,-.16,.24],[`SS`,.36,.2],[`LM`,.02,-.76],[`ST`,.48,-.16],[`RM`,.02,.76]]),4231:r([[`GK`,-.97,0],[`LB`,-.6,-.68],[`CB`,-.7,-.24],[`CB`,-.7,.24],[`RB`,-.6,.68],[`DM`,-.36,-.22],[`DM`,-.32,.24],[`AM`,.1,0],[`LW`,.22,-.72],[`ST`,.5,0],[`RW`,.22,.72]]),352:r([[`GK`,-.97,0],[`CB`,-.66,-.46],[`CB`,-.73,0],[`CB`,-.66,.46],[`WB`,-.14,.8],[`DM`,-.36,0],[`CM`,-.12,-.32],[`AM`,.06,.24],[`WB`,-.14,-.8],[`ST`,.48,-.18],[`SS`,.4,.24]]),532:r([[`GK`,-.97,0],[`WB`,-.42,-.78],[`CB`,-.68,-.36],[`CB`,-.68,.36],[`WB`,-.42,.78],[`CB`,-.75,0],[`CM`,-.22,-.34],[`AM`,.02,.02],[`SS`,.4,-.24],[`ST`,.5,.16],[`CM`,-.22,.38]])},c=Object.keys(s).sort((e,t)=>[`433`,`442`,`4231`,`352`,`532`].indexOf(e)-[`433`,`442`,`4231`,`352`,`532`].indexOf(t)),l=e=>e.split(``).join(`-`),u={form:c,ment:[-1,0,1],press:[0,1,2],style:[`balanced`,`short`,`direct`,`wing`,`counter`],width:[0,1,2],backs:[0,1,2]},d=Object.freeze({form:`433`,ment:0,press:1,style:`balanced`,width:1,backs:1}),f=Array.from({length:11},(e,t)=>t);function p(e={}){let t={...d};for(let n in u)u[n].includes(e?.[n])&&(t[n]=e[n]);let n=e?.order;return t.order=Array.isArray(n)&&n.length===11&&n[0]===0&&new Set(n).size===11&&n.every(e=>f.includes(e))?[...n]:[...f],t}function m(e,t,n){return t<0&&n>55||t<-1&&n>25?{mood:`chase`,set:{...e,ment:1,press:2,backs:2,style:n>78?`direct`:e.style,form:[`532`,`352`].includes(e.form)?`433`:e.form}}:t>0&&n>72?{mood:`hold`,set:{...e,ment:-1,press:0,backs:0,style:`counter`,form:n>80?`532`:e.form}}:{mood:`base`,set:e}}var h={L:50,W:32,GW:4,GH:2.7,GD:2.2,BOXX:16.5,BOXZ:20,SIXX:5.5,SIXZ:9,SPOT:11,R:.17},g=9.81,_=.0125,v=.5,y=(e,t,n)=>e<t?t:e>n?n:e,b=(e,t,n)=>e+(t-e)*n,x=Math.hypot,S=(e,t)=>{let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n},C=e=>1.05+.085*e+.017*e*e;function w(e,t){let n=0;if(e.y>h.R+1e-4||e.vy>.01){let r=1-_*x(e.vx,e.vy,e.vz)*t;if(e.vx*=r,e.vy=e.vy*r-(g+(e.spin||0)*x(e.vx,e.vz))*t,e.vz*=r,e.spin&&(e.spin*=1-.35*t),e.curve){let n=e.curve*t,r=e.vx;e.vx-=e.vz*n,e.vz+=r*n,e.curve*=1-.55*t}if(e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<=h.R&&e.vy<0){e.y=h.R;let t=-e.vy,r=x(e.vx,e.vz);if(n=t,e.vy=t>.9?t*v:0,r>.01){let n=Math.max(0,r-Math.min(.63*t,r*.24)*(e.spin<0?1.7:e.spin>0?.5:1))/r;e.vx*=n,e.vz*=n}e.curve&&(e.curve*=.4),e.spin&&(e.spin*=.4)}}else{e.y=h.R,e.vy=0;let n=x(e.vx,e.vz);if(e.curve){let n=e.curve*t*.5,r=e.vx;e.vx-=e.vz*n,e.vz+=r*n,e.curve*=1-1.6*t}if(n>.02){let r=Math.max(0,n-C(n)*t)/n;e.vx*=r,e.vz*=r}else e.vx=e.vz=0;e.x+=e.vx*t,e.z+=e.vz*t}return n}function T(e,t){let n=t,r=0,i=Math.max(1,Math.ceil(e/.5)),a=e/i;for(let e=0;e<i;e++)n+=C(n)/n*a,r+=a/n;return{v:n,t:r}}function E(e,t,n,r,i,a=0,o=0){let s=(t-e.x)/i,c=(n-e.y)/i+.5*g*i,l=(r-e.z)/i,u=Math.max(6,Math.round(i*60)),d=i/u;for(let f=0;f<5;f++){let f={x:e.x,y:e.y+50,z:e.z,vx:s,vy:c,vz:l,curve:a,spin:o};for(let e=0;e<u;e++)w(f,d);s+=(t-f.x)/i,c+=(n+50-f.y)/i,l+=(r-f.z)/i}return{vx:s,vy:c,vz:l}}function D(e,t,n,r,i,a=0,o=0){let s=x(t-e.x,r-e.z)/i,c=null;for(let l=0;l<3;l++){c=E(e,t,n,r,s,a,o);let l=x(c.vx,c.vy,c.vz);s*=l/i}return c}var O=e=>1.2+.44*e-.012*e*e,k=e=>e<1.2?.6:e<4?b(.6,.36,(e-1.2)/2.8):b(.36,.27,y((e-4)/5,0,1)),A=.86;function j(e,t){let n=e/Math.PI+.15,r=t>6.9,i=r?(n-1)/2:n,a=Math.floor(i),o=i-a,s=e=>e*e*(3-2*e),c=o>.5?a+1:a,l=r||c%2?-1:1,u=r?.5:1;return{n:a,q:o,side:l,fast:r,g:o<.35?s(o/.35):1-s((o-.35)/.65),w:Math.max(0,1-(o>.5?1-o:o*1.4)/(.45*u))}}function M(e,t,n){let r=e.ball,i=e.dir[t],a=e.team(t),o=e.possTeam()===t,s=e.phase===`play`,c=e.offsideLine(t),l=e.tac[t],u=e.breakT[t]>0,d=null,f=null;if(s&&!r.owner){if(r.passTo?.team===t)d=r.passTo;else{let t=1e9;for(let n of a){if(n.role===`GK`||n.stun>.3)continue;let r=e.intercept(n);r.t<t&&(t=r.t,d=n)}}}else if(s&&r.owner.team!==t&&!r.held){let n=-e.goalX(t),o=[];for(let e of a){if(e.role===`GK`||e.stun>.3)continue;let t=Math.abs(e.x-n)<Math.abs(r.x-n)+.5;o.push([x(e.x-r.x,e.z-r.z)+(t?0:6),e])}o.sort((e,t)=>e[0]-t[0]);let s=r.x*i;(l.press>0||s<6)&&(d=o[0]?.[1]),s<[-24,-18,16][l.press]&&(f=o[1]?.[1])}let p=e.phase===`restart`?e.restart:null,m=p?p.x:r.x,g=p?p.z:r.z,_=new Set;for(let v of a){if(v.role===`GK`||v===e.ctrl&&e.human===t&&v!==p?.taker||r.owner===v||v===p?.taker)continue;v.wantTackle=!1,v.runT-=n,v.busy=s&&(v===d||v===f);let a=e.slotPos(v,o,m,g),S=a.x,C=a.z,w=!1;if(s&&v===d){if(!r.owner){let t=e.intercept(v);v.tx=t.x,v.tz=t.z,v.sprint=!0;continue}let i=r.owner,a=x(-e.goalX(t)-i.x,i.z)||1,o=x(v.x-i.x,v.z-i.z),s=o>3?1.1:.35,c=Math.min(.45,o/12);v.tx=r.x+i.vx*c+(-e.goalX(t)-i.x)/a*s,v.tz=r.z+i.vz*c-i.z/a*s,v.sprint=o>2.2||i.sprint,v.wantTackle=!0,o<2.1&&o>1&&v.tackleCd<=0&&e.rng()<.32*n*(1+e.diff[t].tackle*3)&&e.slide(v,0,0);continue}if(s&&v===f){let e=r.owner;v.tx=r.x-i*3.2,v.tz=b(e.z,0,.25),v.sprint=x(v.x-v.tx,v.z-v.tz)>3,v.wantTackle=!0;continue}if(o)v.slot.x>.2&&s?(v.runT<(u?0:-1.6)&&e.rng()<(u?5:.8*(1+l.ment*.4)*(l.style===`direct`?1.5:l.style===`short`?.7:1))*n&&r.owner&&(v.runT=e.rand(1,1.9)),v.runT>0&&(S=Math.min(h.L-6,v.x*i+8),C=b(v.z,0,.12),w=!0),r.x*i>24&&(S=Math.max(S,h.L-11-v.s%2*3),C=Math.abs(v.slot.z)<.4?y(-r.z*.2+v.slot.z*14,-6,6):v.slot.z*h.W*(Math.sign(r.z)===Math.sign(v.slot.z)?.72:.27))):v.role===`AM`&&r.x*i>22?(S=h.L-17,C=y(r.z*.2+3,-9,9)):r.owner&&x(v.x-r.x,v.z-r.z)<5&&(C+=Math.sign(v.z-r.z||1)*5),r.passTo!==v&&(S=Math.min(S,c-.6));else if(s){let n=null,a=v.slot.x<-.5?11:8;for(let o of e.players)if(o.team!==t&&o!==r.owner&&o.role!==`GK`&&!_.has(o)){let e=x(o.x*i-S,o.z-C);e<a&&(a=e,n=o)}if(n){_.add(n);let e=r.x*i<-26?.85:[.42,.5,.62][l.press];S=b(S,n.x*i-1.3,e),C=b(C,n.z*.94,e)}S=Math.min(S,r.x*i+14)}if(v.tx=S*i,v.tz=C,p&&p.team!==t){let e=p.type===`throwin`?4:9.3,t=v.tx-p.x,n=v.tz-p.z,r=x(t,n)||1;r<e&&(v.tx=p.x+t/r*e-(r<1?i*e:0),v.tz=p.z+n/r*e)}let T=x(v.x-v.tx,v.z-v.tz);v.sprint=w||T>(o?11:7)}}function N(e,t,n){let r=n.x-t.x,i=n.z-t.z,a=x(r,i)||1,o=9;for(let n of e.players){if(n.team===t.team)continue;let e=((n.x-t.x)*r+(n.z-t.z)*i)/a;if(e<.5||e>a+1)continue;let s=Math.abs((n.x-t.x)*i-(n.z-t.z)*r)/a-e*.1;s<o&&(o=s)}return o}function ee(e,t){let n=e.ball,r=t.team,i=e.dir[r],a=-i*h.L,o=x(n.vx,n.vz);if(n.owner===t||t.kickCd>0||e.phase!==`play`||Math.abs(n.x-a)>h.BOXX||Math.abs(n.z)>h.BOXZ)return;if(n.owner&&n.owner.team!==r){x(t.x-n.x,t.z-n.z)<1&&t.tackleCd<=0&&(t.tackleCd=.8,e.rng()<.5+t.st.gk*.2-n.owner.st.control*.25&&(n.owner.stun=.5,n.owner.wind=null,e.emit(`save`,{p:t,hold:!0,close:!0}),e.stats[r].saves++,e.gain(t,!0)));return}if(n.owner)return;let s=t.act===`dive`?t.adz*Math.min(1.35,.5+t.at*4):0,c=Math.min(0,s)-.5,l=Math.max(0,s)+.5,u=n.z-t.z,d=t.act===`dive`?t.y+1.35:2.35;if(Math.abs(n.x-t.x)>.35+o*.014||u<c||u>l||n.y>d)return;if(n.last?.team===r&&n.last!==t&&!n.shot&&n.passTo===t)return e.gain(t,!0);let f=.85+t.st.gk*.16+e.diff[r].gk-Math.max(0,o-15)*.013-(n.shot?.sup?.42:0);if(t.act===`dive`&&Math.abs(u)>1.1&&(f-=.14),t.data.lowWeak&&n.y<.55&&n.shot&&(f-=.14),t.kickCd=.5,e.rng()>f)return;let p=n.shot;if(p&&(e.stats[r].saves++,e.stats[1-r].onTarget++,e.addGauge(r,.12)),o<17+t.st.gk*5&&e.rng()<.72)e.emit(`save`,{p:t,hold:!0,shot:!!p}),e.gain(t,!0);else{let r=Math.sign(u)||(e.rng()<.5?-1:1);n.vx=i*e.rand(-6,6),n.vz=r*e.rand(5,10),n.vy=e.rand(.8,2.6),n.last=t,n.shot=null,n.passTo=null,n.curve=0,e.predT=0,e.emit(`save`,{p:t,hold:!1,shot:!!p})}}var te={easy:{think:.68,tackle:-.32,speed:.85,err:2,shoot:.6,gk:-.17},normal:{think:.56,tackle:-.26,speed:.89,err:1.65,shoot:.75,gk:-.11},hard:{think:.36,tackle:-.14,speed:.95,err:1.25,shoot:.98,gk:-.01},even:{think:.32,tackle:0,speed:1,err:1,shoot:1,gk:0}},ne=Object.freeze({mx:0,mz:0,sprint:!1,pass:!1,through:!1,lob:!1,shootHeld:!1,shootUp:!1,shootDown:!1,press:!1,switch:!1,power:!1}),re=()=>({shots:0,onTarget:0,passes:0,passOk:0,tackles:0,fouls:0,corners:0,saves:0,poss:0,yellow:0,offside:0}),ie=class{constructor({teams:e,human:t=0,difficulty:n=`normal`,halfSeconds:r=120,seed:i=Date.now(),tactics:a=[]}){this.teams=e,this.human=t,this.half=1,this.halfSeconds=r,this.rng=function(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}(i);let o=te[n],s=te.even;this.diff=[0,1].map(e=>t<0||e===t?s:o),this.dir=[1,-1],this.score=[0,0],this.gauge=[.25,.25],this.stats=[re(),re()],this.goals=[],this.elapsed=0,this.time=0,this.freeze=0,this.events=[],this.players=[];for(let t=0;t<2;t++)e[t].players.forEach((e,n)=>this.players.push({id:t*11+n,team:t,i:n,data:e,st:e.stats,s:n,slot:null,role:``,x:0,z:0,vx:0,vz:0,face:0,y:0,act:null,at:0,ad:0,adz:0,ady:0,stun:0,kickCd:0,tackleCd:0,stamina:1,tx:0,tz:0,ax:0,az:0,wx:0,wz:0,stride:0,lst:0,plant:0,idle:!1,lx:0,ly:0,lz:0,lf:0,sprint:!1,think:0,runT:0,react:0,yellow:0,hold:0,wantTackle:!1,wind:null,dphase:0}));this.adapts=n!==`easy`,this.plan=[0,1].map(t=>p(a[t]||e[t].tactic)),this.tac=[],this.mood=[`base`,`base`],this.breakT=[0,0],this.manT=0;for(let e of[0,1])this.setTactics(e,this.plan[e]);this.ball={x:0,y:h.R,z:0,vx:0,vy:0,vz:0,curve:0,owner:null,last:null,passTo:null,shot:null,held:!1,offs:null,spin:0,touchT:0,touchA:0,touchN:0,tdx:0,tdz:0,lx:0,ly:h.R,lz:0},this.pred=[],this.predT=0,this.ctrl=t>=0?this.at(t,9):null,this.switchCd=0,this.charge=0,this.charging=!1,this.buffer=null,this.kickoffTeam=0,this.setRestart(`kickoff`,0,0,0)}team(e){return this.players.slice(e*11,e*11+11)}at(e,t){return this.team(e).find(e=>e.s===t)}setTactics(e,t){let n=this.tac[e]=p(t),r=s[n.form];for(let t of this.team(e))t.s=n.order.indexOf(t.i),t.slot=r[t.s],t.role=t.slot.role}managers(e){if(!(!this.adapts||(this.manT-=e)>0)){this.manT=1;for(let e of[0,1]){if(e===this.human)continue;let{mood:t,set:n}=m(this.plan[e],this.score[e]-this.score[1-e],this.minute),r=t+n.form+n.style;if(r===this.mood[e]||t===`base`&&this.mood[e]===`base`)continue;let i=this.mood[e].slice(0,4);this.mood[e]=t===`base`?`base`:r,this.setTactics(e,n),i!==t.slice(0,4)&&this.emit(`tactic`,{team:e,mood:t})}}}emit(e,t={}){this.events.push({type:e,...t})}rand(e=1,t){return t===void 0?this.rng()*e:e+this.rng()*(t-e)}gauss(){return(this.rng()+this.rng()+this.rng()-1.5)*1.2}get minute(){return Math.min((this.half-1)*45+this.elapsed/this.halfSeconds*45,this.half*45+4)}possTeam(){let e=this.ball;return e.owner?e.owner.team:e.last?e.last.team:-1}goalX(e){return this.dir[e]*h.L}nearestOpp(e,t=e.x,n=e.z){let r=null,i=1e9;for(let a of this.players)if(a.team!==e.team){let e=x(a.x-t,a.z-n);e<i&&(i=e,r=a)}return{q:r,d:i}}offsideLine(e){let t=this.dir[e],n=-99,r=-99;for(let i of this.players)if(i.team!==e){let e=i.x*t;e>n?(r=n,n=e):e>r&&(r=e)}return Math.max(r,this.ball.x*t,0)}addGauge(e,t){let n=this.gauge[e];this.gauge[e]=Math.min(1,n+t),n<1&&this.gauge[e]>=1&&this.emit(`gaugeFull`,{team:e})}isSoft(e,t,n,r){return e===`throwin`||e===`goalkick`||e===`freekick`&&Math.abs(this.goalX(t)-n)>28}setRestart(e,t,n,r,i=!1){let a=this.ball,o=this.dir[t],s=1-t;Object.assign(a,{owner:null,passTo:null,shot:null,held:!1,offs:null,passOpen:-1}),i||Object.assign(a,{x:n,z:r,y:h.R,vx:0,vy:0,vz:0,curve:0,spin:0}),this.phase=`restart`,this.buffer=null,this.charge=0,this.charging=!1;let c=this.team(t),l;l=e===`goalkick`?c[0]:e===`kickoff`?this.at(t,9):e===`penalty`||e===`freekick`?e===`freekick`&&n*o<-5?this.at(t,5):this.at(t,e===`penalty`?9:7):e===`corner`?this.at(t,r<0?8:10):c.slice(1).reduce((e,t)=>x(t.x-n,t.z-r)<x(e.x-n,e.z-r)?t:e,c[1]),a.last=l,this.restart={type:e,team:t,x:n,z:r,taker:l,t:0,arrived:!i,wait:i?this.rand(.45,.9):this.rand(1.1,1.8),pend:null};let u=e===`throwin`?r>0?-Math.PI/2:Math.PI/2:e===`corner`?Math.atan2(-r,this.goalX(t)-9*o-n):Math.atan2(e===`kickoff`?0:-r*.4,e===`kickoff`?-o:this.goalX(t)-n),d=e===`throwin`?-.35:e===`penalty`||e===`freekick`?-2.1:e===`goalkick`||e===`corner`?-1.5:-.75;if(Object.assign(this.restart,{aim:u,off:d,sx:n+Math.cos(u)*d,sz:r+Math.sin(u)*d}),i){for(let e of this.players)e.wind=null,e.hold=0,e.react=0,(e.act===`cheer`||e.act===`sad`)&&(e.act=null);this.human>=0&&(this.ctrl=t===this.human?l:this.nearestOf(this.human,n,r),this.ctrl.role===`GK`&&t!==this.human&&(this.ctrl=this.team(this.human)[5])),this.emit(`restart`,{kind:e,team:t,soft:i})}else{for(let i of this.players){let a=this.dir[i.team],o=i.team===t,s,c;if(e===`kickoff`)s=Math.min(i.slot.x*.92,-.03)*h.L,c=i.slot.z*h.W*.85,!o&&x(s,c)<10&&(s=-10.5);else if(e===`penalty`){let e=i.slot;s=o?Math.min(31.5,e.x*22+14):-(h.L-18.5)+Math.max(0,e.x+.7)*14,c=e.z*22}else if(e===`corner`){let e=i.slot;o?e.x>-.4?(s=h.L-7-i.s%3*3.4,c=(i.s-7)*3.1):(s=e.x*20+12,c=e.z*20):e.x>.4?(s=-12,c=0):(s=-h.L+4+i.s%4*2.7,c=(i.s-5.2)*2.3)}else{let e=this.slotPos(i,o,n,r);s=e.x*a,c=e.z}if(i.role===`GK`&&(s=-h.L+(e===`penalty`&&!o?.4:1.2),c=0),i.x=s*a,i.z=c*(e===`corner`?-Math.sign(r||1)*-1:1),!o&&e!==`corner`&&i.role!==`GK`){let t=x(i.x-n,i.z-r),o=e===`throwin`?4:9.15;if(t<o){let e=-a,t=i.x-n+e*.01,s=x(t,i.z-r)||1;i.x=n+t/s*o,i.z=r+(i.z-r)/s*o,x(i.x-n,i.z-r)<o-.5&&(i.x=n-a*o)}}i.x=y(i.x,-h.L+.3,h.L-.3),i.z=y(i.z,-h.W+.5,h.W-.5),Object.assign(i,{vx:0,vz:0,y:0,act:null,at:0,stun:0,kickCd:0,tackleCd:0,wind:null,hold:0,react:0,face:Math.atan2(r-i.z,n-i.x)})}if(e===`freekick`&&n*o>18){let e=this.goalX(t),i=x(e-n,r),a=(e-n)/i,o=-r/i;[5,6,7].forEach((e,t)=>{let i=this.at(s,e);i.x=n+a*9.15-o*(t-1)*.75,i.z=r+o*9.15+a*(t-1)*.75,i.face=Math.atan2(-o,-a)})}if(l.face=u,l.x=this.restart.sx,l.z=this.restart.sz,e===`throwin`&&this.ballInHands(l),e===`kickoff`){let e=this.at(t,7);e.x=-o*5.5,e.z=4}this.human>=0&&(this.ctrl=t===this.human?l:this.nearestOf(this.human,n,r)),this.ctrl?.role===`GK`&&t!==this.human&&(this.ctrl=this.team(this.human)[5]),this.snap(),this.emit(`restart`,{kind:e,team:t,soft:i})}}ballInHands(e){let t=this.ball;Object.assign(t,{x:e.x,z:e.z,y:2.05,vx:0,vy:0,vz:0,curve:0,spin:0}),e.act=`throwready`}snap(){for(let e of this.players)e.lx=e.x,e.ly=e.y,e.lz=e.z,e.lf=e.face,e.lst=e.stride;let e=this.ball;e.lx=e.x,e.ly=e.y,e.lz=e.z}nearestOf(e,t,n,r){let i=null,a=1e9;for(let o of this.team(e)){if(o.role===`GK`||o===r||o.stun>.3)continue;let e=x(o.x-t,o.z-n);e<a&&(a=e,i=o)}return i||this.team(e)[5]}slotPos(e,t,n,r){let i=y(n*this.dir[e.team]/h.L,-1,1),a=e.slot,o=this.tac[e.team],s=t?a.x*.6+i*.62+.17+o.ment*.05:a.x*.5+i*.5-.16+o.ment*.035+(o.press-1)*.045-(o.style===`counter`?.01:0),c=t?a.z*(o.width===0?.76:o.width===2?1.04:.92)+r/h.W*.16:a.z*(.62+(o.width-1)*.06)+r/h.W*.34,l=t?.3:.1;if(t&&Math.abs(a.z)>.6&&a.x<-.1&&o.backs!==1){if(o.backs===2){let e=a.z*r>0?1:.5;s+=.2*e,l=.3+.4*e}else s-=.1,l=0}return a.x<-.45&&(s=Math.min(s,l+o.ment*.06)),{x:y(s,-.93,.93)*h.L,z:y(c,-.95,.95)*h.W}}dead(e,t,n=!0){this.phase=`dead`,this.hardCut=n,this.deadT=e,this.next=t,this.charging=!1,this.charge=0,this.buffer=null}step(e,t=ne){if(this.time+=e,this.lastInp=t,this.snap(),this.freeze>0){this.freeze-=e;return}if(this.phase===`half`||this.phase===`full`)return;let n=this.ball;if(this.phase===`dead`){this.deadT-=e,this.ballStep(e);for(let t of this.players){t.act&&(t.at+=e,t.at>t.ad&&![`cheer`,`sad`].includes(t.act)?(t.act=null,t.y=0):t.act===`header`?t.y=.45*Math.sin(y(t.at/t.ad,0,1)*Math.PI):t.act===`dive`&&(t.y=t.ady*Math.sin(y(t.at/.55,0,1)*Math.PI)));let n=t.celebrate?1:t.act===`slide`?.96:t.act===`dive`?.93:.97;t.celebrate||t.act===`slide`||t.act===`dive`?this.movePlayer(t,e,t.vx*n,t.vz*n,!0):this.movePlayer(t,e,0,0)}if(this.separate(),this.deadT<=0){this.players.forEach(e=>{e.celebrate=0});let e=this.next;this.next=null,e()}return}if(this.elapsed+=e,this.switchCd-=e,this.breakT[0]-=e,this.breakT[1]-=e,this.managers(e),this.elapsed>this.halfSeconds&&(this.phase===`restart`&&this.restart.type!==`penalty`||Math.abs(n.x)<28||this.elapsed>this.halfSeconds*1.08)&&this.restart?.type!==`penalty`)return this.endHalf();let r=this.possTeam();r>=0&&(this.stats[r].poss+=e),(this.predT-=e)<=0&&this.predict(),this.userInput(t,e),M(this,0,e),M(this,1,e),this.phase===`restart`&&this.stepRestart(e);for(let n of this.players)this.updatePlayer(n,e,t);this.separate(),this.phase===`restart`&&!this.restart.arrived&&this.ballStep(e),this.phase===`play`&&(this.releaseWindups(e),n.owner?this.carry(n.owner,e):this.ballStep(e),this.phase===`play`&&(this.jostle(e),this.contests(e),!n.owner&&this.phase===`play`&&this.pickups(),this.phase===`play`&&this.bounds()))}endHalf(){this.half===1?(this.phase=`half`,this.emit(`half`)):(this.phase=`full`,this.emit(`full`))}startSecondHalf(){this.half=2,this.elapsed=0,this.dir=[-1,1],this.players.forEach(e=>{e.stamina=Math.min(1,e.stamina+.5)}),this.setRestart(`kickoff`,1,0,0)}predict(){this.predT=.08;let e=this.ball;if(this.pred.length=0,e.owner)return;let t={x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,curve:e.curve,spin:e.spin};for(let e=0;e<=36;e++)this.pred.push({t:e*.08,x:t.x,y:t.y,z:t.z}),w(t,.04),w(t,.04)}intercept(e,t=this.topSpeed(e,!0)){for(let n of this.pred)if(n.y<1.7&&x(n.x-e.x,n.z-e.z)<=t*Math.max(0,n.t-.14)+.7)return n;let n=this.pred[this.pred.length-1]||{x:this.ball.x,z:this.ball.z,t:0};return{x:n.x,z:n.z,t:n.t+x(n.x-e.x,n.z-e.z)/t}}userInput(e,t){if(this.human<0)return;let n=this.ball,r=this.human,i=this.ctrl;n.owner?.team===r&&n.owner!==i&&(i=this.ctrl=n.owner);let a=this.possTeam()===r;if(!n.owner&&n.passTo?.team===r&&n.passTo.role!==`GK`&&(i=this.ctrl=n.passTo),this.phase===`play`&&n.owner?.team!==r){if(e.switch)i=this.ctrl=this.bestDefender(i),this.switchCd=1.2,this.emit(`switch`);else if(this.switchCd<=0&&!n.passTo){let e=this.bestDefender(null),t=x(e.x-n.x,e.z-n.z),r=x(i.x-n.x,i.z-n.z);e!==i&&(r>t+7||i.stun>.5||i.role===`GK`)&&(i=this.ctrl=e,this.switchCd=.9)}}let o=this.phase===`restart`&&this.restart.team===r&&this.restart.arrived&&this.restart.t>.12?this.restart:null;if(o?.early){let t=o.early;o.early=null,this.orderRestart(t.kind,e.mx,e.mz,t.power);return}if(o?.type===`kickoff`&&!o.pend&&(o.push=x(e.mx,e.mz)>.4?(o.push||0)+t:0,o.push>.3)){this.orderRestart(`pass`,0,0,.5,this.at(r,7));return}let s=a||this.phase===`restart`&&this.restart.team===r;e.shootDown&&s&&(this.charging=!0,this.charge=0),this.charging&&(this.charge=Math.min(1,this.charge+t/.75),e.shootUp||!e.shootHeld)&&(this.charging=!1,this.userAct(`shoot`,e,this.charge)),s||(this.charging=!1),s?(e.pass?this.userAct(`pass`,e):e.through?this.userAct(`through`,e):e.lob&&this.userAct(`lob`,e),e.power&&this.gauge[r]>=1&&n.owner===i&&i.role!==`GK`&&this.powerShot(i,e.mz)):e.shootDown&&this.phase===`play`&&this.slide(i,e.mx,e.mz),i.wantTackle=!a&&(e.press||e.passHeld),this.buffer&&(this.buffer.t-=t)<=0&&(this.buffer=null)}bestDefender(e){let t=this.ball,n=-this.goalX(this.human),r=null,i=1e9;for(let a of this.team(this.human)){if(a.role===`GK`||a===e||a.stun>.4)continue;let o=Math.abs(a.x-n)>Math.abs(t.x-n)+1?5:0,s=x(a.x-t.x-t.vx*.3,a.z-t.z-t.vz*.3)+o;s<i&&(i=s,r=a)}return r||this.team(this.human)[5]}userAct(e,t,n=.5){let r=this.ctrl,i=this.ball;if(this.phase===`restart`){let r=this.restart;if(r.team!==this.human)return;r.arrived&&r.t>.12?this.orderRestart(e,t.mx,t.mz,n):r.early={kind:e,power:n}}else i.owner===r?this.act(r,e,t.mx,t.mz,n):this.buffer={kind:e,power:n,t:.9}}act(e,t,n,r,i=.5,a=null){if(e.wind||this.phase!==`play`)return;if(t===`shoot`)return this.startShot(e,i,r);let o=this.ball.held,s=a||this.pickTarget(e,n,r,t===`lob`).q;e.aim=s?Math.atan2(s.z-e.z,s.x-e.x):x(n,r)>.25?Math.atan2(r,n):e.face;let c=S(e.face,e.aim),l=(o?.16:t===`lob`?.17:.11)+Math.max(0,Math.abs(c)-.8)*.08;!o&&t!==`lob`&&(e.aim-=y(c,-.55,.55)),this.pickFoot(e),e.wind={t:l,dur:l,kind:t,mx:n,mz:r,power:i,target:a},e.act=o?`throwready`:t===`lob`?`lob`:`pass`,e.at=0,e.ad=9}pickFoot(e){let t=this.ball,n=(t.x-e.x)*Math.sin(e.face)-(t.z-e.z)*Math.cos(e.face);e.kf=n>.07?`L`:n<-.07?`R`:j(e.stride,x(e.vx,e.vz)).side>0?`L`:`R`}kick(e,t,n,r,i=`pass`){let a=this.ball;if(a.owner=null,a.held=!1,a.vx=t,a.vy=n,a.vz=r,a.curve=0,a.spin=0,a.last=e,a.shot=null,a.passTo=null,e.kickCd=.45,e.act=i,e.at=0,e.ad=i===`pass`?.32:.42,e.wind=null,i!==`throw`&&i!==`header`){let t=k(x(e.vx,e.vz))*.45;e.stride=2*Math.PI*(e.kf===`L`?t+.5:t),e.lst=e.stride}this.predT=0,this.emit(`kick`,{x:a.x,y:a.y,z:a.z,power:x(t,r),act:i,p:e})}markOffside(e){let t=this.ball;t.offs=null;let n=this.dir[e.team],r=this.offsideLine(e.team),i=this.team(e.team).filter(t=>t!==e&&t.x*n>r+.35);i.length&&(t.offs=new Set(i))}pickTarget(e,t,n,r){let i=x(t,n)>.25?Math.atan2(n,t):e.face,a=null,o=1e9;for(let t of this.team(e.team)){if(t===e)continue;let n=t.x-e.x,s=t.z-e.z,c=x(n,s);if(c<2.5)continue;let l=Math.abs(S(i,Math.atan2(s,n)));if(l>1.05)continue;let u=l*17+(r?Math.abs(c-25)*.25:c*.42)+(t.role===`GK`?8:0)-Math.min(this.nearestOpp(t).d,6)*.7+(r?0:y(1.5-N(this,e,t),0,2.5)*4);u<o&&(o=u,a=t)}return{q:a,a0:i}}pass(e,t,n,r=!1,i=null){let a=this.ball,o=this.dir[e.team],s=i,c=e.face;s||({q:s,a0:c}=this.pickTarget(e,t,n,!1)),this.markOffside(e);let l=a.held,u,d,f=8.2;if(s){let e=T(x(s.x-a.x,s.z-a.z),f);if(u=s.x+s.vx*e.t*.75,d=s.z+s.vz*e.t*.75,r){let e=8.5+s.st.pace*4.5;u=y(s.x+o*e,-h.L+4,h.L-5),d=b(s.z+s.vz*.4,0,Math.abs(u)>32?.16:.04),f=4,s.runT=1.6}}else u=a.x+Math.cos(c)*14,d=a.z+Math.sin(c)*14;let p=x(u-a.x,d-a.z),m=T(p,f),g=this.nearestOpp(e).d<1.6?1.6:1,_=Math.atan2(d-a.z,u-a.x),v=_+this.gauss()*(1.05-e.st.pass)*.2*this.balance(e,_)*g*this.diff[e.team].err,S=Math.min(m.v,29);if(this.stats[e.team].passes++,a.passOpen=e.team,l){let t=y(p/18,.35,1.1),n=E(a,a.x+Math.cos(v)*p*.8,h.R,a.z+Math.sin(v)*p*.8,t);this.kick(e,n.vx,n.vy,n.vz,`throw`)}else this.kick(e,Math.cos(v)*S,0,Math.sin(v)*S,`pass`);a.passTo=s}lob(e,t,n,r=null){let i=this.ball,a=r,o=e.face,s=this.dir[e.team],c=Math.abs(e.z)>13&&e.x*s>22,l,u;!a&&c&&t*s>-.4&&(a=this.crossTarget(e)),a||({q:a,a0:o}=this.pickTarget(e,t,n,!0)),this.markOffside(e),a?(l=a.x+a.vx*.7,u=a.z+a.vz*.7):(l=i.x+Math.cos(o)*26,u=i.z+Math.sin(o)*26),l=y(l,-h.L+1,h.L-3),u=y(u,-h.W+1,h.W-1);let d=y(.4+x(l-i.x,u-i.z)/33,.55,1.55),f=(1.05-e.st.pass)*3.2*this.diff[e.team].err;l+=this.gauss()*f,u+=this.gauss()*f;let p=a&&Math.abs(l)>36?1.7:.6;this.stats[e.team].passes++,i.passOpen=e.team;let m=c?y(-Math.sign(e.z)*s*.16,-.2,.2):0,g=c?0:-.05,_=E(i,l,p,u,d,m,g);this.kick(e,_.vx,_.vy,_.vz,`lob`),i.curve=m,i.spin=g,i.passTo=a}crossTarget(e){let t=this.dir[e.team],n=null,r=-1e9;for(let i of this.team(e.team)){if(i===e||i.x*t<h.L-20||Math.abs(i.z)>13)continue;let a=this.nearestOpp(i).d+i.x*t*.15-Math.abs(i.z)*.15;a>r&&(r=a,n=i)}return n}startShot(e,t,n,r=!1){if(e.wind)return;if(x(this.goalX(e.team)-e.x,e.z)>38&&!r)return this.act(e,`lob`,this.dir[e.team],(n||0)*.7,t);e.aim=Math.atan2((n||0)*3-e.z,this.goalX(e.team)-e.x),this.pickFoot(e);let i=(r?.2:.18)+Math.max(0,Math.abs(S(e.face,e.aim))-.7)*.09;e.wind={t:i,dur:i,kind:`shoot`,power:t,mz:n,sup:r},e.act=`shoot`,e.at=0,e.ad=9}powerShot(e,t){this.gauge[e.team]=0,this.freeze=1.25,this.emit(`power`,{team:e.team,p:e}),this.startShot(e,.62,t,!0)}shoot(e,t,n,r,i=!1){let a=this.ball,o=this.goalX(e.team),s=x(o-a.x,a.z),c=e!==this.ctrl,l=Math.abs(n)>.25?Math.sign(n)*Math.min(1,Math.abs(n)+.15):c?this.rng()<.5?-1:1:y(-a.z/9,-.7,.7)||this.gauss()*.4,u=(this.nearestOpp(e).d<1.4?1.35:1)*this.balance(e,Math.atan2(-a.z,o-a.x)),d=r?.25:(1.25-e.st.shoot)*u*this.diff[e.team].err*(.55+s/26)*(i?1.4:1),f=l*(h.GW-.62)+this.gauss()*d*2.5,p=r?this.rand(.5,2):.25+t*t*2.5+this.gauss()*d*1.25;t>.9&&!r&&(p+=(t-.9)*9),p=y(p,h.R,4);let m=r?35:i?14+t*6:(21.5+t*10.5)*(.88+e.st.shoot*.16),g=Math.sign(f-a.z)||1,_=i?0:-g*this.dir[e.team]*(r?.03:.05+.12*e.st.shoot)*(1-t*.5),v=i?0:r?.05:.03+t*.13,b=D(a,o,p,f,m,_,v);if(this.stats[e.team].shots++,this.addGauge(e.team,.1),a.offs=null,this.kick(e,b.vx,b.vy,b.vz,i?`header`:`shoot`),!i){e.ad=.44;let t=Math.atan2(f-a.z,o-a.x),n=e.vx*Math.cos(t)+e.vz*Math.sin(t),r=Math.max(0,2.6-n)*.8;e.vx+=Math.cos(t)*r,e.vz+=Math.sin(t)*r}a.curve=_,a.spin=v,this.lastShot=e,this.lastShotT=this.time,a.shot={by:e,sup:r,tz:f,ty:p,counted:!1},this.emit(`shot`,{p:e,sup:r,power:t,header:i})}releaseWindups(e){let t=this.ball,n=t.owner;for(let e of this.players)e.wind&&e!==n&&(e.wind=null,[`pass`,`lob`,`shoot`,`throwready`].includes(e.act)&&(e.act=null));if(!n?.wind||!t.held&&x(t.x-n.x,t.z-n.z)>1.02&&n.wind.t<n.wind.dur*.55&&(n.wind.wait=(n.wind.wait||0)+e)<.12||(n.wind.t-=e)>0)return;let r=n.wind;n.wind=null,r.kind===`shoot`?this.shoot(n,r.power,r.mz,r.sup):r.kind===`lob`?this.lob(n,r.mx,r.mz,r.target):this.pass(n,r.mx,r.mz,r.kind===`through`,r.target)}slide(e,t,n){if(e.stun>0||e.act===`slide`||e.role===`GK`)return;let r=this.ball,i=x(t,n)>.3?Math.atan2(n,t):Math.atan2(r.z+r.vz*.2-e.z,r.x+r.vx*.2-e.x);Object.assign(e,{act:`slide`,at:0,ad:.95,stun:.95,face:i,vx:Math.cos(i)*9.5,vz:Math.sin(i)*9.5,slideHit:!1}),this.emit(`slide`,{p:e})}stepRestart(e){let t=this.restart,n=t.taker,r=this.ball,i=t.team!==this.human;if(!t.arrived)t.t+=e,n.tx=t.sx,n.tz=t.sz,n.sprint=x(n.x-t.sx,n.z-t.sz)>5,(x(n.x-t.sx,n.z-t.sz)<.45||t.t>5)&&(t.arrived=!0,t.t=0,n.stun=0,n.act=null,n.y=0,Object.assign(r,{x:t.x,z:t.z,y:h.R,vx:0,vy:0,vz:0,curve:0,spin:0}),t.type===`throwin`&&this.ballInHands(n),r.lx=r.x,r.ly=r.y,r.lz=r.z,t.fresh=this.time);else if(t.t+=e,t.pend){let r=t.pend,i=y(1-(r.t-=e)/r.dur,0,1),a=t.type===`throwin`?0:1-.62/Math.abs(t.off);if(n.vx=n.vz=0,a>0){let r=i*i*(3-2*i)*a,o=t.sx+(t.x-t.sx)*r,s=t.sz+(t.z-t.sz)*r;n.vx=(o-n.x)/e,n.vz=(s-n.z)/e,n.x=o,n.z=s}r.t<.19&&!n.wind&&t.type!==`throwin`?(this.pickFoot(n),n.wind={t:r.t,dur:.19,kind:`restart`},n.act=r.kind===`shoot`?`shoot`:r.kind===`lob`?`lob`:`pass`,n.at=0,n.ad=9):n.wind&&(n.wind.t=r.t),r.t<=0&&(n.wind=null,this.takeRestart(r.kind,r.mx,r.mz,r.power,r.target))}else(i?t.t>t.wait:t.t>9)&&this.aiRestart()}orderRestart(e,t,n,r=.5,i=null){let a=this.restart;if(this.phase!==`restart`||!a.arrived||a.pend)return;let o={penalty:.62,freekick:.6,corner:.5,goalkick:.5,throwin:.14}[a.type]||.2;a.pend={kind:e,mx:t,mz:n,power:r,target:i,t:o,dur:o}}aiRestart(){let e=this.restart,t=e.taker,n=this.dir[e.team],r=x(this.goalX(e.team)-e.x,e.z);if(e.type===`penalty`)return this.orderRestart(`shoot`,0,this.rng()<.5?-.95:.95,this.rand(.25,.65));if(e.type===`freekick`&&r<25)return this.orderRestart(`shoot`,0,this.rng()<.5?-.9:.9,this.rand(.55,.8));if(e.type===`corner`)return this.orderRestart(`lob`,n,0);if(e.type===`goalkick`&&this.rng()<.5)return this.orderRestart(`lob`,n,this.rand(-.6,.6));let i=this.team(e.team).filter(e=>e!==t&&e.role!==`GK`).map(t=>{let r=x(t.x-e.x,t.z-e.z);return{q:t,s:Math.min(this.nearestOpp(t).d,7)-Math.abs(r-11)*.35+(t.x-e.x)*n*.06}}).sort((e,t)=>t.s-e.s)[0].q;this.orderRestart(`pass`,i.x-t.x,i.z-t.z,.5,i)}takeRestart(e,t,n,r=.5,i=null){let a=this.restart,o=a.taker,s=this.ball;if(this.phase!==`restart`)return;this.phase=`play`,this.restart=null,s.owner=null,s.last=o;let c=a.type;if(c===`throwin`){s.z=Math.sign(a.z)*(h.W-.1),s.y=2.05;let e=i||this.pickTarget(o,t,n,!1).q||this.nearestOf(o.team,o.x,o.z,o),r=Math.min(x(e.x-s.x,e.z-s.z),20),c=y(r/13,.4,1.4),l=Math.atan2(e.z+e.vz*c-s.z,e.x+e.vx*c-s.x);this.stats[o.team].passes++,s.passOpen=o.team;let u=E(s,s.x+Math.cos(l)*r,.5,s.z+Math.sin(l)*r,c);this.kick(o,u.vx,u.vy,u.vz,`throw`),s.passTo=e,s.offs=null,o.kickCd=.8}else if(e===`shoot`&&(c===`penalty`||c===`freekick`))c===`penalty`&&(r=Math.min(r,.85)),this.shoot(o,r,n,!1),o.kickCd=.8;else{if(e===`lob`||e===`shoot`||c===`corner`&&e!==`pass`){let e=c===`corner`?this.crossTarget(o):i;this.lob(o,t,n,e)}else this.pass(o,t,n,e===`through`,i);c!==`freekick`&&(s.offs=null),o.kickCd=.8}}topSpeed(e,t){return(t?8.2+e.st.pace*1.7:5.9+e.st.pace*.7)*(this.ball.owner===e?.92:1)*(.86+.14*Math.min(1,e.stamina*2.2))*this.diff[e.team].speed}updatePlayer(e,t,n){if(e.kickCd-=t,e.tackleCd-=t,e.stun=Math.max(0,e.stun-t),e.yellowT=Math.max(0,(e.yellowT||0)-t),e.act&&(e.at+=t,e.at>e.ad&&e.act!==`throwready`&&(e.act=null,e.y=0)),e.act===`slide`){let n=Math.exp(-2.6*t);this.movePlayer(e,t,e.vx*n,e.vz*n,!0);return}if(e.act===`dive`){if(ee(this,e),e.act!==`dive`)return;let n=e.at<.42?1:Math.exp(-7*t);e.y=e.ady*Math.sin(y(e.at/.55,0,1)*Math.PI),this.movePlayer(e,t,e.vx*n,e.vz*n,!0);return}if(e.act===`header`&&(e.y=.45*Math.sin(y(e.at/e.ad,0,1)*Math.PI)),this.phase===`restart`){if(e===this.restart.taker&&this.restart.arrived){if(this.restart.pend)return;e.vx=e.vz=0,e.face+=y(S(e.face,e===this.ctrl&&x(n.mx,n.mz)>.3?e.face:this.restart.aim),-6*t,6*t),e===this.ctrl&&x(n.mx,n.mz)>.3&&this.restart.type!==`penalty`&&(e.face+=y(S(e.face,Math.atan2(n.mz,n.mx)),-5*t,5*t));return}if(!this.isSoft(this.restart.type,this.restart.team,this.restart.x)){this.movePlayer(e,t,0,0);return}}if(e.stun>0){if(e.act===`fall`){let n=x(e.vx,e.vz),r=n>.05?Math.max(0,n-6.5*t)/n:0;this.movePlayer(e,t,e.vx*r,e.vz*r,!0)}else this.movePlayer(e,t,0,0);return}if(e.role===`GK`&&(this.phase!==`restart`||e!==this.restart.taker)){(function(e,t,n){let r=e.ball,i=t.team,a=e.dir[i],o=-a*h.L,s=e.diff[i],c=e.human===i,l=(r,i,a)=>{let o=r-t.x,s=i-t.z,c=x(o,s),l=Math.min(a,c*6);e.movePlayer(t,n,c>.05?o/c*l:0,c>.05?s/c*l:0)};if(r.owner===t){if(t.hold+=n,l(y(t.x+a,-h.L+3,h.L-3)*(Math.abs(t.x),h.L-11,1),t.z,Math.abs(t.x)>h.L-10?2:0),t.face+=y(S(t.face,a>0?0:Math.PI),-8*n,8*n),t.hold>(c?4:1.3)&&!t.wind){let n=e.team(i).filter(n=>n!==t&&e.nearestOpp(n).d>5&&x(n.x-t.x,n.z-t.z)<28).sort((n,r)=>N(e,t,r)-N(e,t,n))[0];n&&e.rng()<.7?e.act(t,`pass`,0,0,.5,n):e.act(t,`lob`,a,e.rand(-.6,.6))}return}(r.x-o)*a;let u=x(r.x-o,r.z);x(r.vx,r.vz);let d=Math.abs(r.x-o)<h.BOXX&&Math.abs(r.z)<h.BOXZ,f=(t.x-o)*a,p=null;if(!r.owner&&r.vx*a<-5&&e.phase===`play`){for(let t of e.pred)if((t.x-o)*a<=f+.15){p=t;break}}if(p&&Math.abs(p.z)<h.GW+1.3&&p.y<h.GH+.7&&p.t<1.5){r.shot&&!r.shot.counted&&(r.shot.counted=!0,e.lastShot=r.shot.by,e.lastShotT=e.time),t.react+=n;let i=.2-t.st.gk*.1-s.gk*.3;if(t.act!==`dive`&&t.react>i){let e=p.z-t.z;if(Math.abs(e)>.75&&p.t<.62){let n=y(e/Math.max(.16,p.t)*.8,-5.4-t.st.gk*1.4,5.4+t.st.gk*1.4);Object.assign(t,{act:`dive`,at:0,ad:1,stun:0,vx:0,vz:n,adz:Math.sign(e),ady:y(p.y-.7,0,1.1),face:a>0?0:Math.PI}),t.diveLock=1}else l(t.x,p.z,5.2)}else t.act!==`dive`&&l(t.x,t.z,0)}else{t.react=0;let n=!1;if(!r.owner&&d&&e.phase===`play`&&r.last!==t){let r=e.intercept(t,6.6),a=9;for(let t of e.players)t.team!==i&&(a=Math.min(a,e.intercept(t).t));r.t<a&&Math.abs(r.x-o)<h.BOXX&&(n=!0,l(r.x,r.z,7))}if(!n){let n=y(u*.13,.9,5),a=r.owner;if(a&&a.team!==i&&u<17&&Math.abs(r.z)<12){let a=!1;for(let n of e.team(i))n!==t&&x(n.x-o,n.z)<u&&x(n.x-r.x,n.z-r.z)<3&&(a=!0);n=a?y(u*.25,1,4):y(u*.6,1.5,8)}let s=n/(u||1);l(o+(r.x-o)*s,y(r.z*s,-3.4,3.4),5.6)}}ee(e,t)})(this,e,t);return}let r,i,a;if(e===this.ctrl&&this.human>=0&&(this.phase!==`restart`||e!==this.restart.taker)){let t=x(n.mx,n.mz);e.sprint=n.sprint&&e.stamina>.03;let o=this.ball,s=n.mx,c=n.mz;if(o.passTo===e&&this.phase===`play`){let n=this.intercept(e),r=x(n.x-e.x,n.z-e.z);if(r>.3){let i=Math.abs(S(Math.atan2(c,s),Math.atan2(n.z-e.z,n.x-e.x)))<1.1,a=t<.2?1:i?.72:.12;s=b(s,(n.x-e.x)/r,a),c=b(c,(n.z-e.z)/r,a)}else t<.2&&(s=c=0);e.sprint=e.sprint||r>4&&t<.2}else if((n.press||n.passHeld)&&this.possTeam()!==e.team){let t=o.owner||o,n=Math.min(.4,x(t.x-e.x,t.z-e.z)/14),r=o.x+(t.vx||0)*n-e.x,i=o.z+(t.vz||0)*n-e.z,a=x(r,i)||1;s=b(s,r/a,.8),c=b(c,i/a,.8)}let l=x(s,c);a=this.topSpeed(e,e.sprint)*b(.8,1,y((l-.15)/.45,0,1)),r=l>.12?s/l*a:0,i=l>.12?c/l*a:0}else{this.ball.owner===e&&function(e,t,n){let r=e.dir[t.team],i=e.goalX(t.team),a=e.diff[t.team],o=e.nearestOpp(t),s=t.x*r,c=e.tac[t.team],l=e.breakT[t.team]>0;t.hold+=n,t.think-=n;let u=x(i-t.x,t.z),d=Math.atan2((Math.abs(t.z)>12&&s<32?t.z:0)-t.z,i-r*(Math.abs(t.z)>12&&s<32?8:0)-t.x),f=Math.cos(d),p=Math.sin(d);for(let n of e.players)if(n.team!==t.team){let e=t.x-n.x,r=t.z-n.z,i=x(e,r);if(i<5.5&&i>.01&&e*f+r*p<i*.3){let t=(5.5-i)/5.5*.95,n=Math.sign(-r*f+e*p)||1;f+=(e/i*.35+p*n)*t,p+=(r/i*.35-f*n)*t}}Math.abs(t.z)>h.W-3&&(p-=Math.sign(t.z)*.9),s>h.L-3&&(f-=r*1.2);let m=x(f,p)||1;if(t.tx=t.x+f/m*5,t.tz=t.z+p/m*5,t.sprint=o.d>3&&t.stamina>.25||s>20&&t.stamina>.1,t.think>0||t.wind)return;if(t.think=a.think*e.rand(.7,1.3),u<30&&s>18){let n=0;for(let r of e.players)if(r.team!==t.team&&r.role!==`GK`){let e=((r.x-t.x)*(i-t.x)+(r.z-t.z)*-t.z)/u;e>.4&&e<u&&Math.abs((r.x-t.x)*-t.z-(r.z-t.z)*(i-t.x))/u<1.1&&n++}let r=Math.abs(i-t.x)/u,o=y((33-u)/18,0,1)*r*r*(n?.5/n:1)*(.65+t.st.shoot*.5)*a.shoot*(1+c.ment*.12);if(e.gauge[t.team]>=1&&u<24&&r>.55&&e.rng()<.6)return e.powerShot(t,e.rng()<.5?-.95:.95);if(e.rng()<o*1.35+(u<11?.45:0))return e.startShot(t,y(e.rand(.2,.5)+u/75,0,.8),(e.rng()<.5?-1:1)*e.rand(.55,1))}if(Math.abs(t.z)>13&&s>(c.style===`wing`?29:33)&&e.rng()<(c.style===`wing`?.8:c.style===`short`?.35:.55)){let n=e.crossTarget(t);if(n)return e.act(t,`lob`,0,0,.5,n)}let g=e.offsideLine(t.team),_=null,v=-9,b=!1;for(let n of e.team(t.team)){if(n===t)continue;let i=x(n.x-t.x,n.z-t.z);if(i<4||i>34||n.x*r>g+.2)continue;let a=N(e,t,n),o=Math.min(e.nearestOpp(n).d,7),s=(n.x-t.x)*r,u=y(a,-1,2.6)*.55+o*.13+s*.075-Math.abs(i-13)*.03-(i>22?1.1:0)-(s<-6?.35:0)-(n.role===`GK`?1.6:0)+e.rand(-.25,.25);c.style===`short`?u-=Math.abs(i-9)*.085-.3:c.style===`direct`?u+=s*.06+(i>22?1.1:0)-(i<9?.5:0):c.style===`wing`&&Math.abs(n.slot.z)>.6&&s>-4&&(u+=.45),l&&(u+=s*.06+(i>22?.6:0)),a<.5&&(u-=1.6);let d=n.runT>.3&&s>-2;d&&(u+=l?1.3:.7),u>v&&(v=u,_=n,b=d)}let S=o.d<2.6,C=o.d>5,w=(S?.85:C?2.7:1.95)-(l?.5:c.style===`short`?.3:0);t.hold<.25&&!S||(_&&v>w-Math.min(1,t.hold*.16)?x(_.x-t.x,_.z-t.z)>23?e.act(t,`lob`,0,0,.5,_):e.act(t,b&&e.rng()<.8?`through`:`pass`,0,0,.5,_):S&&s<-30&&e.rng()<.4&&e.act(t,`lob`,r,Math.sign(t.z)*.5))}(this,e,t);let n=e.tx-e.x,o=e.tz-e.z,s=x(n,o);e.idle=s<(e.busy?.25:e.idle?1.7:.45),a=e.idle&&this.ball.owner!==e?0:this.topSpeed(e,e.sprint)*y(s/1.6,.6,1),r=s?n/s*a:0,i=s?o/s*a:0}if(e.wind&&x(this.ball.x-e.x,this.ball.z-e.z)<1.02){let t=e.wind.kind===`shoot`?.62:e.wind.kind===`lob`?.72:.88,n=1-.75*y((Math.abs(S(e.face,e.aim??e.face))-.6)/1.2,0,1);r*=t*n,i*=t*n}else e.act===`shoot`&&e.at<.24&&(r*=.7,i*=.7);if(this.ball.owner===e&&!this.ball.held){let t=this.ball,n=t.x+t.vx*.12-e.x,a=t.z+t.vz*.12-e.z,o=x(n,a),s=x(r,i);if(e.ox=r,e.oz=i,!t.tight){if(s>.4&&o>.9){let e=Math.abs(S(Math.atan2(i,r),Math.atan2(a,n))),t=y((o-.9)/.4,0,.92)*y((e-.15)/.4,0,1);r=b(r,n/o*s,t),i=b(i,a/o*s,t)}else if(s<=.4&&o>.85){let e=Math.min(5,o*4);r=n/o*e,i=a/o*e}}}let o=e.sprint&&x(e.vx,e.vz)>6.4;e.stamina=y(e.stamina+(o?-.026*[.8,1,1.75][this.tac[e.team].press]:.02)*t*(120/this.halfSeconds+.5),0,1),this.movePlayer(e,t,r,i)}runner(e){let t=e.role===`GK`?1.35:1,n=e.act===`stumble`||e.act===`tackle`?.45:1;return{acc:(13+e.st.pace*4)*t*n,top:8.4+e.st.pace*1.7,grip:(this.ball.owner===e?22+e.st.control*6:25)*t*n}}movePlayer(e,t,n,r,i){let a=e.vx,o=e.vz;e.wx=n,e.wz=r,i?(e.vx=n,e.vz=r,e.plant=0):e.plant=function(e,t,n,r,i){let a=x(e.vx,e.vz),o=x(t,n);if(a<1.3){let a=t-e.vx,o=n-e.vz,s=x(a,o),c=i.acc*1.1*r,l=s>c?c/s:1;return e.vx+=a*l,e.vz+=o*l,0}let s=Math.atan2(e.vz,e.vx),c,l=0,u=0;if(o<.15)c=Math.max(0,a-(a>5?8.5:11)*r);else{let e=S(s,Math.atan2(n,t)),d=Math.abs(e),f=y((a-4.6)/3.8,0,1),p=i.grip*b(1,.6,f)/a;if(d>1.8&&a>2.6)u=1,c=a-17*r,l=y(e,-p*.35*r,p*.35*r);else{l=y(e,-p*r,p*r);let t=o*(1-.42*Math.sin(Math.min(d,Math.PI/2))*(.35+.65*f));c=t>a?Math.min(t,a+Math.max(1,i.acc*(1-.93*Math.min(1,a/i.top)))*r):Math.max(t,a-y(3+2.6*(a-t),3,11)*r)}}return e.vx=Math.cos(s+l)*c,e.vz=Math.sin(s+l)*c,u}(e,n,r,t,this.runner(e))?1:Math.max(0,e.plant-5*t);{let n=x(e.vx,e.vz);n>.2&&(e.stride+=t*2*Math.PI*n/O(n)/(this.ball.owner===e&&!this.ball.held?A:1))}e.x+=e.vx*t,e.z+=e.vz*t,e.x=y(e.x,-h.L-3,h.L+3),e.z=y(e.z,-h.W-2.4,h.W+2.4);let s=Math.min(1,12*t);if(e.ax+=((e.vx-a)/t-e.ax)*s,e.az+=((e.vz-o)/t-e.az)*s,i)return;if(e.wind&&e.aim!==void 0){e.face+=y(S(e.face,e.aim),-13*t,13*t);return}let c=[`shoot`,`pass`,`lob`,`throw`].includes(e.act);if(c&&e.at<.13)return;let l=this.ball,u=x(e.vx,e.vz),d=l.owner===e,f=x(l.x-e.x,l.z-e.z),p=e===this.ctrl&&this.human>=0,m=!d&&(u<1||u<3&&!e.sprint&&f<16&&this.phase===`play`&&(!p||this.lastInp?.press));if(d&&u<.5){let n=this.nearestOpp(e);n.d<2&&!l.held&&(e.face+=y(S(e.face,Math.atan2(e.z-n.q.z,e.x-n.q.x)),-4.5*t,4.5*t));return}let g=m?Math.atan2(l.z-e.z,l.x-e.x):Math.atan2(e.vz,e.vx),_=(d?11:c?6:9)*t;e.face+=y(S(e.face,g)*.28,-_,_)}separate(){let e=this.players,t=this.restart?.arrived?this.restart.taker:null,n=e=>(e.data.look.h||1)**2*(.8+e.st.def*.4);for(let r=0;r<22;r++)for(let i=r+1;i<22;i++){let a=e[r],o=e[i],s=o.x-a.x,c=o.z-a.z;if(Math.abs(s)>.74||Math.abs(c)>.74)continue;let l=x(s,c);if(l>=.74||l<.001)continue;let u=n(a),d=n(o),f=s/l,p=c/l,m=a===t?0:o===t?1:d/(u+d),h=1-m,g=(.74-l)*.4;a.x-=f*g*m,a.z-=p*g*m,o.x+=f*g*h,o.z+=p*g*h;let _=(o.vx-a.vx)*f+(o.vz-a.vz)*p;if(_>=0)continue;let v=_*.45;if(a.vx+=f*v*m,a.vz+=p*v*m,o.vx-=f*v*h,o.vz-=p*v*h,_<-5.2&&this.phase===`play`&&a.team!==o.team){let e=m>h?a:o;!e.act&&!e.wind&&e.role!==`GK`&&(e.act=`stumble`,e.at=0,e.ad=.42),this.emit(`bump`,{p:e,power:-_})}}}jostle(e){let t=this.ball.owner;if(!t||this.ball.held||t.role===`GK`||x(t.vx,t.vz)<3)return;let n=e=>e.st.def*.5+e.st.control*.15+(e.data.look.h||1)*1.6;for(let r of this.players){if(r.team===t.team||r.stun>0||r.act===`slide`)continue;let i=t.x-r.x,a=t.z-r.z,o=x(i,a);if(o>1.05||o<.01||r.vx*t.vx+r.vz*t.vz<4)continue;let s=y((n(r)-n(t))*1.6+.5,.08,1),c=(1.05-o)/.35,l=5.5*s*Math.min(1,c)*e,u=1-.3*s*Math.min(1,c)*e;t.vx=t.vx*u+i/o*l,t.vz=t.vz*u+a/o*l,r.vx-=i/o*l*.5,r.vz-=a/o*l*.5;return}}balance(e,t){return 1+.3*y((x(e.vx,e.vz)-4.5)/4,0,1)+.35*y(Math.abs(S(e.face,t))-.5,0,1.5)+(e.act===`stumble`?.5:0)}carry(e,t){let n=this.ball,r=x(e.vx,e.vz);if(n.last=e,n.shot=null,n.held){let r=1-Math.exp(-20*t),i=e.act===`dive`,a=i?.35:e.act===`throwready`?1.75:1.12,o=i?.75:.4;n.x=b(n.x,e.x+Math.cos(e.face)*(i?.1:o),r),n.z=b(n.z,e.z+(i?e.adz*o:Math.sin(e.face)*o),r),n.y=b(n.y,a+e.y,r),n.vx=e.vx,n.vz=e.vz,n.vy=0;return}let i=e.ox??e.wx,a=e.oz??e.wz,o=x(i,a),s=n.x-e.x,c=n.z-e.z,l=x(s,c);if(l>3){n.owner=null,n.passTo=null,e.kickCd=0,e.wind=null,this.predT=0;return}if(l<1.2?n.tight=!0:l>1.6&&(n.tight=!1),!n.tight){let e=x(n.vx,n.vz),r=e>.1?Math.max(0,e-9*t)/e:1;n.y<h.R+.05&&(n.vx*=r,n.vz*=r),n.ang=null,w(n,t);return}let u=e.wind?e.face:r>.9?Math.atan2(e.vz,e.vx):e.face,d=o>.4&&!e.wind?S(u,Math.atan2(a,i)):0,f=Math.min(1,Math.abs(d));r>2.6&&Math.abs(d)>1.8&&(d=0),(n.ang===null||n.ang===void 0)&&(n.ang=Math.atan2(c,s),n.gx=null);let p=(e.wind?15:8.5+3*e.st.control)*t;n.ang+=y(S(n.ang,u+y(d,-.8,.8)),-p,p);let m=j(e.stride,r),g=y((r-1)/6.5,0,1),_=r<.7&&o<.4,v=this.nearestOpp(e).d<2.2?.7:1,C=_?.43:b(.56,.8,g)+b(.04,.22,g)*m.g*(1-.6*f)*(1.45-.55*e.st.control)*v,T=_?-.05:(m.fast?-.07:.075*Math.cos(e.stride+.15*Math.PI))*Math.min(1,r/2),E=Math.cos(n.ang)*C+Math.sin(n.ang)*T,D=Math.sin(n.ang)*C-Math.cos(n.ang)*T,O=n.gx===null?0:(E-n.gx)/t,k=n.gx===null?0:(D-n.gz)/t;n.gx=E,n.gz=D;let A=e.vx+y(O,-7,7)+(E-s-e.vx*t)*15-n.vx,M=e.vz+y(k,-7,7)+(D-c-e.vz*t)*15-n.vz,N=x(A,M),ee=Math.min(1,100*t/(N||1));n.vx+=A*ee,n.vz+=M*ee,n.curve=n.spin=0,m.n!==n.touchN&&(n.touchN=m.n,r>1.5&&(e.touch=this.time,m.fast||m.n%2)&&this.emit(`touch`,{p:e,v:r})),w(n,t)}gain(e,t=!1){let n=this.ball,r=n.last;if(n.offs?.has(e))return this.offside(e);if(r&&r!==e&&(n.passOpen===e.team&&r.team===e.team&&(this.stats[e.team].passOk++,this.addGauge(e.team,.035)),r.team!==e.team&&!t&&this.emit(`steal`,{p:e}),r.team!==e.team&&(this.breakT[e.team]=this.tac[e.team].style===`counter`&&e.x*this.dir[e.team]<12?6:0)),n.passOpen=-1,n.owner=e,n.last=e,n.held=t,n.passTo=null,n.shot=null,n.offs=null,n.curve=n.spin=0,n.tight=!1,n.ang=null,!t){let t=y((x(n.vx-e.vx,n.vz-e.vz)-5)*.035*(1.35-e.st.control),.04,.42);n.vx=b(e.vx,n.vx,t),n.vz=b(e.vz,n.vz,t),n.vy=Math.min(n.vy,0)*.2,n.tight=!1,n.ang=null}if(r!==e&&this.emit(`gain`,{p:e,held:t}),e.hold=0,e.think=this.rand(.18,.36),e.act=e.act===`dive`?e.act:null,e.wind=null,this.pred.length=0,this.human>=0&&e.team===this.human){this.ctrl=e;let n=this.buffer;if(this.buffer=null,n&&!t&&e.role!==`GK`){let t=this.lastInp||ne;this.act(e,n.kind,t.mx,t.mz,n.power)}}}softDead(e,t,n,r,i){let a=this.isSoft(t,n,r,i);this.dead(a?e:e+.5,()=>this.setRestart(t,n,r,i,a),!a)}offside(e){this.stats[e.team].offside++,this.emit(`offside`,{p:e,team:e.team});let t=y(e.x,-h.L+6,h.L-6),n=e.z,r=1-e.team;this.ball.offs=null,this.ball.vx*=.2,this.ball.vz*=.2,this.softDead(1,`freekick`,r,t,n)}contests(){let e=this.ball,t=e.owner;for(let n of this.players)if(n.act===`slide`&&!n.slideHit&&n.at<.55){let r=n.x+Math.cos(n.face)*.7,i=n.z+Math.sin(n.face)*.7,a=x(r-e.x,i-e.z);if(t&&t.team!==n.team&&!e.held){let e=x(n.x-t.x,n.z-t.z),r=Math.cos(n.face-t.face)>.55;if(e<1.05&&(r&&a>.55||a>1.05))return n.slideHit=!0,this.foul(n,t)}if(a<1&&e.y<.8&&!e.held&&e.owner!==n){n.slideHit=!0,t&&t.team!==n.team&&(t.stun=.75,t.act=`fall`,t.at=0,t.ad=.75,t.wind=null,this.stats[n.team].tackles++,this.addGauge(n.team,.1)),e.owner=null,e.last=n,e.passTo=null,e.shot=null,e.passOpen=-1,e.offs=null;let r=this.rand(4,7);e.vx=Math.cos(n.face)*r+this.gauss()*2,e.vz=Math.sin(n.face)*r+this.gauss()*2,e.vy=1,n.kickCd=.2,this.predT=0,this.emit(`tackle`,{p:n,slide:!0});return}}if(t&&!e.held&&t.role!==`GK`)for(let n of this.players){if(n.team===t.team||n.stun>0||n.tackleCd>0||n.role===`GK`||n.act===`slide`)continue;let r=x(n.x-e.x,n.z-e.z),i=n===this.ctrl&&r<.62;if(r>.95||!(n.wantTackle||i))continue;let a=Math.cos(Math.atan2(n.z-t.z,n.x-t.x)-t.face),o=this.diff[n.team].tackle-this.diff[t.team].tackle*.5,s=.36+(n.st.def-t.st.control)*.5+a*.12+(t.sprint?.05:-.06)+y(x(e.x-t.x,e.z-t.z)-.8,0,1)*.3+o+(n===this.ctrl?.14:0);if(n.tackleCd=.75,n.act=`tackle`,n.at=0,n.ad=.34,this.rng()<y(s,.08,.82)){if(t.stun=.5,t.wind=null,t.tackleCd=.6,this.stats[n.team].tackles++,this.addGauge(n.team,.08),this.emit(`tackle`,{p:n}),e.passOpen=-1,e.offs=null,this.rng()<.35){let t=n.face+this.gauss()*.7,r=this.rand(3.5,6.5);e.owner=null,e.last=n,e.passTo=null,e.vx=Math.cos(t)*r,e.vz=Math.sin(t)*r,e.curve=e.spin=0,this.predT=0}else this.gain(n);n.act=`tackle`,n.at=0,n.ad=.34;return}n.stun=.42,this.emit(`dodge`,{p:t})}}foul(e,t){this.stats[e.team].fouls++,t.act=`fall`,t.at=0,t.ad=1.6,t.stun=1.6,t.wind=null;let n=this.ball;n.owner=null,n.vx*=.3,n.vz*=.3,n.offs=null,n.shot=null;let r=t.x,i=t.z,a=t.team,o=this.dir[a],s=r*o>h.L-h.BOXX&&Math.abs(i)<h.BOXZ,c=this.rng()<(s?.6:.35);c&&(e.yellow++,this.stats[e.team].yellow++),this.emit(`foul`,{p:e,on:t,pen:s,card:c}),s?this.dead(c?2.6:1.9,()=>this.setRestart(`penalty`,a,o*(h.L-h.SPOT),0)):this.softDead(c?2.3:1.4,`freekick`,a,y(r,-h.L+1,h.L-1),y(i,-h.W+1,h.W-1))}ballStep(e){let t=this.ball,n=y(Math.ceil(x(t.vx,t.vy,t.vz)*e/.12),1,6);t.px=t.x,t.pz=t.z;for(let r=0;r<n&&(this.ballSub(e/n),!(this.phase===`play`&&(Math.abs(t.x)>h.L+h.R||Math.abs(t.z)>h.W+h.R)));r++);}ballSub(e){let t=this.ball,n=w(t,e);n>2.5&&this.emit(`bounce`,{x:t.x,z:t.z,power:n});let r=Math.sign(t.x)||1,i=h.L*r;if(Math.abs(t.x)>h.L&&this.scored){let n=h.L+h.GD-t.y*.3;if(Math.abs(t.x)>n-.5){let i=Math.abs(t.x)-n+.5;t.vx-=r*i*260*e,t.vx*=1-7*e,t.vz*=1-5*e,Math.abs(t.x)>n+.25&&(t.x=(n+.25)*r,t.vx*=-.1),this.netted||(this.netted=!0,this.emit(`net`,{x:t.x,y:t.y,z:t.z}))}Math.abs(t.z)>h.GW-.15&&(t.z=Math.sign(t.z)*(h.GW-.15),t.vz*=-.15,t.vx*=.5),t.y>h.GH-.1&&(t.y=h.GH-.1,t.vy*=-.1);return}if(Math.abs(t.x)>h.L-.6&&Math.abs(t.x)<h.L+.6&&this.phase===`play`){if(t.y<h.GH+.1)for(let e of[-1,1]){let n=t.x-i,r=t.z-e*h.GW,a=x(n,r),o=.09+h.R;if(a<o&&a>1e-4){let s=n/a,c=r/a,l=t.vx*s+t.vz*c;t.x=i+s*o,t.z=e*h.GW+c*o,l<0&&(t.vx-=1.7*l*s,t.vz-=1.7*l*c,t.shot=null,this.predT=0,this.emit(`post`,{x:t.x,y:t.y,z:t.z}))}}if(Math.abs(t.z)<h.GW){let e=t.x-i,n=t.y-h.GH,r=x(e,n),a=.09+h.R;if(r<a&&r>1e-4){let o=e/r,s=n/r,c=t.vx*o+t.vy*s;t.x=i+o*a,t.y=h.GH+s*a,c<0&&(t.vx-=1.6*c*o,t.vy-=1.6*c*s,t.shot=null,this.predT=0,this.emit(`post`,{x:t.x,y:t.y,z:t.z}))}}}let a=Math.abs(t.x);a>h.L+.2&&a<h.L+h.GD&&Math.abs(t.z)<h.GW+.1&&t.y<h.GH&&!this.scored&&(Math.abs(t.z)>h.GW-.35?(t.z=Math.sign(t.z)*(h.GW+.1),t.vz*=-.2,t.vx*=.6):(t.vx*=-.2,t.x=r*(h.L+h.GD),t.vz*=.5),this.emit(`sidenet`,{x:t.x,y:t.y,z:t.z})),a>h.L+5.7&&t.y<1.25&&(t.x=r*(h.L+5.7),t.vx*=-.4),t.z<-h.W-3.9&&t.y<1.25&&(t.z=-h.W-3.9,t.vz*=-.4),t.z>h.W+5&&(t.z=h.W+5,t.vz*=-.3)}pickups(){let e=this.ball,t=x(e.vx,e.vz),n=null,r=9;for(let i of this.players){if(i.kickCd>0||i.stun>0||i.role===`GK`||e.shot&&e.shot.by.team===i.team&&t>9)continue;let a=e.x-(e.px??e.x),o=e.z-(e.pz??e.z),s=a*a+o*o,c=s>1e-6?y(((i.x-e.px)*a+(i.z-e.pz)*o)/s,0,1):0,l=s>1e-6?e.px+a*c:e.x,u=s>1e-6?e.pz+o*c:e.z,d=e.shot&&e.shot.by.team!==i.team,f=x(i.x-l,i.z-u);f>(d?.5:(e.y<1.1?.72:.8)+(e.passTo===i?.24:0))||e.y>2.35||f<r&&(r=f,n=i)}if(!n)return;let i=n,a=x(e.vx-i.vx,e.vz-i.vz),o=e.last?.team===i.team,s=this.dir[i.team],c=Math.abs(i.x+h.L*s);if(e.offs?.has(i))return this.offside(i);if(e.shot&&!o){if(i.kickCd=.4,e.y>1.95||e.shot.sup&&this.rng()<.5)return;let t=e.x-i.x,n=e.z-i.z,r=x(t,n)||1,a=Math.min(0,(e.vx*t+e.vz*n)/r);e.vx=(e.vx-1.4*a*t/r)*.5+this.gauss()*2,e.vz=(e.vz-1.4*a*n/r)*.5+this.gauss()*2,e.vy=this.rand(.3,2.4),e.curve=e.spin=0,e.last=i,e.shot=null,e.passTo=null,this.predT=0,this.emit(`block`,{p:i});return}if(e.y>1.15){i.act=`header`,i.at=0,i.ad=.5;let t=x(this.goalX(i.team)-i.x,i.z),n=i===this.ctrl?this.buffer?.kind===`shoot`||t<9:t<13;if(t<16&&n){let e=this.lastInp||ne,t=this.rand(.05,.5);this.buffer=null,this.shoot(i,t,i===this.ctrl?e.mz:0,!1,!0);return}if(o&&c>=25&&e.y<2.1)return i.act=`trap`,i.ad=.3,this.emit(`trap`,{p:i}),this.gain(i);let r=!o||c<25,a=r?Math.atan2(this.gauss()*.8,s):i.face,l=r?this.rand(8,13):3;o&&e.passOpen===i.team&&this.stats[i.team].passOk++,e.passOpen=-1,e.offs=null,e.passTo=null,e.last=i,e.vx=Math.cos(a)*l,e.vz=Math.sin(a)*l,e.vy=r?3:0,i.kickCd=r?.5:.12,this.predT=0,this.emit(`header`,{p:i});return}let l=o?.98-Math.max(0,a-17)*.05+i.st.control*.06:.36+i.st.def*.3-Math.max(0,a-9)*.045+this.diff[i.team].tackle*.4;if(this.rng()<l)x(e.vx,e.vz)>4&&this.emit(`trap`,{p:i}),this.gain(i);else{i.kickCd=.35;let n=Math.atan2(e.vz,e.vx)+this.gauss()*.8;e.vx=Math.cos(n)*t*.45,e.vz=Math.sin(n)*t*.45,e.vy=this.rand(0,1.5),o||(e.passTo=null,e.offs=null),e.last=i,e.passOpen=-1,this.predT=0}}bounds(){let e=this.ball;if(e.held)return;let t=Math.abs(e.x),n=Math.abs(e.z),r=Math.sign(e.x);if(t>h.L+h.R){if(!e.owner&&n<h.GW&&e.y<h.GH)return this.goal(this.dir[0]===r?0:1);let t=+(this.dir[0]===r),i=e.last?.team??1-t,a=Math.sign(e.z)||1;e.owner=null,e.passTo=null,e.offs=null,e.shot&&this.emit(`miss`,{p:e.shot.by,near:n<h.GW+1.6&&e.y<4}),this.emit(`out`),i===t?(this.stats[1-t].corners++,this.dead(1.1,()=>this.setRestart(`corner`,1-t,r*(h.L-.4),a*(h.W-.4)))):this.softDead(.7,`goalkick`,t,r*(h.L-h.SIXX),a*4)}else if(n>h.W+h.R){let t=e.last?1-e.last.team:0,n=y(e.x,-h.L+1,h.L-1),r=Math.sign(e.z)*h.W;e.owner=null,e.passTo=null,e.offs=null,this.emit(`out`),this.softDead(.35,`throwin`,t,n,r)}}goal(e){let t=this.ball,n=t.shot?.by||t.last;n&&n.team!==e&&this.lastShot?.team===e&&this.time-this.lastShotT<2&&(n=this.lastShot);let r=n&&n.team!==e;!r&&this.lastShot===n&&this.time-this.lastShotT<3&&this.stats[e].onTarget++,this.score[e]++,this.scored=!0,this.netted=!1;let i={team:e,p:n,own:r,minute:Math.max(1,Math.ceil(this.minute)),sup:!!t.shot?.sup};this.goals.push(i),this.emit(`goal`,i),this.addGauge(1-e,.3),t.shot=null,t.passTo=null,t.offs=null;for(let i of this.players)i.stun=0,i.wind=null,i.act=i.team===e?`cheer`:`sad`,i.at=this.rand(.4),i.ad=9,i.y=0,i===n&&!r&&(i.celebrate=1,i.vx=Math.sign(t.x)*-2,i.vz=4.2);this.dead(5.2,()=>{this.scored=!1,this.players.forEach(e=>{e.act=null}),this.setRestart(`kickoff`,1-e,0,0)})}},ae={w:innerWidth,h:innerHeight,rot:!1,ox:0,oy:0},oe=[],se=null,ce=``,le=e=>{oe.push(e)};function ue(){if(!se)return;let e=innerWidth,t=innerHeight,n=document.body.classList.contains(`is-touch`),r=[e,t,n].join();if(r===ce||!e||!t)return;ce=r,ae.rot=n&&t>e;let i=ae.rot?t:e,a=ae.rot?e:t,o=a;i/a<1.2&&(a=Math.round(i/1.5)),ae.w=i,ae.h=a;let s=Math.round((o-a)/2);ae.ox=ae.rot?e-s:0,ae.oy=ae.rot?0:s,se.style.width=i+`px`,se.style.height=a+`px`,se.style.transform=ae.rot?`translate(${ae.ox}px,0) rotate(90deg)`:s?`translate(0,${s}px)`:`none`,se.classList.toggle(`rot`,ae.rot);for(let e of oe)e(ae)}var de=(e,t)=>ae.rot?{x:t,y:ae.ox-e}:{x:e,y:t-ae.oy},fe=document.documentElement,pe=fe.requestFullscreen||fe.webkitRequestFullscreen,me=document.exitFullscreen||document.webkitExitFullscreen,he=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),ge=()=>matchMedia(`(display-mode:standalone),(display-mode:fullscreen)`).matches||navigator.standalone===!0;async function _e(){if(he())return!0;if(!pe)return!1;try{await pe.call(fe,{navigationUI:`hide`})}catch{return!1}try{await screen.orientation?.lock?.(`landscape`)}catch{}return!0}var ve=async()=>he()?(await me.call(document),!0):_e(),ye=`attached`,be=1e3,xe=1001,Se=1002,Ce=1003,we=1004,Te=1005,Ee=1006,P=1007,et=1008,tt=1009,nt=1010,rt=1011,it=1012,at=1013,ot=1014,F=1015,st=1016,ct=1017,lt=1018,ut=1020,dt=35902,I=35899,L=1021,ft=1022,pt=1023,mt=1026,ht=1027,gt=1028,_t=1029,vt=1030,yt=1031,bt=1033,xt=33776,St=33777,Ct=33778,wt=33779,Tt=35840,Et=35841,en=35842,tn=35843,nn=36196,rn=37492,an=37496,on=37488,sn=37489,cn=37490,ln=37491,un=37808,dn=37809,fn=37810,pn=37811,mn=37812,hn=37813,gn=37814,_n=37815,vn=37816,yn=37817,bn=37818,xn=37819,Sn=37820,Cn=37821,wn=36492,Tn=36494,En=36495,er=36283,tr=36284,nr=36285,rr=36286,ir=2300,ar=2301,or=2302,sr=2303,cr=2400,lr=2401,ur=2402,dr=3200,fr=`srgb`,pr=`srgb-linear`,mr=`linear`,hr=`srgb`,gr=7680,_r=35044,vr=35048,yr=2e3;function br(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xr={};function Sr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Cr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Cr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Cr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wr(...e){let t=e.join(` `);t in xr||(xr[t]=!0,R(...e))}var Tr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ei=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ti=Math.PI/180,ni=180/Math.PI;function ri(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ei[e&255]+ei[e>>8&255]+ei[e>>16&255]+ei[e>>24&255]+`-`+ei[t&255]+ei[t>>8&255]+`-`+ei[t>>16&15|64]+ei[t>>24&255]+`-`+ei[n&63|128]+ei[n>>8&255]+`-`+ei[n>>16&255]+ei[n>>24&255]+ei[r&255]+ei[r>>8&255]+ei[r>>16&255]+ei[r>>24&255]).toLowerCase()}function ii(e,t,n){return Math.max(t,Math.min(n,e))}function ai(e,t,n){return(1-n)*e+n*t}function oi(e){return 2**Math.floor(Math.log2(e))}function si(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ci(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=si(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function li(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=si(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ii(this.x,e.x,t.x),this.y=ii(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ii(this.x,e,t),this.y=ii(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ii(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ii(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ii(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ii(this.x,e.x,t.x),this.y=ii(this.y,e.y,t.y),this.z=ii(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ii(this.x,e,t),this.y=ii(this.y,e,t),this.z=ii(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ii(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return di.copy(this).projectOnVector(e),this.sub(di)}reflect(e){return this.sub(di.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ii(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},di=new V,fi=new ui,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pi.makeScale(e,t)),this}rotate(e){return wr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pi.makeRotation(-e)),this}translate(e,t){return wr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pi=new H,mi=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hi=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gi=function(){let e={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_i(e.r),e.g=_i(e.g),e.b=_i(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vi(e.r),e.g=vi(e.g),e.b=vi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pr]:{primaries:t,whitePoint:r,transfer:mr,toXYZ:mi,fromXYZ:hi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:fr},outputColorSpaceConfig:{drawingBufferColorSpace:fr}},[fr]:{primaries:t,whitePoint:r,transfer:hr,toXYZ:mi,fromXYZ:hi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:fr}}}),e}();function _i(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yi,bi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yi===void 0&&(yi=br(`canvas`)),yi.width=e.width,yi.height=e.height;let t=yi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=br(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_i(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_i(t[e]/255)*255):t[e]=_i(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xi=0,Si=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xi++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ci(r[t].image)):e.push(Ci(r[t]))}else e=Ci(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ci(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var wi=0,Ti=new V,Ei=class e extends Er{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xe,i=xe,a=Ee,o=et,s=pt,c=tt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wi++}),this.uuid=ri(),this.name=``,this.source=new Si(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ti).x}get height(){return this.source.getSize(Ti).y}get depth(){return this.source.getSize(Ti).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case be:e.x-=Math.floor(e.x);break;case xe:e.x=e.x<0?0:1;break;case Se:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case be:e.y-=Math.floor(e.y);break;case xe:e.y=e.y<0?0:1;break;case Se:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ei.DEFAULT_IMAGE=null,Ei.DEFAULT_MAPPING=300,Ei.DEFAULT_ANISOTROPY=1;var ea=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ii(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ii(this.x,e.x,t.x),this.y=ii(this.y,e.y,t.y),this.z=ii(this.z,e.z,t.z),this.w=ii(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ii(this.x,e,t),this.y=ii(this.y,e,t),this.z=ii(this.z,e,t),this.w=ii(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ii(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ta=class extends Er{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ea(0,0,e,t),this.scissorTest=!1,this.viewport=new ea(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ei({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ee,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Si(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},na=class extends ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends Ei{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ia=class extends Ei{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},aa=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/oa.setFromMatrixColumn(e,0).length(),i=1/oa.setFromMatrixColumn(e,1).length(),a=1/oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ca,e,la)}lookAt(e,t,n){let r=this.elements;return fa.subVectors(e,t),fa.lengthSq()===0&&(fa.z=1),fa.normalize(),ua.crossVectors(n,fa),ua.lengthSq()===0&&(Math.abs(n.z)===1?fa.x+=1e-4:fa.z+=1e-4,fa.normalize(),ua.crossVectors(n,fa)),ua.normalize(),da.crossVectors(fa,ua),r[0]=ua.x,r[4]=da.x,r[8]=fa.x,r[1]=ua.y,r[5]=da.y,r[9]=fa.y,r[2]=ua.z,r[6]=da.z,r[10]=fa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=oa.set(r[0],r[1],r[2]).length(),o=oa.set(r[4],r[5],r[6]).length(),s=oa.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sa.copy(this);let c=1/a,l=1/o,u=1/s;return sa.elements[0]*=c,sa.elements[1]*=c,sa.elements[2]*=c,sa.elements[4]*=l,sa.elements[5]*=l,sa.elements[6]*=l,sa.elements[8]*=u,sa.elements[9]*=u,sa.elements[10]*=u,t.setFromRotationMatrix(sa),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},oa=new V,sa=new aa,ca=new V(0,0,0),la=new V(1,1,1),ua=new V,da=new V,fa=new V,pa=new aa,ma=new ui,ha=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ii(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ii(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ii(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ii(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ii(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ii(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ma.setFromEuler(this),this.setFromQuaternion(ma,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ha.DEFAULT_ORDER=`XYZ`;var ga=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_a=0,va=new V,ya=new ui,ba=new aa,xa=new V,Sa=new V,Ca=new V,wa=new ui,Ta=new V(1,0,0),Ea=new V(0,1,0),eo=new V(0,0,1),to={type:`added`},no={type:`removed`},ro={type:`childadded`,child:null},io={type:`childremoved`,child:null},ao=!0,oo=!0,so=class e extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_a++}),this.uuid=ri(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new ha,r=new ui,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new aa},normalMatrix:{value:new H}}),this.matrix=new aa,this.matrixWorld=new aa,this.matrixAutoUpdate=ao,this.matrixWorldAutoUpdate=oo,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.multiply(ya),this}rotateOnWorldAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.premultiply(ya),this}rotateX(e){return this.rotateOnAxis(Ta,e)}rotateY(e){return this.rotateOnAxis(Ea,e)}rotateZ(e){return this.rotateOnAxis(eo,e)}translateOnAxis(e,t){return va.copy(e).applyQuaternion(this.quaternion),this.position.add(va.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ta,e)}translateY(e){return this.translateOnAxis(Ea,e)}translateZ(e){return this.translateOnAxis(eo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ba.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ba.lookAt(Sa,xa,this.up):ba.lookAt(xa,Sa,this.up),this.quaternion.setFromRotationMatrix(ba),r&&(ba.extractRotation(r.matrixWorld),ya.setFromRotationMatrix(ba),this.quaternion.premultiply(ya.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(to),ro.child=e,this.dispatchEvent(ro),ro.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(no),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ba.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ba.multiply(e.parent.matrixWorld)),e.applyMatrix4(ba),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(to),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,Ca),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,wa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ao}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ao=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oo=e}};so.DEFAULT_UP=new V(0,1,0);var co=class extends so{constructor(){super(),this.isGroup=!0,this.type=`Group`}},lo={type:`move`},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new co,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new co,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new co,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new co;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},po={h:0,s:0,l:0},mo={h:0,s:0,l:0};function ho(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gi.workingColorSpace){return this.r=e,this.g=t,this.b=n,gi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gi.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=ii(t,0,1),n=ii(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ho(i,r,e+1/3),this.g=ho(i,r,e),this.b=ho(i,r,e-1/3)}return gi.colorSpaceToWorking(this,r),this}setStyle(e,t=fr){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fr){let n=fo[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fr){return gi.workingToColorSpace(go.copy(this),e),Math.round(ii(go.r*255,0,255))*65536+Math.round(ii(go.g*255,0,255))*256+Math.round(ii(go.b*255,0,255))}getHexString(e=fr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gi.workingColorSpace){gi.workingToColorSpace(go.copy(this),t);let n=go.r,r=go.g,i=go.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gi.workingColorSpace){return gi.workingToColorSpace(go.copy(this),t),e.r=go.r,e.g=go.g,e.b=go.b,e}getStyle(e=fr){gi.workingToColorSpace(go.copy(this),e);let t=go.r,n=go.g,r=go.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(po),this.setHSL(po.h+e,po.s+t,po.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(po),e.getHSL(mo),po.s===0&&(po.h=mo.h),mo.s===0&&(mo.h=po.h);let n=ai(po.h,mo.h,t),r=ai(po.s,mo.s,t),i=ai(po.l,mo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},go=new U;U.NAMES=fo;var _o=class extends so{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ha,this.environmentIntensity=1,this.environmentRotation=new ha,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vo=new V,yo=new V,bo=new V,xo=new V,So=new V,Co=new V,wo=new V,To=new V,Eo=new V,es=new V,ts=new ea,ns=new ea,rs=new ea,is=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vo.subVectors(e,t),r.cross(vo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vo.subVectors(r,t),yo.subVectors(n,t),bo.subVectors(e,t);let a=vo.dot(vo),o=vo.dot(yo),s=vo.dot(bo),c=yo.dot(yo),l=yo.dot(bo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xo)!==null&&xo.x>=0&&xo.y>=0&&xo.x+xo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xo.x),s.addScaledVector(a,xo.y),s.addScaledVector(o,xo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ts.setScalar(0),ns.setScalar(0),rs.setScalar(0),ts.fromBufferAttribute(e,t),ns.fromBufferAttribute(e,n),rs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ts,i.x),a.addScaledVector(ns,i.y),a.addScaledVector(rs,i.z),a}static isFrontFacing(e,t,n,r){return vo.subVectors(n,t),yo.subVectors(e,t),vo.cross(yo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vo.subVectors(this.c,this.b),yo.subVectors(this.a,this.b),vo.cross(yo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;So.subVectors(r,n),Co.subVectors(i,n),To.subVectors(e,n);let s=So.dot(To),c=Co.dot(To);if(s<=0&&c<=0)return t.copy(n);Eo.subVectors(e,r);let l=So.dot(Eo),u=Co.dot(Eo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(So,a);es.subVectors(e,i);let f=So.dot(es),p=Co.dot(es);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Co,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(So,a).addScaledVector(Co,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},as=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ss):ss.fromBufferAttribute(r,t),ss.applyMatrix4(e.matrixWorld),this.expandByPoint(ss);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),cs.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),cs.copy(e.boundingBox)),cs.applyMatrix4(e.matrixWorld),this.union(cs)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ss),ss.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hs),gs.subVectors(this.max,hs),ls.subVectors(e.a,hs),us.subVectors(e.b,hs),ds.subVectors(e.c,hs),!bs(ys,ls,us,ds,gs)))return!1;fs.subVectors(us,ls),ps.subVectors(ds,us),ms.subVectors(ls,ds);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-ms.z,ms.y,fs.z,0,-fs.x,ps.z,0,-ps.x,ms.z,0,-ms.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-ms.y,ms.x,0];return bs(t,ls,us,ds,gs)?(_s.crossVectors(fs,ps),t=[_s.x,_s.y,_s.z],bs(t,ls,us,ds,gs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new V,new V,new V,new V,new V,new V,new V,new V],ss=new V,cs=new as,ls=new V,us=new V,ds=new V,fs=new V,ps=new V,ms=new V,hs=new V,gs=new V,_s=new V,vs=new V,ys=[1,0,0,0,1,0,0,0,1];function bs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){vs.fromArray(e,a);let o=i.x*Math.abs(vs.x)+i.y*Math.abs(vs.y)+i.z*Math.abs(vs.z),s=t.dot(vs),c=n.dot(vs),l=r.dot(vs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xs=new V,Ss=new B,Cs=0,ws=class extends Er{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cs++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_r,this.updateRanges=[],this.gpuType=F,this.version=0,this._normalizationScale=e===void 0?void 0:si(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ss.fromBufferAttribute(this,t),Ss.applyMatrix3(e),this.setXY(t,Ss.x,Ss.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix3(e),this.setXYZ(t,xs.x,xs.y,xs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix4(e),this.setXYZ(t,xs.x,xs.y,xs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyNormalMatrix(e),this.setXYZ(t,xs.x,xs.y,xs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.transformDirection(e),this.setXYZ(t,xs.x,xs.y,xs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ci(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?li(e,this.array):Math.round(e*t)}},Ts=class extends ws{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Es=class extends ws{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ec=class extends ws{constructor(e,t,n){super(new Float32Array(e),t,n)}},tc=new as,nc=new V,rc=new V,ic=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?tc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nc.subVectors(e,this.center);let t=nc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(nc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nc.copy(e.center).add(rc)),this.expandByPoint(nc.copy(e.center).sub(rc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ac=0,oc=new aa,sc=new so,cc=new V,lc=new as,uc=new as,dc=new V,fc=new V,pc=new V,mc=class e extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ac++}),this.uuid=ri(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Es:Ts)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oc.makeRotationFromQuaternion(e),this.applyMatrix4(oc),this}rotateX(e){return oc.makeRotationX(e),this.applyMatrix4(oc),this}rotateY(e){return oc.makeRotationY(e),this.applyMatrix4(oc),this}rotateZ(e){return oc.makeRotationZ(e),this.applyMatrix4(oc),this}translate(e,t,n){return oc.makeTranslation(e,t,n),this.applyMatrix4(oc),this}scale(e,t,n){return oc.makeScale(e,t,n),this.applyMatrix4(oc),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cc).negate(),this.translate(cc.x,cc.y,cc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ec(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lc.setFromBufferAttribute(n),this.morphTargetsRelative?(fc.addVectors(this.boundingBox.min,lc.min),pc.addVectors(this.boundingBox.max,lc.max),this.boundingBox.expandByPoint(fc),this.boundingBox.expandByPoint(pc)):(this.boundingBox.expandByPoint(lc.min),this.boundingBox.expandByPoint(lc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ic);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(lc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uc.setFromBufferAttribute(n),this.morphTargetsRelative?(fc.addVectors(lc.min,uc.min),pc.addVectors(lc.max,uc.max),lc.expandByPoint(fc),lc.expandByPoint(pc)):(lc.expandByPoint(uc.min),lc.expandByPoint(uc.max))}lc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)dc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(dc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)dc.fromBufferAttribute(a,t),o&&(cc.fromBufferAttribute(e,t),dc.add(cc)),r=Math.max(r,n.distanceToSquared(dc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ws(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ws(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dc.fromBufferAttribute(e,t),dc.normalize(),e.setXYZ(t,dc.x,dc.y,dc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ws(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},hc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_r,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ri()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var _c=new V,vc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:si(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix4(e),this.setXYZ(t,_c.x,_c.y,_c.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.applyNormalMatrix(e),this.setXYZ(t,_c.x,_c.y,_c.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.transformDirection(e),this.setXYZ(t,_c.x,_c.y,_c.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Sr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ws(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Sr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ci(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?li(e,this.data.array):Math.round(e*t)}},yc=new V,bc=new V,xc=new H,Sc=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yc.subVectors(n,t).cross(bc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xc.getNormalMatrix(e),r=this.coplanarPoint(yc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cc=0,wc=class extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=ri(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Sc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Tc=class extends wc{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ec,el=new V,tl=new V,nl=new V,rl=new B,il=new B,al=new aa,ol=new V,sl=new V,cl=new V,ll=new B,ul=new B,dl=new B,fl=class extends so{constructor(e=new Tc){if(super(),this.isSprite=!0,this.type=`Sprite`,Ec===void 0){Ec=new mc;let e=new hc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ec.setIndex([0,1,2,0,2,3]),Ec.setAttribute(`position`,new vc(e,3,0,!1)),Ec.setAttribute(`uv`,new vc(e,2,3,!1))}this.geometry=Ec,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),tl.setFromMatrixScale(this.matrixWorld),al.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nl.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tl.multiplyScalar(-nl.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;pl(ol.set(-.5,-.5,0),nl,a,tl,r,i),pl(sl.set(.5,-.5,0),nl,a,tl,r,i),pl(cl.set(.5,.5,0),nl,a,tl,r,i),ll.set(0,0),ul.set(1,0),dl.set(1,1);let o=e.ray.intersectTriangle(ol,sl,cl,!1,el);if(o===null&&(pl(sl.set(-.5,.5,0),nl,a,tl,r,i),ul.set(0,1),(o=e.ray.intersectTriangle(ol,cl,sl,!1,el))===null))return;let s=e.ray.origin.distanceTo(el);s<e.near||s>e.far||t.push({distance:s,point:el.clone(),uv:is.getInterpolation(el,ol,sl,cl,ll,ul,dl,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function pl(e,t,n,r,i,a){rl.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?il.copy(rl):(il.x=a*rl.x-i*rl.y,il.y=i*rl.x+a*rl.y),e.copy(t),e.x+=il.x,e.y+=il.y,e.applyMatrix4(al)}var ml=new V,hl=new V,gl=new V,_l=new V,vl=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ml)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ml.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ml.copy(this.origin).addScaledVector(this.direction,t),ml.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hl.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),_l.copy(this.origin).sub(hl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gl),o=_l.dot(this.direction),s=-_l.dot(gl),c=_l.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hl).addScaledVector(gl,d),f}intersectSphere(e,t){if(e.radius<0)return null;ml.subVectors(e.center,this.origin);let n=ml.dot(this.direction),r=ml.dot(ml)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ml)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yl=class extends wc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bl=new aa,xl=new vl,Sl=new ic,Cl=new V,wl=new V,Tl=new V,El=new V,eu=new V,tu=new V,nu=new V,ru=new B,iu=new B,au=new B,ou=new ea,su=new ea,cu=new V,lu=new V,uu=class extends so{constructor(e=new mc,t=new yl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){su.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ou.fromBufferAttribute(a[e],t),o?su.addScaledVector(ou,r):su.addScaledVector(ou.sub(n),r))}n.add(su)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(i),xl.copy(e.ray).recast(e.near),Sl.containsPoint(xl.origin)===!1&&(xl.intersectSphere(Sl,Cl)===null||xl.origin.distanceToSquared(Cl)>(e.far-e.near)**2)||(bl.copy(i).invert(),xl.copy(e.ray).applyMatrix4(bl),(n.boundingBox===null||xl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=du(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=du(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=du(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=du(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function du(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,wl),e.getVertexAttribute(`position`,c,Tl),e.getVertexAttribute(`position`,l,El);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;lu.copy(s),lu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(lu);return c<n.near||c>n.far?null:{distance:c,point:lu.clone(),object:e}}(e,t,n,r,wl,Tl,El,cu);if(u){let t=new V;is.getBarycoord(cu,wl,Tl,El,t),i&&(e.getVertexAttribute(`uv`,s,ru),e.getVertexAttribute(`uv`,c,iu),e.getVertexAttribute(`uv`,l,au),u.uv=new B().addScaledVector(ru,t.x).addScaledVector(iu,t.y).addScaledVector(au,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ru),e.getVertexAttribute(`uv1`,c,iu),e.getVertexAttribute(`uv1`,l,au),u.uv1=new B().addScaledVector(ru,t.x).addScaledVector(iu,t.y).addScaledVector(au,t.z)),o&&(e.getVertexAttribute(`normal`,s,eu),e.getVertexAttribute(`normal`,c,tu),e.getVertexAttribute(`normal`,l,nu),u.normal=new V().addScaledVector(eu,t.x).addScaledVector(tu,t.y).addScaledVector(nu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};is.getNormal(wl,Tl,El,n.normal),u.face=n,u.barycoord=t}return u}var fu=new ea,pu=new ea,mu=new ea,hu=new ea,gu=new ea,_u=new V,vu=new ic,yu=new aa,bu=new vl,xu=class extends uu{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ye,this.bindMatrix=new aa,this.bindMatrixInverse=new aa,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new as),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,_u),this.boundingBox.expandByPoint(_u)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ic),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,_u),this.boundingSphere.expandByPoint(_u)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vu.copy(this.boundingSphere),vu.applyMatrix4(r),e.ray.intersectsSphere(vu)!==!1&&(yu.copy(r).invert(),bu.copy(e.ray).applyMatrix4(yu),this.boundingBox===null||bu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,bu))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(gu.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,gu),n.x=gu.x,n.y=gu.y,n.z=gu.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ea,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;pu.fromBufferAttribute(r.attributes.skinIndex,e),mu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(fu.copy(t),t.set(0,0,0,0)):(fu.set(t.x,t.y,t.z,1),t.set(0,0,0)),fu.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=mu.getComponent(e);if(r!==0){let i=pu.getComponent(e);hu.copy(fu).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(hu,r)}}return t.isVector4&&(t.w=fu.w),t.applyMatrix4(this.bindMatrixInverse)}},Su=class extends so{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Cu=class extends Ei{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ce,l=Ce,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wu=new aa,Tu=new aa,Eu=class e{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new aa)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new aa;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Tu;wu.multiplyMatrices(i,t[r]),wu.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cu(t,e,e,pt,F);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new Su),this.bones.push(i),this.boneInverses.push(new aa().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ed=class extends ws{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},td=new aa,nd=new aa,rd=[],id=new as,ad=new aa,od=new uu,sd=new ic,cd=class extends uu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ed(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ad)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new as),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,td),id.copy(e.boundingBox).applyMatrix4(td),this.boundingBox.union(id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ic),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,td),sd.copy(e.boundingSphere).applyMatrix4(td),this.boundingSphere.union(sd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(od.geometry=this.geometry,od.material=this.material,od.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sd.copy(this.boundingSphere),sd.applyMatrix4(n),e.ray.intersectsSphere(sd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,td),nd.multiplyMatrices(n,td),od.matrixWorld=nd,od.raycast(e,rd);for(let e=0,n=rd.length;e<n;e++){let n=rd[e];n.instanceId=i,n.object=this,t.push(n)}rd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ed(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cu(new Float32Array(r*this.count),r,this.count,gt,F));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ld=new ic,ud=new B(.5,.5),dd=new V,fd=class{constructor(e=new Sc,t=new Sc,n=new Sc,r=new Sc,i=new Sc,a=new Sc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ld.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ld.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ld)}intersectsSprite(e){return ld.center.set(0,0,0),ld.radius=.7071067811865476+ud.distanceTo(e.center),ld.applyMatrix4(e.matrixWorld),this.intersectsSphere(ld)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(dd.x=r.normal.x>0?e.max.x:e.min.x,dd.y=r.normal.y>0?e.max.y:e.min.y,dd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new aa,md=class e{constructor(){this.coordinateSystem=yr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fd),n[e].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hd=class extends wc{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gd=new V,_d=new V,vd=new aa,yd=new vl,bd=new ic,xd=new V,Sd=new V,Cd=class extends so{constructor(e=new mc,t=new hd){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gd.fromBufferAttribute(t,e-1),_d.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gd.distanceTo(_d);e.setAttribute(`lineDistance`,new ec(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bd.copy(n.boundingSphere),bd.applyMatrix4(r),bd.radius+=i,e.ray.intersectsSphere(bd)===!1)return;vd.copy(r).invert(),yd.copy(e.ray).applyMatrix4(vd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wd(this,e,yd,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wd(this,e,yd,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wd(this,e,yd,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wd(this,e,yd,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wd(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gd.fromBufferAttribute(s,i),_d.fromBufferAttribute(s,a),n.distanceSqToSegment(gd,_d,xd,Sd)>r)return;xd.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xd);if(!(c<t.near||c>t.far))return{distance:c,point:Sd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Td=new V,Ed=new V,ef=class extends Cd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Td.fromBufferAttribute(t,e),Ed.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Td.distanceTo(Ed);e.setAttribute(`lineDistance`,new ec(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},tf=class extends Ei{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nf=class extends Ei{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},rf=class extends Ei{constructor(e,t,n=ot,r,i,a,o=Ce,s=Ce,c,l=mt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Si(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},af=class extends rf{constructor(e,t=ot,n=301,r,i,a=Ce,o=Ce,s,c=mt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},of=class extends Ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sf=class e extends mc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ec(c,3)),this.setAttribute(`normal`,new ec(l,3)),this.setAttribute(`uv`,new ec(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cf=class e extends mc{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ec(o,3)),this.setAttribute(`normal`,new ec(s,3)),this.setAttribute(`uv`,new ec(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},lf=class e extends mc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ec(a,3)),this.setAttribute(`normal`,new ec(o,3)),this.setAttribute(`uv`,new ec(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},uf=class e extends mc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ec(u,3)),this.setAttribute(`normal`,new ec(d,3)),this.setAttribute(`uv`,new ec(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},df=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new aa;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ii(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ii(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ff=class extends df{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pf=class extends ff{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function mf(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var hf=new V,gf=new V,_f=new mf,vf=new mf,yf=new mf,bf=class extends df{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(gf.subVectors(n[0],n[1]).add(n[0]),s=gf);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(hf.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=hf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_f.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),vf.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),yf.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(_f.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),vf.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),yf.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(_f.calc(o),vf.calc(o),yf.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Sf(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Cf(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var wf=class extends df{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Cf(e,n.x,r.x,i.x,a.x),Cf(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tf=class extends df{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Cf(e,n.x,r.x,i.x,a.x),Cf(e,n.y,r.y,i.y,a.y),Cf(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ef=class extends df{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ep=class extends df{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tp=class extends df{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(Sf(e,n.x,r.x,i.x),Sf(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},np=class extends df{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(Sf(e,n.x,r.x,i.x),Sf(e,n.y,r.y,i.y),Sf(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rp=class extends df{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(xf(a,o.x,s.x,c.x,l.x),xf(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},ip=Object.freeze({__proto__:null,ArcCurve:pf,CatmullRomCurve3:bf,CubicBezierCurve:wf,CubicBezierCurve3:Tf,EllipseCurve:ff,LineCurve:Ef,LineCurve3:ep,QuadraticBezierCurve:tp,QuadraticBezierCurve3:np,SplineCurve:rp}),ap=class extends df{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ip[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ip[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},op=class extends ap{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ef(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new tp(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new wf(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new rp([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ff(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sp=class extends op{constructor(e){super(e),this.uuid=ri(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new op().fromJSON(n))}return this}};function cp(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=lp(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=lp(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(bp(o))}i.sort(gp);for(let e=0;e<i.length;e++)n=_p(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return dp(a,o,n,s,c,l,0),o}function lp(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=im(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=im(i/r|0,e[i],e[i+1],a);return a&&Tp(a,a.next)&&(am(a),a=a.next),a}function up(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Tp(n,n.next)||wp(n.prev,n,n.next)===0)){if(am(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function dp(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=yp(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?pp(e,r,i,a):fp(e))t.push(c.i,e.i,l.i),am(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=mp(up(e),t),dp(e,t,n,r,i,a,2)):o===2&&hp(e,t,n,r,i,a):dp(up(e),t,n,r,i,a,1);break}}}function fp(e){let t=e.prev,n=e.next;if(wp(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Sp(r,o,i,s,a,c,p.x,p.y)&&wp(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pp(e,t,n,r){let i=e.prev,a=e.next;if(wp(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=yp(f,p,t,n,r),_=yp(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Sp(o,l,s,u,c,d,v.x,v.y)&&wp(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Sp(o,l,s,u,c,d,y.x,y.y)&&wp(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Sp(o,l,s,u,c,d,v.x,v.y)&&wp(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Sp(o,l,s,u,c,d,y.x,y.y)&&wp(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function mp(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Tp(r,i)&&Ep(r,n,n.next,i)&&nm(r,i)&&nm(i,r)&&(t.push(r.i,n.i,i.i),am(n),am(n.next),n=e=i),n=n.next}while(n!==e);return up(n)}function hp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Cp(o,e)){let s=rm(o,e);o=up(o,o.next),s=up(s,s.next),dp(o,t,n,r,i,a,0),dp(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function gp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function _p(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Tp(e,n))return n;do{if(Tp(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&xp(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);nm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&vp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=rm(n,e);return up(r,r.next),up(n,n.next)}function vp(e,t){return wp(e.prev,e,t.prev)<0&&wp(t.next,e,e.next)<0}function yp(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function bp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function xp(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Sp(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&xp(e,t,n,r,i,a,o,s)}function Cp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ep(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(nm(e,t)&&nm(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(wp(e.prev,e,t.prev)||wp(e,t.prev,t))||Tp(e,t)&&wp(e.prev,e,e.next)>0&&wp(t.prev,t,t.next)>0)}function wp(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Tp(e,t){return e.x===t.x&&e.y===t.y}function Ep(e,t,n,r){let i=tm(wp(e,t,n)),a=tm(wp(e,t,r)),o=tm(wp(n,r,e)),s=tm(wp(n,r,t));return!!(i!==a&&o!==s||i===0&&em(e,n,t)||a===0&&em(e,r,t)||o===0&&em(n,e,r)||s===0&&em(n,t,r))}function em(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function tm(e){return e>0?1:e<0?-1:0}function nm(e,t){return wp(e.prev,e,e.next)<0?wp(e,t,e.next)>=0&&wp(e,e.prev,t)>=0:wp(e,t,e.prev)<0||wp(e,e.next,t)<0}function rm(e,t){let n=om(e.i,e.x,e.y),r=om(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function im(e,t,n,r){let i=om(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function am(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function om(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var sm=class{static triangulate(e,t,n=2){return cp(e,t,n)}},cm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];lm(e),um(n,e);let a=e.length;t.forEach(lm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,um(n,t[e]);let o=sm.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function lm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function um(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var dm=class e extends mc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ec(p,3)),this.setAttribute(`normal`,new ec(m,3)),this.setAttribute(`uv`,new ec(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fm=class e extends mc{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new ec(s,3)),this.setAttribute(`normal`,new ec(c,3)),this.setAttribute(`uv`,new ec(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pm=class e extends mc{constructor(e=new sp([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ec(r,3)),this.setAttribute(`normal`,new ec(i,3)),this.setAttribute(`uv`,new ec(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;cm.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];cm.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=cm.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},mm=class e extends mc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ec(p,3)),this.setAttribute(`normal`,new ec(m,3)),this.setAttribute(`uv`,new ec(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hm=class e extends mc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ec(c,3)),this.setAttribute(`normal`,new ec(l,3)),this.setAttribute(`uv`,new ec(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},gm=class extends wc{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new U(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function _m(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ym(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ym(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vm(e){let t={};for(let n=0;n<e.length;n++){let r=_m(e[n]);for(let e in r)t[e]=r[e]}return t}function ym(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gi.workingColorSpace}var xm={clone:_m,merge:vm},Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wm=class extends wc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_m(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ea().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new aa().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tm=class extends wm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Em=class extends wc{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new U(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eh=class extends wc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},th=class extends wc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ih=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ah=class extends ih{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cr,endingEnd:cr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lr:i=e,o=2*t-n;break;case ur:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lr:a=e,s=2*n-t;break;case ur:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},oh=class extends ih{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sh=class extends ih{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ch=class extends ih{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dh(n,t,g,y,r);i[p]=lh(x,o,_,b,m)}return i}};function lh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function uh(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=uh(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=nh(t,this.TimeBufferType),this.values=nh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nh(e.times,Array),values:nh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rh(e.settings)&&(n.settings={inTangents:nh(e.settings.inTangents,Array),outTangents:nh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ch(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case ar:t=this.InterpolantFactoryMethodLinear;break;case or:t=this.InterpolantFactoryMethodSmooth;break;case sr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return or;case this.InterpolantFactoryMethodBezier:return sr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rh(this.settings)&&(ph(this.settings.inTangents,e),ph(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rh(this.settings)&&(mh(this.settings.inTangents,e),mh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===or,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ph(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fh.prototype.ValueTypeName=``,fh.prototype.TimeBufferType=Float32Array,fh.prototype.ValueBufferType=Float32Array,fh.prototype.DefaultInterpolation=ar;var hh=class extends fh{constructor(e,t,n){super(e,t,n)}};hh.prototype.ValueTypeName=`bool`,hh.prototype.ValueBufferType=Array,hh.prototype.DefaultInterpolation=ir,hh.prototype.InterpolantFactoryMethodLinear=void 0,hh.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends fh{constructor(e,t,n,r){super(e,t,n,r)}};gh.prototype.ValueTypeName=`color`;var _h=class extends fh{constructor(e,t,n,r){super(e,t,n,r)}};_h.prototype.ValueTypeName=`number`;var vh=class extends ih{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ui.slerpFlat(i,0,a,c-o,a,c,s);return i}},yh=class extends fh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vh(this.times,this.values,this.getValueSize(),e)}};yh.prototype.ValueTypeName=`quaternion`,yh.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends fh{constructor(e,t,n){super(e,t,n)}};bh.prototype.ValueTypeName=`string`,bh.prototype.ValueBufferType=Array,bh.prototype.DefaultInterpolation=ir,bh.prototype.InterpolantFactoryMethodLinear=void 0,bh.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends fh{constructor(e,t,n,r){super(e,t,n,r)}};xh.prototype.ValueTypeName=`vector`;var Sh=class extends so{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ch=new aa,wh=new V,Th=new V,Eh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=tt,this.map=null,this.mapPass=null,this.matrix=new aa,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fd,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ea(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(wh),Th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Th),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ch,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eg=new V,tg=new ui,ng=new V,rg=class extends so{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new aa,this.projectionMatrix=new aa,this.projectionMatrixInverse=new aa,this.coordinateSystem=yr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eg,tg,ng),ng.x===1&&ng.y===1&&ng.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eg,tg,ng.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(eg,tg,ng),ng.x===1&&ng.y===1&&ng.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eg,tg,ng.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ig=new V,ag=new B,og=new B,sg=class extends rg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ni*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ti*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ni*2*Math.atan(Math.tan(ti*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ig.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ig.x,ig.y).multiplyScalar(-e/ig.z),ig.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ig.x,ig.y).multiplyScalar(-e/ig.z)}getViewSize(e,t){return this.getViewBounds(e,ag,og),t.subVectors(og,ag)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ti*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cg=class extends rg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lg=class extends Eh{constructor(){super(new cg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ug=class extends Sh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(so.DEFAULT_UP),this.updateMatrix(),this.target=new so,this.shadow=new lg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},dg=class extends Sh{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},fg=-90,pg=1,mg=class extends so{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sg(fg,pg,e,t);r.layers=this.layers,this.add(r);let i=new sg(fg,pg,e,t);i.layers=this.layers,this.add(i);let a=new sg(fg,pg,e,t);a.layers=this.layers,this.add(a);let o=new sg(fg,pg,e,t);o.layers=this.layers,this.add(o);let s=new sg(fg,pg,e,t);s.layers=this.layers,this.add(s);let c=new sg(fg,pg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hg=class extends sg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gg=RegExp(`[\\[\\]\\.:\\/]`,`g`),_g=`[^\\[\\]\\.:\\/]`,vg=`((?:WC+[\\/:])*)`.replace(`WC`,_g),yg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_g),bg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_g),xg=RegExp(`^`+vg+`([^\\[\\]:\\/]+)?`+yg+bg+`$`),Sg=[`material`,`materials`,`bones`,`map`],Cg=[`__proto__`,`constructor`,`prototype`],wg=class{constructor(e,t,n){let r=n||Tg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(gg,``)}static parseTrackName(e){let t=xg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Sg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Cg.includes(r)||Cg.includes(n.objectIndex)||Cg.includes(i)||Cg.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function Eg(e,t,n,r){let i=function(e){switch(e){case tt:case nt:return{byteLength:1,components:1};case it:case rt:case st:return{byteLength:2,components:1};case ct:case lt:return{byteLength:2,components:4};case ot:case at:case F:return{byteLength:4,components:1};case dt:case I:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case L:return e*t;case gt:case _t:return e*t/i.components*i.byteLength;case vt:case yt:return e*t*2/i.components*i.byteLength;case ft:return e*t*3/i.components*i.byteLength;case pt:case bt:return e*t*4/i.components*i.byteLength;case xt:case St:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ct:case wt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Et:case tn:return Math.max(e,16)*Math.max(t,8)/4;case Tt:case en:return Math.max(e,8)*Math.max(t,8)/2;case nn:case rn:case on:case sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case an:case cn:case ln:case un:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case mn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case hn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case gn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _n:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case vn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case yn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case bn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Sn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Cn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case wn:case Tn:case En:return Math.ceil(e/4)*Math.ceil(t/4)*16;case er:case tr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nr:case rr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}Tg.Composite=wg,Tg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tg.prototype.GetterByBindingType=[Tg.prototype._getValue_direct,Tg.prototype._getValue_array,Tg.prototype._getValue_arrayElement,Tg.prototype._getValue_toArray],Tg.prototype.SetterByBindingTypeAndVersioning=[[Tg.prototype._setValue_direct,Tg.prototype._setValue_direct_setNeedsUpdate,Tg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tg.prototype._setValue_array,Tg.prototype._setValue_array_setNeedsUpdate,Tg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tg.prototype._setValue_arrayElement,Tg.prototype._setValue_arrayElement_setNeedsUpdate,Tg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tg.prototype._setValue_fromArray,Tg.prototype._setValue_fromArray_setNeedsUpdate,Tg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function e_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function t_(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var W={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},n_=class extends na{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new sf(5,5,5),i=new wm({name:`CubemapFromEquirect`,uniforms:_m(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new uu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ee),new mg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},r_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mg(1,10,null),this._boxMesh=new uu(new sf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=s_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function i_(e,t,n){return new n_(e,{minFilter:et,generateMipmaps:t,type:st,colorSpace:pr,depthBuffer:n})}function a_(e,t,n){return new wm({name:e,uniforms:t,vertexShader:W.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function o_(e){return a_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function s_(e){return a_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c_=256,l_=256,u_=512,d_=class{constructor(e){this._cubeMapGenerator=new r_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(oi(6/i),16),c_),o=Math.min(2*a,l_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=i_(a,!1,!1),n.texture.minFilter=Ee);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=a_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oi(n),l_),u_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=i_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},f_={basic:{uniforms:vm([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:vm([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:vm([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:vm([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:vm([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:vm([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:vm([G.points,G.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:vm([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:vm([G.common,G.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:vm([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:vm([G.sprite,G.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distance:{uniforms:vm([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distance_vert,fragmentShader:W.distance_frag},shadow:{uniforms:vm([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};f_.physical={uniforms:vm([f_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var p_={r:0,b:0,g:0},m_=new aa,h_=new H;h_.set(-1,0,0,0,1,0,0,0,1);function g_(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new d_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(p_,bm(e)),n.buffers.color.setClear(p_.r,p_.g,p_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new uu(new sf(1,1,1),new wm({name:`BackgroundCubeMaterial`,uniforms:_m(f_.backgroundCube.uniforms),vertexShader:f_.backgroundCube.vertexShader,fragmentShader:f_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(h_),l.material.toneMapped=gi.getTransfer(i.colorSpace)!==hr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new uu(new dm(2,2),new wm({name:`BackgroundMaterial`,uniforms:_m(f_.background.uniforms),vertexShader:f_.background.vertexShader,fragmentShader:f_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gi.getTransfer(i.colorSpace)!==hr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function __(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function v_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function y_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function b_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Sc,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var x_=256,S_=3,C_=20,w_=256,T_=16,E_=3,e1=new V,t1=new U,n1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new r_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=e1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(t1));let h=new mg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(x_,oi(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?x_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=i_(e,!1,!1),n=Math.log2(e)-S_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=i_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${w_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=a_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/T_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-E_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(w_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function r1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new n1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new n1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new n_(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function i1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function a1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Es:Ts)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function o1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function s1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function c1(e,t,n){let r=new WeakMap,i=new ea;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ra(h,p,m,u);g.type=F,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function l1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var u1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function d1(e,t,n,r,i,a){let o=new na(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mc;u.setAttribute(`position`,new ec([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ec([0,2,0,0,2,0],2));let d=new Tm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new uu(u,d),p=new cg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new na(t,n,{type:st,depthBuffer:!1,stencilBuffer:!1}),c=new na(t,n,{type:st,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rf(t,n),a===!0&&(l.format=ht,l.type=ut)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=u1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var f1=new Ei,p1=new rf(1,1),m1=new af(1),h1=new ra,g1=new ia,_1=new tf,v1=[],y1=[],b1=new Float32Array(16),x1=new Float32Array(9),S1=new Float32Array(4);function C1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=v1[i];if(a===void 0&&(a=new Float32Array(i),v1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function w1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function T1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function E1(e,t){let n=y1[t];n===void 0&&(n=new Int32Array(t),y1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function e0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2fv(this.addr,t),T1(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(w1(n,t))return;e.uniform3fv(this.addr,t),T1(n,t)}}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4fv(this.addr,t),T1(n,t)}}function i0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;S1.set(r),e.uniformMatrix2fv(this.addr,!1,S1),T1(n,r)}}function a0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;x1.set(r),e.uniformMatrix3fv(this.addr,!1,x1),T1(n,r)}}function o0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;b1.set(r),e.uniformMatrix4fv(this.addr,!1,b1),T1(n,r)}}function s0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2iv(this.addr,t),T1(n,t)}}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w1(n,t))return;e.uniform3iv(this.addr,t),T1(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4iv(this.addr,t),T1(n,t)}}function d0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2uiv(this.addr,t),T1(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w1(n,t))return;e.uniform3uiv(this.addr,t),T1(n,t)}}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4uiv(this.addr,t),T1(n,t)}}function h0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function g0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?h0(p1):f1,n.setTexture2D(t||a,i)}function _0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||g1,i)}function v0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?h0(m1):_1,n.setTextureCube(t||a,i)}function y0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||h1,i)}function b0(e,t){e.uniform1fv(this.addr,t)}function x0(e,t){let n=C1(t,this.size,2);e.uniform2fv(this.addr,n)}function S0(e,t){let n=C1(t,this.size,3);e.uniform3fv(this.addr,n)}function C0(e,t){let n=C1(t,this.size,4);e.uniform4fv(this.addr,n)}function w0(e,t){let n=C1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function T0(e,t){let n=C1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function E0(e,t){let n=C1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ev(e,t){e.uniform1iv(this.addr,t)}function tv(e,t){e.uniform2iv(this.addr,t)}function nv(e,t){e.uniform3iv(this.addr,t)}function rv(e,t){e.uniform4iv(this.addr,t)}function iv(e,t){e.uniform1uiv(this.addr,t)}function av(e,t){e.uniform2uiv(this.addr,t)}function ov(e,t){e.uniform3uiv(this.addr,t)}function sv(e,t){e.uniform4uiv(this.addr,t)}function cv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i),o;w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?h0(p1):f1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function lv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i);w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||g1,a[e])}function uv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i),o;w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?h0(m1):_1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i);w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||h1,a[e])}var fv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return r0;case 35674:return i0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return s0;case 35667:case 35671:return c0;case 35668:case 35672:return l0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return y0}}(t.type)}},pv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return b0;case 35664:return x0;case 35665:return S0;case 35666:return C0;case 35674:return w0;case 35675:return T0;case 35676:return E0;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return rv;case 5125:return iv;case 36294:return av;case 36295:return ov;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}(t.type)}},mv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hv=/(\w+)(\])?(\[|\.)?/g;function gv(e,t){e.seq.push(t),e.map[t.id]=t}function _v(e,t,n){let r=e.name,i=r.length;for(hv.lastIndex=0;;){let a=hv.exec(r),o=hv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gv(n,l===void 0?new fv(s,e,t):new pv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new mv(s),gv(n,e)),n=e}}}var vv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_v(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bv=37297,xv=0,Sv=new H;function Cv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var wv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Tv=new V;function Ev(e){return e!==``}function ey(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ty(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function ry(e){return e.replace(ny,iy)}function iy(e,t){let n=W[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ry(n)}var ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oy(e){return e.replace(ay,sy)}function sy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function cy(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ly={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},uy={302:`ENVMAP_MODE_REFRACTION`},dy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ly[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:uy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:dy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ev).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ev).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ev).join(`
`)).length>0&&(g+=`
`)):(h=[cy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ev).join(`
`),g=[cy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:W.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=wv[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,W.colorspace_pars_fragment,function(e,t){let n=function(e){gi._getMatrix(Sv,gi.workingColorSpace,e);let t=`mat3( ${Sv.elements.map(e=>e.toFixed(4))} )`;switch(gi.getTransfer(e)){case mr:return[t,`LinearTransferOETF`];case hr:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gi.getLuminanceCoefficients(Tv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Tv.x.toFixed(4)}, ${Tv.y.toFixed(4)}, ${Tv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ev).join(`
`)),o=ry(o),o=ey(o,n),o=ty(o,n),s=ry(s),s=ey(s,n),s=ty(s,n),o=oy(o),s=oy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=yv(i,i.VERTEX_SHADER,v),x=yv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Cv(i,b,`vertex`),n=Cv(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new vv(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,bv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var py=0,my=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hy(e),t.set(e,n)),n}},hy=class{constructor(e){this.id=py++,this.code=e,this.usedTimes=0}};function gy(e,t,n,r,i,a){let o=new ga,s=new my,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=f_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,P=ve&&!!i.iridescenceThicknessMap,et=ye&&!!i.sheenColorMap,tt=ye&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=be&&!!i.transmissionMap,ot=be&&!!i.thicknessMap,F=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let I=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,L={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:gi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?I.length-1:null,envMapSize:ie?I[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:P,sheen:ye,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:be,transmissionMap:at,thicknessMap:ot,gradientMap:F,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:P&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&gi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&gi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=f_[t];n=xm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new fy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function _y(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function vy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function by(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||vy),r.length>1&&r.sort(t||yy),i.length>1&&i.sort(t||yy)}}}function xy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new by,e.set(t,[i])):n>=r.length?(i=new by,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Sy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var Cy=0;function wy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ty(e){let t=new Sy,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new aa,o=new aa;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(wy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Cy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Ey(e){let t=new Ty(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function e2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ey(e),t.set(n,[a])):r>=i.length?(a=new Ey(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var t2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,r2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],i2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],a2=new aa,o2=new V,s2=new V;function c2(e,t,n){let r=new fd,i=new B,a=new B,o=new ea,s=new eh,c=new th,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new wm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:t2,fragmentShader:n2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new mc;m.setAttribute(`position`,new ws(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new uu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new na(i.x,i.y,{format:vt,type:st,minFilter:Ee,magFilter:Ee,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new rf(i.x,i.y,F),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=mt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ce,d.map.depthTexture.magFilter=Ce}else l.isPointLight?(d.map=new n_(i.x),d.map.depthTexture=new af(i.x,ot)):(d.map=new na(i.x,i.y),d.map.depthTexture=new rf(i.x,i.y,ot)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=mt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ee,d.map.depthTexture.magFilter=Ee):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ce,d.map.depthTexture.magFilter=Ce);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),o2.setFromMatrixPosition(l.matrixWorld),e.position.copy(o2),s2.copy(e.position),s2.add(r2[t]),e.up.copy(i2[t]),e.lookAt(s2),e.updateMatrixWorld(),n.makeTranslation(-o2.x,-o2.y,-o2.z),a2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(a2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new na(i.x,i.y,{format:vt,type:st}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function l2(e,t){let n=new function(){let t=!1,n=new ea,r=null,i=new ea(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ea().fromArray(te),ie=new ea().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function u2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):br(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mr:gi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=gi.getPrimaries(gi.workingColorSpace),r=o.colorSpace===``?null:gi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ht,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[be]:e.REPEAT,[xe]:e.CLAMP_TO_EDGE,[Se]:e.MIRRORED_REPEAT},ne={[Ce]:e.NEAREST,[we]:e.NEAREST_MIPMAP_NEAREST,[Te]:e.NEAREST_MIPMAP_LINEAR,[Ee]:e.LINEAR,[P]:e.LINEAR_MIPMAP_NEAREST,[et]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Ce,s=s!==1003&&s!==1006&&a.mipmaps.length>0?we:Ce),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=gi.getPrimaries(gi.workingColorSpace),r=o.colorSpace===``?null:gi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ht,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=Eg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=Eg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function d2(e,t){return{convert:function(n,r=``){let i,a=gi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var f2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,m2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new of(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wm({vertexShader:f2,fragmentShader:p2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new uu(new dm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h2=class extends Er{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new m2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new sg;T.viewport=new ea;let E=new sg;E.viewport=new ea;let D=[T,E],O=new hg,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new uo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new uo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new uo,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ht:mt,a=_.stencil?ut:ot);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new na(d.textureWidth,d.textureHeight,{format:pt,type:tt,depthTexture:new rf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new na(f.framebufferWidth,f.framebufferHeight,{format:pt,type:tt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ni*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new e_;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new sg,o.layers.enable(n),o.viewport=new ea,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new of,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},g2=new aa,_2=new H;_2.set(-1,0,0,0,1,0,0,0,1);function v2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(g2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function y2(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var b2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),x2=null,S2=class{constructor(e={}){let{canvas:t=function(){let e=br(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=tt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([bt,yt,_t]),g=new Set([tt,ot,it,ut,ct,lt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=fr;let j=0,M=0,N=null,ee=-1,te=null,ne=new ea,re=new ea,ie=null,ae=new U(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new ea(0,0,se,ce),pe=new ea(0,0,se,ce),me=!1,he=new fd,ge=new md,_e=!1,ve=!1,ye=new aa,be=new V,Se=new ea,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return N===null?le:1}let P=n;function nt(e,n){return t.getContext(e,n)}let rt,at,F,dt,I,L,ft,pt,mt,ht,gt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),P===null){let t=`webgl2`;if((P=nt(t,e))===null)throw nt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),z(`WebGLRenderer: `+e.message),e}function sn(){rt=new i1(P),rt.init(),rn=new d2(P,rt),at=new y_(P,rt,e,rn),F=new l2(P,rt),at.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),dt=new s1(P),I=new _y,L=new u2(P,rt,F,I,at,rn,dt),ft=new r1(T),pt=new t_(P),an=new __(P,pt),mt=new a1(P,pt,dt,an),ht=new l1(P,mt,pt,an,dt),en=new c1(P,at,L),wt=new b_(I),gt=new gy(T,ft,rt,at,an,wt),xt=new v2(T,I),St=new xy,Ct=new e2(rt),Et=new g_(T,ft,F,ht,p,s),Tt=new c2(T,ht,at),on=new y2(P,dt,at,F),tn=new v_(P,rt,dt),nn=new o1(P,rt,dt),dt.programs=gt.programs,T.capabilities=at,T.extensions=rt,T.properties=I,T.renderLists=St,T.shadowMap=Tt,T.state=F,T.info=dt}m!==1009&&(w=new d1(m,t.width,t.height,o,r,i));let cn=new h2(T,P);function ln(e){e.preventDefault(),Sr(`WebGLRenderer: Context Lost.`),E=!0}function un(){Sr(`WebGLRenderer: Context Restored.`),E=!1;let e=dt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),dt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function pn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=cn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){cn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(ne.copy(fe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(Te()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),w!==null&&w.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),L.dispose(),I.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),an.dispose(),on.dispose(),gt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Ce),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:gi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==te)){let t=e===te&&r.id===ee;wt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):wn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&en.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(x2===null&&(x2=new Cu(b2,16,16,vt,st),x2.name=`DFG_LUT`,x2.minFilter=Ee,x2.magFilter=Ee,x2.wrapS=xe,x2.wrapT=xe,x2.generateMipmaps=!1,x2.needsUpdate=!0),x2)),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&xt.refreshFogUniforms(j,a),xt.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}vv.upload(P,Tn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vv.upload(P,Tn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=pt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Te()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(rt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=wt.init(this.clippingPlanes,ve))===!0&&wt.setGlobalState(this.clippingPlanes,t),D!==null&&Tt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new e_;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=ht.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&wt.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=rt.has(`EXT_color_buffer_half_float`)||rt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new na(1,1,{generateMipmaps:!0,type:e?st:tt,minFilter:et,samples:Math.max(4,at.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),we&&Et.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&wt.setGlobalState(T.clippingPlanes,r),xn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),rt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=Ce);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=gt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=at.textureFormatReadable(e.format),t.__typeReadable=at.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ct.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,yr,t.reversedDepth),ve=this.localClippingEnabled,_e=wt.init(this.clippingPlanes,ve),b=St.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,T.sortObjects)}vn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(we=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Et.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&wt.beginShadows();let i=x.state.shadowsArray;if(Tt.render(i,e,t),_e===!0&&wt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);we&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(b,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),we&&Et.render(e),yn(b,e,t)}N!==null&&M===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),an.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&wt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).round(),re.copy(pe).multiplyScalar(le).round(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,F.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gi._getDrawingBufferColorSpace(e),t.unpackColorSpace=gi._getUnpackColorSpace()}};function C2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new mc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=w2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=w2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function w2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?F:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ws(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var T2=`#17121a`,E2={value:.016},e4,t4=(e={})=>new Em({gradientMap:e4||(e4=new Cu(new Uint8Array([0,0,0,255,0,0,0,255,255,255,255,255,255,255,255,255]),4,1),e4.minFilter=e4.magFilter=Ce,e4.needsUpdate=!0,e4),...e});function n4(e=1,t=!1){let n=new yl({color:T2,side:1});return n.onBeforeCompile=n=>{n.uniforms.uThick=E2,n.vertexShader=(t?`attribute vec3 inkN;
`:``)+`uniform float uThick;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 transformed += ${t?`inkN`:`normalize(normal)`} * uThick * ${e.toFixed(2)};`)},n.customProgramCacheKey=()=>`ink`+e+t,n}function r4(e,t,n,r={}){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new nf(i);return a.colorSpace=fr,a.anisotropy=4,Object.assign(a,r),a}var i4=11,a4=(e=1,t)=>{i4=i4*16807%0x7fffffff;let n=i4/0x7fffffff;return t===void 0?n*e:e+n*(t-e)},o4=(e,t,n,r,i=0)=>{let a=new dm(e,t);return a.rotateX(-Math.PI/2),a.rotateY(i),a.translate(n,0,r),a},s4=e=>[...e.map(([e,t])=>[-e,t]).reverse(),...e.slice(+(e[0][0]===0))],c4=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,l4=(e,t,n,r)=>Array.from({length:e},(i,a)=>r(t+(n-t)*a/(e-1),a)),u4=Math.PI/180,d4=(e,t,n=1)=>[Math.sin(e*u4)*n,t,Math.cos(e*u4)*n],f4={farhan:{thick:.11,top:.05,tie:!0,jag:.1,nape:-.55,edge:[[-102,-.1],[-90,.12],[-80,-.16],[-68,.16],[-56,.36],[-38,.5],[-20,.6],[-6,.62],[2,.3],[7,.52],[15,.14],[22,.44],[34,.33],[50,.2],[64,.1],[74,.16],[81,-.18],[90,.12],[102,-.1]],locks:[...l4(5,0,288,(e,t)=>[0,1.5,d4(e,1.5,.8),.085+t%2*.02,.022,d4(e,-.9,.6),1.14]),[-86,.1,[-.5,-1,.1],.085,.024,[-.3,.3,0],1.08],[86,.1,[.5,-1,.1],.085,.024,[.3,.3,0],1.08]],wisps:[[1.12,.9,0,.12],[1.18,1.5,.1,.02]]},umar:{thick:.2,top:.1,jag:.22,nape:-.6,napeN:7,vol:(e,t)=>.05*Math.abs(Math.sin(e*2.5)),edge:[[-102,-.12],[-90,.08],[-80,-.24],[-64,.24],[-52,-.02],[-36,.34],[-20,.04],[-8,.36],[8,-.1],[22,.36],[36,.06],[50,.34],[64,-.12],[78,.16],[90,-.2],[102,-.08]],locks:[[-94,.1,[-1,-.7,.1],.12,.06,[-.2,.5,0]],[94,.1,[1,-.65,.1],.13,.065,[.2,.5,0]],[-100,.55,[-1,-.25,0],.11,.06,[0,.4,0]],[100,.6,[1,-.2,0],.11,.06,[0,.5,0]],[-125,-.3,[-.8,-.6,-.4],.1,.05,[-.3,.7,0]],[125,-.3,[.8,-.6,-.4],.1,.05,[.3,.7,0]],[-35,1.05,[-.5,1,0],.11,.045,[-.9,.1,0],1.12],[50,1.1,[.35,1,0],.13,.042,[.9,-.2,0],1.12],[180,.9,[.1,.7,-.8],.11,.055,[0,-.5,0],1.1],[160,.2,[.4,-.1,-1],.11,.055,[0,-.6,0],1.1],[205,.2,[-.4,-.1,-1],.11,.055,[0,-.6,0],1.1]]},bowl:{thick:.15,top:.06,jag:.06,nape:-.46,edge:[[-104,-.34],[-92,-.3],[-80,-.34],[-70,-.02],[-58,.1],[-50,-.04],[-38,.08],[-28,-.03],[-16,.1],[-9,.46],[2,.02],[12,.1],[20,-.04],[32,.08],[44,-.05],[54,.1],[64,.02],[74,-.3],[84,-.4],[94,-.3],[104,-.34]],wisps:[[1.16,.7,-.02,.1],[1.2,1.4,.06,.04]]},swept:{thick:.07,top:.07,jag:.05,nape:-.5,vol:(e,t)=>t>0?.2*Math.max(0,2*t*Math.sqrt(Math.max(0,1-t*t)))**2*(.45+.55*Math.abs(Math.sin(e))):0,edge:[[-100,-.02],[-88,.08],[-76,-.06],[-68,.3],[-58,.54],[-48,.48],[-40,.62],[-30,.55],[-20,.68],[-10,.58],[-2,.7],[8,.6],[18,.69],[28,.58],[40,.63],[50,.5],[60,.54],[68,.3],[76,-.06],[88,.08],[100,-.02]],locks:[[-74,.5,[-1,.25,.2],.085,.04,[0,.2,0],1.12],[-60,.8,[-.8,.5,.1],.09,.045,[-.2,0,0],1.14],[70,.72,[1,.45,.1],.1,.045,[.2,.1,0],1.14],[78,.35,[1,.1,.1],.07,.036,[0,.3,0],1.08],[15,.85,[.5,.8,.5],.08,.034,[.5,0,-.6],1.08],[-20,.9,[-.5,.9,.3],.07,.034,[-.4,0,-.6],1.08]]},afro:{thick:.16,top:.06,jag:.03,nape:-.45,edge:s4([[0,.5],[8,.58],[16,.5],[26,.57],[38,.5],[48,.52],[58,.36],[66,.4],[74,.12],[84,.16],[100,-.2]]),balls:()=>{let e=c4(7),t=[];for(let n=0;n<64;n++){let r=n*2.399,i=-.42+n/63*1.46,a=Math.cos(r);if(a>.28&&i<.62||a>0&&Math.abs(Math.sin(r))>.8&&i<.2)continue;let o=Math.sqrt(Math.max(.02,1-Math.min(1,Math.abs(i))**2));t.push([Math.sin(r)*o*1.27,i*1.24+.02,a*o*1.2,.037+e()*.012])}return t}},wei:{thick:.14,top:.05,rim:`#17131a`,jag:.16,nape:-.5,edge:[[-104,-.1],[-92,.06],[-82,-.16],[-66,.2],[-54,.08],[-38,.3],[-22,.1],[-10,.34],[3,0],[14,.36],[28,.12],[42,.32],[56,.08],[68,.2],[82,-.16],[92,.06],[104,-.1]],locks:[[-98,.15,[-.7,-1,0],.085,.024,[-.8,.3,0],1.08],[98,.15,[.7,-1,0],.085,.024,[.8,.3,0],1.08],[-125,0,[-.6,-1,-.2],.08,.024,[-.8,.4,0],1.06],[125,0,[.6,-1,-.2],.08,.024,[.8,.4,0],1.06]],wisps:[[1.17,.8,0,.1]]},mop:{thick:.16,top:.05,jag:.14,nape:-.55,edge:[[-104,-.3],[-92,-.16],[-80,-.36],[-68,.02],[-56,-.02],[-44,.16],[-32,.02],[-20,.2],[-8,.04],[4,.18],[16,0],[28,.17],[42,.02],[54,.14],[66,-.04],[80,-.36],[92,-.16],[104,-.3]],locks:[[25,1,[.9,.3,.4],.09,.02,[0,-1.6,-.4],1.14],[-104,-.1,[-.6,-1,0],.06,.024,[-.6,.4,0]],[104,-.1,[.6,-1,0],.06,.024,[.6,.4,0]]],wisps:[[1.16,.6,0,.1]]},tufts:{thick:.13,top:.05,jag:.16,nape:-.55,edge:[[-104,-.06],[-92,.1],[-80,-.12],[-68,.28],[-56,.14],[-42,.42],[-30,.3],[-18,.5],[-8,.2],[2,.5],[14,.3],[26,.52],[40,.3],[52,.4],[66,.14],[78,.24],[90,-.08],[104,-.04]],locks:[...[[-84,.25],[-76,.7],[86,.25],[78,.75],[-125,0],[125,0]].map(([e,t])=>[e,t,d4(e,-.35),.075,.034,[0,.5,0],1.04]),[-30,1.2,[-.5,1,.1],.1,.03,[-.5,0,0],1.1],[10,1.3,[.05,1,.1],.12,.03,[.3,0,0],1.1],[60,1.2,[.7,.8,0],.09,.03,[.5,0,0],1.1]]},sprout:{thick:.11,top:.03,jag:.1,nape:-.5,edge:s4([[0,.7],[10,.56],[24,.4],[40,.24],[54,.08],[62,.2],[72,-.12],[82,.1],[92,-.14],[104,-.08]]),locks:[[0,1.5,[-.2,1,0],.1,.012,[-.9,.3,0],1.08],[0,1.5,[.1,1,0],.1,.03,[-1.2,.2,0],1.3],[-86,.12,[-.6,-1,.1],.08,.018,[-.7,.3,0]],[86,.12,[.6,-1,.1],.08,.018,[.7,.3,0]]],wisps:[[1.12,1.4,-.05,.1]]},neat:{thick:.11,top:.04,jag:.06,nape:-.5,edge:[[-102,-.1],[-90,-.02],[-78,-.2],[-64,.1],[-48,.02],[-34,.14],[-18,.02],[-8,.2],[4,.1],[16,.5],[26,.3],[40,.22],[54,.06],[66,.16],[78,-.18],[90,-.02],[102,-.1]],wisps:[[1.12,1.3,-.1,.1]]},soft:{thick:.12,top:.04,jag:.1,nape:-.52,edge:[[-102,-.08],[-90,.05],[-78,-.14],[-62,.24],[-48,.1],[-32,.3],[-16,.12],[-2,.34],[12,.14],[28,.34],[44,.12],[60,.24],[78,-.14],[90,.05],[102,-.08]],locks:[[-100,.15,[-.5,-1,0],.075,.022,[-.6,.3,0],1.08],[100,.15,[.5,-1,0],.075,.022,[.6,.3,0],1.08]]},spiky:{thick:.1,top:.05,jag:.12,nape:-.52,edge:[[-102,-.02],[-90,.08],[-78,-.08],[-66,.3],[-52,.28],[-40,.46],[-26,.34],[-14,.52],[0,.36],[14,.54],[28,.36],[42,.48],[54,.28],[66,.3],[78,-.08],[90,.08],[102,-.02]],locks:l4(13,-170,170,(e,t)=>[e,.55+t%3*.35,d4(e,.9+t%2*.3,.7),.1,.04,d4(e,.1,.2),1.05])},shaggy:{thick:.18,top:.06,jag:.22,nape:-.72,edge:[[-104,-.42],[-92,-.2],[-82,-.44],[-70,-.02],[-58,-.24],[-46,.06],[-32,-.26],[-20,.02],[-8,-.2],[6,.1],[18,-.08],[30,.24],[42,-.02],[56,.12],[68,-.2],[78,-.06],[88,-.46],[104,-.4]],locks:[[-100,.1,[-1,-.5,.1],.12,.045,[-.1,.5,0]],[100,0,[1,-.7,.1],.12,.045,[.1,.5,0]],[-120,-.5,[-.8,-.9,-.2],.1,.04,[-.4,.6,0]],[120,-.5,[.8,-.9,-.2],.1,.04,[.4,.6,0]],[-60,1.1,[-.9,.5,0],.09,.03,[0,-.8,0],1.14],[40,1.2,[.7,.7,0],.08,.028,[.4,-.8,0],1.14]]},buzz:{thick:.035,jag:.01,nape:-.55,edge:s4([[0,.52],[20,.53],[40,.5],[52,.46],[57,.56],[61,.42],[66,.1],[72,.16],[75,-.02],[84,-.04],[100,-.2]])},bun:{thick:.06,top:.02,jag:.02,nape:-.5,edge:s4([[0,.6],[18,.56],[36,.5],[52,.4],[64,.2],[72,-.02],[80,.08],[90,.04],[102,-.12]]),balls:()=>{let e=c4(5),t=[[0,1.28,-.3,.052]];for(let n=0;n<16;n++){let r=n*2.399,i=1.08+.42*n/15;t.push([Math.sin(r)*.34,i,-.3+Math.cos(r)*.32,.024+e()*.007])}return t}},hijab:{thick:.13,top:.03,jag:0,nape:-.97,scarf:!0,edge:s4([[0,.6],[14,.585],[28,.52],[42,.36],[54,.08],[61,-.22],[66,-.52],[70,-.74],[82,-.88],[104,-.95]])},ponytail:{thick:.08,top:.03,jag:.03,nape:-.5,edge:[[-102,-.1],[-88,.1],[-76,-.1],[-66,.16],[-50,.36],[-32,.5],[-14,.6],[-4,.64],[10,.5],[24,.34],[40,.22],[54,.06],[64,-.08],[76,-.3],[88,.06],[102,-.1]],locks:[[180,.55,[0,.3,-1],.3,.06,[0,-2.6,.3],1.06],[172,.5,[.2,.1,-1],.27,.045,[.1,-2.4,.3],1.06],[-84,.1,[-.4,-1,.1],.1,.02,[-.2,.2,0],1.08]],balls:()=>[[0,.52,-1.16,.034]]},sidetail:{thick:.1,top:.04,jag:.05,nape:-.6,edge:[[-102,-.2],[-90,-.1],[-78,-.34],[-66,-.04],[-52,.16],[-34,.34],[-16,.5],[-4,.62],[8,.5],[24,.36],[42,.26],[58,.14],[70,0],[80,-.12],[90,0],[102,-.2]],locks:[[118,-.42,[1,-.35,.15],.16,.055,[-.2,-.9,0],1.02],[112,-.45,[.9,-.8,.2],.14,.045,[.2,-.3,0],1.02],[124,-.4,[.8,.1,0],.13,.04,[.3,-1.2,0],1.02]],balls:()=>[[.98,-.52,-.42,.03]]},knot:{thick:.08,top:.02,jag:.02,nape:-.6,edge:s4([[0,.7],[6,.6],[20,.46],[36,.32],[50,.18],[62,.02],[72,-.2],[80,-.02],[90,0],[102,-.2]]),locks:[[168,-.6,[.4,-.6,-1],.1,.03,[0,-.6,.3],1],[192,-.6,[-.4,-.6,-1],.1,.03,[0,-.6,.3],1],[180,-.55,[0,-.2,-1],.11,.032,[0,-1.2,.3],1]],balls:()=>[[0,-.58,-.98,.042],[.16,-.62,-.94,.03],[-.16,-.62,-.94,.03]]},bald:{thick:.03,jag:.01,nape:-.55,edge:s4([[0,.93],[24,.91],[42,.84],[54,.66],[60,.42],[66,.1],[72,.14],[75,-.04],[84,-.04],[100,-.2]])},headband:{thick:.06,top:.06,band:!0,jag:.12,nape:-.55,edge:[[-102,-.04],[-90,.06],[-78,-.06],[-66,.24],[-50,.46],[-34,.56],[-18,.62],[0,.64],[18,.62],[34,.56],[50,.46],[66,.24],[78,-.06],[90,.06],[102,-.04]],locks:[...l4(7,-78,78,(e,t)=>[e,.82,[Math.sin(e*u4)*.75,1,-.05],.15+t%2*.05,.072,[Math.sin(e*u4)*-.5,.3,-.25],1]),...l4(6,110,250,(e,t)=>[e,.6,d4(e,.9,.6),.16+t%2*.03,.06,[0,.3,0],1]),...l4(4,0,270,(e,t)=>[e,1.35,d4(e,1.6,.5),.16,.05,[0,.1,-.3],1]),[88,.1,[1,.3,0],.1,.035,[.2,.9,0]],[-88,.1,[-1,.3,0],.09,.035,[-.2,.9,0]]]}},p4=[[`hips`,null,0,.92,0],[`spine`,`hips`,0,1.02,0],[`chest`,`spine`,0,1.2,0],[`head`,`chest`,0,1.5,0],[`armL`,`chest`,.158,1.39,0],[`foreL`,`armL`,.176,1.14,0],[`armR`,`chest`,-.158,1.39,0],[`foreR`,`armR`,-.176,1.14,0],[`thighL`,`hips`,.074,.88,0],[`shinL`,`thighL`,.08,.49,0],[`footL`,`shinL`,.08,.09,0],[`thighR`,`hips`,-.074,.88,0],[`shinR`,`thighR`,-.08,.49,0],[`footR`,`shinR`,-.08,.09,0],[`hem`,`hips`,0,1,0],[`hair`,`head`,0,1.74,-.02]],m4=e=>e<.92?e*1.075:e+.069,h4={hip:m4(.92),joint:m4(.88)-m4(.92),side:.074,thigh:m4(.88)-m4(.49),shin:m4(.49)-m4(.09),ankle:m4(.09)},g4=Object.fromEntries(p4.map((e,t)=>[e[0],t])),_4=p4.map(e=>e[0]),v4=[.985,.015],K={y:1.685,rx:.131,ry:.168,rz:.138},y4=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},b4=(e,t,n)=>new V(e,t,n),x4=(e,t)=>new U(e).multiply(new U(t)),S4=class{constructor(){this.p=[],this.n=[],this.o=[],this.c=[],this.u=[],this.si=[],this.sw=[],this.ix=[]}add(e,t,n,r,i,a=1){let o=e.attributes.position,s=e.attributes.normal,c=this.p.length/3,l=typeof t==`function`?null:new U(t||`#fff`);for(let c=0;c<o.count;c++){let u=o.getX(c),d=o.getY(c),f=o.getZ(c),p=b4(s.getX(c),s.getY(c),s.getZ(c)),m=l||t(c,u,d,f);this.p.push(u,m4(d),f),this.o.push(p.x*a,p.y*a,p.z*a),i&&p.multiplyScalar(1-i).add(b4(0,.35,.94).multiplyScalar(i)).normalize(),this.n.push(p.x,p.y,p.z),this.c.push(m.r,m.g,m.b),this.u.push(...r?r(u,d,f,c,e):v4);let h=typeof n==`string`?[[n,1]]:n(u,d,f),g=[0,0,0,0],_=[0,0,0,0];h.forEach(([e,t],n)=>{g[n]=g4[e],_[n]=t}),this.si.push(...g),this.sw.push(..._)}if(e.index)for(let t of e.index.array)this.ix.push(c+t);else for(let e=0;e<o.count;e++)this.ix.push(c+e)}build(){let e=new mc,t=(e,t)=>new ec(e,t);return e.setAttribute(`position`,t(this.p,3)),e.setAttribute(`normal`,t(this.n,3)),e.setAttribute(`inkN`,t(this.o,3)),e.setAttribute(`color`,t(this.c,3)),e.setAttribute(`uv`,t(this.u,2)),e.setAttribute(`skinIndex`,new Ts(this.si,4)),e.setAttribute(`skinWeight`,t(this.sw,4)),e.setIndex(this.ix),e}};function C4(e,t,n,r){let i=e.flat(2),a=[];for(let n=0;n<e.length-1;n++)for(let e=0;e<t;e++){let i=n*(t+1)+e,o=i+t+1;r?a.push(i,o,i+1,i+1,o,o+1):a.push(i,i+1,o,i+1,o+1,o)}let o=new mc;return o.setAttribute(`position`,new ec(i,3)),n&&o.setAttribute(`uv`,new ec(n,2)),o.setIndex(a),o.computeVertexNormals(),w4(o,t)}function w4(e,t){let n=e.attributes.normal;for(let e=0;e+t<n.count;e+=t+1){let r=b4(n.getX(e)+n.getX(e+t),n.getY(e)+n.getY(e+t),n.getZ(e)+n.getZ(e+t)).normalize();n.setXYZ(e,r.x,r.y,r.z),n.setXYZ(e+t,r.x,r.y,r.z)}return e}var T4=!1,E4=e=>T4?Math.max(6,Math.round(e*.55)):e;function e3(e,t=12,n=0){let r=E4(t),i=[[...e[0]],...e,[...e[e.length-1]]],a=[];return i[0][1]=i[0][2]=.002,i[i.length-1][1]=i[i.length-1][2]=.002,C4(i.map(([e,t,i=t,o=0,s=0])=>Array.from({length:r+1},(c,l)=>{let u=n+l/r*Math.PI*2;return a.push(1-l/r,e),[o+Math.cos(u)*t,e,s+Math.sin(u)*i]})),r,a)}var t3=(e,t=1,n=1,r=1,i=0,a=0,o=0,s=12,c=9)=>{T4&&(s=Math.max(5,Math.round(s*.6)),c=Math.max(4,Math.round(c*.6)));let l=new mm(e,s,c);return l.scale(t,n,r),l.computeVertexNormals(),w4(l,s),l.translate(i,a,o)};function n3(e,t,n,r,i=[0,0,0],a=.4){let o=T4?3:6,s=T4?4:6,c=[],l=b4(...t).normalize(),u=b4(...e),d=b4(...i),f=b4(e[0],(e[1]-K.y)*.8,e[2]).normalize();Math.abs(f.dot(l))>.6&&(f=Math.abs(l.z)<.75?b4(0,0,1):b4(0,1,0));for(let e=0;e<=o;e++){let t=e/o,i=r*(e===o?.015:(1-t)**1.05*(e===0?1:1.12)),p=b4().crossVectors(l,f).normalize(),m=b4().crossVectors(p,l).normalize();c.push(Array.from({length:s+1},(e,t)=>{let n=-t/s*Math.PI*2;return u.clone().addScaledVector(p,Math.cos(n)*i).addScaledVector(m,Math.sin(n)*i*a).toArray()})),u.addScaledVector(l,n/o),l.addScaledVector(d,1/o).normalize()}let p=C4(c,s),m=p.attributes.position,h=p.attributes.normal,g=0,_=b4();for(let e=0;e<s;e++)_.add(b4().fromBufferAttribute(m,s+1+e));_.divideScalar(s);for(let e=0;e<s;e++)g+=b4().fromBufferAttribute(m,s+1+e).sub(_).dot(b4().fromBufferAttribute(h,s+1+e));return g<0?C4(c,s,null,!0):p}var r3=[[1,.02,.02,.02],[.96,.28,.28,.3],[.85,.53,.53,.56],[.68,.74,.74,.78],[.48,.885,.89,.93],[.24,.975,.98,1.02],[0,1,1,1.03],[-.2,.985,1,.98],[-.38,.94,.985,.86],[-.54,.845,.96,.66],[-.68,.71,.93,.46],[-.8,.555,.89,.28],[-.9,.395,.84,.1],[-.97,.25,.78,-.1],[-1,.09,.66,-.3]];function i3(e){let t=T4?10:18,n=r3.filter((e,t)=>!T4||t%2==0||t===13).map(([n,r,i,a])=>Array.from({length:t+1},(o,s)=>{let c=(e?0:Math.PI)+(1-s/t)*Math.PI,l=Math.cos(c),u=Math.sin(c),d=e?Math.exp(-(((n+.4)/.13)**2)-(l*r/.1)**2)*.075:0;return[l*r*K.rx,K.y+n*K.ry,(u>0?u*i:u*a)*K.rz+d*K.rz]})),r=n.flat(2),i=[];for(let e=0;e<n.length-1;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,a=r+t+1;i.push(r,a,r+1,r+1,a,a+1)}let a=new mc;a.setAttribute(`position`,new ec(r,3)),a.setIndex(i),a.computeVertexNormals();let o=a.attributes.normal;return n.forEach((e,n)=>{for(let e of[0,t]){let r=n*(t+1)+e,i=b4(o.getX(r),o.getY(r),0).normalize();o.setXYZ(r,i.x,i.y,i.z)}}),a}var a3=(e,t,n=1.02)=>[Math.sin(e)*Math.cos(t)*K.rx*n,K.y+Math.sin(t)*K.ry*n,Math.cos(e)*Math.cos(t)*K.rz*n];function o3(e,t,n,r=.6){let i=[],a=[],o=(e,n)=>(1-e)**3*t[n]+3*(1-e)**2*e*t[n+2]+3*(1-e)*e*e*t[n+4]+e**3*t[n+6];for(let e=0;e<=18;e++){let t=e/18,s=o(t,0),c=o(t,1),l=Math.atan2(o(Math.min(1,t+.02),1)-o(Math.max(0,t-.02),1),o(Math.min(1,t+.02),0)-o(Math.max(0,t-.02),0))+Math.PI/2,u=n*Math.sin(Math.PI*t**+r)**.8||0;i.push([s+Math.cos(l)*u,c+Math.sin(l)*u]),a.unshift([s-Math.cos(l)*u,c-Math.sin(l)*u])}e.beginPath();for(let t of[...i,...a])e.lineTo(...t);e.fill()}function s3(e,t,n){T4=n;let r=e.look,i=new S4,a=t.longSleeve,o=(e,t,n,r)=>(i,a)=>{let o=y4(n,r,a);return[[e,o],[t,1-o]]},s=e=>`#`+x4(e,`#b98aa6`).getHexString();i.add(e3([[1.474,.06,.054,0,-.004],[1.462,.078,.062,0,-.003],[1.444,.108,.07],[1.415,.141,.08],[1.37,.152,.09,0,.003],[1.29,.15,.097,0,.006],[1.2,.14,.091,0,.003],[1.1,.127,.084],[1.02,.125,.084],[.94,.14,.108],[.858,.157,.126],[.866,.146,.114]],22),`#fff`,(e,t)=>{let n=y4(1.02,1.24,t),r=1-y4(.92,1.04,t),i=.85*(1-y4(.86,.99,t));return[[`chest`,n],[`spine`,(1-n)*(1-r)],[`hips`,(1-n)*r*(1-i)],[`hem`,(1-n)*r*i]]},(e,t,n,r,i)=>[i.attributes.uv.getX(r)*.5,.5+(t-.85)/.6450000000000001*.5]),i.add(e3([[.985,.115,.078],[.9,.128,.09],[.82,.13,.093],[.77,.07,.066]],16),t.shorts,`hips`);for(let[e,n]of[[`L`,1],[`R`,-1]]){let c=n*.08,l=`thigh`+e,u=`shin`+e,d=`foot`+e,f=`arm`+e,p=`fore`+e,m=n*.164,h=n>0?Math.PI:0,g=n>0?0:.25;i.add(e3([[.89,.064,.07,n*.062],[.8,.076,.088,c],[.68,.083,.097,c*1.05],[.575,.088,.103,c*1.1,.002],[.582,.07,.082,c*1.08]],14,h),`#fff`,o(`hips`,l,.8,.93),(e,t,n,r,i)=>[g+i.attributes.uv.getX(r)*.25,.2525+Math.min(.98,Math.max(0,(t-.57)/.32))*.25]);let _=(e,t)=>{let n=y4(.44,.55,t);return[[l,n],[u,1-n]]},v=r.bareKnee||t.under===`skin`?r.skin:t.under;i.add(e3([[.7,.06,.068,c],[.6,.054,.062,c,.002],[.545,.047,.053,c,.003],[.5,.046,.053,c,.009],[.462,.042,.047,c,.004],[.4,.045,.052,c,-.004]],12),v,_);let y=[[.43,.047,.053,c,-.003],[.408,.0495,.057,c,-.006]];i.add(e3(y,12),t.sock,u),i.add(e3([[.411,.051,.0585,c,-.006],[.392,.052,.061,c,-.009]],12),t.sockTop,u),i.add(e3([[.395,.0505,.0595,c,-.009],[.345,.053,.068,c,-.018],[.29,.049,.063,c,-.018],[.22,.039,.048,c,-.011],[.15,.031,.037,c,-.005],[.08,.029,.034,c,0]],12),t.sock,u);let b=e3([[.206,.01,.01],[.19,.029,.018],[.15,.041,.027],[.09,.042,.04],[.03,.036,.05],[-.03,.035,.053],[-.058,.031,.046],[-.071,.015,.028]].map(([e,t,n])=>[e,t,n,0,0]),14),x=b.attributes.position;for(let e=0;e<x.count;e++){let t=x.getY(e),r=-x.getZ(e),i=t>.2?.024:.05-Math.max(0,t-.02)*.13;x.setXYZ(e,c+n*.004+x.getX(e),Math.max(.008,i+r),t)}b.computeVertexNormals(),w4(b,E4(14)),i.add(b,t.boot,d);{let e=e3([[.21,.012,.008],[.19,.033,.01],[.15,.0455,.011],[.09,.045,.011],[.03,.037,.011],[-.03,.037,.011],[-.06,.033,.011],[-.075,.014,.009]].map(([e,t,n])=>[e,t,n,0,0]),12),r=e.attributes.position;for(let e=0;e<r.count;e++){let t=r.getY(e),i=-r.getZ(e);r.setXYZ(e,c+n*.004+r.getX(e),.011+i,t)}e.computeVertexNormals(),i.add(e,t.sole||`#fbf4e6`,d,null,0,.7)}i.add(e3([[.128,.034,.041,c,-.003],[.124,.042,.051,c,-.003],[.075,.041,.053,c,.003]],12),t.boot,d);for(let e of[.085,.108,.131])i.add(new sf(.04,.005,.008).rotateY(n*.3).translate(c,.094-(e-.06)*.33,e),T2,d,null,0,0);i.add(e3([[1.45,.03,.036,n*.112],[1.434,.047,.054,n*.134],[1.39,.056,.062,n*.15],[1.33,.057,.063,n*.16],[1.26,.056,.062,m*1.04],[1.19,.06,.066,m*1.09],[1.196,.046,.05,m*1.09]],14,h),`#fff`,o(`chest`,f,1.39,1.47),(e,t,n,r,i)=>[.5+g+i.attributes.uv.getX(r)*.25,.2525+Math.min(.98,Math.max(0,(t-1.185)/.267))*.25]),t.trim&&!a&&i.add(e3([[1.204,.0615,.0675,m*1.085],[1.184,.0625,.0685,m*1.095]],14),t.trim,f);let S=(e,t)=>{let n=y4(1.09,1.19,t);return[[f,n],[p,1-n]]},C=a?t.sleeve:r.skin;i.add(e3([[1.27,.038,.042,m*1.05],[1.19,.036,.04,m*1.07],[1.13,.031,.034,m*1.09],[1.085,.034,.037,m*1.09],[1.04,.034,.036,m*1.1],[.97,.026,.028,m*1.11],[.925,.021,.025,m*1.11]],12),C,S);let w=m*1.11,T=t.gloves,E=T||r.skin,D=T?1.28:1;T&&i.add(e3([[.95,.034,.037,w],[.915,.036,.039,w]],10),T,p),i.add(t3(1,.02*D,.036*D,.034*D,w,.892,.002,10,7),E,p,null,0,.8);for(let e=0;e<4;e++){let t=(.0265-e*.0172)*D,r=e===3?.006:e===1?-.003:0;i.add(t3(1,.0105*D,.021*D,.0098*D,w+n*.002,.857+r,t,7,5),E,p,null,0,.5),T4||i.add(t3(1,.0095*D,.015*D,.0092*D,w-n*.013*D,.846+r,t,6,5),E,p,null,0,.4)}{let e=t3(1,.0105*D,.026*D,.0115*D,0,0,0,7,5);e.rotateX(-.45),e.translate(w-n*.01,.884,.037*D),i.add(e,E,p,null,0,.5)}if(f4[r.hair]?.scarf)continue;let O=t3(1,.013,.037,.027,0,0,0,9,7);O.rotateY(n*.75),O.rotateZ(-n*.2),O.translate(n*K.rx*1.08,K.y-.03,0),i.add(O,r.skin,`head`);let k=t3(1,.006,.022,.015,0,0,0,7,5);k.rotateY(n*.75),k.rotateZ(-n*.2),k.translate(n*K.rx*1.135,K.y-.031,.011),i.add(k,s(r.skin),`head`,null,0,0)}let c=new U(r.skin),l=x4(r.skin,`#8a6078`);i.add(e3([[1.6,.043,.044,0,-.012],[1.535,.043,.045,0,-.01],[1.53,.043,.045,0,-.01],[1.45,.05,.052,0,-.006]],14),(e,t,n)=>n>1.532?l:c,`chest`);let u=new hm(1,.16,6,20).rotateX(Math.PI/2);u.scale(.062,.062,.057),u.computeVertexNormals(),u.translate(0,1.47,-.004),i.add(u,t.mark,`chest`),i.add(i3(!0),`#fff`,`head`,(e,t)=>[.75+e*1600/1024,.75+(t-K.y)*1506/1024],.72),i.add(i3(!1),r.skin,`head`,null,.3);let d=function(e,t){let n=f4[t.hair]||f4.soft,r=new U(t.hairColor),i=new U(n.rim||t.hairColor),a=function(e){let t=[...e.edge],n=t[t.length-1][0],r=t[0][0]+360,i=e.napeN||9;for(let a=1;a<i*2;a++)t.push([n+(r-n)*a/(i*2),(e.nape??-.62)+(a%2?0:e.jag??.13)]);return t.push([r,e.edge[0][1]]),t}(n),o=[];for(let e=0;e<a.length-1;e++){let[t,n]=a[e],[r,i]=a[e+1],s=Math.max(1,Math.round((r-t)/(T4?14:7)));for(let e=0;e<s;e++){let a=e/s;o.push([t+(r-t)*a,n+(i-n)*a])}}o.push([a[0][0]+360,a[0][1]]);let s=T4?[0,.3,.6,.82,1]:[0,.16,.32,.48,.62,.63,.76,.88,1],c=(e,t,r)=>{let i=t>0?Math.sqrt(Math.max(0,1-t*t)):1-(Math.cos(e)>0?.05:.16)*t*t,a=n.vol?n.vol(e,t):0;return[Math.sin(e)*i*K.rx*(r+a),K.y+(t>0?t*(r+a+(n.top||0)):t)*K.ry,Math.cos(e)*i*K.rz*(r+a)*(Math.cos(e)<0?1.03:1)]},l=[...s,1.001].map((e,t)=>o.map(([r,i])=>{let a=r*Math.PI/180,o=Math.acos(Math.max(-1,Math.min(1,i)))*Math.min(1,e),s=Math.cos(o),l=1+(n.thick??.1)*(t===0?1:e>1?-1.6:e===1?.32:1-.45*e**4);return c(a,s,l)})),u=o.length,d=C4(l,u-1,null,!0);e.add(d,e=>n.rim&&e/u>4.99&&e/u<99?i:r,`head`);let f=(e,t)=>(n,r,i)=>{let a=Math.min(1,Math.hypot(n-e[0],r-e[1],i-e[2])/t)*.9;return[[`head`,1-a],[`hair`,a]]};for(let t of n.locks||[]){let[a,o,s,c,l,u,d]=t;e.add(n3(a3(a*Math.PI/180,o,d||1.03),s,c,l,u),t[7]||n.rim&&o<.5?i:r,f(a3(a*Math.PI/180,o,d||1.03),c))}for(let[t,i,a,o]of n.balls?n.balls():[])e.add(t3(o,1,1,1,t*K.rx,K.y+i*K.ry,a*K.rz,7,6),r,`head`);if(n.wisps)for(let[t,r,i,a]of n.wisps){let n=new hm(K.rx*t,.0032,4,14,1.5);n.rotateZ(r),n.translate(i*K.rx,K.y+a*K.ry,.02),e.add(n,T2,`head`,null,0,0)}if(n.band){let t=new hm(1,.06,6,28);t.rotateX(Math.PI/2-.42),t.scale(K.rx*1.07,.24,K.rz*1.07),t.computeVertexNormals(),t.translate(0,K.y+.085,0),e.add(t,`#1b1719`,`head`)}return n.scarf&&e.add(e3([[1.585,.108,.1,0,-.03],[1.545,.104,.098,0,-.012],[1.505,.096,.1,0,-.002],[1.47,.118,.104,0,0],[1.44,.15,.112,0,.002],[1.405,.172,.118,0,.004],[1.365,.166,.122,0,.008],[1.35,.15,.1,0,.004]],20),r,(e,t)=>{let n=y4(1.49,1.57,t);return[[`head`,n],[`chest`,1-n]]}),t.cap&&e.add(e3([[K.y+K.ry*1.24,.08,.085,0,-.006],[K.y+K.ry*1.2,.118,.124,0,-.006],[K.y+K.ry*.9,.137,.145,0,-.005],[K.y+K.ry*.5,.141,.15,0,-.004]],20),t.cap,`head`),n.tie&&e.add(new hm(.021,.008,6,12).rotateX(Math.PI/2).translate(0,K.y+K.ry*1.13,-.02),`#fdb913`,`head`),a}(i,r);return T4=!1,{geo:i.build(),edge:d}}function c3(e,t,n=1){let r=e.look,{geo:i,edge:a}=s3(e,t,!1),o=s3(e,t,!0).geo,s=1024*n,c=r4(s,s,i=>{i.scale(n,n),function(e,t,n,r){e.save(),e.beginPath(),e.rect(0,0,512,512),e.clip(),e.fillStyle=t.body,e.fillRect(0,0,512,512),e.textAlign=`center`,e.lineJoin=`round`;let i=(...t)=>{e.beginPath();for(let n=0;n<t.length;n+=2)e.lineTo(t[n],t[n+1]);e.fill()},a=()=>{e.fillStyle=t.mark,e.fillRect(0,0,512,24),e.beginPath(),e.moveTo(334,22),e.quadraticCurveTo(384,74,434,22),e.fill()},o=(r,i,a)=>{e.font=a+`px "Bebas Neue"`,e.lineWidth=a*.13,e.strokeStyle=t.edge||`rgba(0,0,0,0)`,e.strokeText(n,r,i),e.fillStyle=t.number,e.fillText(n,r,i)};if(t.style===`half`){for(let[n,r]of[[384,-1],[128,1]])e.fillStyle=t.mark,e.fillRect(r<0?n-128:n,0,128,512),e.fillStyle=t.body,e.fillRect(n-13,0,26,512),e.fillStyle=t.trim,e.fillRect(n-10,0,7,512),e.fillRect(n+1,0,12,512);a(),o(446,290,84)}else if(t.style===`stripes`){e.fillStyle=t.mark;for(let t=0;t<512;t+=51.2)e.fillRect(t+13,240,25.6,272);e.fillRect(0,0,512,236),e.fillStyle=t.trim,e.fillRect(0,232,512,10),e.fillRect(0,20,512,7),o(430,170,62)}else if(t.style===`corner`){e.fillStyle=t.trim;for(let e of[384,128])i(e-10,512,e+128,270,e+128,512);e.fillStyle=t.body;for(let e of[384,128])i(e+44,512,e+128,372,e+128,512);a(),e.fillStyle=t.trim,e.beginPath(),e.arc(436,150,12,0,7),e.fill(),o(384,300,88)}else if(t.style===`claw`){e.fillStyle=t.mark;for(let t of[384,128])for(let[n,r]of[[-66,13],[-14,17],[40,13]])o3(e,[t+n+64,60,t+n+34,190,t+n-6,320,t+n-58,500],r);e.fillRect(0,440,512,72),e.fillStyle=t.trim,e.fillRect(0,432,512,7),a(),o(384,270,88)}else if(t.style===`tiger`){e.fillStyle=t.mark;for(let t=296,n=0;t<520;t+=7.2,n++)for(let r=n%2*9/2;r<512;r+=9){let n=((t-296)/216)**1.15*5;n>.5&&(e.beginPath(),e.arc(r,t,n,0,7),e.fill())}for(let t of[128,384])for(let n of[-1,1]){let r=(r,...i)=>o3(e,i.map((e,r)=>r%2?e:t+n*e),r*1.25);r(9,64,196,100,268,40,290,44,392),r(9,92,214,122,290,62,318,54,400),r(8,118,236,134,300,84,330,72,404),r(7,132,282,128,330,104,342,92,396),r(12,134,338,92,372,84,402,20,498),r(11,134,392,96,408,70,440,34,516),r(8,74,366,44,396,40,420,8,470),r(10,134,440,104,446,84,476,60,520),r(8,134,482,118,484,104,500,92,524),r(6,104,398,84,420,90,440,64,470),r(5,104,38,80,56,50,70,14,102),r(5,110,54,88,72,62,82,34,104),r(4,118,72,100,86,78,94,56,108),r(3.5,46,60,34,76,20,84,6,92)}e.fillRect(0,0,512,24),e.beginPath(),e.moveTo(322,22),e.quadraticCurveTo(350,40,384,62),e.quadraticCurveTo(418,40,446,22),e.fill(),e.fillStyle=`#c8202a`,e.beginPath(),e.arc(438,150,13,0,7),e.fill(),e.strokeStyle=`rgba(70,35,20,.5)`,e.lineWidth=2.5,e.beginPath(),e.moveTo(322,140),e.lineTo(420,262),e.stroke(),e.fillStyle=`rgba(120,60,10,.55)`,o3(e,[318,128,330,150,346,166,372,202],5)}else{e.fillStyle=t.mark;for(let t of[0,256,512])e.beginPath(),e.moveTo(t-13,120),e.lineTo(t+13,120),e.lineTo(t+30,512),e.lineTo(t-30,512),e.fill();e.strokeStyle=t.trim,e.lineWidth=5;for(let t of[0,256,512])for(let n of[-1,1])e.beginPath(),e.moveTo(t+n*14,110),e.lineTo(t+n*32,512),e.stroke();e.fillStyle=t.mark,e.fillRect(0,0,512,24),e.beginPath(),e.moveTo(334,22),e.quadraticCurveTo(384,74,434,22),e.fill(),e.fillStyle=t.trim,e.beginPath(),e.moveTo(434,138),e.lineTo(450,166),e.lineTo(418,166),e.fill(),o(384,270,92),e.strokeStyle=`rgba(40,10,25,.4)`,e.lineWidth=2.5,e.beginPath(),e.moveTo(310,320),e.quadraticCurveTo(350,350,372,400),e.moveTo(452,300),e.quadraticCurveTo(430,340,424,372),e.stroke()}e.strokeStyle=`rgba(40,18,14,.55)`,e.lineWidth=2.5,e.lineCap=`round`;for(let t of[128,384])for(let n of[-1,1])for(let[r,i,a,o,s]of[[112,116,84,158,10],[104,128,92,188,6],[108,330,78,352,-8],[102,352,82,366,-5]])e.beginPath(),e.moveTo(t+n*r,i),e.quadraticCurveTo(t+n*((r+a)/2-s),(i+o)/2+s,t+n*a,o),e.stroke();e.font=`178px "Bebas Neue"`,e.strokeStyle=t.style===`tiger`?t.body:t.edge||`rgba(255,255,255,0)`,e.lineWidth=t.style===`tiger`?26:18,e.strokeText(n,128,318),e.fillStyle=t.number,e.fillText(n,128,318),e.font=`44px "Bebas Neue"`,e.lineWidth=12,e.strokeText(r.toUpperCase(),128,146),e.fillStyle=t.style===`tiger`?t.mark:t.number,e.fillText(r.toUpperCase(),128,146),e.restore(),e.save(),e.beginPath(),e.rect(0,512,512,256),e.clip(),e.fillStyle=t.shorts,e.fillRect(0,512,512,256),e.fillStyle=t.style===`tiger`?t.sockTop:t.trim;for(let n of[128,384])if(t.style===`tiger`)for(let[t,r,i]of[[-34,60,7],[-16,84,8],[4,96,9],[24,76,8],[42,52,6]])o3(e,[n+t+10,770-r,n+t+22,770-r*.5,n+t-14,770-r*.4,n+t-6,776],i,.8);else e.fillRect(n-15,512,6,256),e.fillRect(n+9,512,6,256);e.font=`54px "Bebas Neue"`,e.textAlign=`center`,e.fillText(n,330,668),e.strokeStyle=t.style===`tiger`?`rgba(255,255,255,.5)`:`rgba(25,5,15,.5)`,e.lineWidth=2,e.lineCap=`round`;for(let t of[0,256])for(let[n,r,i,a]of[[60,545,118,562],[150,538,215,556],[78,600,112,640],[176,590,206,650],[20,560,46,600]])e.beginPath(),e.moveTo(t+n,r),e.quadraticCurveTo(t+(n+i)/2+8,(r+a)/2-8,t+i,a),e.stroke();if(e.restore(),e.save(),e.beginPath(),e.rect(512,512,512,256),e.clip(),e.fillStyle=t.sleeve,e.fillRect(512,512,512,256),t.sleeveLines){e.fillStyle=t.sleeveLines;for(let t of[640,896])for(let n of[-30,-6,18])e.fillRect(t+n,512,12,256)}if(t.style===`tiger`&&!t.longSleeve){e.fillStyle=t.body;for(let t of[640,896])for(let[n,r,i]of[[-26,40,6],[-8,14,8],[12,0,9],[32,28,7]])o3(e,[t+n+6,570+r,t+n+26,640+r*.5,t+n-18,690,t+n-4,776],i,.8)}e.restore()}(i,t,e.num,e.name),function(e,t,n){let r=e=>256-(e-K.y)*1506;e.save(),e.beginPath(),e.rect(512,0,512,512),e.clip(),e.fillStyle=t.skin,e.fillRect(512,0,512,512),e.lineCap=e.lineJoin=`round`,e.fillStyle=`#`+x4(t.skin,`#b98aa6`).getHexString();let i=n.filter(e=>Math.abs(e[0])<=100),a=([e,t])=>(e=>768+e*1600)(Math.sin(e*Math.PI/180)*K.rx*Math.sqrt(1-Math.min(.9,Math.max(0,t))**2)*1.02)+7;e.beginPath(),e.moveTo(512,0),e.lineTo(512,256);for(let t of i)e.lineTo(a(t),r(K.y+t[1]*K.ry)+26);e.lineTo(1024,256),e.lineTo(1024,0),e.fill(),e.fillStyle=`#`+x4(t.skin,`#c79ab4`).getHexString(),e.beginPath(),e.moveTo(512,512),e.lineTo(512,300),e.quadraticCurveTo(585,330,640,420),e.quadraticCurveTo(700,492,768,498),e.quadraticCurveTo(720,512,512,512),e.fill(),e.translate(768,0);let o=t.stern,s=t.bigEyes?1.16:1;for(let n of[-1,1]){if(e.save(),e.translate(n*80,292),e.scale(n*1.08*s,1.08*s),e.strokeStyle=e.fillStyle=T2,t.smile){e.lineWidth=9,e.beginPath(),e.moveTo(-46,8),e.quadraticCurveTo(0,-32,48,4),e.stroke(),e.lineWidth=5;for(let t of[34,48])e.beginPath(),e.moveTo(t-6,-8),e.lineTo(t+8,-18),e.stroke()}else{let r=t.half?12:o?25:33;e.beginPath(),e.moveTo(-46,8),e.quadraticCurveTo(-34,-r+4,4,-r),e.quadraticCurveTo(40,-r,52,-10),e.quadraticCurveTo(48,24,14,31),e.quadraticCurveTo(-26,34,-46,8),e.fillStyle=`#fff`,e.fill(),e.save(),e.clip();let i=e.createLinearGradient(0,-30,0,30);i.addColorStop(.42,t.eyeTop||t.eye),i.addColorStop(.58,t.eye),e.fillStyle=T2,e.beginPath(),e.ellipse(0,0,25,33,0,0,7),e.fill(),e.fillStyle=i,e.beginPath(),e.ellipse(0,1,21,29,0,0,7),e.fill(),e.fillStyle=`rgba(18,12,30,.6)`,e.beginPath(),e.moveTo(-30,-36),e.lineTo(30,-36),e.lineTo(24,-8),e.lineTo(8,-14),e.lineTo(-6,-7),e.lineTo(-24,-12),e.fill(),t.slit?(e.fillStyle=T2,e.beginPath(),e.ellipse(0,9,8,14,0,0,7),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.ellipse(0,9,4.5,10.5,0,0,7)):(e.fillStyle=T2,e.beginPath(),e.ellipse(0,3,8,13,0,0,7),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(-9*n,-10,7,0,7)),e.fill(),e.restore(),e.fillStyle=T2,e.beginPath(),e.moveTo(-50,12),e.quadraticCurveTo(-36,-r-4,4,-r-9),e.quadraticCurveTo(44,-r-8,62,-16),e.lineTo(52,-6),e.quadraticCurveTo(38,-r+5,4,-r+2),e.quadraticCurveTo(-32,-r+6,-50,12),e.fill(),e.lineWidth=4,e.strokeStyle=T2,e.beginPath(),e.moveTo(-12,33),e.quadraticCurveTo(20,34,40,18),e.stroke(),e.lineWidth=3,e.beginPath(),e.moveTo(-20,-r-15),e.quadraticCurveTo(10,-r-22,40,-r-14),e.stroke(),e.lineWidth=5;for(let[t,n,i,a]of[[50,-16,64,-27],[40,-r+2,55,-r-9]])e.beginPath(),e.moveTo(t,n),e.lineTo(i,a),e.stroke()}e.fillStyle=t.hairColor===`#c98079`?`#8a4f48`:t.hairColor;let r=t.brow??(o?14:6);o3(e,[-50,-48+r,-14,-66+r*.2,18,-80,58,-60-r*.3],t.stern?7:5.5),e.restore()}if(e.strokeStyle=T2,t.glasses){e.lineWidth=8;for(let t of[-1,1])e.beginPath(),e.roundRect(t*82-68,246,136,102,44),e.fillStyle=`rgba(255,255,255,.22)`,e.fill(),e.stroke(),e.beginPath(),e.moveTo(t*150,282),e.lineTo(t*215,272),e.stroke();e.beginPath(),e.moveTo(-14,286),e.quadraticCurveTo(0,274,14,286),e.stroke()}e.fillStyle=`rgba(255,255,255,.35)`,e.beginPath(),e.ellipse(7,344,4,11,-.1,0,7),e.fill(),e.lineWidth=4,e.strokeStyle=`rgba(70,25,35,.45)`,e.beginPath(),e.moveTo(-12,446),e.quadraticCurveTo(3,451,18,445),e.stroke(),e.strokeStyle=T2,e.lineWidth=5,e.beginPath(),e.moveTo(4,338),e.lineTo(-8,362),e.lineTo(3,366),e.stroke();let c=t.mouth||(t.smile?`smile`:o?`flat`:`smile`);if(e.lineWidth=6,c===`smile`)e.beginPath(),e.moveTo(-42,418),e.quadraticCurveTo(8,436,48,410),e.stroke(),e.lineWidth=4,e.beginPath(),e.moveTo(44,402),e.lineTo(52,414),e.stroke();else if(c===`flat`)e.beginPath(),e.moveTo(-34,420),e.quadraticCurveTo(0,412,36,418),e.stroke();else if(c===`grin`){e.beginPath(),e.moveTo(-52,412),e.quadraticCurveTo(10,424,64,392),e.quadraticCurveTo(58,436,10,444),e.quadraticCurveTo(-34,446,-52,412),e.fillStyle=`#fff`,e.fill(),e.stroke(),e.lineWidth=3;for(let t of[-26,-4,18,38])e.beginPath(),e.moveTo(t,418-t*.12),e.lineTo(t+1,440-t*.16),e.stroke()}else c===`open`?(e.beginPath(),e.moveTo(-42,404),e.quadraticCurveTo(4,414,48,398),e.quadraticCurveTo(38,456,2,456),e.quadraticCurveTo(-32,452,-42,404),e.fillStyle=`#5a1420`,e.fill(),e.save(),e.clip(),e.fillStyle=`#e8453f`,e.beginPath(),e.ellipse(4,450,30,20,0,0,7),e.fill(),e.fillStyle=`#fff`,e.fillRect(-40,396,86,16),e.restore()):(e.beginPath(),e.ellipse(2,422,16,13,0,0,7),e.fillStyle=`#c8453f`,e.fill()),e.stroke();if(t.stache){e.fillStyle=T2;for(let t of[-1,1])o3(e,[2,389,t*22,380,t*46,392,t*62,408],8,.5)}if(t.beard){e.strokeStyle=T2,e.lineWidth=3.5;for(let t=-7;t<=7;t++){let n=470+Math.abs(t)*-1.6;e.beginPath(),e.moveTo(t*5,n-10),e.lineTo(t*4.2+2,n+24-Math.abs(t)*2),e.stroke()}e.fillStyle=T2,e.beginPath(),e.moveTo(-26,478),e.quadraticCurveTo(0,466,26,478),e.quadraticCurveTo(16,512,0,512),e.quadraticCurveTo(-16,512,-26,478),e.fill()}t.nose&&(e.save(),e.translate(6,336),e.rotate(.5),e.fillStyle=`#fff`,e.strokeStyle=T2,e.lineWidth=4,e.beginPath(),e.roundRect(-30,-13,60,26,7),e.fill(),e.stroke(),e.restore()),t.mole&&(e.fillStyle=T2,e.beginPath(),e.arc(118,322,5,0,7),e.fill()),t.bandage&&(e.save(),e.translate(-128,366),e.rotate(-.35),e.fillStyle=`#fff`,e.lineWidth=5,e.beginPath(),e.roundRect(-14,-42,28,84,8),e.fill(),e.stroke(),e.restore()),e.restore()}(i,r,a),i.fillStyle=`#fff`,i.fillRect(0,768,1024,256)}),l=p4.map(([e])=>{let t=new Su;return t.name=e,t});p4.forEach(([,e,t,n,r],i)=>{if(e){let a=p4[g4[e]];l[g4[e]].add(l[i]),l[i].position.set(t-a[2],m4(n)-m4(a[3]),r-a[4])}else l[i].position.set(t,m4(n),r)});let u=new co,d=new xu(i,t4({map:c,vertexColors:!0}));d.add(l[0]),d.updateMatrixWorld(!0);let f=new Eu(l);d.bind(f),d.castShadow=!0,d.frustumCulled=!1,u.add(d);let p=new xu(i,n4(1,!0));return p.bind(f,d.bindMatrix),p.frustumCulled=!1,u.add(p),u.scale.setScalar(1.14*(r.h||1)),{root:u,mesh:d,ink:p,map:c,detail(e){let t=e?i:o;d.geometry!==t&&(d.geometry=p.geometry=t)},bones:Object.fromEntries(_4.map((e,t)=>[e,l[t]])),dispose(){i.dispose(),o.dispose(),c.dispose(),d.material.dispose(),p.material.dispose(),f.dispose()}}}var q=(e,t,n)=>Math.min(n,Math.max(t,e)),l3=(e,t,n)=>{let r=q((n-e)/(t-e),0,1);return r*r*(3-2*r)},u3=(e,t,n)=>e+(t-e)*n,d3=new Set([`thighL`,`shinL`,`footL`,`thighR`,`shinR`,`footR`]),f3=new Set([`slide`,`fall`,`dive`,`cheer`,`sad`]),p3=new ui,m3=new ha,h3=new V;function g3(){return{ph:Math.random()*6,cur:Object.fromEntries(_4.map(e=>[e,[0,0,0]])),y:0,seed:Math.random()*10,sp:{},legs:{L:{x:0,z:0,yaw:0,t:1},R:{x:0,z:0,yaw:0,t:1}}}}function _3(e,t,n,r,i,a,o,s){let c=Math.atan2(i.sn,i.cs);if(r&&e.t>=1){if(!e.on&&e.ox!==void 0&&o&&(e.wx=e.ox,e.wz=e.oz,e.wf=c-e.yaw,e.on=!0),e.on){let t=(e.wx-i.px)/a,r=(e.wz-i.pz)/a;e.x=t*i.sn-r*i.cs-n.x,e.z=t*i.cs+r*i.sn-n.z,e.yaw=(e=>Math.atan2(Math.sin(e),Math.cos(e)))(c-e.wf)}let r=Math.hypot(e.x,e.z),s=o?i.act?.4:.2:.5;r>.9?e.x=e.z=e.yaw=0:r>s&&(e.x*=s/r,e.z*=s/r),e.yaw=q(e.yaw,-.7,.7),!o&&t.t>=1&&(r>.1||Math.abs(e.yaw)>.4)&&(e.t=0,e.sx=e.x,e.sz=e.z,e.sy=e.yaw),e.wx=((e,t)=>i.px+a*(t*i.cs+e*i.sn))(n.x+e.x,n.z+e.z),e.wz=((e,t)=>i.pz+a*(t*i.sn-e*i.cs))(n.x+e.x,n.z+e.z),e.wf=c-e.yaw,e.on=!0}else if(e.t<1&&!o){e.on=!1,e.t=Math.min(1,e.t+s/.24);let t=1-l3(0,1,e.t);e.x=e.sx*t,e.z=e.sz*t,e.yaw=e.sy*t,n.y+=.07*Math.sin(Math.PI*e.t),n.r+=.3*Math.sin(Math.PI*e.t)}else{e.t=1,e.on=!1;let t=Math.exp(-13*s);e.x*=t,e.z*=t,e.yaw*=t}n.x+=e.x,n.z+=e.z,n.yaw+=e.yaw}function v3(e,t,n,r,i,a){let o=e.sp[t]||(e.sp[t]={x:n,v:0}),s=Math.max(1,Math.ceil(a/.012)),c=a/s;for(let e=0;e<s;e++)o.v+=((n-o.x)*r*r-2*i*r*o.v)*c,o.x+=o.v*c;return o.x}function y3(e,t,n,r,i){if(e<t){let r=e/t;return{a:u3(n*.82,-n*1.18,r),y:.1*l3(.62,1,r),r:r<.25?u3(-.28,0,r/.25):.75*l3(.55,1,r)}}let a=(e-t)/(1-t),o=a*a*(3-2*a);return{a:u3(-n*1.18,n*.82,o),y:.1*(1-a)**2+r*Math.sin(Math.PI*a**.82)+i*Math.sin(Math.PI*q(a*1.5,0,1)),r:u3(.95,-.28,l3(.15,.95,a))}}function b3(e,t,n,r,i){let a=t===`L`?1:-1;h3.set(n.x,h4.ankle+n.y-i,n.z).applyQuaternion(p3),h3.x-=a*h4.side,h3.y-=h4.joint;let o=h4.thigh,s=h4.shin,c=q(h3.length(),.3,o+s-.004),l=Math.acos(q((c*c-o*o-s*s)/(2*o*s),-1,1)),u=o+s*Math.cos(l),d=Math.asin(q(h3.x/u,-.9,.9)),f=Math.atan2(h3.z,h3.y)-Math.atan2(-s*Math.sin(l),-u*Math.cos(d)),p=Math.atan2(Math.sin(f),Math.cos(f));e[`thigh`+t]=[p,0,d],e[`shin`+t]=[l,0,0],e[`foot`+t]=[q((n.r||0)-r[0]-p-l,-1.1,1.1),n.yaw||0,-d*.7]}function x3(e,t,n,r){let i={},a=n.speed,o=n.time+e.seed,s=t.root.scale.x,c=0,l=16,u=n.ad?q(n.at/n.ad,0,1):0,d=q(a/3.6,0,1),f=l3(6.4,8.9,a),p=a>.1?q((n.fwd??a)/a,-1,1):1,m=a>.1?q((n.left||0)/a,-1,1):0,h=l3(.15,1.3,a),g=v3(e,`af`,q(n.af||0,-15,14),10,.62,r),_=v3(e,`al`,q(n.al||0,-15,15),10,.62,r);e.look=(e.look||0)+(q(n.look||0,-1.1,1.1)-(e.look||0))*(1-Math.exp(-7*r)),e.turn=(e.turn||0)+(q(n.turn||0,-.8,.8)-(e.turn||0))*(1-Math.exp(-11*r)),n.ph===void 0?e.ph+=r*(a<.2?0:2*Math.PI*a/O(a)):e.ph=n.ph;let v=q(-g/13,0,1)*q(a/3,0,1),y=q(g/9,0,1)*(1-q(a/8,0,1));Math.sin(e.ph),Math.cos(e.ph);let b=k(a),x=q(O(a)*(n.own?A:1)*b/s/2,.1,.53)*h,S=(e.ph/(Math.PI*2)%1+1)%1,C=(S+.5)%1,w=(.05+.12*d+.1*f)*h,T=(.13*d+.15*f)*q(p,0,1)*h,E=n.ready?.17:n.alert&&a<.4?.14:u3(.105,.055,f),D={};for(let[e,t,n]of[[`L`,S,1],[`R`,C,-1]]){let r=y3(t,b,x,w,T);D[e]={x:n*(E+.05*Math.abs(m)*d)+r.a*m,z:r.a*p+(a<.4?n*.035:0),y:r.y*h,r:r.r*h*(p>.3?1:.3),yaw:n*(.22-.16*d)}}let M=n.own&&!n.act,N=n.cs!==void 0&&!n.act,ee=a>.35;if(M&&a>1){let t=j(e.ph,a),r=t.side>0,i=r?D.L:D.R;(r?S:C)>=b&&(i.z=u3(i.z,q(n.bz-.385,0,.5),t.w),i.x=u3(i.x,q(n.bx,-.3,.3),t.w*.8),i.y=u3(i.y,.035,t.w),i.r=u3(i.r,.1,t.w),i.yaw=u3(i.yaw,t.side*.3*(1-f),t.w))}if(N?(_3(e.legs.L,e.legs.R,D.L,!ee||S<b,n,s,ee,r),_3(e.legs.R,e.legs.L,D.R,!ee||C<b,n,s,ee,r)):e.legs.L.on=e.legs.R.on=!1,M){let t=e.rest=a<.3?(e.rest||0)+r:0;for(let e of[D.L,D.R]){let t=1-l3(.13,.24,Math.abs(e.x-n.bx)),r=e.z-(n.bz-.385);r>0&&e.y<.3&&(e.z-=r*t)}if(t>.45){let e=l3(.45,.7,t);D.R.x=u3(D.R.x,q(n.bx,-.25,.1),e),D.R.z=u3(D.R.z,n.bz-.1,e),D.R.y=u3(D.R.y,.335,e),D.R.r=u3(D.R.r,-.12,e)}}else e.rest=0;for(let t of[`L`,`R`]){let r=e.legs[t],i=D[t];N?(r.ox=n.px+s*(i.z*n.cs+i.x*n.sn),r.oz=n.pz+s*(i.z*n.sn-i.x*n.cs)):r.ox=void 0}if(a>.35){let t=(.05+.02*a+.13*f)*p+q(g*.031,-.34,.36),n=.62*d+.5*f,r=-.85-.5*d-.2*f,o=Math.cos(e.ph-Math.PI*b);i.armL=[n*o+.12,0,.2-.06*f],i.armR=[-n*o+.12,0,-.2+.06*f],i.foreL=[r-.35*o*d,.25*d,0],i.foreR=[r+.35*o*d,-.25*d,0],i.hips=[t*.5,-(.08+.1*f)*o+e.turn*.15,q(-_*.023,-.36,.36)],i.spine=[t*.4,(.07+.06*f)*o+e.turn*.2,q(_*.006,-.09,.09)],i.chest=[t*.2,(.12+.12*f)*o+e.turn*.3,0],i.head=[-t*.85,-.05*o+e.look*.8+e.turn*.2,q(_*.015,-.2,.2)],c=-.03-.045*d-.006*f-.05*y-(.032*d+.012*f)*Math.cos(2*e.ph-2*Math.PI*b)-.1*v,l=30,v>.2&&(i.armL[2]+=.55*v,i.armR[2]-=.55*v,D.L.z+=.12*v,D.R.z+=.12*v)}else{let t=Math.sin(o*2.2)*.025,r=Math.sin(o*.55)*.05;if(i.hips=[0,e.turn*.2,r*.5],i.spine=[.07+t,e.turn*.2,-r*.4],i.chest=[.04+t,e.turn*.25,0],i.head=[-.04,Math.sin(o*.6)*.06+e.look,-r*.3],i.armL=[.06,0,.17],i.armR=[.06,0,-.17],i.foreL=[-.4,0,0],i.foreR=[-.4,0,0],c=-.022+t*.3,l=11,n.alert&&!n.ready){let n=Math.sin(o*6.5);i.hips[0]=.06,i.spine=[.17+t,e.turn*.2,0],i.head=[-.18,e.look,0],i.armL=[-.12+.05*n,0,.3],i.armR=[-.12-.05*n,0,-.3],i.foreL=[-1.05,0,0],i.foreR=[-1.05,0,0],c=-.07+.012*n}n.ready&&(i.spine=[.3,0,0],i.armL=[-.5,0,.55],i.armR=[-.5,0,-.55],i.foreL=[-.9,0,0],i.foreR=[-.9,0,0],i.head=[-.25,e.look,0],c=-.13)}if(n.near&&!n.act&&a>.8){let e=n.near>0?`L`:`R`,t=n.near>0?1:-1;i[`arm`+e]=[-.15,0,t*.85],i[`fore`+e]=[-1.1,0,0],i.hips[2]+=-t*.07}switch(n.act){case`shoot`:case`pass`:case`lob`:{let t=e.kick||={f:n.kf||(n.bx>.06?`L`:`R`)},o=t.f===`L`?`R`:`L`,f=t.f===`L`?1:-1,p=n.act===`pass`?.55:1,m=n.wind?n.wp:1,g=D[t.f],_=D[o],v=e.legs[o],y=n.cs!==void 0,x={x:q(n.bx,-.28,.28),y:q(n.by,0,.5),z:q(n.bz-.35,.08,.55)};n.wind&&(t.b=x);let w=t.b||{x:f*.06,y:.02,z:.45},T={x:f*.15,y:.12+.32*p,z:-.28-.24*p},E={x:-f*.12*p,y:.12+.5*p,z:.52+.18*p};if(n.wind){let e=q(.1+(n.fwd||0)*(n.left_||0)/s,.02,.48),r=-f*.1,i=l3(0,.42,m);if(m<.42||!y)t.s||={x:_.x,z:_.z,y:_.y},_.x=u3(t.s.x,r,i),_.z=u3(t.s.z,e,i),_.y=u3(t.s.y,0,i)+.05*Math.sin(Math.PI*i)*h,_.r=-.15*(1-i),_.yaw=0,v.on=!1;else{v.on&&t.down||(t.down=!0,v.wx=n.px+s*(e*n.cs+r*n.sn),v.wz=n.pz+s*(e*n.sn-r*n.cs),v.wf=Math.atan2(n.sn,n.cs),v.on=!0,v.t=1);let i=(v.wx-n.px)/s,a=(v.wz-n.pz)/s;_.x=q(i*n.sn-a*n.cs,-.35,.35),_.z=q(i*n.cs+a*n.sn,-.5,.55),_.y=0,_.r=.5*l3(-.2,-.5,_.z),_.yaw=q(Math.atan2(n.sn,n.cs)-v.wf,-.7,.7)}let a=l3(0,.5,m),o=q((m-.45)/.55,0,1)**1.6;t.k||={x:g.x,y:g.y,z:g.z};for(let e of`xyz`)g[e]=u3(u3(t.k[e],T[e],a),w[e],o);g.r=u3(.9*a,.4,o),g.yaw=f*(n.act===`pass`?.75:.15)*o}else{y&&_3(v,e.legs[t.f],_,a<=.35||(o===`L`?S:C)<b,n,s,a>.35,r);let i=l3(0,.3,u),c=l3(p<1?.28:.36,1,u);for(let e of`xyz`)g[e]=u3(u3(w[e],E[e],i),g[e],c);g.r=u3(.15,g.r,c),g.yaw=u3(f*(n.act===`pass`?.6:0),g.yaw,c)}let O=n.wind?l3(0,.5,m)*(1-l3(.5,1,m)):0,k=n.wind?l3(.45,1,m):1-l3(.35,1,u),A=(k-O)*p*-f,j=Math.max(O,k)*u3(1,p<1?.6:.85,d),M=(e,t)=>{let n=i[e]||[0,0,0];i[e]=t.map((e,t)=>u3(n[t],e,j))},N=-f;M(`hips`,[-.1*O*p+.05*k,.32*A,f*.1*p]),M(`spine`,[.18*k-.1*O,.25*A,0]),M(`chest`,[.08*k,.32*A,0]),M(`head`,[.24,-.35*A,0]),M(`arm`+o,[(.5*O-.65*k)*p,0,N*(.25+.85*p)]),M(`arm`+t.f,[(-.4*O+.55*k)*p,0,f*(.25+.5*p)]),M(`fore`+o,[-.45,0,0]),M(`fore`+t.f,[-.55,0,0]),l=n.wind?38:24,c=u3(c,-.06,j);break}case`tackle`:{let e=Math.sin(u*Math.PI),t=D.R;t.x=u3(t.x,q(n.bx,-.3,.3),e),t.z=u3(t.z,.72,e),t.y=u3(t.y,.04,e),t.r*=1-e,i.spine=[.12,.25*e,0],i.armL=[-.5*e,0,.2+.6*e],i.armR=[.4*e,0,-.2-.6*e],c=-.05-.1*e,l=30;break}case`slide`:{let e=l3(0,.14,u)*(1-l3(.72,1,u));i.hips=[-1.08*e,.25*e,.12],i.thighR=[-.55*e,0,-.12],i.shinR=[.08,0,0],i.thighL=[-.15*e,0,.5*e],i.shinL=[1.55*e,0,0],i.spine=[.35*e,0,0],i.chest=[.25*e,0,0],i.head=[.35*e,0,0],i.armL=[.9*e,0,.7],i.armR=[-.5*e,0,-.9],i.foreL=[-.3,0,0],i.foreR=[-.6,0,0],c=-.72*e,l=26;break}case`stumble`:{let e=Math.sin(u*Math.PI);i.hips=[.3*e,.2*e,.24*e],i.chest=[.2*e,0,0],i.armL=[-.5*e,0,.2+1.1*e],i.armR=[.4*e,0,-.2-1.2*e],i.foreL=[-.5,0,0],i.foreR=[-.4,0,0],i.head=[-.3*e,0,0],c-=.08*e,l=24;break}case`fall`:{let e=l3(0,.25,u)*(1-l3(.8,1,u));i.hips=[1.42*e,.3*e,0],i.spine=[.1,0,0],i.head=[-.55*e,0,0],i.armL=[-2.3*e,0,.5],i.armR=[-1.9*e,0,-.6],i.foreL=[-.5,0,0],i.foreR=[-.7,0,0],i.thighL=[.2*e,0,.1],i.shinL=[.9*e,0,0],i.thighR=[-.2*e,0,-.1],i.shinR=[.35,0,0],c=-.78*e,l=18;break}case`dive`:{let e=l3(0,.22,u)*(1-l3(.8,1,u)),t=n.side||1;i.hips=[.05,0,-t*1.38*e],i.spine=[0,0,-t*.12*e],i.head=[-.1,0,t*.3*e],i.armL=[-.3,0,2.75*e],i.armR=[-.3,0,-2.75*e],i.foreL=[-.12,0,0],i.foreR=[-.12,0,0],i.thighL=[-.35*e,0,.18],i.shinL=[.75*e,0,0],i.thighR=[.15*e,0,-.18],i.shinR=[.45*e,0,0],c=-.76*e,l=30;break}case`header`:{let e=Math.sin(u*Math.PI);i.spine=[-.3+.75*u,0,0],i.chest=[-.2+.5*u,0,0],i.head=[-.3+.75*u,0,0],i.armL=[-.4,0,1.05],i.armR=[-.4,0,-1.05],i.foreL=[-.9,0,0],i.foreR=[-.9,0,0],D.L.z=u3(D.L.z,-.3,e),D.L.y=u3(D.L.y,.34,e),D.R.z=u3(D.R.z,-.12,e),D.R.y=u3(D.R.y,.16,e),D.L.r=D.R.r=.7*e,l=26;break}case`trap`:{let e=Math.sin(u*Math.PI),t=n.bx>0?D.L:D.R;t.z=u3(t.z,.42,e),t.y=u3(t.y,.16,e),t.r=-.3*e,i.spine=[.1*e,0,0],l=24;break}case`throwready`:i.armL=[-2.85,0,.22],i.armR=[-2.85,0,-.22],i.foreL=[-.75,0,0],i.foreR=[-.75,0,0],i.spine=[-.18,0,0];break;case`throw`:i.armL=[-2.85+1.75*u,0,.2],i.armR=[-2.85+1.75*u,0,-.2],i.foreL=[-.2,0,0],i.foreR=[-.2,0,0],i.spine=[-.2+.6*u,0,0],l=30;break;case`cheer`:{let t=Math.abs(Math.sin(o*5.2));c=t*.28,i.armL=[-2.9,0,.28],i.foreL=[-.25-.4*t,0,0],a<1&&(i.armR=[-2.6*((e.seed*7|0)%2),0,-.35]),i.foreR=[-1.1,0,0],a<1&&(i.thighL=[-.5*t,0,.1],i.shinL=[.95*t,0,0],i.shinR=[.5*t,0,0],i.thighR=[-.1*t,0,-.08]),i.head=[-.25,0,0],l=20;break}case`sad`:i.spine=[.42,0,0],i.chest=[.25,0,0],i.head=[.45,0,0],i.armL=[-.55,0,.12],i.armR=[-.55,0,-.12],i.foreL=[-.1,0,0],i.foreR=[-.1,0,0],i.thighL=[-.35,0,.1],i.thighR=[-.35,0,-.1],i.shinL=[.5,0,0],i.shinR=[.5,0,0],c=-.05,l=7;break;case`pose`:i.armR=[-.15,0,-.62],i.foreR=[-1.75,.9,0],i.armL=[.02,0,.2],i.head=[-.02,.12,0],i.hips=[0,-.1,.03];break;case`folded`:i.armL=[-.72,-.25,.12],i.armR=[-.66,.25,-.12],i.foreL=[-1.2,-1.05,0],i.foreR=[-1.25,1.05,0];break;case`fist`:i.armR=[-1.15,0,-.35],i.foreR=[-2.1,0,0],i.spine=[.04,.18,0];break;default:n.hold&&(i.armL=[-.72,0,.02],i.armR=[-.72,0,-.02],i.foreL=[-.95,-.3,0],i.foreR=[-.95,.3,0])}[`shoot`,`pass`,`lob`].includes(n.act)||(e.kick=null);let te=Math.sin(2*e.ph)*d;i.hem=[v3(e,`hx`,q(-g*.02-.05*d+.07*te,-.35,.35),15,.32,r),0,v3(e,`hz`,q(_*.022,-.3,.3),15,.32,r)],i.hair=[v3(e,`rx`,q(-g*.035-.035*a+.1*te,-.6,.5),17,.28,r),0,v3(e,`rz`,q(_*.035-(n.look||0)*.05,-.5,.5),17,.28,r)];let ne=1-Math.exp(-l*r),re=(e.free=n.act||n.hold?0:(e.free||0)+r)>.18&&n.cs!==void 0?1:1-Math.exp(-(n.wind?75:60)*r);e.y+=(c-e.y)*ne;let ie=(n,r,i)=>{let a=e.cur[n];for(let e=0;e<3;e++)a[e]+=(r[e]-a[e])*i;t.bones[n].rotation.set(a[0],a[1],a[2])};for(let e of _4)d3.has(e)||ie(e,i[e]||[0,0,0],e===`hem`||e===`hair`?1:ne);if(!n.act){let t=0;for(let[e,n]of[[D.L,1],[D.R,-1]])if(e.y<.06){let r=Math.hypot(e.z,e.x-n*h4.side),i=h4.thigh+h4.shin-.012;t=Math.min(t,Math.sqrt(Math.max(.2,i*i-r*r))+h4.ankle+e.y-h4.joint-h4.hip)}e.drop=(e.drop||0)+(Math.max(t,-.15)-(e.drop||0))*(1-Math.exp(-30*r)),e.y=Math.min(e.y,e.drop)}if(!f3.has(n.act)||n.act===`cheer`&&a>=1){let t=e.cur.hips;p3.setFromEuler(m3.set(t[0],t[1],t[2])).invert(),b3(i,`L`,D.L,t,h4.hip+e.y),b3(i,`R`,D.R,t,h4.hip+e.y);for(let e of d3)ie(e,i[e],re)}else for(let e of d3)ie(e,i[e]||[0,0,0],ne);t.bones.hips.position.y=h4.hip+e.y}var S3=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r));function C3(e,t,n,r,i){let a=e.v||={},o=2/Math.max(1e-4,r),s=o*i,c=1/(1+s+.48*s*s+.235*s*s*s),l=e[t]-n,u=((a[t]||0)+o*l)*i;a[t]=((a[t]||0)-o*u)*c,e[t]=n+(l+u)*c}var w3=class{constructor(e,{shadows:t=!0,pixelRatio:n=2,texScale:r=1}={}){this.texScale=r,this.squads=new Map,this.lead=0,this.I={ball:{x:0,y:0,z:0}};let i=this.r=new S2({canvas:e,antialias:!0,powerPreference:`high-performance`});this.maxPR=n,i.setPixelRatio(Math.min(devicePixelRatio,n)),i.toneMapping=0,i.shadowMap.enabled=t,i.shadowMap.type=1,this.scene=new _o,this.cam=new sg(32,1,1.2,420),this.shadows=t,this.sun=function(e,t){e.add(new dg(new U().setRGB(.45,.33,.47),Math.PI));let n=new ug(new U().setRGB(.55,.67,.53),Math.PI);if(n.position.set(-14,34,20),e.add(n,n.target),t){n.castShadow=!0,n.shadow.mapSize.set(2048,2048);let e=n.shadow.camera;e.left=-34,e.right=34,e.top=30,e.bottom=-30,e.near=1,e.far=90,n.shadow.bias=-.002}return n}(this.scene,t),this.stadium=function(e,t){(function(e){let t=r4(4096,1024,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n*.8);r.addColorStop(0,`#59b6e8`),r.addColorStop(.55,`#a9def0`),r.addColorStop(1,`#fdf6d8`),e.fillStyle=r,e.fillRect(0,0,t,n),e.lineJoin=e.lineCap=`round`;let i=(t,n,r=5)=>{e.beginPath(),t(),e.fillStyle=n,e.fill(),e.strokeStyle=T2,e.lineWidth=r,e.stroke()};for(let[t,n,r]of[[420,250,1.1],[1350,170,.8],[2250,290,1.3],[3300,200,1],[2850,420,.6],[900,440,.6]])i(()=>{e.moveTo(t-190*r,n),e.quadraticCurveTo(t-120*r,n-18*r,t-90*r,n-30*r),e.arc(t-50*r,n-45*r,44*r,Math.PI,5.2),e.arc(t+25*r,n-70*r,58*r,3.6,5.9),e.arc(t+95*r,n-35*r,42*r,4.4,7.2),e.lineTo(t+230*r,n+6*r),e.closePath()},`#fdfcff`,4),e.fillStyle=`rgba(170,160,210,.35)`,e.beginPath(),e.ellipse(t+20*r,n-14*r,95*r,15*r,0,0,7),e.fill();let a=(r,a,o,s,c)=>{let l=t/o,u=Array.from({length:o},()=>a4(.45,1));i(()=>{e.moveTo(-20,n),e.lineTo(-20,r);for(let t=0;t<o;t++)e.bezierCurveTo((t+.1)*l,r-a*u[t],(t+.9)*l,r-a*u[t],(t+1)*l,r);e.lineTo(t+20,n)},s,5),e.fillStyle=c;for(let t=0;t<o;t++)e.beginPath(),e.ellipse((t+.62)*l,r+14,l*.3,a*.4*u[t],0,0,7),e.fill()};a(690,190,9,`#a9d98a`,`rgba(70,160,110,.2)`),e.strokeStyle=T2,e.lineWidth=5;let o=(t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(t,n,r,i),e.strokeRect(t,n,r,i)};o(1880,560,520,190,`#fbeecb`),e.fillStyle=`#c96a4a`,e.beginPath(),e.moveTo(1854,560),e.lineTo(1910,498),e.lineTo(2370,498),e.lineTo(2426,560),e.closePath(),e.fill(),e.stroke();for(let e=0;e<2;e++)for(let t=0;t<9;t++)(e||Math.abs(t-4)>0)&&o(1904+t*54,586+e*80,34,44,`#8fc6dc`);o(2076,508,128,40,`#2c3f7a`),e.fillStyle=`#fff`,e.font=`30px "Bebas Neue"`,e.textAlign=`center`,e.fillText(`SMK KDH`,2140,539),a(740,130,17,`#7cc46a`,`rgba(30,120,80,.22)`),e.strokeStyle=`rgba(30,90,50,.7)`,e.lineWidth=4;for(let n=0;n<90;n++){let n=a4(t),r=a4(690,800);e.beginPath(),e.moveTo(n,r),e.quadraticCurveTo(n+7,r-12,n+14,r),e.quadraticCurveTo(n+21,r-12,n+28,r),e.stroke()}});t.wrapS=be,t.repeat.set(-4,1);let n=new uu(new uf(135,135,78,48,1,!0),new yl({map:t,side:1,depthWrite:!1,fog:!1}));n.position.y=21,n.rotation.y=2.35,n.renderOrder=-20,e.add(n)})(e),function(e,t){let n=r4(2048,1410,(e,t,n)=>{let r=t/180,i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`#b4d96a`),i.addColorStop(.3,`#8fcb58`),i.addColorStop(.58,`#5fb54e`),i.addColorStop(1,`#2f9a49`),e.fillStyle=i,e.fillRect(0,0,t,n),e.fillStyle=`rgba(20,110,60,.10)`;for(let t=0;t<10;t+=1)t%2&&e.fillRect((40+t*10)*r,30*r,10*r,64*r);for(let r=0;r<260;r++)e.fillStyle=a4()<.5?`rgba(255,255,170,.05)`:`rgba(10,90,60,.05)`,e.beginPath(),e.ellipse(a4(t),a4(n),a4(30,130),a4(8,24),a4(-.2,.2),0,7),e.fill()}),r=new uu(new dm(180,124),new yl({map:n,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.renderOrder=-10,e.add(r);let i=r4(64,32,e=>{e.strokeStyle=`#1f6a35`,e.lineWidth=3.4,e.lineCap=`round`;for(let[t,n]of[[14,-7],[24,-2],[34,4],[46,8]])e.beginPath(),e.moveTo(t,27),e.quadraticCurveTo(t+n*.2,14,t+n,7),e.stroke()}),a=new cd(o4(.5,.3,0,0),new yl({map:i,transparent:!0,depthWrite:!1,opacity:.8}),620),o=new aa;for(let e=0;e<620;e++){let t=a4(.7,1.3);a.setMatrixAt(e,o.makeScale(t*(a4()<.5?-1:1),1,t).setPosition(a4(-60,60),0,a4(-38,40)))}a.material.side=2,a.renderOrder=-8,a.frustumCulled=!1,e.add(a);let s=h.L,c=h.W,l=[o4(s*2+.16,.16,0,-c),o4(s*2+.16,.16,0,c),o4(.16,c*2,-s,0),o4(.16,c*2,s,0),o4(.16,c*2,0,0)],u=(e,t,n,r,i)=>{let a=new fm(e-.08,e+.08,48,1,t,n);a.rotateX(-Math.PI/2),a.translate(r,0,i),l.push(a)},d=(e,t)=>{let n=new lf(.24,14);n.rotateX(-Math.PI/2),n.translate(e,0,t),l.push(n)};u(9.15,0,Math.PI*2,0,0),d(0,0);for(let e of[-1,1]){let t=(t,n)=>l.push(o4(.16,n*2+.16,e*(s-t),0),o4(t,.16,e*(s-t/2),-n),o4(t,.16,e*(s-t/2),n));t(h.BOXX,h.BOXZ),t(h.SIXX,h.SIXZ),d(e*(s-h.SPOT),0);let n=Math.acos((h.BOXX-h.SPOT)/9.15);u(9.15,e>0?Math.PI-n:-n,n*2,e*(s-h.SPOT),0);for(let t of[-1,1])u(1,e>0?t>0?Math.PI/2:Math.PI:t>0?0:-Math.PI/2,Math.PI/2,e*s,t*c)}let f=new uu(C2(l),new yl({color:`#fbfff4`,depthWrite:!1}));if(f.renderOrder=-7,e.add(f),t){let t=new uu(new dm(130,90),new gm({color:`#0f4a3a`,opacity:.42,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,t.renderOrder=-6,e.add(t)}}(e,t);let n=function(e){let t=[],n=t4({color:`#ffffff`}),r=n4(2.2);for(let i of[-1,1]){let a=[],o=(e,t,n)=>{let r=t.clone().sub(e),i=new cf(n,r.length(),3,8);i.applyQuaternion(new ui().setFromUnitVectors(new V(0,1,0),r.clone().normalize())),i.translate(...e.clone().add(t).multiplyScalar(.5).toArray()),a.push(i)},s=(e,t,n)=>new V(i*(h.L+e),t,n);o(s(0,0,-h.GW),s(0,h.GH,-h.GW),.085),o(s(0,0,h.GW),s(0,h.GH,h.GW),.085),o(s(0,h.GH,-h.GW),s(0,h.GH,h.GW),.085);for(let e of[-h.GW,h.GW])o(s(0,h.GH,e),s(1.1,h.GH,e),.035),o(s(1.1,h.GH,e),s(h.GD,0,e),.035);let c=C2(a),l=new uu(c,n);l.castShadow=!0,e.add(l,new uu(c,r));let u=[],d=(e,t)=>{let n=-h.GW+2*h.GW*e;return t<.3?[t/.3*1.1,h.GH,n]:[1.1+(t-.3)/.7*(h.GD-1.1),h.GH*(1-(t-.3)/.7),n]},f=(e,t)=>u.push(...e,...t);for(let e=0;e<=20;e++)for(let t=0;t<12;t++)f(d(e/20,t/12),d(e/20,(t+1)/12));for(let e=1;e<=12;e++)for(let t=0;t<20;t++)f(d(t/20,e/12),d((t+1)/20,e/12));for(let e of[-h.GW,h.GW]){let t=e=>1.1+(1-e/h.GH)*(h.GD-1.1);for(let n=1;n<7;n++){let r=h.GH*n/7;f([0,r,e],[t(r),r,e])}for(let t=1;t<5;t++){let n=h.GD*t/5,r=n<1.1?h.GH:h.GH*(1-(n-1.1)/(h.GD-1.1));f([n,0,e],[n,r,e])}}let p=new mc;for(let e=0;e<u.length;e+=3)u[e]=i*(h.L+u[e]);p.setAttribute(`position`,new ec(u,3)),p.userData.base=Float32Array.from(u);let m=new ef(p,new hd({color:`#4c6672`,transparent:!0,opacity:.62}));m.frustumCulled=!1,e.add(m),t.push({net:m,s:i,hit:null})}return t}(e),r=function(e){let t=[[`TIGER TEKKERZ`,`#fdb913`,`#1b1719`],[`KEJOHANAN BOLA SEPAK ZON`,`#e8157b`,`#fff6d8`],[`SMK KAMPUNG DATO HARIMAU`,`#24407e`,`#fff`],[`ANA MUSLIM`,`#fff8ea`,`#e8157b`],[`BARBARIAN FC`,`#8d2338`,`#fff`]],n=r4(4096,128,(e,n,r)=>{let i=t.length,a=n/i;t.forEach(([t,n,i],o)=>{e.fillStyle=n,e.fillRect(o*a,0,a,r),e.fillStyle=`rgba(0,0,0,.10)`;for(let t=0;t<7;t++)e.beginPath(),e.moveTo(o*a+a-30-t*24,0),e.lineTo(o*a+a-18-t*24,0),e.lineTo(o*a+a-58-t*24,r),e.lineTo(o*a+a-70-t*24,r),e.fill();e.fillStyle=i,e.font=`92px "Bangers"`,e.textAlign=`center`,e.fillText(t,(o+.5)*a,98,a-40)}),e.strokeStyle=T2,e.lineWidth=9,e.strokeRect(0,4,n,r-8);for(let t=0;t<=i;t++)e.beginPath(),e.moveTo(t*a,0),e.lineTo(t*a,r),e.stroke()});n.wrapS=be;let r=e=>{let t=n.clone();return t.repeat.set(e,1),t.needsUpdate=!0,new yl({map:t})},i=new uu(new dm(112,1.25),r(2.5));i.position.set(0,.62,-h.W-4.2),e.add(i);for(let t of[-1,1]){let n=new uu(new dm(72,1.25),r(1.6));n.position.set(t*(h.L+6),.62,0),n.rotation.y=-t*Math.PI/2,e.add(n)}let a=[],o=sf;for(let e=0;e<5;e++)a.push(new o(84,.75*(e+1),1.5).translate(0,.375*(e+1),-h.W-8.4-e*1.5));let s=C2(a);e.add(new uu(s,t4({color:`#cbb79a`})),new uu(s,n4(2)));let c=C2([new o(200,2.6,.6).translate(0,1.3,-h.W-17),new o(.6,2.6,110).translate(-68,1.3,0),new o(.6,2.6,110).translate(68,1.3,0)]);e.add(new uu(c,t4({color:`#b9a98c`})),new uu(c,n4(3)));let l=new cf(.27,.42,1,6).translate(0,.5,0),u=new mm(.25,6,5).translate(0,1.16,0),d=new mm(.275,6,4,0,7,0,1.75).translate(0,1.2,-.03),f=new mm(.31,6,5).scale(1,1.16,1).translate(0,1.13,-.07),p=[];for(let e=0;e<330;e++){let t=e%5;p.push({x:a4(-40,40),y:.75*(t+1),z:-h.W-8.3-t*1.5,ph:a4(6),hijab:a4()<.4,home:a4()<.64})}let m=(t,n,r,i=()=>!0)=>{let a=p.filter(i),o=new cd(t,n,a.length),s=new aa;return o.frustumCulled=!1,a.forEach((e,t)=>{o.setMatrixAt(t,s.makeTranslation(e.x,e.y,e.z)),r&&o.setColorAt(t,new U(r(e,t)))}),o.instanceMatrix.setUsage(vr),o.userData.mine=a,e.add(o),o},g=e=>e[Math.floor(a4(e.length))],_=t4({color:`#fff`}),v=n4(1.8),y=[`#fbc6b4`,`#e9ab8c`,`#b3745c`,`#d9977f`],b=[m(l,_,e=>e.home?g([`#fdb913`,`#fdb913`,`#1fb2c4`,`#fff4e0`]):g([`#c04a63`,`#8d2338`,`#fff4e0`])),m(f,_,()=>g([`#fff`,`#f4a6b8`,`#1fa9ad`,`#7b5fb5`,`#fff`]),e=>e.hijab),m(new mm(.21,6,4).translate(0,1.15,.11),_,()=>g(y),e=>e.hijab),m(u,_,()=>g(y),e=>!e.hijab),m(d,_,()=>g([`#1c181d`,`#1c181d`,`#4a2b22`,`#6d4a3c`]),e=>!e.hijab),m(l,v),m(f,v,null,e=>e.hijab),m(d,v,null,e=>!e.hijab)];return(e,t)=>{for(let n of p)n.h=n.y-.1+Math.abs(Math.sin(e*(2+t*5)+n.ph))*(.03+t*.45);for(let e of b){let t=e.instanceMatrix.array,n=e.userData.mine;for(let e=0;e<n.length;e++)t[e*16+13]=n[e].h;e.instanceMatrix.needsUpdate=!0}}}(e),i=[],a=[];for(let e of[-h.L,h.L])for(let t of[-h.W,h.W])i.push(new uf(.03,.03,1.5,6).translate(e,.75,t)),a.push(new dm(.5,.34).translate(e+(e<0?.25:-.25),1.32,t));e.add(new uu(C2(i),new yl({color:T2})),new uu(C2(a),new yl({color:`#e8157b`,side:2})));let o=0;return r(0,0),{hitNet(e,t,r){let i=n.find(t=>Math.sign(e)===t.s);i.hit={y:t,z:r,t:0}},update(e,t,i){(o+=t)>.05&&(o=0,r(e,i));for(let e of n)if(e.hit){e.hit.t+=t;let n=e.net.geometry.attributes.position,r=e.net.geometry.userData.base,i=1.1*Math.exp(-2.6*e.hit.t)*Math.cos(e.hit.t*11);for(let t=0;t<n.count;t++){let a=r[t*3+2]-e.hit.z,o=r[t*3+1]-e.hit.y,s=Math.min(1,(Math.abs(r[t*3])-h.L)/1.2);n.setX(t,r[t*3]+e.s*i*s*Math.exp(-(a*a+o*o)*.55))}n.needsUpdate=!0,e.hit.t>2&&(e.hit=null)}}}}(this.scene,t),this.t=0,this.excite=.1,this.chars=[],this.look=new V,this.pos=new V(0,14,40),this.shake=0,this.mode=`match`,this.focus=null,i.debug.checkShaderErrors=!1,this.makeBall(),this.makeMarkers(),this.makeBlobs(!t),this.resize(),le(()=>this.resize())}resize(){let{w:e,h:t}=ae;this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}makeBall(){let e=r4(512,256,(e,t,n)=>{e.fillStyle=`#fdfaff`,e.fillRect(0,0,t,n);let r=(1+Math.sqrt(5))/2,i=[];for(let e of[-1,1])for(let t of[-1,1])i.push([0,e,t*r],[e,t*r,0],[t*r,0,e]);let a=i.map(e=>new V(...e).normalize()),o=e.getImageData(0,0,t,n),s=new V;for(let e=0;e<n;e++)for(let r=0;r<t;r++){let i=e/n*Math.PI,c=r/t*Math.PI*2;s.set(-Math.cos(c)*Math.sin(i),Math.cos(i),Math.sin(c)*Math.sin(i));let l=-1,u=-1;a.forEach((e,t)=>{let n=e.dot(s);n>l?(u=l,l=n):n>u&&(u=n)});let d=l-u<.022;if(l>.935||d){let n=(e*t+r)*4,i=l>.935?24:50;o.data[n]=i,o.data[n+1]=i-4,o.data[n+2]=i+4}}e.putImageData(o,0,0)}),t=new mm(.21,20,14),n=new co;this.ballMesh=new uu(t,t4({map:e})),this.ballMesh.castShadow=!0,n.add(this.ballMesh,new uu(t,n4(1.15))),this.ball=n,this.scene.add(n),this.trailN=14;let r=new mc;r.setAttribute(`position`,new ws(new Float32Array(this.trailN*6),3)),r.setAttribute(`color`,new ws(new Float32Array(this.trailN*8),4));let i=[];for(let e=0;e<this.trailN-1;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}r.setIndex(i),this.trail=new uu(r,new yl({vertexColors:!0,transparent:!0,side:2,depthWrite:!1})),this.trail.frustumCulled=!1,this.scene.add(this.trail),this.hist=[]}makeMarkers(){let e=(e,t)=>{let n=new uu(new fm(t*.78,t,28).rotateX(-Math.PI/2),new yl({color:e,transparent:!0,depthWrite:!1}));return n.renderOrder=-4,n.visible=!1,this.scene.add(n),n};this.ringInk=e(T2,.98),this.ring=e(`#ff2f8e`,.9),this.passRing=e(`#ffffff`,.75);let t=new pm(new sp([new B(-.3,.42),new B(.3,.42),new B(0,0)]));this.arrow=new co;let n=new uu(t,new yl({color:T2,depthTest:!1})),r=new uu(t,new yl({color:`#ff2f8e`,depthTest:!1}));n.scale.setScalar(1.5),n.position.y=-.12,n.renderOrder=20,r.renderOrder=21,this.arrow.add(n,r),this.arrow.visible=!1,this.scene.add(this.arrow);let i=r4(256,256,e=>{e.translate(128,128);let t=(t,n,r)=>{e.fillStyle=r,e.beginPath();for(let r=0;r<20;r++){let i=r/20*Math.PI*2,a=r%2?n:t*(r%4?.8:1);e.lineTo(Math.cos(i)*a,Math.sin(i)*a)}e.fill()};t(124,62,T2),t(110,56,`#ffe27a`),t(62,32,`#fffdf0`)});this.bursts=Array.from({length:6},()=>{let e=new fl(new Tc({map:i,transparent:!0,depthTest:!1}));return e.visible=!1,e.renderOrder=15,this.scene.add(e),{s:e,t:1}});let a=r4(128,128,e=>{e.fillStyle=`#fffbe9`,e.strokeStyle=T2,e.lineWidth=7;for(let t of[0,1])for(let[n,r,i]of[[44,74,26],[70,52,30],[92,78,22],[66,84,24]])e.beginPath(),e.arc(n,r,i-t*4,0,7),t?e.fill():e.stroke()});this.puffs=Array.from({length:16},()=>{let e=new fl(new Tc({map:a,transparent:!0,depthWrite:!1}));return e.visible=!1,this.scene.add(e),{s:e,t:1,vx:0,vz:0}})}makeBlobs(e){let t=r4(64,64,e=>{let t=e.createRadialGradient(32,32,6,32,32,31);t.addColorStop(0,`rgba(15,74,58,.62)`),t.addColorStop(.6,`rgba(15,74,58,.5)`),t.addColorStop(1,`rgba(15,74,58,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)});this.blobs=new cd(new dm(1,1).rotateX(-Math.PI/2),new yl({map:t,transparent:!0,depthWrite:!1}),23),this.blobs.instanceMatrix.setUsage(vr),this.blobs.frustumCulled=!1,this.blobs.renderOrder=-6,this.blobs.visible=e,this.scene.add(this.blobs)}updateBlobs(e){if(!this.blobs.visible)return;let t=this.blobs.instanceMatrix.array,n=(e,n,r,i,a)=>{let o=e*16;t.fill(0,o,o+16),t[o]=i,t[o+5]=1,t[o+8]=-a*.35,t[o+10]=a,t[o+12]=n,t[o+14]=r,t[o+15]=1};e.players.forEach((e,t)=>{let r=e.act===`slide`||e.act===`fall`||e.act===`dive`?1.7:1;n(t,e.ix+.22+e.iy*.4,e.iz-.28-e.iy*.5,1.05*r,1.15)});let r=this.ball.position,i=Math.max(0,r.y-.25),a=Math.max(.35,1-i*.1);n(22,r.x+i*.42,r.z-i*.55,.58*a,.5*a),this.blobs.instanceMatrix.needsUpdate=!0}shoot(e,t=760){let n=this.cam,r=n.fov,i=n.layers.mask;e(n),n.updateProjectionMatrix(),this.r.render(this.scene,n);let a=this.r.domElement,o=document.createElement(`canvas`),s=Math.min(1,t/a.width);return o.width=a.width*s,o.height=a.height*s,o.getContext(`2d`).drawImage(a,0,0,o.width,o.height),n.fov=r,n.layers.mask=i,n.updateProjectionMatrix(),o.toDataURL(`image/webp`,.82)}hideAll(){for(let e of this.squads.values())for(let t of e.list)t&&(t.c.root.visible=!1);for(let e of[this.trail,this.ring,this.ringInk,this.arrow,this.passRing,this.blobs])e.visible=!1;for(let e of[...this.bursts,...this.puffs])e.s.visible=!1}pitchShots(){return this.hideAll(),E2.value=.02,this.ball.position.set(0,.25,0),this.sun.position.set(-13,25,25),this.sun.target.position.set(0,0,0),this.stadium.update(this.t,0,.6),[this.shoot(e=>{e.fov=40,e.position.set(-12,4.5,-10),e.lookAt(4,4.2,-40)}),this.shoot(e=>{e.fov=24,e.position.set(1.1,.8,3.4),e.lookAt(.1,.42,0)},480)]}portraits(e){let t=this.squads.get(e.key||e.id);if(!t||t.list.length<11||t.list.includes(void 0))return null;if(t.pics)return t.pics;this.hideAll(),this.ball.visible=!1;let n=this.r,r=n.domElement,i=n.getPixelRatio(),a=r.width/i,o=r.height/i,s=Math.floor(Math.min(a/4,o/3)),c=this.scene.background,l=this.scene.fog,u=n.shadowMap.autoUpdate,d=this.pcam||=new sg(9.2,1,.5,40),f=new U(e.color).lerp(new U(`#fff`),.35),p=[];for(let e of this.scene.children)!e.isLight&&e.visible&&(p.push(e),e.visible=!1);this.scene.background=f,this.scene.fog=null,n.shadowMap.autoUpdate=!1,E2.value=.005,this.sun.position.set(-5,9,12),this.sun.target.position.set(0,0,0),n.setScissorTest(!0),t.list.forEach(({c:t,a:r},i)=>{let a=i%4*s,c=o-(Math.floor(i/4)+1)*s,l=1.95*(e.players[i].look.h||1);t.root.visible=!0,t.detail(!0),t.root.position.set(0,0,0),t.root.rotation.y=i%2?.22:-.22,x3(r,t,{speed:0,act:`folded`,at:0,ad:0,time:1},1),d.position.set(0,l+.06,4.6),d.lookAt(0,l+.01,0),n.setViewport(a,c,s,s),n.setScissor(a,c,s,s),n.render(this.scene,d),t.root.visible=!1}),n.setScissorTest(!1),n.setViewport(0,0,a,o),this.scene.background=c,this.scene.fog=l,n.shadowMap.autoUpdate=u;for(let e of p)e.visible=!0;this.ball.visible=!0;let m=s*i,h=document.createElement(`canvas`),g=h.getContext(`2d`),_=h.width=h.height=Math.min(200,Math.round(m));return t.pics=t.list.map((e,t)=>(g.drawImage(r,t%4*m,Math.floor(t/4)*m,m,m,0,0,_,_),h.toDataURL(`image/webp`,.85)))}teamShot(e){let t=this.squads.get(e.key||e.id);if(!t||t.list.includes(void 0))return null;if(t.shot)return t.shot;this.hideAll();let n=[0,-.62,.62,-1.2,1.2],r=[.5,.15,.15,-.3,-.3];return[7,9,2,8,0].forEach((e,i)=>{let{c:a,a:o}=t.list[e];a.root.visible=!0,a.detail(!0),a.root.position.set(n[i],0,6+r[i]),a.root.rotation.y=-n[i]*.25,x3(o,a,{speed:0,act:i?`folded`:`fist`,at:0,ad:0,time:1},1)}),this.ball.position.set(0,-5,0),E2.value=.0085,this.sun.position.set(-8,14,22),this.sun.target.position.set(0,0,6),t.shot=this.shoot(e=>{e.fov=24,e.position.set(0,1.15,12.4),e.lookAt(0,1.45,6)})}warm(){this.warmed=!0;let e=[];this.scene.traverse(t=>{t.visible||=(e.push(t),!0)});let t=[];this.scene.traverse(e=>{e.frustumCulled&&=(t.push(e),!1)});for(let e of[!0,!1]){for(let{c:t}of this.chars)t.detail(e);this.r.render(this.scene,this.cam)}for(let t of e)t.visible=!1;for(let e of t)e.frustumCulled=!0}burst(e,t,n,r=1.6){let i=this.bursts.find(e=>e.t>=1)||this.bursts[0];i.t=0,i.size=r,i.s.position.set(e,t,n),i.s.material.rotation=Math.random()*6}puff(e,t,n=3){for(let r=0;r<n;r++){let n=this.puffs.find(e=>e.t>=1);if(!n)return;n.t=0,n.s.position.set(e+(Math.random()-.5)*.6,.15,t+(Math.random()-.5)*.4),n.vx=(Math.random()-.5)*2,n.vz=(Math.random()-.5)*1.4}}loadTeams(e){this.teams=e,this.warmed=!1,this.sq=e.map(e=>{let t=e.key||e.id,n=this.squads.get(t)||{T:e,list:Array(11).fill(void 0)};return this.squads.delete(t),this.squads.set(t,n),n});for(let[e,t]of this.squads){if(this.squads.size<=4)break;if(!this.sq.includes(t)){for(let e of t.list)e&&(this.scene.remove(e.c.root),e.c.dispose());this.squads.delete(e)}}this.link()}link(){for(let e of this.squads.values())for(let t of e.list)t&&(t.c.root.visible=!1);this.chars=this.sq.flatMap((e,t)=>e.list.map((e,n)=>(e&&(e.team=t),e))),this.ready=!this.chars.includes(void 0)}pump(e=8){if(this.ready)return!0;let t=performance.now(),n=[9,7,2,0,8,5,1,3,4,6,10];for(let r of this.sq)for(let i of n)if(!r.list[i]){let n=c3(r.T.players[i],i===0?r.T.gkKit:r.T.kit,this.texScale);if(n.root.visible=!1,this.scene.add(n.root),this.r.initTexture(n.map),r.list[i]={c:n,a:g3(),i},performance.now()-t>e)return this.link(),this.ready}return this.link(),this.ready}setMode(e,t){this.mode=e,this.modeData=t,this.modeT=0,this.cut=!0}showcase(e,t){this.t+=t,this.modeT=(this.modeT||0)+t;let n=this.teams[e].id===`tiger`?[9,7,2,0,8]:[9,7,2,0,5],r=[`fist`,`folded`,`pose`,`folded`,`pose`],i=[-.8,0,.8,1.56,-1.56],a=[.1,.4,.1,-.3,-.3];for(let o of this.chars){if(!o)continue;let s=o.team===e?n.indexOf(o.i):-1;o.c.root.visible=s>=0,s<0||(o.c.detail(!0),o.c.root.position.set(i[s],0,6+a[s]),o.c.root.rotation.y=-i[s]*.1,x3(o.a,o.c,{speed:0,act:r[s],at:0,ad:0,time:this.t},t))}this.blobs.visible=!1,this.ball.position.set(.5,.21,6.9),this.ballMesh.rotation.y=this.t*.3,this.trail.visible=this.ring.visible=this.ringInk.visible=this.arrow.visible=this.passRing.visible=!1;let o=y(1.78/this.cam.aspect,1,1.5),s=ae.h<430,c=Math.sin(this.t*.25)*.06;this.cam.fov=26,this.cam.updateProjectionMatrix(),this.cam.position.set(Math.sin(c)*11,1.5,6+(s?11:10.4)*o),this.cam.lookAt(0,s?.72:.82,6),E2.value=.0085,this.sun.position.set(-8,14,22),this.sun.target.position.set(0,0,6),this.stadium.update(this.t,t,.1),this.r.render(this.scene,this.cam)}render(e,t,n=!0,r=1){this.t+=t,this.modeT=(this.modeT||0)+t;let i=e.ball,a=this.I.ball;a.x=b(i.lx,i.x,r),a.y=b(i.ly,i.y,r),a.z=b(i.lz,i.z,r),this.blobs.visible=!this.sun.castShadow;let o=e.freeze>0?t*.12:t;e.players.forEach((t,n)=>{let s=this.chars[n],c=s.c.root;c.visible=!0,s.c.detail((t.x-this.pos.x)**2+(t.z-this.pos.z)**2<169),t.ix=b(t.lx,t.x,r),t.iy=b(t.ly||0,t.y||0,r),t.iz=b(t.lz,t.z,r);let l=t.lf+S(t.lf,t.face)*r,u=Math.cos(l),d=Math.sin(l);c.position.set(t.ix,t.iy,t.iz),c.rotation.y=Math.PI/2-l;let f=x(t.vx,t.vz),p=c.scale.x,m=a.x-t.ix,h=a.z-t.iz,g=0;if(f>.8){for(let n of e.players)if(n.team!==t.team){let e=n.x-t.x,r=n.z-t.z;if(x(e,r)<1.05){g=e*d-r*u>0?1:-1;break}}}x3(s.a,s.c,{speed:t.act===`slide`||t.act===`dive`?0:f,fwd:t.vx*u+t.vz*d,left:t.vx*d-t.vz*u,ph:b(t.lst,t.stride,r),bz:(m*u+h*d)/p,bx:(m*d-h*u)/p,by:a.y/p-.15,near:g,alert:e.phase===`play`&&i.owner!==t&&!t.act,own:i.owner===t&&!i.held&&i.tight&&e.phase===`play`,px:t.ix,pz:t.iz,cs:u,sn:d,turn:x(t.wx,t.wz)>1?-S(l,Math.atan2(t.wz,t.wx)):0,look:S(l,Math.atan2(a.z-t.iz,a.x-t.ix))*-1*(t.sprint&&i.owner!==t?.45:.8),af:t.ax*u+t.az*d,al:t.ax*d-t.az*u,wp:t.wind?1-t.wind.t/t.wind.dur:0,act:t.act,at:t.at,ad:t.ad,kf:t.kf,left_:t.wind?t.wind.t:0,side:t.act===`dive`?-t.adz*Math.sign(u||1):0,hold:i.owner===t&&i.held,time:this.t,stun:t.stun,wind:!!t.wind,ready:t.role===`GK`&&i.owner!==t&&!i.held},o),t.act===`slide`&&t.at<.5&&Math.random()<.35&&this.puff(t.x,t.z,1)});let s=this.ball.position,c=s.x,l=s.z;s.set(a.x,a.y+.04,a.z);let u=s.x-c,d=s.z-l,f=x(u,d);if(f>.001&&f<3&&this.ballMesh.rotateOnWorldAxis(new V(d/f,0,-u/f),f/.21),e.phase===`restart`&&e.restart.type===`throwin`&&e.restart.arrived){let t=e.restart.taker;s.set(t.ix+Math.cos(t.face)*-.08,2.12,t.iz+Math.sin(t.face)*-.08)}this.updateTrail(e,t),this.updateBlobs(e);let p=n?e.ctrl:null,m=!!p&&e.phase!==`dead`;if(this.ring.visible=this.ringInk.visible=this.arrow.visible=m,m&&[`penalty`,`freekick`].includes(e.restart?.type)&&(this.arrow.visible=!1),m){let e=1+Math.sin(this.t*7)*.06;for(let t of[this.ring,this.ringInk])t.position.set(p.ix,0,p.iz),t.scale.setScalar(e);this.arrow.position.set(p.ix,2.72+p.iy+Math.sin(this.t*5)*.07,p.iz),this.arrow.quaternion.copy(this.cam.quaternion)}let h=i.passTo;this.passRing.visible=!!h&&h!==p&&e.phase===`play`,h&&this.passRing.position.set(h.ix,0,h.iz);for(let e of this.bursts)e.t+=t*3.4,e.s.visible=e.t<1,e.t<1&&e.s.scale.setScalar(e.size*(.5+Math.sqrt(e.t)*.9));for(let e of this.puffs)e.t+=t*1.8,e.s.visible=e.t<1,e.t<1&&(e.s.position.x+=e.vx*t,e.s.position.z+=e.vz*t,e.s.position.y+=t*.5,e.s.scale.setScalar(.35+e.t*.7),e.s.material.opacity=1-e.t);this.camera(e,t);let g=y((Math.abs(i.x)-25)/22,0,1);this.excite=S3(this.excite,e.scored?1:.08+g*.3,3,t),this.stadium.update(this.t,t,this.excite),this.sun.position.set(this.look.x-13,25,this.look.z+25),this.sun.target.position.set(this.look.x,0,this.look.z),this.r.render(this.scene,this.cam)}updateTrail(e,t){let n=e.ball,r=x(n.vx,n.vz),i=this.hist;t>0&&(i.unshift([this.ball.position.x,this.ball.position.y,this.ball.position.z]),i.length>this.trailN&&(i.length=this.trailN));let a=!n.owner&&r>13&&e.phase!==`restart`;if(this.trail.visible=a&&i.length>2,!this.trail.visible){(n.owner||e.phase===`restart`)&&(i.length=0);return}let o=this.trail.geometry.attributes.position,s=this.trail.geometry.attributes.color,c=n.shot?.sup,l=c?new U(this.teams[n.shot.by.team].color).toArray():[1,1,.95];for(let e=0;e<this.trailN;e++){let t=i[Math.min(e,i.length-1)],n=(c?.34:.17)*(1-e/this.trailN);o.setXYZ(e*2,t[0],t[1]+n,t[2]),o.setXYZ(e*2+1,t[0],Math.max(.02,t[1]-n),t[2]);let r=(c?.95:.7)*(1-e/this.trailN);s.setXYZW(e*2,...l,r),s.setXYZW(e*2+1,...l,r)}o.needsUpdate=s.needsUpdate=!0}camera(e,t){let n=this.I.ball,r=this.look,i=e.phase===`restart`&&!e.restart.arrived;this.lead=S3(this.lead,y(e.ball.vx*.32,-5.5,5.5),e.ball.owner?1.5:2.4,t);let a=y(1.78/this.cam.aspect,.96,1.6),o,s=.6,c,l,u,d,f=3.4,p=30,m=e.restart;if(this.mode===`intro`){let e=-.9+this.modeT*.22;c=o=0,s=2,l=Math.sin(e)*44,d=Math.cos(e)*44,u=10-this.modeT*.8,p=36}else if(e.scored&&e.phase===`dead`&&e.deadT<4.3){let t=e.goals[e.goals.length-1].p,n=Math.sign(t.x)||1;o=t.x+1.5,c=t.z,s=.85,l=t.x+1.5-n*2.4,d=t.z+9*a,u=2.3,p=27,f=e.deadT>4.2?60:5}else if(m?.type===`penalty`||m?.type===`freekick`&&Math.abs(e.goalX(m.team)-m.x)<26){let t=e.goalX(m.team),n=e.dir[m.team],r=x(t-m.x,m.z),i=(t-m.x)/r,p=-m.z/r;o=m.x+i*9,c=m.z+p*9,s=1,l=m.x-i*10*a-p*2.5*n,d=m.z-p*10*a+i*2.5*n,u=4.4,f=6}else if(m?.type===`corner`){let e=Math.sign(m.x);o=e*40,c=m.z*.22,s=.5,l=e*37,d=c+31*a,u=17*a}else{let t=i?0:this.lead;if(o=y((i?m.x:n.x)+t,-h.L+9,h.L-9),c=y(i?m.z:n.z,-h.W+8,h.W-1.5)*.94-.3,m?.type===`throwin`&&m.z>0&&(c=28.5),s=1.5,l=o*.985,d=c+21*a,u=10.6*a,e.freeze>0){let t=e.ball.owner||e.ball.last;o=t.x,c=t.z,l=t.x,d=t.z+9,u=3.4,s=1.1,f=9}}if(this.cut&&(this.cut=!1,this.lead=0,r.v={},this.pos.v={},r.set(o,s,c),this.pos.set(l,u,d),this.cam.fov=p),t>0){let e=1.25/f;C3(r,`x`,o,e,t),C3(r,`y`,s,e,t),C3(r,`z`,c,e,t),C3(this.pos,`x`,l,e,t),C3(this.pos,`y`,u,e,t),C3(this.pos,`z`,d,e,t)}this.cam.fov=S3(this.cam.fov,p,4,t),this.cam.updateProjectionMatrix(),this.shake=Math.max(0,this.shake-t*2.2);let g=this.shake*.35;this.cam.position.set(this.pos.x+(Math.random()-.5)*g,this.pos.y+(Math.random()-.5)*g,this.pos.z),this.cam.lookAt(r),E2.value=y(this.pos.distanceTo(r)*62e-5,.007,.024)}project(e,t,n){let r=new V(e,t,n).project(this.cam);return{x:(r.x+1)/2*ae.w,y:(1-r.y)/2*ae.h,ok:r.z<1}}},T3={KeyW:`up`,ArrowUp:`up`,KeyS:`down`,ArrowDown:`down`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,ShiftLeft:`sprint`,ShiftRight:`sprint`,KeyJ:`pass`,KeyK:`shoot`,KeyL:`through`,KeyI:`lob`,KeyQ:`switch`,KeyE:`power`,Space:`power`},E3={0:`pass`,2:`shoot`,3:`through`,1:`lob`,4:`switch`,5:`sprint`,7:`sprint`,6:`power`},e6=class{constructor(){this.key={},this.touch={},this.tap={},this.stick={x:0,z:0},this.prev={},this.onPause=()=>{},this.active=!1,addEventListener(`keydown`,e=>{if(!this.active)return;if(e.code===`Escape`||e.code===`KeyP`){e.repeat||this.onPause();return}let t=T3[e.code];t&&(this.key[t]=!0,e.repeat||(this.tap[t]=!0),e.preventDefault())}),addEventListener(`keyup`,e=>{let t=T3[e.code];t&&(this.key[t]=!1)}),addEventListener(`blur`,()=>{this.key={}})}reset(){this.key={},this.tap={},this.prev={},this.dropTouches()}dropTouches(){this.touch={},this.stick={x:0,z:0},this.letGo?.()}bindTouch(e,t){this.unbind?.abort();let n=this.unbind=new AbortController,r=(e,t,r,i={})=>e.addEventListener(t,r,{signal:n.signal,...i}),i=e.querySelector(`.stick-zone`),a=e.querySelector(`.pad-zone`),o=e.querySelector(`.stick`),s=e.querySelector(`.nub`),c=[...e.querySelectorAll(`[data-act]`)],l=null,u=!1,d=new Map,f=()=>{let e=u||[...d.values()].some(e=>e.b.dataset.act===`sprint`);this.touch.sprint=e,c.find(e=>e.dataset.act===`sprint`)?.classList.toggle(`on`,e)},p=e=>{let n=t(e.clientX,e.clientY),r=n.x-l.x,i=n.y-l.y,a=Math.hypot(r,i);a>46&&(l.x+=r*(1-46/a),l.y+=i*(1-46/a),r*=46/a,i*=46/a,a=46),o.style.left=l.x+`px`,o.style.top=l.y+`px`,s.style.transform=`translate(${r}px,${i}px)`,this.stick=a<7?{x:0,z:0}:{x:r/46,z:i/46}},m=e=>{let n=t(e.clientX,e.clientY);l={id:e.pointerId,x:n.x,y:n.y},o.classList.add(`on`),p(e)},h=()=>{l=null,u=!1,this.stick={x:0,z:0},s.style.transform=o.style.left=o.style.top=``,o.classList.remove(`on`),f()},g=(e,t)=>{let n=null,r=t;for(let t of c){let i=t.getBoundingClientRect();if(!i.width)continue;let a=Math.hypot(e.clientX-i.left-i.width/2,e.clientY-i.top-i.height/2)-i.width/2;a<r&&(r=a,n=t)}return n},_=(e,t,n)=>{let r=t.dataset.act;d.set(e,{b:t,t:n,was:u}),t.classList.add(`down`),r===`sprint`?f():this.touch[r]=this.tap[r]=!0},v=(e,t)=>{let n=d.get(e);if(!n||(d.delete(e),[...d.values()].some(e=>e.b===n.b)))return;n.b.classList.remove(`down`);let r=n.b.dataset.act;r===`sprint`?(u=!n.was&&!!l&&t-n.t<280,f()):this.touch[r]=!1};this.letGo=()=>{for(let e of d.values())e.b.classList.remove(`down`);d.clear(),l&&h(),u=!1,f()};let y=e=>{l?.id===e.pointerId&&h(),v(e.pointerId,e.timeStamp)};r(i,`pointerdown`,e=>{l||m(e)}),r(a,`pointerdown`,e=>{let t=g(e,34);t&&_(e.pointerId,t,e.timeStamp)}),r(window,`pointermove`,e=>{if(l?.id===e.pointerId)return p(e);let t=d.get(e.pointerId);if(t){if(t.b.dataset.act===`sprint`){let n=g(e,0);n&&n!==t.b&&(v(e.pointerId,e.timeStamp),l&&(u=!0,f()),_(e.pointerId,n,e.timeStamp))}}else!l&&this.active&&e.buttons&&e.target===i&&m(e)}),r(window,`pointerup`,y),r(window,`pointercancel`,y);let b=e=>{e.touches.length||this.letGo()};r(window,`touchend`,b),r(window,`touchcancel`,b);for(let e of[i,a])r(e,`touchstart`,e=>{e.cancelable&&e.preventDefault()},{passive:!1}),r(e,`contextmenu`,e=>e.preventDefault())}read(){let e={...this.key};for(let t in this.touch)e[t]=e[t]||this.touch[t];for(let t in this.tap)e[t]=!0;this.tap={};let t=+!!e.right-!!e.left,n=+!!e.down-!!e.up;(this.stick.x||this.stick.z)&&(t=this.stick.x,n=this.stick.z);let r=[...navigator.getGamepads?.()||[]].find(Boolean),i=!1;if(r){for(let t in E3)r.buttons[t]?.pressed&&(e[E3[t]]=!0);let[a,o]=r.axes;Math.hypot(a,o)>.22&&(t=a,n=o),r.buttons[12]?.pressed&&(n=-1),r.buttons[13]?.pressed&&(n=1),r.buttons[14]?.pressed&&(t=-1),r.buttons[15]?.pressed&&(t=1),i=r.buttons[9]?.pressed}i&&!this.prev.start&&this.onPause(),e.start=i;let a=Math.hypot(t,n);a>1&&(t/=a,n/=a);let o=this.prev,s=t=>!!e[t]&&!o[t],c={mx:t,mz:n,sprint:!!e.sprint,pass:s(`pass`),passHeld:!!e.pass,through:s(`through`),lob:s(`lob`),switch:s(`switch`),power:s(`power`),press:!!e.pass,shootDown:s(`shoot`),shootHeld:!!e.shoot,shootUp:!e.shoot&&!!o.shoot};return this.prev=e,c}},t6={play:[`MAIN SEKARANG`,`PLAY NOW`],how:[`CARA MAIN`,`HOW TO PLAY`],sound:[`BUNYI`,`SOUND`],s_sfx:[`KESAN BUNYI`,`EFFECTS`],s_crowd:[`PENYOKONG`,`CROWD`],s_music:[`MUZIK`,`MUSIC`],s_voice:[`PENGULAS`,`COMMENTATOR`],on:[`HIDUP`,`ON`],off:[`MATI`,`OFF`],lang:[`BAHASA: BM`,`LANGUAGE: EN`],close:[`TUTUP`,`CLOSE`],sub:[`Kejohanan Bola Sepak Peringkat Zon`,`Zone Football Championship`],choose:[`PILIH PASUKAN`,`CHOOSE YOUR TEAM`],level:[`TAHAP`,`LEVEL`],easy:[`MUDAH`,`EASY`],normal:[`BIASA`,`NORMAL`],hard:[`HANDAL`,`HARD`],half:[`SEPARUH MASA`,`HALF LENGTH`],min:[`MIN`,`MIN`],against:[`LAWAN`,`AGAINST`],prev:[`Lawan sebelumnya`,`Previous opponent`],next:[`Lawan seterusnya`,`Next opponent`],v_ok:[`Pengulas bercakap dalam Bahasa Melayu.`,`The commentator speaks English.`],v_near:[`Peranti ini tiada suara Melayu, jadi suara Indonesia digunakan. Untuk suara Melayu: cuba Microsoft Edge, atau pasang suara Melayu dalam tetapan pertuturan telefon atau Windows.`,`Using a related voice.`],v_none:[`Peranti ini tiada suara Melayu, jadi ulasan dipaparkan sebagai teks sahaja. Cuba Microsoft Edge, atau pasang suara Melayu dalam tetapan pertuturan telefon atau Windows.`,`This device has no English voice, so commentary is shown as text only.`],tactics:[`TAKTIK`,`TACTICS`],done:[`SIAP`,`DONE`],reset:[`ASAL`,`RESET`],swap:[`Ketik dua pemain untuk tukar tempat.`,`Tap two players to swap them.`],swap2:[`Tukar {p} dengan siapa?`,`Swap {p} with whom?`],form:[`Formasi`,`Formation`],ment:[`Mentaliti`,`Mentality`],pressing:[`Tekanan`,`Pressing`],style:[`Gaya`,`Style`],width:[`Lebar`,`Width`],backs:[`Bek sisi`,`Full-backs`],"ment_-1":[`BERTAHAN`,`DEFEND`],ment_0:[`SEIMBANG`,`BALANCED`],ment_1:[`MENYERANG`,`ATTACK`],press_0:[`RENDAH`,`LOW`],press_1:[`SEDERHANA`,`MEDIUM`],press_2:[`TINGGI`,`HIGH`],width_0:[`SEMPIT`,`NARROW`],width_1:[`BIASA`,`NORMAL`],width_2:[`LUAS`,`WIDE`],backs_0:[`KEKAL`,`STAY`],backs_1:[`BIASA`,`NORMAL`],backs_2:[`NAIK`,`OVERLAP`],style_balanced:[`CAMPUR`,`MIXED`],style_short:[`PENDEK`,`SHORT`],style_direct:[`TERUS`,`DIRECT`],style_wing:[`SAYAP`,`WINGS`],style_counter:[`BALAS`,`COUNTER`],d_form:[`Susunan pemain di padang.`,`How the players line up.`],"d_ment_-1":[`Barisan duduk dalam, kurang risiko.`,`The team sits deep and takes fewer risks.`],d_ment_0:[`Menyerang dan bertahan sama rata.`,`Equal weight on attack and defence.`],d_ment_1:[`Barisan naik, lebih banyak larian, tapi ruang di belakang.`,`The team pushes up with more runs, but leaves space behind.`],d_press_0:[`Tunggu dalam bentuk sampai lawan melepasi tengah padang. Jimat tenaga.`,`Hold the shape until they cross halfway. Saves stamina.`],d_press_1:[`Seorang menekan, yang kedua membantu berhampiran gol sendiri.`,`One player presses, a second helps near your own goal.`],d_press_2:[`Dua pemain memburu bola di separuh lawan. Cepat penat!`,`Two players hunt the ball in their half. Tiring!`],d_style_balanced:[`Pemain pilih sendiri hantaran terbaik.`,`Players pick the best pass themselves.`],d_style_short:[`Hantaran pendek dan sabar.`,`Short, patient passing.`],d_style_direct:[`Bola jauh ke depan secepat mungkin.`,`Long balls forward, as early as possible.`],d_style_wing:[`Bola ke sayap, kemudian hantaran lintang.`,`Out to the wings, then crosses.`],d_style_counter:[`Rampas bola, terus pecut ke depan.`,`Win the ball, then sprint forward at once.`],d_width_0:[`Pemain rapat, senang hantar pendek.`,`Players stay close, easy short passes.`],d_width_1:[`Lebar biasa.`,`Normal width.`],d_width_2:[`Regangkan lawan sampai ke tepi padang.`,`Stretch them out to the touchlines.`],d_backs_0:[`Bek sisi kekal di belakang.`,`Full-backs stay at home.`],d_backs_1:[`Bek sisi naik bila perlu.`,`Full-backs go up when needed.`],d_backs_2:[`Bek sisi bertindih di sayap. Kuat menyerang, berisiko.`,`Full-backs overlap on the wing. Strong in attack, risky.`],m_chase:[`MENYERANG HABIS-HABISAN!`,`ALL-OUT ATTACK!`],m_hold:[`BERTAHAN RAPAT!`,`SITTING DEEP!`],m_base:[`KEMBALI KE PELAN ASAL`,`BACK TO THE PLAN`],p_where:[`Kejohanan Bola Sepak Peringkat Zon...`,`Zone Football Championship...`],p_crowd:[`Stadium penuh sesak!`,`The stadium is packed!`],p_vs:[`{a} lawan {b}!`,`{a} against {b}!`],p_blow:[`Dan perlawanan bermula!`,`And the match begins!`],p_skip:[`KETIK UNTUK MULA`,`TAP TO START`],ready:[`SEDIA!`,`READY!`],back:[`KEMBALI`,`BACK`],atk:[`SERANGAN`,`ATTACK`],mid:[`TENGAH`,`MIDFIELD`],def:[`PERTAHANAN`,`DEFENCE`],stars:[`PEMAIN BINTANG`,`STAR PLAYERS`],pass:[`HANTAR`,`PASS`],shoot:[`SEPAK`,`SHOOT`],through:[`CELAH`,`THROUGH`],lob:[`LAMBUNG`,`LOB`],press:[`TEKAN`,`PRESS`],slide:[`TERJAH`,`SLIDE`],sw:[`TUKAR`,`SWITCH`],sprint:[`PECUT`,`SPRINT`],move:[`GERAK`,`MOVE`],pausek:[`HENTI`,`PAUSE`],attack:[`MENYERANG`,`ATTACKING`],defend:[`BERTAHAN`,`DEFENDING`],hold:[`tahan untuk kuasa`,`hold for power`],fullg:[`bila tolok penuh`,`when gauge is full`],tip:[`Telefon: ibu jari kiri untuk gerak, butang kanan untuk aksi. PECUT: tahan, atau ketik sekali untuk terus memecut. Papan kekunci: T untuk taktik, 1 2 3 untuk bertahan, seimbang, menyerang, F untuk skrin penuh. Gamepad juga disokong.`,`Phone: left thumb moves, buttons on the right act. SPRINT: hold it, or tap once to keep sprinting. Keyboard: T for tactics, 1 2 3 for defend, balanced, attack, F for full screen. Gamepads work too.`],fs:[`SKRIN PENUH`,`FULL SCREEN`],fsoff:[`KELUAR SKRIN PENUH`,`EXIT FULL SCREEN`],fsios:[`Safari di iPhone tidak membenarkan skrin penuh terus. Tekan butang Kongsi, pilih "Tambah ke Skrin Utama", kemudian buka permainan dari ikon itu.`,`Safari on iPhone does not allow full screen directly. Tap Share, choose "Add to Home Screen", then open the game from that icon.`],fsno:[`Pelayar ini tidak membenarkan skrin penuh di sini. Buka pautan permainan terus dalam Chrome atau Safari.`,`This browser does not allow full screen here. Open the game link directly in Chrome or Safari.`],paused:[`REHAT SEKEJAP`,`PAUSED`],resume:[`SAMBUNG`,`RESUME`],restart:[`MULA SEMULA`,`RESTART`],quit:[`MENU UTAMA`,`MAIN MENU`],ht:[`SEPARUH MASA`,`HALF TIME`],ft:[`TAMAT!`,`FULL TIME!`],second:[`SEPARUH KEDUA`,`SECOND HALF`],again:[`MAIN LAGI`,`PLAY AGAIN`],win:[`KITA MENANG!!`,`WE WIN!!`],lose:[`CUBA LAGI!`,`TRY AGAIN!`],draw:[`SERI!`,`DRAW!`],poss:[`Penguasaan bola`,`Possession`],shots:[`Percubaan`,`Shots`],onTarget:[`Tepat sasaran`,`On target`],passOk:[`Hantaran tepat`,`Pass accuracy`],tackles:[`Rampasan`,`Tackles`],saves:[`Selamatan`,`Saves`],corners:[`Sepakan penjuru`,`Corners`],fouls:[`Kekasaran`,`Fouls`],cards:[`Kad kuning`,`Yellow cards`],goal:[`GOOOL!!!`,`GOOOAL!!!`],og:[`gol sendiri`,`own goal`],corner:[`SEPAKAN PENJURU`,`CORNER`],goalkick:[`SEPAKAN GOL`,`GOAL KICK`],throwin:[`BALINGAN MASUK`,`THROW-IN`],freekick:[`SEPAKAN PERCUMA`,`FREE KICK`],penalty:[`PENALTI!`,`PENALTY!`],kickoff:[`SEPAK MULA`,`KICK-OFF`],offside:[`OFSAID!`,`OFFSIDE!`],foul:[`KEKASARAN!`,`FOUL!`],yellow:[`KAD KUNING!`,`YELLOW CARD!`],captain:[`Kapten`,`Captain`],rotate:[`Pusingkan telefon anda!`,`Rotate your phone!`],loading:[`Memanaskan badan...`,`Warming up...`]},n6=0;try{n6=+(localStorage.getItem(`tt-lang`)===`en`)}catch{}var J=(e,t={})=>(t6[e]?.[n6]??e).replace(/\{(\w)\}/g,(e,n)=>t[n]??``),r6=()=>n6?`en`:`ms`,i6=()=>{n6=1-n6,document.documentElement.lang=r6();try{localStorage.setItem(`tt-lang`,r6())}catch{}},a6={kick:[[`Selamat datang ke Kejohanan Bola Sepak Zon! {t} menentang {o}, dan perlawanan bermula!`,`Welcome to the Zone Football Championship! {t} against {o}, and we are under way!`],[`Penyokong sudah tidak sabar! {t} lawan {o}. Wisel dibunyikan!`,`The fans cannot wait! {t} against {o}. There goes the whistle!`]],second:[[`Separuh masa kedua bermula! {s}.`,`The second half begins! {s}.`]],name:[[`{p}.`,`{p}.`],[`{p} dengan bola.`,`{p} on the ball.`],[`Kepada {p}.`,`To {p}.`],[`Dikawal kemas oleh {p}.`,`Nicely controlled by {p}.`]],run:[[`{p} memecut!`,`{p} is flying!`],[`{p} mara ke depan!`,`{p} drives forward!`],[`Laju betul {p} ini!`,`Look at the pace of {p}!`]],danger:[[`Bahaya di sini! {p}!`,`This is dangerous! {p}!`],[`{p} menghampiri kotak penalti!`,`{p} closing in on the box!`],[`Peluang untuk {t}!`,`A chance here for {t}!`]],through:[[`Hantaran celah yang cantik!`,`What a through ball!`],[`Bola ke ruang kosong!`,`Played into space!`]],cross:[[`Hantaran lintang dari {p}!`,`{p} swings it in!`],[`Bola tinggi ke dalam kotak!`,`High ball into the box!`]],shot:[[`{p} rembat!`,`{p} shoots!`],[`{p} mencuba!`,`{p} has a go!`],[`Rembatan {p}!`,`Strike from {p}!`]],goal:[[`Gol! Gol! Gol! {p}! Penyudah yang sungguh hebat!`,`Goal! Goal! Goal! {p}! What a finish!`],[`Goool! {p} menggegarkan stadium! Penyokong {t} menggila!`,`Goal! {p} brings the house down! The {t} fans go wild!`],[`Masuk! {p} tidak silap lagi! Gol untuk {t}!`,`It is in! {p} makes no mistake! Goal for {t}!`]],goalagain:[[`Gol lagi! {p} memang tidak boleh dihalang hari ini!`,`Another one! {p} cannot be stopped today!`]],og:[[`Aduh! Gol sendiri oleh {p}! Malang sungguh!`,`Oh no! An own goal by {p}! So unlucky!`]],score:[[`Kini {s}.`,`It is now {s}.`]],save:[[`Diselamatkan! Hebat, {p}!`,`Saved! Brilliant from {p}!`],[`{p} menepis! Penjaga gol yang luar biasa!`,`{p} pushes it away! What a goalkeeper!`]],hold:[[`Tangkapan kemas {p}.`,`Safe hands from {p}.`],[`Tiada masalah untuk {p}.`,`No trouble for {p}.`]],miss:[[`Nyaris! {p} hampir menjaringkan gol!`,`So close! {p} nearly scored!`],[`Aduh! Tersasar sedikit sahaja!`,`Oh! Just inches away!`]],wide:[[`Tersasar jauh. {p} pasti kecewa.`,`Well wide. {p} will be disappointed.`],[`Bukan percubaan terbaik {p}.`,`Not the best effort from {p}.`]],post:[[`Terkena tiang! Tidak dapat dipercayai!`,`Off the woodwork! Unbelievable!`],[`Tiang gol menyelamatkan mereka!`,`The post saves them!`]],block:[[`Dihalang oleh {p}!`,`Blocked by {p}!`]],slide:[[`Terjahan bersih daripada {p}!`,`Clean tackle by {p}!`],[`Hebat, {p}! Bola dirampas!`,`Superb from {p}! Ball won!`]],steal:[[`Bola dirampas {p}!`,`{p} wins it back!`],[`{p} memintas!`,`{p} steps in!`],[`{t} dapat semula bola.`,`{t} have it back.`]],foul:[[`Pengadil meniup wisel. Kekasaran oleh {p}.`,`The referee blows. Foul by {p}.`],[`{p} terlalu kasar di situ.`,`Too strong from {p} there.`]],card:[[`Kad kuning untuk {p}!`,`Yellow card for {p}!`]],off:[[`Ofsaid! {p} terlalu awal.`,`Offside! {p} went too early.`]],gauge:[[`Kuasa {t} sudah penuh! Bersedia!`,`{t} have full power! Watch out!`]],power:[[`Apa ini? {p} mengeluarkan kuasa istimewa!`,`What is this? {p} unleashes the special power!`]],corner:[[`Sepakan penjuru untuk {t}.`,`Corner for {t}.`]],freekick:[[`Sepakan percuma, kedudukan yang baik.`,`Free kick, in a good position.`]],penalty:[[`Penalti! Penalti untuk {t}! Jantung berdebar!`,`Penalty! Penalty to {t}! Hearts are racing!`]],ht:[[`Tamat separuh masa pertama. {s}.`,`That is half time. {s}.`]],win:[[`Tamat perlawanan! {t} menang! {s}. Perlawanan yang hebat!`,`Full time! {t} win it! {s}. What a match!`]],draw:[[`Tamat perlawanan! Seri, {s}. Kedua-dua pasukan berjuang habis-habisan!`,`Full time! It ends level, {s}. Both teams gave everything!`]],late:[[`Masa hampir tamat! {s}.`,`Time is running out! {s}.`]],chase:[[`Jurulatih {t} mengarahkan semua pemain menyerang!`,`The {t} coach sends everyone forward!`],[`{t} menukar taktik. Mereka perlukan gol!`,`{t} change their tactics. They need a goal!`]],hold2:[[`{t} berundur untuk mempertahankan kelebihan.`,`{t} drop back to protect their lead.`]],level:[[`Masih terikat. Siapa akan mendahului?`,`Still level. Who will take the lead?`],[`Dengar sorakan penyokong itu!`,`Listen to that crowd!`],[`Perlawanan yang sengit di tengah padang.`,`A real battle in midfield.`]],lead:[[`{t} mendahului, {s}.`,`{t} lead, {s}.`],[`{o} perlu bangkit semula sekarang.`,`{o} need a response now.`],[`Dengar sorakan penyokong itu!`,`Listen to that crowd!`]]};Object.keys(a6);var o6=class{constructor(){this.synth=typeof speechSynthesis>`u`?null:speechSynthesis,this.on=!0,this.live=!1,this.until=0,this.pri=0,this.last={},this.onTalk=()=>{};let e=()=>this.pick();e(),this.synth?.addEventListener?.(`voiceschanged`,e)}pick(){let e=this.synth?.getVoices()||[],t=(...t)=>{for(let n of t){let t=e.filter(e=>e.lang.replace(`_`,`-`).toLowerCase().startsWith(n));if(t.length)return t.find(e=>/natural|neural|online|enhanced|premium/i.test(e.name))||t.find(e=>/google/i.test(e.name))||t.find(e=>e.localService)||t[0]}return null};this.none=!e.length,this.ms=t(`ms`,`zsm`,`id`,`jv`,`su`),this.en=t(`en-gb`,`en-au`,`en`),this.onVoice?.()}get voiceState(){let e=r6()===`ms`?this.ms:this.en;return!this.synth||!e?`none`:r6()===`ms`&&!/^(ms|zsm)/i.test(e.lang)?`near`:`ok`}air(e){this.live=e,e||this.stop()}unlock(){if(!this.ready&&this.synth){this.ready=!0;try{let e=new SpeechSynthesisUtterance(` `);e.volume=0,this.synth.speak(e)}catch{}}}say(e,t={},n=0,r=null){if(!this.live)return null;let i=performance.now();if(i<this.until&&n<=this.pri&&n<2)return null;let a=a6[e],o=Math.random()*a.length|0;a.length>1&&o===this.last[e]&&(o=(o+1)%a.length),this.last[e]=o;let s=e=>e.replace(/\{(\w)\}/g,(e,n)=>t[n]??``),c=r6()===`ms`,l=s(a[o][+!c]);return this.pri=n,this.until=i+500+l.length*68,this.quiet=i,this.speak(l,c?this.ms:this.en,n,r&&(()=>this.say(...r))),l}speak(e,t,n,r){clearTimeout(this.tm),this.id=(this.id||0)+1;let i=this.id;if(!this.on||!this.synth||!t&&!this.none){r&&(this.tm=setTimeout(r,this.until-performance.now()));return}let a=this.u=new SpeechSynthesisUtterance(e),o=()=>{i===this.id&&(this.until=0,this.onTalk(!1),r&&(this.tm=setTimeout(r,120)))};t&&(a.voice=t),a.lang=t?t.lang.replace(`_`,`-`):r6()===`ms`?`ms-MY`:`en-GB`,a.rate=n>1?1.12:1.2,a.pitch=n>1?1.25:n?1.12:1,a.volume=1,clearTimeout(this.te),this.te=setTimeout(()=>{i===this.id&&this.onTalk(!1)},2500+e.length*80),a.onend=o,a.onerror=()=>{i===this.id&&this.onTalk(!1)};let s=()=>{i===this.id&&(this.onTalk(!0),this.synth.speak(a))};this.synth.speaking||this.synth.pending?(this.synth.cancel(),this.tm=setTimeout(s,50)):s()}stop(){clearTimeout(this.tm),this.id=(this.id||0)+1,this.until=0,this.synth?.cancel(),this.onTalk(!1)}},s6=(e,t)=>`${e[0].name} ${t.score[0]}, ${e[1].name} ${t.score[1]}`,c6=22050,l6=class{constructor(){this.set={sfx:!0,crowd:!0,music:!0,voice:!0};try{Object.assign(this.set,JSON.parse(localStorage.getItem(`tt-sound`)||`{}`))}catch{}this.raw={},this.buf={},this.loops={},this.mode=``,this.ex=0,this.nextChant=0,this.com=new o6,this.com.on=this.set.voice,this.com.onTalk=e=>this.duck(e);try{let e=new Worker(new URL(new URL(`worker-GYTuXHjz.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=({data:e})=>{this.raw[e.k]=e.b,this.adopt()},e.onerror=()=>{},e.postMessage(c6)}catch{}let e=()=>this.init();for(let t of[`pointerup`,`keydown`])addEventListener(t,e,!0);document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.com.stop(),this.c?.suspend()):this.c?.resume()})}init(){if(this.c){this.c.state!==`running`&&this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e({latencyHint:`interactive`});this.com.unlock();let n=t.createDynamicsCompressor();n.threshold.value=-7,n.ratio.value=8,n.attack.value=.004,n.release.value=.16,this.master=t.createGain(),this.master.gain.value=.95,this.master.connect(n).connect(t.destination);let r=e=>{let n=t.createGain();return n.gain.value=e,n.connect(this.master),n};this.out=r(.8),this.crowdBus=r(2),this.musicBus=r(1);let i=e=>{let n=t.createGain();return n.gain.value=0,n.connect(e),n};this.g={murmur:i(this.crowdBus),roar:i(this.crowdBus),base:i(this.musicBus),lead:i(this.musicBus)};let a=(this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate)).getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1;this.apply(),this.adopt(),this.go(this.mode)}adopt(){if(!this.c)return;let e=this.c;for(let t in this.raw){let n=this.raw[t];(this.buf[t]=e.createBuffer(1,n.length,c6)).copyToChannel(n,0),delete this.raw[t]}for(let e of[`murmur`,`roar`])this.buf[e]&&!this.loops[e]&&(this.loops[e]=[-.75,.75].map((t,n)=>this.play(e,this.g[e],{loop:!0,pan:t,off:n*this.buf[e].duration*.47,rate:1+n*.015})));if(this.buf.base&&this.buf.lead&&!this.loops.base){let t=e.currentTime+.1;for(let e of[`base`,`lead`])this.loops[e]=[this.play(e,this.g[e],{loop:!0,at:t})]}}play(e,t,{gain:n=1,loop:r=!1,pan:i=0,off:a=0,rate:o=1,at:s=0}={}){let c=this.buf[e];if(!this.c||!c)return null;let l=this.c,u=l.createBufferSource(),d=l.createGain();if(u.buffer=c,u.loop=r,u.playbackRate.value=o,d.gain.value=n,u.connect(d),i&&l.createStereoPanner){let e=l.createStereoPanner();e.pan.value=i,d.connect(e).connect(t)}else d.connect(t);return u.start(s,a),u}ramp(e,t,n=.35){if(e.want===t)return;e.want=t;let r=this.c.currentTime;e.cancelScheduledValues(r),e.setTargetAtTime(t,r,n)}toggle(e){this.set[e]=!this.set[e];try{localStorage.setItem(`tt-sound`,JSON.stringify(this.set))}catch{}return this.apply(),this.set[e]}apply(){this.com.on=this.set.voice,this.set.voice||this.com.stop(),this.c&&this.duck(this.talk)}duck(e){this.talk=e,this.c&&(this.ramp(this.out.gain,this.set.sfx?.8:0,.03),this.ramp(this.crowdBus.gain,this.set.crowd?e?1.5:2.1:0,e?.08:.4),this.ramp(this.musicBus.gain,this.set.music?e?.5:1:0,e?.08:.4))}go(e){if(this.mode=e,!this.c)return;let t={menu:[.75,.8,.05],match:[.24,0,.6],pause:[.4,.25,.12]}[e];t&&(this.ramp(this.g.base.gain,t[0],.5),this.ramp(this.g.lead.gain,t[1],.5),this.ramp(this.g.murmur.gain,t[2],.4),e===`match`?this.nextChant=this.c.currentTime+5:(this.ramp(this.g.roar.gain,0,.4),this.sing?.stop(),this.sing=null,e===`menu`&&this.com.stop()))}crowd(e,t,n){if(!this.c||this.mode!==`match`)return;let r=this.c.currentTime;if(!(r<this.tick)&&(this.tick=r+.12,e=Math.round(((e,t,n)=>Math.min(n,Math.max(t,e)))(e,0,1)*12)/12,this.ramp(this.g.murmur.gain,.62+.2*e,.4),this.ramp(this.g.roar.gain,.22+.7*e*e,e>this.ex?.3:.9),this.ex=e,r>this.nextChant&&e<.6)){let e={tiger:[`tiger`,`tiger2`],barbarian:[`barbarian`]},i=e[t]||[`ole`],a=e[n]||[`ole`],o=Math.random()<.75,s=o?i[Math.random()*i.length|0]:a[0],c=this.buf[s];c&&(this.sing=this.play(s,this.crowdBus,{gain:o?.75:.4,pan:o?-.25:.55}),this.nextChant=r+c.duration+5+Math.random()*9)}}react(e,t=1,n=3){if(this.c&&this.mode===`match`){if(this.play(e,this.crowdBus,{gain:t,pan:-.15,rate:.97+Math.random()*.06}),e===`cheer`||e===`groan`){this.play(e,this.crowdBus,{gain:t*.7,pan:.6,rate:.93});try{this.sing?.stop(this.c.currentTime+.15)}catch{}this.sing=null}this.nextChant=Math.max(this.nextChant,this.c.currentTime+n)}}burst(e,t,n,r,i,a=1,o=0){if(!this.c||!this.set.sfx)return;let s=this.c,c=s.currentTime+o,l=s.createBufferSource(),u=s.createBiquadFilter(),d=s.createGain();l.buffer=this.noise,u.type=e,u.Q.value=a,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(n,c+r),d.gain.setValueAtTime(i,c),d.gain.exponentialRampToValueAtTime(.001,c+r),l.connect(u).connect(d).connect(this.out),l.start(c,Math.random()*2),l.stop(c+r)}tone(e,t,n,r,i,a=0){if(!this.c||!this.set.sfx)return;let o=this.c,s=o.currentTime+a,c=o.createOscillator(),l=o.createGain();c.type=e,c.frequency.setValueAtTime(t,s),c.frequency.exponentialRampToValueAtTime(n,s+r),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(i,s+.004),l.gain.exponentialRampToValueAtTime(.001,s+r),c.connect(l).connect(this.out),c.start(s),c.stop(s+r+.02)}kick(e){let t=Math.min(1,e/30);this.tone(`sine`,170+t*90,58,.1+t*.06,.35+t*.6),this.tone(`triangle`,420+t*260,150,.035,.12+t*.3),this.burst(`bandpass`,1500+t*1600,500,.045+t*.03,.12+t*.55,.8),t>.75&&this.burst(`bandpass`,600,1900,.3,.12,1.2,.02)}whistle(e=1){if(!this.c||!this.set.sfx)return;let t=0;for(let n=0;n<e;n++){let r=n===e-1?.75:.22,i=this.c,a=i.currentTime+t,o=i.createGain(),s=i.createOscillator(),c=i.createGain();s.frequency.value=34,c.gain.value=130,s.connect(c),o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(.16,a+.02),o.gain.setValueAtTime(.16,a+r-.05),o.gain.linearRampToValueAtTime(0,a+r);for(let e of[2780,2960]){let t=i.createOscillator();t.type=`triangle`,t.frequency.value=e,c.connect(t.frequency),t.connect(o),t.start(a),t.stop(a+r)}s.start(a),s.stop(a+r),o.connect(this.out),t+=r+.1}}net(){this.burst(`highpass`,1800,5200,.35,.35)}post(){this.tone(`triangle`,1250,900,.5,.5),this.tone(`sine`,2300,2100,.3,.22)}tackle(){this.burst(`lowpass`,900,120,.16,.6)}slide(){this.burst(`bandpass`,1500,500,.4,.3,.8)}save(){this.tone(`sine`,140,60,.15,.7),this.burst(`lowpass`,1800,200,.1,.5)}roar(){if(!this.c||!this.set.sfx)return;let e=this.c,t=e.currentTime,n=e.createOscillator(),r=e.createOscillator(),i=e.createGain(),a=e.createBiquadFilter(),o=e.createGain();n.type=`sawtooth`,n.frequency.setValueAtTime(75,t),n.frequency.linearRampToValueAtTime(140,t+.3),n.frequency.exponentialRampToValueAtTime(48,t+1.2),r.frequency.value=31,i.gain.value=45,r.connect(i).connect(n.frequency),a.type=`lowpass`,a.frequency.setValueAtTime(400,t),a.frequency.linearRampToValueAtTime(1700,t+.35),a.frequency.exponentialRampToValueAtTime(200,t+1.2),o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.6,t+.15),o.gain.exponentialRampToValueAtTime(.001,t+1.25),n.connect(a).connect(o).connect(this.out),n.start(t),r.start(t),n.stop(t+1.3),r.stop(t+1.3),this.burst(`bandpass`,260,900,1,.5,.8)}ui(){this.tone(`square`,520,780,.07,.07)}ok(){this.tone(`square`,440,660,.08,.09),this.tone(`square`,660,990,.12,.09,.07)}};function u6({el:e,team:t,plan:n,base:r,apply:i,done:a,tick:o}){let c=p(n),d=-1,f=``,m={press:`pressing`};e.innerHTML=`<div class="panel tac" style="--c:${t.shirt||t.color}"><div class="pitch" role="group" aria-label="${J(`form`)}"></div><div class="set"><h2>${J(`tactics`)}</h2><div class="rows">${Object.keys(u).map(e=>`<div class="row" data-k="${e}"><span>${J(m[e]||e)}</span><div class="seg">${u[e].map(t=>`<button data-v="${t}">${((e,t)=>e===`form`?l(t):J(`${e}_${t}`))(e,t)}</button>`).join(``)}</div></div>`).join(``)}</div><p role="status"></p><div class="btns"><button class="btn small" data-x="reset">${J(`reset`)}</button><button class="btn hot" data-x="done">${J(`done`)}</button></div></div></div>`;let h=e.querySelector(`.pitch`),g=e.querySelector(`p`),_=()=>{h.innerHTML=`<i class="mid"></i><i class="box"></i><i class="box r"></i>`+s[c.form].map((e,n)=>{let r=t.players[c.order[n]];return`<button class="${n===0?`gk`:``} ${d===n?`on`:``}" data-i="${n}" style="left:${7+(e.x+1)/1.55*86}%;top:${50+e.z*43}%"><b>${r.num}</b><span>${r.name}</span></button>`}).join(``);for(let t of e.querySelectorAll(`.row`))for(let e of t.querySelectorAll(`button`)){let n=String(c[t.dataset.k])===e.dataset.v;e.classList.toggle(`sel`,n),e.setAttribute(`aria-pressed`,n)}g.textContent=d>=0?J(`swap2`,{p:t.players[c.order[d]].name}):f||J(`swap`)};return e.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(n){if(o(),n.dataset.x===`done`)return e.remove(),a();if(n.dataset.x===`reset`)c=p(r),d=-1,f=``;else if(n.dataset.i){let e=+n.dataset.i;if(e===0)return;if(d<0)return d=e,_();d!==e&&([c.order[d],c.order[e]]=[c.order[e],c.order[d]]),d=-1,f=``}else{let e=n.closest(`.row`).dataset.k;c[e]=u[e].find(e=>String(e)===n.dataset.v),d=-1,f=J(e===`form`?`d_form`:`d_${e}_${c[e]}`)}i(p(c)),_()}}),_(),e.querySelector(`[data-x=done]`).focus({preventScroll:!0}),e}var d6=(e,t=`50% 30%`)=>e?`background-image:url(${e});background-position:${t}`:``,f6=[100,900,2300,3700,5100],Y=(e,t=document)=>t.querySelector(e),p6=Y(`#stage`),m6=Y(`#ui`),h6=Y(`#fx`),g6=Y(`#wipe`),_6=e=>e?.startsWith(`data:`)?e:`./art/${e}`,v6=matchMedia(`(pointer:coarse)`).matches,y6=e=>{v6=e,document.body.classList.toggle(`is-touch`,e),ue()};y6(v6),function(e){se=e,ue();let t=()=>{ue();for(let e of[80,250,600])setTimeout(ue,e)};addEventListener(`resize`,t),addEventListener(`orientationchange`,t),document.addEventListener(`fullscreenchange`,t),document.addEventListener(`webkitfullscreenchange`,t),window.visualViewport?.addEventListener(`resize`,t),addEventListener(`scroll`,()=>scrollTo(0,0))}(p6),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&!v6&&y6(!0),window.focus()},!0),addEventListener(`keydown`,e=>{v6&&[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyJ`,`KeyK`].includes(e.code)&&y6(!1)});var b6=Y(`#fs`),x6=()=>{b6.classList.toggle(`is-full`,he()),b6.setAttribute(`aria-label`,J(he()?`fsoff`:`fs`)),b6.style.display=ge()&&!he()?`none`:``},S6=async()=>{if(await ve()||Y(`#fshelp`))return;let e=db(`modal`,`<div class="panel" id="fshelp"><h2>${J(`fs`)}</h2><p>${J(/iPhone|iPod/.test(navigator.userAgent)?`fsios`:`fsno`)}</p><div class="btns"><button class="btn hot" id="x">${J(`close`)}</button></div></div>`);fb(e,`#x`,()=>e.remove())};b6.addEventListener(`click`,()=>{b6.blur(),S6()});for(let e of[`fullscreenchange`,`webkitfullscreenchange`])document.addEventListener(e,x6);addEventListener(`keydown`,e=>{e.code!==`KeyF`||e.repeat||e.ctrlKey||e.metaKey||S6()}),document.documentElement.lang=r6();var X=new l6,C6=new e6,Z,w6=null,T6=`title`,E6=!1,Q=null,eb=!1,tb=0,nb=0,rb={team:0,opp:1,difficulty:`normal`,half:2,tac:{}};try{Object.assign(rb,JSON.parse(localStorage.getItem(`tt-cfg`)||`{}`))}catch{}i[rb.team]||(rb.team=0),i[rb.opp]&&rb.opp!==rb.team||(rb.opp=+!rb.team),rb.tac&&typeof rb.tac==`object`||(rb.tac={});var $=[],ib=()=>{var e,t;let n=i[rb.team],r=i[rb.opp];$=[n,a.includes([n.id,r.id].sort().join(`-`))?(e=r.id===`barbarian`?`#a52a45`:r.color,t=`#f5f2ee`,{...r,key:r.id+`-away`,shirt:t,kit:{...r.kit,style:`plain`,body:t,sleeve:r.kit.longSleeve?t:e,sleeveLines:void 0,mark:e,shorts:t,sock:t,sockTop:e,boot:e,number:e,edge:void 0,trim:e}}):r],Z?.loadTeams($)};ib();var ab=(e,t)=>t.face?_6(t.face):Z?.squads.get(e.key||e.id)?.pics?.[e.players.indexOf(t)]||_6(e.crest),ob=e=>e.art?_6(e.art):Z?.squads.get(e.key||e.id)?.shot||``,sb=e=>p(rb.tac[e.id]||e.tactic),cb=()=>{if(!Z||!Z.pump(10))return!1;for(let e of $){let t=Z.squads.get(e.key||e.id);if(!t.pics)return Z.portraits(e),!1;if(!e.art&&!t.shot)return Z.teamShot(e),!1}return Z.warmed?!0:(Z.warm(),!1)},lb=()=>{try{localStorage.setItem(`tt-cfg`,JSON.stringify(rb))}catch{}},ub=e=>new Promise(t=>setTimeout(t,e));function db(e,t){let n=document.createElement(`div`);return n.className=`screen `+e,n.innerHTML=t,m6.append(n),n}var fb=(e,t,n)=>Y(t,e).addEventListener(`click`,()=>{X.init(),X.ui(),n()});async function pb(e){g6.className=`in`,await ub(230),e(),await ub(60),g6.className=`out`,await ub(300),g6.className=``}function mb(){T6=p6.dataset.state=`title`,x6(),w6=null,C6.active=!1,m6.innerHTML=``,h6.innerHTML=``,X.com.air(!1),X.go(`menu`);let e=db(`title`,`<div class="splash"></div><div class="slash"></div>
  <div class="menu"><h1><img src="${_6(`logo.webp`)}" alt="Tiger Tekkerz: Bola Sepak"></h1><button class="btn hot" id="play">${J(`play`)}</button><button class="btn" id="how">${J(`how`)}</button><div class="row"><button class="btn small" id="lang">${J(`lang`)}</button><button class="btn small" id="snd">${J(`sound`)}</button>${ge()?``:`<button class="btn small" id="full">${J(`fs`)}</button>`}</div></div>`);Y(`.splash`,e).style.backgroundImage=`url(${_6(`squad.webp`)})`,fb(e,`#play`,()=>{v6&&_e(),pb(_b)}),Y(`#full`,e)&&fb(e,`#full`,S6),fb(e,`#how`,gb),fb(e,`#lang`,()=>{i6(),mb()}),fb(e,`#snd`,hb),Y(`#play`,e).focus({preventScroll:!0})}function hb(){let e=db(`modal`,`<div class="panel"><h2>${J(`sound`)}</h2><div class="btns col">${[`music`,`crowd`,`voice`,`sfx`].map(e=>`<button class="btn small tog" data-k="${e}"></button>`).join(``)}</div><p class="vnote" role="status"></p><div class="btns"><button class="btn hot" id="x">${J(`close`)}</button></div></div>`),t=()=>{let t=Y(`.vnote`,e);t.style.display=X.set.voice&&X.com.voiceState!==`ok`?``:`none`,t.textContent=J(`v_`+X.com.voiceState)},n=e=>{let n=X.set[e.dataset.k];e.textContent=`${J(`s_`+e.dataset.k)}: ${J(n?`on`:`off`)}`,e.classList.toggle(`off`,!n),e.setAttribute(`aria-pressed`,n),t()};X.com.onVoice=()=>e.isConnected&&t(),e.querySelectorAll(`.tog`).forEach(e=>{n(e),e.addEventListener(`click`,()=>{X.init(),X.toggle(e.dataset.k),X.ui(),n(e)})}),fb(e,`#x`,()=>e.remove()),Y(`#x`,e).focus({preventScroll:!0})}function gb(){let e=(e,t)=>`<dt><kbd>${e}</kbd></dt><dd>${t}</dd>`,t=db(`modal`,`<div class="panel"><h2>${J(`how`)}</h2><div class="ctl"><div><h3>${J(`attack`)}</h3><dl>${e(`WASD`,J(`move`))}${e(`SHIFT`,J(`sprint`))}${e(`J`,J(`pass`))}${e(`K`,`${J(`shoot`)} (${J(`hold`)})`)}${e(`L`,J(`through`))}${e(`I`,J(`lob`))}${e(`E`,`${i[rb.team].power[r6()]} (${J(`fullg`)})`)}</dl></div><div><h3>${J(`defend`)}</h3><dl>${e(`J`,J(`press`))}${e(`K`,J(`slide`))}${e(`Q`,J(`sw`))}${e(`SHIFT`,J(`sprint`))}${e(`ESC`,J(`pausek`))}</dl></div></div><p>${J(`tip`)}</p><div class="btns"><button class="btn hot" id="x">${J(`close`)}</button></div></div>`);fb(t,`#x`,()=>t.remove()),Y(`#x`,t).focus({preventScroll:!0})}function _b(){T6=p6.dataset.state=`select`,w6=null,m6.innerHTML=``,h6.innerHTML=``,X.com.air(!1);let e=i[rb.team],t=i[rb.opp],n=r6(),r=e.players.filter(e=>e.star).slice(0,5),a=(e,t)=>`<button class="tile ${rb.team===t?`sel`:``}" style="--c:${e.color}" data-t="${t}" aria-pressed="${rb.team===t}"><img src="${_6(e.crest)}" alt=""><b>${e.name}</b>${rb.opp===t?`<em>${J(`against`)}</em>`:``}</button>`,o=(e,t)=>`<div class="seg" data-k="${e}">${t.map(([t,n])=>`<button data-v="${t}" class="${String(rb[e])===String(t)?`sel`:``}">${n}</button>`).join(``)}</div>`,s=db(`select`,`<div class="top"><h2>${J(`choose`)}</h2><div class="opp" role="group" aria-label="${J(`against`)}"><button id="prev" aria-label="${J(`prev`)}">‹</button><span role="status"><i>${J(`against`)}</i><img src="${_6(t.crest)}" alt=""><b>${t.name}</b></span><button id="next" aria-label="${J(`next`)}">›</button></div></div><div class="tiles l">${i.slice(0,4).map(a).join(``)}</div><div class="tiles r">${i.slice(4,8).map((e,t)=>a(e,t+4)).join(``)}</div><div class="bottom" style="--tc:${e.color};--tc2:${e.light}"><div class="rate">${[`atk`,`mid`,`def`].map(t=>`<span>${J(t)}</span><i style="--v:${e.rating[t]}%"></i><span>${e.rating[t]}</span>`).join(``)}</div><div class="stars">${r.map(t=>`<div class="star"><img src="${ab(e,t)}" ${t.face?``:`data-n="${e.players.indexOf(t)}"`} alt=""><b>${t.num} ${t.name}</b><span>${t.bio[n]}</span></div>`).join(``)}</div><div class="opts"><div class="opt"><span>${J(`level`)}</span>${o(`difficulty`,[`easy`,`normal`,`hard`].map(e=>[e,J(e)]))}</div><div class="opt"><span>${J(`half`)}</span>${o(`half`,[1,2,4].map(e=>[e,e+` `+J(`min`)]))}</div><div class="go"><button class="btn small" id="back">${J(`back`)}</button><button class="btn small" id="tac">${J(`tactics`)}</button><button class="btn hot" id="go">${J(`ready`)}</button></div></div></div>`),c=e=>{let t=i.length;do rb.opp=(rb.opp+e+t)%t;while(rb.opp===rb.team);lb(),ib(),_b(),Y(e>0?`#next`:`#prev`).focus({preventScroll:!0})};s.querySelectorAll(`.tile`).forEach(e=>e.addEventListener(`click`,()=>{X.init(),X.ui();let t=+e.dataset.t;rb.team!==t&&(rb.opp===t&&(rb.opp=rb.team),rb.team=t,lb(),ib(),_b(),Y(`.tile.sel`).focus({preventScroll:!0}))})),s.querySelectorAll(`.opts .seg button`).forEach(e=>e.addEventListener(`click`,()=>{X.ui();let t=e.parentNode.dataset.k;rb[t]=t===`half`?+e.dataset.v:e.dataset.v,lb(),e.parentNode.querySelectorAll(`button`).forEach(t=>t.classList.toggle(`sel`,t===e))})),fb(s,`#prev`,()=>c(-1)),fb(s,`#next`,()=>c(1)),fb(s,`#tac`,()=>c8(()=>Y(`#go`,s)?.focus())),fb(s,`#back`,()=>pb(mb)),fb(s,`#go`,()=>{X.ok(),pb(vb)})}async function vb(e=!1){m6.innerHTML=``,h6.innerHTML=``;let t=w6=new ie({teams:$,human:0,difficulty:rb.difficulty,halfSeconds:rb.half*60,tactics:[sb($[0])]});T6=p6.dataset.state=`intro`,E6=!1,tb=0,Z.setMode(`intro`),X.init(),X.com.air(!1),X.go(`match`),function(){let e=db(`hud`,`<style>.hud{--c0:${yb(0)};--c1:${yb(1)};--t0:${bb(yb(0))};--t1:${bb(yb(1))}}</style><div class="lines"></div><div class="score"><span class="h"><img src="${_6($[0].crest)}" alt="">${$[0].short}</span><span class="n">0 - 0</span><span class="a">${$[1].short}<img src="${_6($[1].crest)}" alt=""></span><span class="c">0'</span><button class="mtl" aria-label="${J(`ment`)}"></button></div><div class="cap" role="status"></div><button class="pausebtn" aria-label="${J(`pausek`)}"></button><div class="setp"></div><div class="me"><img alt=""><div><div class="nm"></div><div class="bar"><i></i></div><div class="gl">${$[0].power[r6()]}</div><div class="bar gz"><i></i></div></div></div><canvas class="radar" width="220" height="144"></canvas><div class="tag"></div><div class="charge"><i></i></div><div class="keys"></div>
  <div class="touch"><div class="stick-zone"></div><div class="pad-zone"></div><div class="stick"><div class="nub"></div></div><div class="pads"><button class="p1" data-act="pass"></button><button class="p2" data-act="shoot"></button><button class="p3" data-act="through"></button><button class="p4" data-act="lob"></button><button class="p5" data-act="power">${$[0].power.sfx}</button><button class="p6" data-act="sprint"></button></div></div>`);Q={el:e,n:Y(`.n`,e),c:Y(`.c`,e),cap:Y(`.cap`,e),me:Y(`.me`,e),face:Y(`.me img`,e),nm:Y(`.nm`,e),st:Y(`.bar i`,e),gz:Y(`.gz`,e),gi:Y(`.gz i`,e),radar:Y(`.radar`,e).getContext(`2d`),tag:Y(`.tag`,e),ch:Y(`.charge`,e),setp:Y(`.setp`,e),keys:Y(`.keys`,e),lines:Y(`.lines`,e),p:[`.p1`,`.p2`,`.p3`,`.p4`,`.p5`,`.p6`].map(t=>Y(t,e)),cache:{}},Y(`.pausebtn`,e).addEventListener(`click`,p8),Q.mtl=Y(`.mtl`,e),Q.mtl.addEventListener(`click`,()=>{Q.mtl.blur(),w6&&s8((w6.tac[0].ment+2)%3-1)}),o8(),Sb(Y(`.p6`,e),`sprint`),C6.bindTouch(Y(`.touch`,e),de)}(),Q.el.style.visibility=`hidden`,h8=!1;let n=null;if(e)n=db(`pre`,`<div class="load">${J(`loading`)}</div>`);else{let e=$.find(e=>e.id!==`tiger`),[r,i]=Z.pitchShots(),a=$.some(e=>e.id===`tiger`)&&e.art?_6(`vs-${e.id}.webp`):``;n=db(`pre`,function(e,t,n){let r=r6(),i=e=>e.players.find(e=>e.captain).name,a=(e,t,n)=>`<div class="bal ${n}">${t[r]}<small>${i(e)}</small></div>`,o=n.clash?`<div class="in" style="${d6(n.clash,`50% 45%`)}"></div>`:`<div class="in split" style="--c0:${e[0].color};--c1:${e[1].color}"><img src="${t(e[0].crest)}" alt=""><img src="${t(e[1].crest)}" alt=""></div>`;return`<div class="page">
  <div class="cel a"><div class="pp"><div class="in" style="${d6(n.ground,`50% 50%`)}"></div></div><div class="box">${J(`p_where`)}</div><div class="box low">${J(`p_crowd`)}</div></div>
  <div class="cel b"><div class="pp"><div class="in burst" data-team="0" style="--c:${e[0].color};${d6(n.team[0],e[0].artPos)}"></div></div>${a(e[0],e[0].tagline,e[0].id===`tiger`?`l`:`l low`)}</div>
  <div class="cel c"><div class="pp"><div class="in burst" data-team="1" style="--c:${e[1].color};${d6(n.team[1],e[1].artPos)}"></div></div>${a(e[1],e[1].taunt,`r`)}</div>
  <div class="cel d"><div class="pp">${o}</div><div class="x">VS</div><div class="box low">${J(`p_vs`,{a:e[0].name,b:e[1].name})}</div></div>
  <div class="cel e"><div class="pp"><div class="in" style="${d6(n.ball,`50% 60%`)}"></div></div><div class="blow">PREEEEET!!!</div><div class="box low">${J(`p_blow`)}</div></div>
  <button class="btn small skip">${J(`p_skip`)}</button></div>`}($,_6,{ground:r,ball:i,clash:a,team:$.map(ob)}));let o=[...n.querySelectorAll(`.cel`)],s=performance.now(),c=!1,l=0,u=()=>{c=!0};for(Y(`.skip`,n).addEventListener(`click`,u),n.addEventListener(`pointerup`,()=>{performance.now()-s>500&&(c=!0)}),addEventListener(`keydown`,u,{once:!0});w6===t&&!(c&&h8)&&!(performance.now()-s>7e3&&h8);){let e=performance.now()-s;l<5&&(c||e>f6[l])&&(o[l].classList.add(`on`),c||[()=>X.react(`applause`,.5),()=>{X.tackle(),X.react(`cheer`,.5,1)},()=>{X.tackle(),X.react(`groan`,.4,1)},()=>X.kick(28),()=>X.whistle(1)][l](),l++);for(let[e,t]of $.entries()){let r=Y(`[data-team="${e}"]`,n),i=ob(t);i&&!r.style.backgroundImage&&(r.style.backgroundImage=`url(${i})`,r.style.backgroundPosition=`50% 30%`)}c&&l>4&&(Y(`.skip`,n).textContent=J(`loading`)),await ub(c?30:60)}removeEventListener(`keydown`,u)}for(;w6===t&&!h8;)await ub(40);w6===t&&(await pb(()=>{n.remove(),w6===t&&(Q.el.style.visibility=``,Z.setMode(`match`),T6=`play`,C6.reset(),C6.active=!0,p6.dataset.state=`play`)}),w6===t&&(X.whistle(),E6||X.com.air(!0),Eb(`kick`,{t:$[0].name,o:$[1].name},2)))}var yb=e=>$[e].shirt||$[e].color,bb=e=>{let[t,n,r]=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));return t*.3+n*.59+r*.11>140?`#17121a`:`#fff`},xb={pass:`M3 17h13M12 12l5 5-5 5M4 9a2.5 2.5 0 1 0 0-.01`,shoot:`M11.5 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M3 7h6M1.5 12h6M3 17h6`,through:`M3 20 20 5M12 4h8.5v8.5M4 9l4 4M15 19l-4-3`,lob:`M3 19C5 5 17 5 19 15M14 12l5 4 3-6`,press:`M12 3v5M12 16v5M3 12h5M16 12h5M12 12h.01`,slide:`M3 19h18M4 14l7 1 8-6M15 7l5 1-1 5`,sw:`M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4`,sprint:`M4 5l7 7-7 7M12 5l7 7-7 7`},Sb=(e,t)=>{e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${xb[t]}"/></svg><span>${J(t)}</span>`,e.dataset.now=t},Cb=(e,t,n)=>{Q.cache[e]!==t&&(Q.cache[e]=t,n(t))},wb,Tb=0;function Eb(e,t={},n=0,r){if(!X.com.live)return;let i=X.com.say(e,t,n,r);i&&Q&&(Q.cap.textContent=i,Q.cap.classList.add(`on`),clearTimeout(wb),wb=setTimeout(()=>Q?.cap.classList.remove(`on`),3e3))}function e8(e,t,n,r,i=44,a=!1,o=.85){let s=Z.project(t,n,r);if(!s.ok||h6.childElementCount>14)return;let c=document.createElement(`div`);c.className=`sfx`+(a?` alt`:``),c.textContent=e;let l=i*Math.min(1.25,Math.max(.6,ae.h/760));c.style.cssText=`left:${Math.min(ae.w-90,Math.max(90,s.x))}px;top:${Math.min(ae.h-40,Math.max(60,s.y))}px;--s:${l}px;--r:${(Math.random()*22-14).toFixed(0)}deg;--d:${o}s`,h6.append(c),setTimeout(()=>c.remove(),o*1e3)}var t8=e=>/^(data:|\.\/)/.test(e)?e:_6(e);function n8(e,t,n,r){let i=document.createElement(`div`);return i.className=e,i.innerHTML=t,r&&(i.style.backgroundImage=`url(${t8(r)})`),h6.append(i),setTimeout(()=>i.remove(),n),i}function r8(e,t){let n=e.p,r=t.ball,i=n?.team,a={p:n?.data.name,t:$[i??e.team??0].name,o:$[1-(i??e.team??0)].name},o=(i??e.team)===t.human;switch(e.type){case`gain`:!e.held&&Math.random()<.35&&Eb(`name`,a);break;case`shot`:e.header||Eb(`shot`,a,1),X.react(`ooh`,.35,2);break;case`kick`:X.kick(e.power),e.act===`lob`&&n.x*t.dir[i]>24?Eb(`cross`,a,1):r.passTo?.runT>1.5&&Math.random()<.5&&Eb(`through`,a),e.act===`shoot`?(e8(e.power>25?`SWOOOSH!!`:`THUNK!`,e.x,1.6,e.z,54),Z.burst(e.x,.4,e.z,1.7),Z.puff(e.x,e.z,4),e.power>27&&(Z.shake=.22)):e.act===`lob`&&Math.random()<.5?e8(`WOOSHHH!`,e.x,1.8,e.z,34,!0):e.power>15&&Math.random()<.25&&e8(`FWISH!`,e.x,1.4,e.z,30,!0);break;case`header`:X.kick(9),e8(`TOK!`,n.x,2.4,n.z,34);break;case`bounce`:X.kick(e.power*.7);break;case`tackle`:X.tackle(),Z.burst(n.x+Math.cos(n.face)*.6,.4,n.z+Math.sin(n.face)*.6,1.3),e8(e.slide?`ZAAASSS!`:`TAP!`,n.x,1.5,n.z,e.slide?48:34),o&&X.react(`applause`,e.slide?.8:.4,0),e.slide&&(Eb(`slide`,a,1),Z.shake=.2);break;case`steal`:Math.random()<.45&&Eb(`steal`,a);break;case`dodge`:Math.random()<.4&&e8(`SWISH!`,n.x,1.8,n.z,32,!0);break;case`slide`:X.slide();break;case`block`:X.tackle(),Eb(`block`,a,1),e8(`BUKK!`,n.x,1.6,n.z,40);break;case`post`:X.post(),e8(`TANGGG!`,e.x,e.y+.4,e.z,58),Z.burst(e.x,e.y,e.z,1.8),Z.shake=.4,X.react(`ooh`,1.1),Eb(`post`,{},2);break;case`save`:X.save(),(e.shot||e.close)&&(e8(`PAP!`,r.x,r.y+.7,r.z,56),Z.burst(r.x,r.y,r.z,1.8),Z.shake=.2,X.react(e.hold?`applause`:`ooh`,1),Eb(e.hold?`hold`:`save`,a,e.hold?1:2),e.shot&&!e.hold&&n8(`cut savep`+(r.x>0?` left`:``),``,1700,$[i].saveArt||ab($[i],n)));break;case`miss`:Eb(e.near?`miss`:`wide`,a,e.near?2:1),X.react(`ooh`,e.near?1.15:.5);break;case`offside`:X.whistle(),f8(J(`offside`)),Eb(`off`,a,2);break;case`foul`:X.whistle(),f8(J(e.card?`yellow`:`foul`)),Eb(`foul`,a,2,e.card?[`card`,a,2]:null),X.react(`groan`,.5,1),e.card&&n8(`cut cardp`,``,2300,`card.webp`);break;case`gaugeFull`:Eb(`gauge`,a,0),e.team===t.human&&X.ok();break;case`power`:{let t=$[e.team];X.roar(),n8(`power`,`<div class="pn" style="background-image:url(${t.power.art?_6(t.power.art):ob(t)});background-position:${t.power.pos?t.power.pos:t.power.art===t.art?t.artPos:`center 30%`}"></div><div class="pl"></div><div class="pt">${t.power.sfx}</div>`,1300),Eb(`power`,a,2);break}case`goal`:{let n=$[e.team],r=e.p.data.name;if(X.net(),e.team===t.human?X.react(`cheer`,1.25,8):(X.react(`groan`,1,6),X.react(`cheer`,.4,6)),X.whistle(2),Z.shake=.4,n8(`goaltxt`,`${J(`goal`)}<small>${r} ${e.minute}'${e.own?` (${J(`og`)})`:``}</small>`,3900),!e.own){let i=n.goalArt[r]||ab(n,e.p.data);i&&setTimeout(()=>{w6===t&&n8(`cut goalp`+(n.goalArt[r]?``:` face`),``,2600,i)},1300)}Eb(e.own?`og`:t.goals.filter(t=>t.p===e.p&&!t.own).length>1?`goalagain`:`goal`,{p:r,t:n.name},2,[`score`,{s:s6($,t)},2]);break}case`tactic`:e.mood!==`base`&&(f8(`${$[e.team].short}: ${J(`m_`+e.mood)}`),Eb(e.mood===`chase`?`chase`:`hold2`,a,1));break;case`net`:Z.stadium.hitNet(e.x,e.y,e.z),e8(`SWOOOFF!`,e.x,2.2,e.z,56,!1,1.1);break;case`bump`:e.power>4&&(X.kick(4),Math.random()<.5&&e8(`DUSH!`,n.x,1.7,n.z,30));break;case`touch`:e.p===t.ctrl&&X.kick(1.5);break;case`sidenet`:Z.stadium.hitNet(e.x,e.y,e.z);break;case`restart`:if([`corner`,`freekick`,`penalty`].includes(e.kind)&&t.restart&&Eb(e.kind,{t:$[t.restart.team].name},e.kind===`penalty`?2:1),e.soft){f8(J(e.kind)),e.kind===`freekick`&&X.whistle();break}Z.cut=!0,eb&&(eb=!1,g6.className=`out`,setTimeout(()=>{eb||(g6.className=``)},300)),e.kind===`kickoff`?t.elapsed>0&&X.whistle():f8(J(e.kind)),(e.kind===`penalty`||e.kind===`freekick`)&&X.whistle();break;case`half`:X.whistle(2),X.react(`applause`,1),Eb(`ht`,{s:s6($,t)},2),f8(J(`ht`)),i8(t,!1);break;case`full`:{X.whistle(3);let e=t.score[0]-t.score[1];X.react(e>0?`cheer`:e<0?`groan`:`applause`,1.1,9),Eb(e?`win`:`draw`,{t:$[e>0?0:1].name,s:s6($,t)},2)}f8(J(`ft`)),i8(t,!0)}}async function i8(e,t){await ub(1100);for(let t=0;t<32&&w6===e&&performance.now()<X.com.until;t++)await ub(100);w6===e&&function(e,t){C6.active=!1,T6=`summary`,X.com.air(!1);let[n,r]=e.stats,i=n.poss+r.poss||1,a=e=>(e.passes?Math.round(e.passOk/e.passes*100):0)+`%`,o=e.human,s=e.score[o]-e.score[1-o],c=e.score[0]===e.score[1]?-1:e.score[0]>e.score[1]?0:1,l=(e,t,n)=>`<div class="stat"><b>${t}</b><span>${J(e)}</span><b>${n}</b></div>`,u=t=>e.goals.filter(e=>e.team===t).map(e=>`${e.p.data.name} ${e.minute}'${e.own?` (`+J(`og`)+`)`:``}`).join(`<br>`),d=t?c<0?`roar.webp`:$[c].winArt||$[c].art||ob($[c]):`squad.webp`,f=Math.round(n.poss/i*100),p=db(`modal`,`<div class="panel result"><div class="art" style="background-image:url(${_6(d)});background-position:${d===$[c]?.art?$[c].artPos:`center`}"></div><div class="in"><h2>${J(t?s>0?`win`:s<0?`lose`:`draw`:`ht`)}</h2><div class="final"><img src="${_6($[0].crest)}" alt="${$[0].name}"><span>${e.score[0]} - ${e.score[1]}</span><img src="${_6($[1].crest)}" alt="${$[1].name}"></div><div class="scorers"><div>${u(0)}</div><div>${u(1)}</div></div>${l(`poss`,f+`%`,100-f+`%`)}${l(`shots`,n.shots,r.shots)}${l(`onTarget`,n.onTarget,r.onTarget)}${l(`passOk`,a(n),a(r))}${l(`tackles`,n.tackles,r.tackles)}${l(`saves`,n.saves,r.saves)}${l(`corners`,n.corners,r.corners)}${l(`fouls`,n.fouls,r.fouls)}${l(`cards`,n.yellow,r.yellow)}<div class="btns">${t?`<button class="btn hot" id="ag">${J(`again`)}</button><button class="btn" id="qt">${J(`quit`)}</button>`:`<button class="btn hot" id="sh">${J(`second`)}</button><button class="btn" id="tac">${J(`tactics`)}</button>`}</div></div></div>`);t?(fb(p,`#ag`,()=>{X.go(`menu`),pb(_b)}),fb(p,`#qt`,()=>pb(mb))):(fb(p,`#tac`,()=>c8(()=>Y(`#sh`,p)?.focus())),fb(p,`#sh`,()=>pb(()=>{p.remove(),e.startSecondHalf(),C6.reset(),C6.active=!0,T6=`play`,tb=0,X.whistle(),X.com.air(!0),Eb(`second`,{s:s6($,e)},2)}))),Y(`.btn.hot`,p).focus({preventScroll:!0})}(e,t)}var a8={"-1":`M12 4v13M6 12l6 6 6-6M5 21h14`,0:`M4 9h16M4 15h16`,1:`M12 20V7M6 12l6-6 6 6M5 3h14`},o8=()=>{let e=w6.tac[0].ment;Q.mtl.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${a8[e]}"/></svg><span>${J(`ment_`+e)}</span>`,Q.mtl.dataset.v=e};function s8(e){w6&&T6===`play`&&!E6&&w6.tac[0].ment!==e&&(w6.setTactics(0,{...w6.tac[0],ment:e}),o8(),X.ui(),f8(J(`ment_`+e)))}function c8(e){let t=w6,n=$[0];u6({el:db(`modal`,``),team:n,plan:t?t.tac[0]:sb(n),base:n.tactic,tick:()=>{X.init(),X.ui()},apply:e=>{t?(t.setTactics(0,e),o8()):(rb.tac[n.id]=e,lb())},done:e})}addEventListener(`keydown`,e=>{if(T6!==`play`||E6||e.repeat||!C6.active)return;let t={Digit1:-1,Digit2:0,Digit3:1}[e.code];t===void 0?e.code===`KeyT`&&(l8(),c8(u8)):s8(t)});var l8=()=>{E6=!0,X.go(`pause`),X.com.air(!1)},u8=()=>{E6=!1,C6.reset(),X.go(`match`),X.com.air(!0)},d8;function f8(e){Q.setp.textContent=e,Q.setp.style.display=`block`,clearTimeout(d8),d8=setTimeout(()=>{Q&&(Q.setp.style.display=`none`)},1300)}function p8(){if(T6!==`play`||E6){E6&&Y(`#res`)?.click();return}l8();let e=db(`modal`,`<div class="panel"><h2>${J(`paused`)}</h2><div class="btns col"><button class="btn hot" id="res">${J(`resume`)}</button><button class="btn" id="tac">${J(`tactics`)}</button><button class="btn" id="how">${J(`how`)}</button><button class="btn" id="sd">${J(`sound`)}</button><button class="btn" id="re">${J(`restart`)}</button><button class="btn" id="qt">${J(`quit`)}</button></div></div>`);fb(e,`#res`,()=>{e.remove(),u8()}),fb(e,`#tac`,()=>c8(()=>Y(`#res`,e)?.focus())),fb(e,`#how`,gb),fb(e,`#sd`,hb),fb(e,`#re`,()=>pb(()=>vb(!0))),fb(e,`#qt`,()=>pb(mb)),Y(`#res`,e).focus()}var m8=1/60,h8=!1,g8=0,_8=0;function v8(e){requestAnimationFrame(v8);let t=Math.min(.1,(e-nb)/1e3||0);if(nb=e,T6===`select`){let e=$[0],n=Z.squads.get(e.id);if((Z.pump(9)||!n.list.includes(void 0))&&!n.pics&&Z.portraits(e))for(let t of m6.querySelectorAll(`.star img[data-n]`))t.src=ab(e,e.players[t.dataset.n]);Z.showcase(0,t);return}if(T6===`title`){cb();return}if(!w6)return;if(T6===`intro`){h8=cb();return}let n=w6;if(T6===`play`&&!E6){let e=y8=x8(y8,C6.read());(e.through||e.lob)&&n.possTeam()!==n.human&&!n.restart&&v6&&(e.switch=!0),tb+=t;let r=0;for(;tb>=m8&&r++<6;)n.step(m8,r===1?e:{...ne,mx:e.mx,mz:e.mz,sprint:e.sprint,press:e.press,passHeld:e.passHeld,shootHeld:e.shootHeld}),tb-=m8,y8=null;tb>m8*3&&(tb=0);for(let e of n.events)r8(e,n);n.events.length=0,n.phase===`dead`&&n.hardCut&&n.next&&n.deadT<.24&&!eb&&(eb=!0,g6.className=`in`),function(e){let t=e.ball.owner,n=performance.now(),r=X.com;if(n<r.until||e.phase!==`play`)return;let i=e.halfSeconds-e.elapsed,a=e.score[0]-e.score[1],o=t?t.x*e.dir[t.team]:0;if(e.half===2&&i<18&&!e.saidLate)return e.saidLate=!0,Eb(`late`,{s:s6($,e)},1);if(t&&n>Tb){let r={p:t.data.name,t:$[t.team].name};if(o>28&&Math.abs(t.z)<22)return Tb=n+7e3,Eb(`danger`,r);if(t.sprint&&o>5&&x(t.vx,t.vz)>7.5&&e.nearestOpp(t).d>3)return Tb=n+7e3,Eb(`run`,r)}n-(r.quiet||0)>6500&&Eb(a?`lead`:`level`,{t:$[a>0?0:1].name,o:$[+(a>0)].name,s:s6($,e)})}(n),X.crowd(n.scored?.9:Z.excite*2.3+(n.ball.shot?.35:0),$[0].id,$[1].id)}Z.render(n,E6?0:t,T6===`play`,Math.min(1,tb/m8)),Q&&T6!==`intro`&&function(e){Cb(`n`,`${e.score[0]} - ${e.score[1]}`,e=>{Q.n.textContent=e}),Cb(`c`,`${Math.floor(e.minute)}'`,e=>{Q.c.textContent=e});let t=e.ctrl,n=$[e.human];Cb(`p`,t.id,()=>{Q.nm.textContent=`${t.data.num} ${t.data.name}`,Q.tag.textContent=t.data.name,Q.face.src=ab(n,t.data)}),Cb(`q`,e.charging?Math.round(e.charge*40):0,e=>Q.p[1].style.setProperty(`--ring`,e*2.5+`%`)),Cb(`s`,Math.round(t.stamina*50),e=>{Q.p[5].style.setProperty(`--ring`,e*2+`%`),Q.st.style.transform=`scaleX(${e/50})`,Q.st.style.background=e<12?`#f0264b`:e<25?`#ffd21f`:`#7ddc4e`});let r=e.gauge[e.human];Cb(`g`,Math.round(r*50),e=>{Q.gi.style.width=e*2+`%`,Q.gz.classList.toggle(`full`,e>=50)});let i=e.possTeam()===e.human||e.restart?.team===e.human;Q.p[4].classList.toggle(`on`,r>=1&&i),Cb(`a`,i,e=>{let t=e?[`pass`,`shoot`,`through`,`lob`]:[`press`,`slide`,`sw`,`sw`];Q.p.slice(0,4).forEach((e,n)=>{Sb(e,t[n])}),Q.p[3].style.display=e?``:`none`,Q.keys.innerHTML=(e?[[`J`,`pass`],[`K`,`shoot`],[`L`,`through`],[`I`,`lob`],[`SHIFT`,`sprint`]]:[[`J`,`press`],[`K`,`slide`],[`Q`,`sw`],[`SHIFT`,`sprint`]]).map(([e,t])=>`<kbd>${e}</kbd><span>${J(t)}</span>`).join(``)});let a=Z.project(t.ix??t.x,3.22+(t.iy||0),t.iz??t.z),o=e.phase!==`dead`&&a.ok&&![`penalty`,`freekick`].includes(e.restart?.type);if(Q.tag.style.display=o?``:`none`,o&&(Q.tag.style.transform=`translate(${a.x}px,${a.y-6}px) translate(-50%,-100%)`),Q.ch.style.display=e.charging?`block`:`none`,e.charging){let n=Z.project(t.ix??t.x,0,t.iz??t.z);Q.ch.style.left=n.x+`px`,Q.ch.style.top=n.y+14+`px`,Q.ch.style.setProperty(`--v`,e.charge*100+`%`)}if(Q.el.classList.toggle(`scoring`,!!e.scored),Q.lines.style.opacity=t.sprint&&e.ball.owner===t&&x(t.vx,t.vz)>6?.5:0,_8%3&&!e.scored)return;let s=Q.radar,c=e=>110+e*2.05,l=e=>72+e*2.05;s.fillStyle=`#3d9b48`,s.fillRect(0,0,220,144),s.strokeStyle=`rgba(255,255,255,.75)`,s.lineWidth=1.5,s.strokeRect(c(-50),l(-32),205,131),s.beginPath(),s.moveTo(110,l(-32)),s.lineTo(110,l(32)),s.stroke(),s.beginPath(),s.arc(110,72,18,0,7),s.stroke();for(let e of[-1,1])s.strokeRect(c(e<0?-50:33.5),l(-20),34,82);s.strokeStyle=`#17121a`;for(let n of e.players)s.fillStyle=n===t?`#ff2f8e`:yb(n.team),s.beginPath(),s.arc(c(n.x),l(n.z),n===t?6:4.6,0,7),s.fill(),s.stroke();s.fillStyle=`#fff`,s.beginPath(),s.arc(c(e.ball.x),l(e.ball.z),3.6,0,7),s.fill(),s.stroke()}(n),T6===`play`&&!E6&&++_8>40&&(g8=g8*.95+t*.05)>.021&&Z.maxPR>.8&&(Z.maxPR=Math.max(.75,Math.min(devicePixelRatio,Z.maxPR)*.8),Z.r.setPixelRatio(Math.min(devicePixelRatio,Z.maxPR)),Z.resize(),g8=_8=0)}var y8=null,b8=[`pass`,`through`,`lob`,`switch`,`power`,`shootDown`,`shootUp`],x8=(e,t)=>{if(e)for(let n of b8)t[n]=t[n]||e[n];return t};(async()=>{await Promise.all([`92px "Bebas Neue"`,`92px "Bangers"`,`700 20px "Comic Neue"`].map(e=>document.fonts.load(e,`Aa0`))),mb(),await new Promise(e=>requestAnimationFrame(e)),(Z=new w3(Y(`#gl`),{shadows:!v6,pixelRatio:v6?1.5:2,texScale:v6?.5:1})).loadTeams($),C6.onPause=p8,document.addEventListener(`visibilitychange`,()=>{document.hidden&&T6===`play`&&!E6&&p8()}),requestAnimationFrame(v8)})();