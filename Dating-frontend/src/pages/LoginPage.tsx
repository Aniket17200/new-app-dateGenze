
import VisualSide from '../components/login/VisualSide';
import LoginForm from '../components/login/LoginForm';
import Navbar from '../components/Navbar';

const LoginPage = () => {
    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111318] dark:text-white transition-colors duration-200 min-h-screen flex flex-col font-display">
            <Navbar />

            <main className="flex-1 flex w-full h-full min-h-screen">
                <VisualSide />
                <LoginForm />
            </main>
        </div>
    );
};

export default LoginPage;
