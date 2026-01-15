export interface Accessory {
    id: string;
    name: string;
    imageUrl: string;
}

export const ALL_ACCESSORIES: Accessory[] = [
    {
        id: 'den-hau-xmen',
        name: 'Đèn hậu xe X-Men',
        imageUrl: '/images/accessories/den-hau-xmen.jpg'
    },
    {
        id: 'den-hau-s2',
        name: 'Đèn hậu xe S2',
        imageUrl: '/images/accessories/den-hau-s2.jpg'
    },
    {
        id: 'den-pha-xmen',
        name: 'Đèn pha xe X-Men',
        imageUrl: '/images/accessories/den-pha-xmen.jpg'
    },
    {
        id: 'den-pha-s2',
        name: 'Đèn pha xe S2',
        imageUrl: '/images/accessories/den-pha-s2.jpg'
    }
];
