export const englishSubject = {
  id: 'english',
  name: 'ภาษาอังกฤษ',
  emoji: '🌍',
  accent: '#0EA5E9',
  softColor: 'rgba(14, 165, 233, 0.14)',
  gradient: 'linear-gradient(135deg, #0284C7 0%, #0EA5E9 100%)',
  description: 'ภาษาอังกฤษ ม.4 เทอม 2 กลางภาค: Tenses Mastery, Passive Voice & Causative, If-Clauses & Wish',
  topics: [
    {
      id: 'eng-tense',
      title: 'Tenses & Aspect Mastery',
      subtitle: 'Present Group & Stative Verbs • Past Group • Future & Time Clause • Error ID & Time Markers',
      examWeight: 'ออกสอบบ่อยมาก',
      readMinutes: 24,
      labId: 'eng-tense',
      lessons: [
        {
          id: 'et-1',
          title: '1. Present Group ทั้ง 4 รูป และ Stative Verbs ที่ห้ามเติม -ing',
          body: [
            'กลุ่ม Present Tenses ใช้บอกเวลาปัจจุบัน 4 มิติ ได้แก่ Present Simple (S + V.1 s/es) สำหรับความจริงทั่วไป กิจวัตร ตารางเวลา และข้อเท็จจริงทางวิทยาศาสตร์ และ Present Continuous (S + is/am/are + V.ing) สำหรับเหตุการณ์ที่กำลังดำเนินอยู่ ณ ขณะพูด ชั่วคราว หรือแผนการที่นัดหมายไว้แน่นอนแล้วในอนาคตอันใกล้',
            'Present Perfect (S + have/has + V.3) เชื่อมโยง "อดีตมาถึงปัจจุบัน" ใช้กับเหตุการณ์ที่เริ่มในอดีตและยังทำต่อจนถึงตอนนี้ (since/for) เหตุการณ์ที่เพิ่งจบลงและผลยังคงอยู่ (just/already/yet) หรือประสบการณ์ชีวิตที่ไม่ระบุเวลาชัดเจน (ever/never/twice/so far)',
            'Present Perfect Continuous (S + have/has + been + V.ing) เน้น "ความต่อเนื่องและระยะเวลา" ของการกระทำที่ทำมาเรื่อยๆ จนถึงปัจจุบัน (และอาจยังทำต่อหรือเพิ่งหยุดหมาดๆ เช่น ดูเหนื่อย/มือเปื้อน) มักพบคำว่า all morning, all day, for hours, how long',
            'ข้อยกเว้นสำคัญที่ข้อสอบชอบออกคือ Stative Verbs (กริยาบอกสภาพ/ความรู้สึก/ความเป็นเจ้าของ/ความคิด) เช่น know, believe, understand, love, hate, own, belong, seem, consist of กริยากลุ่มนี้ห้ามใช้ในรูป Continuous (-ing) ให้ถอยมาใช้ Simple หรือ Perfect แทน เว้นแต่ความหมายเปลี่ยนเป็นกริยาแสดงการกระทำ (เช่น have = กิน, think = กำลังครุ่นคิด, see = นัดพบ)',
          ],
          keyTerms: [
            { term: 'Stative Verbs', def: 'กริยาแสดงสภาวะ ความคิด ความรู้สึก หรือความเป็นเจ้าของ (know, love, own, belong, seem) ปกติไม่ใช้รูป V.ing' },
            { term: 'Action / Dynamic Verbs', def: 'กริยาแสดงการกระทำที่มองเห็นจุดเริ่ม-จบได้ (run, cook, study, repair) ใช้ได้ทั้งรูป Simple และ Continuous' },
            { term: 'Present Perfect vs Perf. Cont.', def: 'Perfect เน้นผลลัพธ์/จำนวนครั้ง (I have read 3 books) ส่วน Perf. Cont. เน้นความยาวนานต่อเนื่อง (I have been reading for 2 hours)' },
          ],
          keyBoxes: [
            {
              label: 'สูตรกลุ่ม Present ทั้ง 4 และโครงสร้างคู่ since',
              formula: 'Present Simple:      S + V.1 (s/es)                → always, usually, every day\nPresent Continuous:  S + is/am/are + V.ing         → now, right now, at the moment\nPresent Perfect:     S + have/has + V.3            → since, for, already, yet, so far, ever\nPresent Perf. Cont.: S + have/has + been + V.ing   → for 2 hours, all morning, lately\nสูตรคู่ since:        S + have/has + V.3 (หรือ been V.ing) + since + S + V.2',
              note: 'หลัง since ถ้าตามด้วยประโยค ต้องใช้ Past Simple (V.2) เสมอ เช่น She has worked here since she graduated.',
            },
          ],
          miniTable: {
            title: 'Stative Verbs ที่เปลี่ยนความหมายเมื่อเติม -ing',
            headers: ['กริยา', 'ความหมายแบบ Stative (ไม่เติม -ing)', 'ความหมายแบบ Action (เติม -ing ได้)'],
            rows: [
              ['have', 'มี/เป็นเจ้าของ (I have a car.)', 'กำลังกิน/จัดงาน (I am having lunch.)'],
              ['think', 'มีความเห็นว่า (I think it is good.)', 'กำลังครุ่นคิด (I am thinking about my future.)'],
              ['see', 'มองเห็น/เข้าใจ (I see what you mean.)', 'นัดพบ/คบหา (I am seeing the dentist today.)'],
              ['taste / smell', 'มีรสชาติ/มีกลิ่น (The soup tastes salty.)', 'กำลังชิม/ดม (The chef is tasting the soup.)'],
            ],
          },
          stepGuide: {
            title: 'วิธีเลือก Present Group ใน 3 ขั้น',
            steps: [
              'เช็กก่อนว่ากริยาในโจทย์เป็น Stative Verb หรือไม่ (เช่น know, belong, understand) ถ้าใช่ให้ตัดตัวเลือก -ing ทิ้งทันที',
              'มองหา Time Marker: กิจวัตร/ความจริง → V.1 | กำลังทำตอนนี้ → is/am/are V.ing | เชื่อมอดีตถึงตอนนี้ (since/for/yet/so far) → have/has V.3',
              'ถ้าต้องเลือกระหว่าง Present Perfect กับ Present Perfect Continuous ให้ดูว่าเน้น "จำนวนครั้ง/ผลสำเร็จ" (Perfect) หรือเน้น "ทำต่อเนื่องยาวนาน/all day" (Perf. Cont.)',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'My sister _____ (work) at this hospital since she _____ (graduate) in 2022.',
              steps: [
                'หน้า since เป็นเหตุการณ์ที่เริ่มในอดีตและทำต่อเนื่องมาถึงปัจจุบัน → ใช้ Present Perfect: has worked',
                'หลัง since เป็นจุดเริ่มต้นในอดีตที่ระบุปีชัด (in 2022) → ใช้ Past Simple (V.2): graduated',
              ],
              answer: 'has worked / graduated',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'I _____ (know) my best friend for ten years, and right now we _____ (have) dinner together.',
              steps: [
                'ช่องแรกมี for ten years แต่กริยา know เป็น Stative Verb ห้ามใช้ have been knowing → ต้องใช้ Present Perfect: have known',
                'ช่องสองมี right now และ have dinner แปลว่า "กินข้าวเย็น" (Action Verb) → ใช้ Present Continuous: are having',
              ],
              answer: 'have known / are having',
            },
          ],
          pitfall: 'ห้ามใช้ Present Perfect คู่กับคำระบุเวลาอดีตที่จบไปแล้วเด็ดขาด! เช่น "I have seen him yesterday" ผิด ต้องเป็น "I saw him yesterday" และห้ามเขียน "I am knowing him" หรือ "I have been knowing him"',
        },
        {
          id: 'et-2',
          title: '2. Past Group ทั้ง 4 รูป และการจับคู่เหตุการณ์ซ้อนในอดีต',
          body: [
            'กลุ่ม Past Tenses ใช้อธิบายเหตุการณ์ที่จบลงไปแล้วในอดีตโดยไม่เชื่อมต่อกับปัจจุบัน เริ่มจาก Past Simple (S + V.2) ซึ่งต้องมีบริบทหรือคำบอกเวลาอดีตชัดเจน เช่น yesterday, last week, two days ago, in 2018 หรือเหตุการณ์ที่เล่าต่อกันเป็นลำดับ (She entered, sat down, and opened her book)',
            'Past Continuous (S + was/were + V.ing) ใช้กับเหตุการณ์ที่ "กำลังดำเนินอยู่ ณ จุดเวลาเจาะจงในอดีต" (at 8 p.m. last night) หรือใช้คู่กับ Past Simple เมื่อเหตุการณ์หนึ่งกำลังดำเนินอยู่แล้วอีกเหตุการณ์สั้นๆ เข้ามาแทรก (Interrupted Action) รวมถึงใช้คู่กันสองฝั่ง (was/were V.ing + while + was/were V.ing) เมื่อสองเหตุการณ์กำลังดำเนินไปพร้อมกันในอดีต',
            'Past Perfect (S + had + V.3) ใช้กับ "อดีตที่เกิดก่อนอีกอดีตหนึ่ง" เสมอ จำง่ายว่าเหตุการณ์เกิดก่อนใช้ had + V.3 และเหตุการณ์เกิดทีหลังใช้ V.2 มักพบคำเชื่อม before, after, by the time, when, until และโครงสร้าง Inversion เชิงเน้นว่าเพิ่งเสร็จก็เกิดอีกอย่างทันที เช่น Hardly had S + V.3 when S + V.2 และ No sooner had S + V.3 than S + V.2',
            'Past Perfect Continuous (S + had + been + V.ing) คล้าย Past Perfect แต่เน้นระยะเวลาที่ทำต่อเนื่องมาก่อนอีกเหตุการณ์ในอดีต เช่น He was exhausted because he had been running for an hour before he reached the camp.',
          ],
          keyTerms: [
            { term: 'Interrupted Action', def: 'เหตุการณ์กำลังทำอยู่ (was/were + V.ing) แล้วมีเหตุการณ์สั้นเข้ามาแทรก (V.2) มักเชื่อมด้วย while / when / as' },
            { term: 'Parallel Past Actions', def: 'สองเหตุการณ์ที่กำลังดำเนินคู่ขนานไปพร้อมกันในอดีต ใช้ Past Continuous ทั้งสองฝั่งเชื่อมด้วย while' },
            { term: 'Past-in-the-Past', def: 'เหตุการณ์ที่เกิดและจบก่อนอีกจุดเวลาในอดีต ใช้ Past Perfect (had + V.3) คู่กับ Past Simple (V.2)' },
          ],
          keyBoxes: [
            {
              label: 'สูตรจับคู่อดีต 4 คู่ทองคำที่ออกสอบบ่อยสุด',
              formula: '1) กำลังทำ + แทรก:    While S + was/were V.ing, S + V.2  (หรือ When S + V.2, S + was/were V.ing)\n2) ทำพร้อมกัน:         While S + was/were V.ing, S + was/were V.ing\n3) เกิดก่อน + หลัง:    After S + had V.3, S + V.2  |  Before / By the time S + V.2, S + had V.3\n4) Inversion อดีต:     Hardly / Scarcely + had + S + V.3 + when + S + V.2\n                       No sooner + had + S + V.3 + than + S + V.2',
              note: 'จำง่ายที่สุด: "เกิดก่อน had V.3 • กำลังทำ was/were V.ing • แทรกหรือเกิดทีหลัง V.2"',
            },
          ],
          miniTable: {
            title: 'เปรียบเทียบการใช้คำเชื่อมเวลาในอดีต',
            headers: ['คำเชื่อม', 'โครงสร้างที่ตามหลังทันที', 'ประโยคอีกฝั่ง', 'ความหมาย'],
            rows: [
              ['While / As', 'Past Continuous (was/were V.ing)', 'Past Simple (V.2) หรือ Past Cont.', 'ขณะที่กำลังทำอยู่'],
              ['After', 'Past Perfect (had + V.3)', 'Past Simple (V.2)', 'หลังจากทำสิ่งแรกเสร็จแล้ว'],
              ['Before / By the time', 'Past Simple (V.2)', 'Past Perfect (had + V.3)', 'ก่อนที่ / เมื่อถึงเวลาที่...'],
              ['Hardly ... when', 'Hardly + had + S + V.3', 'when + S + V.2', 'แทบจะไม่ทันไรก็...'],
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'While I _____ (study) in my room, my phone suddenly _____ (ring).',
              steps: [
                'หลัง While เป็นเหตุการณ์ที่กำลังดำเนินอยู่ต่อเนื่อง → ใช้ Past Continuous: was studying',
                'เสียงโทรศัพท์ดังขึ้นมาแทรกแบบฉับพลัน (suddenly) → ใช้ Past Simple: rang',
              ],
              answer: 'was studying / rang',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'By the time we _____ (arrive) at the station, the last train _____ (already / leave).',
              steps: [
                'By the time ตามด้วยเหตุการณ์ที่เกิดทีหลังในอดีต → ใช้ Past Simple: arrived',
                'รถไฟขบวนสุดท้ายออกไปแล้วก่อนที่เราจะไปถึง → เกิดก่อนใช้ Past Perfect: had already left',
              ],
              answer: 'arrived / had already left',
            },
          ],
          pitfall: 'อย่าสับสนคำว่า By the time! ถ้าตามด้วย V.2 (อดีต) อีกฝั่งต้องเป็น Past Perfect (had + V.3) แต่ถ้าตามด้วย V.1 (ปัจจุบัน) อีกฝั่งต้องเป็น Future Perfect (will have + V.3)! และใน Hardly...when ห้ามใช้ than (than คู่กับ No sooner เท่านั้น)',
        },
        {
          id: 'et-3',
          title: '3. Future Group และกฎเหล็กของ Time Clause (ห้ามใช้ will)',
          body: [
            'การบอกอนาคตในภาษาอังกฤษไม่ได้มีแค่ will แต่ต้องเลือกให้ตรงเจตนา: will + V.1 ใช้กับการตัดสินใจเดี๋ยวนั้น (Spontaneous Decision) การให้สัญญา/เสนอความช่วยเหลือ (I will help you) และการคาดเดาจากความเห็นส่วนตัว (I think, probably, perhaps) ส่วน be going to + V.1 ใช้กับแผนที่ตั้งใจไว้แล้วล่วงหน้า (Prior Plan) และการคาดการณ์ที่มี "หลักฐานชัดเจนตรงหน้า" เช่น Look at those dark clouds! It is going to rain.',
            'นอกจากนี้ Present Continuous (is/am/are + V.ing) ใช้กับนัดหมายส่วนตัวที่จองเวลา/สถานที่แน่นอนแล้ว (I am flying to Tokyo tomorrow night) และ Present Simple (V.1) ใช้กับตารางเวลาทางการของรถไฟ เครื่องบิน หนัง หรือโรงเรียน (The train leaves at 7:30 a.m. tomorrow)',
            'Future Continuous (S + will + be + V.ing) ใช้กับเหตุการณ์ที่จะ "กำลังดำเนินอยู่ ณ จุดเวลาเจาะจงในอนาคต" เช่น At 10 a.m. tomorrow, I will be taking my English exam. ส่วน Future Perfect (S + will + have + V.3) ใช้กับเหตุการณ์ที่จะ "เสร็จสมบูรณ์ก่อนจุดเวลาหนึ่งในอนาคต" มักพบคำว่า by + เวลาอนาคต (by next month, by 2030) หรือ by the time + Present Simple',
            'กฎเหล็กที่ออกสอบทุกสนามคือ กฎ Time Clause: หลังคำเชื่อมเวลาอนาคต ได้แก่ when, while, before, after, as soon as, until/till, once, by the time ห้ามใช้ will/would เด็ดขาด! ต้องลดรูปมาใช้ Present Simple (V.1) หรือ Present Perfect (have/has V.3) แทน',
          ],
          keyTerms: [
            { term: 'will vs be going to', def: 'will = ตัดสินใจทันที/สัญญา/เดาเอง | be going to = วางแผนไว้ก่อนแล้ว หรือมีหลักฐานเห็นชัดตรงหน้า' },
            { term: 'Future Perfect', def: 'S + will have + V.3 แสดงเหตุการณ์ที่จะทำเสร็จเรียบร้อยก่อนถึงเวลาที่กำหนดในอนาคต (by + เวลาอนาคต)' },
            { term: 'Time Clause Rule', def: 'อนุประโยคบอกเวลาอนาคต (when, as soon as, until, before, after) ห้ามใส่ will ให้ใช้ Present Simple แทน' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Future Group และ Time Clause ห้ามใส่ will',
              formula: 'Future Simple:     S + will + V.1  |  S + is/am/are + going to + V.1\nFuture Continuous: S + will + be + V.ing       (at this time tomorrow, at 9 a.m. next Monday)\nFuture Perfect:    S + will + have + V.3       (by next year, by 5 p.m., by the time + V.1)\nกฎ Time Clause:    Main Clause (will + V.1) + when / as soon as / until / before + S + V.1 (ห้าม will!)',
              note: 'ตัวอย่างถูก: I will text you as soon as I arrive. (ผิดถ้าเขียน as soon as I will arrive)',
            },
          ],
          stepGuide: {
            title: 'ขั้นตอนเช็กโจทย์ Future Tense ให้เป๊ะ 100%',
            steps: [
              'ตรวจว่าช่องว่างอยู่ใน Time Clause (หลัง when, as soon as, until, before, after, by the time) หรือไม่ → ถ้าใช่ ตัดตัวเลือกที่มี will ทิ้งทันที แล้วใช้ V.1',
              'ตรวจคำว่า by + เวลาอนาคต (by next Friday, by 2030) → เลือก Future Perfect (will have + V.3)',
              'ตรวจคำบอกเวลาเจาะจงในอนาคต (at 8 p.m. tomorrow, this time next week) → เลือก Future Continuous (will be + V.ing)',
              'ถ้าเป็น Future Simple ธรรมดา ให้แยกระหว่างหลักฐานตรงหน้า/แผนล่วงหน้า (be going to) กับตัดสินใจทันที/สัญญา/I think (will)',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'I will call you as soon as the plane _____ (land) at Suvarnabhumi Airport.',
              steps: [
                'ประโยคหลักใช้ Future Simple (will call) แสดงว่าเป็นเหตุการณ์ในอนาคต',
                'ช่องว่างอยู่หลังคำเชื่อมเวลา as soon as (Time Clause) จึงห้ามใช้ will ต้องใช้ Present Simple และประธาน the plane เป็นเอกพจน์ → lands',
              ],
              answer: 'lands',
            },
            {
              level: 'ประยุกต์',
              question: 'By the time you _____ (return) next week, we _____ (finish) painting the classroom.',
              steps: [
                'By the time + เวลาอนาคต (next week) → ใน Time Clause ใช้ Present Simple: return',
                'การทาสีจะเสร็จสมบูรณ์ก่อนที่คุณจะกลับมา → ใช้ Future Perfect: will have finished',
              ],
              answer: 'return / will have finished',
            },
          ],
          pitfall: 'ข้อสอบชอบหลอกด้วยคำว่า "as soon as I will arrive" หรือ "until she will come back" จำไว้เลยว่าหลังคำเชื่อมเวลาอนาคตห้ามมี will เด็ดขาด! และแยก "at 5 p.m. tomorrow" (will be V.ing) กับ "by 5 p.m. tomorrow" (will have V.3) ให้ชัด',
        },
        {
          id: 'et-4',
          title: '4. เทคนิคจับ Time Markers, โครงสร้างพิเศษ & Error Identification',
          body: [
            'ในข้อสอบกลางภาค ม.4 มักมีข้อสอบเติมคำ (Cloze/Grammar) และหาจุดผิด (Error Identification) ที่ซ่อน "คำสัญญาณเวลา" (Time Markers) หรือโครงสร้างพิเศษเอาไว้ หากจับสัญญาณเหล่านี้ได้จะตัดตัวเลือกผิดออกได้ภายในไม่กี่วินาที',
            'คู่คำที่ออกสอบบ่อยที่สุดคือ since vs for: since + จุดเริ่มต้นของเวลา (since 2020, since Monday, since I was young) ส่วน for + ช่วงเวลานานเท่าไร (for 3 hours, for two weeks, for a long time) และอีกคู่คือ have/has been to (เคยไปแล้วและกลับมาแล้ว หรือพูดถึงประสบการณ์) vs have/has gone to (ไปแล้วตอนนี้ยังอยู่ที่นั่นยังไม่กลับ)',
            'โครงสร้างขั้นสุดและลำดับครั้งที่บังคับใช้ Present Perfect เสมอ ได้แก่ This is the first/second time + S + have/has + V.3 และ This is the + Superlative (best/most exciting) + N + (that) + S + have/has ever + V.3 เช่น This is the most interesting book I have ever read.',
            'ในการทำข้อสอบ Error Identification ให้ไล่เช็ก 4 จุดตามลำดับ: (1) ความสอดคล้องของ Tense ในประโยคเดียวกัน (Sequence of Tenses: อดีตต้องไปกับอดีต ปัจจุบันไปกับปัจจุบัน/อนาคต) (2) Subject-Verb Agreement (has/have, was/were, V.1 เติม s) (3) รูปกริยาช่อง 3 ผิดรูป (swum, chosen, written, driven, broken) และ (4) กฎ Stative Verb / Time Clause / Inversion',
          ],
          keyTerms: [
            { term: 'have been to vs have gone to', def: 'have been to = เคยไป (กลับมาแล้ว) | have gone to = ไปแล้วยังอยู่ที่นั่น (ยังไม่กลับ)' },
            { term: 'Sequence of Tenses', def: 'หลักความสอดคล้องของกาลเวลาในประโยคเดียวกัน เช่น กริยาหลักเป็นอดีต อนุประโยคมักต้องผันเป็นกลุ่มอดีตด้วย' },
            { term: 'Superlative + Present Perfect', def: 'โครงสร้าง This is the best/first time + S + have/has (ever) + V.3 บังคับใช้ Present Perfect' },
          ],
          keyBoxes: [
            {
              label: '4 โครงสร้างพิเศษที่ออกสอบ Error & Grammar บ่อยมาก',
              formula: '1) This is the first/second time + S + have/has + V.3\n2) This is the + superlative + N + S + have/has + ever + V.3\n3) It has been + ระยะเวลา + since + S + V.2\n4) S + have/has been to (เคยไป/กลับแล้ว)  ≠  S + have/has gone to (ไปยังอยู่)',
              note: 'ระวังประโยค "I have gone to Japan twice." ผิดความหมายเพราะคนที่พูดอยู่ตรงนี้แล้ว ต้องใช้ "I have been to Japan twice."',
            },
          ],
          miniTable: {
            title: 'ตารางสรุป Time Markers จับคู่ Tense ทันที',
            headers: ['Time Marker ที่เห็นในโจทย์', 'Tense ที่ต้องเลือก', 'ตัวอย่างประโยค'],
            rows: [
              ['yesterday, last..., ...ago, in 2019', 'Past Simple (V.2)', 'We visited Phuket last year.'],
              ['since, for, yet, already, just, so far, recently', 'Present Perfect (have/has V.3)', 'So far, she has written two reports.'],
              ['at 9 p.m. yesterday, while', 'Past Continuous (was/were V.ing)', 'At 9 p.m. last night, he was sleeping.'],
              ['by the time + V.2, before + V.2', 'Past Perfect (had V.3)', 'By the time he came, we had left.'],
              ['by + อนาคต, by the time + V.1', 'Future Perfect (will have V.3)', 'By June, they will have graduated.'],
            ],
          },
          stepGuide: {
            title: 'สูตรสแกนโจทย์ Error Identification เรื่อง Tense ใน 4 ขั้น',
            steps: [
              'วงคำบอกเวลา (Time Marker) และคำเชื่อม (since, while, before, by the time, as soon as) ทุกตัวในประโยค',
              'ตรวจว่าประธานกับกริยาช่วยพ้องกันไหม (เอกพจน์ใช้ has/was/V.s, พหูพจน์ใช้ have/were/V.1)',
              'ตรวจความสอดคล้องของกาลทั้งประโยค (ห้ามผสม Present Perfect กับ yesterday/ago และห้ามใส่ will หลังคำเชื่อมเวลา)',
              'ตรวจรูปกริยา 3 ช่อง (Irregular Verbs) เช่น begin-began-begun, ring-rang-rung, write-wrote-written, choose-chose-chosen',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'My aunt _____ to South Korea three times, and she went to Busan last winter.',
              steps: [
                'ประโยคแรกพูดถึงประสบการณ์ "เคยไป 3 ครั้ง" และปัจจุบันกลับมาแล้ว → ใช้ Present Perfect: have/has been to',
                'ประธาน My aunt เป็นเอกพจน์ → ตอบ has been (ห้ามใช้ has gone เพราะไม่ได้ยังค้างอยู่ที่นั่น)',
              ],
              answer: 'has been',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'หาจุดผิด (Error ID): "Hardly (A) we had arrived at the hall (B) when the principal (C) began (D) his speech."',
              steps: [
                'สังเกตคำขึ้นต้น Hardly ซึ่งเป็น Negative Adverb เมื่อขึ้นต้นประโยคต้องเกิดการกลับรูป (Inversion)',
                'โครงสร้างที่ถูกต้องคือ Hardly + had + S + V.3 + when + S + V.2',
                'จุด (A) เขียน "we had arrived" ไม่ได้กลับรูป → ต้องแก้เป็น "had we arrived"',
              ],
              answer: 'จุดผิดคือ (A) ต้องแก้จาก "we had arrived" เป็น "had we arrived"',
            },
          ],
          pitfall: 'ระวังคำว่า "lately / recently / so far / up to now / over the past few years" ทุกคำนี้ชี้ไปที่ Present Perfect เสมอ! อย่าเผลอเห็นคำว่า "past" ใน "over the past 5 years" แล้วไปตอบ Past Simple เพราะมันแปลว่า "ตลอด 5 ปีที่ผ่านมาจนถึงปัจจุบัน"',
        },
      ],
      summary: {
        overview: [
          {
            heading: '1. กลุ่ม Present และ Stative Verbs',
            bullets: [
              'Present Simple (V.1 s/es): กิจวัตร ความจริงทั่วไป ตารางเวลาทางการ',
              'Present Continuous (is/am/are V.ing): กำลังทำตอนนี้ หรือนัดหมายแน่นอนในอนาคตใกล้',
              'Present Perfect (have/has V.3): อดีตต่อเนื่องถึงปัจจุบัน (since, for, so far, already, yet, ever, never)',
              'Present Perfect Continuous (have/has been V.ing): เน้นระยะเวลาที่ทำต่อเนื่อง (all day, for hours)',
              'Stative Verbs (know, love, own, belong, understand, seem) ห้ามใช้รูป -ing เว้นแต่เปลี่ยนความหมายเป็น Action',
            ],
          },
          {
            heading: '2. กลุ่ม Past และการจับคู่อดีต 2 เหตุการณ์',
            bullets: [
              'Past Simple (V.2): อดีตจบชัดเจน มีคำบอกเวลาอดีต (yesterday, last..., ...ago, in 2020)',
              'กำลังทำแล้วมีเหตุการณ์มาแทรก: While S + was/were V.ing, S + V.2',
              'ทำพร้อมกันในอดีต: While S + was/were V.ing, S + was/were V.ing',
              'เกิดก่อนใช้ Past Perfect (had V.3) • เกิดทีหลังใช้ Past Simple (V.2) กับ after/before/by the time',
              'Inversion อดีต: Hardly/Scarcely had S + V.3 when S + V.2 | No sooner had S + V.3 than S + V.2',
            ],
          },
          {
            heading: '3. กลุ่ม Future และกฎเหล็ก Time Clause',
            bullets: [
              'will + V.1 = ตัดสินใจเดี๋ยวนั้น/สัญญา/คาดเดาเอง | be going to + V.1 = วางแผนแล้ว/มีหลักฐานตรงหน้า',
              'Future Continuous (will be V.ing) = กำลังทำอยู่ ณ จุดเวลาเจาะจงในอนาคต (at 9 a.m. tomorrow)',
              'Future Perfect (will have V.3) = เสร็จก่อนจุดเวลาอนาคต (by next week, by 2030, by the time + V.1)',
              'กฎ Time Clause: หลัง when, while, as soon as, until, before, after ห้ามใช้ will เด็ดขาด ให้ใช้ V.1 แทน',
            ],
          },
          {
            heading: '4. สำนวนและจุดเน้นออกสอบบ่อย',
            bullets: [
              'since + จุดเริ่มเวลา (since 2021, since S + V.2) | for + ระยะเวลา (for 3 years)',
              'have been to = เคยไปและกลับมาแล้ว | have gone to = ไปแล้วยังไม่กลับ',
              'This is the first time / This is the best... + S + have/has (ever) + V.3',
              'over the past / in the last + ช่วงเวลา = ตลอดช่วงเวลาที่ผ่านมาถึงตอนนี้ → Present Perfect',
            ],
          },
        ],
        compareTable: {
          headers: ['Tense', 'โครงสร้างหลัก', 'การใช้หลัก', 'คำบอกเวลาเด่น'],
          rows: [
            ['Present Simple', 'S + V.1 (s/es)', 'กิจวัตร ความจริง ตารางเวลา', 'always, usually, every day'],
            ['Present Perfect', 'S + have/has + V.3', 'อดีตถึงปัจจุบัน / ประสบการณ์', 'since, for, yet, already, so far, ever'],
            ['Past Simple', 'S + V.2', 'เหตุการณ์จบชัดเจนในอดีต', 'yesterday, last..., ...ago, in 2020'],
            ['Past Continuous', 'S + was/were + V.ing', 'กำลังทำในอดีต / ถูกแทรก', 'while, at 8 p.m. yesterday'],
            ['Past Perfect', 'S + had + V.3', 'เกิดก่อนอีกเหตุการณ์ในอดีต', 'by the time + V.2, after, before'],
            ['Future Perfect', 'S + will have + V.3', 'จะเสร็จก่อนเวลาอนาคต', 'by next month, by 2030, by the time + V.1'],
          ],
        },
        examTraps: [
          'ใช้ Present Perfect คู่กับคำระบุเวลาอดีตชัด เช่น "I have visited him yesterday" (ผิด! ต้องใช้ Past Simple: visited)',
          'ใช้ since กับระยะเวลา (ผิด! since + จุดเริ่ม เช่น 2020/V.2, for + ช่วงเวลา เช่น 3 years)',
          'ใส่ will หลังคำเชื่อมเวลาอนาคต when / as soon as / until / before / after (ผิด! ต้องใช้ Present Simple V.1)',
          'เติม -ing ให้ Stative Verbs เช่น "I am knowing" หรือ "I have been knowing" (ผิด! ใช้ know / have known)',
          'สลับ have been to (เคยไป กลับแล้ว) กับ have gone to (ไปยังอยู่) และลืมกลับรูปใน Hardly had S + V.3 when...',
        ],
        cheatSheet: [
          {
            tag: 'คู่หู Tense',
            title: '4 สูตรคู่ประโยคออกสอบทุกปี',
            formula: '1) S + have/has V.3  +  since  +  S + V.2\n2) While S + was/were V.ing,  S + V.2\n3) By the time S + V.2,  S + had V.3\n4) By the time S + V.1,  S + will have V.3',
            trick: 'เกิดก่อน had V.3 • กำลังทำ was/were V.ing • แทรก/หลัง V.2',
          },
          {
            tag: 'Since vs For',
            title: 'แยก since กับ for และ been/gone',
            formula: 'since + จุดเริ่มต้น (since 2021, since Monday, since V.2)\nfor + ช่วงเวลา (for 3 hours, for two weeks)\nhave been to = เคยไป (กลับแล้ว)\nhave gone to = ไปแล้ว (ยังอยู่ที่นั่น)',
            trick: 'since = ตั้งแต่เมื่อไร • for = นานเท่าไร • been = กลับแล้ว',
          },
          {
            tag: 'Time Clause',
            title: 'กฎเหล็กอนาคตห้ามใส่ will',
            formula: 'Main (will + V.1) + when / as soon as / until / before / after + S + V.1\nเช่น I will call you as soon as I arrive. (ห้าม will arrive!)',
            trick: 'เจอคำเชื่อมเวลาอนาคต → ถอด will ออก เหลือ V.1 ทันที',
          },
          {
            tag: 'Stative Verbs',
            title: 'กริยาบอกสภาพห้ามเติม -ing',
            formula: 'ความคิด/ความรู้สึก: know, believe, understand, remember, love, hate\nความเป็นเจ้าของ/สภาพ: own, belong, seem, consist of, contain',
            trick: 'จำว่า "รู้สึก-นึกคิด-เป็นเจ้าของ" ไม่เติม -ing!',
          },
          {
            tag: 'Inversion อดีต',
            title: 'สูตร Hardly & No sooner',
            formula: 'Hardly / Scarcely + had + S + V.3 + when + S + V.2\nNo sooner + had + S + V.3 + than + S + V.2',
            trick: 'Hardly คู่ when • No sooner คู่ than • อย่าลืมสลับ had ไว้หน้า S!',
          },
        ],
      },
      quizSets: [
        {
          id: 'set-1',
          title: 'ชุดที่ 1: พื้นฐานการเลือก Tense จากคำบอกเวลา',
          level: 'พื้นฐาน',
          questions: [
            {
              id: 'et-q1',
              q: 'We _____ to Chiang Mai last summer.',
              choices: ['go', 'went', 'have gone', 'had gone'],
              answer: 1,
              explain: 'มีคำระบุเวลาอดีตชัดเจน "last summer" จึงต้องใช้ Past Simple (V.2) คือ went',
            },
            {
              id: 'et-q2',
              q: 'Nida _____ in this school for four years.',
              choices: ['studies', 'studied', 'has studied', 'was studying'],
              answer: 2,
              explain: 'มี "for four years" บอกความต่อเนื่องจากอดีตถึงปัจจุบัน ใช้ Present Perfect (has studied)',
            },
            {
              id: 'et-q3',
              q: 'Have you finished your science project _____?',
              choices: ['already', 'yet', 'ago', 'since'],
              answer: 1,
              explain: 'yet ใช้ท้ายประโยคคำถามและปฏิเสธของ Present Perfect แปลว่า "หรือยัง"',
            },
            {
              id: 'et-q4',
              q: 'I have known Ploy _____ we were in primary school.',
              choices: ['for', 'since', 'during', 'ago'],
              answer: 1,
              explain: 'ตามหลังด้วยประโยคอดีต (we were...) ต้องใช้ since',
            },
            {
              id: 'et-q5',
              q: 'Look at those dark clouds! It _____ soon.',
              choices: ['rains', 'rained', 'is going to rain', 'has rained'],
              answer: 2,
              explain: 'คาดการณ์อนาคตโดยมีหลักฐานชัดเจนตรงหน้า (เมฆดำ) ใช้ be going to + V.1',
            },
          ],
        },
        {
          id: 'set-2',
          title: 'ชุดที่ 2: แนวข้อสอบกลางภาคมาตรฐาน',
          level: 'กลางภาค',
          questions: [
            {
              id: 'et-q6',
              q: 'While I _____ dinner, the lights suddenly went out.',
              choices: ['cooked', 'was cooking', 'have cooked', 'had cooked'],
              answer: 1,
              explain: 'กำลังทำกับข้าวอยู่ (Past Continuous: was cooking) แล้วไฟดับมาแทรก (went out: V.2)',
            },
            {
              id: 'et-q7',
              q: 'By the time the police arrived, the thief _____ away.',
              choices: ['runs', 'ran', 'has run', 'had run'],
              answer: 3,
              explain: 'โจรหนีไปก่อนที่ตำรวจจะมาถึง (arrived = V.2) เหตุการณ์เกิดก่อนใช้ Past Perfect (had run)',
            },
            {
              id: 'et-q8',
              q: 'I will call you as soon as I _____ at the airport.',
              choices: ['arrive', 'will arrive', 'arrived', 'am arriving'],
              answer: 0,
              explain: 'หลัง Time clause (as soon as, when, before) ห้ามใช้ will ต้องใช้ Present Simple (arrive)',
            },
            {
              id: 'et-q9',
              q: 'This is the most exciting movie I _____ ever _____.',
              choices: ['did / watch', 'was / watching', 'have / watched', 'had / watched'],
              answer: 2,
              explain: 'โครงสร้างขั้นสุด "This is the + superlative + S + have/has ever V.3" ใช้ Present Perfect',
            },
            {
              id: 'et-q10',
              q: 'At 9 p.m. last night, my brother _____ for his math exam.',
              choices: ['studied', 'was studying', 'has studied', 'studies'],
              answer: 1,
              explain: 'ระบุเวลาเจาะจงในอดีต (At 9 p.m. last night) แสดงว่ากำลังทำอยู่ ณ เวลานั้น ใช้ Past Continuous',
            },
          ],
        },
        {
          id: 'set-3',
          title: 'ชุดที่ 3: โจทย์ประยุกต์และจุดหลอก Tense',
          level: 'เข้มข้น',
          questions: [
            {
              id: 'et-q11',
              q: 'After she _____ the email, she realized she had attached the wrong file.',
              choices: ['sends', 'has sent', 'had sent', 'was sending'],
              answer: 2,
              explain: 'ส่งอีเมลเสร็จก่อน (Past Perfect: had sent) แล้วค่อยนึกขึ้นได้ (realized = V.2)',
            },
            {
              id: 'et-q12',
              q: 'How long _____ you _____ your laptop before it broke down?',
              choices: ['have / used', 'had / used', 'did / use', 'were / using'],
              answer: 1,
              explain: 'ใช้งานมาต่อเนื่องจนถึงจุดหนึ่ง "ในอดีต" (before it broke down) ใช้ Past Perfect (had used)',
            },
            {
              id: 'et-q13',
              q: 'So far this semester, our class _____ three laboratory experiments.',
              choices: ['completed', 'has completed', 'had completed', 'is completing'],
              answer: 1,
              explain: '"So far" (จนถึงตอนนี้) เป็นคำบอกเวลาชัดเจนของ Present Perfect → has completed',
            },
            {
              id: 'et-q14',
              q: 'My parents _____ to Japan twice, and they went to Osaka last December.',
              choices: ['went', 'have been', 'have gone', 'were going'],
              answer: 1,
              explain: 'เคยไปมาแล้ว 2 ครั้ง (ไปแล้วกลับมาแล้ว) ใช้ have been to (ส่วน have gone to คือไปแล้วตอนนี้ยังไม่กลับ)',
            },
            {
              id: 'et-q15',
              q: 'Hardly _____ the station when the train departed.',
              choices: ['we had reached', 'had we reached', 'we reached', 'did we reach'],
              answer: 1,
              explain: 'โครงสร้าง Inversion ของอดีตเกิดก่อน-หลัง: Hardly + had + S + V.3 + when + S + V.2',
            },
          ],
        },
      ],
    },
    {
      id: 'eng-passive',
      title: 'Passive Voice & Causative',
      subtitle: 'Passive ทุก Tense & กรรม 2 ตัว • Modal & Impersonal Passive • Causative • จุดหลอกอกรรมกริยา & -ed/-ing',
      examWeight: 'ออกสอบบ่อยมาก',
      readMinutes: 23,
      labId: 'eng-passive',
      lessons: [
        {
          id: 'ep-1',
          title: '1. โครงสร้าง Passive Voice ครบทุก Tense และการเปลี่ยน Active → Passive',
          body: [
            'Passive Voice (ประโยคถูกกระทำ) ใช้เมื่อประธานของประโยคเป็น "ผู้ถูกกระทำ" หรือเมื่อเราต้องการเน้นตัวการกระทำ/ผลลัพธ์มากกว่าผู้กระทำ หรือไม่ทราบว่าใครเป็นผู้กระทำ โครงสร้างหัวใจของ Passive Voice มีเพียงสูตรเดียวตลอดกาลคือ "Verb to be (ผันตาม Tense และพจน์ของประธานใหม่) + V.3"',
            'ขั้นตอนการเปลี่ยน Active → Passive มี 4 ขั้นง่ายๆ: (1) ย้ายกรรม (Object) ขึ้นมาเป็นประธานใหม่ (2) คง Tense เดิมไว้แล้วผัน Verb to be ให้ตรง Tense และพจน์ของประธานใหม่ (3) เปลี่ยนกริยาแท้ตัวเดิมเป็นช่อง 3 (V.3) (4) ใส่ by + ผู้กระทำ ไว้ท้ายประโยค โดยสามารถละ by + agent ได้หากไม่เจาะจง เช่น by someone, by people, by them',
            'กรณีที่กริยามีกรรม 2 ตัว (Ditransitive Verbs เช่น give, send, offer, show, tell, lend) สามารถเปลี่ยนเป็น Passive ได้ 2 แบบ: แบบที่ 1 ย้ายกรรมรอง (คน) ขึ้นเป็นประธาน (นิยมกว่า) เช่น "They gave me a prize." → "I was given a prize." แบบที่ 2 ย้ายกรรมตรง (สิ่งของ) ขึ้นเป็นประธาน โดยต้องเติมบุพบท to/for หน้าคน เช่น "A prize was given to me."',
          ],
          keyTerms: [
            { term: 'Passive Core (be + V.3)', def: 'โครงสร้างบังคับของ Passive ทุก Tense โดย be จะผันตาม Tense เดิม และตามด้วยกริยาช่อง 3 เสมอ' },
            { term: 'Agent (by + ผู้กระทำ)', def: 'ผู้กระทำในประโยค Passive มักละทิ้งเมื่อเป็นคนทั่วไป (people, someone, they) หรือเป็นที่รู้กันอยู่แล้ว (by the police)' },
            { term: 'Ditransitive Verbs', def: 'กริยาที่มีกรรม 2 ตัว (คน + สิ่งของ เช่น give, send, offer, tell) สามารถนำกรรมตัวใดตัวหนึ่งขึ้นเป็นประธาน Passive ได้' },
          ],
          keyBoxes: [
            {
              label: 'ตารางผัน Passive Voice ทุก Tense ที่ออกสอบ',
              formula: 'Present Simple:      is / am / are + V.3\nPast Simple:         was / were + V.3\nFuture Simple:       will + be + V.3\nPresent/Past Cont.:  is/am/are/was/were + being + V.3\nPresent/Past Perf.:  have/has/had + been + V.3\nFuture Perfect:      will + have + been + V.3',
              note: 'จำคีย์เวิร์ด 3 คำ: Continuous ต้องมี "being" | Perfect ต้องมี "been" | Future/Modal ใช้ "be" รูปเดิม!',
            },
          ],
          miniTable: {
            title: 'เทียบ Active vs Passive ตาม Tense ยอดฮิตในข้อสอบ',
            headers: ['Tense', 'Active Voice', 'Passive Voice'],
            rows: [
              ['Present Simple', 'People speak English worldwide.', 'English is spoken worldwide.'],
              ['Past Simple', 'Gustave Eiffel built the tower in 1889.', 'The tower was built in 1889.'],
              ['Present Continuous', 'They are cleaning the room now.', 'The room is being cleaned now.'],
              ['Present Perfect', 'Workers have built a new lab.', 'A new lab has been built.'],
              ['Past Perfect', 'She had sent the invitations.', 'The invitations had been sent.'],
            ],
          },
          stepGuide: {
            title: 'วิธีเปลี่ยน Active → Passive ใน 4 ขั้นตอนเป๊ะๆ',
            steps: [
              'หากรรม (Object) หลังกริยาแท้แล้วย้ายขึ้นเป็นประธานใหม่ (เช็กว่าเป็นเอกพจน์หรือพหูพจน์)',
              'เช็ก Tense ของประโยคเดิม แล้วเติมรูป Verb to be ให้ตรง: Simple (is/are/was/were), Cont. (+being), Perfect (+been)',
              'เปลี่ยนกริยาแท้เดิมเป็น V.3 (ระวังกริยาเปลี่ยนรูป เช่น write→written, build→built, send→sent)',
              'ถ้ากริยามีกรรม 2 ตัวแล้วเอาสิ่งของขึ้นก่อน อย่าลืมเติม to (give/send/show) หรือ for (buy/make/cook) หน้าคน!',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เปลี่ยนเป็น Passive: "The technician is repairing my phone right now."',
              steps: [
                'กรรมคือ my phone (เอกพจน์) ย้ายขึ้นเป็นประธาน',
                'Tense เดิมคือ Present Continuous (is repairing) → ผันเป็น is being + V.3 → is being repaired',
              ],
              answer: 'My phone is being repaired (by the technician) right now.',
            },
            {
              level: 'ประยุกต์',
              question: 'เปลี่ยนประโยคที่มีกรรม 2 ตัวนี้เป็น Passive ทั้ง 2 แบบ: "The committee awarded Suda a scholarship."',
              steps: [
                'แบบที่ 1 (นำกรรมรอง "คน" ขึ้นก่อน): Suda (เอกพจน์) + Past Simple Passive (was awarded) + a scholarship',
                'แบบที่ 2 (นำกรรมตรง "สิ่งของ" ขึ้นก่อน): A scholarship + was awarded + to Suda (เติม to หน้าคน)',
              ],
              answer: '1) Suda was awarded a scholarship.  |  2) A scholarship was awarded to Suda.',
            },
          ],
          pitfall: 'อย่าลืมดูพจน์ของ "ประธานใหม่"! เช่น "The chef prepares the meals." → ประธานใหม่ "The meals" เป็นพหูพจน์ ต้องใช้ "are prepared" ไม่ใช่ "is prepared" และอย่าสับสน "is cleaned" (ถูกทำเป็นประจำ) กับ "is being cleaned" (กำลังถูกทำอยู่ตอนนี้)!',
        },
        {
          id: 'ep-2',
          title: '2. Modal Passive, Infinitive/Gerund Passive และ Impersonal Passive',
          body: [
            'Passive กับ Modal Verbs (can, could, may, might, must, should, ought to, will, would, have to) ใช้สูตร "Modal + be + V.3" เสมอ เช่น All assignments must be submitted by Friday. ส่วนถ้าเป็นอดีตของ Modal (คาดคะเนหรือเสียดายอดีต) ใช้ "Modal + have been + V.3" เช่น The window must have been broken last night.',
            'Passive ในรูป Infinitive และ Gerund ออกสอบบ่อยในข้อสอบระดับกลาง-สูง: Passive Infinitive คือ "to be + V.3" (เช่น She hopes to be chosen for the team. / There is a lot of work to be done.) และ Passive Gerund คือ "being + V.3" (เช่น I hate being lied to. / He avoided being seen by the teacher.)',
            'Impersonal Passive (โครงสร้างรายงานข่าวหรือความเชื่อของคนทั่วไปกับกริยา say, believe, think, know, report, expect) เขียนได้ 2 รูปแบบที่ความหมายเหมือนกัน: แบบที่ 1 ขึ้นต้นด้วย It → "It is said/believed that + S + V..." (เช่น It is believed that the temple was built 800 years ago.)',
            'แบบที่ 2 ดึงประธานใน that-clause ขึ้นหน้า → "S + is/are said/believed + to V.1" (ถ้าเหตุการณ์เป็นปัจจุบัน/อนาคต) หรือ "S + is/are said/believed + to have + V.3" (ถ้าเหตุการณ์เกิดขึ้นแล้วในอดีต!) เช่น The temple is believed to have been built 800 years ago.',
          ],
          keyTerms: [
            { term: 'Modal Passive', def: 'Modal + be + V.3 (ปัจจุบัน/อนาคต) และ Modal + have been + V.3 (อดีต เช่น should have been finished)' },
            { term: 'Passive Infinitive / Gerund', def: 'to be + V.3 (หลัง want, hope, expect, need) และ being + V.3 (หลัง enjoy, hate, avoid, mind, บุพบท)' },
            { term: 'Impersonal Passive', def: 'การรายงานข่าว/ความเชื่อแบบเป็นทางการ: It is believed that... หรือ S is believed to V.1 / to have V.3' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Modal, Infinitive/Gerund และ Impersonal Passive',
              formula: 'Modal Passive:        can / must / should / will + be + V.3\nModal Past Passive:   must / should / might + have been + V.3\nInfinitive / Gerund:  want/hope + to be + V.3  |  hate/avoid/บุพบท + being + V.3\nImpersonal Passive:   It is said/believed that S + V...\n                   =  S + is/are said/believed + to V.1 (ปัจจุบัน) / to have V.3 (อดีต)',
              note: 'ระวังกริยา need + V.ing ก็มีความหมายเป็น Passive ได้! เช่น My shoes need cleaning = My shoes need to be cleaned.',
            },
          ],
          stepGuide: {
            title: 'วิธีแปลง Impersonal Passive จาก It is said that... เป็น S is said to...',
            steps: [
              'ดึงประธานที่อยู่หลัง that ขึ้นมาเป็นประธานต้นประโยคใหม่ แล้วตามด้วย is/are + V.3 (said/believed/known/reported)',
              'เช็กเวลาของกริยาหลัง that: ถ้าเป็น Present/Future → ใช้ "to + V.1" (หรือ "to be + V.3" ถ้าถูกกระทำ)',
              'ถ้ากริยาหลัง that เป็น Past/Present Perfect → ใช้ "to have + V.3" (หรือ "to have been + V.3" ถ้าถูกกระทำ)',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เติมคำให้ถูกต้อง: All laboratory safety rules must _____ (follow) strictly, and nobody likes _____ (laugh) at.',
              steps: [
                'ช่องแรกตามหลัง Modal "must" และกฎความปลอดภัย "ถูกปฏิบัติตาม" → must be followed',
                'ช่องสองตามหลัง likes (Gerund) และ "ไม่มีใครชอบถูกหัวเราะเยาะ" → Passive Gerund: being laughed',
              ],
              answer: 'be followed / being laughed',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'แปลงเป็น Impersonal Passive แบบขึ้นต้นด้วยประธาน: "People believe that the ancient city was destroyed by a volcano."',
              steps: [
                'ดึงประธาน the ancient city ขึ้นหน้า + is believed',
                'เหตุการณ์ "was destroyed" เป็นอดีตและเป็น Passive → ใช้ Perfect Passive Infinitive: to have been destroyed',
              ],
              answer: 'The ancient city is believed to have been destroyed by a volcano.',
            },
          ],
          pitfall: 'หลัง Modal Verb (must, can, should, will) ห้ามใส่ "is/are/been" เด็ดขาด! ต้องเป็น "be" รูปเดิมเท่านั้น (เช่น must be submitted ไม่ใช่ must been submitted หรือ must is submitted)',
        },
        {
          id: 'ep-3',
          title: '3. Causative Form (have / get / make / let) และจุดหลอก Passive ของ make',
          body: [
            'Causative Form ใช้เมื่อเราไม่ได้ลงมือทำสิ่งนั้นด้วยตนเอง แต่เป็นฝ่าย "จ้าง ขอให้ บังคับ หรืออนุญาต" ให้ผู้อื่นทำให้ แบ่งเป็น 2 กลุ่มใหญ่ที่ต้องแยกให้ชัดตามกรรมที่ตามหลังว่าเป็น "สิ่งของ" หรือ "คน"',
            'กลุ่มที่ 1: Passive Causative (เน้นสิ่งของที่ถูกกระทำ) ใช้โครงสร้าง "have / get + something + V.3" แปลว่านำสิ่งนั้นไปให้คนอื่นทำให้ เช่น I had my hair cut yesterday. (ฉันไปตัดผมมา — ช่างตัดให้) หรือ We need to get the air conditioner checked. โดย have และ get ใช้แทนกันได้ในรูปนี้ (get เป็นกันเองกว่า)',
            'กลุ่มที่ 2: Active Causative (ระบุตัว "คน" ที่ถูกสั่ง/จ้าง/ขอร้อง/อนุญาตให้ทำ) ต้องจำความต่างเรื่อง "to" ให้แม่นยำ: have (จ้าง/มอบหมาย), make (บังคับ), let (อนุญาต) + someone + V.1 (ไม่มี to!) แต่ get (เกลี้ยกล่อม/ขอให้ช่วย) + someone + to + V.1 (มี to!)',
            'ข้อหลอกระดับสูงที่ออกสอบกลางภาคบ่อยมากคือ เมื่อเปลี่ยน "make + someone + V.1" ให้เป็นรูป Passive Voice (be made) จะต้องเติม "to" กลับมาเสมอ! กลายเป็น "S + be made + to + V.1" เช่น Active: The teacher made us stay late. → Passive: We were made to stay late.',
          ],
          keyTerms: [
            { term: 'Passive Causative', def: 'have / get + something + V.3 ใช้เมื่อกรรมเป็นสิ่งของ/ส่วนร่างกายที่ถูกคนอื่นจัดการให้' },
            { term: 'Active Causative (No to)', def: 'have / make / let + someone + V.1 (bare infinitive) ห้ามเติม to!' },
            { term: 'get + someone + to V.1', def: 'Causative ตัวเดียวในกลุ่มหลักที่ตามด้วย "คน" แล้วต้องมี "to" (เช่น I got my brother to fix it.)' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Causative 4 บรรทัด จบครบทั้งพื้นฐานและข้อหลอก!',
              formula: '1) have / get  +  สิ่งของ (something)  +  V.3         (เช่น had my car fixed)\n2) have / make / let  +  คน (someone)  +  V.1         (ไม่มี to! เช่น made him rewrite)\n3) get  +  คน (someone)  +  to + V.1                  (มี to! เช่น got him to clean)\n4) Passive ของ make:  S + be made + to + V.1          (เติม to กลับมา! เช่น were made to stay)',
              note: 'แถม: help + someone + (to) V.1 ใส่ to หรือไม่ใส่ก็ได้ | let ในรูป Passive เปลี่ยนเป็น be allowed to V.1',
            },
          ],
          miniTable: {
            title: 'เปรียบเทียบกริยา Causative ทุกตัว',
            headers: ['กริยา', 'ความหมาย', 'ตามด้วย "คน"', 'ตามด้วย "สิ่งของ"'],
            rows: [
              ['have', 'จ้าง/มอบหมายให้ทำ', 'have + คน + V.1', 'have + สิ่งของ + V.3'],
              ['get', 'ขอร้อง/เกลี้ยกล่อมให้ทำ', 'get + คน + to V.1', 'get + สิ่งของ + V.3'],
              ['make', 'บังคับ/ทำให้เกิดความรู้สึก', 'make + คน + V.1 (Passive: be made to V.1)', 'make + ของ + Adj/V.3'],
              ['let', 'อนุญาต/ปล่อยให้ทำ', 'let + คน + V.1 (Passive: be allowed to V.1)', 'let + ของ + be V.3'],
            ],
          },
          stepGuide: {
            title: 'สูตรทำโจทย์ Causative ภายใน 3 วินาที',
            steps: [
              'ดูกริยาหลักว่าเป็น have, get, make หรือ let (และเช็กว่าอยู่ในรูป Passive "be made" หรือไม่)',
              'ดูก้อนคำนามที่ตามหลังทันทีว่าเป็น "สิ่งของ (ถูกทำ)" หรือ "คน (ผู้ลงมือทำ)"',
              'สิ่งของ → ตอบ V.3 ทันที | คน → ถ้าเป็น have/make/let ตอบ V.1, ถ้าเป็น get หรือ be made ตอบ to V.1!',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เติมคำให้ถูกต้อง: (1) She had her watch _____ (repair).  (2) I got my friend _____ (drive) me home.',
              steps: [
                '(1) หลัง had เป็น her watch (สิ่งของ ถูกซ่อม) → ใช้ have + something + V.3 → repaired',
                '(2) หลัง got เป็น my friend (คน ทำเอง) → ใช้ get + someone + to V.1 → to drive',
              ],
              answer: '(1) repaired • (2) to drive',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'เปรียบเทียบ 2 ประโยคนี้: (A) The coach made the players _____ (run) 5 laps.  (B) The players were made _____ (run) 5 laps.',
              steps: [
                '(A) เป็น Active Causative: make + someone + V.1 (ไม่มี to) → run',
                '(B) เป็น Passive ของ make (were made) ต้องเติม to กลับมา → to run',
              ],
              answer: '(A) run • (B) to run',
            },
          ],
          pitfall: 'ข้อสอบกลางภาคออกเรื่อง "be made to V.1" แทบทุกปี! อย่าจำแค่ว่า "make ไม่มี to" เพราะถ้า make ถูกผันเป็น Passive (was/were made) ต้องมี "to" เสมอ!',
        },
        {
          id: 'ep-4',
          title: '4. จุดหลอก Passive: กริยาอกรรม (ห้ามทำ Passive) และ Participial Adjectives (-ed vs -ing)',
          body: [
            'จุดหลอกที่ทำให้นักเรียนเสียคะแนนบ่อยที่สุดในบท Passive Voice คือการนำ "กริยาอกรรม" (Intransitive Verbs — กริยาที่สมบูรณ์ในตัวเอง ไม่มีกรรมรองรับ) มาเขียนเป็น Passive Voice! จำให้แม่นว่ากริยาอกรรมไม่มีกรรมให้ย้ายขึ้นเป็นประธาน จึง "ห้ามใช้รูป be + V.3 เด็ดขาด"',
            'กลุ่มกริยาที่ห้ามทำ Passive และข้อสอบหยิบมาหลอกทุกปี ได้แก่ happen (เกิดขึ้น), occur (เกิดขึ้น), take place (จัดขึ้น), appear/disappear (ปรากฏ/หายไป), arrive (มาถึง), die (ตาย), exist (มีอยู่), belong to (เป็นของ), consist of (ประกอบด้วย), seem (ดูเหมือน), rise (เพิ่มขึ้น/ขึ้นเอง) เช่น "The accident was happened" ผิด! ต้องแก้เป็น "The accident happened" และ "This book is belonged to me" ผิด! ต้องเป็น "This book belongs to me"',
            'จุดสับสนอีกอย่างคือ "Participial Adjectives" (คำคุณศัพท์ที่เติม -ed กับ -ing) ซึ่งหน้าตาคล้าย Passive/Continuous แต่ทำหน้าที่ขยายคำนาม: รูป V.ing แปลว่า "น่า..." (บอกคุณสมบัติของสิ่ง/คนที่เป็นตัวกระตุ้นให้เกิดความรู้สึก เช่น boring = น่าเบื่อ, exciting = น่าตื่นเต้น, tiring = น่าเหนื่อย) ส่วนรูป V.ed แปลว่า "รู้สึก..." (บอกความรู้สึกของผู้ได้รับผลกระทบ มักใช้กับคน/สัตว์ เช่น bored = รู้สึกเบื่อ, excited = รู้สึกตื่นเต้น, tired = รู้สึกเหนื่อย)',
            'นอกจากนี้ยังมีโครงสร้าง Passive ที่ไม่ใช้บุพบท "by" แต่ใช้บุพบทเฉพาะตัวที่ควรจำ เช่น be interested in, be excited about, be surprised at/by, be satisfied with, be covered with/in, be filled with, be made of (ดูออกว่าทำจากอะไร เช่น made of wood) vs be made from (เปลี่ยนสภาพจนดูไม่ออก เช่น paper is made from wood)',
          ],
          keyTerms: [
            { term: 'Intransitive Verbs (อกรรมกริยา)', def: 'กริยาที่ไม่มีกรรมรองรับ (happen, occur, die, arrive, exist, belong to, consist of, take place) ห้ามทำเป็น Passive!' },
            { term: 'V.ing Adjective (น่า...)', def: 'บอกคุณสมบัติของสิ่ง/คนที่ก่อให้เกิดความรู้สึก (boring = น่าเบื่อ, confusing = น่าสับสน, amazing = น่าทึ่ง)' },
            { term: 'V.ed Adjective (รู้สึก...)', def: 'บอกความรู้สึกของคน/สัตว์ (bored = รู้สึกเบื่อ, confused = รู้สึกสับสน, amazed = รู้สึกทึ่ง)' },
          ],
          keyBoxes: [
            {
              label: 'รายชื่อกริยาต้องห้าม! ห้ามเขียน Passive เด็ดขาด',
              formula: 'ห้าม be + V.3: happen • occur • take place • appear • disappear • arrive\n               die • exist • belong to • consist of • seem • remain • rise\nเปรียบเทียบถูก-ผิด:\n  ✗ was happened / is consisted of / is belonged to / was died / will be taken place\n  ✓ happened     / consists of     / belongs to     / died     / will take place',
              note: 'ระวัง! "consist of" ห้ามเป็น Passive แต่ "be composed of" และ "be made up of" (แปลว่าประกอบด้วยเหมือนกัน) ต้องใช้เป็น Passive!',
            },
          ],
          miniTable: {
            title: 'เปรียบเทียบ Participial Adjectives (-ed vs -ing) และบุพบทเฉพาะ',
            headers: ['ความหมาย', 'V.ing (น่า...)', 'V.ed (รู้สึก...)', 'บุพบทที่มักคู่กับ V.ed'],
            rows: [
              ['สนใจ', 'interesting (น่าสนใจ)', 'interested (รู้สึกสนใจ)', 'interested in'],
              ['ตื่นเต้น', 'exciting (น่าตื่นเต้น)', 'excited (รู้สึกตื่นเต้น)', 'excited about'],
              ['เบื่อ', 'boring (น่าเบื่อ)', 'bored (รู้สึกเบื่อ)', 'bored with'],
              ['ประหลาดใจ', 'surprising (น่าแปลกใจ)', 'surprised (รู้สึกแปลกใจ)', 'surprised at / by'],
              ['ผิดหวัง', 'disappointing (น่าผิดหวัง)', 'disappointed (รู้สึกผิดหวัง)', 'disappointed with / in'],
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เลือกคำตอบที่ถูกต้อง: The students were _____ (confuse) because the math problem was very _____ (confuse).',
              steps: [
                'ช่องแรกบอกความรู้สึกของนักเรียน (รู้สึกสับสน) → ใช้ -ed: confused',
                'ช่องสองบอกลักษณะของโจทย์คณิตศาสตร์ (น่าสับสน) → ใช้ -ing: confusing',
              ],
              answer: 'confused / confusing',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'ประโยคใดถูกต้องตามหลักไวยากรณ์? (A) The earthquake was occurred at midnight. (B) Water is consisted of hydrogen and oxygen. (C) The sports day will take place next Friday. (D) That umbrella is belonged to Pim.',
              steps: [
                '(A) ผิด: occur เป็นอกรรมกริยา ห้ามใช้ was occurred (ต้องเป็น occurred)',
                '(B) ผิด: consist of ห้ามใช้ Passive (ต้องเป็น consists of)',
                '(D) ผิด: belong to ห้ามใช้ Passive (ต้องเป็น belongs to)',
                '(C) ถูก: take place ใช้ในรูป Active (will take place)',
              ],
              answer: '(C) The sports day will take place next Friday.',
            },
          ],
          pitfall: 'อย่าจำแค่ว่า "คนใช้ -ed, ของใช้ -ing" แบบตายตัว! เพราะคนก็เป็นตัวทำให้น่าเบื่อได้ เช่น "He is a boring speaker" (เขาเป็นคนพูดที่น่าเบื่อ) ให้แปลความหมายเสมอว่า "น่า..." (-ing) หรือ "รู้สึก..." (-ed)!',
        },
      ],
      summary: {
        overview: [
          {
            heading: '1. โครงสร้างหลัก Passive Voice ทุก Tense',
            bullets: [
              'แกนหลักของ Passive คือ Verb to be (ผันตาม Tense + ประธานใหม่) + V.3 เสมอ',
              'Simple: is/am/are/was/were + V.3 | Continuous: ...being + V.3 | Perfect: have/has/had + been + V.3',
              'กริยามีกรรม 2 ตัว (give, send, offer, award) ย้าย "คน" ขึ้นก่อนได้เลย หรือย้าย "สิ่งของ" ขึ้นก่อนแล้วเติม to/for หน้าคน',
              'ละ by + agent ได้เมื่อผู้กระทำไม่เจาะจง (someone, people, they)',
            ],
          },
          {
            heading: '2. Modal, Infinitive/Gerund และ Impersonal Passive',
            bullets: [
              'Modal Passive: can/must/should/will + be + V.3 (อดีต: modal + have been + V.3)',
              'Passive Infinitive = to be + V.3 | Passive Gerund = being + V.3',
              'Impersonal Passive แบบ 1: It is said/believed/reported that + S + V...',
              'Impersonal Passive แบบ 2: S + is/are said/believed + to V.1 (ปัจจุบัน) / to have V.3 (อดีต)',
            ],
          },
          {
            heading: '3. Causative Form (การให้คนอื่นทำให้)',
            bullets: [
              'Passive Causative (เน้นสิ่งของ): have / get + something + V.3 (เช่น had my car fixed)',
              'Active Causative (ไม่มี to): have / make / let + someone + V.1',
              'Active Causative (มี to): get + someone + to V.1',
              'จุดหลอกระดับสูง: Passive ของ make ต้องคืน "to" → S + be made + to + V.1',
            ],
          },
          {
            heading: '4. จุดหลอกอกรรมกริยา และ -ed / -ing Adjectives',
            bullets: [
              'อกรรมกริยา (happen, occur, take place, die, arrive, exist, belong to, consist of) ห้ามทำเป็น Passive เด็ดขาด!',
              'consist of (Active เท่านั้น) ≠ be composed of / be made up of (Passive)',
              'Participial Adjectives: V.ing = น่า... (ตัวกระตุ้น) | V.ed = รู้สึก... (ผู้รับอารมณ์)',
              'Passive บางตัวใช้บุพบทเฉพาะ เช่น interested in, covered with, filled with, made of vs made from',
            ],
          },
        ],
        compareTable: {
          headers: ['โครงสร้าง', 'รูปแบบไวยากรณ์', 'จุดสังเกต / การใช้', 'ตัวอย่าง'],
          rows: [
            ['Passive Continuous', 'is/are/was/were + being + V.3', 'กำลังถูกกระทำ', 'The room is being cleaned.'],
            ['Passive Perfect', 'have/has/had + been + V.3', 'ถูกกระทำต่อเนื่อง/เสร็จแล้ว', 'The bridge has been closed since May.'],
            ['Modal Passive', 'modal + be + V.3', 'หลัง modal ใช้ be รูปเดิม', 'Homework must be submitted.'],
            ['Passive Causative', 'have/get + สิ่งของ + V.3', 'ให้ช่าง/คนอื่นทำสิ่งนั้นให้', 'I had my bike repaired.'],
            ['Active Causative', 'have/make/let + คน + V.1 | get + คน + to V.1', 'get + คน ต้องมี to!', 'She got her brother to clean it.'],
            ['Passive ของ make', 'S + be made + to V.1', 'Passive คืน to เสมอ!', 'We were made to stay late.'],
          ],
        },
        examTraps: [
          'เผลอใช้ Passive กับอกรรมกริยา เช่น "was happened", "is consisted of", "is belonged to", "was died", "will be taken place"',
          'ลืม "to" ใน get + someone + to V.1 และลืมคืน "to" ใน Passive ของ make (be made to V.1)',
          'ใช้ "must been V.3" หรือ "must is V.3" หลัง Modal Verb (ผิด! ต้องเป็น modal + be + V.3)',
          'แยกไม่ออกระหว่างหลัง have/get เป็น "คน" (V.1 หรือ to V.1) กับ "สิ่งของ" (V.3)',
          'ใช้ -ed กับ -ing สลับกัน (จำ: -ing = น่า..., -ed = รู้สึก...)',
        ],
        cheatSheet: [
          {
            tag: 'Passive 4 คำจำ',
            title: 'เติม Be ตัวไหนให้ถูก Tense',
            formula: 'Simple → is/are/was/were + V.3\nCont. → ...being + V.3\nPerfect → ...been + V.3\nModal → modal + be + V.3',
            trick: 'Cont. มี being • Perfect มี been • Modal มี be',
          },
          {
            tag: 'Causative',
            title: 'จำ 4 บรรทัด จบเรื่อง Causative',
            formula: 'have / get + ของ + V.3\nhave / make / let + คน + V.1\nget + คน + to V.1\nPassive: be made + to V.1',
            trick: 'ของใช้ V.3 • คนมีแค่ get กับ be made ที่ขอ to!',
          },
          {
            tag: 'ห้ามทำ Passive',
            title: 'แก๊งกริยาอกรรมต้องห้าม',
            formula: 'happen • occur • take place • die • arrive • exist\nappear • disappear • belong to • consist of • seem',
            trick: 'เจอคำกลุ่มนี้ในรูป be + V.3 → กาผิดทันที!',
          },
          {
            tag: 'Impersonal Passive',
            title: 'แปลง It is said that...',
            formula: 'It is believed that S + V...\n= S + is/are believed + to V.1 (ปัจจุบัน)\n= S + is/are believed + to have V.3 (อดีต)',
            trick: 'ถ้าเหตุการณ์หลัง that เกิดแล้วในอดีต ใช้ to have V.3!',
          },
          {
            tag: '-ed vs -ing',
            title: 'แยก Participial Adjectives',
            formula: 'V.ing = น่า... (interesting, boring, exciting, confusing)\nV.ed  = รู้สึก... (interested, bored, excited, confused)',
            trick: 'ing = น่า (ตัวสร้างอารมณ์) • ed = รู้สึก (คนรับอารมณ์)',
          },
        ],
      },
      quizSets: [
        {
          id: 'set-1',
          title: 'ชุดที่ 1: พื้นฐาน Passive Voice',
          level: 'พื้นฐาน',
          questions: [
            {
              id: 'ep-q1',
              q: 'English _____ in many countries around the world.',
              choices: ['speaks', 'is spoken', 'is speaking', 'spoke'],
              answer: 1,
              explain: 'ภาษาอังกฤษถูกพูด (ความจริงทั่วไป = Present Simple Passive) → is spoken',
            },
            {
              id: 'ep-q2',
              q: 'The Eiffel Tower _____ in 1889.',
              choices: ['built', 'was built', 'is built', 'has been built'],
              answer: 1,
              explain: 'สร้างเสร็จในอดีต (in 1889) และหอไอเฟลถูกสร้าง → Past Simple Passive: was built',
            },
            {
              id: 'ep-q3',
              q: 'All homework assignments must _____ by Friday.',
              choices: ['submit', 'be submitted', 'been submitted', 'submitted'],
              answer: 1,
              explain: 'Modal Passive: must + be + V.3 → must be submitted',
            },
            {
              id: 'ep-q4',
              q: 'Look! The classroom _____ right now.',
              choices: ['is cleaning', 'is cleaned', 'is being cleaned', 'has been cleaned'],
              answer: 2,
              explain: 'กำลังถูกทำความสะอาดอยู่ตอนนี้ (Present Continuous Passive) → is being cleaned',
            },
            {
              id: 'ep-q5',
              q: 'My car broke down, so I had it _____ at the garage.',
              choices: ['fix', 'to fix', 'fixing', 'fixed'],
              answer: 3,
              explain: 'have + something (it = car) + V.3 → fixed',
            },
          ],
        },
        {
          id: 'set-2',
          title: 'ชุดที่ 2: แนวข้อสอบกลางภาคมาตรฐาน',
          level: 'กลางภาค',
          questions: [
            {
              id: 'ep-q6',
              q: 'The new science lab _____ since last month.',
              choices: ['has built', 'was built', 'has been built', 'is being built'],
              answer: 2,
              explain: 'มี since last month (Present Perfect) + ห้องแล็บถูกสร้าง → has been built',
            },
            {
              id: 'ep-q7',
              q: 'The teacher made all the students _____ their essays again.',
              choices: ['rewrite', 'to rewrite', 'rewrote', 'rewritten'],
              answer: 0,
              explain: 'make + someone + V.1 (ไม่เติม to) → rewrite',
            },
            {
              id: 'ep-q8',
              q: 'I finally got my little brother _____ his room.',
              choices: ['clean', 'to clean', 'cleaned', 'cleaning'],
              answer: 1,
              explain: 'get + someone + to V.1 → to clean',
            },
            {
              id: 'ep-q9',
              q: 'A serious accident _____ near the intersection last night.',
              choices: ['was happened', 'happened', 'is happened', 'had been happened'],
              answer: 1,
              explain: 'happen เป็นกริยาอกรรม ห้ามทำเป็น Passive! ใช้ Past Simple Active: happened',
            },
            {
              id: 'ep-q10',
              q: 'The invitations _____ before the party was canceled.',
              choices: ['had sent', 'had been sent', 'have been sent', 'were sending'],
              answer: 1,
              explain: 'บัตรเชิญถูกส่งไปก่อนงานถูกยกเลิก (Past Perfect Passive) → had been sent',
            },
          ],
        },
        {
          id: 'set-3',
          title: 'ชุดที่ 3: โจทย์ประยุกต์ Passive & Causative',
          level: 'เข้มข้น',
          questions: [
            {
              id: 'ep-q11',
              q: 'It is believed that the ancient temple _____ over 800 years ago.',
              choices: ['was built', 'built', 'has been built', 'is built'],
              answer: 0,
              explain: 'มี over 800 years ago (อดีตชัดเจน) + วัดถูกสร้าง → was built',
            },
            {
              id: 'ep-q12',
              q: 'We need to get the air conditioner _____ before summer arrives.',
              choices: ['check', 'to check', 'checked', 'checking'],
              answer: 2,
              explain: 'the air conditioner เป็นสิ่งของ (ถูกตรวจเช็ก) → get + something + V.3 (checked)',
            },
            {
              id: 'ep-q13',
              q: 'The students were made _____ for an extra hour after school.',
              choices: ['stay', 'to stay', 'stayed', 'staying'],
              answer: 1,
              explain: 'ข้อหลอกระดับสูง! เมื่อ make ถูกเปลี่ยนเป็น Passive (be made) ต้องตามด้วย to + V.1 เสมอ → to stay',
            },
            {
              id: 'ep-q14',
              q: 'Which sentence is grammatically CORRECT?',
              choices: [
                'This book is belonged to me.',
                'The concert will be taken place on Sunday.',
                'The bridge is currently being renovated.',
                'He was died in 1995.',
              ],
              answer: 2,
              explain: 'belong, take place, die เป็นอกรรมกริยาห้ามใช้ Passive มีเฉพาะข้อ is currently being renovated ที่ถูกต้อง',
            },
            {
              id: 'ep-q15',
              q: 'I will have the delivery driver _____ the package at the front gate.',
              choices: ['leave', 'to leave', 'left', 'leaving'],
              answer: 0,
              explain: 'the delivery driver เป็น "คน" ใช้โครงสร้าง have + someone + V.1 → leave',
            },
          ],
        },
      ],
    },
    {
      id: 'eng-cond',
      title: 'Conditionals (If-Clauses) & Wish',
      subtitle: 'Type 0 & 1 (+ คำสั่ง/should) • Type 2 & 3 • Mixed, Inversion & คำเชื่อมแทน If • Wish, would rather & It\'s high time',
      examWeight: 'ออกสอบบ่อยมาก',
      readMinutes: 23,
      labId: 'eng-cond',
      lessons: [
        {
          id: 'ec-1',
          title: '1. If-Clauses Type 0 & Type 1 (ความจริงทั่วไป vs เหตุการณ์ที่เป็นไปได้จริง)',
          body: [
            'ประโยคเงื่อนไข (Conditional Sentences) ประกอบด้วย 2 อนุประโยคคือ If-clause (ส่วนเงื่อนไข) และ Main clause (ส่วนผลลัพธ์) สามารถสลับตำแหน่งหน้า-หลังได้ โดยถ้าเอา If-clause ขึ้นก่อนต้องคั่นด้วยเครื่องหมายจุลภาค (,) แต่ถ้าเอา Main clause ขึ้นก่อนไม่ต้องใส่จุลภาค และกฎเหล็กสำคัญคือ "หลัง If ห้ามใส่ will/would ในเงื่อนไขทั่วไป"',
            'If-Clause Type 0 (Zero Conditional) ใช้กับความจริงทั่วไป กฎทางวิทยาศาสตร์ ข้อเท็จจริงที่เกิดขึ้นเสมอทุกครั้งเมื่อเงื่อนไขครบ หรือกิจวัตรประจำ โครงสร้างคือ "If + S + V.1 (Present Simple), S + V.1 (Present Simple)" เช่น If you heat ice, it melts. หรือ If you mix blue and yellow, you get green. (ใน Type 0 สามารถใช้ when แทน if ได้โดยความหมายแทบไม่เปลี่ยน)',
            'If-Clause Type 1 (First Conditional) ใช้กับเหตุการณ์ที่ "มีโอกาสเกิดขึ้นได้จริงในปัจจุบันหรืออนาคต" โครงสร้างมาตรฐานคือ "If + S + V.1 (Present Simple), S + will / can / may / should / must + V.1" เช่น If it rains tomorrow, we will cancel the outdoor concert.',
            'รูปแบบดัดแปลงของ Type 1 ที่ออกสอบบ่อยมาก: (1) Main clause เป็นประโยคคำสั่งหรือขอร้อง (Imperative) เช่น If you see Tom, tell him to call me. / If you need help, please contact the desk. (2) ใช้ "should + V.1" ใน If-clause เพื่อสื่อว่าโอกาสเกิดน้อยลงหรือพูดอย่างสุภาพเป็นทางการ เช่น If you should have any questions, feel free to ask. (ซึ่งนำไปสู่การละ If แบบ Inversion: Should you have any questions...)',
          ],
          keyTerms: [
            { term: 'Type 0 (General Truth)', def: 'If + Present Simple, Present Simple ใช้กับกฎวิทยาศาสตร์และข้อเท็จจริงที่เป็นจริงเสมอ 100%' },
            { term: 'Type 1 (Real Future)', def: 'If + Present Simple, will/can/may/Imperative ใช้กับเหตุการณ์ที่เป็นไปได้จริงในอนาคต' },
            { term: 'If ... should + V.1', def: 'รูปแบบสุภาพหรือโอกาสเกิดน้อยของ Type 1 (เช่น If you should meet him, give him this note.)' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Type 0 และ Type 1 (รวมรูปแบบคำสั่งและ Modal)',
              formula: 'Type 0 (จริงเสมอ):      If + S + V.1 (s/es),   S + V.1 (s/es)\nType 1 (เป็นไปได้จริง): If + S + V.1 (s/es),   S + will / can / may / must + V.1\nType 1 (คำสั่ง/ขอร้อง):  If + S + V.1 (s/es),   V.1 (Imperative) / Please + V.1\nType 1 (สุภาพ/เผื่อ):    If + S + should + V.1, S + will + V.1 / Imperative',
              note: 'ห้ามเขียน "If it will rain tomorrow" เด็ดขาด! หลัง If ใน Type 1 ต้องใช้ Present Simple (rains) เท่านั้น',
            },
          ],
          miniTable: {
            title: 'แยก Type 0 vs Type 1 ให้ขาดใน 3 วิ',
            headers: ['ประเด็น', 'Type 0', 'Type 1'],
            rows: [
              ['โอกาสเกิดจริง', '100% ทุกครั้งที่เป็นไปตามกฎ', 'มีโอกาสเกิดจริงในอนาคตเฉพาะครั้งนั้น'],
              ['If-Clause', 'Present Simple (V.1)', 'Present Simple (V.1) / should + V.1'],
              ['Main Clause', 'Present Simple (V.1)', 'will / can / may + V.1 หรือ คำสั่ง (V.1)'],
              ['ตัวอย่าง', 'If water reaches 100°C, it boils.', 'If I finish early tonight, I will call you.'],
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เติมคำให้ถูกต้อง: (1) If you _____ (freeze) water, it _____ (turn) into ice.  (2) If she _____ (study) hard this week, she _____ (pass) the quiz.',
              steps: [
                '(1) เป็นกฎวิทยาศาสตร์ที่เป็นจริงเสมอ (Type 0) → freeze / turns',
                '(2) เป็นเหตุการณ์เฉพาะหน้าที่เป็นไปได้จริงในอนาคต (Type 1) → studies / will pass',
              ],
              answer: '(1) freeze / turns • (2) studies / will pass',
            },
            {
              level: 'ประยุกต์',
              question: 'เลือกคำตอบที่ถูกต้อง: If anyone _____ (call) while I am in the meeting, please _____ (take) a message.',
              steps: [
                'ประโยคนี้เป็นคำสั่ง/ขอร้องอย่างสุภาพในสถานการณ์ที่เป็นไปได้จริง (Type 1 + Imperative)',
                'หลัง If ประธาน anyone เป็นเอกพจน์ → calls (หรือ should call), และ Main clause เป็นคำสั่งหลัง please → take',
              ],
              answer: 'calls (หรือ should call) / take',
            },
          ],
          pitfall: 'นักเรียนมักเผลอใส่ "will" ใน If-clause เมื่อเห็นคำว่า tomorrow หรือ next week เช่น "If it will rain tomorrow..." (ผิด! ต้องเป็น "If it rains tomorrow...")',
        },
        {
          id: 'ec-2',
          title: '2. If-Clauses Type 2 & Type 3 (สมมติขัดความจริงปัจจุบัน vs เสียดายอดีต)',
          body: [
            'เมื่อเงื่อนไข "ไม่เป็นความจริง" ภาษาอังกฤษจะใช้หลัก "ถอย Tense ไปอดีต 1 ขั้น" (Backshift) เพื่อส่งสัญญาณว่าเป็นเรื่องสมมติ (Unreal): หากสมมติขัดความจริงในปัจจุบันให้ใช้ Type 2 และหากสมมติย้อนกลับไปแก้ไขอดีตให้ใช้ Type 3',
            'If-Clause Type 2 (Second Conditional) ใช้กับเรื่องสมมติที่ "ตรงข้ามความจริงในปัจจุบัน" หรือเหตุการณ์เพ้อฝันที่โอกาสเกิดน้อยมาก โครงสร้างคือ "If + S + V.2 (ใช้ were กับทุกประธาน รวมถึง I/he/she/it ในภาษาทางการและข้อสอบ!), S + would / could / might + V.1" เช่น If I were a bird, I would fly away. หรือ If I were you, I would accept the offer. (ใช้ให้คำแนะนำ)',
            'If-Clause Type 3 (Third Conditional) ใช้กับเรื่องสมมติที่ "ตรงข้ามความจริงในอดีต" เพื่อแสดงความเสียดาย วิจารณ์ หรือโล่งใจกับสิ่งที่เกิดขึ้นและจบไปแล้วแก้ไม่ได้ โครงสร้างคือ "If + S + had + V.3 (Past Perfect), S + would / could / might + have + V.3" เช่น If she had left earlier, she would have caught the bus. (ความจริงคือเธอออกช้าและตกรถไปแล้ว)',
            'แนวข้อสอบที่ออกบ่อยมากคือ "การตีความกลับเป็นความจริง" (Paraphrasing): จำหลักสลับเครื่องหมาย บวก ↔ ลบ และถอย/เดินหน้า Tense ให้เป๊ะ! เช่น ความจริงอดีต "I didn\'t set an alarm, so I missed class." (หน้าลบ หลังบวก + อดีต) → เปลี่ยนเป็น Type 3 (สลับเป็น หน้าบวก หลังลบ): "If I had set an alarm, I wouldn\'t have missed class."',
          ],
          keyTerms: [
            { term: 'Type 2 (Unreal Present)', def: 'If + V.2 / were, would/could/might + V.1 สมมติขัดความจริงตอนนี้ (เช่น ความจริงไม่มีเงิน/ไม่สูง)' },
            { term: 'Type 3 (Unreal Past)', def: 'If + had + V.3, would/could/might + have + V.3 สมมติขัดความจริงในอดีต (เสียดายสิ่งที่ผ่านมาแล้ว)' },
            { term: 'Subjunctive "were"', def: 'ใน Type 2 ใช้ were กับทุกประธาน (If I were, If he were, If she were) เพื่อแสดงความหมายสมมติ' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Type 2 vs Type 3 และวิธีแปลงความจริงเป็น If-Clause',
              formula: 'Type 2 (ขัดปัจจุบัน): If + S + V.2 / were,   S + would / could / might + V.1\nType 3 (ขัดอดีต):     If + S + had + V.3,    S + would / could / might + have + V.3\nกฎแปลงความจริง → If-Clause:\n  1) จริงปัจจุบัน (V.1) → ใช้ Type 2 + สลับบอกเล่า ↔ ปฏิเสธ\n  2) จริงอดีต (V.2)     → ใช้ Type 3 + สลับบอกเล่า ↔ ปฏิเสธ',
              note: 'ระวังรูปย่อ \'d! ถ้าตามด้วย V.1 คือ would (I\'d go = I would go) แต่ถ้าตามด้วย V.3 คือ had (If I\'d known = If I had known)',
            },
          ],
          stepGuide: {
            title: 'วิธีจับคู่ Type 2 กับ Type 3 ในห้องสอบไม่ให้ผิดสักข้อ',
            steps: [
              'สแกนฝั่งที่โจทย์ให้มาครบก่อน (If-clause หรือ Main clause) และมองหาคำบอกเวลา (yesterday, last week → Type 3)',
              'เห็น would + V.1 → คู่กับ V.2 / were (Type 2) | เห็น would have + V.3 → คู่กับ had + V.3 (Type 3)',
              'ถ้าเป็นโจทย์ Paraphrasing ให้เช็ก 2 อย่าง: (1) ความจริงเป็นอดีตหรือปัจจุบัน (2) ต้องสลับ บอกเล่า ↔ ปฏิเสธ ทั้งสองฝั่งเสมอ!',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เติมคำให้ถูกต้อง: (1) If I _____ (be) rich, I would travel around the world.  (2) If we _____ (book) the tickets earlier, we would have gotten better seats.',
              steps: [
                '(1) Main clause คือ would travel (Type 2) → ใช้ were กับทุกประธาน: were',
                '(2) Main clause คือ would have gotten (Type 3) → ใน If-clause ใช้ Past Perfect: had booked',
              ],
              answer: '(1) were • (2) had booked',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'เปลี่ยนข้อความจริงนี้เป็น If-Clause ที่ความหมายตรงที่สุด: "He didn\'t wear a helmet, so he got injured in the accident."',
              steps: [
                'ข้อความจริงเป็น "อดีต" (didn\'t wear / got injured) → ต้องใช้ If-Clause Type 3',
                'สลับเครื่องหมาย: didn\'t wear (ลบ) → had worn (บวก) | got injured (บวก) → wouldn\'t have gotten injured (ลบ)',
              ],
              answer: 'If he had worn a helmet, he wouldn\'t have gotten injured in the accident.',
            },
          ],
          pitfall: 'ข้อสอบชอบหลอกใช้ "If I would have known..." (ผิด! ห้ามใส่ would ใน If-clause เด็ดขาด ต้องเป็น "If I had known...") และระวังการใช้ "was" แทน "were" ในข้อสอบไวยากรณ์มาตรฐาน ม.4 ให้เลือก "were" เสมอ!',
        },
        {
          id: 'ec-3',
          title: '3. Mixed Conditionals, Inversion (ละ If) และคำเชื่อมแทน If',
          body: [
            'Mixed Conditionals คือการผสม Type 2 และ Type 3 ข้ามเวลากัน (ออกสอบระดับเข้มข้นทุกปี!): แบบที่พบบ่อยที่สุดคือ "Type 3 + Type 2" (อดีตส่งผลถึงปัจจุบัน) โครงสร้าง "If + had + V.3 (เงื่อนไขอดีต), S + would/could + V.1 + now/today (ผลในปัจจุบัน)" เช่น If Tom had saved money last year, he would be able to buy a laptop now. ส่วนอีกแบบคือ "Type 2 + Type 3" (นิสัย/สภาพที่เป็นจริงตลอดในปัจจุบันส่งผลต่อเหตุการณ์ในอดีต) เช่น If I were better at math, I would have passed yesterday\'s test.',
            'Inversion (การละ If แล้วกลับรูปประโยค) เป็นโครงสร้างทางการที่ออกสอบ ม.ปลาย มากที่สุด มี 3 สูตรเป๊ะๆ ที่ดึงกริยาช่วยขึ้นหน้าประโยคแทน If: Type 1 → "Should + S + V.1, ..." | Type 2 → "Were + S + (Adj/Noun/to V.1), ..." | Type 3 → "Had + S + V.3, ..." และหากเป็นประโยคปฏิเสธ ห้ามย่อ n\'t ขึ้นหน้า! ต้องวาง not ไว้หลังประธาน เช่น "Had I not seen him..." หรือ "Had it not been for your help..." (ห้ามเขียน Hadn\'t I seen...!)',
            'คำเชื่อมแทน If ที่ต้องจำความหมายและโครงสร้าง: (1) Unless = If ... not (ถ้าไม่ — ห้ามใส่ปฏิเสธซ้อนหลัง unless เช่น You won\'t pass unless you study.) (2) Provided (that) / Providing (that) / As long as / On condition that = โดยมีเงื่อนไขว่า / ตราบใดที่ (3) In case = เผื่อว่า (เตรียมการล่วงหน้า เช่น Take an umbrella in case it rains.)',
            '(4) Without / But for + คำนาม/V.ing = ถ้าปราศจาก / ถ้าไม่ได้... (ใช้แทน If it were not for... ใน Type 2 หรือ If it had not been for... / Had it not been for... ใน Type 3) เช่น But for your help, we would have failed. = Had it not been for your help, we would have failed.',
          ],
          keyTerms: [
            { term: 'Mixed Conditional (3+2)', def: 'If + had + V.3 (อดีต), S + would + V.1 + now/today (ผลถึงปัจจุบัน)' },
            { term: 'Inversion ละ If', def: 'Should + S + V.1 (T1) | Were + S + (to V.1 / N / Adj) (T2) | Had + S + V.3 (T3)' },
            { term: 'Unless (= If not)', def: 'แปลว่า "ถ้าไม่" ตามด้วยประโยคบอกเล่าเสมอ ห้ามใส่ not ซ้อนหลัง unless' },
            { term: 'Without / But for + N', def: 'แปลว่า "ถ้าไม่มี/ถ้าไม่ได้รับ" เทียบเท่า If it were not for (T2) หรือ Had it not been for (T3)' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Mixed Conditional, ละ If (Inversion) & Without/But for',
              formula: 'Mixed (อดีต→ตอนนี้):  If + had + V.3,          S + would + V.1 + now / today\nละ If (T1 / T2 / T3): Should + S + V.1  |  Were + S + (to V.1)  |  Had + S + V.3\nละ If ปฏิเสธ:          Had + S + not + V.3  (ห้ามใช้ Hadn\'t S + V.3!)\nสำนวน "ถ้าไม่ได้...":  But for / Without + N  =  Were it not for (T2) / Had it not been for (T3)',
              note: 'Inversion Type 2 กับกริยาแท้ต้องใส่ "to" เสมอ! เช่น If she discovered → Were she to discover (ห้าม Discovered she...)',
            },
          ],
          miniTable: {
            title: 'ตารางเทียบคำเชื่อมเงื่อนไขที่ใช้แทน If',
            headers: ['คำเชื่อม', 'ความหมาย', 'โครงสร้างที่ตามมา', 'ตัวอย่าง'],
            rows: [
              ['Unless', 'ถ้าไม่ (= if...not)', '+ ประโยคบอกเล่า', 'You\'ll miss the bus unless you hurry.'],
              ['Provided that / As long as', 'ตราบใดที่ / โดยมีเงื่อนไขว่า', '+ S + V (แบบ Type 1)', 'You can borrow it as long as you return it.'],
              ['In case', 'เผื่อว่า (เตรียมไว้ก่อน)', '+ S + V.1 / V.2', 'Bring a jacket in case it gets cold.'],
              ['Without / But for', 'ถ้าปราศจาก / ถ้าไม่ได้', '+ Noun / V.ing (กลุ่มคำ)', 'But for your advice, I would have failed.'],
            ],
          },
          stepGuide: {
            title: 'วิธีแก้โจทย์ Inversion ละ If และ Mixed Conditional ใน 3 ขั้น',
            steps: [
              'ถ้าหน้าประโยคไม่มี If แต่มีช่องว่างหน้าประธาน ให้มองหา Main clause ก่อน: will/คำสั่ง → Should | would V.1 → Were | would have V.3 → Had',
              'ถ้าเป็น Type 2 Inversion (Were + S + ...) แล้วมีกริยาแท้ตามมา ให้เติม "to + V.1" ทันที (Were she to know...)',
              'ถ้าเห็นคำว่า "now / today / right now" ท้าย Main clause แต่ If-clause เป็นอดีต (had V.3) ให้ใช้ Mixed Conditional: would + V.1!',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เติมคำเชื่อมหรือกริยาช่วยที่ถูกต้อง: (1) _____ you need any help, please call extension 101.  (2) _____ I known about the delay, I would have taken the train.',
              steps: [
                '(1) Main clause เป็นคำสั่งสุภาพ (Type 1) → Inversion ละ If ใช้ Should (Should you need...)',
                '(2) Main clause คือ would have taken (Type 3) และตามด้วย I known (S + V.3) → ใช้ Had (Had I known...)',
              ],
              answer: '(1) Should • (2) Had',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'เติมคำให้ถูกต้อง: (A) Were he _____ (accept) the job, he would move to Chiang Mai.  (B) If I had gone to bed earlier last night, I _____ (not / feel) so sleepy now.',
              steps: [
                '(A) เป็น Type 2 Inversion กับกริยาแท้ accept → ต้องใช้โครงสร้าง Were + S + to V.1 → to accept',
                '(B) เงื่อนไขเป็นอดีต (had gone to bed last night) แต่ผลเกิดในปัจจุบัน (now) → Mixed Conditional (3+2) ใช้ would + V.1 → wouldn\'t feel',
              ],
              answer: '(A) to accept • (B) wouldn\'t feel',
            },
          ],
          pitfall: 'ห้ามย่อรูปปฏิเสธขึ้นต้นประโยค Inversion! เช่น "Hadn\'t it been for your help..." ผิด! ต้องเขียนเต็มว่า "Had it not been for your help..." และใน Type 2 Inversion ห้ามลืม "to" หน้ากริยาแท้ (Were she to discover)!',
        },
        {
          id: 'ec-4',
          title: '4. โครงสร้าง Wish / If only และสำนวนถอย Tense (would rather / It\'s high time)',
          body: [
            'โครงสร้าง Wish (ปรารถนา/อยากให้เป็น) และ If only (ถ้าเพียงแต่ — น้ำหนักอารมณ์แรงกว่า Wish) ใช้หลัก "ถอย Tense" เหมือน If-Clause ทุกประการ โดยแบ่งตามเวลาที่ปรารถนาได้ 3 แบบ: (1) ปรารถนาให้ "ปัจจุบัน" ต่างจากความจริง ใช้ "S + wish / If only + S + V.2 / were / could V.1" เช่น I wish I were taller. (ความจริงตอนนี้ฉันไม่สูง) / I wish I could speak Japanese.',
            '(2) เสียดาย "อดีต" ที่ผ่านมาแล้วแก้ไม่ได้ ใช้ "S + wish / If only + S + had + V.3" เช่น She wishes she hadn\'t bought that expensive phone last week. (ความจริงคือซื้อไปแล้วและเสียดาย)',
            '(3) แสดงความรำคาญ หงุดหงิด หรืออยากให้ "อนาคต/นิสัยของคนอื่นหรือสภาพอากาศ" เปลี่ยนแปลง ใช้ "S + wish / If only + S + would + V.1" เช่น If only it would stop raining! / I wish my neighbor would stop playing loud music. (ข้อควรระวัง: ห้ามใช้ "I wish I would..." เมื่อประธานหน้า-หลังเป็นคนเดียวกัน ให้ใช้ could แทน เช่น I wish I could fly)',
            'โครงสร้างร่วมตระกูล Subjunctive ถอย Tense ที่ข้อสอบ ม.ปลาย ชอบออกคู่กับ Wish ได้แก่: (1) would rather (อยากให้...มากกว่า): ถ้าประธานเดียวใช้ "S + would rather + V.1" (เช่น I\'d rather stay home) แต่ถ้า "เปลี่ยนประธาน" (อยากให้คนอื่นทำ) ต้องถอย Tense! ปัจจุบัน/อนาคตใช้ V.2 (I\'d rather you stayed home tonight) อดีตใช้ had + V.3 (I\'d rather you had told me yesterday) และ (2) It\'s time / It\'s high time / It\'s about time + S + V.2 แปลว่า "ถึงเวลาสมควรแล้วที่...ควรทำ" (แม้พูดถึงตอนนี้แต่บังคับใช้ V.2 เสมอ เช่น It\'s high time we went home!)',
          ],
          keyTerms: [
            { term: 'Wish / If only + ปัจจุบัน', def: 'ตามด้วย V.2 / were / could V.1 (ห้ามใช้ V.1/am/is/are/can เด็ดขาด!)' },
            { term: 'Wish / If only + อดีต', def: 'ตามด้วย had + V.3 เพื่อแสดงความเสียดายสิ่งที่ทำหรือไม่ได้ทำในอดีต' },
            { term: 'would rather (2 ประธาน)', def: 'S1 + would rather + S2 + V.2 (อยากให้ทำตอนนี้/อนาคต) หรือ had + V.3 (เสียดายอดีต)' },
            { term: 'It\'s high time + S + V.2', def: 'แปลว่า "ถึงเวลาสมควรแล้วที่..." บังคับตามด้วย Past Simple (V.2) เสมอ' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Wish / If only, would rather และ It\'s high time',
              formula: 'Wish / If only (ตอนนี้):   S + wish + S + V.2 / were / could V.1\nWish / If only (อดีต):     S + wish + S + had + V.3\nWish / If only (รำคาญ):    S + wish + S (คนอื่น/อากาศ) + would + V.1\nwould rather (1 ประธาน):   S + would rather + V.1 (than V.1)\nwould rather (2 ประธาน):   S1 + would rather + S2 + V.2 (ตอนนี้) / had V.3 (อดีต)\nIt\'s (high/about) time:    It\'s high time + S + V.2  (หรือ It\'s time to V.1)',
              note: 'จำกฎทอง: หลัง wish, If only, would rather (2 ประธาน) และ It\'s high time ห้ามใช้ V.1 / will / am-is-are เด็ดขาด!',
            },
          ],
          miniTable: {
            title: 'เปรียบเทียบการใช้ Wish / If only ทั้ง 3 กาลเวลา',
            headers: ['เวลา/อารมณ์ที่สื่อ', 'โครงสร้างหลัง Wish / If only', 'ตัวอย่างประโยค'],
            rows: [
              ['ขัดความจริงปัจจุบัน', 'S + V.2 / were / could V.1', 'I wish I were good at physics.'],
              ['เสียดายอดีตที่ผ่านมา', 'S + had + V.3', 'I wish I had studied harder last term.'],
              ['รำคาญ/อยากให้เปลี่ยน', 'S + would + V.1 (ประธานต่างกัน)', 'If only it would stop raining!'],
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เติมคำให้ถูกต้อง: (1) I wish I _____ (know) how to play the guitar.  (2) Tom wishes he _____ (not / miss) the school bus yesterday.',
              steps: [
                '(1) พูดถึงความปรารถนาขัดความจริงในปัจจุบัน (ตอนนี้เล่นไม่เป็น) → ใช้ V.2: knew',
                '(2) มีคำว่า yesterday เป็นความเสียดายในอดีต → ใช้ Past Perfect: hadn\'t missed',
              ],
              answer: '(1) knew • (2) hadn\'t missed',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'เติมคำให้ถูกต้อง: (A) It\'s high time the government _____ (solve) the PM 2.5 problem.  (B) I\'d rather you _____ (not / tell) anyone about my secret tonight.',
              steps: [
                '(A) โครงสร้าง It\'s high time + S + V.2 → solved',
                '(B) would rather ที่มี 2 ประธาน (I กับ you) และพูดถึงปัจจุบัน/คืนนี้ (tonight) ต้องถอยเป็น Past Simple ปฏิเสธ → didn\'t tell',
              ],
              answer: '(A) solved • (B) didn\'t tell',
            },
          ],
          pitfall: 'ห้ามใช้ "I wish I am..." หรือ "I wish I will..." เด็ดขาด! และระวังข้อสอบหลอก "It\'s high time we go home" (ผิด! ต้องเป็น "It\'s high time we went home" เพราะหลัง It\'s high time + S บังคับใช้ V.2 เสมอ!)',
        },
      ],
      summary: {
        overview: [
          {
            heading: '1. If-Clause ทั้ง 4 Type พื้นฐาน',
            bullets: [
              'Type 0 (ความจริงวิทยาศาสตร์): If + V.1, S + V.1',
              'Type 1 (เป็นไปได้จริงในอนาคต): If + V.1 (หรือ should V.1), S + will/can/may + V.1 หรือประโยคคำสั่ง (Imperative)',
              'Type 2 (สมมติขัดความจริงปัจจุบัน): If + V.2 / were (ทุกประธาน), S + would/could/might + V.1',
              'Type 3 (สมมติขัดความจริงอดีต/เสียดาย): If + had + V.3, S + would/could/might + have + V.3',
              'กฎเหล็ก: หลัง If ห้ามใส่ will / would ในเงื่อนไขปกติเด็ดขาด!',
            ],
          },
          {
            heading: '2. Mixed Conditionals & การละ If (Inversion)',
            bullets: [
              'Mixed (3+2 อดีตส่งผลตอนนี้): If + had + V.3, S + would + V.1 + now/today',
              'Inversion Type 1: Should + S + V.1, ... (แทน If S should V.1)',
              'Inversion Type 2: Were + S + Adj/N หรือ Were + S + to V.1, ... (ต้องมี to หน้ากริยาแท้!)',
              'Inversion Type 3: Had + S + V.3, ... (ปฏิเสธใช้ Had + S + not + V.3 ห้ามใช้ Hadn\'t ขึ้นหน้า!)',
            ],
          },
          {
            heading: '3. คำเชื่อมเงื่อนไขแทน If ที่ออกสอบบ่อย',
            bullets: [
              'Unless = If ... not (ถ้าไม่) — ตามด้วยประโยคบอกเล่า ห้ามซ้อนปฏิเสธ',
              'Provided (that) / Providing (that) / As long as / On condition that = โดยมีเงื่อนไขว่า / ตราบใดที่',
              'In case = เผื่อว่า (การเตรียมพร้อมล่วงหน้า)',
              'Without / But for + Noun = ถ้าปราศจาก (= Were it not for ใน T2 / Had it not been for ใน T3)',
            ],
          },
          {
            heading: '4. Wish / If only, would rather และ It\'s high time',
            bullets: [
              'Wish / If only ปัจจุบัน → V.2 / were / could V.1 | อดีต → had + V.3 | รำคาญ/อยากให้เปลี่ยน → would + V.1',
              'ห้ามใช้ I wish I would... (ประธานเดียวกันให้ใช้ could แทน)',
              'would rather 1 ประธาน → V.1 | 2 ประธาน (S1 would rather S2...) → V.2 (ตอนนี้/อนาคต) / had V.3 (อดีต)',
              'It\'s (high / about) time + S + V.2 (ถึงเวลาสมควรแล้วที่...ควรทำ)',
            ],
          },
        ],
        compareTable: {
          headers: ['รูปแบบ / Type', 'If-Clause / โครงสร้างหน้า', 'Main Clause / โครงสร้างหลัง', 'Inversion (ละ If)'],
          rows: [
            ['Type 0 (จริงเสมอ)', 'If + V.1', 'S + V.1', '—'],
            ['Type 1 (เป็นไปได้)', 'If + V.1 / should V.1', 'will/can/may V.1 / คำสั่ง', 'Should + S + V.1'],
            ['Type 2 (ขัดปัจจุบัน)', 'If + V.2 / were', 'would/could/might + V.1', 'Were + S + (to V.1 / N / Adj)'],
            ['Type 3 (ขัดอดีต)', 'If + had + V.3', 'would/could/might + have V.3', 'Had + S + V.3'],
            ['Mixed (3+2)', 'If + had + V.3', 'would + V.1 + now/today', 'Had + S + V.3, ... now'],
            ['Wish / If only', 'S + wish / If only + S', 'V.2/were (ตอนนี้) | had V.3 (อดีต) | would V.1 (รำคาญ)', '—'],
          ],
        },
        examTraps: [
          'ลืม Mixed Conditional เมื่อเห็น now/today ท้ายประโยค (If + had V.3, S + would + V.1 + now)',
          'ใส่ปฏิเสธซ้อนหลัง unless เช่น "unless you don\'t study" (ผิด! unless แปลว่า if not อยู่แล้ว)',
          'ลืม "to" ใน Type 2 Inversion กับกริยาแท้ (ต้องเป็น Were she to discover ไม่ใช่ Were she discover)',
          'ย่อรูปปฏิเสธขึ้นต้น Inversion เป็น "Hadn\'t I known..." (ผิด! ต้องเป็น "Had I not known...")',
          'ใช้ V.1 หลัง Wish, would rather (2 ประธาน) หรือ It\'s high time (ต้องถอยเป็น V.2/were หรือ had V.3 เสมอ)',
        ],
        cheatSheet: [
          {
            tag: 'If-Clause 4 Type',
            title: 'ตารางจับคู่ 3 วิ (ถอย Tense ทีละขั้น)',
            formula: 'T0: V.1        ↔  V.1\nT1: V.1        ↔  will V.1 / คำสั่ง\nT2: V.2 / were ↔  would V.1\nT3: had V.3    ↔  would have V.3\nMixed (3+2): had V.3 ↔ would V.1 + now',
            trick: 'ดูอีกฝั่งให้เจอแล้วจับคู่ตามชั้น (เจอ now ท้ายประโยคเช็ก Mixed ทันที!)',
          },
          {
            tag: 'ละ If (Inversion)',
            title: '3 คำขึ้นต้นแทน If',
            formula: 'T1: Should + S + V.1\nT2: Were + S + (Adj / N / to V.1)\nT3: Had + S + (not) + V.3\nสำนวนเด็ด: Had it not been for + N = But for + N (ถ้าไม่ได้...)',
            trick: 'Should (1) • Were (2) • Had (3) — ปฏิเสธห้ามย่อ n\'t ขึ้นหน้า!',
          },
          {
            tag: 'Wish & If only',
            title: 'Wish ถอย Tense เหมือน If-Clause',
            formula: 'Wish ตอนนี้ (ขัดจริง) → V.2 / were / could V.1\nWish อดีต (เสียดาย)  → had + V.3\nWish รำคาญ/อากาศ   → would + V.1 (ประธานต่างกัน)',
            trick: 'หลัง Wish ห้ามใช้ V.1 / am-is-are / will เด็ดขาด!',
          },
          {
            tag: 'คำเชื่อมแทน If & สำนวน',
            title: 'Unless, But for, would rather & It\'s high time',
            formula: 'Unless + บอกเล่า (= if...not)\nBut for / Without + Noun\nS1 + would rather + S2 + V.2 (ตอนนี้) / had V.3 (อดีต)\nIt\'s high time + S + V.2',
            trick: 'Unless ห้ามซ้อน not • It\'s high time + S ตามด้วย V.2 เสมอ!',
          },
        ],
      },
      quizSets: [
        {
          id: 'set-1',
          title: 'ชุดที่ 1: พื้นฐาน If-Clause Type 0–3',
          level: 'พื้นฐาน',
          questions: [
            {
              id: 'ec-q1',
              q: 'If you heat ice, it _____.',
              choices: ['melts', 'melted', 'would melt', 'had melted'],
              answer: 0,
              explain: 'ความจริงทางวิทยาศาสตร์ (Type 0): If + V.1, S + V.1 → melts',
            },
            {
              id: 'ec-q2',
              q: 'If it rains tomorrow, we _____ the outdoor concert.',
              choices: ['cancel', 'will cancel', 'would cancel', 'canceled'],
              answer: 1,
              explain: 'เป็นไปได้ในอนาคต (Type 1): If + V.1, S + will + V.1 → will cancel',
            },
            {
              id: 'ec-q3',
              q: 'If I _____ a bird, I would fly to the mountains.',
              choices: ['am', 'was', 'were', 'had been'],
              answer: 2,
              explain: 'ตรงข้ามความจริงปัจจุบัน (Type 2) ใช้ were กับทุกประธานรวมถึง I',
            },
            {
              id: 'ec-q4',
              q: 'If she had left earlier, she _____ the bus.',
              choices: ['would catch', 'will catch', 'would have caught', 'caught'],
              answer: 2,
              explain: 'Type 3: If + had V.3, S + would have + V.3 → would have caught',
            },
            {
              id: 'ec-q5',
              q: 'You won\'t pass the exam _____ you review your notes.',
              choices: ['if', 'unless', 'because', 'when'],
              answer: 1,
              explain: 'unless = if ... not ("ถ้าคุณไม่ทบทวนโน้ต คุณจะสอบไม่ผ่าน")',
            },
          ],
        },
        {
          id: 'set-2',
          title: 'ชุดที่ 2: แนวข้อสอบกลางภาคมาตรฐาน',
          level: 'กลางภาค',
          questions: [
            {
              id: 'ec-q6',
              q: 'I wish I _____ taller so I could play on the basketball team.',
              choices: ['am', 'were', 'had been', 'will be'],
              answer: 1,
              explain: 'ปรารถนาตรงข้ามความจริงปัจจุบัน ใช้ wish + were',
            },
            {
              id: 'ec-q7',
              q: 'She wishes she _____ that expensive phone last week.',
              choices: ['didn\'t buy', 'wouldn\'t buy', 'hadn\'t bought', 'hasn\'t bought'],
              answer: 2,
              explain: 'เสียดายเหตุการณ์ในอดีต (last week) ใช้ wish + Past Perfect (hadn\'t bought)',
            },
            {
              id: 'ec-q8',
              q: '_____ I known about the traffic jam, I would have taken the BTS.',
              choices: ['If', 'Were', 'Had', 'Should'],
              answer: 2,
              explain: 'Type 3 Inversion: Had + S + V.3 (แทน If I had known)',
            },
            {
              id: 'ec-q9',
              q: '_____ you need any further assistance, please contact the front desk.',
              choices: ['Should', 'Were', 'Had', 'Would'],
              answer: 0,
              explain: 'Type 1 Inversion: Should + S + V.1 (แทน If you should need...)',
            },
            {
              id: 'ec-q10',
              q: '_____ I you, I would accept the scholarship immediately.',
              choices: ['Was', 'Were', 'Am', 'Had'],
              answer: 1,
              explain: 'Type 2 Inversion: Were + S + ... (แทน If I were you)',
            },
          ],
        },
        {
          id: 'set-3',
          title: 'ชุดที่ 3: โจทย์ประยุกต์ Mixed Conditional & Inversion',
          level: 'เข้มข้น',
          questions: [
            {
              id: 'ec-q11',
              q: 'If Tom had saved more money last year, he _____ able to buy a new laptop now.',
              choices: ['will be', 'would be', 'would have been', 'is'],
              answer: 1,
              explain: 'Mixed Conditional (อดีตส่งผลปัจจุบัน มีคำว่า now): If + had V.3, S + would + V.1 → would be',
            },
            {
              id: 'ec-q12',
              q: 'If only it _____ raining! We have been stuck inside all afternoon.',
              choices: ['stops', 'will stop', 'would stop', 'had stopped'],
              answer: 2,
              explain: 'If only / Wish + would + V.1 ใช้แสดงความรำคาญและอยากให้เหตุการณ์เปลี่ยนแปลง',
            },
            {
              id: 'ec-q13',
              q: 'Had it not been for your help, we _____ lost in the forest.',
              choices: ['would get', 'will get', 'would have gotten', 'got'],
              answer: 2,
              explain: 'Had it not been for = ถ้าไม่ได้รับ (Type 3) คู่กับ would have + V.3 → would have gotten',
            },
            {
              id: 'ec-q14',
              q: 'Were she _____ the truth, she would be shocked.',
              choices: ['discover', 'to discover', 'discovered', 'discovering'],
              answer: 1,
              explain: 'Type 2 Inversion กับกริยาแท้ต้องใช้โครงสร้าง Were + S + to V.1 → to discover',
            },
            {
              id: 'ec-q15',
              q: '"I didn\'t set an alarm, so I missed the morning class." Which sentence has the closest meaning?',
              choices: [
                'If I set an alarm, I wouldn\'t miss the class.',
                'If I had set an alarm, I wouldn\'t have missed the morning class.',
                'Unless I had set an alarm, I would have missed the class.',
                'I wish I set an alarm this morning.',
              ],
              answer: 1,
              explain: 'เหตุการณ์เกิดในอดีต (didn\'t set / missed) สมมติตรงข้ามอดีตต้องใช้ Type 3: If I had set..., I wouldn\'t have missed...',
            },
          ],
        },
      ],
    },
  ],
};
