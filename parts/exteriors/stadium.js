/* EnglishVerse – ngoại thất (CITY id "stadium") – KHUNG TẠM 02/12 đợt 5, agent sẽ thay toàn bộ file này. */
EXTERIORS_EXTRA["megastadium"] = function (g, P) {
  const W = P.w, D = P.d;
  lb(g, W, 6, D, 0xdee2e6, 0, 3, 0);
  const plate = textPlate(P.name, Math.min(W * 0.8, 12), 1.2, "#343a40", "#ffffff"); plate.position.set(0, 4.5, D / 2 + 0.05); g.add(plate);
  return { solids: [[0, 0, W / 2, D / 2]], door: [0, D / 2 + 1.2], map: [[0, 0, W, D]] };
};
