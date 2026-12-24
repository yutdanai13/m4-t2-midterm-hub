import { mathBasicSubject } from './mathBasic.js';
import { mathSubject as mathAddSubject } from './math.js';
import { bioBasicSubject } from './bioBasic.js';
import { physicsSubject } from './physics.js';
import { chemistrySubject } from './chemistry.js';
import { biologySubject } from './biology.js';
import { englishSubject } from './english.js';
import { thaiSubject } from './thai.js';
import { socialSubject } from './social.js';
import { thaiCommTopic } from './thaiComm.js';
import {
  phyProjTopic,
  bioTechTopic,
  engRelTopic,
  thaiWriteTopic,
  socPolTopic,
} from './extraTopics.js';

export const SUBJECTS = [
  mathBasicSubject,
  mathAddSubject,
  bioBasicSubject,
  {
    ...physicsSubject,
    description: 'ฟิสิกส์ ม.4 เทอม 2 ครบทุกบท: สมดุลกล งานและพลังงาน โมเมนตัมและการชน และโพรเจกไทล์-วงกลม',
    topics: [...physicsSubject.topics, phyProjTopic],
  },
  chemistrySubject,
  {
    ...biologySubject,
    description: 'ชีววิทยา (เพิ่มเติม) ม.4 เทอม 2 ครบทุกบท: โครโมโซม-DNA พันธุศาสตร์ เทคโนโลยี DNA และวิวัฒนาการ',
    topics: [...biologySubject.topics, bioTechTopic],
  },
  {
    ...englishSubject,
    description: 'ภาษาอังกฤษ ม.4 เทอม 2 ครบทุกบท: Tenses, Passive & Causative, If-Clauses & Wish, Relative & Connectors',
    topics: [...englishSubject.topics, engRelTopic],
  },
  {
    ...thaiSubject,
    description: 'ภาษาไทย ม.4 เทอม 2 ครบทุกบท: หลักภาษา วรรณคดี-ภาพพจน์ หลักการฟัง-พูด-อ่าน-เขียน โวหารและการใช้เหตุผล',
    topics: [...thaiSubject.topics, thaiCommTopic, thaiWriteTopic],
  },
  {
    ...socialSubject,
    description: 'สังคมศึกษา ม.4 เทอม 2 ครบทุกบท: เศรษฐศาสตร์ กฎหมาย-GIS และการเมืองการปกครอง-สิทธิมนุษยชน',
    topics: [...socialSubject.topics, socPolTopic],
  },
];
