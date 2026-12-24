# CORDE 사진 기록

사진은 모두 Codex의 내장 이미지 생성으로 만들었습니다. 실제 상품이 아니며 사진 속 사람도 실제로 없는 성인입니다. 판매를 시작하기 전에 내 상품 사진으로 바꿔 주세요.

| 파일 | 크기 | 쓰는 곳 |
| --- | --- | --- |
| `{상품}.webp` | 1000×1250 | 목록과 상세 첫 사진. 배경이 투명합니다 |
| `{상품}-worn.webp`, `-macro.webp` | 1000×1250 | 착용, 가까이 |
| `banner-*.webp` / `banner-*-m.webp` | 1200×1800 / 1200×960 | PC 배너 / 같은 장면의 휴대폰 배너 |
| `fit/neck-*`, `hand-*`, `ear-*` | 1120×1400 | 겹쳐 보기 바탕. 아무것도 걸치지 않은 정면 |
| `fit/line`, `bead`, `clip` | 가로 1536 | 곧게 편 줄. 좌우 끝까지 이어집니다 |
| `fit/` 나머지 | 긴 변 480~1200 | 펜던트, 반지 앞쪽, 귀걸이. 여백을 잘랐습니다 |
| `look-*`, `gift-*` | 1000×1250 | 홈 진열, 선물 포장 |

## 새 사진을 만들 때

- 상품은 초록 바탕에 찍어 달라고 한 뒤 투명하게 만듭니다. 은은 무채색이라 초록이 섞인 만큼을 비치는 정도로 보면 가장자리와 옅은 그림자가 깨끗하게 남습니다.
- 상품 사진을 먼저 만들고 착용, 가까이, 배너에 참고로 붙입니다. 그래야 고리 모양과 굵기가 같습니다.
- 줄이 끊긴 곳, 열린 잠금 고리, 손가락 수, 글자와 각인이 없는지 한 장씩 열어 봅니다.
- 휴대폰 배너는 PC 배너를 자르지 않고 같은 장면을 넓혀 다시 만듭니다.

## 여러 번 쓰는 문장

- **[LIGHT]** Photorealistic editorial jewellery photograph, 90mm macro lens, soft overcast north-window daylight with a slow gentle falloff, cool-neutral white balance, quiet and restrained, real skin texture with pores and fine hairs, no retouched plastic look, muted colours only. The only metal is polished sterling silver. No text, no letters, no logo, no hallmark, no watermark, no border, no illustration look.
- **[KEY]** The whole background is one perfectly flat, uniform, pure chroma green (#00c853) with no texture, no gradient and no horizon. The silver itself is completely neutral: it reflects only white softboxes and black flags, with crisp black, grey and white reflections and NO green tint anywhere on the metal. Clean studio product photograph, everything in focus. No text, no hallmark, no logo, no props, no hands.

## 프롬프트

### line-necklace

- **cut** Portrait 4:5. Seen from directly above, a necklace laid flat in a long narrow teardrop loop, clasp at the top centre, lowest point at the bottom centre, filling about 78 percent of the frame height and 40 percent of the width. Necklace: a very fine plain oval cable chain, 1.3 mm wide, no pendant. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY] The chain is one continuous unbroken loop: every link connects to the next one, and the small lobster clasp at the very top is closed through its end ring.
- **worn** Portrait 4:5. Close view of a woman's neck and collarbones from slightly below the lips, head turned a little to the left, hair tied up, soft charcoal fine-knit crew neck. The jewellery is EXACTLY the attached one (Necklace: a very fine plain oval cable chain, 1.3 mm wide, no pendant.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The chain laid on thick soft white cotton paper, one slow curve running through the frame, shallow depth of field, faint grey shadow. The jewellery is EXACTLY the attached one (Necklace: a very fine plain oval cable chain, 1.3 mm wide, no pendant.). [LIGHT]

### drop-necklace

