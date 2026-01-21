import { useForgotPassword } from '../../hooks/useForgotPassword';
import { Link } from 'react-router-dom';

const RecoveryForm = () => {
    const { email, status, handleChange, handleSubmit } = useForgotPassword();

    return (
        <div className="flex flex-col gap-8 w-full lg:w-1/2 max-w-[520px]">
            <div className="flex flex-col gap-4 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-red/10 w-fit">
                    <span className="material-symbols-outlined text-accent-red text-sm">lock_reset</span>
                    <span className="text-accent-red text-xs font-bold uppercase tracking-wider">Recovery Mode</span>
                </div>
                <h1 className="text-[#111318] dark:text-white text-5xl lg:text-6xl font-black leading-[1.1] tracking-[-0.033em]">
                    Don't panic,<br /> <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent-red">it happens.</span>
                </h1>
                <h2 className="text-[#616f89] dark:text-gray-400 text-lg font-medium leading-relaxed mt-2">
                    Enter your email below and we'll send you a magic link to get you back into your account. No passwords required.
                </h2>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <label className="flex flex-col w-full group relative">
                    <div className={`flex w-full items-center rounded-full bg-white dark:bg-[#1a2332] border-2 transition-all duration-300 h-16 px-2 shadow-sm ${status === 'error' ? 'border-accent-red' : 'border-[#f0f2f4] dark:border-[#2a3447] focus-within:border-primary focus-within:shadow-glow'
                        }`}>
                        <div className="flex items-center justify-center pl-4 pr-2 text-[#9ca3af]">
                            <span className="material-symbols-outlined text-[24px]">mail</span>
                        </div>
                        <input
                            type="email"
                            value={email}
                            onChange={handleChange}
                            className="flex w-full flex-1 bg-transparent border-none focus:ring-0 text-[#111318] dark:text-white placeholder:text-[#9ca3af] text-lg font-medium h-full px-2 outline-none"
                            placeholder="hello@example.com"
                        />
                        <div className="pr-1 hidden sm:block">
                            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary text-[20px]">arrow_forward</span>
                            </div>
                        </div>
                    </div>
                    {status === 'error' && <p className="text-accent-red text-sm mt-2 ml-4">Please enter a valid email address.</p>}
                </label>

                <button
                    disabled={status === 'loading' || status === 'success'}
                    className="w-full h-16 cursor-pointer flex items-center justify-center rounded-full bg-primary hover:bg-blue-600 disabled:opacity-70 disabled:cursor-not-allowed text-white text-lg font-bold shadow-lg shadow-blue-500/30 active:scale-[0.98] transition-all duration-200"
                >
                    {status === 'loading' ? 'Sending...' : status === 'success' ? 'Link Sent!' : 'Send Reset Link'}
                </button>
            </form>

            <div className="flex items-center justify-center gap-2 pt-2">
                <p className="text-[#616f89] dark:text-gray-400 text-sm font-medium">Remembered your password?</p>
                <Link className="text-primary hover:text-accent-red font-bold text-sm transition-colors decoration-2 underline-offset-4 hover:underline" to="/login">Log in here</Link>
            </div>
        </div>
    );
};

export default RecoveryForm;
