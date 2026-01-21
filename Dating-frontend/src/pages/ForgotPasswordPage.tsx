import Header from '../components/forgot-password/Header';
import RecoveryForm from '../components/forgot-password/RecoveryForm';
import VisualContent from '../components/forgot-password/VisualContent';
import Footer from '../components/forgot-password/Footer';

const ForgotPasswordPage = () => {
    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111318] dark:text-white font-display overflow-x-hidden transition-colors duration-200 min-h-screen flex flex-col group/design-root">

            {/* Decorative Backgrounds */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-accent-red/5 rounded-full blur-[120px]"></div>
            </div>

            <div className="layout-container flex h-full grow flex-col">
                <Header />

                <div className="px-6 lg:px-40 flex flex-1 justify-center items-center py-5 lg:py-10">
                    <div className="layout-content-container flex flex-col max-w-[1024px] w-full flex-1">
                        <div className="@container">
                            <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-20 items-center">
                                <RecoveryForm />
                                <VisualContent />
                            </div>
                        </div>
                        <Footer />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
