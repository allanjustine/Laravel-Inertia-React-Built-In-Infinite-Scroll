import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, InfiniteScroll, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard() {
    const { users }: any = usePage().props;
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col items-center justify-center gap-4 rounded-xl p-4">
                <InfiniteScroll data="users" loading={'loading...'}>
                    {users?.data?.map((user: any, index: number) => (
                        <div className="flex flex-col gap-5 border" key={index}>
                            <div className="bg-gray-600 p-5 hover:bg-gray-700">{user.name}</div>
                        </div>
                    ))}
                </InfiniteScroll>
            </div>
        </AppLayout>
    );
}
