import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const CodeExplanation = ({ explanation }) => {  
    return (
        <div className='w-full bg-green-100 p-4 rounded-lg shadow-sm'>
            <h2 className='text-lg font-bold text-green-800'>Code Explanation</h2>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{explanation}</ReactMarkdown>
        </div>
    );
};

export default CodeExplanation;