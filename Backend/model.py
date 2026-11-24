from ultralytics import YOLO

def load_model():
    # Use best2.pt (YOLOv8 classification model)
    return YOLO("best2.pt")

def predict(model, frame):
    results = model(frame)[0]
    detections = []

    # ── Classification model: results.probs ──────────────────────────────
    if results.probs is not None:
        probs = results.probs          # Probs object
        top5_idx  = probs.top5        # list of 5 class indices
        top5_conf = probs.top5conf    # tensor of 5 confidences

        for idx, conf_tensor in zip(top5_idx, top5_conf):
            conf = float(conf_tensor)
            if conf < 0.30:           # skip very low confidence
                continue
            label = results.names[idx]
            detections.append({
                "label":      label,
                "confidence": round(conf, 2),
                "recyclable": is_recyclable(label)
            })

    # ── Detection model fallback: results.boxes ──────────────────────────
    elif results.boxes is not None:
        for box in results.boxes:
            label = results.names[int(box.cls)]
            conf  = float(box.conf)
            if conf < 0.50:
                continue
            detections.append({
                "label":      label,
                "confidence": round(conf, 2),
                "recyclable": is_recyclable(label)
            })

    return {"detections": detections}

RECYCLABLE = {
    'aerosol_cans', 'aluminum_food_cans', 'aluminum_soda_cans',
    'cardboard_boxes', 'cardboard_packaging', 'clothing',
    'coffee_grounds', 'disposable_plastic_cutlery', 'eggshells',
    'food_waste', 'glass_beverage_bottles', 'glass_cosmetic_containers',
    'glass_food_jars', 'magazines', 'newspaper', 'office_paper',
    'paper_cups', 'plastic_cup_lids', 'plastic_detergent_bottles',
    'plastic_food_containers', 'plastic_shopping_bags',
    'plastic_soda_bottles', 'plastic_straws', 'plastic_trash_bags',
    'plastic_water_bottles', 'shoes', 'steel_food_cans',
    'styrofoam_cups', 'styrofoam_food_containers', 'tea_bags'
}

def is_recyclable(label):
    return label.lower() in RECYCLABLE

