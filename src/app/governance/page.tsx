import type { Metadata } from 'next';
import { GovernanceHero } from '@/components/governance/GovernanceHero';
import { GovernanceWorkbench } from '@/components/governance/GovernanceSections';
import {
  GovernanceDebatesHub,
  GovernanceChartersAndBriefs,
} from '@/components/governance/GovernanceInsights';

export const metadata: Metadata = {
  title: 'Islamic Governance & Siyasah Shariyyah',
  description:
    'Focused editorial hub on Islamic political thought, Shura, justice, economic gradualism (Tadrij), and accountability.',
};

export default function GovernancePage() {
  return (
    <>
      <GovernanceHero />
      <GovernanceWorkbench />
      <GovernanceDebatesHub />
      <GovernanceChartersAndBriefs />
    </>
  );
}
