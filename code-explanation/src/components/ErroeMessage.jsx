const ErrorMessage = ({ error }) => {
    return (
        <div className='w-full'>
            <p className='text-center text-red-800 bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm w-full whitespace-pre-wrap break-words'>
                {error}
            </p>
        </div>
    );
};

export default ErrorMessage;