/* =====================================================================
   OnCall Help / Instruksies - YouTube-video-ID's (PA en HBP)
   --------------------------------------------------------------------- 
   Vul die 11-karakter YouTube-ID van elke video tussen die aanhalingstekens in.
   Voorbeeld: as die YouTube-skakel https://youtu.be/dQw4w9WgXcQ is,
              dan is die ID  dQw4w9WgXcQ

   - Leeg ""  (of 'n waarde wat met TODO begin) = die blad wys 'n netjiese
     plekhouer "Video binnekort beskikbaar / Video coming soon".
   - 'n Geldige ID van 11 karakters (letters, syfers, - en _) = die blad
     wys die YouTube-inbedding (youtube-nocookie.com) + "Kyk op YouTube".
   - 'n Ongeldige waarde word soos leeg behandel (nooit 'n stukkende raam nie).

   Sleutels:
     af   = Afrikaanse video (wys net wanneer die blad op AF is)
     en   = Engelse video   (wys net wanneer die blad op EN is)
     both = een video vir albei tale (video is in Engels; AF-blad wys die nota)

   Watter bronlêer in watter gleuf hoort: sien YOUTUBE_IDS_INVULGIDS.md

   Hierdie lêer is IDENTIES in oncall/help/ en oncall/hbp/help/.
   Verander albei kopieë saam (of kopieer die een oor die ander).
   ===================================================================== */
window.YOUTUBE_VIDEOS = {
  pa: {   // Port Alfred OnCall  (https://payrollontherun.com/oncall/help/)
    "hoof-app": { af: "vS-kgdYT4B8", en: "DgJdk9Y1UoE" },                   // Main App
    "paniek": { af: "Tk0ngY5NgOk", en: "Swtszr_JoLA" },                     // Panic Button
    "noodnommers": { both: "CaWQkLAKyTI" },                      // Emergency Numbers
    "dienste": { both: "li3hOZt8Bko" },                          // Local Services
    "klets": { both: "iHx-A4sYE2Y" },                            // Chat
  },
  hbp: {   // Hartbeespoort OnCall  (https://payrollontherun.com/oncall/hbp/help/)
    "hoof-app": { af: "C4wvMq9FHO0", en: "8Q--dwNZONE" },                   // Main App
    "paniek": { af: "pKK4jfC0Mas", en: "OsGjv7TyRhY" },                     // Panic Button
    "noodnommers": { both: "cmmZxdA0XvQ" },                      // Emergency Numbers
    "dienste": { both: "6YdksB_RskM" },                          // Local Services
    "klets": { both: "n4FoYLcVM1s" },                            // Chat
  },
};
