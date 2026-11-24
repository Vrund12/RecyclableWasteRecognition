export const detections = [
  { id: 1, em: "🍾", name: "Glass Bottle",   recyclable: true,  conf: 97, delay: "0ms" },
  { id: 2, em: "🥫", name: "Aluminium Can",  recyclable: true,  conf: 94, delay: "50ms" },
  { id: 3, em: "📦", name: "Cardboard Box",  recyclable: true,  conf: 99, delay: "100ms" },
  { id: 4, em: "🛍️", name: "Plastic Bag",    recyclable: false, conf: 88, delay: "150ms" },
  { id: 5, em: "🧴", name: "PET Bottle",     recyclable: true,  conf: 96, delay: "200ms" },
  { id: 6, em: "☕", name: "Styrofoam Cup",  recyclable: false, conf: 91, delay: "250ms" },
  { id: 7, em: "📰", name: "Newspaper",      recyclable: true,  conf: 98, delay: "300ms" },
  { id: 8, em: "🧃", name: "PET Bottle #2",  recyclable: true,  conf: 93, delay: "350ms" },
  { id: 9, em: "🥡", name: "Steel Tin",      recyclable: true,  conf: 92, delay: "400ms" },
];

export const bboxes = [
  { label: "Glass Bottle",  conf: "97%", left: "11%", bottom: "36%", width: 52, height: 70,  rec: true },
  { label: "Alum. Can",     conf: "94%", left: "19%", bottom: "36%", width: 50, height: 54,  rec: true },
  { label: "Cardboard",     conf: "99%", left: "28%", bottom: "36%", width: 78, height: 54,  rec: true },
  { label: "Plastic Bag ✕", conf: "88%", left: "48%", bottom: "34%", width: 64, height: 63,  rec: false },
  { label: "PET Bottle",    conf: "96%", left: "61%", bottom: "36%", width: 46, height: 66,  rec: true },
  { label: "Styrofoam ✕",   conf: "91%", left: "73%", bottom: "36%", width: 54, height: 48,  rec: false },
  { label: "Newspaper",     conf: "98%", left: "16%", bottom: "66%", width: 70, height: 48,  rec: true },
  { label: "PET Bottle",    conf: "93%", left: "38%", bottom: "66%", width: 42, height: 60,  rec: true },
  { label: "Steel Tin",     conf: "92%", left: "53%", bottom: "66%", width: 56, height: 50,  rec: true },
];