- **cut** Portrait 4:5. Seen from directly above, a necklace laid flat in a long narrow teardrop loop, clasp at the top centre, lowest point at the bottom centre, filling about 78 percent of the frame height and 40 percent of the width. Necklace: a very fine plain oval cable chain, 1.3 mm wide, with one small smooth solid pebble-shaped drop pendant 9 mm tall, slightly asymmetrical like a water-worn stone, hanging from a tiny round bail. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY] The chain is one continuous unbroken loop: every link connects to the next one, and the small lobster clasp at the very top is closed through its end ring.
- **worn** Portrait 4:5. Close view of a woman's collarbones, front view, pale grey fine-knit crew neck, the drop resting in the hollow between the collarbones. The jewellery is EXACTLY the attached one (Necklace: a very fine plain oval cable chain, 1.3 mm wide, with one small smooth solid pebble-shaped drop pendant 9 mm tall, slightly asymmetrical like a water-worn stone, hanging from a tiny round bail.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The pendant and a little of its chain laid on thick soft white cotton paper, one slow curve running through the frame, shallow depth of field, faint grey shadow, the pendant large in the frame. The jewellery is EXACTLY the attached one (Necklace: a very fine plain oval cable chain, 1.3 mm wide, with one small smooth solid pebble-shaped drop pendant 9 mm tall, slightly asymmetrical like a water-worn stone, hanging from a tiny round bail.). [LIGHT]

### bead-necklace

- **cut** Portrait 4:5. Seen from directly above, a necklace laid flat in a long narrow teardrop loop, clasp at the top centre, lowest point at the bottom centre, filling about 78 percent of the frame height and 40 percent of the width. Necklace: a chain of tiny polished round silver balls, 2.5 mm each, tightly and evenly strung like a ball chain. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY] The chain is one continuous unbroken loop: every link connects to the next one, and the small lobster clasp at the very top is closed through its end ring.
- **worn** Portrait 4:5. Close view of a man's neck and collarbones, three-quarter view, short black hair, open collar of a plain black cotton shirt, only the top button undone. The jewellery is EXACTLY the attached one (Necklace: a chain of tiny polished round silver balls, 2.5 mm each, tightly and evenly strung like a ball chain.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The ball chain laid on thick soft white cotton paper, one slow curve running through the frame, shallow depth of field, faint grey shadow, single balls clearly visible. The jewellery is EXACTLY the attached one (Necklace: a chain of tiny polished round silver balls, 2.5 mm each, tightly and evenly strung like a ball chain.). [LIGHT]

### clip-necklace

- **cut** Portrait 4:5. Seen from directly above, a necklace laid flat in a long narrow teardrop loop, clasp at the top centre, lowest point at the bottom centre, filling about 78 percent of the frame height and 40 percent of the width. Necklace: a chain of slim elongated paperclip links, 3.5 mm wide, all links the same size. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY] The chain is one continuous unbroken loop: every link connects to the next one, and the small lobster clasp at the very top is closed through its end ring.
- **worn** Portrait 4:5. Close view of a woman's neck, front view, hair tied up, thin black fine-knit crew neck, the chain lying over the edge of the knit. The jewellery is EXACTLY the attached one (Necklace: a chain of slim elongated paperclip links, 3.5 mm wide, all links the same size.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The links laid on thick soft white cotton paper, one slow curve running through the frame, shallow depth of field, faint grey shadow, six links large in the frame. The jewellery is EXACTLY the attached one (Necklace: a chain of slim elongated paperclip links, 3.5 mm wide, all links the same size.). [LIGHT]

### disc-necklace

