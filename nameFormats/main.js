import { canvasTextOrientation } from "@/app/files/leftPanel/ThumbnailGenerator"
import { types } from "./fields"
import { canvasConditionText, canvasCountText, canvasFieldsImage, canvasFieldsText, canvasSimpleText } from "./formatText"

const plainText = {
    name: "PlainText",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | " },
        { type: types.text, length: 92, width: 100 }
    ]
}

const factorKubata = {
    name: "Factor Kubata",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Factor Kubata ", width: 20 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 70, width: 67 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
    ]
}

const videoEncoder = {
    name: "Video Encoder",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | " },
        { type: types.block, char: "Video Encoder ", width: 18 },
        { type: types.count, width: 2 },
        { type: types.block, char: " ", width: 1 },
        { type: types.select, options: [ "Bash", "Web" ], width: 15 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, width: 40 },
    ]
}

const portfolio = {
    name: "Portfolio Mario Torres",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Portfolio ", width: 20 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 70, width: 70 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 1 },
        { type: types.count, width: 2 },
        { type: types.block, char: " | ", width: 1 },
    ]
}

const future0 = {
    name: "Future: 0",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Future: 0 ", width: 20 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 70, width: 70 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 1 },
        { type: types.count, width: 2 },
        { type: types.block, char: " | ", width: 1 },
    ]
}

const Scrapborn = {
    name: "Scrapborn",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Scrapborn ", width: 20 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 67, width: 67 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
    ],
    thumbnail: {
        bg: "images\\Scrapborn.png",
        texts: [ 
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "No talking", 120 ),
            canvasFieldsText( { x: 1920-490, y: 30, orientation: canvasTextOrientation.rightTop }, [6], 120),
            canvasCountText( { x: 1920-30, y: 30, orientation: canvasTextOrientation.rightTop }, 7, 120 ),
            canvasSimpleText( { x: 30, y: 30, orientation: canvasTextOrientation.leftTop }, "Programando", 120 )
        ],
        videoTexts: []
    }
}

const YaSido = {
    name: "YaSido",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " YaSido ", width: 20 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 70, width: 67 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
    ],
    thumbnail: {
        bg: "images\\YaSido.jpg",
        texts: [ 
            canvasFieldsText( { x: 0, y: 30, orientation: canvasTextOrientation.leftTop }, [2], 150),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "No talking", 120 ),
            canvasFieldsText( { x: 1920-220, y: 30, orientation: canvasTextOrientation.rightTop }, [6], 120),
            canvasCountText( { x: 1920-30, y: 30, orientation: canvasTextOrientation.rightTop }, 7, 120 ),
            canvasSimpleText( { x: 1920-50, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, "Programando", 120 )
        ],
        videoTexts: []
    }
}

const lol = {
    name: "League of Legends",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | " },
        { type: types.text, length: 3, width: 5 },
        { type: types.block, char: " | " },
        { type: types.select, options: [ "Normal", "SoloQ", "FlexQ", "Ranked5s", "ARAM", "ARAM CHAOS", "Arena", "Arena 3v3", "SCRIM" ], width: 15 },
        { type: types.block, char: " | " },
        { type: types.text, length: 12, width: 15 },
        { type: types.block, char: " " },
        { type: types.select, options: [ "", "Top", "Jungla", "Medio", "Tirador", "Soporte" ], width: 11 },
        { type: types.block, char: " | " },
        { type: types.select, options: [ "Victoria", "Derrota", "1 Puesto", "2 Puesto", "3 Puesto", "4 Puesto", "5 Puesto", "6 Puesto", "7 Puesto", "8 Puesto" ], width: 11 },
        { type: types.block, char: " | " },
        { type: types.number, width: 5  },
        { type: types.block, char: "/" },
        { type: types.number, width: 5  },
        { type: types.block, char: "/" },
        { type: types.number, width: 5  },
        { type: types.block, char: " | " },
        { type: types.select, options: [ "", "Hierro", "Bronce", "Plata", "Oro", "Platino", "Esmeralda", "Diamante", "Master" ], width: 14 },
        { type: types.block, char: " " },
        { type: types.select, options: [ "", "IV", "III", "II", "I" ], width: 7  },
        { type: types.block, char: " | " },
        { type: types.select, options: [ "", "Mods" ], width: 9  },
    ],
    thumbnail: {
        bg: "https://img2.wikia.nocookie.net/__cb20141106230719/leagueoflegends/images/d/d3/Summoners_rift_platform.png",
        //bg: "images\\ARAM-Mayhem-Changes-LoL.jpg",
        texts: [ 
            canvasFieldsText( { x: 1920-30, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, [4], 150),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "No talking", 90 ),
        ],
        videoTexts: [
            canvasFieldsText( { y: 200, orientation: canvasTextOrientation.centerMiddle }, [8], 80),
            canvasFieldsImage( { y: 300, offsetX: -120, orientation: canvasTextOrientation.centerMiddle }, "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/champion/@1.png", 6, { x: 240, y: 240 } ),
            canvasFieldsText( { y: 650, orientation: canvasTextOrientation.centerMiddle }, [10], 80),            
            canvasFieldsText( { y: 800, orientation: canvasTextOrientation.centerMiddle }, [12,13,14,15,16], 80),
        ]
    }
}

