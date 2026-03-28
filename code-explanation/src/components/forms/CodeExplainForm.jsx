import { useActionState, useState } from "react";
import { explainCode } from "../../actions";
import CodeExplanation from "../CodeExplanation";
import ErrorMessage from "../ErroeMessage";

const CodeExplainForm = () => {
   const [formState, formAction, isPending] = useActionState(explainCode, null);
   const [code, setCode] = useState("");
   const [language, setLanguage] = useState("javascript");




    return (
        <div className='w-full max-w-5xl mx-auto flex flex-col gap-4'>
            <form action={formAction} className='w-full bg-white p-6 rounded-lg shadow-md'>
                <div className='mb-4'>
                    <label htmlFor='language' className='block text-sm font-semibold text-gray-700'>Language:</label>
                    <select
                        id='language'
                        name='language'
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
                    >
                        <option value='javascript'>JavaScript</option>
                        <option value='python'>Python</option>
                        <option value='java'>Java</option>
                        <option value='c++'>C++</option>
                        <option value='c#'>C#</option>
                    </select>
                </div>
                <div className='mb-4'>
                    <label htmlFor='code' className='block text-sm font-semibold text-gray-700'>Code:</label>
                    <textarea
                        id='code'
                        name='code'
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder='Enter your code here'
                        className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
                        rows={10}
                    />
                </div>
                <div className='mb-4'>
                    <button type='submit' disabled={isPending} className='w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm'>{isPending ? "Explaining..." : "Explain"}</button>
                </div>
            </form>
            {isPending ? (
                <p className='text-center text-gray-500'>Thinking...</p>
            ) : (
                <>
                    {formState?.success && <CodeExplanation explanation={formState.data.explanation} />}
                    {formState?.error && <ErrorMessage error={formState.error} />}
                </>
            )}
        </div>
    );
};

export default CodeExplainForm;