- **cut** Portrait 4:5. Seen from directly above, a necklace laid flat in a long narrow teardrop loop, clasp at the top centre, lowest point at the bottom centre, filling about 78 percent of the frame height and 40 percent of the width. Necklace: a very fine plain oval cable chain, 1.3 mm wide, with one plain flat oval disc pendant 13 mm tall and 1 mm thick with a soft brushed face and polished rim, completely blank. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY] The chain is one continuous unbroken loop: every link connects to the next one, and the small lobster clasp at the very top is closed through its end ring.
- **worn** Portrait 4:5. Close view of a woman's collarbones, three-quarter view, off-white cotton shirt with only the top two buttons undone. The jewellery is EXACTLY the attached one (Necklace: a very fine plain oval cable chain, 1.3 mm wide, with one plain flat oval disc pendant 13 mm tall and 1 mm thick with a soft brushed face and polished rim, completely blank.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The oval disc laid on thick soft white cotton paper, one slow curve running through the frame, shallow depth of field, faint grey shadow, the brushed surface large in the frame. The jewellery is EXACTLY the attached one (Necklace: a very fine plain oval cable chain, 1.3 mm wide, with one plain flat oval disc pendant 13 mm tall and 1 mm thick with a soft brushed face and polished rim, completely blank.). [LIGHT]

### dot-earring

- **cut** Portrait 4:5. The two studs side by side, slightly apart, one facing the camera and one turned to show its post and closed back. Together they fill about 38 percent of the frame width, centred. Earrings: a pair of plain solid polished round ball studs, 6 mm, each with a straight thin post and a butterfly back. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY]
- **worn** Portrait 4:5. Extreme close view of a woman's ear from the front three-quarter side, black hair tucked behind the ear, one ball stud in the lobe. The jewellery is EXACTLY the attached one (Earrings: a pair of plain solid polished round ball studs, 6 mm, each with a straight thin post and a butterfly back.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The two studs resting on thick soft white cotton paper, very large in the frame, shallow depth of field. The jewellery is EXACTLY the attached one (Earrings: a pair of plain solid polished round ball studs, 6 mm, each with a straight thin post and a butterfly back.). [LIGHT]

### fold-earring

- **cut** Portrait 4:5. The two closed hoops standing side by side in three-quarter view, slightly apart. Together they fill about 45 percent of the frame width, centred. Earrings: a pair of small thick huggie hoops, 13 mm outer diameter, each made of one smooth rounded band that is folded over itself once, with a hinged closed clasp. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY]
- **worn** Portrait 4:5. Extreme close view of a man's ear from the side, short black hair, one hoop hugging the lobe. The jewellery is EXACTLY the attached one (Earrings: a pair of small thick huggie hoops, 13 mm outer diameter, each made of one smooth rounded band that is folded over itself once, with a hinged closed clasp.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. One hoop lying and one leaning on thick soft white cotton paper, very large in the frame, shallow depth of field. The jewellery is EXACTLY the attached one (Earrings: a pair of small thick huggie hoops, 13 mm outer diameter, each made of one smooth rounded band that is folded over itself once, with a hinged closed clasp.). [LIGHT]

### thread-earring

- **cut** Portrait 4:5. The two earrings hanging straight down side by side, parallel, slightly apart, filling about 70 percent of the frame height, centred. Earrings: a pair of long drop earrings, each a tiny round ball post from which one very fine cable chain hangs straight down 45 mm and ends in a slim plain bar 12 mm long. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY]
- **worn** Portrait 4:5. Close view of a woman's ear, jaw and neck from the side, black hair tied low, one long fine drop earring hanging beside the neck. The jewellery is EXACTLY the attached one (Earrings: a pair of long drop earrings, each a tiny round ball post from which one very fine cable chain hangs straight down 45 mm and ends in a slim plain bar 12 mm long.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. One drop earring in a loose curve on thick soft white cotton paper, large in the frame, shallow depth of field. The jewellery is EXACTLY the attached one (Earrings: a pair of long drop earrings, each a tiny round ball post from which one very fine cable chain hangs straight down 45 mm and ends in a slim plain bar 12 mm long.). [LIGHT]

### cuff-earring

