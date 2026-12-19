# Medical & Safety Review Checklist · 醫療及安全內容審閱清單

**English** · [中文](#中文說明)

Project-Cache is a free, offline-first survival guide in English and Traditional Chinese, written for readers anywhere in the world. Several articles give first-aid steps, doses and figures that people may follow in a real emergency without anyone to ask. Before we remove the "draft / unreviewed" label, we would like qualified people to check them.

**We are looking for**: doctors, nurses, paramedics / EMTs, pharmacists, certified first-aid or CPR instructors, public health and water/sanitation (WASH) professionals, food safety specialists, firefighters and search-and-rescue volunteers.

## How to review

1. Pick an article below (or a single item). Items are tagged **P1** (could cause death or serious harm if wrong), **P2** (could cause harm or illness) or **P3** (practical safety advice).
2. Read the article in `content/en/` (and `content/zh/` if you read Chinese; the two versions should say the same thing).
3. Open a **Content review** issue (Issues → New issue → *Content review*) and, for each item ID, mark it ✅ correct, ✏️ needs change, or ❓ unsure. Cite a guideline or source if you can (for example ILCOR, AHA, ERC, IFRC, WHO, CDC).
4. Spotted an error outside this list? Use the **Content error** issue form.

Rules we write by (please keep them in mind when suggesting changes):
- **Global audience**: no country-specific hotlines, agencies or brands. Where practice really differs by region (e.g. snakebite first aid), say so and we'll add a note.
- **Lay readers, no equipment**: advice must be safe for an untrained person with household items.
- **No copyrighted text**: describe the change in your own words; don't paste text from paid manuals or courses.
- Your review is voluntary and is not a substitute for professional advice. With your permission we will credit you by GitHub username (and qualification, if you want) in the article's review record.

## Review status

| # | Article | Files | Priority | Status |
|---|---------|-------|----------|--------|
| 01 | First Aid · 急救 | `01-first-aid.md` | P1 | ⏳ Needs reviewer |
| 02 | Water · 食水 | `02-water.md` | P1 | ⏳ Needs reviewer |
| 06 | Hygiene & Infectious Disease · 衞生及傳染病 | `06-hygiene.md` | P1 | ⏳ Needs reviewer |
| 04 | Power & Water Outages · 停電停水 | `04-outages.md` | P2 | ⏳ Needs reviewer |
| 07 | Food · 糧食 | `07-food.md` | P2 | ⏳ Needs reviewer |
| 09 | Fire & Evacuation · 火警及疏散 | `09-fire-evacuation.md` | P2 | ⏳ Needs reviewer |
| 08 | Storms & Floods · 風暴及水災 | `08-storms-floods.md` | P2 | ⏳ Needs reviewer |
| 05 | Fire & Shelter · 生火及庇護所 | `05-fire-shelter.md` | P3 | ⏳ Needs reviewer |
| 03 | Emergency Kit · 應急物資 | `03-emergency-kit.md` | P3 | ⏳ Needs reviewer |
| 10 | Communications · 通訊及求救訊號 | `10-communications.md` | P3 | ⏳ Needs reviewer |
| 11 | Extreme Heat · 酷熱天氣 | `11-extreme-heat.md` | P1 | ⏳ Needs reviewer |
| 14 | Psychological First Aid · 心理急救 | `14-psychological-first-aid.md` | P1 | ⏳ Needs reviewer |
| 12 | If You Are Lost · 迷路時怎麼辦 | `12-lost.md` | P2 | ⏳ Needs reviewer |
| 13 | Finding Direction Without GPS · 沒有 GPS 時辨認方向 | `13-navigation.md` | P3 | ⏳ Needs reviewer |
| 15 | Earthquakes · 地震 | `15-earthquakes.md` | P1 | ⏳ Needs reviewer |
| 16 | Extreme Cold and Winter Storms · 嚴寒天氣及冬季風暴 | `16-cold-weather.md` | P1 | ⏳ Needs reviewer |
| 18 | Chemical and Radiation Emergencies · 化學品及輻射事故 | `18-chemical-radiation.md` | P1 | ⏳ Needs reviewer |
| 17 | Wildfire Smoke and Air Pollution · 山火煙霧及空氣污染 | `17-smoke-air-quality.md` | P2 | ⏳ Needs reviewer |

Maintainers: change the status to 👀 In review (link the issue), then ✅ Reviewed (date, reviewer) once changes are merged.

---

## 01 · First Aid · 急救 — `01-first-aid.md` (P1)

Suggested reviewers: emergency physician, nurse, paramedic, first-aid/CPR instructor.
建議審閱者：急症科醫生、護士、救護員、急救／心肺復甦法導師。

- [ ] **FA-01** (P1) Scene safety and priorities: unresponsive & not breathing normally → severe bleeding → everything else.
  場景安全及處理次序：沒有反應及沒有正常呼吸 → 嚴重出血 → 其他。
- [ ] **FA-02** (P1) Direct pressure for at least **10 minutes**; add dressings on top, don't remove; elevate if no fracture.
  直接按壓最少 **10 分鐘**；濕透加墊不移除；沒有骨折可抬高。
  *Check: is elevation still recommended in current guidance?* 核對：現行指引是否仍建議抬高？
- [ ] **FA-03** (P1) Tourniquet: only for life-threatening limb bleeding when pressure fails; **5–8 cm** above wound, not over a joint; improvised with ~5 cm cloth + windlass; note the time; don't loosen.
  止血帶：只用於直接按壓無效的致命肢體出血；傷口上方 **5–8 厘米**，避開關節；可用約 5 厘米布條加絞棒自製；記下時間；不要自行放鬆。
  *Check: should lay readers improvise at all, or apply pressure/packing instead? Is "high and tight" preferable for untrained people?* 核對：是否應建議一般人自製止血帶？還是應改為按壓或填塞傷口？
- [ ] **FA-04** (P2) Nosebleed: lean forward, pinch soft part **10–15 min**; seek help if > **20 min** or after head injury.
  流鼻血：身體前傾，捏鼻翼 **10–15 分鐘**；超過 **20 分鐘**或頭部受撞擊後應求醫。
- [ ] **FA-05** (P1) Recognising cardiac arrest: check for normal breathing for no more than **10 s**; agonal gasps = not breathing.
  判斷心臟驟停：觀察呼吸不超過 **10 秒**；瀕死式呼吸當作沒有呼吸。
- [ ] **FA-06** (P1) Adult compressions: centre of chest, **5–6 cm** deep, **100–120/min**, full recoil, minimal interruptions.
  成人胸外按壓：胸口中央，深度 **5–6 厘米**，每分鐘 **100–120 次**，讓胸口完全回彈，盡量減少中斷。
- [ ] **FA-07** (P1) Rescue breaths **30:2**, ~1 s each, chest rise; compression-only CPR if untrained/unwilling.
  人工呼吸 **30:2**，每口約 1 秒，見胸口升起；未受訓或不願意可只做按壓。
- [ ] **FA-08** (P1) AED steps: switch on, follow prompts, bare/dry chest, no contact during analysis/shock, resume compressions immediately after shock.
  AED 使用步驟：開機、跟從語音指示、胸口要外露及抹乾、分析及電擊時不可接觸、電擊後立即繼續按壓。
- [ ] **FA-09** (P1) Child CPR: one or two hands, about one third of chest depth (**~5 cm**). Infant CPR: **two fingers** on breastbone, **~4 cm**.
  兒童：單手或雙手，約胸口厚度三分一（**約 5 厘米**）。嬰兒：**兩隻手指**按胸骨，**約 4 厘米**。
  *Check (likely outdated): the 2025 AHA/AAP pediatric guidelines dropped the two-finger technique for infants in favour of the one-hand (heel of hand) or two-thumb-encircling technique. Please confirm wording for lay rescuers, and whether ERC/ILCOR agree.* 核對（相信已過時）：2025 年 AHA/AAP 兒科指引已不再建議嬰兒用兩指按壓，改用單手掌根或雙拇指環抱法。請確認一般人適用的寫法，以及 ERC／ILCOR 是否一致。
- [ ] **FA-10** (P1) Burns: cool under running room-temperature/slightly cool water **≥ 20 min**; cooling helps up to **3 h** after; no ice; remove jewellery; cover loosely with cling film; keep warm. "Seek urgent help" list.
  燒傷：室溫或微涼流動清水沖 **最少 20 分鐘**；受傷後 **3 小時**內沖洗仍有幫助；不可用冰；除去飾物；保鮮紙寬鬆覆蓋；保暖。以及「需緊急求醫」清單。
  *Check: risk of hypothermia in children with large burns; is "palm-sized" the right threshold?* 核對：大面積燒傷兒童的體溫過低風險；「手掌大小」作為門檻是否合適？
- [ ] **FA-11** (P1) Chemical burns: flush **≥ 20 min**; electrical burns: cut power first, always see a doctor.
  化學燒傷沖洗 **最少 20 分鐘**；電力燒傷先切斷電源，一定要求醫。
- [ ] **FA-12** (P2) Fractures: don't straighten; splint joints above and below; open fracture handling; circulation check.
  骨折：不要拉直；固定骨折位上下兩個關節；開放性骨折處理；檢查血液循環。
- [ ] **FA-13** (P2) Sprains: rest, ice **15–20 min** wrapped, compression, elevation (RICE).
  扭傷：休息、冰敷（包毛巾）**15–20 分鐘**、加壓、抬高。
  *Check: RICE vs newer approaches (e.g. limited icing). Is this still acceptable lay advice?* 核對：RICE 是否仍適合作一般建議？
- [ ] **FA-14** (P1) Suspected spinal injury: don't move unless in immediate danger; manual head stabilisation.
  懷疑脊椎受傷：除非有即時危險，否則不要移動；用雙手固定頭部。
- [ ] **FA-15** (P1) Shock: signs; lay down, **raise legs** if uninjured; keep warm; **nothing to eat or drink**.
  休克：徵狀；平臥，腳沒受傷可**抬高雙腳**；保暖；**不可飲食**。
- [ ] **FA-16** (P1) Choking (adult): up to **5 back blows**, then **5 abdominal thrusts**, alternate; unresponsive → CPR. Infant: **5 back blows** + **5 chest thrusts with two fingers**, no abdominal thrusts.
  哽塞（成人）：拍背最多 **5 下**，再腹部衝擊 **5 下**，交替進行；失去反應即做心肺復甦。嬰兒：拍背 **5 下** + 用**兩指**按胸 **5 下**，不可腹部衝擊。
  *Check: the infant chest-thrust technique (two fingers vs heel of one hand) against 2025 guidance; pregnant / obese adults (chest thrusts) not covered.* 核對：嬰兒按胸手法（兩指或單手掌根）是否符合 2025 年指引；孕婦及肥胖人士（改用胸部衝擊）未有提及。
- [ ] **FA-17** (P1) Heat stroke: call help; cool rapidly with water + fanning, ice packs to neck/armpits/groin; sips of water only if fully alert.
  中暑：求救；用水淋濕身體加扇風，冰袋放頸、腋下、腹股溝；完全清醒才可小口喝水。
  *Check: should cold-water immersion be mentioned where available?* 核對：應否提及（如可行）浸冷水降溫？
- [ ] **FA-18** (P1) Hypothermia: dry clothes, insulate, warm sweet non-alcoholic drinks if alert; no hot baths or rubbing; rewarm gradually.
  體溫過低：換乾衣、隔熱保暖、清醒才可飲暖的非酒精飲品；不可浸熱水或搓手腳；逐步回暖。
- [ ] **FA-19** (P1) Snake bite: keep still, remove rings, limb at or below heart level and **splint**; no cutting, sucking, **tourniquet** or ice.
  蛇咬：保持靜止、除去飾物、患肢放在心臟水平或以下並**固定**；不可切開、吸吮、**綁止血帶**或冰敷。
  *Check: regional differences, e.g. pressure-immobilisation bandage is standard in Australia for some snakes but not advised elsewhere. How should a global article say this?* 核對：地區差異，例如澳洲對部分蛇類採用加壓固定繃帶，其他地區則不建議。全球適用的文章應如何表達？
- [ ] **FA-20** (P1) Stings / anaphylaxis: scrape out stinger; signs of severe allergy; help them use their adrenaline auto-injector.
  蜂螫及嚴重過敏：刮走毒刺；嚴重過敏徵狀；協助使用其腎上腺素自動注射筆。
- [ ] **FA-21** (P1) Seizures: protect head, don't restrain, nothing in mouth; recovery position after; call if > **5 min**, repeated, first seizure or injured.
  抽搐：保護頭部，不要按住，不要放東西入口；停止後擺復原臥式；超過 **5 分鐘**、連續發作、首次發作或受傷要求救。
- [ ] **FA-22** (P2) Recovery position steps.
  復原臥式步驟。
- [ ] **FA-23** (P3) First aid kit contents and 6-monthly check.
  急救箱內容及每 6 個月檢查。

**Missing topics a reviewer might advise adding**: stroke recognition, heart attack (aspirin?), severe asthma, diabetic low blood sugar, poisoning, drowning, head injury/concussion, eye injuries, opioid overdose (naloxone).
**可能需要補充的題目**：中風識別、心臟病發（應否提及阿士匹靈？）、嚴重哮喘、糖尿病低血糖、中毒、遇溺、頭部受傷／腦震盪、眼部受傷、鴉片類藥物過量（納洛酮）。

---

## 02 · Water · 食水 — `02-water.md` (P1)

Suggested reviewers: public health / WASH specialist, environmental health officer, physician.
建議審閱者：公共衞生／供水及衞生（WASH）專家、環境衞生人員、醫生。

- [ ] **WA-01** (P2) Storage: **4 L per person per day** (~2 L drinking), at least **3 days**, ideally **2 weeks**.
  儲水：每人每日 **4 公升**（約 2 公升飲用），最少 **3 天**，最好 **2 星期**。
- [ ] **WA-02** (P2) Container sanitising: ~**1 teaspoon household bleach per litre**, then rinse; replace stored water every **6 months**.
  容器消毒：約 **每公升水加 1 茶匙漂白水**，再沖淨；儲水每 **6 個月**更換。
- [ ] **WA-03** (P2) Hidden water at home (water heater, pipes, ice, canned liquid) and what not to drink.
  家中隱藏水源（熱水爐、水管、冰塊、罐頭汁液）及不可飲用的水。
- [ ] **WA-04** (P1) Filtering does not remove all bacteria/viruses; improvised sand/charcoal filter layering; portable filters usually don't remove viruses.
  過濾不能除去所有細菌病毒；自製沙炭濾水器分層；便攜濾水器通常不能除去病毒。
- [ ] **WA-05** (P1) Boiling: rolling boil **1 min**; **3 min above 2,000 m**.
  煮沸：大滾 **1 分鐘**；海拔 **2,000 米**以上滾 **3 分鐘**。
- [ ] **WA-06** (P1) Bleach disinfection: plain unscented, **~5–6%**: **2 drops per litre** clear water, **4 drops** if cloudy/cold; wait **30 min**; if no chlorine smell repeat and wait **15 min**.
  漂白水消毒：無香味、**約 5–6%**：清水每公升 **2 滴**，混濁或很冷 **4 滴**；等 **30 分鐘**；沒有氯味再加一次，再等 **15 分鐘**。
  *Check: household bleach is 3–10% depending on country. Should we give a table by concentration, and the drop size assumption (~0.05 ml)?* 核對：各國家用漂白水濃度由 3% 至 10% 不等，應否提供按濃度劃分的份量表，以及每滴約 0.05 毫升的假設？
- [ ] **WA-07** (P1) Purification tablets: follow label, check expiry.
  消毒藥片：依說明使用，留意有效期。
- [ ] **WA-08** (P1) SODIS: clear water, clear PET bottles ≤ **2 L**, **≥ 6 h** direct sun, **2 days** if cloudy, not in rain.
  太陽能消毒：清水、透明膠瓶 **2 公升**或以下、陽光直射 **最少 6 小時**、多雲 **2 天**、雨天無效。
- [ ] **WA-09** (P1) None of the methods remove chemical contamination.
  以上方法都不能除去化學污染。
- [ ] **WA-10** (P2) Symptoms of waterborne illness and when to see a doctor.
  飲用受污染水後的徵狀及何時求醫。

---

## 06 · Hygiene & Infectious Disease · 衞生及傳染病 — `06-hygiene.md` (P1)

Suggested reviewers: infectious disease / public health physician, infection control nurse, WASH specialist, midwife or paediatrician (infant feeding).
建議審閱者：傳染病或公共衞生醫生、感染控制護士、WASH 專家、助產士或兒科醫生（嬰兒餵哺部分）。

- [ ] **HY-01** (P2) Handwashing: when, and **≥ 20 s** scrub.
  洗手時機及搓手 **最少 20 秒**。
- [ ] **HY-02** (P2) Hand sanitiser **≥ 60% alcohol**; poor on visible dirt.
  搓手液酒精濃度 **60% 或以上**；對明顯污垢效果差。
- [ ] **HY-03** (P2) Wound care in disaster conditions; signs of infection; tetanus advice.
  災後傷口護理、感染徵狀、破傷風建議。
- [ ] **HY-04** (P2) Double-bag toilet method; urine separation; storage and disposal.
  雙袋如廁法、尿液分開收集、存放及棄置。
- [ ] **HY-05** (P2) Outdoors: at least **60 m** from water; hole **15–20 cm** deep.
  野外如廁：距離水源 **最少 60 米**；坑深 **15–20 厘米**。
- [ ] **HY-06** (P2) Leftovers: discard after **2 h** at room temperature (**1 h** in hot weather); damaged cans.
  熟食室溫超過 **2 小時**（炎熱天氣 **1 小時**）應丟棄；罐頭損壞不可食。
- [ ] **HY-07** (P2) Respiratory etiquette, masks, caring for a sick person (**≥ 1 m** apart, both masked, ventilation).
  咳嗽禮儀、口罩、照顧病人（**最少相距 1 米**、雙方戴口罩、保持通風）。
- [ ] **HY-08** (P1) Bleach dilutions for ~5% bleach: routine surfaces **1:99** (10 ml in 1 L ≈ 0.05%); vomit/faeces/blood **1:49** (20 ml in 1 L ≈ 0.1%); contact **15–30 min** then rinse; use within **24 h**; "dilute with cold water"; never mix with other cleaners.
  約 5% 漂白水稀釋：日常表面 **1:99**（1 公升水加 10 毫升，約 0.05%）；嘔吐物、排泄物、血液 **1:49**（1 公升水加 20 毫升，約 0.1%）；作用 **15–30 分鐘**後清水抹淨；**24 小時**內用完；「用冷水稀釋」；不可混合其他清潔劑。
  *Check: these ratios follow one regional health authority. WHO materials often use 0.1% for surfaces and 0.5% for body-fluid spills (e.g. cholera). Which figures should a global guide give?* 核對：以上比例源自某地區衞生部門的做法；WHO 資料一般建議表面用 0.1%，體液濺出（如霍亂）用 0.5%。全球適用的指南應採用哪組數字？
- [ ] **HY-09** (P2) Mosquito control and repellent; rodent droppings cleanup (wet with bleach, don't sweep).
  防蚊及驅蚊劑；清理鼠糞（先噴漂白水，不要掃）。
- [ ] **HY-10** (P1) Infant feeding: bottles cleaned with boiled water or cup feeding; formula made with water boiled and cooled to **~70 °C**; breastfeeding safest.
  嬰兒餵哺：奶瓶用沸水清洗或改用杯餵；沖奶粉用煮沸後放涼至**約 70°C** 的水；母乳最安全。
- [ ] **HY-11** (P1) Diarrhoea: ORS; home-made solution **1 L water + 6 level tsp sugar + ½ level tsp salt**; keep eating; watch children and older people.
  腹瀉：口服補液鹽；自製補液：**1 公升水 + 6 平茶匙糖 + 半平茶匙鹽**；繼續進食；留意兒童及長者。
  *Check: teaspoon sizes vary between countries; add a warning about too much salt? Advice for infants (continue breastfeeding)? Zinc for children?* 核對：各地茶匙大小不同，應否警告鹽分過多？嬰兒（繼續餵母乳）？兒童補鋅？
- [ ] **HY-12** (P1) When to seek medical help: diarrhoea > **2 days**, blood in stool, dehydration signs, fever, spreading wound infection, breathing difficulty, rash with fever.
  何時求醫：腹瀉超過 **2 天**、大便帶血、脫水徵狀、發燒、傷口感染擴散、呼吸困難、發燒兼出疹。

---

## 04 · Power & Water Outages · 停電停水 — `04-outages.md` (P2)

Suggested reviewers: food safety specialist, electrician, public health / toxicology (carbon monoxide).
建議審閱者：食物安全專家、電工、公共衞生／毒理學（一氧化碳）。

- [ ] **OU-01** (P2) Fridge cold **~4 h** unopened; full freezer **~48 h**, half-full **~24 h**.
  雪櫃未打開約保持 **4 小時**；滿的冰格約 **48 小時**，半滿約 **24 小時**。
- [ ] **OU-02** (P2) Discard perishables if fridge off > **4 h** or above **4 °C** for > **2 h**; refreezing thawed food if ice crystals remain; never taste-test.
  冷藏室停電超過 **4 小時**或高於 **4°C** 超過 **2 小時**要丟棄易腐食物；仍有冰晶可再冷藏；不可試味。
- [ ] **OU-03** (P1) Carbon monoxide: never use charcoal, barbecues or generators indoors/balconies/near windows; symptoms and response.
  一氧化碳：不可在室內、露台或窗邊用炭爐、燒烤爐、發電機；中毒徵狀及處理。
- [ ] **OU-04** (P2) Portable gas stove safety (oversized pans, side-by-side stoves, canister storage).
  便攜式石油氣爐安全（鍋具過大、兩爐並排、氣罐存放）。
- [ ] **OU-05** (P3) Resetting a tripped breaker; restoring power one appliance at a time.
  重設跳掣；逐件電器恢復使用。
- [ ] **OU-06** (P2) Flushing with a bucket (**4–6 L**); formula not with cloudy water after supply returns.
  用水桶沖廁（**4–6 公升**）；恢復供水後混濁的水不可沖奶。

---

## 07 · Food · 糧食 — `07-food.md` (P2)

Suggested reviewers: food safety specialist, dietitian.
建議審閱者：食物安全專家、營養師。

- [ ] **FO-01** (P3) Adult needs **~2,000 kcal/day**; storage amounts.
  成人每日約 **2,000 千卡**；儲糧份量。
- [ ] **FO-02** (P2) When not to eat canned food (bulging, leaking, rust, seam dents, spurting).
  罐頭不可食用的情況（脹罐、漏、生鏽、接縫凹陷、開罐噴出）。
- [ ] **FO-03** (P2) Thermal (flask) cooking: boil **2–3 min**, then hold **1–2 h** in a flask — is holding cooked rice/grains warm for hours a food-safety risk (e.g. *Bacillus cereus*)? Advise eating promptly?
  燜燒煮法：滾 **2–3 分鐘**後放入燜燒壺 **1–2 小時**。長時間溫熱存放飯類穀物有否食物安全風險（如蠟樣芽孢桿菌）？應否提醒盡快食用？
- [ ] **FO-04** (P2) Canned food safe to eat cold; self-heating meal safety; gas canister lasts **~1–1.5 h**.
  罐頭可凍食；自熱飯安全；每罐氣約用 **1–1.5 小時**。
- [ ] **FO-05** (P1) Special needs: infant formula **~70 °C** water; diabetes fast-acting sugar; allergies.
  特別需要：沖奶粉用**約 70°C** 的水；糖尿病人備速效糖；食物過敏。
- [ ] **FO-06** (P1) Foraging: never eat unidentified mushrooms/plants.
  野外覓食：不可進食無法確認的菇菌及植物。

---

## 09 · Fire & Evacuation · 火警及疏散 — `09-fire-evacuation.md` (P2)

Suggested reviewers: firefighter / fire safety officer.
建議審閱者：消防員／消防安全人員。

- [ ] **FE-01** (P1) Pan fire: never water; heat off, lid or fire blanket.
  油鍋起火：不可用水；關火，用鍋蓋或滅火氈。
- [ ] **FE-02** (P2) Smoke alarms: placement, test monthly, change batteries yearly.
  煙霧警報器：位置、每月測試、每年換電池。
- [ ] **FE-03** (P2) Extinguisher: only small fires; PASS; stand **2–3 m** away, back to exit.
  滅火筒：只處理小火；PASS 步驟；距離 **2–3 米**，背向出口。
- [ ] **FE-04** (P1) Leave or stay: feel door with back of hand; stay put and seal gaps with wet towels if corridor full of smoke; never jump; never use lift.
  離開或留守：用手背探門；走廊滿煙時留在屋內並用濕毛巾封門縫；不可跳樓；不可用電梯。
  *Check: "stay put" vs "get out" differs by building type and country. Is the framing safe for a global audience?* 核對：「留守」與「撤離」的建議因建築類型及國家而異，現時寫法對全球讀者是否安全？
- [ ] **FE-05** (P1) Escaping through smoke: stay low, wet cloth over nose and mouth (limited benefit), follow wall.
  穿越濃煙：壓低身體、濕布掩口鼻（作用有限）、沿牆走。
- [ ] **FE-06** (P1) Clothes on fire: stop, drop, roll; then burn first aid. Smoke inhalation: delayed symptoms, see a doctor.
  衣服着火：停、躺、滾；之後處理燒傷。吸入濃煙：徵狀可延遲出現，應求醫。
- [ ] **FE-07** (P1) Gas leak: no switches or flames, turn off valve, ventilate, leave, call from outside.
  煤氣洩漏：不可開關電器或用火、關總掣、打開窗、離開、在外面報警。

---

## 08 · Storms & Floods · 風暴及水災 — `08-storms-floods.md` (P2)

Suggested reviewers: emergency management, search and rescue, meteorologist.
建議審閱者：應急管理人員、搜救人員、氣象人員。

- [ ] **SF-01** (P1) Floodwater: **15 cm** of moving water can knock you over, **30 cm** can float a car.
  洪水：**15 厘米**急流可令人跌倒，**30 厘米**可令汽車浮起。
- [ ] **SF-02** (P1) Lightning: shelter indoors/hard-topped car; outdoors crouch on balls of feet, don't lie flat; wait **30 min** after last thunder.
  雷暴：在建築物或硬頂車內躲避；在戶外蹲下以前腳掌着地，不要平躺；最後一下雷聲後等 **30 分鐘**。
  *Check: some agencies now say the lightning crouch gives little protection and shouldn't be presented as making you safe.* 核對：部分機構指「閃電蹲姿」保護有限，不應令人以為可保安全。
- [ ] **SF-03** (P1) Electricity in a flooded home: switch off at main only if standing dry with dry hands.
  水浸時：只在站於乾爽地方、雙手乾爽時才關總掣。
- [ ] **SF-04** (P2) Safe room choice; the eye of the storm; landslide warning signs; after-storm hazards (downed lines, gas, CO from generators).
  安全房間選擇；風眼；山泥傾瀉警號；風暴過後的危險（電線、煤氣、發電機一氧化碳）。

---

## 05 · Fire & Shelter · 生火及庇護所 — `05-fire-shelter.md` (P3)

Suggested reviewers: search and rescue, wilderness first aid / outdoor instructor.
建議審閱者：搜救人員、野外急救或戶外導師。

- [ ] **FS-01** (P3) "Rule of threes" (3 min air, 3 h shelter, 3 days water, 3 weeks food) presented as approximations.
  「三的法則」以約數表達。
- [ ] **FS-02** (P2) Lost: stop, call, stay put; three whistle blasts.
  迷路：停下、求救、留在原地；吹哨三下。
- [ ] **FS-03** (P2) Foil blanket "shiny side towards you"; no alcohol; hypothermia signs.
  急救氈「反光面向身體」；不可飲酒；體溫過低徵狀。
- [ ] **FS-04** (P2) Fire safety, full extinguishing; never in a tent/enclosed shelter (CO).
  用火安全、徹底熄滅；不可在帳篷或密封庇護所內生火（一氧化碳）。

---

## 03 · Emergency Kit · 應急物資 — `03-emergency-kit.md` (P3)

Suggested reviewers: pharmacist, physician, emergency management.
建議審閱者：藥劑師、醫生、應急管理人員。

- [ ] **EK-01** (P2) Medication: at least **3 days** in go bag, **1–2 weeks** at home; refrigerated medicine (insulin) in power cuts; powered medical devices.
  藥物：應急包最少 **3 天**，家中 **1–2 星期**；停電時需冷藏的藥物（胰島素）；需電力的醫療儀器。
- [ ] **EK-02** (P3) Masks (surgical and N95), first aid supplies, baby and special-needs items.
  口罩（外科及 N95）、急救用品、嬰兒及特別需要物品。

---

## 10 · Communications · 通訊及求救訊號 — `10-communications.md` (P3)

Suggested reviewers: search and rescue, emergency dispatcher.
建議審閱者：搜救人員、緊急熱線接線員。

- [ ] **CO-01** (P2) Emergency number facts: 112 redirect on mobiles, calls without credit/SIM, SOS features.
  緊急號碼：手機撥 112 轉駁、沒有儲值或 SIM 卡也可撥打、SOS 功能。
- [ ] **CO-02** (P3) Distress signals: three blasts/flashes; SOS; ground symbols (V assistance, X medical help); Y/N body signals; signal mirror.
  求救訊號：三下哨聲或閃光；SOS；地面符號（V 需要協助、X 需要醫療）；Y／N 身體信號；反光鏡。

---

## 11 · Extreme Heat · 酷熱天氣 — `11-extreme-heat.md` (P1)

Suggested reviewers: emergency or sports medicine physician, occupational health, public health (heat-health), paramedic.
建議審閱者：急症科或運動醫學醫生、職業健康人員、公共衞生（高溫與健康）人員、救護員。

- [ ] **EH-01** (P2) Risk groups, including people on certain medicines; acclimatisation takes about **1–2 weeks**; humidity matters as much as temperature.
  高危人士（包括服用某些藥物的人）；身體適應高溫約需 **1–2 星期**；濕度與溫度同樣重要。
- [ ] **EH-02** (P2) Fans: once air is hotter than about **35 °C**, a fan alone can make things worse; wet the skin first.
  風扇：氣溫高於約 **35°C** 時，單靠風扇可能更差；應先弄濕皮膚。
  *Check: recent research suggests the threshold depends on humidity and age (lower for older people). Is a single figure acceptable?* 核對：近年研究指門檻視乎濕度及年齡（長者較低），用單一數字是否恰當？
- [ ] **EH-03** (P2) Hydration: drink before thirst; pale-yellow urine; replace salt with food or ORS after hours of heavy sweating; large amounts of plain water alone can be harmful; people on fluid restriction should ask their doctor.
  補充水分：未口渴先喝；尿液淡黃色；長時間大量出汗要靠食物或補液鹽補鹽；只喝大量清水可能有害；需限水的病人應問醫生。
- [ ] **EH-04** (P1) Never leave children or animals in a parked car.
  不可把兒童或動物留在停泊的車內。
- [ ] **EH-05** (P2) Desert: "ration sweat, not water"; sit 30 cm off the ground; stay with the vehicle; eat little if water is scarce.
  沙漠：「節省汗水，不要節省食水」；坐在離地 30 厘米的地方；留在車旁；缺水時少吃。
- [ ] **EH-06** (P2) Heat rash and heat cramps: first aid.
  熱疹及熱痙攣的處理。
- [ ] **EH-07** (P1) Heat exhaustion: signs; lie down, **raise legs slightly**, cool, sips if alert; seek help if vomiting, worsening or not better within **~1 hour**.
  熱衰竭：徵狀；平臥、**稍為抬高雙腳**、降溫、清醒才可小口喝水；嘔吐、惡化或約 **1 小時**內未好轉要求醫。
- [ ] **EH-08** (P1) Heat stroke: ~**40 °C** or more, hot skin dry **or** sweating, confusion as key sign; call emergency; **cold-water immersion up to the neck** is best, otherwise continuous soaking + fanning + ice packs to neck/armpits/groin; cool until help arrives or clearly better; no drinks if confused; **no paracetamol or aspirin**; recovery position and CPR if needed.
  中暑：約 **40°C** 或以上，皮膚熱而乾**或**仍出汗，神志不清是主要警號；求救；**浸冷水至頸部**最好，否則不斷淋水加扇風及冰敷頸、腋下、腹股溝；持續降溫直至救援到達或明顯好轉；神志不清不可給飲品；**不可給撲熱息痛或阿士匹靈**；需要時擺復原臥式及做心肺復甦。
  *Check: is advising lay people to immerse someone safe without monitoring (risk of over-cooling, drowning)? Note: First Aid article FA-17 should match this wording.* 核對：建議一般人在沒有監測下進行冷水浸泡是否安全（過度降溫、遇溺風險）？另外，急救文章 FA-17 的寫法應與此一致。
- [ ] **EH-09** (P3) Pets: pavement test with back of hand; heat stress signs; cool (not ice-cold) water and vet.
  寵物：用手背測試路面；中暑徵狀；用涼水（非冰水）降溫並聯絡獸醫。

---

## 14 · Psychological First Aid · 心理急救 — `14-psychological-first-aid.md` (P1)

Suggested reviewers: psychiatrist, clinical psychologist, disaster mental health worker, crisis-line or PFA trainer, child psychologist.
建議審閱者：精神科醫生、臨床心理學家、災難心理健康工作者、危機熱線或心理急救導師、兒童心理學家。

- [ ] **PF-01** (P2) "Normal reactions" list and the message that most people recover with time and support.
  「正常反應」清單，以及大部分人會隨時間及支援康復的訊息。
- [ ] **PF-02** (P2) Self-calming: box breathing (4-4-4-4, longer out-breath), 5-4-3-2-1 grounding, "next small step".
  自我平靜：方形呼吸（4-4-4-4，呼氣稍長）、5-4-3-2-1 著陸練習、「下一小步」。
  *Check: is breath-holding appropriate for people prone to panic attacks?* 核對：閉氣步驟是否適合容易驚恐發作的人？
- [ ] **PF-03** (P2) Survival-situation mindset advice (admit stress, plan, routine, hope).
  求生處境的心態建議（承認壓力、計劃、作息、保持希望）。
- [ ] **PF-04** (P1) Prepare, Look, Listen, Link steps, and the do / don't lists.
  準備、觀察、聆聽、連結的步驟，以及應做與不應做清單。
  *Check: consistency with current WHO / IASC PFA guidance; any wording that could be culturally inappropriate globally.* 核對：是否符合現行 WHO／IASC 心理急救指引；有否在部分文化中不恰當的字眼。
- [ ] **PF-05** (P1) "Don't force anyone to talk"; going over traumatic events in detail soon afterwards can make things worse.
  「不要強迫別人說」；事後不久詳細重述創傷經歷可能令情況更差。
- [ ] **PF-06** (P2) Children: reactions by age group; limit media exposure; keep families together; unaccompanied children.
  兒童：各年齡層的反應；減少接觸新聞影像；讓家庭留在一起；無人陪伴的兒童。
- [ ] **PF-07** (P2) Helper self-care.
  助人者的自我照顧。
- [ ] **PF-08** (P1) When to get professional help, including symptoms lasting **a month or more**.
  何時尋求專業協助，包括徵狀持續 **一個月或以上**。
- [ ] **PF-09** (P1) Suicide risk: ask directly; asking does not plant the idea; don't leave alone if risk is immediate; remove means; contact a crisis line or emergency services.
  自殺風險：直接詢問；詢問不會令對方產生念頭；風險迫切時不要讓對方獨處；移走危險物品；聯絡危機熱線或緊急服務。
  *Check: wording and safety for lay readers; should we point to an international helpline directory instead of "find your local number"?* 核對：對一般讀者的措辭及安全性；應否提供國際求助熱線名錄，而非只叫讀者「查找當地號碼」？

---

## 12 · If You Are Lost · 迷路時怎麼辦 — `12-lost.md` (P2)

Suggested reviewers: search and rescue volunteer, mountain rescue, wilderness first aid instructor.
建議審閱者：搜救義工、山嶺救援人員、野外急救導師。

- [ ] **LO-01** (P2) S.T.O.P.; stay put vs move criteria; "walk downhill to water" with the gorge/cliff warning.
  S.T.O.P.；留在原地或移動的判斷準則；「往下走找水源」及峽谷懸崖警告。
  *Check: is "walk downhill" good general advice, given search data on lost-person behaviour?* 核對：按迷路者行為的搜救數據，「往下走」是否適合作一般建議？
- [ ] **LO-02** (P2) Phone use: GPS works without signal; emergency texts; satellite SOS; battery care in cold.
  手機：沒有訊號 GPS 仍可用；緊急短訊；衞星求救；寒冷時保護電池。
- [ ] **LO-03** (P2) Waiting spot and priorities: weather protection → water → signals; ground insulation.
  等候地點及優先次序：防風雨 → 食水 → 求救訊號；地面隔熱。
- [ ] **LO-04** (P1) Stranded vehicle in snow: keep exhaust clear, run the engine about **10 minutes each hour**, window slightly open (carbon monoxide).
  車輛被困雪中：保持排氣管暢通，每小時只開引擎約 **10 分鐘**，窗戶稍為打開（一氧化碳）。
- [ ] **LO-05** (P2) Children: "stay put and hug a tree", answer strangers calling your name, whistle.
  兒童：「留在原地、抱住大樹」、有人叫名字要回應（即使是陌生人）、吹哨子。
- [ ] **LO-06** (P3) Signalling and prevention checklist.
  求救訊號及出發前預防清單。

---

## 13 · Finding Direction Without GPS · 沒有 GPS 時辨認方向 — `13-navigation.md` (P3)

Suggested reviewers: outdoor / navigation instructor, orienteering coach, amateur astronomer.
建議審閱者：戶外或野外定向導師、定向運動教練、業餘天文愛好者。

This article is not medical, but wrong directions can get people more lost. Please check the methods are described correctly for both hemispheres.
此文章與醫療無關，但方向錯誤會令人更迷失。請核對各方法在南北半球的描述是否正確。

- [ ] **NA-01** (P2) Shadow-tip and equal-shadow methods (first mark west).
  影端法及等影法（第一個標記為西）。
- [ ] **NA-02** (P2) Watch method in each hemisphere, with the daylight-saving adjustment.
  南北半球的手錶法，包括夏令時間調整。
- [ ] **NA-03** (P2) Stars: Polaris via the Big Dipper (~5×) and Cassiopeia; Southern Cross (~4.5×); star movement; Orion's Belt.
  星象：以北斗七星（約 5 倍）及仙后座找北極星；南十字星（約 4.5 倍）；觀察星體移動；獵戶座腰帶。
- [ ] **NA-04** (P3) Moon methods; improvised compass (30–50 strokes in one direction); natural-sign myths; declination.
  月亮辨向；自製指南針（同一方向擦 30–50 次）；自然現象的迷思；磁偏角。

---

## 15 · Earthquakes · 地震 — `15-earthquakes.md` (P1)

Suggested reviewers: earthquake / civil protection specialist, structural engineer, search and rescue (USAR) team member, tsunami warning or coastal emergency planner.
建議審閱者：地震或民防專家、結構工程師、城市搜救隊成員、海嘯預警或沿岸應急規劃人員。

- [ ] **EQ-01** (P1) Drop, Cover, Hold On; stay inside; don't run outside or stand in a doorway; in bed stay put with pillow; Lock, Cover, Hold On for wheelchairs.
  趴下、掩護、穩住；留在室內；不要往外跑或站在門框下；在床上用枕頭護頭；輪椅使用者「鎖定、掩護、穩住」。
  *Check: is this advice right for regions with many unreinforced masonry or adobe buildings, where collapse is more likely?* 核對：在大量未加固磚石或泥磚建築的地區，這些建議是否仍然適用？
- [ ] **EQ-02** (P2) Outdoors and city streets (step into a strong building's doorway rather than stay on the pavement); driving; mountains.
  戶外及市區街道（寧可躲進堅固建築物門口，不要留在行人路上）；駕駛中；山區。
- [ ] **EQ-03** (P1) Trapped: don't light flames; tap on pipes or use a whistle; shout only as last resort.
  被困：不可點火；敲打水管或吹哨子；叫喊只作最後手段。
- [ ] **EQ-04** (P1) Tsunami natural warnings (strong or long shaking ~**20 s**, sea withdrawing, roar); go on foot to **30 m above sea level or 3 km inland**; vertical evacuation as last resort; multiple waves.
  海嘯自然警號（強烈或持續約 **20 秒**的搖晃、海水後退、巨響）；步行到**海拔 30 米或離岸 3 公里**；垂直疏散作最後手段；海浪會一連串出現。
- [ ] **EQ-05** (P1) After shaking: gas leak actions, electricity, leaving damaged buildings, stored water in heater and cistern.
  搖晃後：燃氣洩漏的處理、電力、離開受損建築物、熱水爐及水箱存水。
- [ ] **EQ-06** (P2) Myths: doorway, "triangle of life", small quakes.
  迷思：門框、「生命三角」、小地震。

---

## 16 · Extreme Cold and Winter Storms · 嚴寒天氣及冬季風暴 — `16-cold-weather.md` (P1)

Suggested reviewers: emergency or wilderness medicine physician, mountain rescue, paramedic, cold-water safety instructor, fire safety officer (heating).
建議審閱者：急症科或野外醫學醫生、山嶺救援人員、救護員、冷水安全導師、消防安全主任（取暖設備）。

- [ ] **CW-01** (P1) Carbon monoxide: never use generators, barbecues, charcoal or gas ovens indoors; symptoms; get to fresh air.
  一氧化碳：切勿在室內使用發電機、燒烤爐、木炭或燃氣焗爐取暖；徵狀；到空氣流通處。
- [ ] **CW-02** (P2) Heaters **1 m (3 ft)** from anything that burns; one warm room; avoid cotton; avoid sweating; heart risk when shovelling snow.
  暖爐與可燃物保持 **1 米（3 呎）**；只用一個房間保暖；避免棉質衣物；避免出汗；鏟雪時的心臟風險。
- [ ] **CW-03** (P1) Frostbite: signs; treat hypothermia first; don't walk on frozen feet; rewarm in **warm, not hot** water; no rubbing, no direct heat; **don't rewarm if it may refreeze**; don't break blisters.
  凍傷：徵狀；先處理體溫過低；不要用凍傷的腳走路；用**溫水而非熱水**回暖；不可搓擦或直接加熱；**可能再結冰便不要回暖**；不要弄破水泡。
  *Check: should we give a water temperature range (e.g. 37–39 °C) or is "comfortable to an unaffected hand" safer for lay readers?* 核對：應否提供水溫範圍（例如 37–39°C），還是「用沒受傷的手試水感覺舒適」對一般讀者更安全？
- [ ] **CW-04** (P1) Hypothermia: below **35 °C**; signs including shivering stopping as a danger sign; handle gently, keep flat; remove wet clothes; insulate; warm the core first; warm sweet drinks only if fully alert; no rubbing, hot baths or alcohol; prolonged CPR.
  體溫過低：低於 **35°C**；徵狀，包括停止發抖是危險訊號；動作輕柔、保持平躺；除去濕衣；隔熱；先溫暖身體中央；完全清醒才可喝溫暖甜飲；不可搓擦、浸熱水或喝酒；持續心肺復甦。
  *Note: First Aid article (hypothermia section) and Fire & Shelter should match this wording.* 註：「急救」一文（體溫過低部分）及「生火與庇護所」的寫法應與此一致。
- [ ] **CW-05** (P2) Trench (immersion) foot: prevention and care.
  戰壕足（浸泡足）：預防及處理。
- [ ] **CW-06** (P1) Falling through ice: control breathing first; turn back the way you came; kick to horizontal; roll away; "reach or throw, don't go".
  跌入冰下：先控制呼吸；轉向來時方向；踢腳令身體水平；滾動離開；「伸手或拋物，不要下水」。
  *Check: is the advice to rest arms on the ice so they freeze to it appropriate for a general audience?* 核對：「把手臂放在冰上讓其凍結以保持浮起」是否適合一般讀者？

---

## 17 · Wildfire Smoke and Air Pollution · 山火煙霧及空氣污染 — `17-smoke-air-quality.md` (P2)

Suggested reviewers: respiratory physician, public health (air quality), occupational hygienist (respirator fit), wildfire service or fire officer.
建議審閱者：呼吸科醫生、公共衞生（空氣質素）人員、職業衞生師（口罩貼合度）、山火救援或消防人員。

- [ ] **AQ-01** (P1) When to seek emergency care: chest pain, severe breathlessness, wheeze not relieved by usual inhaler.
  何時緊急求醫：胸口痛、嚴重氣促、平日吸入劑無法舒緩的喘鳴。
- [ ] **AQ-02** (P2) Respirators (N95/KN95/FFP2/KF94) work only with a tight seal; cloth/surgical masks don't help much; no protection from gases; children; people with heart/lung disease.
  防護口罩（N95／KN95／FFP2／KF94）必須緊貼才有效；布口罩及外科口罩作用不大；不能阻擋氣體；兒童；心肺病患者。
- [ ] **AQ-03** (P2) Clean-air room steps; don't add indoor pollution; heat may be the greater danger.
  潔淨空氣房的步驟；不在室內製造污染；高溫可能是更大危險。
- [ ] **AQ-04** (P2) Home-made box-fan filter (MERV 13, one or four filters) and its safety notes.
  自製方形風扇濾網（MERV 13，一塊或四塊濾網）及安全提示。
  *Check: are MERV ratings understood outside North America? Should we add the equivalent ISO 16890 / EN 779 class (e.g. ePM1 50%+ / F7)?* 核對：北美以外的讀者是否認識 MERV 評級？應否加上對應的 ISO 16890／EN 779 等級（例如 ePM1 50% 以上／F7）？
- [ ] **AQ-05** (P1) Wildfire: leave early; trapped in a vehicle, building or on foot.
  山火：及早離開；被困車內、建築物內或徒步時的應對。
- [ ] **AQ-06** (P3) Ash clean-up; dust storms and volcanic ash (pull off, lights off, foot off brake).
  清理灰燼；沙塵暴及火山灰（駛離路面、關燈、腳離剎車）。

---

## 18 · Chemical and Radiation Emergencies · 化學品及輻射事故 — `18-chemical-radiation.md` (P1)

Suggested reviewers: toxicologist or poison centre specialist, hazmat firefighter, radiation protection / health physicist, emergency physician.
建議審閱者：毒理學家或中毒諮詢中心專家、危險品處理消防員、輻射防護專家、急症科醫生。

- [ ] **HZ-01** (P1) Outdoors: upwind, uphill, upstream; move crosswind out of the plume; ~**1 km** distance; don't approach casualties.
  戶外：上風、上坡、上游；橫越風向離開雲團；約 **1 公里**距離；不要走近傷者。
  *Check: is a single distance figure appropriate, given that it depends on the substance and release size?* 核對：安全距離視乎物質及外洩規模，用單一數字是否恰當？
- [ ] **HZ-02** (P1) Shelter in place: close up, turn off ventilation; **above ground for chemicals**, **basement / centre of building for radiation**; sealing with plastic and tape only for a few hours; **24 hours** for radiation.
  就地避難：關好門窗、關掉通風；**化學品選地面以上**、**輻射選地庫或建築物中央**；膠布膠紙密封只適用數小時；輻射時留 **24 小時**。
- [ ] **HZ-03** (P1) Self-decontamination: remove outer clothing first; cut off over-the-head items; shower with soap, shampoo, **no conditioner**; eyes **10–15 minutes**; discard contact lenses; don't induce vomiting.
  自行清除污染：先脫外層衣物；需從頭脫下的衣服剪開；用肥皂淋浴、洗頭水洗頭、**不用護髮素**；眼睛沖洗 **10–15 分鐘**；丟棄隱形眼鏡；不要催吐。
  *Check: some guidance now says to rinse eyes for 15–20 minutes for chemicals. Which figure should we use? Should the First Aid article (chemical burns, 20 min) match?* 核對：部分指引建議化學品入眼沖洗 15–20 分鐘，應採用哪個數字？「急救」一文（化學燒傷 20 分鐘）是否應一致？
- [ ] **HZ-04** (P1) Potassium iodide: thyroid and radioactive iodine only; only on official advice; not iodised salt or iodine antiseptic.
  碘化鉀：只保護甲狀腺、只防放射性碘；只在官方指示下服用；不可用加碘鹽或碘消毒液代替。
- [ ] **HZ-05** (P2) Nuclear explosion: don't look at flash; take cover; get deep inside a solid building within minutes; stay **24 hours**.
  核爆：不要望向閃光；尋找掩護；幾分鐘內進入堅固建築物深處；留在室內 **24 小時**。
- [ ] **HZ-06** (P2) Household chemicals: bleach + ammonia, bleach + acids, bleach + alcohol.
  家用化學品：漂白水 + 氨、漂白水 + 酸、漂白水 + 酒精。

---

<a id="中文說明"></a>

## 中文說明

Project-Cache 是一個免費、離線優先的生存知識網站，提供英文及繁體中文版本，內容適用於世界各地。部分文章包含急救步驟、份量及數字，讀者可能會在真正的緊急情況下、無人可問時照做。在移除「草稿／未經審閱」標示之前，我們希望由合資格人士核實這些內容。

**我們正在尋找**：醫生、護士、救護員、藥劑師、認可急救或心肺復甦法導師、公共衞生及供水衞生（WASH）專業人員、食物安全專家、消防員及搜救義工。

### 如何審閱

1. 在上面選一篇文章（或其中一項）。每項標有 **P1**（如有錯誤可導致死亡或嚴重傷害）、**P2**（可導致受傷或患病）或 **P3**（一般安全建議）。
2. 閱讀 `content/zh/` 或 `content/en/` 中的文章（中英文內容應該一致）。
3. 開一個 **Content review / 內容審閱** issue（Issues → New issue → *Content review*），按項目編號標示 ✅ 正確、✏️ 需要修改或 ❓ 不確定。如可以，請註明所依據的指引或資料來源（例如 ILCOR、AHA、ERC、IFRC、WHO、CDC）。
4. 發現清單以外的錯誤？請用 **Content error / 內容錯誤** issue 表格。

撰寫原則（提出修改時請留意）：
- **全球適用**：不提及個別國家的熱線、機構或品牌。如做法確實因地區而異（例如蛇咬處理），請說明，我們會加上註明。
- **為一般讀者而寫**：建議必須讓未受訓練、只有家居用品的人也能安全執行。
- **不使用受版權保護的文字**：請用自己的文字描述修改，不要貼上付費手冊或課程的原文。
- 審閱屬義務性質，不能取代專業意見。經你同意後，我們會在文章的審閱紀錄中以 GitHub 用戶名稱（及你願意公開的資歷）鳴謝。

各項目的中文內容已並列於上方清單中。
