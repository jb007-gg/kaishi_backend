export interface Accessory {
    id: string;
    name: string;
    imageUrl: string;
    price?: number;
    category?: string;
}

export const ALL_ACCESSORIES: Accessory[] = [
    {
        id: 'den-hau-xmen',
        name: 'Đèn hậu xe X-Men',
        imageUrl: '/images/accessories/den-hau-xmen.jpg',
        price: 250000,
        category: 'Đèn'
    },
    {
        id: 'den-hau-s2',
        name: 'Đèn hậu xe S2',
        imageUrl: '/images/accessories/den-hau-s2.jpg',
        price: 220000,
        category: 'Đèn'
    },
    {
        id: 'den-pha-xmen',
        name: 'Đèn pha xe X-Men',
        imageUrl: '/images/accessories/den-pha-xmen.jpg',
        price: 350000,
        category: 'Đèn'
    },
    {
        id: 'den-pha-s2',
        name: 'Đèn pha xe S2',
        imageUrl: '/images/accessories/den-pha-s2.jpg',
        price: 320000,
        category: 'Đèn'
    },
    {
        id: 'bo-nhua-dau-xe-s2',
        name: 'Bộ nhựa đầu xe S2',
        imageUrl: '/images/accessories/bo-nhua-dau-xe-s2.jpg',
        price: 750000,
        category: 'Dàn áo'
    },
    {
        id: 'bo-op-dau-vespa-den-tron',
        name: 'Bộ ốp đầu Vespa đèn tròn',
        imageUrl: '/images/accessories/bo-op-dau-vespa-den-tron.jpg',
        price: 850000,
        category: 'Dàn áo'
    },
    {
        id: 'bo-op-dau-vespa-den-vuong',
        name: 'Bộ ốp đầu Vespa đèn vuông',
        imageUrl: '/images/accessories/bo-op-dau-vespa-den-vuong.jpg',
        price: 820000,
        category: 'Dàn áo'
    },
    {
        id: 'chan-bun-sau-s2',
        name: 'Chắn bùn sau S2',
        imageUrl: '/images/accessories/chan-bun-sau-s2.jpg',
        price: 180000,
        category: 'Khác'
    },
    {
        id: 'sac-60v-20ah',
        name: 'Sạc 60V-20Ah',
        imageUrl: '/images/accessories/sac-60v-20ah.jpg',
        price: 550000,
        category: 'Sạc & Pin'
    },
    {
        id: 'dieu-toc-ic',
        name: 'Điều tốc (IC)',
        imageUrl: '/images/accessories/dieu-toc-ic.jpg',
        price: 950000,
        category: 'Phụ tùng'
    },
    {
        id: 'tay-ga',
        name: 'Tay ga',
        imageUrl: '/images/accessories/tay-ga.jpg',
        price: 150000,
        category: 'Phụ tùng'
    },
    {
        id: 'giuong-gap',
        name: 'Gương gập',
        imageUrl: '/images/accessories/guong-gap.jpg',
        price: 120000,
        category: 'Khác'
    }
];