- **cut** Portrait 4:5. The one ear cuff standing in three-quarter view so that its gap is visible, filling about 30 percent of the frame width, centred. Ear cuff: one single plain open C-shaped ear cuff, 11 mm outer diameter, a smooth rounded band 3 mm wide with a clear gap and softly rounded ends, no piercing post. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY]
- **worn** Portrait 4:5. Extreme close view of a woman's ear from the side, black hair tucked away, the cuff clipped on the outer rim of the upper ear cartilage. The jewellery is EXACTLY the attached one (Ear cuff: one single plain open C-shaped ear cuff, 11 mm outer diameter, a smooth rounded band 3 mm wide with a clear gap and softly rounded ends, no piercing post.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The ear cuff on thick soft white cotton paper, very large in the frame, shallow depth of field. The jewellery is EXACTLY the attached one (Ear cuff: one single plain open C-shaped ear cuff, 11 mm outer diameter, a smooth rounded band 3 mm wide with a clear gap and softly rounded ends, no piercing post.). [LIGHT]

### thin-ring

- **cut** Portrait 4:5. The one ring standing upright in three-quarter view, filling about 32 percent of the frame width, centred. Ring: one plain very slim round-wire band, 1.4 mm wide, perfectly smooth, closed circle. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY]
- **worn** Portrait 4:5. Close view of a woman's relaxed hand resting on a fold of white cotton cloth, the slim ring on the ring finger. The jewellery is EXACTLY the attached one (Ring: one plain very slim round-wire band, 1.4 mm wide, perfectly smooth, closed circle.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The slim ring lying on thick soft white cotton paper, very large in the frame, shallow depth of field. The jewellery is EXACTLY the attached one (Ring: one plain very slim round-wire band, 1.4 mm wide, perfectly smooth, closed circle.). [LIGHT]

### dome-ring

- **cut** Portrait 4:5. The one ring standing upright in three-quarter view, filling about 36 percent of the frame width, centred. Ring: one bold domed band, high and rounded on top, 8 mm wide at the front and narrowing smoothly to 4 mm at the back, mirror polish, closed circle. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY]
- **worn** Portrait 4:5. Close view of a woman's hand resting on her own shoulder over a black fine-knit sleeve, the domed ring on the middle finger. The jewellery is EXACTLY the attached one (Ring: one bold domed band, high and rounded on top, 8 mm wide at the front and narrowing smoothly to 4 mm at the back, mirror polish, closed circle.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The domed ring lying on thick soft white cotton paper, very large in the frame, window light curving over the dome. The jewellery is EXACTLY the attached one (Ring: one bold domed band, high and rounded on top, 8 mm wide at the front and narrowing smoothly to 4 mm at the back, mirror polish, closed circle.). [LIGHT]

### twist-ring

- **cut** Portrait 4:5. The one ring standing upright in three-quarter view, filling about 33 percent of the frame width, centred. Ring: one band made of two round silver wires twisted together like a rope, 3 mm wide, even twist all the way round, closed circle. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY]
- **worn** Portrait 4:5. Close view of a man's hand holding the edge of a plain white paper sheet, the twisted ring on the index finger. The jewellery is EXACTLY the attached one (Ring: one band made of two round silver wires twisted together like a rope, 3 mm wide, even twist all the way round, closed circle.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The twisted ring lying on thick soft white cotton paper, very large in the frame, the twist clearly visible. The jewellery is EXACTLY the attached one (Ring: one band made of two round silver wires twisted together like a rope, 3 mm wide, even twist all the way round, closed circle.). [LIGHT]

### flat-ring

- **cut** Portrait 4:5. The one ring standing upright in three-quarter view with the blank oval face towards the camera, filling about 36 percent of the frame width, centred. Ring: one signet-like ring with a plain flat oval face 10 mm wide, completely blank and softly brushed, flowing into a smooth tapering band, closed circle. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY]
- **worn** Portrait 4:5. Close view of a woman's two hands loosely folded on pale grey wool cloth, the oval ring on the ring finger. The jewellery is EXACTLY the attached one (Ring: one signet-like ring with a plain flat oval face 10 mm wide, completely blank and softly brushed, flowing into a smooth tapering band, closed circle.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The oval ring lying on thick soft white cotton paper, very large in the frame, the brushed face clearly visible. The jewellery is EXACTLY the attached one (Ring: one signet-like ring with a plain flat oval face 10 mm wide, completely blank and softly brushed, flowing into a smooth tapering band, closed circle.). [LIGHT]

