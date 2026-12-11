from PIL import Image
import numpy as np

img = Image.open('C:/Users/LENOVO/.gemini/antigravity/brain/590b9b66-b6eb-44f0-bec9-9e29d726805c/.user_uploaded/media_1794129233654_d0d5b517.jpg')
arr = np.array(img)
w, h = img.size

# Let's inspect edges using gradient / Sobel
diff_y = np.abs(np.diff(arr.astype(float), axis=0)).max(axis=2)
diff_x = np.abs(np.diff(arr.astype(float), axis=1)).max(axis=2)

# Find horizontal edges
# Main card:
# Top edge: let's look at y=140..180 for x=200..400
for y in range(120, 190):
    edge_strength = diff_y[y, 250:450].mean()
    if edge_strength > 25:
        print(f"Strong horizontal edge near x=250..450 at Y={y} ({y/h*100:.2f}%) -> strength={edge_strength:.1f}")

# Main card bottom edge: near y=470..500 for x=200..450
for y in range(470, 500):
    edge_strength = diff_y[y, 250:450].mean()
    if edge_strength > 25:
        print(f"Main bottom edge near x=250..450 at Y={y} ({y/h*100:.2f}%) -> strength={edge_strength:.1f}")

# Veil card top edge: near y=290..320 for x=550..630
for y in range(290, 325):
    edge_strength = diff_y[y, 550:630].mean()
    if edge_strength > 25:
        print(f"Veil top edge near x=550..630 at Y={y} ({y/h*100:.2f}%) -> strength={edge_strength:.1f}")

# Veil card bottom edge: near y=515..540 for x=550..630
for y in range(515, 540):
    edge_strength = diff_y[y, 550:630].mean()
    if edge_strength > 25:
        print(f"Veil bottom edge near x=550..630 at Y={y} ({y/h*100:.2f}%) -> strength={edge_strength:.1f}")

# Reception card top edge: near y=390..430 for x=680..820
for y in range(390, 430):
    edge_strength = diff_y[y, 680:820].mean()
    if edge_strength > 25:
        print(f"Reception top edge near x=680..820 at Y={y} ({y/h*100:.2f}%) -> strength={edge_strength:.1f}")

# Reception card bottom edge: near y=520..545 for x=680..820
for y in range(520, 545):
    edge_strength = diff_y[y, 680:820].mean()
    if edge_strength > 25:
        print(f"Reception bottom edge near x=680..820 at Y={y} ({y/h*100:.2f}%) -> strength={edge_strength:.1f}")

# Left edges:
# Pillar card left:
for x in range(20, 50):
    if diff_x[280:380, x].mean() > 25:
        print(f"Pillar left edge at X={x} ({x/w*100:.2f}%)")

# Main card left:
for x in range(100, 130):
    if diff_x[200:300, x].mean() > 25:
        print(f"Main card left edge at X={x} ({x/w*100:.2f}%)")

# Main card right:
for x in range(620, 660):
    if diff_x[200:300, x].mean() > 25:
        print(f"Main card right edge at X={x} ({x/w*100:.2f}%)")

# Veil card left:
for x in range(530, 560):
    if diff_x[350:450, x].mean() > 25:
        print(f"Veil card left edge at X={x} ({x/w*100:.2f}%)")

# Veil card right:
for x in range(690, 720):
    if diff_x[350:450, x].mean() > 25:
        print(f"Veil card right edge at X={x} ({x/w*100:.2f}%)")

# Reception card left:
for x in range(650, 680):
    if diff_x[430:500, x].mean() > 25:
        print(f"Reception card left edge at X={x} ({x/w*100:.2f}%)")

# Reception card right:
for x in range(850, 880):
    if diff_x[430:500, x].mean() > 25:
        print(f"Reception card right edge at X={x} ({x/w*100:.2f}%)")

