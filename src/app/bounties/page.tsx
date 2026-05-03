import { getBounties, seedDummyBounty, resetBounties } from './actions';
import BountyBoard from '@/components/bounties/BountyBoard';
import SalesPortal from '@/components/sales/SalesPortal';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function BountiesPage() {
  const initialBounties = await getBounties();
  
  return (
    <SalesPortal initialView="bounties">
      <div className="relative h-full flex flex-col">
        <div className="absolute top-8 right-8 z-50 flex gap-2">
          <form action={seedDummyBounty}>
            <button 
              type="submit"
              className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 hover:text-amber-500 border border-zinc-800 hover:border-amber-500/50 bg-zinc-950/50 px-3 py-1.5 rounded-lg transition-colors"
            >
              Generate Test Contract
            </button>
          </form>
          <form action={resetBounties}>
            <button 
              type="submit"
              className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 hover:text-red-500 border border-zinc-800 hover:border-red-500/50 bg-zinc-950/50 px-3 py-1.5 rounded-lg transition-colors"
            >
              Reset Demo
            </button>
          </form>
        </div>
        <BountyBoard initialBounties={initialBounties} />
      </div>
    </SalesPortal>
  );
}