### line-bracelet

- **cut** Portrait 4:5. Seen from directly above, a short bracelet laid flat in a relaxed oval loop, clasp at the top, filling about 55 percent of the frame width, centred. Bracelet: a very fine plain oval cable chain, 1.3 mm wide, no charm. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY] The chain is one continuous unbroken loop: every link connects to the next one, and the small lobster clasp at the very top is closed through its end ring.
- **worn** Portrait 4:5. Close view of a woman's wrist and the back of her hand, off-white cotton shirt cuff folded back once, the fine chain loose on the wrist. The jewellery is EXACTLY the attached one (Bracelet: a very fine plain oval cable chain, 1.3 mm wide, no charm.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The fine bracelet laid on thick soft white cotton paper, one slow curve running through the frame, shallow depth of field, faint grey shadow, clasp clearly visible and closed. The jewellery is EXACTLY the attached one (Bracelet: a very fine plain oval cable chain, 1.3 mm wide, no charm.). [LIGHT]

### clip-bracelet

- **cut** Portrait 4:5. Seen from directly above, a short bracelet laid flat in a relaxed oval loop, clasp at the top, filling about 58 percent of the frame width, centred. Bracelet: a chain of slim elongated paperclip links, 3.5 mm wide, all links the same size. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY] The chain is one continuous unbroken loop: every link connects to the next one, and the small lobster clasp at the very top is closed through its end ring.
- **worn** Portrait 4:5. Close view of a man's wrist resting on a black wool trouser knee, black fine-knit sleeve pushed up a little, the chain on the wrist. The jewellery is EXACTLY the attached one (Bracelet: a chain of slim elongated paperclip links, 3.5 mm wide, all links the same size.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The bracelet links laid on thick soft white cotton paper, one slow curve running through the frame, shallow depth of field, faint grey shadow, clasp clearly visible and closed. The jewellery is EXACTLY the attached one (Bracelet: a chain of slim elongated paperclip links, 3.5 mm wide, all links the same size.). [LIGHT]

### open-bangle

- **cut** Portrait 4:5. The one bangle in three-quarter view from slightly above, the gap towards the camera, filling about 55 percent of the frame width, centred. Bangle: one rigid open cuff bangle, a smooth round 3.5 mm rod bent to an oval with a gap of about 20 mm at the front, ends finished as soft round tips. Seen as a catalogue cut-out with generous empty space around it. Only a very faint soft contact shadow directly beneath it. [KEY]
- **worn** Portrait 4:5. Close view of a woman's forearm and wrist raised, fingers relaxed, pale grey fine-knit sleeve pushed up, the open bangle on the wrist. The jewellery is EXACTLY the attached one (Bangle: one rigid open cuff bangle, a smooth round 3.5 mm rod bent to an oval with a gap of about 20 mm at the front, ends finished as soft round tips.) at its true small size. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **macro** Portrait 4:5. The bangle lying on thick soft white cotton paper, its two round ends large in the frame, shallow depth of field. The jewellery is EXACTLY the attached one (Bangle: one rigid open cuff bangle, a smooth round 3.5 mm rod bent to an oval with a gap of about 20 mm at the front, ends finished as soft round tips.). [LIGHT]

### fit-neck-1

- **base** Portrait 4:5. Straight-on frontal view of a woman's neck and upper chest, perfectly symmetrical, camera level with the collarbones. The top edge of the frame cuts just above the chin so that the chin and jaw line show at the very top; both shoulders are level and cropped by the sides. Neck width is about 34 percent of the frame width. Hair tied up out of view. She wears a plain black fine-knit top with a wide round neckline about 6 cm below the hollow of the throat; collarbones visible. The skin is completely bare of jewellery: no necklace, no earrings, no piercings, no rings, no bracelet, no watch. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. Plain pale warm-grey paper background (#ecebe8), evenly lit. [LIGHT]

