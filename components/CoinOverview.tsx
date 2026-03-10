import { fetcher } from '@/lib/actions/coingecko.actions';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';

const CoinOverview = async () => {
    const [coin] = await Promise.all([
        fetcher<CoinDetailsData>('/coins/bitcoin', {
            dex_pair_format: 'symbol'
        })
    ]);
    
    return (
        <div id='coin-overview'>
            <div className='header pt-2'>
                <Image src={coin.image.large}
                alt={coin.symbol} height={56} width={56}/>
                <div className='info'>
                    <p>{coin.name}</p>
                    <h1>{formatCurrency(coin.market_data.current_price.usd)}</h1>
                </div>
            </div>
        </div>
    )
}

export default CoinOverview
