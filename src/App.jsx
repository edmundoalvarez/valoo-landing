import "./App.css";
import Reordering from "./components/Reordering";

export default function App() {
    return (
        <div className="min-h-screen bg-secondary-500 text-center p-10 flex flex-col items-center justify-center">
            {/* h1 oculto visualmente pero accesible para screen readers */}
            <h1 className="sr-only">Valoo</h1>

            <div className="fixed inset-0 flex items-center justify-center">
                <div className="animated-border-box-glow rounded-[7px] z-0 absolute w-fit h-fit overflow-hidden"></div>
                <div className="animated-border-box rounded-[10px] z-0 absolute w-fit h-fit overflow-hidden p-20">
                    <div className="flex flex-col items-center justify-center gap-20">
                        <img
                            src="/logo-valoo.svg"
                            alt="Logo de Valoo"
                            className="w-80 h-auto"
                        />

                        <div class="flex flex-col items-center justify-center gap-8">
                            <h2 className="text-4xl font-bold text-white">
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
