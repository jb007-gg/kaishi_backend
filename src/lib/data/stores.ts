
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
        id: 'another-store-1',
        name: 'Đại lý Kaishi Hà Đông',
        address: '123 Quang Trung, Hà Đông, Hà Nội',
        province: 'Hà Nội',
        phone: '0987.654.321',
        image: '/images/anhbiadaily.webp',
    },
    {
        id: 'another-store-2',
        name: 'Đại lý Kaishi Cầu Giấy',
        address: '456 Xuân Thủy, Cầu Giấy, Hà Nội',
        province: 'Hà Nội',
        phone: '0912.345.678',
        image: '/images/anhbiadaily.webp',
    },
     {
        id: 'another-store-3',
        name: 'Đại lý Kaishi Bắc Ninh 2',
        address: '101 Nguyễn Văn Cừ, TP. Bắc Ninh',
        province: 'Bắc Ninh',
        phone: '0977.123.456',
        image: '/images/anhbiadaily.webp',
    }
];

export const ALL_PROVINCES = Array.from(new Set(ALL_STORES.map(store => store.province))).sort();
