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
      subtitle: 'Present Perfect vs Past Simple • Past Cont/Perfect • Future Forms',
      examWeight: 'ออกสอบบ่อยมาก',
      readMinutes: 15,
      labId: 'eng-tense',
      lessons: [
        {
          id: 'et-1',
          title: '1. Present Perfect (have/has + V.3) vs Past Simple (V.2)',
          body: [
            'หัวใจที่ออกสอบกลางภาคแทบทุกโรงเรียนคือการแยก Past Simple ออกจาก Present Perfect:',
            '• Past Simple (S + V.2): เหตุการณ์เกิดและจบไปแล้วในอดีต โดย "ระบุเวลาอดีตชัดเจน" เช่น yesterday, last night, in 2020, two days ago',
            '• Present Perfect (S + have/has + V.3): เหตุการณ์เริ่มในอดีตและต่อเนื่องถึงปัจจุบัน หรือเพิ่งจบโดยผลยังอยู่ หรือพูดถึงประสบการณ์ไม่ระบุเวลา เช่น since, for, already, yet, ever, never, so far, recently',
          ],
          keyBoxes: [
            {
              label: 'คู่คำบอกเวลาที่ต้องแยกให้ขาด',
              formula: 'Past Simple (V.2): yesterday, last..., ...ago, in 2019\nPresent Perfect (have/has + V.3): since + จุดเวลา, for + ช่วงเวลา, already, yet, just, so far\nโครงสร้างพิเศษ: S + have/has + V.3 + since + S + V.2',
              note: 'หลัง since ถ้าตามด้วยประโยค ต้องใช้ Past Simple (V.2) เสมอ เช่น I have lived here since I was ten.',
            },
          ],
          workedExamples: [
            {
              question: 'My sister _____ (work) at this hospital since she _____ (graduate) in 2022.',
              steps: [
                'หน้า since เป็นเหตุการณ์ที่ทำต่อเนื่องถึงปัจจุบัน → ใช้ Present Perfect: has worked',
                'หลัง since เป็นจุดเริ่มต้นในอดีต (in 2022) → ใช้ Past Simple: graduated',
              ],
              answer: 'has worked / graduated',
            },
          ],
          pitfall: 'ห้ามใช้ Present Perfect คู่กับคำระบุเวลาอดีตจบไปแล้วเด็ดขาด! เช่น "I have seen him yesterday" ผิด ต้องเป็น "I saw him yesterday"',
        },
        {
          id: 'et-2',
          title: '2. คู่หู Past Continuous & Past Perfect (เหตุการณ์ซ้อนในอดีต)',
          body: [
            '1) เกิดกำลังทำอยู่ แล้วอีกอย่างมาแทรก (Interrupted Action): เหตุการณ์ที่กำลังดำเนินอยู่ใช้ Past Continuous (was/were + V.ing) เหตุการณ์ที่มาแทรกใช้ Past Simple (V.2) มักเชื่อมด้วย when / while / as',
            '2) เหตุการณ์เกิดก่อน-หลังในอดีต (Past Perfect): เกิดก่อนใช้ Past Perfect (had + V.3) เกิดทีหลังใช้ Past Simple (V.2) มักเชื่อมด้วย before, after, by the time',
          ],
          keyBoxes: [
            {
              label: 'สูตรจับคู่อดีต 2 คู่ทองคำ',
              formula: 'กำลังทำ + แทรก: While S + was/were V.ing, S + V.2\nเกิดก่อน + เกิดหลัง: After S + had V.3, S + V.2\nBefore / By the time + S + V.2, S + had V.3',
              note: 'จำง่าย: "เกิดก่อน had V.3 เกิดทีหลัง V.2" และ "By the time + V.2 → had V.3"',
            },
          ],
          workedExamples: [
            {
              question: 'By the time we arrived at the cinema, the movie _____ (already / start).',
              steps: [
                'we arrived (V.2) คือเหตุการณ์เกิดทีหลัง',
                'หนังเริ่มฉายไปก่อนที่เราจะไปถึง → ใช้ Past Perfect: had already started',
              ],
              answer: 'had already started',
            },
          ],
          pitfall: 'สังเกตคำว่า By the time ให้ดี! ถ้าตามด้วย V.1 (Present) อีกฝั่งเป็น Future Perfect (will have V.3) แต่ถ้าตามด้วย V.2 (Past) อีกฝั่งเป็น Past Perfect (had V.3)',
        },
      ],
      summary: {
        overview: [
          {
            heading: 'จับคู่ Tense ให้ไวในห้องสอบ',
            bullets: [
              'ระบุเวลาอดีตชัด (ago, last, yesterday) → Past Simple (V.2)',
              'ต่อเนื่องถึงปัจจุบัน (since, for, so far, yet) → Present Perfect (have/has + V.3)',
              'กำลังทำในอดีต + แทรก → was/were V.ing + V.2',
              'เกิดก่อนในอดีต + เกิดหลัง → had V.3 + V.2',
            ],
          },
        ],
        compareTable: {
          headers: ['Tense', 'โครงสร้าง', 'คำบอกเวลาเด่น'],
          rows: [
            ['Past Simple', 'S + V.2', 'yesterday, last..., ...ago'],
            ['Present Perfect', 'S + have/has + V.3', 'since, for, yet, already, ever'],
            ['Past Continuous', 'S + was/were + V.ing', 'while, at 8 p.m. yesterday'],
            ['Past Perfect', 'S + had + V.3', 'by the time + V.2, before/after'],
          ],
        },
        examTraps: [
          'ใช้ since กับช่วงเวลา (ผิด! since + จุดเริ่ม เช่น 2020, for + ระยะเวลา เช่น 3 years)',
          'ใช้ will หลังคำเชื่อมเวลา when / before / after / as soon as (ผิด! ใน Time clause อนาคตให้ใช้ Present Simple V.1 แทน will)',
        ],
        cheatSheet: [
          {
            tag: 'คู่หู Tense',
            title: '3 สูตรคู่ประโยคออกสอบทุกปี',
            formula: '1) S + have/has V.3  +  since  +  S + V.2\n2) While S + was/were V.ing,  S + V.2\n3) By the time S + V.2,  S + had V.3',
            trick: 'เกิดก่อน had V.3 • กำลังทำ was/were V.ing • แทรก/หลัง V.2',
          },
          {
            tag: 'Since vs For',
            title: 'แยก since กับ for ไม่ให้พลาด',
            formula: 'since + จุดเริ่มต้น (since 2021, since Monday, since V.2)\nfor + ช่วงเวลานานเท่าไร (for 3 hours, for two weeks)',
            trick: 'since = ตั้งแต่ตอนไหน • for = เป็นเวลาเท่าไร',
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
      subtitle: 'โครงสร้างถูกกระทำทุก Tense • Modal Passive • Have/Get something done',
      examWeight: 'ออกสอบบ่อยมาก',
      readMinutes: 14,
      labId: 'eng-passive',
      lessons: [
        {
          id: 'ep-1',
          title: '1. โครงสร้าง Passive Voice (Be + V.3)',
          body: [
            'Passive Voice ใช้เมื่อประธานเป็น "ผู้ถูกกระทำ" หรือเน้นที่ตัวการกระทำมากกว่าผู้ทำ โครงสร้างแกนกลางมีเพียงอย่างเดียวคือ Verb to be (ผันตาม Tense และประธานใหม่) + V.3',
            'วิธีเปลี่ยน Active → Passive: (1) ย้ายกรรมขึ้นเป็นประธาน (2) ผัน Verb to be ให้ตรง Tense เดิม + เปลี่ยนกริยาแท้เป็น V.3 (3) เติม by + ผู้กระทำ (ละได้หากไม่เจาะจง เช่น someone, people, they)',
          ],
          keyBoxes: [
            {
              label: 'ตารางผัน Passive Voice ทุก Tense ที่ออกสอบ',
              formula: 'Present Simple: is / am / are + V.3\nPast Simple: was / were + V.3\nContinuous: is/are/was/were + being + V.3\nPerfect: have/has/had + been + V.3\nModal (will/can/must): modal + be + V.3',
              note: 'เช็กง่ายๆ: ถ้าเป็น Continuous ต้องมี "being" | ถ้าเป็น Perfect ต้องมี "been" | หลัง Modal ใช้ "be" รูปเดิม!',
            },
          ],
          workedExamples: [
            {
              question: 'เปลี่ยนเป็น Passive: "The technician is repairing my phone right now."',
              steps: [
                'กรรมคือ my phone (เอกพจน์) ย้ายขึ้นเป็นประธาน',
                'Tense เดิมคือ Present Continuous (is repairing) → ผันเป็น is being repaired',
              ],
              answer: 'My phone is being repaired (by the technician) right now.',
            },
          ],
          pitfall: 'กริยาอกรรม (Intransitive verbs) เช่น happen, occur, arrive, sleep, die ไม่มีกรรมรองรับ ห้ามทำเป็น Passive! เช่น "The accident was happened" ผิด ต้องเป็น "The accident happened"',
        },
        {
          id: 'ep-2',
          title: '2. Causative Form (การจ้าง/ให้ผู้อื่นทำบางอย่างให้)',
          body: [
            'Causative ใช้เมื่อเราไม่ได้ลงมือทำเอง แต่ให้คนอื่นหรือช่างทำให้ มี 2 กลุ่มใหญ่ที่ออกสอบบ่อยมาก:',
            '• Passive Causative (เน้นสิ่งของที่ถูกทำ): have / get + something + V.3 เช่น I had my hair cut. (ฉันไปตัดผมมา — ช่างตัดให้)',
            '• Active Causative (ระบุคนที่ถูกสั่ง/จ้าง): have / make / let + someone + V.1 (ไม่เติม to) แต่ get + someone + to V.1!',
          ],
          keyBoxes: [
            {
              label: 'สูตร Causative แยก Active vs Passive',
              formula: '1) have / get + สิ่งของ + V.3   (ให้คนอื่นทำสิ่งนั้นให้)\n2) have / make / let + คน + V.1 (ไม่มี to)\n3) get + คน + to V.1            (มี to!)',
              note: 'ระวังเฉพาะ get + คน ต้องมี "to" เสมอ! เช่น I got my brother to fix the Wi-Fi.',
            },
          ],
          workedExamples: [
            {
              question: 'เลือกคำตอบ: She is going to have her bike _____ (repair) tomorrow.',
              steps: ['her bike เป็น "สิ่งของ" (ถูกซ่อม) ใช้โครงสร้าง have + something + V.3'],
              answer: 'repaired',
            },
          ],
          pitfall: 'แยกให้ไวว่าหลัง have/get เป็น "คน (ทำเอง)" หรือ "สิ่งของ (ถูกทำ)" ถ้าเป็นสิ่งของใช้ V.3 ทันที!',
        },
      ],
      summary: {
        overview: [
          {
            heading: 'แก่น Passive & Causative',
            bullets: [
              'Passive = Be (ผันตาม Tense) + V.3 เสมอ',
              'Continuous มี being, Perfect มี been, Modal ใช้ be',
              'กริยา happen / occur / exist / belong ห้ามใช้รูป Passive',
              'Causative: สิ่งของ + V.3 | have/make/let + คน + V.1 | get + คน + to V.1',
            ],
          },
        ],
        compareTable: {
          headers: ['โครงสร้าง', 'หลังคำกริยาเป็น...', 'รูปกริยาที่ตามมา'],
          rows: [
            ['have / get', 'สิ่งของ (something)', 'V.3 (done/repaired)'],
            ['have / make / let', 'คน (someone)', 'V.1 (ไม่เติม to)'],
            ['get', 'คน (someone)', 'to + V.1'],
          ],
        },
        examTraps: [
          'เผลอใช้ "was happened" หรือ "is consisted of" (ผิด! happen, consist of เป็น Active เท่านั้น)',
          'ลืม to ใน get + someone + to V.1',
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
            title: 'จำ 3 บรรทัด จบเรื่อง Causative',
            formula: 'have / get + ของ + V.3\nhave / make / let + คน + V.1\nget + คน + to V.1',
            trick: 'ของใช้ V.3 • คนมีแค่ get ที่ขอ to!',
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
      subtitle: 'If-Clause Type 0, 1, 2, 3 • Mixed & Inversion • Wish / If only',
      examWeight: 'ออกสอบบ่อยมาก',
      readMinutes: 15,
      labId: 'eng-cond',
      lessons: [
        {
          id: 'ec-1',
          title: '1. If-Clauses ทั้ง 4 แบบ (Type 0, 1, 2, 3)',
          body: [
            'ประโยคเงื่อนไขประกอบด้วย 2 ส่วนคือ If-clause (เงื่อนไข) และ Main clause (ผลลัพธ์) กฎทองคือ "หลัง If ห้ามใส่ will/would" ในเงื่อนไขปกติ',
            '• Type 0 (ความจริง/วิทยาศาสตร์): If + V.1, S + V.1',
            '• Type 1 (เป็นไปได้ในอนาคต): If + V.1, S + will/can/may + V.1',
            '• Type 2 (ตรงข้ามความจริงปัจจุบัน/เพ้อฝัน): If + V.2 (ใช้ were กับทุกประธาน), S + would/could + V.1',
            '• Type 3 (ตรงข้ามความจริงอดีต/เสียดาย): If + had + V.3, S + would/could + have + V.3',
          ],
          keyBoxes: [
            {
              label: 'ตารางสูตร If-Clause 4 Type',
              formula: 'Type 0: If + V.1          →  V.1\nType 1: If + V.1          →  will + V.1\nType 2: If + V.2 / were   →  would + V.1\nType 3: If + had + V.3    →  would have + V.3',
              note: 'จำให้ไว: ลดระดับความจริงทีละ 1 ขั้น = ถอย Tense ไปอดีตทีละ 1 ขั้น!',
            },
          ],
          workedExamples: [
            {
              question: 'If I _____ (know) your phone number yesterday, I would have called you.',
              steps: [
                'ดู Main clause มี "would have called" (would have + V.3) → เป็น Type 3',
                'ดังนั้นใน If-clause ต้องใช้ Past Perfect (had + V.3) → had known',
              ],
              answer: 'had known',
            },
          ],
          pitfall: 'สังเกตคำว่า "unless = if ... not" (ถ้าไม่) ดังนั้นหลัง unless ห้ามใส่ปฏิเสธซ้อน!',
        },
        {
          id: 'ec-2',
          title: '2. Inversion (ละ If) และ Wish / If only',
          body: [
            'การละ If (Inversion) ออกสอบบ่อยมากใน ม.ปลาย โดยดึงกริยาช่วยขึ้นต้นประโยคแทนคำว่า If:',
            '• Type 1: Should + S + V.1, ... (แทน If S should V.1)',
            '• Type 2: Were + S + (to V.1 / Noun / Adj), ... (แทน If S were...)',
            '• Type 3: Had + S + V.3, ... (แทน If S had V.3)',
            'การใช้ Wish / If only (ปรารถนาให้ต่างจากความจริง): อยากให้ "ตอนนี้" เปลี่ยนใช้ V.2/were, เสียดาย "อดีต" ใช้ had + V.3, อยากให้อนาคต/นิสัยคนอื่นเปลี่ยนใช้ would + V.1',
          ],
          keyBoxes: [
            {
              label: 'สูตรละ If & โครงสร้าง Wish',
              formula: 'ละ If: Should (T1) | Were (T2) | Had (T3)\nWish + ปัจจุบัน: S + wish + S + V.2 / were\nWish + อดีต: S + wish + S + had + V.3',
              note: 'จำง่าย: Wish ใช้กฎถอย Tense เหมือน If-Clause Type 2 (ปัจจุบัน) และ Type 3 (อดีต) เป๊ะ!',
            },
          ],
          workedExamples: [
            {
              question: '_____ he studied harder last term, he would have passed the exam.',
              steps: [
                'เห็น would have passed (Type 3) และไม่มีคำว่า If หน้าประโยค',
                'ใช้ Inversion ของ Type 3: ดึง Had ขึ้นต้นประโยค (Had he studied...)',
              ],
              answer: 'Had',
            },
          ],
          pitfall: 'ใน Type 2 Inversion ใช้ได้เฉพาะ "Were" ขึ้นต้นเท่านั้น ห้ามดึงกริยาแท้อย่าง "Knew I..." ขึ้นต้น (ต้องเป็น Were I to know...)',
        },
      ],
      summary: {
        overview: [
          {
            heading: 'จับคู่ If-Clause & Wish ภายใน 3 วิ',
            bullets: [
              'T0: V.1 ↔ V.1 | T1: V.1 ↔ will V.1 | T2: V.2/were ↔ would V.1 | T3: had V.3 ↔ would have V.3',
              'Inversion: Should (T1), Were (T2), Had (T3)',
              'Wish: เสียดายตอนนี้ใช้ V.2/were, เสียดายอดีตใช้ had V.3',
            ],
          },
        ],
        compareTable: {
          headers: ['Type', 'If-Clause', 'Main Clause', 'Inversion (ละ If)'],
          rows: [
            ['Type 1', 'V.1', 'will + V.1', 'Should + S + V.1'],
            ['Type 2', 'V.2 / were', 'would + V.1', 'Were + S + ...'],
            ['Type 3', 'had + V.3', 'would have + V.3', 'Had + S + V.3'],
          ],
        },
        examTraps: [
          'ลืม Mixed Conditional (อดีตส่งผลถึงปัจจุบัน): If + had V.3, S + would V.1 + now/today',
          'ใช้ didn\'t หลัง unless (unless แปลว่า if not อยู่แล้ว)',
        ],
        cheatSheet: [
          {
            tag: 'If-Clause',
            title: 'ตารางจับคู่ 3 วิ',
            formula: 'T1: V.1  ↔  will V.1\nT2: V.2/were  ↔  would V.1\nT3: had V.3  ↔  would have V.3',
            trick: 'ดูอีกฝั่งให้เจอแล้วจับคู่ตามชั้นได้เลย!',
          },
          {
            tag: 'ละ If & Wish',
            title: 'Inversion & Wish',
            formula: 'ละ If: Should (T1) / Were (T2) / Had (T3)\nWish ตอนนี้ → V.2/were\nWish อดีต → had V.3',
            trick: 'Wish ถอย Tense 1 ขั้นเสมอ (ไม่ใช้ V.1 เด็ดขาด)',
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
