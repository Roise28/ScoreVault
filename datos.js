const catalogoJuegos = [
    {
        id: "GTA6",
        titulo: "Grand Theft Auto VI",
        anio: "2026",
        plataformas: ["PS5", "XBOXSERIES"],
        generos: ["Sandbox", "TPS", "Conducción"],
        banner: "./GTA6/GTA6F.png", 
        portada: "./GTA6/GTA6L.png"
    },
    {
        id: "gowr",
        titulo: "God of War Ragnarök",
        anio: "2022",
        plataformas: ["PS4", "PS5","PC"],
        generos: ["RPG", "Hack and slash","Aventura"],
        banner: "./GOWR/GOWRF.jpg",
        portada: "./GOWR/GOWRL.png"
    },
    {
        id: "wolverine",
        titulo: "Marvel's Wolverine",
        anio: "2026",
        plataformas: ["PS5"],
        generos: ["Acción", "Superhero", "Hack and slash"],
        banner: "./Wolverine/WolverineF.jpg",
        portada: "./Wolverine/WolverineL.jpg"
    },
    {
        id: "RYC2016",
        titulo: "Ratchet & Clank",
        anio: "2016",
        plataformas: ["PS4", "PS5"],
        generos: ["Acción", "Aventura", "TPS"],
        banner: "./RatchetClank2016/RYC2016F.png",
        portada: "./RatchetClank2016/RYC2016L.png"
    },
    {
        id: "SMPS4",
        titulo: "Marvel's Spider-Man",
        anio: "2018",
        plataformas: ["PS4", "PS5","PC"],
        generos: ["Acción","Superhero", "Sandbox"],
        banner: "./SpidermanPS4/SMPS4F.jpg",
        portada: "./SpidermanPS4/SMPS4L.png"
    },
    {
        id: "SMMM",
        titulo: "Marvel's Spider-Man Miles Morales",
        anio: "2020",
        plataformas: ["PS4", "PS5","PC"],
        generos: ["Acción","Superhero", "Sandbox"],
        banner: "./SpidermanMilesMorales/SMMMF.png",
        portada: "./SpidermanMilesMorales/SMMML.png"
    },
    {
        id: "RYCRA",
        titulo: "Ratchet & Clank: Rift Apart",
        anio: "2021",
        plataformas: ["PS5","PC"],
        generos: ["Acción","Aventura", "TPS"],
        banner: "./RatchetClankRiftApart/RCRAF.png",
        portada: "./RatchetClankRiftApart/RCRAL.png"
    },
    {
        id: "SM2",
        titulo: "Marvel's Spider-Man 2",
        anio: "2023",
        plataformas: ["PS5","PC"],
        generos: ["Acción","Superhero", "Sandbox"],
        banner: "./Spiderman2/SM2F.png",
        portada: "./Spiderman2/SM2L.png"
    },
    {
        id: "KZSF",
        titulo: "Killzone: Shadow Fall",
        anio: "2013",
        plataformas: ["PS4", "PS5"],
        generos: ["FPS", "Multiplayer"],
        banner: "./KillzoneShadowFall/KZSFF.jpg",
        portada: "./KillzoneShadowFall/KZSFL.png"
    },
    {
        id: "KNACK",
        titulo: "Knack",
        anio: "2013",
        plataformas: ["PS4", "PS5"],
        generos: ["Plataformas","Aventura","Acción"],
        banner: "./Knack/KNACKF.jpg",
        portada: "./Knack/KNACKL.png"
    },
    {
        id: "RESOGUN",
        titulo: "Resogun",
        anio: "2013",
        plataformas: ["PSVITA","PS3","PS4", "PS5"],
        generos: ["shoot 'em up ","Arcade","Acción"],
        banner: "./Resogun/RESOGUNF.jpg",
        portada: "./Resogun/RESOGUNL.png"
    },
    {
        id: "TPR",
        titulo: "The Playroom",
        anio: "2013",
        plataformas: ["PS4"],
        generos: ["Casual","Arcade","Party"],
        banner: "./ThePlayroom/TPRF.jpg",
        portada: "./ThePlayroom/TPRL.jpg"
    },
    {
        id: "ISS",
        titulo: "Infamous: Second Son",
        anio: "2014",
        plataformas: ["PS4","PS5"],
        generos: ["Acción","Hack and slash","Sandbox"],
        banner: "./InfamousSecondSon/ISSF.jpg",
        portada: "./InfamousSecondSon/ISSL.png"
    },
    {
        id: "DNAE",
        titulo: "Dead Nation:apocalypse edition",
        anio: "2014",
        plataformas: ["PSVITA","PS3","PS4","PS5","PC"],
        generos: ["Acción","Twin-stick shooter","Looter"],
        banner: "./DeadNationapocalypseedition/DNAEF.png",
        portada: "./DeadNationapocalypseedition/DNAEL.png"
    },
    {
        id: "MLB14",
        titulo: "MLB 14: The Show",
        plataformas: ["PSVITA","PS3","PS4", "PS5"],
        anio: "2014",
        generos: ["Deportes","Simulación"],
        banner: "./MLB14TheShow/MLB14F.jpg",
        portada: "./MLB14TheShow/MLB14L.jpg"
    },
    {
        id: "NIOH",
        titulo: "Ni-oh",
        anio: "2017",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Acción","Hack and slash","Soulslike"],
        banner: "./NIOH/NIOHF.jpg",
        portada: "./NIOH/NIOHL.png"
    },
    {
        id: "TRANSISTOR",
        titulo: "Transistor",
        plataformas: ["PS4","PS5","SWITCH","SWITCH2","PC"],
        anio: "2014",
        generos: ["RPG","Aventura","Acción"],
        banner: "./Transistor/TRANSISTORF.png",
        portada: "./Transistor/TRANSISTORL.png"
    },
    {
        id: "TLOU",
        titulo: "The Last Of Us",
        anio: "2013",
        plataformas: ["PS3","PS4","PS5"],
        generos: ["Survival Horror","Aventura","Acción"],
        banner: "./TheLastOfUs/TLOUF.png",
        portada: "./TheLastOfUs/TLOUL.png"
    },
    {
        id: "UD",
        titulo: "Until Dawn",
        anio: "2015",
        plataformas: ["PS4","PS5"],
        generos: ["Survival Horror","Terror","Pelicula interactiva"],
        banner: "./UntilDawn/UDF.png",
        portada: "./UntilDawn/UDL.png"
    },
    {
        id: "HOHO",
        titulo: "Hohokum",
        anio: "2014",
        plataformas: ["PSVITA","PS3","PS4","PS5","PC"],
        generos: ["Casual","Puzzle"],
        banner: "./Hohokum/HOHOF.jpg",
        portada: "./Hohokum/HOHOL.png"
    },
    {
        id: "IFL",
        titulo: "Infamous: First Light",
        anio: "2014",
        plataformas: ["PS4","PS5"],
        generos: ["Acción","Hack and slash","Sandbox"],
        banner: "./InfamousFirstLight/IFLF.jpg",
        portada: "./InfamousFirstLight/IFLL.jpg"
    },
    {
        id: "FFXIV",
        titulo: "Final Fantasy XIV",
        anio: "2013",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","PC"],
        generos: ["RPG","MMORPG","Multiplayer"],
        banner: "./FinalFantasyXIV/FFXIVF.png",
        portada: "./FinalFantasyXIV/FFXIVL.png"
    },
    {
        id: "DRIVEC",
        titulo: "Drive Club",
        anio: "2014",
        plataformas: ["PS4","PS5"],
        generos: ["Conducción","Multiplayer","Simulación"],
        banner: "./DriveClub/DriveCF.png",
        portada: "./DriveClub/DriveCL.png"
    },
    {
        id: "EGTTR",
        titulo: "Everybody's Gone to the Rapture",
        anio: "2015",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Simulación","Aventura"],
        banner: "./EverybodysGoneToTheRapture/EGTTRF.png",
        portada: "./EverybodysGoneToTheRapture/EGTTRL.png"
    },
    {
        id: "BB",
        titulo: "Bloodborne",
        anio: "2015",
        plataformas: ["PS4","PS5"],
        generos: ["Soulslike","Acción","RPG"],
        banner: "./BloodBorne/BBF.png",
        portada: "./BloodBorne/BBL.png"
    },
    {
        id: "HD",
        titulo: "HellDivers",
        anio: "2015",
        plataformas: ["PSVITA","PS3","PS4","PS5","PC"],
        generos: ["TPS","Acción","Multiplayer"],
        banner: "./HellDivers/HDF.png",
        portada: "./HellDivers/HDL.png"
    },
    {
        id: "TO1886",
        titulo: "Ther Order: 1886",
        anio: "2015",
        plataformas: ["PS4","PS5"],
        generos: ["TPS","Acción","Aventura"],
        banner: "./TheOrder1886/TO1886F.png",
        portada: "./TheOrder1886/TO1886L.png"
    },
    {
        id: "D5",
        titulo: "Disgaea 5",
        anio: "2015",
        plataformas: ["PS4","PS5","SWITCH","SWITCH2","PC"],
        generos: ["TRPG","Combate por turnos"],
        banner: "./Disgaea5/D5F.jpg",
        portada: "./Disgaea5/D5L.png"
    },
    {
        id: "UDF",
        titulo: "Uncharted: Drake's Fortune",
        anio: "2007",
        plataformas: ["PS3","PS4","PS5"],
        generos: ["Aventura","Acción","TPS"],
        banner: "./UnchartedDrakesFortune/UDFF.png",
        portada: "./UnchartedDrakesFortune/UDFL.png"
    },
    {
        id: "U2AT",
        titulo: "Uncharted 2: Among Thieves",
        anio: "2009",
        plataformas: ["PS3","PS4","PS5"],
        generos: ["Aventura","Acción","TPS"],
        banner: "./Uncharted2AmongThieves/U2ATF.png",
        portada: "./Uncharted2AmongThieves/U2ATL.png"
    },
    {
        id: "U3DD",
        titulo: "Uncharted 3 Drake's Deception",
        anio: "2011",
        plataformas: ["PS3","PS4","PS5"],
        generos: ["Aventura","Acción","TPS"],
        banner: "./Uncharted3DrakesDeception/U3DDF.png",
        portada: "./Uncharted3DrakesDeception/U3DDL.png"
    },
    {
        id: "TU",
        titulo: "Tearaway Unfolded",
        anio: "2015",
        plataformas: ["PSVITA","PS4","PS5"],
        generos: ["Aventura","Plataformas"],
        banner: "./TearawayUnfolded/TUF.png",
        portada: "./TearawayUnfolded/TUL.png"
    },
    {
        id: "DQH",
        titulo: "Dragon Quest Heroes: The World Tree's Woe and the Blight Below",
        anio: "2015",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Hack and slash","Acción","RPG"],
        banner: "./DragonQuestHeroes/DQHF.jpg",
        portada: "./DragonQuestHeroes/DQHL.png"
    },
    {
        id: "GOW3",
        titulo: "God of War III",
        anio: "2010",
        plataformas: ["PS3","PS4","PS5"],
        generos: ["Hack and slash","Acción","Aventura"],
        banner: "./GodofWar3/GOW3F.jpg",
        portada: "./GodofWar3/GOW3L.png"
    },
    {
        id: "MLB15",
        titulo: "MLB 15: The Show",
        anio: "2015",
        plataformas: ["PSVITA","PS3","PS4", "PS5"],
        generos: ["Deportes","Simulación"],
        banner: "./MLBTheShow15/MLB15F.png",
        portada: "./MLBTheShow15/MLB15L.png"
    },
    {
        id: "NMS",
        titulo: "No Man's Sky",
        anio: "2016",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC","MOBILE"],
        generos: ["Sandbox","Crafting","Supervivencia"],
        banner: "./NoMansSky/NMSF.png",
        portada: "./NoMansSky/NMSL.png"
    },
    {
        id: "UDROB",
        titulo: "Until Dawn: Rush of Blood ",
        anio: "2016",
        plataformas: ["PSVR"],
        generos: ["VR","Terror"],
        banner: "./UntilDawnRushofBlood/UDROBF.png",
        portada: "./UntilDawnRushofBlood/UDROBL.png"
    },
    {
        id: "PSVRW",
        titulo: "PlayStation VR Worlds",
        anio: "2016",
        plataformas: ["PSVR"],
        generos: ["VR","FPS"],
        banner: "./PlayStationVRWorlds/PSVRWF.png",
        portada: "./PlayStationVRWorlds/PSVRWL.png"
    },
    {
        id: "TWIT",
        titulo: "The Witness",
        anio: "2016",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","PC","MOBILE"],
        generos: ["Puzzle","Sandbox"],
        banner: "./TheWitness/TWITF.jpg",
        portada: "./TheWitness/TWITL.png"
    },
    {
        id: "RIGSMCL",
        titulo: "RIGS Mechanized Combat League",
        anio: "2016",
        plataformas: ["PSVR"],
        generos: ["VR","Deportes","Acción"],
        banner: "./RIGSMechanizedCombatLeague/RIGSF.png",
        portada: "./RIGSMechanizedCombatLeague/RIGSL.png"
    },
    {
        id: "U4ATE",
        titulo: "Uncharted 4: A Thief's End",
        anio: "2016",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Acción","Aventura","TPS"],
        banner: "./Uncharted4AThiefsEnd/U4ATEF.png",
        portada: "./Uncharted4AThiefsEnd/U4ATEL.jpg"
    },
    {
        id: "WFF",
        titulo: "World of Final Fantasy",
        anio: "2016",
        plataformas: ["PSVITA","PS4","PS5","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["Combate por turnos","Colección","JRPG"],
        banner: "./WorldOfFinalFantasy/WOFFF.jpg",
        portada: "./WorldOfFinalFantasy/WOFFL.png"
    },
    {
        id: "TLG",
        titulo: "The Last Guardian",
        anio: "2016",
        plataformas: ["PS4","PS5"],
        generos: ["Aventura","Puzzle","Plataformas"],
        banner: "./TheLastGuardian/TLGF.png",
        portada: "./TheLastGuardian/TLGL.png"
    },
    {
        id: "DCVR",
        titulo: "Driveclub VR",
        anio: "2016",
        plataformas: ["PSVR"],
        generos: ["Conducción","Simulación","VR"],
        banner: "./DriveClubVR/DCVRF.png",
        portada: "./DriveClubVR/DCVRL.png"
    },
    {
        id: "ALN",
        titulo: "Alienation",
        anio: "2016",
        plataformas: ["PSVR"],
        generos: ["Tactico","Twin-stick shooter","Looter"],
        banner: "./Alienation/ALNF.png",
        portada: "./Alienation/ALNL.jpg"
    },
    {
        id: "TTC",
        titulo: "The Tomorrow Children",
        anio: "2016",
        plataformas: ["PS4","PS5"],
        generos: ["Sandbox","Construcción","Supervivencia"],
        banner: "./TheTomorrowChildren/TTCF.png",
        portada: "./TheTomorrowChildren/TTCL.png"
    },
    {
        id: "SOTB",
        titulo: "Shadow of the Beast",
        anio: "2016",
        plataformas: ["PS4","PS5"],
        generos: ["Hack and slash","Acción","Plataformas"],
        banner: "./ShadowoftheBeast/SOTBF.png",
        portada: "./ShadowoftheBeast/SOTBL.png"
    },
    {
        id: "TPVR",
        titulo: "The Playroom VR",
        anio: "2016",
        plataformas: ["PSVR"],
        generos: ["VR","Party","Multiplayer"],
        banner: "./ThePlayroomVR/TPRVRF.png",
        portada: "./ThePlayroomVR/TPRVRL.png"
    },
    {
        id: "BOUND",
        titulo: "Bound",
        anio: "2016",
        plataformas: ["PS4","PSVR","PS5"],
        generos: ["Aventura","Plataformas"],
        banner: "./Bound/BOUNDF.png",
        portada: "./Bound/BOUNDL.png"
    },
    {
        id: "REZI",
        titulo: "Rez Infinite",
        anio: "2016",
        plataformas: ["PS4","PSVR","PS5","XBOXSERIES","PC","VR","MOBILE"],
        generos: ["Ritmo","Acción"],
        banner: "./RezInfinite/REZIF.png",
        portada: "./RezInfinite/REZIL.png"
    },
    {
        id: "GRAVR",
        titulo: "Gravity Rush",
        anio: "2012",
        plataformas: ["PSVITA","PS4","PS5"],
        generos: ["Aventura","Acción","Sandbox"],
        banner: "./GravityRush/GRAVRF.png",
        portada: "./GravityRush/GRAVRL.jpg"
    },
    {
        id: "MLB16",
        titulo: "MLB 16: The Show",
        anio: "2016",
        plataformas: ["PS3","PS4", "PS5"],
        generos: ["Deportes","Simulación"],
        banner: "./MLBTheShow16/MLB16F.png",
        portada: "./MLBTheShow16/MLB16L.jpg"
    },
    {
        id: "HARDR",
        titulo: "Hardware Rivals",
        anio: "2016",
        plataformas: ["PS4","PS5"],
        generos: ["Acción","Conducción","Multiplayer"],
        banner: "./HardwareRivals/HARDRF.png",
        portada: "./HardwareRivals/HARDRL.png"
    },
    {
        id: "FARP",
        titulo: "Farpoint",
        anio: "2017",
        plataformas: ["PSVR"],
        generos: ["FPS","VR","Acción"],
        banner: "./Farpoint/FARPF.png",
        portada: "./Farpoint/FARPL.png"
    },
    {
        id: "HZD",
        titulo: "Horizon Zero Dawn",
        anio: "2017",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Sandbox","Aventura","Acción"],
        banner: "./HorizonZeroDawn/HZDF.jpg",
        portada: "./HorizonZeroDawn/HZDL.png"
    },
    {
        id: "PERSON5",
        titulo: "Persona 5",
        anio: "2016",
        plataformas: ["PS3","PS4","PS5"],
        generos: ["JRPG","Combate por turnos","Acción"],
        banner: "./Persona5/PERSON5F.jpg",
        portada: "./Persona5/PERSON5L.png"
    },
    {
        id: "THEINPAT",
        titulo: "The Inpatient",
        anio: "2018",
        plataformas: ["PSVR"],
        generos: ["Terror","VR"],
        banner: "./TheInpatient/THEINPATF.png",
        portada: "./TheInpatient/THEINPATL.png"
    },
    {
        id: "MATTER",
        titulo: "Matterfall",
        anio: "2017",
        plataformas: ["PS4","PS5"],
        generos: ["Acción","Arcade"],
        banner: "./Matterfall/MATTERF.png",
        portada: "./Matterfall/MATTERL.png"
    },
    {
        id: "UTLL",
        titulo: "Uncharted:The Lost Legacy",
        anio: "2017",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Aventura","Acción","TPS"],
        banner: "./UnchartedTheLostLegacy/UTLLF.png",
        portada: "./UnchartedTheLostLegacy/UTLLL.png"
    },
    {
        id: "NRA",
        titulo: "NieR Automata",
        anio: "2017",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["Acción","RPG","Hack and slash"],
        banner: "./NieRAutomata/NRAF.png",
        portada: "./NieRAutomata/NRAL.png"
    },
    {
        id: "EVERYG",
        titulo: "Everybody's Golf",
        anio: "2017",
        plataformas: ["PS4","PS5"],
        generos: ["Simulación","Deportes"],
        banner: "./EverybodysGolf/EVERYGF.jpg",
        portada: "./EverybodysGolf/EVERYGL.jpg"
    },
    {
        id: "CBNST",
        titulo: "Crash Bandicoot N. Sane Trilogy",
        anio: "2017",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["Acción","Plataformas"],
        banner: "./CrashBandicootNSaneTrilogy/CBNSTF.png",
        portada: "./CrashBandicootNSaneTrilogy/CBNSTL.jpg"
    },
    {
        id: "GTS",
        titulo: "Gran Turismo Sport",
        anio: "2017",
        plataformas: ["PS4","PS5"],
        generos: ["Simulación","Deportes","Conducción"],
        banner: "./GranTurismoSport/GTSF.png",
        portada: "./GranTurismoSport/GTSL.png"
    },
    {
        id: "YAKUZA0",
        titulo: "Yakuza 0",
        anio: "2015",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","PC"],
        generos: ["Acción","Sandbox","Beat 'em up"],
        banner: "./Yakuza0/YAKUZA0F.png",
        portada: "./Yakuza0/YAKUZA0L.png"
    },
    {
        id: "WOC",
        titulo: "Wipeout Omega Collection",
        anio: "2017",
        plataformas: ["PS4","PSVR","PS5"],
        generos: ["Conducción","Acción"],
        banner: "./WipeoutOmegaCollection/WOCF.png",
        portada: "./WipeoutOmegaCollection/WOCL.png"
    },
    {
        id: "STARA",
        titulo: "Starblood Arena",
        anio: "2017",
        plataformas: ["PSVR"],
        generos: ["Conducción","Acción","VR"],
        banner: "./StarbloodArena/STARAF.png",
        portada: "./StarbloodArena/STARAL.png"
    },
    {
        id: "DRAWNTD",
        titulo: "Drawn to Death",
        anio: "2017",
        plataformas: ["PS4"],
        generos: ["TPS","Acción","Multiplayer"],
        banner: "./DrawntoDeath/DRAWNTDF.jpg",
        portada: "./DrawntoDeath/DRAWNTDL.jpg"
    },
    {
        id: "YAKUZAK",
        titulo: "Yakuza Kiwami",
        anio: "2017",
        plataformas: ["PS3","PS4","PS5","XBOXONE","XBOXSERIES","PC"], 
        generos: ["Acción","Sandbox","Beat 'em up"],
        banner: "./YakuzaKiwami/YAKUZAKF.jpg",
        portada: "./YakuzaKiwami/YAKUZAKL.png"
    },
    {
        id: "GRAVR2",
        titulo: "GravityRush2",
        anio: "2017",
        plataformas: ["PS4","PS5"],
        generos: ["Aventura","Acción","Sandbox"],
        banner: "./GravityRush2/GRAVR2F.jpg",
        portada: "./GravityRush2/GRAVR2L.png"
    },
    {
        id: "HIDDA",
        titulo: "Hidden Agenda",
        anio: "2017",
        plataformas: ["PS4","PS5"],
        generos: ["Pelicula interactiva","Suspenso","Aventura narrativa"],
        banner: "./HiddenAgenda/HIDDAF.png",
        portada: "./HiddenAgenda/HIDDAL.jpg"
    },
    {
        id: "HELLSS",
        titulo: "Hellblade: Senua's Sacrifice",
        anio: "2017",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["Acción","Terror","Puzzle"],
        banner: "./HellbladeSenuasSacrifice/HELLSSF.jpg",
        portada: "./HellbladeSenuasSacrifice/HELLSSL.png"
    },
    {
        id: "EDITHF",
        titulo: "What Remains of Edith Finch",
        anio: "2017",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC","MOBILE"],
        generos: ["Aventura narrativa","Puzzle"],
        banner: "./WhatRemainsofEdithFinch/EDITHFF.png",
        portada: "./WhatRemainsofEdithFinch/EDITHFL.png"
    },
    {
        id: "KNACK2",
        titulo: "Knack 2",
        anio: "2017",
        plataformas: ["PS4","PS5"],
        generos: ["Plataformas","Aventura","Acción"],
        banner: "./Knack2/KNACK2F.png",
        portada: "./Knack2/KNACK2L.png"
    },
    {
        id: "PYRE",
        titulo: "Pyre",
        anio: "2017",
        plataformas: ["PS4","PS5","PC"],
        generos: ["RPG","Acción","Aventura"],
        banner: "./Pyre/PYREF.jpg",
        portada: "./Pyre/PYREL.png"
    },
    {
        id: "ABRM",
        titulo: "Astro Bot Rescue Mission",
        anio: "2018",
        plataformas: ["PSVR"],
        generos: ["Plataformas","VR","Aventura"],
        banner: "./AstroBotRescueMission/ABRMF.png",
        portada: "./AstroBotRescueMission/ABRML.png"
    },
    {
        id: "YAKUZA6",
        titulo: "Yakuza 6: The Song of Life",
        anio: "2018",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","PC"],
        generos: ["Acción","Sandbox","Beat 'em up"],
        banner: "./Yakuza6TheSongofLife/YAKUZA6F.png",
        portada: "./Yakuza6TheSongofLife/YAKUZA6L.png"
    },
    {
        id: "MOSS",
        titulo: "Moss",
        anio: "2018",
        plataformas: ["PSVR","PSVR2","VR"],
        generos: ["Aventura","Puzzle","Plataformas"],
        banner: "./Moss/MOSSF.png",
        portada: "./Moss/MOSSL.png"
    },
    {
        id: "GOW2018",
        titulo: "God of War (2018)",
        anio: "2018",
        plataformas: ["PS4","PS5","PC"], 
        generos: ["Acción","Hack and Slash","Aventura"],
        banner: "./GodofWar2018/GOW2018F.png",
        portada: "./GodofWar2018/GOW2018L.png"
    },
    {
        id: "YAKUZAK2",
        titulo: "Yakuza Kiwami 2",
        anio: "2018",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","PC"], 
        generos: ["Acción","Sandbox","Beat 'em up"],
        banner: "./YakuzaKiwami2/YAKUZAK2F.png",
        portada: "./YakuzaKiwami2/YAKUZAK2L.png"
    },
    {
        id: "DERACINE",
        titulo: "Déraciné",
        anio: "2018",
        plataformas: ["PSVR"],
        generos: ["Puzzle","VR","Aventura narrativa"],
        banner: "./Deracine/DERACINEF.png",
        portada: "./Deracine/DERACINEL.png"
    },
    {
        id: "FNSLP",
        titulo: "Fist of the North Star: Lost Paradise",
        anio: "2018",
        plataformas: ["PS4","PS5"], 
        generos: ["Beat 'em up","Aventura","Acción"],
        banner: "./FistoftheNorthStarLostParadise/FNSLPF.png",
        portada: "./FistoftheNorthStarLostParadise/FNSLPL.png"
    },
    {
        id: "SOTCR",
        titulo: "Shadow of the Colossus (Remake)",
        anio: "2018",
        plataformas: ["PS4","PS5"], 
        generos: ["Acción","Aventura","Puzzle"],
        banner: "./ShadowoftheColossusRemake/SOTCRF.png",
        portada: "./ShadowoftheColossusRemake/SOTCRL.png"
    },
    {
        id: "BRAVOT",
        titulo: "Bravo Team",
        anio: "2018",
        plataformas: ["PSVR"],
        generos: ["VR","FPS","Acción"],
        banner: "./BravoTeam/BRAVOTF.png",
        portada: "./BravoTeam/BRAVOTL.png"
    },
    {
        id: "NINOK2",
        titulo: "Ni no Kuni II: Revenant Kingdom",
        anio: "2018",
        plataformas: ["PS4","PS5","SWITCH","SWITCH2","PC"],
        generos: ["JRPG","Construcción","Acción"],
        banner: "./NINOK2/NINOK2F.png",
        portada: "./NINOK2/NINOK2L.png"
    },
    {
        id: "DETROTBH",
        titulo: "Detroit: Become Human",
        anio: "2018",
        plataformas: ["PS4","PS5","PC"], 
        generos: ["Pelicula interactiva","Toma de decisiones","Acción"],
        banner: "./DetroitBecomeHuman/DETROTBHF.png",
        portada: "./DetroitBecomeHuman/DETROTBHL.png"
    },
    {
        id: "TETRISE",
        titulo: "Tetris Effect",
        anio: "2018",
        plataformas: ["PS4","PSVR","PS5","PSVR2","XBOXONE","XBOXSERIES","PC","VR"],
        generos: ["Puzzle","Ritmo"],
        banner: "./TetrisEffect/TETRISEF.png",
        portada: "./TetrisEffect/TETRISEL.png"
    },
    {
        id: "FIREWZH",
        titulo: "Firewall: Zero Hour",
        anio: "2018",
        plataformas: ["PSVR"],
        generos: ["Acción","VR","FPS"],
        banner: "./FirewallZeroHour/FIREWZHF.png",
        portada: "./FirewallZeroHour/FIREWZHL.png"
    },
    {
        id: "MLB18",
        titulo: "MLB 18: The Show",
        anio: "2018",
        plataformas: ["PS4","PS5"],
        generos: ["Deportes","Simulación"],
        banner: "./MLB18TheShow/MLB18F.jpg",
        portada: "./MLB18TheShow/MLB18L.jpg"
    },
    {
        id: "FRANTICS",
        titulo: "Frantics",
        anio: "2018",
        plataformas: ["PS4","PS5"],
        generos: ["Party","Multiplayer"],
        banner: "./Frantics/FRANTICSF.png",
        portada: "./Frantics/FRANTICSL.png"
    },
    {
        id: "DFFNT",
        titulo: "Dissidia Final Fantasy NT",
        anio: "2018",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Peleas","Acción"],
        banner: "./DissidiaFinalFantasyNT/DFFNTF.png",
        portada: "./DissidiaFinalFantasyNT/DFFNTL.png"
    },
    {
        id: "BLOODYT",
        titulo: "Blood & Truth",
        anio: "2019",
        plataformas: ["PSVR"],
        generos: ["FPS","Acción","VR"],
        banner: "./BloodyTruth/BLOODYTF.png",
        portada: "./BloodyTruth/BLOODYTL.png"
    },
    {
        id: "JUDGMENT",
        titulo: "Judgment",
        anio: "2019",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","PC"], 
        generos: ["Acción","Beat 'em up"],
        banner: "./Judgment/JUDGMENTF.png",
        portada: "./Judgment/JUDGMENTL.png"
    },
    {
        id: "DAYSGONE",
        titulo: "Days Gone",
        anio: "2019",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Sandbox","Acción","Supervivencia"],
        banner: "./DaysGone/DAYSGONEF.jpg",
        portada: "./DaysGone/DAYSGONEL.png"
    },
    {
        id: "EVERYGFVR",
        titulo: "Everybody's Golf VR",
        anio: "2019",
        plataformas: ["PSVR"],
        generos: ["Deportes","Simulación","VR"],
        banner: "./EverybodysGolfVR/EVERYGFVRF.png",
        portada: "./EverybodysGolfVR/EVERYGFVRL.png"
    },
    {
        id: "CATFB",
        titulo: "Catherine: Full Body",
        anio: "2019",
        plataformas: ["PS3","PSVITA","PS4","PS5","XBOX360","XBOXONE","XBOXSERIES ","PC"], 
        generos: ["Puzzle","Terror"],
        banner: "./CatherineFullBody/CATFBF.png",
        portada: "./CatherineFullBody/CATFBL.png"
    },
    {
        id: "DEATHSTRA",
        titulo: "Death Stranding",
        anio: "2019",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Acción","Aventura","Sandbox"],
        banner: "./DeathStranding/DEATHSTRAF.png",
        portada: "./DeathStranding/DEATHSTRAL.png"
    },
    {
        id: "GHOSTG",
        titulo: "Ghost Giant",
        anio: "2019",
        plataformas: ["PSVR","VR"],
        generos: ["Puzzle","VR","Aventura narrativa"],
        banner: "./GhostGiant/GHOSTGF.png",
        portada: "./GhostGiant/GHOSTGL.png"
    }, 
    {
        id: "SHEN3",
        titulo: "Shenmue III ",
        anio: "2019",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Acción","Aventura","Simulación"],
        banner: "./Shenmue3/SHEN3F.jpg",
        portada: "./Shenmue3/SHEN3L.png"
    },
    {
        id: "MEDIER",
        titulo: "MediEvil (Remake)",
        plataformas: ["PS4","PS5"],
        anio: "2019",
        generos: ["Acción","Hack and slash","Plataformas"],
        banner: "./MediEvilRemake/MEDIERF.jpg",
        portada: "./MediEvilRemake/MEDIERL.png"
    }, 
    {
        id: "GOLEM",
        titulo: "Golem",
        anio: "2019",
        plataformas: ["PSVR"],
        generos: ["Acción","VR","Aventura"],
        banner: "./Golem/GOLEMF.png",
        portada: "./Golem/GOLEML.png"
    }, 
    {
        id: "CONCRG",
        titulo: "Concrete Genie",
        anio: "2019",
        plataformas: ["PS4","PS5","PSVR"],
        generos: ["Acción","Puzzle"],
        banner: "./ConcreteGenie/CONCRGF.jpg",
        portada: "./ConcreteGenie/CONCRGL.png"
    }, 
    {
        id: "EDFIR",
        titulo: "Earth Defense Force: Iron Rain",
        anio: "2019",
        plataformas: ["PS4","PS5","PC"],
        generos: ["TPS","Acción"],
        banner: "./EarthDefenseForceIronRain/EDFIRF.png",
        portada: "./EarthDefenseForceIronRain/EDFIRL.png"
    }, 
    {
        id: "MLB19",
        titulo: "MLB 19: The Show",
        anio: "2019",
        plataformas: ["PS4","PS5"],
        generos: ["Deportes","Simulación"],
        banner: "./MLB19TheShow/MLB19F.png",
        portada: "./MLB19TheShow/MLB19L.png"
    },
    {
        id: "TLOU2",
        titulo: "The Last of Us Part II",
        anio: "2020",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Survival Horror","Aventura","Acción"],
        banner: "./TheLastofUsParte2/TLOU2F.png",
        portada: "./TheLastofUsParte2/TLOU2L.png"
    },
    {
        id: "FINALFVIIR",
        titulo: "Final Fantasy VII Remake",
        anio: "2020",
        plataformas: ["PS4","PS5","XBOXSERIES","SWITCH2","PC"],
        generos: ["Acción","RPG","Aventura"],
        banner: "./FinalFantasyVIIRemake/FINALFVIIRF.png",
        portada: "./FinalFantasyVIIRemake/FINALFVIIRL.png"
    },
    {
        id: "MIMV",
        titulo: "Marvel's Iron Man VR",
        anio: "2020",
        plataformas: ["PSVR"],
        generos: ["Acción","Superhero","VR"],
        banner: "./MarvelsIronManVR/MIMVF.png",
        portada: "./MarvelsIronManVR/MIMVL.png"
    },
    {
        id: "PERSON5R",
        titulo: "Persona 5 Royale",
        anio: "2020",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["JRPG","Combate por turnos","Acción"],
        banner: "./Persona5Royale/PERSON5RF.jpg",
        portada: "./Persona5Royale/PERSON5RL.png"
    },
    {
        id: "GHOSTT",
        titulo: "Ghost of Tsushima",
        anio: "2020",
        plataformas: ["PS4","PS5"],
        generos: ["Acción","Aventura","Sandbox"],
        banner: "./Ghostofsushima/GHOSTTF.png",
        portada: "./Ghostofsushima/GHOSTTL.png"
    },
    {
        id: "NIOH2",
        titulo: "Ni-oh 2",
        anio: "2020",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Acción","Hack and slash","Soulslike"],
        banner: "./NIOH2/NIOH2F.png",
        portada: "./NIOH2/NIOH2L.png"
    },
    {
        id: "SACKBOYABA",
        titulo: "Sackboy:(A Big Adventure)",
        anio: "2020",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Plataformas","Aventura"],
        banner: "./SackboyABigAdventure/SACKBOYABAF.jpg",
        portada: "./SackboyABigAdventure/SACKBOYABAL.png"
    },
    {
        id: "MLB20",
        titulo: "MLB 20: The Show",
        anio: "2020",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Deportes","Simulación"],
        banner: "./MLB20TheShow/MLB20F.png",
        portada: "./MLB20TheShow/MLB20L.png"
    },
    {
        id: "13SENAR",
        titulo: "13 Sentinels: Aegis Rim",
        anio: "2020",
        plataformas: ["PS4","PS5","SWITCH","SWITCH2"],
        generos: ["Aventura narrativa","Tactico"],
        banner: "./13SentinelsAegisRim/13SENARF.jpg",
        portada: "./13SentinelsAegisRim/13SENARL.png"
    },
    {
        id: "DEMONSSR",
        titulo: "Demon's Souls (Remake)",
        anio: "2020",
        plataformas: ["PS5"],
        generos: ["Soulslike","Acción","RPG"],
        banner: "./DemonsSoulsRemake/DEMONSSRF.jpg",
        portada: "./DemonsSoulsRemake/DEMONSSRL.jpg"
    },
    {
        id: "GODF",
        titulo: "Godfall",
        anio: "2020",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","PC"],
        generos: ["Multiplayer","Acción","Looter"],
        banner: "./Godfall/GODFF.png",
        portada: "./Godfall/GODFL.png"
    },
    {
        id: "DREAMS",
        titulo: "Dreams",
        anio: "2020",
        plataformas: ["PS4","PS5"],
        generos: ["Sandbox","Aventura"],
        banner: "./Dreams/DREAMSF.jpg",
        portada: "./Dreams/DREAMSL.png"
    },
    {
        id: "BUGS",
        titulo: "Bugsnax",
        anio: "2020",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["Colección","Aventura","Puzzle"],
        banner: "./Bugsnax/BUGSF.png",
        portada: "./Bugsnax/BUGSL.png"
    },
    {
        id: "ASTROP",
        titulo: "Astro's Playroom",
        anio: "2020",
        plataformas: ["PS5"],
        generos: ["Colección","Aventura","Plataformas"],
        banner: "./AstrosPlayroom/ASTROPSF.jpg",
        portada: "./AstrosPlayroom/ASTROPSL.png"
    },
    {
        id: "DEATHL",
        titulo: "Deathloop",
        anio: "2021",
        plataformas: ["PS5","XBOXSERIES","PC"],
        generos: ["FPS","Sigilo","Acción"],
        banner: "./Deathloop/DEATHLF.jpg",
        portada: "./Deathloop/DEATHLL.png"
    },
    {
        id: "KENABS",
        titulo: "Kena: Bridge of Spirits",
        anio: "2021",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","PC"],
        generos: ["Plataformas","Aventura","Hack and slash"],
        banner: "./KenaBridgeofSpirits/KENABSF.png",
        portada: "./KenaBridgeofSpirits/KENABSL.png"
    },
    {
        id: "RETURNAL",
        titulo: "Returnal",
        anio: "2021",
        plataformas: ["PS5","PC"],
        generos: ["Roguelike","Acción","TPS"],
        banner: "./Returnal/RETURNALF.png",
        portada: "./Returnal/RETURNALL.jpg"
    },
    {
        id: "SOLARA",
        titulo: "Solar Ash",
        anio: "2021",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["Plataformas","Acción","Aventura"],
        banner: "./SolarAsh/SOLARAF.jpg",
        portada: "./SolarAsh/SOLARAL.png"
    },
    {
        id: "CHICORY",
        titulo: "Chicory: A Colorful Tale",
        anio: "2021",
        plataformas:["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"], 
        generos: ["Puzzle","Aventura"],
        banner: "./ChicoryaColorfulTale/CHICORYF.jpg",
        portada: "./ChicoryaColorfulTale/CHICORYL.png"
    },
    {
        id: "DESTRUCTIONALL",
        titulo: "Destruction AllStars",
        anio: "2021",
        plataformas:["PS5"], 
        generos: ["Carreras","Multiplayer","Acción"],
        banner: "./DestructionAllStars/DESTRUCTIONALLF.jpg",
        portada: "./DestructionAllStars/DESTRUCTIONALLL.png"
    },
    {
        id: "GHOSTTD",
        titulo: "Ghost of Tsushima: Director's Cut",
        anio: "2021",
        plataformas: ["PS5","PC"],
        generos: ["Acción","Aventura","Sandbox"],
        banner: "./GhostofsushimaD/GHOSTTDF.jpg",
        portada: "./GhostofsushimaD/GHOSTTDL.jpg"
    },
    {
        id: "FIST",
        titulo: "F.I.S.T.: Forged In Shadow Torch",
        anio: "2021",
        plataformas:["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"], 
        generos: ["Metroidvania","Plataformas","Beat 'em up"],
        banner: "./FIST/FISTF.png",
        portada: "./FIST/FISTL.png"
    },
    {
        id: "DEATHSTRAD",
        titulo: "Death Stranding: Director's Cut",
        anio: "2021",
        plataformas: ["PS5","XBOXSERIES ","PC"],
        generos: ["Acción","Aventura","Sandbox"],
        banner: "./DeathStrandingDirectorsCut/DEATHSTRADF.jpg",
        portada: "./DeathStrandingDirectorsCut/DEATHSTRADL.png"
    },
    {
        id: "MOSS2",
        titulo: "Moss: Book II",
        anio: "2022",
        plataformas: ["PSVR","PSVR2 ","VR"],
        generos: ["Puzzle","Aventura","Plataformas"],
        banner: "./MossBook2/MOSS2F.png",
        portada: "./MossBook2/MOSS2L.jpg"
    },
    {
        id: "HFW",
        titulo: "Horizon Forbidden West",
        anio: "2022",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Sandbox","Aventura","Acción"],
        banner: "./HorizonForbiddenWest/HFWF.jpg",
        portada: "./HorizonForbiddenWest/HFWL.png"
    },
    {
        id: "STRAY",
        titulo: "Stray",
        anio: "2022",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["Puzzle","Aventura","Plataformas"],
        banner: "./Stray/STRAYF.png",
        portada: "./Stray/STRAYL.jpg"
    },
    {
        id: "SIFU",
        titulo: "Sifu",
        anio: "2022",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC","MOBILE"],
        generos: ["Beat 'em up","Acción","Roguelike"],
        banner: "./Sifu/SIFUF.png",
        portada: "./Sifu/SIFUL.png"
    },
    {
        id: "GT7",
        titulo: "Gran Turismo 7",
        anio: "2022",
        plataformas: ["PS4","PS5","PSVR2","PC"],
        generos: ["Conducción","Simulación","Deportes"],
        banner: "./GranTurismo7/GT7F.jpg",
        portada: "./GranTurismo7/GT7L.png"
    },
    {
        id: "GHOSTWIRET",
        titulo: "Ghostwire: Tokyo",
        anio: "2022",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","PC"],
        generos: ["Aventura","Acción","Terror"],
        banner: "./GhostwireTokyo/GHOSTWIRETF.jpg",
        portada: "./GhostwireTokyo/GHOSTWIRETL.jpg"
    },
    {
        id: "BABYLONSF",
        titulo: "Babylon's Fall",
        anio: "2022",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Multiplayer","Acción","Looter"],
        banner: "./BabylonsFall/BABYLONSFF.png",
        portada: "./BabylonsFall/BABYLONSFL.png"
    },
    {
        id: "MLB21",
        titulo: "MLB 21: The Show",
        anio: "2021",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["Deportes","Simulación"],
        banner: "./MLB21TheShow/MLB21F.png",
        portada: "./MLB21TheShow/MLB21L.jpg"
    },
    {
        id: "MLB22",
        titulo: "MLB 22: The Show",
        anio: "2022",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["Deportes","Simulación"],
        banner: "./MLB22TheShow/MLB22F.png",
        portada: "./MLB22TheShow/MLB22L.png"
    },
    {
        id: "TLOUP1",
        titulo: "The Last Of Us Part I",
        anio: "2022",
        plataformas: ["PS5","PC"],
        generos: ["Survival Horror","Aventura","Acción"],
        banner: "./TheLastOfUsPart1/TLOUP1F.jpg",
        portada: "./TheLastOfUsPart1/TLOUP1L.png"
    },
    {
        id: "TCHIA",
        titulo: "Tchia",
        anio: "2024",
        plataformas: ["PS4","PS5","XBOXSERIES","SWITCH","SWITCH2","PC"],
        generos: ["Aventura","Sandbox","Puzzle"],
        banner: "./Tchia/TCHIAF.png",
        portada: "./Tchia/TCHIAL.jpg"
    },
    {
        id: "VALKYRIEE",
        titulo: "Valkyrie Elysium",
        anio: "2022",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Hack and Slash","RPG","Acción"],
        banner: "./ValkyrieElysium/VALKYRIEEF.png",
        portada: "./ValkyrieElysium/VALKYRIEEL.png"
    },
    {
        id: "HCOTM",
        titulo: "Horizon Call of the Mountain",
        anio: "2023",
        plataformas: ["PSVR2"],
        generos: ["Aventura","VR","Acción"],
        banner: "./HorizonCallOfTheMountain/HCOTMF.png",
        portada: "./HorizonCallOfTheMountain/HCOTML.jpg"
    },
    {
        id: "FCXVI",
        titulo: "Final Fantasy XVI",
        anio: "2023",
        plataformas: ["PS5","PC"],
        generos: ["RPG","Hack and slash","Acción"],
        banner: "./FinalFantasyXVI/FCXVIF.png",
        portada: "./FinalFantasyXVI/FCXVIL.png"
    },
    {
        id: "FORSPOKEN",
        titulo: "Forspoken",
        anio: "2023",
        plataformas: ["PS5","PC"],
        generos: ["RPG","Parkour","Sandbox"],
        banner: "./Forspoken/FORSPOKENF.png",
        portada: "./Forspoken/FORSPOKENL.jpg"
    },
    {
        id: "SYNAPSE",
        titulo: "Synapse",
        anio: "2023",
        plataformas: ["PSVR2"],
        generos: ["FPS","Roguelike","VR"],
        banner: "./Synapse/SYNAPSEF.jpg",
        portada: "./Synapse/SYNAPSEL.jpg"
    },
    {
        id: "HUMANITY",
        titulo: "Humanity",
        anio: "2023",
        plataformas: ["PS4","PS5","XBOXONE","XBOXSERIES","PC"],
        generos: ["Puzzle","Estrategia","Plataformas"],
        banner: "./Humanity/HUMANITYF.png",
        portada: "./Humanity/HUMANITYL.png"
    },
    {
        id: "SALTTF",
        titulo: "Season: A Letter to the Future",
        anio: "2023",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Aventura narrativa","Puzzle"],
        banner: "./SeasonALettertotheFuture/SALTTFF.jpg",
        portada: "./SeasonALettertotheFuture/SALTTFL.jpg"
    },
    {
        id: "TDPSVRF",
        titulo: "The Dark Pictures: Switchback VR",
        anio: "2023",
        plataformas: ["PSVR2"],
        generos: ["Terror","VR","Shooter"],
        banner: "./TheDarkPicturesSwitchbackVR/TDPSVRF.png",
        portada: "./TheDarkPicturesSwitchbackVR/TDPSVRL.png"
    },
    {
        id: "ETERNIGHTS",
        titulo: "Eternights",
        anio: "2023",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Hack and slash","Acción"],
        banner: "./Eternights/ETERNIGHTSF.png",
        portada: "./Eternights/ETERNIGHTSL.png"
    },
    {
        id: "FFVIIREBIRTH",
        titulo: "Final Fantasy VII Rebirth",
        anio: "2024",
        plataformas: ["PS5","XBOXSERIES","SWITCH2","PC"],
        generos: ["Acción","RPG","Aventura"],
        banner: "./FinalFantasyVIIR/FFVIIREBIRTHF.png",
        portada: "./FinalFantasyVIIR/FFVIIREBIRTHL.png"
    },
    {
        id: "ASTROBOT",
        titulo: "Astro Bot",
        anio: "2024",
        plataformas: ["PS5"],
        generos: ["Plataformas","Acción","Aventura"],
        banner: "./Astrobot/ASTROBOTF.png",
        portada: "./Astrobot/ASTROBOTL.png"
    },
    {
        id: "STELLARBLADE",
        titulo: "Stellar Blade",
        anio: "2024",
        plataformas: ["PS5","PC"],
        generos: ["Hack and slash","Acción","Aventura"],
        banner: "./StellarBlade/STELLARBLF.png",
        portada: "./StellarBlade/STELLARBLL.png"
    },
    {
        id: "ROTR",
        titulo: "Rise of the Ronin",
        anio: "2024",
        plataformas: ["PS5","PC"],
        generos: ["RPG","Acción","Sandbox"],
        banner: "./RiseoftheRonin/ROTRF.png",
        portada: "./RiseoftheRonin/ROTRL.png"
    },
    {
        id: "TLOU2R",
        titulo: "The Last of Us Part II Remastered",
        anio: "2024",
        plataformas: ["PS5","PC"],
        generos: ["Survival Horror","Aventura","Acción"],
        banner: "./TheLastofUsParte2R/TLOU2RF.jpg",
        portada: "./TheLastofUsParte2R/TLOU2RL.jpg"
    },
    {
        id: "SH2R",
        titulo: "Silent Hill 2 (Remake)",
        anio: "2024",
        plataformas: ["PS5","XBOXSERIES","PC"],
        generos: ["Survival Horror","Terror","Puzzle"],
        banner: "./SilentHill2R/SH2RF.jpg",
        portada: "./SilentHill2R/SH2RL.jpg"
    },
    {
        id: "BLACKMYTHW",
        titulo: "Black Myth: Wukong",
        anio: "2024",
        plataformas: ["PS5","XBOXSERIES","PC"],
        generos: ["Hack and slash","Acción","RPG"],
        banner: "./BlackMythWukong/BLACKMYTHWF.png",
        portada: "./BlackMythWukong/BLACKMYTHWL.png"
    },
    {
        id: "GRANBLUEFR",
        titulo: "Granblue Fantasy: Relink",
        anio: "2024",
        plataformas: ["PS4","PS5","PC"],
        generos: ["Multiplayer","Acción","RPG"],
        banner: "./GranblueFantasyRelink/GRANBLUEFRF.png",
        portada: "./GranblueFantasyRelink/GRANBLUEFRL.png"
    },
    {
        id: "PACIFICDRIVE",
        titulo: "Pacific Drive",
        anio: "2024",
        plataformas: ["PS5","PC"],
        generos: ["Supervivencia","Conducción","Roguelike"],
        banner: "./PacificDrive/PACIFICDRF.png",
        portada: "./PacificDrive/PACIFICDRL.jpg"
    },
    {
        id: "HELLDIVERS2",
        titulo: "Helldivers 2",
        anio: "2024",
        plataformas: ["PS5","XBOXSERIES","PC"],
        generos: ["TPS","Acción","Multiplayer"],
        banner: "./Helldivers2/HELLDIVERS2F.png",
        portada: "./Helldivers2/HELLDIVERS2L.jpg"
    },
    {
        id: "FOAMSTARS",
        titulo: "Foamstars",
        anio: "2024",
        plataformas: ["PS4","PS5"],
        generos: ["TPS","Party","Multiplayer"],
        banner: "./Foamstars/FOAMSTARSF.png",
        portada: "./Foamstars/FOAMSTARSL.png"
    },
    {
        id: "CONCORD",
        titulo: "Concord",
        anio: "2024",
        plataformas: ["PS5","PC"],
        generos: ["FPS","Acción","Multiplayer"],
        banner: "./Concord/CONCORDF.png",
        portada: "./Concord/CONCORDL.png"
    },
    {
        id: "METROA",
        titulo: "Metro Awakening",
        anio: "2025",
        plataformas: ["PSVR2","VR"],
        generos: ["FPS","Survival horror","Sigilo"],
        banner: "./MetroAwakening/METROAF.jpg",
        portada: "./MetroAwakening/METROAL.png"
    },
    {
        id: "MONSTERHW",
        titulo: "Monster Hunter Wilds",
        anio: "2025",
        plataformas: ["PS5","XBOXSERIES","PC"],
        generos: ["Acción","RPG","Multiplayer"],
        banner: "./MonsterHunterWilds/MONSTERHWF.png",
        portada: "./MonsterHunterWilds/MONSTERHWL.png"
    }
];
   
     