const minecraftSmpMarte= {
    name: "Minecraft SMP Marte",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Minecraft | SMP Marte", width: 30 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 80, width: 60 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 1 },
        { type: types.count, width: 2 },
        { type: types.block, char: " | ", width: 1 },
    ]
}

const minecraftSkyblockHypixel= {
    name: "Skyblock Hypixel",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Skyblock Hypixel", width: 30 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 80, width: 60 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
    ],
    thumbnail: {
        bg: "images\\HypixelSkyblock.webp",
        texts: [ 
            canvasFieldsText( { x: 0, y: 30, orientation: canvasTextOrientation.leftTop }, [2], 150),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "No talking", 120 ) ,
            canvasFieldsText( { x: 1920-490, y: 30, orientation: canvasTextOrientation.rightTop }, [6], 120),
            canvasCountText( { x: 1920-30, y: 30, orientation: canvasTextOrientation.rightTop }, 7, 120 )
        ],
        videoTexts: []
    }
}

const minecraftCobblemon = {
    name: "Minecraft Cobblemon",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Minecraft | Cobblemon", width: 30 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 80, width: 60 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 1 },
        { type: types.count, width: 2 },
        { type: types.block, char: " | ", width: 1 },
    ],
    thumbnail: {
        bg: "https://i.redd.it/cobbletowns-a-data-pack-that-adds-custom-pok%C3%A9mon-themed-v0-yg0p0ed3hx0d1.png?width=2880&format=png&auto=webp&s=c7616e67e29d623934cfd1d9ef8b2bc360417ece",
        texts: [ 
            canvasSimpleText( { x: 30, y: 30, orientation: canvasTextOrientation.leftTop }, "Minecraft Cobbleverse", 150),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "No talking", 120 ) ,
            canvasCountText( { x: 1920-30, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, 7, 120 )
        ],
    }
}

const minecraftProminence2 = {
    name: "MinecraftProminence2",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Minecraft | Prominence 2", width: 31 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 80, width: 61 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 2 },
        { type: types.block, char: " | ", width: 1 },
    ],
    thumbnail: {
        bg: "https://i.redd.it/cobbletowns-a-data-pack-that-adds-custom-pok%C3%A9mon-themed-v0-yg0p0ed3hx0d1.png?width=2880&format=png&auto=webp&s=c7616e67e29d623934cfd1d9ef8b2bc360417ece",
        texts: [ 
            canvasSimpleText( { x: 30, y: 30, orientation: canvasTextOrientation.leftTop }, "Minecraft Cobbleverse", 150),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "No talking", 120 ) ,
            canvasCountText( { x: 1920-30, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, 7, 120 )
        ],
    }
}

const wizardWithAGun = {
    name: "Wizard with a Gun",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Wizard with a Gun ", width: 30 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 70, width: 60 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 1 },
        { type: types.count, width: 2 },
        { type: types.block, char: " | ", width: 1 },
    ]
}

const megabonk = {
    name: "Megabonk",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: "Megabonk ", width: 30 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 70, width: 57 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
    ],
    thumbnail: {
        bg: "images\\megabonk-pc-steam-wallpaper-2.jpg",
        texts: [
            canvasFieldsText( { x: 30, y: 30, orientation: canvasTextOrientation.leftTop }, [2], 150),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "No talking", 90 ),
            canvasFieldsText( { x: 1920-250, y: 30, orientation: canvasTextOrientation.rightTop }, [6], 120),
            canvasCountText( { x: 1920-30, y: 30, orientation: canvasTextOrientation.rightTop }, 7, 120 )
        ],
        videoTexts: []
    }
    
}

