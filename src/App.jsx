import "./App.css";
import Reordering from "./components/Reordering";

export default function App() {
    return (
        <div className="min-h-screen bg-secondary-500 text-center p-10 flex flex-col items-center justify-center">
            {/* h1 oculto visualmente pero accesible para screen readers */}
            <h1 className="sr-only">Valoo</h1>

            <div className="fixed inset-0 flex items-center justify-center m-20">
                <div className="animated-border-box-glow rounded-[7px] z-0 absolute w-fit h-fit overflow-hidden m-10"></div>
                <div className="animated-border-box rounded-[10px] z-0 absolute w-fit h-fit overflow-hidden p-14 md:p-20 lg:p-30">
                    <div className="flex flex-col items-center justify-center gap-14 md:gap-30">
                        <img
                            src="/logo-valoo.svg"
                            alt="Logo de Valoo"
                            className="w-60 md:w-60 h-auto"
                        />

                        <div class="flex flex-col items-center justify-center gap-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-white">
                                Próximamente
                            </h2>
                            <Reordering />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
