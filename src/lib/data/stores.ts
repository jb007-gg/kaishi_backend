
export interface Store {
    id: string;
    name: string;
    address: string;
    province: string;
    phone: string;
    image: string;
}

export const ALL_STORES: Store[] = [
    {
        id: 'my-hanh',
        name: 'Đại lý xe điện Mỹ Hạnh',
        address: 'Hiệp Hòa, Bắc Giang',
        province: 'Bắc Giang',
        phone: '0373.459.999',
        image: '/images/anhbiadaily.webp',
    },
    {
        id: 'man-hien',
        name: 'Đại lý xe điện Mẫn Hiền',
        address: 'TDP 5A, TT. Phố Ràng, Bảo Yên, Lào Cai',
        province: 'Lào Cai',
        phone: '0943.163.277',
        image: '/images/anhbiadaily.webp',
    },
    {
        id: 'phong-nhi-a',
        name: 'Đại lý xe điện Phong Nhi - A',
        address: 'Trần Phú, Đình Bảng, Từ Sơn, Bắc Ninh',
        province: 'Bắc Ninh',
        phone: '0968.700.113',
        image: '/images/anhbiadaily.webp',
    },
    {
        id: 'hoang-nga-a',
        name: 'Đại lý xe điện Hoàng Ngà - A',
        address: 'TDP My Điền, TT. Nham Biền, Yên Dũng, Bắc Giang',
        province: 'Bắc Giang',
        phone: '0983.845.507',
        image: '/images/anhbiadaily.webp',
    },
    {
        id: 'duc-vinh',
        name: 'Đại lý xe điện Đức Vinh',
        address: 'Phố Lim, Tiên Du, Bắc Ninh',
        province: 'Bắc Ninh',
        phone: '0975.292.886',
        image: '/images/anhbiadaily.webp',
    },
    {
        id: 'ngoc-quy',
        name: 'Đại lý xe điện Ngọc Quý',
        address: 'QL37, Thôn Gốc Vối, Lão Hộ, Yên Dũng, Bắc Giang',
        province: 'Bắc Giang',
        phone: '0964.994.991',
        image: '/images/anhbiadaily.webp',
    },
    {
        id: 'tien-thinh',
        name: 'Đại lý xe điện Tiến Thịnh',
        address: 'Đường 18, Ch Phố Mới, Quế Võ, Bắc Ninh',
        province: 'Bắc Ninh',
        phone: '0963.834.999',
        image: '/images/anhbiadaily.webp',
    },
    {
        id: 'hoang-nga-b',
        name: 'Đại lý xe điện Hoàng Ngà - B',
        address: 'Thôn Trung, Nội Hoàng, Yên Dũng, Bắc Giang',
        province: 'Bắc Giang',
        phone: '0353.914.776',
        image: '/images/anhbiadaily.webp',
    }
];

export const ALL_PROVINCES = Array.from(new Set(ALL_STORES.map(store => store.province))).sort();