### fit-neck-2

- **base** Portrait 4:5. Straight-on frontal view of a man's neck and upper chest, perfectly symmetrical, camera level with the collarbones. The top edge of the frame cuts just above the chin so that the chin and jaw line show at the very top; both shoulders are level and cropped by the sides. Neck width is about 38 percent of the frame width. He wears a plain off-white heavy cotton round-neck T-shirt with the neckline about 5 cm below the hollow of the throat; collarbones visible. The skin is completely bare of jewellery: no necklace, no earrings, no piercings, no rings, no bracelet, no watch. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. Plain pale warm-grey paper background (#ecebe8), evenly lit. [LIGHT]

### fit-hand-1

- **base** Portrait 4:5. Seen from directly above: the back of a woman's left hand lying flat and relaxed on thick white cotton paper, fingers pointing straight up and slightly apart, thumb to the side. The whole hand, the whole wrist and about 6 cm of the forearm are visible; the forearm leaves the frame at the bottom centre, a pale grey knit cuff just at the bottom edge. Hand fills about 80 percent of the frame height. The skin is completely bare of jewellery: no necklace, no earrings, no piercings, no rings, no bracelet, no watch. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]

### fit-hand-2

- **base** Portrait 4:5. Seen from directly above: the back of a man's left hand lying flat and relaxed on thick white cotton paper, fingers pointing straight up and slightly apart, thumb to the side. The whole hand, the whole wrist and about 6 cm of the forearm are visible; the forearm leaves the frame at the bottom centre, a black knit cuff just at the bottom edge. Hand fills about 80 percent of the frame height. The skin is completely bare of jewellery: no necklace, no earrings, no piercings, no rings, no bracelet, no watch. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]

### fit-ear-1

- **base** Portrait 4:5. Side view of a woman's right ear, jaw and neck, camera perpendicular to the side of the head. The whole ear is upright, unobstructed and in sharp focus, its height about 36 percent of the frame height, placed a little above the centre; a clear soft lobe, and free space below the lobe beside the neck. Black hair pulled back tightly. Face not visible beyond the cheek. The skin is completely bare of jewellery: no necklace, no earrings, no piercings, no rings, no bracelet, no watch. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. Plain pale warm-grey paper background (#ecebe8), evenly lit. [LIGHT]

### fit-ear-2

- **base** Portrait 4:5. Side view of a man's right ear, jaw and neck, camera perpendicular to the side of the head. The whole ear is upright, unobstructed and in sharp focus, its height about 36 percent of the frame height, placed a little above the centre; a clear lobe, and free space below the lobe beside the neck. Short black hair. Face not visible beyond the cheek. The skin is completely bare of jewellery: no necklace, no earrings, no piercings, no rings, no bracelet, no watch. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. Plain pale warm-grey paper background (#ecebe8), evenly lit. [LIGHT]

### part-line

- **strip** Landscape 3:2. Extreme close-up of the attached very fine oval cable chain, about 24 links across the picture. The chain is pulled perfectly straight and horizontal through the exact vertical centre of the picture and runs out of the frame on both the left and the right edge, seen straight from above, evenly spaced, same scale along the whole length, no clasp, no curve, no shadow. [KEY]

### part-bead

- **strip** Landscape 3:2. Extreme close-up of the attached ball chain, about 24 balls across the picture. The chain is pulled perfectly straight and horizontal through the exact vertical centre of the picture and runs out of the frame on both the left and the right edge, seen straight from above, evenly spaced, same scale along the whole length, no clasp, no curve, no shadow. [KEY]

### part-clip

- **strip** Landscape 3:2. Extreme close-up of the attached paperclip chain, about 9 links across the picture. The chain is pulled perfectly straight and horizontal through the exact vertical centre of the picture and runs out of the frame on both the left and the right edge, seen straight from above, evenly spaced, same scale along the whole length, no clasp, no curve, no shadow. [KEY]

