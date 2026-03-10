import { fetcher } from '@/lib/actions/coingecko.actions';
import Link from 'next/link';
import Image from 'next/image';
import { cn, formatCurrency, formatPercentage } from '@/lib/utils';
import { TrendingDown, TrendingUp } from 'lucide-react';
import DataTable from './DataTable';
import { TrendingCoinsFallback } from './Fallbacks';

const TrendingCoins = async () => {
    const columns: DataTableColumn<TrendingCoin>[] = [
        {
            header: 'Name',
            cellClassName: 'name-cell',
            cell: (coin) => {
                const item = coin.item

                return (
                    <Link href={`/coins/${item.id}`}>
                        <Image src={item.large} alt={item.name} width={36} height={36}/>
                        <p>{item.name}</p>
                    </Link>
                )
            }
        },
        {
            header: '24h Change',
            cellClassName: 'change-cell',
            cell: (coin) => {
                const item = coin.item;
                const isUp = item.data.price_change_percentage_24h.usd > 0

                return (
                    <div className={cn('price-change', isUp ? 'text-green-500' : 'text-red-500')}>
                        <p className='flex items-center'>
                            {formatPercentage(item.data.price_change_percentage_24h.usd)}
                            {isUp ? (<TrendingUp width={16} height={16}/>): (<TrendingDown width={16} height={16}/>)}
                        </p>
                    </div>
                )
            }
        },
        {
            header: 'Price',
            cellClassName: 'price-cell',
            cell: (coin) => formatCurrency(coin.item.data.price)
        }
    ]

    try {
        const coinList = await fetcher<{ coins: TrendingCoin[] }>('/search/trending', undefined, 300);
    
        return (
            <div id='trending-coins'>
                <h4>Trending Coins</h4>

                <DataTable
                    data={coinList?.coins.slice(0, 6) || []}
                    columns={columns}
                    rowKey={(coin) => coin.item.id}
                    tableClassName='trending-coins-table'
                    headerCellClassName='py-3!'
                    bodyCellClassName='py-2!'
                />
            </div>
        )
    } catch (error) {
        console.log('Unable to fetch trending coins:', error);

        return <TrendingCoinsFallback/>
    }
}

export default TrendingCoins