const brotato = {
    name: "Brotato",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: "Brotato ", width: 10 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.select, options: [ "Dificultad 1", "Dificultad 2", "Dificultad 3", "Dificultad 4", "Dificultad 5", "Pesadilla", ], width: 12 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.select, width: 12, options: [ "", "Anciano", "Aprendiz", "Artificiero", "Bebé", "Buzo", "Capitán", "Cazador", "Ciborg", "Cocinero", "Comerciante de armas", "Conductor veloz", "Criatura", "Críptido", "Curioso", "Demonio", "Doctor", "Druida", "Empresario", "Enano", "Estrella de la suerte", "Equilibrado", "Explorador", "Fantasma", "Fuerte", "Gladiador", "Glotón", "Glem", "Gritón", "Gánster", "Ingeniero", "Jack", "Lich", "Loco", "Luchador", "Mago", "Manco", "Masoquista", "Mecánico", "Multiusos", "Mutante", "Ogro", "Pacifista", "Pirata", "Rebelde", "Rey", "Romántico", "Sabor", "Salvaje", "Senderista", "Soldado", "Streamer", "Tecnomago", "Toro", "Una Mano", "Vagabundo", "Vampiro", "Versátil"] },
        { type: types.block, char: " ", width: 1 },
        { type: types.select, width: 12, options: [ "", "Anciano", "Aprendiz", "Artificiero", "Bebé", "Buzo", "Capitán", "Cazador", "Ciborg", "Cocinero", "Comerciante de armas", "Conductor veloz", "Criatura", "Críptido", "Curioso", "Demonio", "Doctor", "Druida", "Empresario", "Enano", "Estrella de la suerte", "Equilibrado", "Explorador", "Fantasma", "Fuerte", "Gladiador", "Glotón", "Glem", "Gritón", "Gánster", "Ingeniero", "Jack", "Lich", "Loco", "Luchador", "Mago", "Manco", "Masoquista", "Mecánico", "Multiusos", "Mutante", "Ogro", "Pacifista", "Pirata", "Rebelde", "Rey", "Romántico", "Sabor", "Salvaje", "Senderista", "Soldado", "Streamer", "Tecnomago", "Toro", "Una Mano", "Vagabundo", "Vampiro", "Versátil"] },
        { type: types.block, char: " ", width: 1 },
        { type: types.select, width: 12, options: [ "", "Anciano", "Aprendiz", "Artificiero", "Bebé", "Buzo", "Capitán", "Cazador", "Ciborg", "Cocinero", "Comerciante de armas", "Conductor veloz", "Criatura", "Críptido", "Curioso", "Demonio", "Doctor", "Druida", "Empresario", "Enano", "Estrella de la suerte", "Equilibrado", "Explorador", "Fantasma", "Fuerte", "Gladiador", "Glotón", "Glem", "Gritón", "Gánster", "Ingeniero", "Jack", "Lich", "Loco", "Luchador", "Mago", "Manco", "Masoquista", "Mecánico", "Multiusos", "Mutante", "Ogro", "Pacifista", "Pirata", "Rebelde", "Rey", "Romántico", "Sabor", "Salvaje", "Senderista", "Soldado", "Streamer", "Tecnomago", "Toro", "Una Mano", "Vagabundo", "Vampiro", "Versátil"] },
        { type: types.block, char: " ", width: 1 },
        { type: types.select, width: 12, options: [ "", "Anciano", "Aprendiz", "Artificiero", "Bebé", "Buzo", "Capitán", "Cazador", "Ciborg", "Cocinero", "Comerciante de armas", "Conductor veloz", "Criatura", "Críptido", "Curioso", "Demonio", "Doctor", "Druida", "Empresario", "Enano", "Estrella de la suerte", "Equilibrado", "Explorador", "Fantasma", "Fuerte", "Gladiador", "Glotón", "Glem", "Gritón", "Gánster", "Ingeniero", "Jack", "Lich", "Loco", "Luchador", "Mago", "Manco", "Masoquista", "Mecánico", "Multiusos", "Mutante", "Ogro", "Pacifista", "Pirata", "Rebelde", "Rey", "Romántico", "Sabor", "Salvaje", "Senderista", "Soldado", "Streamer", "Tecnomago", "Toro", "Una Mano", "Vagabundo", "Vampiro", "Versátil"] },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Oleada ", width: 10 },
        { type: types.text, length: 3, width: 6 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
    ],
    thumbnail: {
        bg: "images\\1358941.png",
        texts: [ 
            canvasFieldsText( { x: 1920-30, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, [2], 150),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "No talking", 90 ),
            canvasCountText( { x: 1920-30, y: 30, orientation: canvasTextOrientation.rightTop }, 18, 120 )
        ],
        videoTexts: []
    }
}

