import React from 'react';
import { MathFuncLab, MathExpLogLab, MathGeoLab, MathCountLab } from './MathLabs.jsx';
import { PhyEqLab, PhyWorkLab, PhyMomLab, PhyProjLab } from './PhysicsLabs.jsx';
import { ChemMoleLab, ChemSolLab, ChemStoichLab } from './ChemistryLabs.jsx';
import { BioDnaLab, BioGeneticsLab } from './BiologyLabs.jsx';
import {
  EngTenseLab,
  EngPassiveLab,
  EngCondLab,
  ThaiLangLab,
  ThaiLitLab,
  SocEconLab,
  SocLawGisLab,
} from './LanguageSocialLabs.jsx';
import {
  MathProbLab,
  MathConicLab,
  BioTechLab,
  EngRelLab,
  ThaiWriteLab,
  SocPolLab,
} from './ExtraLabs.jsx';
import {
  ThaiCommLab,
  BioBasicCellLab,
  BioBasicHomeoLab,
  BioBasicPlantLab,
  BioBasicGeneLab,
  BioBasicEcoLab,
} from './BioBasicLabs.jsx';

const LAB_MAP = {
  'math-func': MathFuncLab,
  'math-explog': MathExpLogLab,
  'math-geo': MathGeoLab,
  'math-count': MathCountLab,
  'math-prob': MathProbLab,
  'math-conic': MathConicLab,
  'biob-cell': BioBasicCellLab,
  'biob-homeo': BioBasicHomeoLab,
  'biob-plant': BioBasicPlantLab,
  'biob-gene': BioBasicGeneLab,
  'biob-eco': BioBasicEcoLab,
  'phy-eq': PhyEqLab,
  'phy-work': PhyWorkLab,
  'phy-mom': PhyMomLab,
  'phy-proj': PhyProjLab,
  'chem-mole': ChemMoleLab,
  'chem-sol': ChemSolLab,
  'chem-stoich': ChemStoichLab,
  'bio-dna': BioDnaLab,
  'bio-genetics': BioGeneticsLab,
  'bio-tech': BioTechLab,
  'eng-tense': EngTenseLab,
  'eng-passive': EngPassiveLab,
  'eng-cond': EngCondLab,
  'eng-rel': EngRelLab,
  'thai-lang': ThaiLangLab,
  'thai-lit': ThaiLitLab,
  'thai-comm': ThaiCommLab,
  'thai-write': ThaiWriteLab,
  'soc-econ': SocEconLab,
  'soc-lawgis': SocLawGisLab,
  'soc-pol': SocPolLab,
};

export default function LabRenderer({ labId }) {
  const LabComponent = LAB_MAP[labId];
  if (!LabComponent) return null;
  return <LabComponent />;
}
