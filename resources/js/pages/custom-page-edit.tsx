import { Head,useForm } from '@inertiajs/react';
import { edit, update } from '@/routes/custom-page';
import { useState } from 'react';

export default function CustomPage({ custom }: { custom: { id: string, title: string, content: string } }) {
     const [isSuccess, setIsSuccess] = useState<boolean>(false);
        const { setData, data, submit, errors, } = useForm({
            title: custom.title,
            content: custom.content,
        });
    
        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            console.log(data);
            submit(update(custom.id), {
                onSuccess: () => {
                    setIsSuccess(true);
                    setData({
                        title: data.title,
                        content: data.content,
                    });
                }
            });
        };
    
        if (errors.content && errors.title) {
            console.log(errors);
        }

    return (
        <>
            <Head title="Custom Page" />

            <div className="space-y-6 mt-10 flex flex-col items-center justify-center mb-4 md:flex-row md:items-center">
                <div style={{ boxShadow: "1px 5px 10px rgba(0,0,0,0.1)" }} className='p-4 bg-slate-100 min-w-100 rounded-xl'>
                    <h1 className='text-3xl mb-6 text-center'>Custom Form</h1>
                    <form onSubmit={handleSubmit} className='flex flex-col gap-8'>
                        <div className='w-full'>
                            <input value={data.title} onChange={(e) => setData('title', e.target.value)} type="text" placeholder='Title' className='w-full p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent' />
                            <p className='text-red-500 text-sm'>{errors.title}</p>
                        </div>
                        <div className='w-full'>
                            <input value={data.content} onChange={(e) => setData('content', e.target.value)} type="content" placeholder='Content' className='w-full p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent' />
                            <p className='text-red-500 text-sm'>{errors.content}</p>
                        </div>
                        <div className='w-full'>
                            <button type='submit' className='w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors duration-300 cursor-pointer'>Submit</button>
                            {isSuccess && <p className='text-green-500 text-sm mt-2'>Custom page updated successfully!</p>}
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
            title: 'Custom Page Edit',
            href: edit(),
        },
    ],
};