const lolDemaciaRising = {
    name: "LoL Demacia Rising",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " LoL Demacia Rising ", width: 20 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 60, width: 57 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
    ]
}

const dispatch = {
    name: "Dispatch",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Dispatch ", width: 20 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 70, width: 67 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
    ]
}

const circuitoTormenta = {
    name: "Circuito Tormenta",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Circuito tormenta ", width: 30 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 60, width: 57 },
        { type: types.block, char: " | ", width: 1 },
    ]
}

const BaldusGate3 = {
    name: "Baldurs Gate 3",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " BG3 ", width: 5 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.select, options: [ "Acto1", "Acto2", "Acto3" ], width: 10 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 82, width: 85 },

    ]
}

const silksong = {
    name: "Hollow Knight Silksong",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " HK Silksong ", width: 15 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 75, width: 74 },

    ]
}

const REPO = {
    name: "REPO",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " REPO", width: 15 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.select, options: [ "Solo", "Duo", "Trio", "Squad", "5 Jugadores" ], width: 11 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 69, width: 69 },
    ]
}

const darkestDungeon = {
    name: "Darkest Dungeon",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " Darkest Dungeon ", width: 23 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.block, char: " Semanas: ", width: 12 },
        { type: types.text, length: 6, width: 6 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 69, width: 53 },
    ],
    thumbnail: {
        bg: "images\\21darkestdungeonb.webp",
        texts: [
            canvasFieldsText( { x: 30, y: 30, orientation: canvasTextOrientation.leftTop }, [1], 150),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "No talking", 90 ),
            canvasFieldsText( { x: 1920-300, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, [5], 120),
            canvasCountText( { x: 1920-30, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, 6, 120 )
        ],
        videoTexts: []
    }
}

const cryptMaster = {
    name: "CryptMaster",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " CryptMaster ", width: 23 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 75, width: 65 },
    ],
    thumbnail: {
        bg: "images\\cryptmaster.webp",
        texts: [
            canvasFieldsText( { x: 30, y: 30, orientation: canvasTextOrientation.leftTop }, [1], 150),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "Gameplay", 90 ),
            canvasFieldsText( { x: 1920-300, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, [2], 120),
            canvasCountText( { x: 1920-30, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, 3, 120 )
        ],
        videoTexts: []
    }
}

const zeroParades = {
    name: "Zero Parades",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " Zero Parades ", width: 18 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 75, width: 75 },
    ],
    thumbnail: {
        bg: "images\\21darkestdungeonb.webp",
        texts: [
            canvasFieldsText( { x: 30, y: 30, orientation: canvasTextOrientation.leftTop }, [1], 150),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "No talking", 90 ),
            canvasFieldsText( { x: 1920-300, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, [5], 120),
            canvasCountText( { x: 1920-30, y: 1080-30, orientation: canvasTextOrientation.rightBottom }, 6, 120 )
        ],
        videoTexts: []
    }
}

const dontSTarve = {
    name: "Dont Starve Together",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " Dont Starve Together ", width: 28 },
        { type: types.block, char: " #", width: 2 },
        { type: types.count, width: 4 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 75, width: 67 },
    ],
    thumbnail: {
        bg: "https://clan.akamai.steamstatic.com/images/6835324/7d8af81023ac623f736cadd556bea01c7a75e12b_400x225.png",
        texts: [
            canvasFieldsText( { x: 30, y: 30, orientation: canvasTextOrientation.leftTop }, [1], 120),
            canvasConditionText( { x: 30, y: 1080-30, orientation: canvasTextOrientation.leftBottom }, "isCom", "COM", "GAMEPLAY", 90 ),
            canvasCountText( { x: 1920-30, y: 30, orientation: canvasTextOrientation.rightTop }, 3, 100 )
        ],
        videoTexts: []
    }
}


const mierdiJuegosMultijugador = {
    name: "MierdiJuegos Multijugador",
    fields: [
        { type: types.createDate, length: 8, width: 0 },
        { type: types.block, char: " Juegos Random Multijugador ", width: 40 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.select, options: [ "Supper Battle Golf", "Barony", "Lethal Company", "Gartic phone" ], width: 20 },
        { type: types.block, char: " | ", width: 1 },
        { type: types.text, length: 69, width: 48 },
    ]

}

