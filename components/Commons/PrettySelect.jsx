export default function PrettySelect( { children, className, text, ...props } ) {
    return <select 
        className={`   
        px-4 py-1 outline-none text-white rounded-lg border-2 transition-colors duration-100 border-solid w-40
        bg-slate-700 border-slate-800 
        focus:border-slate-600 
        disabled:bg-slate-800 disabled:border-slate-700/50 ${className}
        `}
        {...props}
    >
        {children}
    </select>
}