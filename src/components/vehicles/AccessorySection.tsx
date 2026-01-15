'use client';

import { Card, CardContent } from "@/components/ui/card";
import { ALL_ACCESSORIES } from "@/lib/data/accessories";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AccessorySection() {
    const accessoriesToShow = ALL_ACCESSORIES.slice(0, 4);

    return (
        <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
                        Phụ kiện xe
                    </h2>
                    <Link href="/accessories" className="flex items-center text-sm font-semibold text-primary hover:underline">
                        XEM THÊM <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {accessoriesToShow.map(accessory => (
                        <div key={accessory.id} className="group text-center">
                            <Link href={`/accessories/${accessory.id}`}>
                                <Card className="bg-white dark:bg-black rounded-lg shadow-sm overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                                    <CardContent className="p-0">
                                        <div className="aspect-square relative bg-white flex items-center justify-center">
                                            <Image
                                                src={accessory.imageUrl}
                                                alt={accessory.name}
                                                fill
                                                className="object-contain p-4"
                                                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 25vw"
                                            />
                                        </div>
                                    </CardContent>
                                </Card>
                                <h3 className="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                    {accessory.name}
                                </h3>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
