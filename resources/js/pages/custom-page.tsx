import { Head, useForm, usePage } from '@inertiajs/react';
import { store, index } from '@/routes/custom-page';
import { useEcho } from "@laravel/echo-react";

export default function CustomPage() {
    const params = new URLSearchParams(window.location.search);
    const { auth } = usePage().props;
    const { user } = auth;
    const id = params.get('id');

    const { setData, data, submit, errors, } = useForm({
        user_id: '',
        title: '',
        content: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setData((prev: any) => ({ ...prev, user_id: user.id }));
        submit(store(), {
            onSuccess: () => {
                setData({
                    user_id: '',
                    title: '',
                    content: '',
                });
            }
        });
    };

    if (errors.content && errors.title) {
        console.log(errors);
    }

    useEcho(
        `custom.${id}`,
        ".custom.created",
        (e) => {
            alert("chanel")
        },
    );


    return (
        <>
            <Head title="Custom Page" />

            <h1 className="sr-only">Custom Page</h1>

            <div className="space-y-6 mt-10 flex flex-col items-center justify-center mb-4 md:flex-row md:items-center">
                <div style={{ boxShadow: "1px 5px 10px rgba(0,0,0,0.1)" }} className='p-4 bg-slate-100 min-w-100 rounded-xl'>
                    <h1 className='text-3xl mb-6 text-center'>Custom Form</h1>
                    <form onSubmit={handleSubmit} className='flex flex-col gap-8'>
                        <div className='w-full'>
                            <input value={data.title} onChange={(e) => setData('title', e.target.value)} type="text" placeholder='Title' className='w-full p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent' />
                            <p className='text-red-500 text-sm'>{errors.title}</p>
                        </div>
                        <div className='w-full'> <input value={data.content} onChange={(e) => setData('content', e.target.value)} type="content" placeholder='Content' className='w-full p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent' />
                            <p className='text-red-500 text-sm'>{errors.content}</p>
                        </div>
                        <div className='w-full'>
                            <button type='submit' className='w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors duration-300 cursor-pointer'>Submit</button>
                            {false && <p className='text-green-500 text-sm mt-2'>Custom page created successfully!</p>}
                        </div>
                    </form>
                </div>
            </div>

        </>
    );
}

CustomPage.layout = {
    breadcrumbs: [
        {
            title: 'Custom Page',
            href: index(),
        },
    ],
};
