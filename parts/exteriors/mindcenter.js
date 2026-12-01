/* EnglishVerse – ngoại thất (CITY id "mindcenter") – KHUNG TẠM 01/12 đợt 4, agent sẽ thay toàn bộ file này. Mỗi nơi 1 file (xem docs/TEAM.md). */
EXTERIORS_EXTRA["mindcenter"] = function (g, P) {
  const W = P.w, D = P.d;
  lb(g, W, 8, D, 0xdee2e6, 0, 4, 0);
  const plate = textPlate(P.name, Math.min(W * 0.8, 12), 1.4, "#343a40", "#ffffff"); plate.position.set(0, 6.5, D / 2 + 0.05); g.add(plate);
  return { solids: [[0, 0, W / 2, D / 2]], door: [0, D / 2 + 1.2], map: [[0, 0, W, D]] };
};