export const nameFormatList = [
    plainText,
    factorKubata,
    videoEncoder,
    portfolio,
    future0,
    Scrapborn,
    YaSido,
    lol,
    minecraftSmpMarte,
    minecraftSkyblockHypixel,
    minecraftCobblemon,
    minecraftProminence2,
    wizardWithAGun,
    megabonk,
    brotato,
    lolDemaciaRising,
    dispatch,
    circuitoTormenta,
    BaldusGate3,
    silksong,
    REPO,
    darkestDungeon,
    cryptMaster,
    zeroParades,
    dontSTarve,
    mierdiJuegosMultijugador
]

export function valuesFromFormat( format, fileName ) {
    const values = [];

    let lastValueCharacterIndex = 0;
    format.fields.forEach( ( field, index ) => {
        if ( field.type == types.createDate )  {
            const value = fileName.substr( lastValueCharacterIndex, lastValueCharacterIndex + 10 );
            const length = value.indexOf("(") != -1 ? ( fileName.indexOf(")") + 1 ) : 8;
            values[index] = fileName.substr( lastValueCharacterIndex, length );
            lastValueCharacterIndex += length;
        }else if ( field.type == types.block )  {
            values[index] = fileName.substr( lastValueCharacterIndex, field.char.length )
            lastValueCharacterIndex += field.char.length;
        }else if ( field.type == types.text || field.type == types.number || field.type == types.block )  {
            const nextField = format.fields[index+1];
            if ( nextField == null ) {
                values[index] = fileName.substr( lastValueCharacterIndex, fileName.length - lastValueCharacterIndex );
            }else{
                if ( nextField.type != types.block ) {
                    alert("Estupido")
                }
                const rest = fileName.substr( lastValueCharacterIndex, fileName.length );
                const length = rest.indexOf( nextField.char ) == -1 ? fileName.length - lastValueCharacterIndex : rest.indexOf( nextField.char );
                values[index] = fileName.substr( lastValueCharacterIndex, length )
                lastValueCharacterIndex += length;
            }
        }else if ( field.type == types.select ) {
            let optionMaxLength = 0; 
            let optionMaxIndex = -1;
            field.options.forEach( (option, index) => {
                const length = fileName.indexOf( option );
                if ( length != -1 && length > optionMaxLength ) {
                    optionMaxLength = length;
                    optionMaxIndex = index;
                }
            } )

            if ( optionMaxIndex != -1 ) {                
                const option = field.options[optionMaxIndex];
                values[index] = fileName.substr( lastValueCharacterIndex, option.length )
                lastValueCharacterIndex += option.length;
            }else{
                values[index] = fileName.substr( lastValueCharacterIndex, fileName.length - lastValueCharacterIndex )
                lastValueCharacterIndex += fileName.length - lastValueCharacterIndex;
            }

        }
    });

    return values;
}


export function toYoutubeName( fileName ) {
    
    fileName = fileName.replaceAll( /(▼)[\w_]*/g, "" );
    
    if( fileName.indexOf("║") != -1 ) {
        fileName = fromFileNamePath( fileName );
    }

    fileName = fileName.split(".")[0];
    const index = fileName.indexOf(")") == -1 ? 8 : fileName.indexOf(")") + 1;
    const date = fileName.substr(0, 8 );
    fileName = fileName.substr(index) + " | " + date;
    
    fileName = fileName.replaceAll( /([›])\w+/g, "" );

    fileName = fileName.replaceAll( /(\|(\s*\|)+)/g, "|" );
    fileName = fileName.replaceAll( /\s{2,}/g, " " );
    fileName = fileName.replaceAll( /^[\s\|]*/g, "" );
    fileName = fileName.replaceAll( /[\s\|]*$/g, "" );

    return fileName;
}

export function toFileNamePath( fileName ) {
    fileName = fileName.replaceAll(" ", "_").replaceAll("|", "║").replaceAll("<", "≤").replaceAll(">", "≥").replaceAll(":", "░")
    fileName = fileName.replaceAll("\"", "▀").replaceAll("/", "⌠").replaceAll("\\", "⌡").replaceAll("?", "¿").replaceAll("*", "■")
    return fileName;
}

export function fromFileNamePath( fileName ) {
    fileName = fileName.replaceAll("_", " ").replaceAll("║", "|").replaceAll("≤", "<").replaceAll("≥", ">").replaceAll("░", ":")
    fileName = fileName.replaceAll("▀", "\"").replaceAll("⌠", "/").replaceAll("⌡", "\\").replaceAll("¿", "?").replaceAll("■", "*")
    return fileName;
}