### part-pendants

- **drop** Square 1:1. The pebble-shaped drop pendant of the first attached necklace alone, hanging straight down with its tiny bail at the top, seen from the front, WITHOUT any chain. Centred, filling about 60 percent of the frame width, no shadow. [KEY]
- **disc** Square 1:1. The plain oval disc pendant of the second attached necklace alone, hanging straight down with its tiny bail at the top, seen from the front, WITHOUT any chain. Centred, filling about 60 percent of the frame width, no shadow. [KEY]

### part-rings

- **thin** Square 1:1. The first attached ring, the very slim plain band. Shown exactly as it looks from straight above when worn on a finger that points up, but with the finger removed: ONLY the visible front half of the band, a horizontal bar that curves very gently downward in the middle like a shallow smile, both ends fading away round the sides. The back half of the ring is NOT visible, there is no hole and no circle. Centred, filling about 60 percent of the frame width, no shadow. [KEY]
- **dome** Square 1:1. The second attached ring, the bold domed band, widest in the middle. Shown exactly as it looks from straight above when worn on a finger that points up, but with the finger removed: ONLY the visible front half of the band, a horizontal bar that curves very gently downward in the middle like a shallow smile, both ends fading away round the sides. The back half of the ring is NOT visible, there is no hole and no circle. Centred, filling about 60 percent of the frame width, no shadow. [KEY]
- **twist** Square 1:1. The third attached ring, the twisted rope band. Shown exactly as it looks from straight above when worn on a finger that points up, but with the finger removed: ONLY the visible front half of the band, a horizontal bar that curves very gently downward in the middle like a shallow smile, both ends fading away round the sides. The back half of the ring is NOT visible, there is no hole and no circle. Centred, filling about 60 percent of the frame width, no shadow. [KEY]
- **flat** Square 1:1. The fourth attached ring, with its blank brushed oval face in the middle. Shown exactly as it looks from straight above when worn on a finger that points up, but with the finger removed: ONLY the visible front half of the band, a horizontal bar that curves very gently downward in the middle like a shallow smile, both ends fading away round the sides. The back half of the ring is NOT visible, there is no hole and no circle. Centred, filling about 60 percent of the frame width, no shadow. [KEY]

### part-ears

- **dot** Square 1:1. One single ball stud of the first attached pair seen straight from the front: only the round polished ball, no post visible. Centred, filling about 60 percent of the frame width, no shadow. [KEY]
- **fold** Square 1:1. One single huggie hoop of the second attached pair seen almost edge-on from the front, as it looks on an ear lobe: a narrow upright rounded band, taller than wide. Centred, filling about 60 percent of the frame width, no shadow. [KEY]
- **thread** Portrait 2:3. One single long drop earring of the third attached pair hanging perfectly straight and vertical, seen from the front: ball at the top, fine chain, slim bar at the bottom, filling 85 percent of the frame height, no post, no shadow. [KEY]
- **cuff** Square 1:1. The fourth attached ear cuff seen from the front as it wraps around the rim of an ear: a short horizontal smooth rounded band, wider than tall, only its visible outer side, no gap and no inside visible. Centred, filling about 60 percent of the frame width, no shadow. [KEY]

### part-bangle

- **bangle** Square 1:1. The attached open bangle as it looks from straight above when worn on a wrist, with the wrist removed: ONLY the visible upper half, a horizontal rod that curves very gently downward in the middle, with the gap between the two round ball-like ends in the centre. The back half is NOT visible. Centred, filling about 60 percent of the frame width, no shadow. [KEY]

### banner-1

