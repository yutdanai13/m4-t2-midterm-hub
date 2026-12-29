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
      subtitle: 'กลุ่ม Present & กริยาห้ามเติม -ing • กลุ่ม Past • Future & ห้าม will หลังคำเชื่อม • ทริคจับจุดผิด',
      examWeight: 'ออกสอบบ่อยมาก',
      readMinutes: 24,
      labId: 'eng-tense',
      lessons: [
        {
          id: 'et-1',
          title: '1. Present Group ทั้ง 4 รูป และ Stative Verbs ที่ห้ามเติม -ing',
          body: [
            'จำง่ายๆ นะ กลุ่ม Present มี 4 รูปไว้เล่าเรื่อง "ตอนนี้" แต่คนละอารมณ์กันเลย ทั้งกิจวัตรกับสิ่งที่กำลังทำอยู่! เริ่มจาก Present Simple (S + V.1 s/es) เอาไว้เล่าเรื่องจริงทั่วไป กิจวัตร ตารางเวลา หรือความจริงทางวิทย์ ส่วน Present Continuous (S + is/am/are + V.ing) ใช้ตอนกำลังทำอยู่ตรงนี้ ทำแค่ชั่วคราว หรือเป็นแผนที่นัดไว้เป๊ะแล้วในอนาคตอันใกล้',
            'ให้มอง Present Perfect เหมือน "สายใย" ที่โยงเหตุการณ์จากอดีตลากยาวมาถึงตอนนี้ (S + have/has + V.3)! พูดง่ายๆ คือใช้ได้ 3 แบบ: เริ่มในอดีตแล้วตอนนี้ก็ยังทำอยู่ (since/for), เพิ่งทำเสร็จหมาดๆ แล้วผลยังเห็นอยู่ (just/already/yet), หรือเล่าประสบการณ์ชีวิตที่ไม่ได้บอกวันเวลาเป๊ะ (ever/never/twice/so far)',
            'ส่วน Present Perfect Continuous เน้นบอกว่า "ทำต่อเนื่องมานานแค่ไหนแล้ว" จนตอนนี้ยังไม่หยุดหรือเพิ่งหยุดหมาดๆ! โดยโครงสร้างคือ (S + have/has + been + V.ing) เช่น ดูเหนื่อยมากหรือมือเปื้อนสีเพราะเพิ่งทำมาสดๆ ร้อนๆ ทริคดูข้อสอบไวๆ คือมักเจอคำว่า all morning, all day, for hours, how long',
            'ระวังข้อสอบหลอกตรงนี้นะ! "Stative Verbs" หรือกริยาบอกความรู้สึกและความเป็นเจ้าของ ห้ามจับเติม -ing เด็ดขาด! เช่น know, believe, understand, love, hate, own, belong, seem, consist of ให้ถอยมาใช้รูป Simple หรือ Perfect แทน ยกเว้นเวลาความหมายมันเปลี่ยนไปเป็นกริยาที่ลงมือทำจริง (เช่น have = กิน, think = กำลังครุ่นคิด, see = นัดพบ)',
          ],
          keyTerms: [
            { term: 'Stative Verbs', def: 'กริยาบอกสภาพ ความคิด ความรู้สึก หรือความเป็นเจ้าของ (know, love, own, belong, seem) ปกติไม่จับเติม -ing' },
            { term: 'Action / Dynamic Verbs', def: 'กริยาที่เห็นคนลงมือทำชัดเจน มีจุดเริ่ม-จบ (run, cook, study, repair) ใช้ได้ทั้ง Simple และ Continuous' },
            { term: 'Present Perfect vs Perf. Cont.', def: 'Perfect เน้นผลลัพธ์หรือจำนวนครั้ง (I have read 3 books) ส่วน Perf. Cont. เน้นว่าทำยาวต่อเนื่อง (I have been reading for 2 hours)' },
          ],
          keyBoxes: [
            {
              label: 'สูตรกลุ่ม Present ทั้ง 4 และโครงสร้างคู่ since',
              formula: 'Present Simple:      S + V.1 (s/es)                → always, usually, every day\nPresent Continuous:  S + is/am/are + V.ing         → now, right now, at the moment\nPresent Perfect:     S + have/has + V.3            → since, for, already, yet, so far, ever\nPresent Perf. Cont.: S + have/has + been + V.ing   → for 2 hours, all morning, lately\nสูตรคู่ since:        S + have/has + V.3 (หรือ been V.ing) + since + S + V.2',
              note: 'จำง่ายๆ นะ หลัง since ถ้าตามด้วยประโยค ต้องเป็น Past Simple (V.2) เสมอ เช่น She has worked here since she graduated.',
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
              'เช็กก่อนเลยว่ากริยาเป็น Stative Verb ไหม (เช่น know, belong, understand) ถ้าใช่ให้ตัดช้อยส์ -ing ทิ้งทันที',
              'สแกนคำบอกเวลา: กิจวัตร/ความจริง → V.1 | กำลังทำตอนนี้ → is/am/are V.ing | สายใยอดีตถึงตอนนี้ (since/for/yet/so far) → have/has V.3',
              'ถ้าต้องเลือก Perf. กับ Perf. Cont. ให้ดูว่าโจทย์เน้น "กี่ครั้ง/ผลสำเร็จ" (Perfect) หรือเน้น "ทำยาวไม่หยุด/all day" (Perf. Cont.)',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'My sister _____ (work) at this hospital since she _____ (graduate) in 2022.',
              steps: [
                'หน้า since คือเรื่องที่เริ่มในอดีตแล้วทำต่อมาถึงตอนนี้ → ใช้ Present Perfect เลย: has worked',
                'หลัง since เป็นจุดเริ่มในอดีตที่ระบุปีชัด (in 2022) → ใช้ Past Simple (V.2) เสมอ: graduated',
              ],
              answer: 'has worked / graduated',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'I _____ (know) my best friend for ten years, and right now we _____ (have) dinner together.',
              steps: [
                'ช่องแรกเจอ for ten years ก็จริง แต่ know เป็น Stative Verb ห้ามเขียน have been knowing → ถอยมาใช้ have known',
                'ช่องสองมี right now แล้ว have dinner แปลว่า "กินข้าวเย็น" (ลงมือทำจริง) → เติม -ing ได้เลย: are having',
              ],
              answer: 'have known / are having',
            },
          ],
          pitfall: 'ระวังข้อสอบหลอกตรงนี้นะ! ห้ามเอา Present Perfect ไปจับคู่กับเวลาอดีตที่จบไปแล้วเด็ดขาด เช่น "I have seen him yesterday" ผิดนะ ต้องเป็น "I saw him yesterday" และห้ามเผลอเขียน "I am knowing him" หรือ "I have been knowing him" ด้วย!',
        },
        {
          id: 'et-2',
          title: '2. Past Group ทั้ง 4 รูป และการจับคู่เหตุการณ์ซ้อนในอดีต',
          body: [
            'จำง่ายๆ นะ กลุ่ม Past ไว้เล่าเรื่องที่จบสนิทในอดีต ไม่โยงมาหาปัจจุบันเลย เริ่มจาก Past Simple (V.2) ล้วนๆ! โดยพอเห็นคำบอกเวลาอดีตชัดๆ อย่าง yesterday, last week, two days ago, in 2018 หรือเล่าเหตุการณ์เรียงต่อกันเป็นฉากๆ (She entered, sat down, and opened her book) ก็ตอบ V.2 ได้ทันที',
            'ให้มอง Past Continuous เหมือนฉากกำลังดูหนังอยู่ แล้ว Past Simple เข้ามาแทรกเหมือนจังหวะโดนขัดกลางคัน! รูป S + was/were + V.ing ใช้ตอนกำลังทำอยู่ ณ เวลานั้นในอดีต (at 8 p.m. last night) หรือโดนเหตุการณ์สั้นๆ (V.2) เข้ามาขัดจังหวะ (Interrupted Action) และถ้าต่างคนต่างทำพร้อมกันในอดีต ก็ใช้ was/were V.ing คู่กันสองฝั่งเชื่อมด้วย while ไปเลย',
            'ทีนี้พอมีอดีตซ้อนกัน 2 เรื่อง "เรื่องไหนเกิดก่อน" ให้ใช้ had + V.3 และเรื่องเกิดทีหลังใช้ V.2 เสมอ! โดยคำเชื่อมที่เจอบ่อยคือ before, after, by the time, when, until และจำแพทเทิร์นสลับรูปเอาไว้เน้นว่า "เพิ่งทำเสร็จปุ๊บ อีกเรื่องเกิดปั๊บ" อย่าง Hardly had S + V.3 when S + V.2 กับ No sooner had S + V.3 than S + V.2',
            'ส่วน Past Perfect Continuous ก็คล้ายตัวเมื่อกี้เลย แค่เน้นย้ำว่า "ทำต่อเนื่องมานาน" ก่อนอีกเรื่องจะเกิดในอดีต! โครงสร้างคือ S + had + been + V.ing ลองนึกภาพประโยคนี้ He was exhausted because he had been running for an hour before he reached the camp. คือวิ่งติดต่อกันเป็นชั่วโมงก่อนจะถึงค่ายเลยหมดแรงนั่นเอง',
          ],
          keyTerms: [
            { term: 'Interrupted Action', def: 'กำลังทำอะไรอยู่ดีๆ (was/were + V.ing) แล้วมีเหตุการณ์สั้นเข้ามาแทรก (V.2) มักเชื่อมด้วย while / when / as' },
            { term: 'Parallel Past Actions', def: 'สองเรื่องที่กำลังทำไปพร้อมๆ กันในอดีต ให้ใช้ Past Continuous ทั้งสองฝั่งเชื่อมด้วย while' },
            { term: 'Past-in-the-Past', def: 'อดีตที่เกิดและจบก่อนอีกอดีตหนึ่ง เรื่องเกิดก่อนใช้ had + V.3 เรื่องเกิดทีหลังใช้ V.2' },
          ],
          keyBoxes: [
            {
              label: 'สูตรจับคู่อดีต 4 คู่ทองคำที่ออกสอบบ่อยสุด',
              formula: '1) กำลังทำ + แทรก:    While S + was/were V.ing, S + V.2  (หรือ When S + V.2, S + was/were V.ing)\n2) ทำพร้อมกัน:         While S + was/were V.ing, S + was/were V.ing\n3) เกิดก่อน + หลัง:    After S + had V.3, S + V.2  |  Before / By the time S + V.2, S + had V.3\n4) Inversion อดีต:     Hardly / Scarcely + had + S + V.3 + when + S + V.2\n                       No sooner + had + S + V.3 + than + S + V.2',
              note: 'ท่องสั้นๆ แค่นี้เอาอยู่: "เกิดก่อน had V.3 • กำลังทำ was/were V.ing • เข้ามาแทรกหรือเกิดทีหลัง V.2"',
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
                'หลัง While เป็นฉากที่กำลังนั่งอ่านหนังสือเพลินๆ → ใช้ Past Continuous: was studying',
                'เสียงโทรศัพท์ดังแทรกเข้ามาแบบปุบปับ (suddenly) → ใช้ Past Simple: rang',
              ],
              answer: 'was studying / rang',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'By the time we _____ (arrive) at the station, the last train _____ (already / leave).',
              steps: [
                'หลัง By the time เป็นเรื่องที่เกิดทีหลังในอดีต → ใช้ Past Simple: arrived',
                'รถไฟออกไปแล้วก่อนที่เราจะไปถึงซะอีก → เกิดก่อนต้องใช้ Past Perfect: had already left',
              ],
              answer: 'arrived / had already left',
            },
          ],
          pitfall: 'ระวังข้อสอบหลอกตรงคำว่า By the time นะ! ถ้าตามด้วย V.2 (อดีต) อีกฝั่งต้องเป็น Past Perfect (had + V.3) แต่ถ้าตามด้วย V.1 (ปัจจุบัน) อีกฝั่งต้องเปลี่ยนเป็น Future Perfect (will have + V.3) และจำคู่ให้เป๊ะ: Hardly คู่ when ส่วน than ใช้คู่กับ No sooner เท่านั้น!',
        },
        {
          id: 'et-3',
          title: '3. Future Group และกฎเหล็กของ Time Clause (ห้ามใช้ will)',
          body: [
            'พูดเรื่องอนาคตไม่ได้มีแค่ will นะ! "คิดปุ๊บพูดปั๊บ" ใช้ will ส่วน "วางแผนไว้แล้วหรือเห็นหลักฐานชัด" ใช้ be going to! ตัวอย่าง will + V.1 เอาไว้ใช้ตอนตัดสินใจเดี๋ยวนั้น (Spontaneous Decision) รับปาก/เสนอช่วย (I will help you) หรือเดาเอง (I think, probably, perhaps) ส่วน be going to + V.1 ใช้กับแผนที่ตั้งใจไว้แล้ว (Prior Plan) หรือเห็นเมฆดำลอยมาจะๆ เช่น Look at those dark clouds! It is going to rain.',
            'ทีนี้มีอีก 2 รูปที่เนียนมาก: แผนส่วนตัวที่จองคิวแน่นอนแล้วใช้ Present Continuous และตารางเวลาทางการใช้ Present Simple! โดยพูดง่ายๆ คือถ้าเรานัดวันเวลาตั๋วพร้อมแล้วก็ใช้ is/am/are + V.ing (I am flying to Tokyo tomorrow night) แต่ถ้าเป็นตารางรถไฟ เครื่องบิน หนัง หรือโรงเรียน ใช้ V.1 เลย (The train leaves at 7:30 a.m. tomorrow)',
            'แยกคู่นี้ให้ขาดเลยนะ: Future Continuous คือ "กำลังทำตอนนั้น" แต่ Future Perfect คือ "จะเสร็จทันก่อนเวลานั้น"! โดย Future Continuous (S + will + be + V.ing) มักมาคู่เวลาเจาะจง เช่น At 10 a.m. tomorrow, I will be taking my English exam. ส่วน Future Perfect (S + will + have + V.3) มักเจอคำว่า by + เวลาอนาคต (by next month, by 2030) หรือ by the time + Present Simple',
            'กฎเหล็กที่ข้อสอบดักทุกปีคือ "หลังคำเชื่อมเวลาอนาคต (Time Clause) ห้ามใส่ will/would เด็ดขาด!" ให้ใช้ V.1 แทน โดยจดแก๊งคำเชื่อมกลุ่มนี้ไว้เลย: when, while, before, after, as soon as, until/till, once, by the time เจอเมื่อไหร่ให้ใช้ Present Simple (V.1) หรือ Present Perfect (have/has V.3) แทนทันที',
          ],
          keyTerms: [
            { term: 'will vs be going to', def: 'will = คิดปุ๊บตอบปั๊บ/สัญญา/เดาเอง | be going to = วางแผนไว้ก่อนแล้ว หรือเห็นหลักฐานจะๆ ตรงหน้า' },
            { term: 'Future Perfect', def: 'S + will have + V.3 บอกว่าเรื่องนั้นจะทำเสร็จเรียบร้อยก่อนถึงเวลาที่ตั้งไว้ในอนาคต (by + เวลาอนาคต)' },
            { term: 'Time Clause Rule', def: 'ท่อนคำเชื่อมเวลาอนาคต (when, as soon as, until, before, after) ห้ามใส่ will ให้ถอยมาใช้ Present Simple แทน' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Future Group และ Time Clause ห้ามใส่ will',
              formula: 'Future Simple:     S + will + V.1  |  S + is/am/are + going to + V.1\nFuture Continuous: S + will + be + V.ing       (at this time tomorrow, at 9 a.m. next Monday)\nFuture Perfect:    S + will + have + V.3       (by next year, by 5 p.m., by the time + V.1)\nกฎ Time Clause:    Main Clause (will + V.1) + when / as soon as / until / before + S + V.1 (ห้าม will!)',
              note: 'ดูตัวอย่างจำขึ้นใจ: I will text you as soon as I arrive. (ถ้าเขียน as soon as I will arrive คือโดนดักเต็มๆ!)',
            },
          ],
          stepGuide: {
            title: 'ขั้นตอนเช็กโจทย์ Future Tense ให้เป๊ะ 100%',
            steps: [
              'เช็กก่อนเลยว่าช่องว่างอยู่หลังคำเชื่อมเวลา (when, as soon as, until, before, after, by the time) ไหม → ถ้าใช่ ตัดช้อยส์ที่มี will ทิ้งแล้วใช้ V.1',
              'เห็นคำว่า by + เวลาอนาคต (by next Friday, by 2030) → เลือก Future Perfect (will have + V.3) ได้เลย',
              'เห็นระบุเวลาเป๊ะๆ ในอนาคต (at 8 p.m. tomorrow, this time next week) → เลือก Future Continuous (will be + V.ing)',
              'ถ้าเป็น Future Simple ธรรมดา ให้แยกว่ามีแผน/หลักฐานตรงหน้าไหม (be going to) หรือคิดเดี๋ยวนั้น/สัญญา/I think (will)',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'I will call you as soon as the plane _____ (land) at Suvarnabhumi Airport.',
              steps: [
                'ฝั่งหน้าใช้ Future Simple (will call) แปลว่ากำลังคุยถึงอนาคตอยู่',
                'ช่องว่างอยู่หลัง as soon as (Time Clause) ห้ามใส่ will เลย! ใช้ Present Simple กับประธานเอกพจน์ the plane → lands',
              ],
              answer: 'lands',
            },
            {
              level: 'ประยุกต์',
              question: 'By the time you _____ (return) next week, we _____ (finish) painting the classroom.',
              steps: [
                'By the time + เวลาอนาคต (next week) → ในท่อน Time Clause ใช้ Present Simple เลย: return',
                'ทาสีห้องจะเสร็จก่อนคุณกลับมา → เกิดเสร็จก่อนเวลาอนาคตใช้ Future Perfect: will have finished',
              ],
              answer: 'return / will have finished',
            },
          ],
          pitfall: 'ระวังข้อสอบหลอกตรงนี้นะ! โจทย์ชอบแกล้งใส่ "as soon as I will arrive" หรือ "until she will come back" จำไว้เลยว่าหลังคำเชื่อมเวลาอนาคตห้ามมี will เด็ดขาด! แล้วก็อย่าสับสน "at 5 p.m. tomorrow" (กำลังทำ: will be V.ing) กับ "by 5 p.m. tomorrow" (เสร็จทันก่อน: will have V.3)',
        },
        {
          id: 'et-4',
          title: '4. เทคนิคจับ Time Markers, โครงสร้างพิเศษ & Error Identification',
          body: [
            'ทริคทำโจทย์เติมคำกับ Error ID ให้ไวคือ "ไล่วงคำบอกเวลา (Time Markers)" ก่อนเลย เห็นปุ๊บจะตัดช้อยส์ผิดทิ้งได้ในไม่กี่วิ! เพราะข้อสอบกลางภาค ม.4 ชอบซ่อนคำใบ้เวลาและแพทเทิร์นพิเศษไว้ในประโยค แค่เราสแกนเจอคำสำคัญก็เก็บแต้มได้ชัวร์แล้ว',
            'คู่หูสุดฮิตที่ต้องจำแม่นคือ since กับ for และคู่ have been to กับ have gone to เพราะความหมายคนละเรื่อง! โดย since + จุดเริ่มต้น (since 2020, since Monday, since I was young) ส่วน for + ระยะเวลารวม (for 3 hours, for two weeks, for a long time) และ have/has been to = เคยไปและกลับมาแล้ว แต่ have/has gone to = ไปแล้วตอนนี้ยังอยู่ที่นั่นยังไม่กลับ!',
            'เจอคำบอกลำดับครั้งหรือขั้นสุดเมื่อไหร่ จำสูตรไว้เลยว่าต้องใช้ "Present Perfect" เสมอ ไม่มีข้อยกเว้น! เช่น แพทเทิร์น This is the first/second time + S + have/has + V.3 และ This is the + Superlative (best/most exciting) + N + (that) + S + have/has ever + V.3 เช่น This is the most interesting book I have ever read.',
            'เวลาทำข้อสอบ Error ID อย่าอ่านผ่านๆ ให้ไล่สแกนตามเช็กลิสต์ 4 จุดนี้ทีละขั้น จะเจอตัวหลอกแบบไม่พลาดเลย! (1) เช็กว่า Tense เข้ากันทั้งประโยคไหม (Sequence of Tenses: อดีตไปกับอดีต ปัจจุบันไปกับปัจจุบัน/อนาคต) (2) เช็กประธานกับกริยาให้ตรงพจน์ (Subject-Verb Agreement: has/have, was/were, V.1 เติม s) (3) เช็ก V.3 ผิดรูปหรือเปล่า (swum, chosen, written, driven, broken) และ (4) เช็กกฎ Stative Verb / Time Clause / Inversion',
          ],
          keyTerms: [
            { term: 'have been to vs have gone to', def: 'have been to = เคยไปมาแล้วและกลับแล้ว | have gone to = ไปแล้วยังอยู่ที่นั่น ไม่ได้อยู่ตรงนี้' },
            { term: 'Sequence of Tenses', def: 'กริยาในประโยคเดียวกันต้องไปในเวลาเดียวกัน เช่น ฝั่งหลักเป็นอดีต อีกท่อนก็มักต้องผันเป็นกลุ่มอดีตด้วย' },
            { term: 'Superlative + Present Perfect', def: 'เจอ This is the best/first time + S + have/has (ever) + V.3 เมื่อไหร่ ให้ล็อก Present Perfect เลย' },
          ],
          keyBoxes: [
            {
              label: '4 โครงสร้างพิเศษที่ออกสอบ Error & Grammar บ่อยมาก',
              formula: '1) This is the first/second time + S + have/has + V.3\n2) This is the + superlative + N + S + have/has + ever + V.3\n3) It has been + ระยะเวลา + since + S + V.2\n4) S + have/has been to (เคยไป/กลับแล้ว)  ≠  S + have/has gone to (ไปยังอยู่)',
              note: 'ระวังประโยค "I have gone to Japan twice." นะ มันแปลว่าฉันยังอยู่ญี่ปุ่นเลยผิดความหมาย ต้องเป็น "I have been to Japan twice."!',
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
              'วงคำบอกเวลา (Time Marker) กับคำเชื่อม (since, while, before, by the time, as soon as) ทุกตัวในโจทย์ก่อนเลย',
              'เช็กประธานกับกริยาช่วยว่าเข้าคู่ไหม (เอกพจน์ใช้ has/was/V.s พหูพจน์ใช้ have/were/V.1)',
              'เช็กว่ากาลเวลาไม่ตีกัน (ห้ามเอา Present Perfect ชน yesterday/ago และห้ามแอบใส่ will หลังคำเชื่อมเวลา)',
              'เช็กกริยา 3 ช่อง (Irregular Verbs) ให้ชัวร์ เช่น begin-began-begun, ring-rang-rung, write-wrote-written, choose-chose-chosen',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'My aunt _____ to South Korea three times, and she went to Busan last winter.',
              steps: [
                'ท่อนแรกเล่าประสบการณ์ว่า "เคยไปมาแล้ว 3 ครั้ง" และตอนนี้กลับมาแล้ว → ใช้ have/has been to',
                'ประธาน My aunt มีคนเดียว (เอกพจน์) → ตอบ has been (ห้ามตอบ has gone เพราะไม่ได้ค้างอยู่ที่เกาหลี)',
              ],
              answer: 'has been',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'หาจุดผิด (Error ID): "Hardly (A) we had arrived at the hall (B) when the principal (C) began (D) his speech."',
              steps: [
                'สังเกตคำหน้าสุด Hardly ซึ่งเป็นคำเชิงปฏิเสธ พอวางขึ้นต้นประโยคต้องสลับเอา had มาไว้หน้าประธาน (Inversion)',
                'สูตรที่ถูกเป๊ะคือ Hardly + had + S + V.3 + when + S + V.2',
                'ตรง (A) เขียน "we had arrived" ยังไม่ได้สลับรูปเลย → แก้เป็น "had we arrived" ได้แต้มชัวร์',
              ],
              answer: 'จุดผิดคือ (A) ต้องแก้จาก "we had arrived" เป็น "had we arrived"',
            },
          ],
          pitfall: 'ระวังข้อสอบหลอกตรงกลุ่มคำ "lately / recently / so far / up to now / over the past few years" นะ! ทั้งหมดนี้ชี้ไปที่ Present Perfect เสมอ อย่าเผลอเห็นคำว่า "past" ใน "over the past 5 years" แล้วพุ่งไปตอบ Past Simple เพราะมันแปลว่า "ตลอด 5 ปีที่ผ่านมาจนถึงตอนนี้"!',
        },
      ],
      summary: {
        overview: [
          {
            heading: '1. กลุ่ม Present และ Stative Verbs',
            bullets: [
              'Present Simple (V.1 s/es): กิจวัตร ความจริงทั่วไป ตารางเวลาทางการ',
              'Present Continuous (is/am/are V.ing): กำลังทำตรงนี้ หรือนัดไว้ชัวร์แล้วในอนาคตใกล้',
              'Present Perfect (have/has V.3): สายใยอดีตโยงมาถึงตอนนี้ (since, for, so far, already, yet, ever, never)',
              'Present Perfect Continuous (have/has been V.ing): เน้นว่าทำยาวต่อเนื่องมานาน (all day, for hours)',
              'Stative Verbs (know, love, own, belong, understand, seem) ห้ามจับเติม -ing ยกเว้นเปลี่ยนความหมายเป็นลงมือทำจริง',
            ],
          },
          {
            heading: '2. กลุ่ม Past และการจับคู่อดีต 2 เหตุการณ์',
            bullets: [
              'Past Simple (V.2): อดีตจบสนิท เห็นคำบอกเวลาอดีตชัด (yesterday, last..., ...ago, in 2020)',
              'กำลังทำอยู่แล้วโดนขัดจังหวะ: While S + was/were V.ing, S + V.2',
              'ทำพร้อมกัน 2 เรื่องในอดีต: While S + was/were V.ing, S + was/were V.ing',
              'เกิดก่อนใช้ had V.3 • เกิดทีหลังใช้ V.2 (คู่คำเชื่อม after/before/by the time)',
              'Inversion อดีต: Hardly/Scarcely had S + V.3 when S + V.2 | No sooner had S + V.3 than S + V.2',
            ],
          },
          {
            heading: '3. กลุ่ม Future และกฎเหล็ก Time Clause',
            bullets: [
              'will + V.1 = คิดปุ๊บพูดปั๊บ/สัญญา/เดาเอง | be going to + V.1 = วางแผนไว้แล้ว/เห็นหลักฐานชัด',
              'Future Continuous (will be V.ing) = กำลังทำอยู่ตอนนั้นในอนาคต (at 9 a.m. tomorrow)',
              'Future Perfect (will have V.3) = ทำเสร็จทันก่อนเวลานั้น (by next week, by 2030, by the time + V.1)',
              'กฎเหล็ก Time Clause: หลัง when, while, as soon as, until, before, after ห้ามใส่ will เด็ดขาด ใช้ V.1 แทน!',
            ],
          },
          {
            heading: '4. สำนวนและจุดเน้นออกสอบบ่อย',
            bullets: [
              'since + จุดเริ่ม (since 2021, since S + V.2) | for + นานแค่ไหน (for 3 years)',
              'have been to = เคยไปแล้วกลับแล้ว | have gone to = ไปแล้วยังไม่กลับ',
              'This is the first time / This is the best... + S + have/has (ever) + V.3',
              'over the past / in the last + ช่วงเวลา = ไล่มาจนถึงตอนนี้ → ตอบ Present Perfect เลย!',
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
          'เอา Present Perfect ไปจับคู่กับเวลาอดีตจบไปแล้ว เช่น "I have visited him yesterday" (ผิดนะ! ต้องใช้ visited)',
          'ใช้ since กับช่วงเวลา (ผิด! since + จุดเริ่ม เช่น 2020/V.2, ส่วน for + นานแค่ไหน เช่น 3 years)',
          'เผลอใส่ will หลัง when / as soon as / until / before / after (ผิด! ถอด will ออกเหลือ V.1 ทันที)',
          'จับ Stative Verbs ไปเติม -ing เช่น "I am knowing" หรือ "I have been knowing" (ผิด! ต้อง know / have known)',
          'สลับ have been to (กลับแล้ว) กับ have gone to (ยังอยู่) และลืมสลับ had ไว้หน้าประธานใน Hardly had S + V.3 when...',
        ],
        cheatSheet: [
          {
            tag: 'คู่หู Tense',
            title: '4 สูตรคู่ประโยคออกสอบทุกปี',
            formula: '1) S + have/has V.3  +  since  +  S + V.2\n2) While S + was/were V.ing,  S + V.2\n3) By the time S + V.2,  S + had V.3\n4) By the time S + V.1,  S + will have V.3',
            trick: 'เกิดก่อน had V.3 • กำลังทำ was/were V.ing • โดนแทรก/มาทีหลัง V.2',
          },
          {
            tag: 'Since vs For',
            title: 'แยก since กับ for และ been/gone',
            formula: 'since + จุดเริ่มต้น (since 2021, since Monday, since V.2)\nfor + ช่วงเวลา (for 3 hours, for two weeks)\nhave been to = เคยไป (กลับแล้ว)\nhave gone to = ไปแล้ว (ยังอยู่ที่นั่น)',
            trick: 'since = ตั้งแต่เมื่อไร • for = นานแค่ไหน • been = กลับแล้วนะ',
          },
          {
            tag: 'Time Clause',
            title: 'กฎเหล็กอนาคตห้ามใส่ will',
            formula: 'Main (will + V.1) + when / as soon as / until / before / after + S + V.1\nเช่น I will call you as soon as I arrive. (ห้าม will arrive!)',
            trick: 'เจอคำเชื่อมเวลาอนาคตเมื่อไหร่ → ถอด will ทิ้ง เหลือ V.1 เลย!',
          },
          {
            tag: 'Stative Verbs',
            title: 'กริยาบอกสภาพห้ามเติม -ing',
            formula: 'ความคิด/ความรู้สึก: know, believe, understand, remember, love, hate\nความเป็นเจ้าของ/สภาพ: own, belong, seem, consist of, contain',
            trick: 'ท่องสั้นๆ "รู้สึก-นึกคิด-เป็นเจ้าของ" ห้ามจับเติม -ing!',
          },
          {
            tag: 'Inversion อดีต',
            title: 'สูตร Hardly & No sooner',
            formula: 'Hardly / Scarcely + had + S + V.3 + when + S + V.2\nNo sooner + had + S + V.3 + than + S + V.2',
            trick: 'Hardly คู่ when • No sooner คู่ than • อย่าลืมเด้ง had มาหน้า S!',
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
      subtitle: 'สลับกรรมเป็นพระเอกทุก Tense • Modal & ข่าว • Causative & be made to • กริยาห้าม Passive & -ed/-ing',
      examWeight: 'ออกสอบบ่อยมาก',
      readMinutes: 23,
      labId: 'eng-passive',
      lessons: [
        {
          id: 'ep-1',
          title: '1. โครงสร้าง Passive Voice ครบทุก Tense และการเปลี่ยน Active → Passive',
          body: [
            'ให้มอง Passive Voice เหมือนการ "สลับคนโดนกระทำขึ้นเป็นพระเอกหน้าประโยค" แทนคนทำ! แกนกลางคือ be + V.3 โดยเราจะใช้ตอนอยากเน้นผลลัพธ์มากกว่าคนทำ หรือไม่รู้ว่าใครทำ และผัน Verb to be ให้ตรง Tense เดิมกับพจน์ของประธานตัวใหม่ แล้วตามด้วย V.3 เสมอ',
            'เวลาเปลี่ยน Active เป็น Passive ทำตาม 4 ขั้นนี้ได้เลย สนุกและไม่มีหลงทางแน่ แถมระวังรูปกรรมหลัง by ด้วยนะ! (1) ย้ายกรรม (Object) ขึ้นมาเป็นประธานหน้าประโยค (2) คง Tense เดิมไว้แล้วผัน Verb to be ให้ตรงทั้ง Tense และเอกพจน์/พหูพจน์ของประธานใหม่ (3) เปลี่ยนกริยาตัวเดิมเป็น V.3 (4) ปิดท้ายด้วย by + ผู้กระทำ (ถ้าเป็นคนทั่วไปที่ไม่เจาะจงอย่าง by someone, by people, by them ละทิ้งได้เลย และห้ามเขียน by they เด็ดขาดนะ เพราะหลัง by ต้องเป็นรูปกรรมคือ by them!)',
            'ทีนี้ถ้ากริยามีกรรม 2 ตัว (คน + ของ) อย่าง give, send, offer, show, tell, lend เราเลือกชูใครเป็นพระเอกก็ได้ 2 แบบ! แบบที่ 1 เอา "คน" ขึ้นหน้าประโยค (ฝรั่งนิยมกว่า) เช่น "They gave me a prize." → "I was given a prize." แบบที่ 2 เอา "สิ่งของ" ขึ้นหน้า แต่ต้องเติม to หรือ for หน้าคนด้วย เช่น "A prize was given to me."',
          ],
          keyTerms: [
            { term: 'Passive Core (be + V.3)', def: 'หัวใจของ Passive ทุก Tense คือเอา be มาผันตาม Tense เดิม แล้วล็อกท้ายด้วยกริยาช่อง 3 (V.3) เสมอ' },
            { term: 'Agent (by + ผู้กระทำ)', def: 'คนทำที่ย้ายไปไว้ท้ายประโยค ละทิ้งได้ถ้าเป็นคนทั่วไป (people, someone, they) และต้องใช้ by them ห้ามใช้ by they' },
            { term: 'Ditransitive Verbs', def: 'กริยาที่มีกรรม 2 ตัว (คน + ของ เช่น give, send, offer, tell) เลือกย้ายตัวไหนขึ้นเป็นพระเอกหน้าประโยคก็ได้' },
          ],
          keyBoxes: [
            {
              label: 'ตารางผัน Passive Voice ทุก Tense ที่ออกสอบ',
              formula: 'Present Simple:      is / am / are + V.3\nPast Simple:         was / were + V.3\nFuture Simple:       will + be + V.3\nPresent/Past Cont.:  is/am/are/was/were + being + V.3\nPresent/Past Perf.:  have/has/had + been + V.3\nFuture Perfect:      will + have + been + V.3',
              note: 'ท่อง 3 คำสั้นๆ พอ: Continuous มี "being" • Perfect มี "been" • Future/Modal ใช้ "be" รูปเดิมเป๊ะ!',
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
              'หากรรม (Object) หลังกริยาแล้วสลับขึ้นมาเป็นพระเอกหน้าประโยค (ดูด้วยนะว่าเอกพจน์หรือพหูพจน์)',
              'เช็ก Tense เดิมแล้วใส่ Verb to be ให้ตรงช่อง: Simple (is/are/was/were), Cont. (+being), Perfect (+been)',
              'แปลงกริยาแท้ตัวเดิมเป็น V.3 ให้แม่น (ระวังตัวเปลี่ยนรูปอย่าง write→written, build→built, send→sent)',
              'ถ้ามีกรรม 2 ตัวแล้วเลือกเอาสิ่งของขึ้นก่อน อย่าลืมเติม to (give/send/show) หรือ for (buy/make/cook) หน้าคน!',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เปลี่ยนเป็น Passive: "The technician is repairing my phone right now."',
              steps: [
                'กรรมคือ my phone (มีเครื่องเดียว = เอกพจน์) จับขึ้นมาเป็นพระเอกหน้าประโยค',
                'ประโยคเดิมเป็น Present Continuous (is repairing) → แปลงเป็น is being + V.3 → is being repaired',
              ],
              answer: 'My phone is being repaired (by the technician) right now.',
            },
            {
              level: 'ประยุกต์',
              question: 'เปลี่ยนประโยคที่มีกรรม 2 ตัวนี้เป็น Passive ทั้ง 2 แบบ: "The committee awarded Suda a scholarship."',
              steps: [
                'แบบที่ 1 (เอา "คน" ขึ้นก่อน): Suda (เอกพจน์) + Past Simple Passive (was awarded) + a scholarship',
                'แบบที่ 2 (เอา "ของ" ขึ้นก่อน): A scholarship + was awarded + to Suda (อย่าลืมเติม to หน้าคนนะ)',
              ],
              answer: '1) Suda was awarded a scholarship.  |  2) A scholarship was awarded to Suda.',
            },
          ],
          pitfall: 'ระวังข้อสอบหลอกตรงนี้นะ! (1) เปลี่ยนประธานใหม่แล้วอย่าลืมดูพจน์ เช่น "The chef prepares the meals." พอเอา "The meals" (พหูพจน์) ขึ้นหน้า ต้องใช้ "are prepared" ไม่ใช่ "is prepared" (2) อย่าเขียน "by they" เด็ดขาด ต้องใช้ "by them" เท่านั้น (3) แยก "is cleaned" (ถูกทำเป็นประจำ) กับ "is being cleaned" (กำลังถูกทำตอนนี้) ให้ขาด!',
        },
        {
          id: 'ep-2',
          title: '2. Modal Passive, Infinitive/Gerund Passive และ Impersonal Passive',
          body: [
            'พอ Passive มาเจอกับ Modal Verbs (can, could, may, might, must, should) จำแค่ "Modal + be + V.3" เท่านั้น! โดยรวมพวก ought to, will, would, have to ด้วย เช่น All assignments must be submitted by Friday. ส่วนถ้าเป็นเรื่องอดีต (เดาหรือเสียดายสิ่งที่ผ่านไปแล้ว) ใช้สูตร "Modal + have been + V.3" เช่น The window must have been broken last night.',
            'ส่วน Passive ในรูป Infinitive กับ Gerund ก็ออกสอบบ่อยนะ แค่จำว่ามี "to be + V.3" กับ "being + V.3" ตามตัวหน้า! โดย Passive Infinitive คือ "to be + V.3" (เช่น She hopes to be chosen for the team. / There is a lot of work to be done.) และ Passive Gerund คือ being + V.3 (เช่น I hate being lied to. / He avoided being seen by the teacher.)',
            'ให้มอง Impersonal Passive เหมือนพาดหัวข่าวแบบ "เค้าเล่ากันว่า..." กับกริยา say, believe, think, know, report, expect! เขียนได้ 2 แบบความหมายเหมือนกันเป๊ะ แบบแรกขึ้นด้วย It ง่ายสุด: "It is said/believed that + S + V..." เช่น It is believed that the temple was built 800 years ago.',
            'ส่วนแบบที่ 2 คือดึงประธานหลัง that ขึ้นมาเป็นพระเอกหน้าประโยคแทน แล้วเช็กว่าเรื่องเกิดตอนนี้หรืออดีต! โดยถ้าเรื่องหลัง that เป็นปัจจุบัน/อนาคต ใช้ "S + is/are said/believed + to V.1" แต่ถ้าเกิดไปแล้วในอดีต ใช้ "S + is/are said/believed + to have + V.3" เช่น The temple is believed to have been built 800 years ago.',
          ],
          keyTerms: [
            { term: 'Modal Passive', def: 'ปัจจุบัน/อนาคตใช้ Modal + be + V.3 ส่วนอดีตใช้ Modal + have been + V.3 (เช่น should have been finished)' },
            { term: 'Passive Infinitive / Gerund', def: 'อยาก/หวังถูกกระทำใช้ to be + V.3 (หลัง want/hope/need) ส่วนชอบ/เลี่ยงถูกกระทำใช้ being + V.3 (หลัง enjoy/hate/avoid/บุพบท)' },
            { term: 'Impersonal Passive', def: 'สไตล์รายงานข่าวหรือความเชื่อ: It is believed that... หรือดึงประธานขึ้นหน้าเป็น S is believed to V.1 / to have V.3' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Modal, Infinitive/Gerund และ Impersonal Passive',
              formula: 'Modal Passive:        can / must / should / will + be + V.3\nModal Past Passive:   must / should / might + have been + V.3\nInfinitive / Gerund:  want/hope + to be + V.3  |  hate/avoid/บุพบท + being + V.3\nImpersonal Passive:   It is said/believed that S + V...\n                   =  S + is/are said/believed + to V.1 (ปัจจุบัน) / to have V.3 (อดีต)',
              note: 'ทริคแถม: หลัง need เติม V.ing ก็แปลว่า "ต้องถูก..." ได้เหมือนกันนะ เช่น My shoes need cleaning = My shoes need to be cleaned.',
            },
          ],
          stepGuide: {
            title: 'วิธีแปลง Impersonal Passive จาก It is said that... เป็น S is said to...',
            steps: [
              'หยิบประธานที่อยู่หลัง that ย้ายมาวางหน้าสุด แล้วตามด้วย is/are + V.3 (said/believed/known/reported)',
              'เช็กเวลาของกริยาหลัง that: ถ้าเป็น Present/Future → ต่อด้วย "to + V.1" (หรือ "to be + V.3" ถ้าโดนกระทำ)',
              'ถ้ากริยาหลัง that เป็น Past/Present Perfect → ต่อด้วย "to have + V.3" (หรือ "to have been + V.3" ถ้าโดนกระทำ)',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เติมคำให้ถูกต้อง: All laboratory safety rules must _____ (follow) strictly, and nobody likes _____ (laugh) at.',
              steps: [
                'ช่องแรกตามหลัง must และกฎ "ต้องถูกทำตาม" → ใส่ be + V.3 ได้เลย: be followed',
                'ช่องสองตามหลัง likes และ "ไม่มีใครชอบโดนหัวเราะเยาะ" → ใช้ Passive Gerund: being laughed',
              ],
              answer: 'be followed / being laughed',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'แปลงเป็น Impersonal Passive แบบขึ้นต้นด้วยประธาน: "People believe that the ancient city was destroyed by a volcano."',
              steps: [
                'ดึง the ancient city มาเป็นพระเอกหน้าประโยค ตามด้วย is believed',
                'ดู "was destroyed" เป็นอดีตแถมโดนทำลาย (Passive) → ใช้ to have been + V.3: to have been destroyed',
              ],
              answer: 'The ancient city is believed to have been destroyed by a volcano.',
            },
          ],
          pitfall: 'ระวังข้อสอบหลอกตรงนี้นะ! หลัง Modal Verb (must, can, should, will) ห้ามแอบใส่ "is/are/been" เด็ดขาด ต้องใช้ "be" ตัวแม่รูปเดิมเท่านั้น (เช่น must be submitted ถ้าเห็น must been submitted หรือ must is submitted ตัดทิ้งได้เลย!)',
        },
        {
          id: 'ep-3',
          title: '3. Causative Form (have / get / make / let) และจุดหลอก Passive ของ make',
          body: [
            'พูดง่ายๆ คือ Causative Form ใช้ตอนเราไม่ได้ทำเอง แต่ "จ้าง ขอ บังคับ หรือปล่อย" ให้คนอื่นทำให้ แยกแค่ของกับคนก็จบ! โดยพอเข้าใจ 2 กลุ่มนี้ปุ๊บ ข้อสอบเรื่อง have / get / make / let จะกลายเป็นข้อแจกแต้มทันที',
            'กลุ่มแรกเน้น "สิ่งของ" ที่ส่งไปให้คนอื่นจัดการให้ ใช้สูตร "have / get + something + V.3" สลับใช้แทนกันได้เลย! เช่น I had my hair cut yesterday. (ไปให้ช่างตัดผมให้) หรือ We need to get the air conditioner checked. (ให้ช่างมาล้าง/เช็กแอร์) โดย get จะฟังดูสบายๆ เป็นกันเองกว่า have นิดหน่อย',
            'กลุ่มสองระบุตัว "คน" ที่เราสั่งหรือขอให้ทำ! ทริคดูไวๆ คือมีแค่ get ตัวเดียวในแก๊งนี้ที่ต้องใส่ to หน้ากริยา! ส่วน have (จ้าง/มอบหมาย), make (บังคับ), let (อนุญาต) ตามด้วย someone + V.1 ล้วนๆ (ไม่มี to!) แต่ get (เกลี้ยกล่อม/ขอให้ช่วย) ต้องใช้ get + someone + to + V.1 (มี to!)',
            'ระวังข้อสอบหลอกระดับบอสตรงนี้นะ! พอจับ "make + someone + V.1" แปลงเป็น Passive (be made) ต้องดึง to กลับมาเสมอ! โดยกลายเป็น "S + be made + to + V.1" ลองเทียบกันชัดๆ Active: The teacher made us stay late. → Passive: We were made to stay late.',
          ],
          keyTerms: [
            { term: 'Passive Causative', def: 'have / get + something + V.3 เอาไว้บอกว่าส่งสิ่งของหรือผม/เล็บไปให้คนอื่นจัดการให้' },
            { term: 'Active Causative (No to)', def: 'have / make / let + someone + V.1 (กริยาเพียวๆ) ห้ามเผลอเติม to เด็ดขาด!' },
            { term: 'get + someone + to V.1', def: 'ตัวเดียวในแก๊งหลักที่พอตามด้วย "คน" แล้วต้องงอก "to" ออกมา (เช่น I got my brother to fix it.)' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Causative 4 บรรทัด จบครบทั้งพื้นฐานและข้อหลอก!',
              formula: '1) have / get  +  สิ่งของ (something)  +  V.3         (เช่น had my car fixed)\n2) have / make / let  +  คน (someone)  +  V.1         (ไม่มี to! เช่น made him rewrite)\n3) get  +  คน (someone)  +  to + V.1                  (มี to! เช่น got him to clean)\n4) Passive ของ make:  S + be made + to + V.1          (เติม to กลับมา! เช่น were made to stay)',
              note: 'แถมไว้เลย: help + someone + (to) V.1 ใส่ to หรือไม่ใส่ก็ได้ | ส่วน let พอเป็น Passive จะเปลี่ยนเป็น be allowed to V.1',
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
              'เหล่ดูกริยาหลักว่าเป็น have, get, make หรือ let (เช็กด้วยว่าโดนผันเป็น Passive "be made" อยู่ไหม)',
              'ดูก้อนคำนามหลังกริยาว่าเป็น "สิ่งของ (โดนทำ)" หรือ "คน (เป็นคนลงมือทำ)"',
              'สิ่งของ → จิ้ม V.3 เลย! | คน → have/make/let ตอบ V.1 แต่ถ้าเจอ get หรือ be made ต้องเติม to V.1!',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เติมคำให้ถูกต้อง: (1) She had her watch _____ (repair).  (2) I got my friend _____ (drive) me home.',
              steps: [
                '(1) หลัง had เป็น her watch (สิ่งของที่เอาไปให้ช่างซ่อม) → สูตรของใช้ V.3: repaired',
                '(2) หลัง got เป็น my friend (คนขับให้เอง) → จำไว้ว่า get + คน ต้องมี to: to drive',
              ],
              answer: '(1) repaired • (2) to drive',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'เปรียบเทียบ 2 ประโยคนี้: (A) The coach made the players _____ (run) 5 laps.  (B) The players were made _____ (run) 5 laps.',
              steps: [
                '(A) เป็น Active ปกติ: make + คน + V.1 (ไม่มี to) → ตอบ run',
                '(B) เป็น Passive ของ make (were made) ต้องดึง to กลับมาเสมอ → ตอบ to run',
              ],
              answer: '(A) run • (B) to run',
            },
          ],
          pitfall: 'ข้อสอบกลางภาคออก "be made to V.1" แทบทุกปี! อย่าจำฝังหัวแค่ว่า "make ไม่มี to" เพราะพอมันโดนแปลงเป็น Passive (was/were made) เมื่อไหร่ ต้องดึง "to" กลับมาใส่หน้า V.1 เสมอ!',
        },
        {
          id: 'ep-4',
          title: '4. จุดหลอก Passive: กริยาอกรรม (ห้ามทำ Passive) และ Participial Adjectives (-ed vs -ing)',
          body: [
            'จุดหลอกที่คนเสียคะแนนเยอะสุดในบท Passive คือจับ "กริยาอกรรม" (กริยาที่ไม่มีกรรมมารับ) ไปใส่ be + V.3 นี่แหละ! โดยจำง่ายๆ นะ Intransitive Verbs มันจบสมบูรณ์ในตัวเองอยู่แล้ว ไม่มีกรรมให้ย้ายขึ้นมาเป็นพระเอกหน้าประโยค จึง "ห้ามทำ Passive เด็ดขาด"',
            'แก๊งกริยาต้องห้ามที่ข้อสอบเอามาหลอกทุกปี จดไว้เลยว่าห้ามใส่ be + V.3 เด็ดขาด! เพราะมันจบในตัวเองอยู่แล้วไม่มีคนโดนทำ ได้แก่ happen (เกิดขึ้น), occur (เกิดขึ้น), take place (จัดขึ้น), appear/disappear (ปรากฏ/หายไป), arrive (มาถึง), die (ตาย), exist (มีอยู่), belong to (เป็นของ), consist of (ประกอบด้วย), seem (ดูเหมือน), rise (เพิ่มขึ้น/ขึ้นเอง) เช่น "The accident was happened" ผิด! ต้องเป็น "The accident happened" และ "This book is belonged to me" ผิด! ต้องเป็น "This book belongs to me"',
            'อีกคู่ที่ชอบสับสนคือคำเติม -ed กับ -ing! ท่องสั้นๆ เลยนะ "-ing = น่า..." (ตัวสร้าง) ส่วน "-ed = รู้สึก..."! โดยมันคือ Participial Adjectives ที่หน้าตาคล้าย Passive/Continuous แต่เอาไว้ขยายคำนาม: รูป V.ing บอกว่าสิ่งนั้น/คนนั้นเป็นตัวกระตุ้น (boring = น่าเบื่อ, exciting = น่าตื่นเต้น, tiring = น่าเหนื่อย) ส่วน V.ed บอกความรู้สึกของคนที่โดนกระตุ้น (bored = รู้สึกเบื่อ, excited = รู้สึกตื่นเต้น, tired = รู้สึกเหนื่อย)',
            'แถมท้ายนิดนึง: Passive บางตัวไม่ใช้ by นะ แต่มีคำบุพบทคู่ใจของมันเองที่ข้อสอบชอบถามตรงๆ เลย! เช่น be interested in, be excited about, be surprised at/by, be satisfied with, be covered with/in, be filled with และคู่แยกสภาพ be made of (ยังดูออกว่าทำจากอะไร เช่น made of wood) กับ be made from (เปลี่ยนร่างจนดูไม่ออก เช่น paper is made from wood)',
          ],
          keyTerms: [
            { term: 'Intransitive Verbs (อกรรมกริยา)', def: 'กริยาที่จบในตัวเองไม่มีกรรมมารับ (happen, occur, die, arrive, exist, belong to, consist of, take place) ห้ามทำ Passive!' },
            { term: 'V.ing Adjective (น่า...)', def: 'บอกว่าเป็นตัวสร้างความรู้สึก (boring = น่าเบื่อ, confusing = น่าสับสน, amazing = น่าทึ่ง)' },
            { term: 'V.ed Adjective (รู้สึก...)', def: 'บอกความรู้สึกของคนหรือสัตว์ที่รับอารมณ์ (bored = รู้สึกเบื่อ, confused = รู้สึกสับสน, amazed = รู้สึกทึ่ง)' },
          ],
          keyBoxes: [
            {
              label: 'รายชื่อกริยาต้องห้าม! ห้ามเขียน Passive เด็ดขาด',
              formula: 'ห้าม be + V.3: happen • occur • take place • appear • disappear • arrive\n               die • exist • belong to • consist of • seem • remain • rise\nเปรียบเทียบถูก-ผิด:\n  ✗ was happened / is consisted of / is belonged to / was died / will be taken place\n  ✓ happened     / consists of     / belongs to     / died     / will take place',
              note: 'ระวังข้อสอบหลอกคู่แฝดความหมาย! "consist of" ห้ามเป็น Passive แต่ "be composed of" กับ "be made up of" (แปลว่าประกอบด้วยเหมือนกัน) ต้องใช้แบบ Passive นะ!',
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
                'ช่องแรกบอกความรู้สึกของนักเรียน (รู้สึกงง/สับสน) → เติม -ed: confused',
                'ช่องสองบอกลักษณะของโจทย์เลข (น่าสับสน) → เติม -ing: confusing',
              ],
              answer: 'confused / confusing',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'ประโยคใดถูกต้องตามหลักไวยากรณ์? (A) The earthquake was occurred at midnight. (B) Water is consisted of hydrogen and oxygen. (C) The sports day will take place next Friday. (D) That umbrella is belonged to Pim.',
              steps: [
                '(A) ผิด: occur เป็นกริยาอกรรม ห้ามเขียน was occurred (ต้อง occurred เฉยๆ)',
                '(B) ผิด: consist of ห้ามเป็น Passive (ต้อง consists of)',
                '(D) ผิด: belong to ห้ามเป็น Passive (ต้อง belongs to)',
                '(C) ถูกเป๊ะ: take place ใช้รูป Active ปกติ (will take place)',
              ],
              answer: '(C) The sports day will take place next Friday.',
            },
          ],
          pitfall: 'ระวังอย่าท่องลวกๆ ว่า "คนใช้ -ed, ของใช้ -ing" นะ! เพราะคนก็เป็นตัวทำให้น่าเบื่อได้เหมือนกัน เช่น "He is a boring speaker" (เขาเป็นคนพูดที่น่าเบื่อ) ให้แปลเทียบทุกครั้งว่า "น่า..." (-ing) หรือ "รู้สึก..." (-ed) ชัวร์กว่าเยอะ!',
        },
      ],
      summary: {
        overview: [
          {
            heading: '1. โครงสร้างหลัก Passive Voice ทุก Tense',
            bullets: [
              'สูตรหลักมีอันเดียว: Verb to be (ผันตาม Tense + พจน์ประธานใหม่) + V.3 เสมอ',
              'Simple: is/am/are/was/were + V.3 | Continuous: ...being + V.3 | Perfect: have/has/had + been + V.3',
              'กริยามีกรรม 2 ตัว (give, send, offer, award) ย้าย "คน" ขึ้นก่อนเลย หรือย้าย "ของ" ขึ้นก่อนแล้วเติม to/for หน้าคน',
              'ละ by + agent ได้ถ้าไม่เจาะจง (someone, people, they) และห้ามเขียน by they ต้องเป็น by them!',
            ],
          },
          {
            heading: '2. Modal, Infinitive/Gerund และ Impersonal Passive',
            bullets: [
              'Modal Passive: can/must/should/will + be + V.3 (อดีต: modal + have been + V.3)',
              'Passive Infinitive = to be + V.3 | Passive Gerund = being + V.3',
              'Impersonal Passive แบบ 1: It is said/believed/reported that + S + V...',
              'Impersonal Passive แบบ 2: S + is/are said/believed + to V.1 (ตอนนี้) / to have V.3 (อดีต)',
            ],
          },
          {
            heading: '3. Causative Form (การให้คนอื่นทำให้)',
            bullets: [
              'เน้นสิ่งของโดนทำให้: have / get + something + V.3 (เช่น had my car fixed)',
              'สั่ง/จ้าง/อนุญาต "คน" (ไม่มี to): have / make / let + someone + V.1',
              'ขอ/เกลี้ยกล่อม "คน" (มี to): get + someone + to V.1',
              'จุดหลอกระดับบอส: Passive ของ make ต้องคืน "to" กลับมา → S + be made + to + V.1',
            ],
          },
          {
            heading: '4. จุดหลอกอกรรมกริยา และ -ed / -ing Adjectives',
            bullets: [
              'กริยาอกรรม (happen, occur, take place, die, arrive, exist, belong to, consist of) ห้ามทำ Passive เด็ดขาด!',
              'consist of (Active เท่านั้น) ≠ be composed of / be made up of (Passive)',
              'จำง่ายๆ: V.ing = น่า... (ตัวสร้างอารมณ์) | V.ed = รู้สึก... (คนรับอารมณ์)',
              'Passive บางตัวไม่ใช้ by แต่มีคำคู่ใจ เช่น interested in, covered with, filled with, made of vs made from',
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
          'จับกริยาอกรรมไปใส่ Passive เช่น "was happened", "is consisted of", "is belonged to", "was died", "will be taken place"',
          'ลืม "to" ใน get + someone + to V.1 และลืมคืน "to" ใน Passive ของ make (be made to V.1)',
          'เขียน "by they" (ผิดนะ! หลัง by ต้องเป็นรูปกรรมคือ by them) และใส่ "must been V.3" / "must is V.3" (ต้อง modal + be + V.3)',
          'ไม่ทันดูว่าหลัง have/get เป็น "คน" (V.1 หรือ to V.1) หรือเป็น "สิ่งของ" (V.3)',
          'สลับ -ed กับ -ing (ท่องไว้เลย: -ing = น่า..., -ed = รู้สึก...)',
        ],
        cheatSheet: [
          {
            tag: 'Passive 4 คำจำ',
            title: 'เติม Be ตัวไหนให้ถูก Tense',
            formula: 'Simple → is/are/was/were + V.3\nCont. → ...being + V.3\nPerfect → ...been + V.3\nModal → modal + be + V.3',
            trick: 'Cont. มี being • Perfect มี been • Modal ใช้ be เปล่าๆ',
          },
          {
            tag: 'Causative',
            title: 'จำ 4 บรรทัด จบเรื่อง Causative',
            formula: 'have / get + ของ + V.3\nhave / make / let + คน + V.1\nget + คน + to V.1\nPassive: be made + to V.1',
            trick: 'ของใช้ V.3 • คนมีแค่ get กับ be made ที่ต้องขอ to!',
          },
          {
            tag: 'ห้ามทำ Passive',
            title: 'แก๊งกริยาอกรรมต้องห้าม',
            formula: 'happen • occur • take place • die • arrive • exist\nappear • disappear • belong to • consist of • seem',
            trick: 'เจอแก๊งนี้โผล่มาแบบ be + V.3 เมื่อไหร่ → กาผิดทันที!',
          },
          {
            tag: 'Impersonal Passive',
            title: 'แปลง It is said that...',
            formula: 'It is believed that S + V...\n= S + is/are believed + to V.1 (ปัจจุบัน)\n= S + is/are believed + to have V.3 (อดีต)',
            trick: 'เรื่องหลัง that เกิดแล้วในอดีต? เปลี่ยนเป็น to have V.3 เลย!',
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
      subtitle: 'If Type 0 & 1 (+ คำสั่ง/should) • เพ้อตอนนี้ (T2) vs บ่นอดีต (T3) • Mixed & ละ If • Wish & It\'s high time',
      examWeight: 'ออกสอบบ่อยมาก',
      readMinutes: 23,
      labId: 'eng-cond',
      lessons: [
        {
          id: 'ec-1',
          title: '1. If-Clauses Type 0 & Type 1 (ความจริงทั่วไป vs เหตุการณ์ที่เป็นไปได้จริง)',
          body: [
            'จำง่ายๆ นะ ประโยค If-Clause มีแค่ 2 ท่อนคือ "ท่อนเงื่อนไข" กับ "ท่อนผลลัพธ์" สลับหน้าหลังกันได้เลย! โดยถ้าเอา If ขึ้นหน้าต้องใส่จุลภาค (,) คั่นกลาง แต่ถ้าเอาผลลัพธ์ขึ้นหน้าไม่ต้องใส่คอมม่า แล้วก็จำกฎเหล็กไว้เลย: หลัง If ห้ามใส่ will หรือ would ในเงื่อนไขทั่วไปเด็ดขาด!',
            'If-Clause Type 0 เอาไว้เล่าเรื่องที่จริง 100% ทุกครั้ง เหมือนกฎวิทย์หรือนิสัยประจำตัว สูตรคือ V.1 คู่ V.1! โดยเขียนเป็น "If + S + V.1 (Present Simple), S + V.1 (Present Simple)" เช่น If you heat ice, it melts. หรือ If you mix blue and yellow, you get green. (ใน Type 0 เอา when มาแทน if ได้เลย ความหมายแทบไม่ต่างกัน)',
            'ส่วน Type 1 เอาไว้พูดเรื่องที่ "มีลุ้นเกิดจริงในปัจจุบันหรืออนาคต" จับคู่ V.1 กับ will เลย! โดยสูตรมาตรฐานคือ "If + S + V.1 (Present Simple), S + will / can / may / should / must + V.1" เช่น If it rains tomorrow, we will cancel the outdoor concert.',
            'ทีนี้มีทริคเสริมของ Type 1 ที่ข้อสอบชอบเอามาเล่นอีก 2 แบบ รู้ไว้ก่อนเข้าห้องสอบคือได้เปรียบเลย! (1) ท่อนหลังเป็นประโยคคำสั่งหรือขอร้อง (Imperative) เช่น If you see Tom, tell him to call me. / If you need help, please contact the desk. (2) เติม "should + V.1" หลัง If เพื่อให้ฟังดูสุภาพหรือเผื่อว่าโอกาสเกิดน้อย เช่น If you should have any questions, feel free to ask. (ต่อยอดไปเป็นแบบละ If: Should you have any questions...)',
          ],
          keyTerms: [
            { term: 'Type 0 (General Truth)', def: 'If + Present Simple, Present Simple ใช้กับกฎวิทย์หรือเรื่องที่เกิดขึ้นชัวร์ 100% ทุกครั้ง' },
            { term: 'Type 1 (Real Future)', def: 'If + Present Simple, will/can/may/Imperative ใช้กับเรื่องที่มีลุ้นเกิดจริงในอนาคต' },
            { term: 'If ... should + V.1', def: 'วิธีพูด Type 1 ให้สุภาพขึ้นหรือบอกว่าโอกาสเกิดไม่มาก (เช่น If you should meet him, give him this note.)' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Type 0 และ Type 1 (รวมรูปแบบคำสั่งและ Modal)',
              formula: 'Type 0 (จริงเสมอ):      If + S + V.1 (s/es),   S + V.1 (s/es)\nType 1 (เป็นไปได้จริง): If + S + V.1 (s/es),   S + will / can / may / must + V.1\nType 1 (คำสั่ง/ขอร้อง):  If + S + V.1 (s/es),   V.1 (Imperative) / Please + V.1\nType 1 (สุภาพ/เผื่อ):    If + S + should + V.1, S + will + V.1 / Imperative',
              note: 'ห้ามเผลอเขียน "If it will rain tomorrow" เด็ดขาดนะ! หลัง If ใน Type 1 ต้องเป็น Present Simple (rains) เท่านั้น',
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
                '(1) กฎวิทยาศาสตร์ จริงตลอดกาล 100% (Type 0) → V.1 ทั้งคู่: freeze / turns',
                '(2) เรื่องสอบอาทิตย์นี้ที่มีลุ้นเกิดจริง (Type 1) → V.1 คู่ will: studies / will pass',
              ],
              answer: '(1) freeze / turns • (2) studies / will pass',
            },
            {
              level: 'ประยุกต์',
              question: 'เลือกคำตอบที่ถูกต้อง: If anyone _____ (call) while I am in the meeting, please _____ (take) a message.',
              steps: [
                'นี่คือประโยคฝากเรื่อง/ขอร้องแบบมีลุ้นเกิดจริง (Type 1 + คำสั่งสุภาพ)',
                'หลัง If ประธาน anyone นับเป็นเอกพจน์ → calls (หรือ should call) ส่วนท่อนหลังหลัง please ใช้ V.1 เลย → take',
              ],
              answer: 'calls (หรือ should call) / take',
            },
          ],
          pitfall: 'ระวังข้อสอบหลอกตรงนี้นะ! เห็นคำว่า tomorrow หรือ next week ปุ๊บ อย่ามือลั่นใส่ "will" หลัง If เช่น "If it will rain tomorrow..." (ผิดเต็มๆ! ต้องแก้เป็น "If it rains tomorrow...")',
        },
        {
          id: 'ec-2',
          title: '2. If-Clauses Type 2 & Type 3 (สมมติขัดความจริงปัจจุบัน vs เสียดายอดีต)',
          body: [
            'พอเรื่องที่พูด "ไม่จริง" ภาษาอังกฤษจะถอย Tense ไปอดีต 1 ขั้นเพื่อส่งซิกว่านี่เรื่องสมมตินะ! โดยมองง่ายๆ แบบนี้เลย: Type 2 เหมือนนั่งเพ้อฝันถึงเรื่องตอนนี้ ส่วน Type 3 เหมือนย้อนเวลากลับไปบ่นอดีตที่แก้ไม่ได้แล้ว',
            'If-Clause Type 2 เหมือนการ "เพ้อฝันขัดความจริงตอนนี้" ให้ใช้ V.2 หรือ were คู่กับ would + V.1 เสมอ! โดยข้อสอบจะบังคับใช้ were กับทุกประธานเลยนะ (รวมถึง I/he/she/it!) เช่น If I were a bird, I would fly away. หรือ If I were you, I would accept the offer. (เอาไว้ให้คำแนะนำแบบ "ถ้าฉันเป็นเธอนะ...")',
            'If-Clause Type 3 เหมือนการ "ย้อนเวลากลับไปบ่นอดีต" ที่จบไปแล้วแก้ไขอะไรไม่ได้อีกแล้วนะ! โดยสูตรคือ "If + S + had + V.3 (Past Perfect), S + would / could / might + have + V.3" เช่น If she had left earlier, she would have caught the bus. (แปลว่าความจริงคือเธอออกสายเลยตกรถไปแล้วเรียบร้อย)',
            'โจทย์ที่ออกสอบบ่อยสุดคือ "แปลงความจริงเป็น If-Clause" จำแค่สลับ บวก ↔ ลบ แล้วถอย Tense 1 ขั้น! เช่น ความจริงในอดีต "I didn\'t set an alarm, so I missed class." (หน้าลบ หลังบวก) → แปลงเป็น Type 3 (สลับเป็น หน้าบวก หลังลบ): "If I had set an alarm, I wouldn\'t have missed class."',
          ],
          keyTerms: [
            { term: 'Type 2 (Unreal Present)', def: 'If + V.2 / were, would/could/might + V.1 เอาไว้เพ้อฝันหรือสมมติตรงข้ามความจริงตอนนี้' },
            { term: 'Type 3 (Unreal Past)', def: 'If + had + V.3, would/could/might + have + V.3 เอาไว้ย้อนเวลาบ่นหรือเสียดายอดีตที่ผ่านไปแล้ว' },
            { term: 'Subjunctive "were"', def: 'ใน Type 2 ข้อสอบบังคับใช้ were กับทุกประธาน (If I were, If he were, If she were) เพื่อบอกว่าเป็นเรื่องสมมติ' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Type 2 vs Type 3 และวิธีแปลงความจริงเป็น If-Clause',
              formula: 'Type 2 (ขัดปัจจุบัน): If + S + V.2 / were,   S + would / could / might + V.1\nType 3 (ขัดอดีต):     If + S + had + V.3,    S + would / could / might + have + V.3\nกฎแปลงความจริง → If-Clause:\n  1) จริงปัจจุบัน (V.1) → ใช้ Type 2 + สลับบอกเล่า ↔ ปฏิเสธ\n  2) จริงอดีต (V.2)     → ใช้ Type 3 + สลับบอกเล่า ↔ ปฏิเสธ',
              note: 'ทริคดูรูปย่อ \'d: ถ้าตามด้วย V.1 มันคือ would (I\'d go = I would go) แต่ถ้าตามด้วย V.3 มันคือ had (If I\'d known = If I had known)',
            },
          ],
          stepGuide: {
            title: 'วิธีจับคู่ Type 2 กับ Type 3 ในห้องสอบไม่ให้ผิดสักข้อ',
            steps: [
              'เหลือบมองฝั่งที่โจทย์ให้มาครบก่อนเลย แล้วสแกนหาคำบอกเวลา (yesterday, last week → Type 3 แน่)',
              'เห็น would + V.1 → จับคู่ V.2 / were (Type 2) | เห็น would have + V.3 → จับคู่ had + V.3 (Type 3)',
              'ถ้าโจทย์ให้แปลงประโยคความจริง เช็กแค่ 2 ข้อ: (1) เป็นอดีตหรือปัจจุบัน (2) อย่าลืมสลับ บวก ↔ ลบ ทั้งสองฝั่ง!',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เติมคำให้ถูกต้อง: (1) If I _____ (be) rich, I would travel around the world.  (2) If we _____ (book) the tickets earlier, we would have gotten better seats.',
              steps: [
                '(1) ฝั่งหลังมี would travel (เพ้อตอนนี้ = Type 2) → ใช้ were กับทุกประธานเลย: were',
                '(2) ฝั่งหลังมี would have gotten (บ่นอดีต = Type 3) → ฝั่ง If ต้องเป็น Past Perfect: had booked',
              ],
              answer: '(1) were • (2) had booked',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'เปลี่ยนข้อความจริงนี้เป็น If-Clause ที่ความหมายตรงที่สุด: "He didn\'t wear a helmet, so he got injured in the accident."',
              steps: [
                'ข้อความจริงเกิดไปแล้วในอดีต (didn\'t wear / got injured) → เลือก Type 3 เลย',
                'สลับ บวก ↔ ลบ ทั้งคู่: didn\'t wear (ลบ) → had worn (บวก) | got injured (บวก) → wouldn\'t have gotten injured (ลบ)',
              ],
              answer: 'If he had worn a helmet, he wouldn\'t have gotten injured in the accident.',
            },
          ],
          pitfall: 'ระวังข้อสอบหลอกตรงนี้นะ! ชอบแกล้งเขียน "If I would have known..." (ผิดเด็ดขาด! ห้ามใส่ would ในท่อน If ต้องแก้เป็น "If I had known...") และในข้อสอบมาตรฐาน ม.4 ให้เลือก "were" เสมอ อย่าไปใช้ "was" แทนนะ!',
        },
        {
          id: 'ec-3',
          title: '3. Mixed Conditionals, Inversion (ละ If) และคำเชื่อมแทน If',
          body: [
            'Mixed Conditionals คือการจับ Type 2 กับ Type 3 มาไขว้เวลากัน — ออกสอบยากทุกปีแต่ดูง่ายนิดเดียว! โดยตัวฮิตสุดคือ "Type 3 + Type 2" (เรื่องในอดีตดันส่งผลมาถึงตอนนี้!) เช่น If Tom had saved money last year, he would be able to buy a laptop now. (มี now ท้ายประโยคชัดเจน!) ส่วนอีกแบบคือ "Type 2 + Type 3" (นิสัยที่เป็นตลอดในตอนนี้ ทำให้พลาดเรื่องในอดีต) เช่น If I were better at math, I would have passed yesterday\'s test.',
            'ส่วน Inversion คือการ "ตัด If ทิ้งแล้วเด้งกริยาช่วยมาหน้าประโยค" มีแค่ 3 สูตรเป๊ะๆ เท่านั้น! โดยแยกตาม Type เลย: Type 1 → "Should + S + V.1, ..." | Type 2 → "Were + S + (Adj/Noun/to V.1), ..." | Type 3 → "Had + S + V.3, ..." และระวังนะ! ถ้าเป็นปฏิเสธห้ามย่อ n\'t ขึ้นหน้า ให้วาง not ไว้หลังประธาน เช่น "Had I not seen him..." หรือ "Had it not been for your help..." (ห้ามเขียน Hadn\'t I seen...!)',
            'แก๊งคำเชื่อมที่ใช้แทน If ได้มี 3 ตัวแรกที่ต้องแม่นความหมายเป๊ะๆ และอย่าพลาดกับดักปฏิเสธซ้อน! (1) Unless = If ... not (ถ้าไม่ — ตามด้วยบอกเล่าเท่านั้น ห้ามซ้อน not! เช่น You won\'t pass unless you study.) (2) Provided (that) / Providing (that) / As long as / On condition that = โดยมีเงื่อนไขว่า / ตราบใดที่ (3) In case = เผื่อว่า (เตรียมของไว้ก่อน เช่น Take an umbrella in case it rains.)',
            '(4) Without / But for + คำนาม/V.ing = ถ้าปราศจาก / ถ้าไม่ได้... (ใช้แทนประโยค If ยาวๆ ได้เท่และไวมาก!) เช่น แทน If it were not for... (Type 2) หรือ If it had not been for... / Had it not been for... (Type 3) ตัวอย่างเช่น But for your help, we would have failed. = Had it not been for your help, we would have failed.',
          ],
          keyTerms: [
            { term: 'Mixed Conditional (3+2)', def: 'If + had + V.3 (เรื่องอดีต), S + would + V.1 + now/today (ส่งผลมาถึงตอนนี้)' },
            { term: 'Inversion ละ If', def: 'ตัด If แล้วเด้งคำนี้ขึ้นหน้าแทน: Should + S + V.1 (T1) | Were + S + (to V.1/N/Adj) (T2) | Had + S + V.3 (T3)' },
            { term: 'Unless (= If not)', def: 'แปลว่า "ถ้าไม่" อยู่แล้ว ตามด้วยประโยคบอกเล่าเสมอ ห้ามแอบใส่ not ซ้อนหลัง unless!' },
            { term: 'Without / But for + N', def: 'แปลว่า "ถ้าไม่มี/ถ้าไม่ได้" แทน If it were not for (T2) หรือ Had it not been for (T3)' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Mixed Conditional, ละ If (Inversion) & Without/But for',
              formula: 'Mixed (อดีต→ตอนนี้):  If + had + V.3,          S + would + V.1 + now / today\nละ If (T1 / T2 / T3): Should + S + V.1  |  Were + S + (to V.1)  |  Had + S + V.3\nละ If ปฏิเสธ:          Had + S + not + V.3  (ห้ามใช้ Hadn\'t S + V.3!)\nสำนวน "ถ้าไม่ได้...":  But for / Without + N  =  Were it not for (T2) / Had it not been for (T3)',
              note: 'จำให้แม่น! Inversion Type 2 ถ้าตามด้วยกริยาแท้ต้องมี "to" เสมอ เช่น If she discovered → Were she to discover (ห้ามเขียน Discovered she...)',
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
              'หน้าประโยคไม่มี If แต่มีช่องว่างหน้าประธาน? ให้แอบดูท่อนหลังเลย: will/คำสั่ง → Should | would V.1 → Were | would have V.3 → Had',
              'ถ้าเป็น Type 2 Inversion (Were + S + ...) แล้วเจอกริยาแท้ตามหลัง ให้รีบใส่ "to + V.1" เลย (Were she to know...)',
              'เห็น "now / today / right now" โผล่ท้ายท่อนหลัง แต่ท่อน If เป็น had V.3? ฟันธง Mixed Conditional: would + V.1!',
            ],
          },
          workedExamples: [
            {
              level: 'พื้นฐาน',
              question: 'เติมคำเชื่อมหรือกริยาช่วยที่ถูกต้อง: (1) _____ you need any help, please call extension 101.  (2) _____ I known about the delay, I would have taken the train.',
              steps: [
                '(1) ท่อนหลังเป็นคำสั่งสุภาพ (Type 1) → ละ If ด้วย Should (Should you need...)',
                '(2) ท่อนหลังมี would have taken (Type 3) แถมตามด้วย I known (S + V.3) → ละ If ด้วย Had (Had I known...)',
              ],
              answer: '(1) Should • (2) Had',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'เติมคำให้ถูกต้อง: (A) Were he _____ (accept) the job, he would move to Chiang Mai.  (B) If I had gone to bed earlier last night, I _____ (not / feel) so sleepy now.',
              steps: [
                '(A) เป็น Type 2 Inversion เจอกริยาแท้ accept → ต้องเติม to ตามสูตร Were + S + to V.1 → to accept',
                '(B) เงื่อนไขเป็นเมื่อคืน (อดีต had gone) แต่ผลง่วงอยู่ตอนนี้ (now) → Mixed (3+2) ใช้ would + V.1 → wouldn\'t feel',
              ],
              answer: '(A) to accept • (B) wouldn\'t feel',
            },
          ],
          pitfall: 'ระวังข้อสอบหลอกตรงนี้นะ! ห้ามย่อรูปปฏิเสธขึ้นต้น Inversion อย่าง "Hadn\'t it been for your help..." (ผิด! ต้องเขียนเต็มว่า "Had it not been for your help...") และใน Type 2 Inversion ห้ามลืม "to" หน้ากริยาแท้ (Were she to discover)!',
        },
        {
          id: 'ec-4',
          title: '4. โครงสร้าง Wish / If only และสำนวนถอย Tense (would rather / It\'s high time)',
          body: [
            'Wish (อยากให้เป็น) กับ If only (ถ้าเพียงแต่) ใช้หลัก "ถอย Tense" แบบเดียวกับ If-Clause เป๊ะเลย! โดย (1) อยากให้ "ตอนนี้" ไม่เหมือนความจริง ให้ถอยเป็น V.2! สูตรคือ "S + wish / If only + S + V.2 / were / could V.1" เช่น I wish I were taller. (ความจริงตอนนี้เตี้ย) / I wish I could speak Japanese.',
            '(2) เสียดาย "อดีต" ที่ผ่านไปแล้วแก้ไม่ได้ ให้ถอยลึกไปเป็น had + V.3 ในสูตร "S + wish / If only + S + had + V.3"! เช่น She wishes she hadn\'t bought that expensive phone last week. (ความจริงคือซื้อไปแล้วและมานั่งเสียดายทีหลัง)',
            '(3) บ่นรำคาญ หงุดหงิด หรืออยากให้คนอื่น/อากาศเปลี่ยนนิสัย ให้ใช้ would + V.1 ในสูตร "S + wish / If only + S + would + V.1"! เช่น If only it would stop raining! / I wish my neighbor would stop playing loud music. (จำไว้เลย: ห้ามใช้ "I wish I would..." ถ้าประธานเป็นคนเดียวกัน ให้ใช้ could แทน เช่น I wish I could fly)',
            'ปิดท้ายด้วยสำนวนคู่แฝดสายถอย Tense ที่ข้อสอบชอบเอามาออกคู่กับ Wish เก็บแต้มเพิ่มอีก 2 ตัว! (1) would rather (อยากให้...มากกว่า): ประธานเดียวใช้ "S + would rather + V.1" (เช่น I\'d rather stay home) แต่พอ "เปลี่ยนคน" (อยากให้คนอื่นทำ) ต้องถอย Tense! ตอนนี้/อนาคตใช้ V.2 (I\'d rather you stayed home tonight) อดีตใช้ had + V.3 (I\'d rather you had told me yesterday) และ (2) It\'s time / It\'s high time / It\'s about time + S + V.2 แปลว่า "ได้เวลาสมควรแล้วนะที่...ควรทำ" (แม้พูดถึงตอนนี้แต่บังคับใช้ V.2 เสมอ เช่น It\'s high time we went home!)',
          ],
          keyTerms: [
            { term: 'Wish / If only + ปัจจุบัน', def: 'ถอยเป็น V.2 / were / could V.1 เสมอ (ห้ามหลุดใช้ V.1/am/is/are/can เด็ดขาด!)' },
            { term: 'Wish / If only + อดีต', def: 'ถอยเป็น had + V.3 เอาไว้บ่นเสียดายเรื่องที่ทำพลาดไปแล้วในอดีต' },
            { term: 'would rather (2 ประธาน)', def: 'S1 + would rather + S2 + V.2 (อยากให้ทำตอนนี้/อนาคต) หรือ had + V.3 (เสียดายอดีต)' },
            { term: 'It\'s high time + S + V.2', def: 'แปลว่า "ถึงเวลาสมควรแล้วที่..." ถึงพูดถึงตอนนี้แต่บังคับใช้ V.2 เสมอ' },
          ],
          keyBoxes: [
            {
              label: 'สูตร Wish / If only, would rather และ It\'s high time',
              formula: 'Wish / If only (ตอนนี้):   S + wish + S + V.2 / were / could V.1\nWish / If only (อดีต):     S + wish + S + had + V.3\nWish / If only (รำคาญ):    S + wish + S (คนอื่น/อากาศ) + would + V.1\nwould rather (1 ประธาน):   S + would rather + V.1 (than V.1)\nwould rather (2 ประธาน):   S1 + would rather + S2 + V.2 (ตอนนี้) / had V.3 (อดีต)\nIt\'s (high/about) time:    It\'s high time + S + V.2  (หรือ It\'s time to V.1)',
              note: 'กฎทองจำขึ้นใจ: หลัง wish, If only, would rather (2 ประธาน) และ It\'s high time ห้ามใช้ V.1 / will / am-is-are เด็ดขาด!',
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
                '(1) อยากเล่นกีตาร์เป็นตอนนี้ (ขัดความจริงปัจจุบัน) → ถอยเป็น V.2: knew',
                '(2) เห็น yesterday แปลว่าเสียดายอดีต → ถอยไปใช้ Past Perfect: hadn\'t missed',
              ],
              answer: '(1) knew • (2) hadn\'t missed',
            },
            {
              level: 'แนวข้อสอบ',
              question: 'เติมคำให้ถูกต้อง: (A) It\'s high time the government _____ (solve) the PM 2.5 problem.  (B) I\'d rather you _____ (not / tell) anyone about my secret tonight.',
              steps: [
                '(A) จำสูตรได้เลย It\'s high time + S + V.2 → solved',
                '(B) would rather แบบมี 2 ประธาน (I กับ you) พูดถึงคืนนี้ (tonight) ต้องถอยเป็น Past Simple ปฏิเสธ → didn\'t tell',
              ],
              answer: '(A) solved • (B) didn\'t tell',
            },
          ],
          pitfall: 'ระวังข้อสอบหลอกตรงนี้นะ! ห้ามเขียน "I wish I am..." หรือ "I wish I will..." เด็ดขาด และอย่าหลงกล "It\'s high time we go home" (ผิดนะ! ต้องเป็น "It\'s high time we went home" เพราะหลัง It\'s high time + S บังคับ V.2 เสมอ!)',
        },
      ],
      summary: {
        overview: [
          {
            heading: '1. If-Clause ทั้ง 4 Type พื้นฐาน',
            bullets: [
              'Type 0 (จริงเสมอ 100%): If + V.1, S + V.1',
              'Type 1 (มีลุ้นเกิดจริงอนาคต): If + V.1 (หรือ should V.1), S + will/can/may + V.1 หรือคำสั่ง (Imperative)',
              'Type 2 (เพ้อฝันขัดความจริงตอนนี้): If + V.2 / were (ใช้ทุกประธาน!), S + would/could/might + V.1',
              'Type 3 (ย้อนเวลาบ่นอดีตที่แก้ไม่ได้): If + had + V.3, S + would/could/might + have + V.3',
              'กฎเหล็ก: หลัง If ห้ามใส่ will / would ในเงื่อนไขปกติเด็ดขาด!',
            ],
          },
          {
            heading: '2. Mixed Conditionals & การละ If (Inversion)',
            bullets: [
              'Mixed (3+2 อดีตส่งผลถึงตอนนี้): If + had + V.3, S + would + V.1 + now/today',
              'ละ If Type 1: Should + S + V.1, ... (แทน If S should V.1)',
              'ละ If Type 2: Were + S + Adj/N หรือ Were + S + to V.1, ... (อย่าลืม to หน้ากริยาแท้!)',
              'ละ If Type 3: Had + S + V.3, ... (ปฏิเสธใช้ Had + S + not + V.3 ห้ามย่อ Hadn\'t ขึ้นหน้า!)',
            ],
          },
          {
            heading: '3. คำเชื่อมเงื่อนไขแทน If ที่ออกสอบบ่อย',
            bullets: [
              'Unless = If ... not (ถ้าไม่) — ตามด้วยบอกเล่าเท่านั้น ห้ามซ้อน not!',
              'Provided (that) / Providing (that) / As long as / On condition that = โดยมีเงื่อนไขว่า / ตราบใดที่',
              'In case = เผื่อว่า (เตรียมการไว้ก่อน)',
              'Without / But for + Noun = ถ้าไม่มี/ถ้าไม่ได้ (= Were it not for ใน T2 / Had it not been for ใน T3)',
            ],
          },
          {
            heading: '4. Wish / If only, would rather และ It\'s high time',
            bullets: [
              'Wish / If only ตอนนี้ → V.2 / were / could V.1 | อดีต → had + V.3 | รำคาญอยากให้เปลี่ยน → would + V.1',
              'ห้ามเขียน I wish I would... (ถ้าประธานคนเดียวกันให้ใช้ could แทนนะ)',
              'would rather ประธานเดียว → V.1 | 2 ประธาน (S1 would rather S2...) → V.2 (ตอนนี้/อนาคต) / had V.3 (อดีต)',
              'It\'s (high / about) time + S + V.2 (ได้เวลาสมควรแล้วที่...ควรทำ)',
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
          'ลืม Mixed Conditional พอเห็น now/today ท้ายประโยค (If + had V.3, S + would + V.1 + now)',
          'เผลอซ้อนปฏิเสธหลัง unless เช่น "unless you don\'t study" (ผิด! unless แปลว่า if not อยู่แล้ว)',
          'ลืมเติม "to" ใน Type 2 Inversion กับกริยาแท้ (ต้อง Were she to discover ไม่ใช่ Were she discover)',
          'ย่อปฏิเสธขึ้นต้น Inversion เป็น "Hadn\'t I known..." (ผิด! ต้องเต็มๆ ว่า "Had I not known...")',
          'เผลอใช้ V.1 หลัง Wish, would rather (2 ประธาน) หรือ It\'s high time (ต้องถอยเป็น V.2/were หรือ had V.3 เสมอ!)',
        ],
        cheatSheet: [
          {
            tag: 'If-Clause 4 Type',
            title: 'ตารางจับคู่ 3 วิ (ถอย Tense ทีละขั้น)',
            formula: 'T0: V.1        ↔  V.1\nT1: V.1        ↔  will V.1 / คำสั่ง\nT2: V.2 / were ↔  would V.1\nT3: had V.3    ↔  would have V.3\nMixed (3+2): had V.3 ↔ would V.1 + now',
            trick: 'เช็กอีกฝั่งก่อนแล้วจับคู่ให้ตรงชั้น (เห็น now ท้ายประโยคนึกถึง Mixed เลย!)',
          },
          {
            tag: 'ละ If (Inversion)',
            title: '3 คำขึ้นต้นแทน If',
            formula: 'T1: Should + S + V.1\nT2: Were + S + (Adj / N / to V.1)\nT3: Had + S + (not) + V.3\nสำนวนเด็ด: Had it not been for + N = But for + N (ถ้าไม่ได้...)',
            trick: 'Should (1) • Were (2) • Had (3) — ปฏิเสธห้ามย่อ n\'t มาไว้หน้านะ!',
          },
          {
            tag: 'Wish & If only',
            title: 'Wish ถอย Tense เหมือน If-Clause',
            formula: 'Wish ตอนนี้ (ขัดจริง) → V.2 / were / could V.1\nWish อดีต (เสียดาย)  → had + V.3\nWish รำคาญ/อากาศ   → would + V.1 (ประธานต่างกัน)',
            trick: 'หลัง Wish ห้ามหลุด V.1 / am-is-are / will เด็ดขาด!',
          },
          {
            tag: 'คำเชื่อมแทน If & สำนวน',
            title: 'Unless, But for, would rather & It\'s high time',
            formula: 'Unless + บอกเล่า (= if...not)\nBut for / Without + Noun\nS1 + would rather + S2 + V.2 (ตอนนี้) / had V.3 (อดีต)\nIt\'s high time + S + V.2',
            trick: 'Unless ห้ามซ้อน not • It\'s high time + S ล็อก V.2 เสมอ!',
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
