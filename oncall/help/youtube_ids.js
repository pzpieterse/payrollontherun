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
    "hoof-app": { af: "vS-kgdYT4B8", en: "R12MZ2u8U1Y" },                   // Main App
    "paniek": { af: "Tk0ngY5NgOk", en: "mutEBLW8UaM" },                     // Panic Button
    "noodnommers": { both: "ZJVi6whIJEw" },                      // Emergency Numbers
    "dienste": { both: "-QPrCBP2jJY" },                          // Local Services
    "klets": { both: "j-C9TTJ6ufI" },                            // Chat
  },
  hbp: {   // Hartbeespoort OnCall  (https://payrollontherun.com/oncall/hbp/help/)
    "hoof-app": { af: "C4wvMq9FHO0", en: "tz-aFyyTI5w" },                   // Main App
    "paniek": { af: "pKK4jfC0Mas", en: "w_QUMdJLRTU" },                     // Panic Button
    "noodnommers": { both: "cl8-ZjzZkhc" },                      // Emergency Numbers
    "dienste": { both: "P8zqXR8LTkQ" },                          // Local Services
    "klets": { both: "20S7xQ81iLo" },                            // Chat
  },
};
