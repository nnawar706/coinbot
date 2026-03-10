import Categories from '@/components/Categories';
import CoinOverview from '@/components/CoinOverview';
import { CategoriesFallback, CoinOverviewFallback, TrendingCoinsFallback } from '@/components/Fallbacks';
import TrendingCoins from '@/components/TrendingCoins';
import { Suspense } from 'react';

const page = () => {

  return (
    <main className='main-container'>
      <section className='home-grid'>
        <Suspense fallback={<CoinOverviewFallback/>}>
          <CoinOverview/>
        </Suspense>

        <Suspense fallback={<TrendingCoinsFallback/>}>
          <TrendingCoins/>
        </Suspense>
      </section>

      <section className='w-full mt-7 space-y-4'>
        <Suspense fallback={<CategoriesFallback/>}>
          <Categories/>
        </Suspense>
      </section>
    </main>
  )
}

export default page