- **pc** Portrait 2:3 editorial close-up. A woman's neck and collarbones, chin lifted and turned away to the right, lips just inside the top edge, black hair pulled back with a few loose strands on the nape. She wears the two attached necklaces layered: the plain fine chain short at the base of the neck and the drop pendant a little lower. Charcoal fine-knit crew neck. Pale grey-white wall. Strong composition with the neck as one long diagonal line. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **phone** Landscape 5:4. Re-frame the SAME photograph you just made (banner) as a wider, calmer picture for a phone: identical person, skin, clothes, jewellery, light and colours. Extend the scene to the sides instead of cropping. The neck, both necklaces and the pendant sit in the centre, fully visible. [LIGHT]

### banner-2

- **pc** Portrait 2:3 editorial close-up. The side of a woman's head and neck: her ear in sharp focus a little above the centre, sleek black hair combed back, the attached long fine drop earring hanging from the lobe beside the neck and the attached ear cuff on the upper rim. High collar of a white cotton shirt at the bottom. Pale grey-white wall. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **phone** Landscape 5:4. Re-frame the SAME photograph you just made (banner) as a wider, calmer picture for a phone: identical person, skin, clothes, jewellery, light and colours. Extend the scene to the sides instead of cropping. The ear, the cuff and the whole drop earring sit in the centre, fully visible. [LIGHT]

### banner-3

- **pc** Portrait 2:3 editorial close-up. One woman's hand with long relaxed fingers resting on her own opposite shoulder over a black fine-knit sweater; the attached domed ring on the middle finger, the attached twisted ring on the index finger and the attached slim band on the ring finger. Her jaw is softly out of focus at the top. Pale grey-white wall. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **phone** Landscape 5:4. Re-frame the SAME photograph you just made (banner) as a wider, calmer picture for a phone: identical person, skin, clothes, jewellery, light and colours. Extend the scene to the sides instead of cropping. The hand and all three rings sit in the centre, fully visible. [LIGHT]

### banner-4

- **pc** Portrait 2:3 editorial close-up. A man's forearm and hand hanging down relaxed along a white cotton shirt and pale grey wool trousers, sleeve folded back twice; the attached paperclip-link bracelet and the attached open bangle on the wrist. Pale grey-white wall. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **phone** Landscape 5:4. Re-frame the SAME photograph you just made (banner) as a wider, calmer picture for a phone: identical person, skin, clothes, jewellery, light and colours. Extend the scene to the sides instead of cropping. The wrist, the bracelet and the bangle sit in the centre, fully visible. [LIGHT]

### gift

- **box** Portrait 4:5. a small lidded box covered in matte pale stone-grey paper, tied once crosswise with a thin round black waxed cotton cord in a small plain knot; everything completely blank, standing closed on thick soft white cotton paper, three-quarter view from slightly above, large quiet empty space. [LIGHT]
- **pouch** Portrait 4:5. A small drawstring pouch of undyed pale grey cotton felt closed with the same thin round black waxed cord, lying on thick soft white cotton paper, seen from above, the end of a fine silver chain with its closed clasp just showing beside it. Completely blank. [LIGHT]
- **tie** Landscape 3:2. Close view of two hands of a fictional adult tying the thin black waxed cord around the same small pale stone-grey box on a white table, sleeves of an off-white cotton shirt. Five correct fingers per hand. [LIGHT]
- **tie-phone** Portrait 4:5. The SAME moment as the previous picture (tie), re-framed for a phone: identical hands, box, cord, light and colours, both hands and the whole box fully visible in the centre. [LIGHT]

### looks

- **layer** Portrait 4:5 editorial close-up. A man's neck and chest from the front, off-white heavy cotton crew-neck T-shirt, wearing three attached necklaces at three clearly different lengths: the fine cable chain shortest, the ball chain in the middle, the paperclip chain longest over the shirt. Short black hair, face cropped above the lips. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
- **stack** Portrait 4:5 editorial close-up. A woman's hand holding a plain white porcelain cup by its rim, the attached slim ring and twisted ring stacked together on the ring finger and another slim ring on the index finger. Pale grey background. The model is a fictional Korean adult, modestly dressed, calm. Correct anatomy, five fingers per hand, short bare nails. [LIGHT]
