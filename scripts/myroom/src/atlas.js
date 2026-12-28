// Where each small picture sits on the 2048 decal sheet, shared by the modeller and the page: [x, y, w, h]
export const D = {
  desk: [0, 0, 1024, 480], pad: [1040, 0, 640, 400], clock: [1690, 0, 340, 340], cal: [1690, 350, 200, 170], alarm: [1900, 350, 140, 140],
  paint: [0, 490, 640, 480], lapkeys: [650, 490, 560, 340], switch: [1220, 490, 300, 110], sofa: [1220, 610, 10, 10],
  bTiny: [1540, 530, 60, 420], b100: [1610, 530, 60, 420], b100c: [1680, 530, 280, 420], bI1: [650, 840, 420, 56], bI2: [650, 900, 420, 56], bI3: [650, 960, 420, 56],
  mango: [1080, 840, 200, 160], water: [1290, 840, 200, 160], lemon: [1080, 1010, 200, 160], tissue: [1290, 1010, 240, 130], mono: [1540, 960, 420, 240],
  bolster: [0, 980, 640, 200], rug: [0, 1190, 640, 320], stool: [650, 1030, 256, 256], lanA: [920, 1180, 60, 400], lanB: [990, 1180, 60, 400], lanC: [1060, 1180, 60, 400],
  cardT: [1130, 1180, 170, 230], cardB: [1310, 1180, 170, 230], cardR: [1490, 1210, 170, 230], shoebox: [1670, 1210, 360, 160], tee: [1670, 1380, 300, 300],
  heart: [0, 1520, 180, 180], cactus: [190, 1520, 180, 220], blocks: [380, 1520, 200, 140], plaque: [590, 1590, 300, 110], medal: [900, 1590, 160, 160], cat: [1070, 1590, 128, 128],
  books: [1210, 1450, 128, 128], cubeA: [1350, 1450, 128, 128], cubeB: [1490, 1450, 128, 128], perf: [1210, 1590, 110, 200], t20: [1330, 1590, 240, 90], box1: [1580, 1690, 440, 110], box2: [1580, 1810, 440, 150],
  carve: [0, 1760, 420, 130], remote: [440, 1760, 110, 280], sneak: [560, 1760, 10, 10], blue: [600, 1720, 320, 160]
};
// Photo sheet, cut from his own pictures (photos.py): [x, y, w, h] on 1100 x 1100
export const P = {
  p1: [0, 0, 300, 430], p2: [306, 0, 230, 500], p3: [542, 0, 230, 560], p4: [778, 0, 230, 430],
  frame: [0, 570, 560, 220], sushi: [0, 800, 260, 170], rome: [270, 800, 230, 170], kanji: [510, 800, 160, 160], ball: [690, 570, 210, 210]
};
export const ROOM = { W: 3.75, L: 4.4, H: 2.95 };
export const WIN = { x0: 1.5, x1: 3.2, y0: 1.0, y1: 2.25 };
// things the model, the light and the page all need to agree on: how far the aquarium table moved, the wall lamp, and the ring light you can fly through
export const TZ = .8, SCZ = 2.66, RING = { x: .8, y: 1.52, z: 1.45, a: .3, r: .2 };
export const SHELF = { x: 3.553, z: .4, s: 1.12 };
export const LIGHTS = ['tube', 'bulb', 'sconce', 'ring', 'lamp', 'tank', 'monitor', 'tv', 'sky', 'study', 'laptop', 'sun'];
