import React from 'react';
import { MATH_BASIC_INFOGRAPHICS } from './MathBasicInfographics.jsx';
import { MATH_ADD_INFOGRAPHICS } from './MathAddInfographics.jsx';
import { BIO_BASIC_INFOGRAPHICS } from './BioBasicInfographics.jsx';
import { PHYSICS_INFOGRAPHICS } from './PhysicsInfographics.jsx';
import { CHEMISTRY_INFOGRAPHICS } from './ChemistryInfographics.jsx';
import { BIOLOGY_INFOGRAPHICS } from './BiologyInfographics.jsx';
import { ENGLISH_INFOGRAPHICS } from './EnglishInfographics.jsx';
import { THAI_INFOGRAPHICS } from './ThaiInfographics.jsx';
import { SOCIAL_INFOGRAPHICS } from './SocialInfographics.jsx';

export const INFOGRAPHIC_MAP = {
  ...MATH_BASIC_INFOGRAPHICS,
  ...MATH_ADD_INFOGRAPHICS,
  ...BIO_BASIC_INFOGRAPHICS,
  ...PHYSICS_INFOGRAPHICS,
  ...CHEMISTRY_INFOGRAPHICS,
  ...BIOLOGY_INFOGRAPHICS,
  ...ENGLISH_INFOGRAPHICS,
  ...THAI_INFOGRAPHICS,
  ...SOCIAL_INFOGRAPHICS,
};

export default function InfographicRenderer({ topicId, accent }) {
  const InfographicComp = INFOGRAPHIC_MAP[topicId];
  if (!InfographicComp) return null;
  return <InfographicComp accent={accent} />;
}
