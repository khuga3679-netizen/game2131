import sys, os
sys.path.insert(0, '/tmp/tools')
from pixelize import pixelize
OUT = '/mnt/project-files/07_ภาพประกอบพิกเซล'
BIG = OUT + '/ภาพใหญ่_1280x720'; SM = OUT + '/ขนาดเกม_256x144'
os.makedirs(BIG, exist_ok=True); os.makedirs(SM, exist_ok=True)
S = lambda n: '/tmp/src/m%02d.jpg' % n
# (file name, source no., options)
JOBS = [
 ('บท00_อารัมภบท_เชียงใหม่สามเมืองบนฟ้า', 1, dict(sky_cities=True, center=(0.5, 0.0))),
 ('บท01_สืบเมืองเงินยาง', 2, dict(box=(0, 0, 1, 0.88))),
 ('บท02_สร้างเวียงเชียงราย', 11, dict()),
 ('บท03_ตั้งเมืองฝาง', 7, dict(box=(0, 0, 0.82, 1))),
 ('บท04_สามกษัตริย์', 4, dict(box=(0, 0, 1, 0.9))),
 ('บท05_อ้ายฟ้าแฝงตัว', 8, dict(box=(0.02, 0.02, 0.95, 0.62))),
 ('บท06_ยึดหริภุญชัย', 9, dict()),
 ('บท07_เวียงกุมกามจมน้ำ', 3, dict()),
 ('บท08_สร้างเชียงใหม่', 12, dict(box=(0.05, 0, 1, 1))),
 ('บท09_ศึกขัวมุง', 6, dict(box=(0, 0, 0.62, 1))),
 ('บท10_ทัพหยวน', 10, dict()),
 ('บท11_ขุนเครื่องกับมังรายศาสตร์', 5, dict()),
 ('บท12_ฟ้าผ่ากลางกาด', 1, dict(box=(0.25, 0.12, 0.85, 0.85), tint='night', center=(0.5, 0.0))),
 ('บท13_เวียงร้าง', 12, dict(box=(0.05, 0.2, 1, 1), tint='ruin')),
 ('บท14_บันทึกเวียงเปลวไฟ', 9, dict(tint='fire')),
 ('บท15_ทัพต่างแดนผ่านเสาอินทขิล', 6, dict(box=(0.35, 0, 1, 1), tint='dusk')),
 ('บท16_ฟ้าแยกสามเวียง', 10, dict(tint='night')),
 ('บท17_รวมพล', 4, dict(box=(0, 0.35, 1, 1))),
 ('บท18_พี่ชายอีกภพ', 8, dict(box=(0.02, 0.12, 0.55, 0.62), tint='dusk')),
 ('บท19_ศึกเสาอินทขิล', 6, dict()),
 ('บท20_ขวัญครบ', 15, dict(box=(0.04, 0.3, 0.96, 1), tint='gold')),
 ('บท21_บายศรีสู่ขวัญ', 2, dict(box=(0.23, 0, 0.8, 0.8))),
]
only = sys.argv[1:]
for name, n, o in JOBS:
    if only and name[:5] not in only: continue
    pixelize(S(n), f'{BIG}/{name}.png', small_dst=f'{SM}/{name}.png', **o)
    print('ok', name)
