import { getAllProposals } from './actions';
import ProposalsList from '@/components/proposals/ProposalsList';
import SalesPortal from '@/components/sales/SalesPortal';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ProposalsPage() {
  const initialProposals = await getAllProposals();
  
  return (
    <SalesPortal initialView="proposals">
      <ProposalsList initialProposals={initialProposals} />
    </SalesPortal>
  );
}
