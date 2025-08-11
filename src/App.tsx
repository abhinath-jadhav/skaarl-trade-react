import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
    Home,
    Layout,
    Login,
    Profile,
    User,
    Orders,
    Tradebook,
    FivePaisaLogin,
    ChartPage,
    Portfolio,
} from "@/ui/pages";
import { HomeSideBar } from "@/ui/Components";
import { useEffect, useState } from "react";

function App(): JSX.Element {
    const [page, setPage] = useState<string>("LOGIN");
    useEffect(() => {
        localStorage.setItem("page", page);
    }, [page]);

    useEffect(() => {
        const socket = new WebSocket("ws://localhost:8000/ms-skaarl-trade/wss");

        socket.onopen = () => {
            console.log("WebSocket connected ✅");
        };

        socket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                console.log("Market data:", data);
            } catch (err) {
                console.error("Invalid JSON:", event.data);
            }
        };

        socket.onerror = (error) => {
            console.error("WebSocket error 🚨", error);
            // Server may have rejected the upgrade (401), but no way to read status
        };

        socket.onclose = (event) => {
            if (event.code === 1006) {
                console.warn("WebSocket closed abnormally. Possibly due to auth failure.");
            } else {
                console.log(`WebSocket closed (code=${event.code})`);
            }
        };

        return () => {
            socket.close();
        };
    }, []);

    return (
        <div className="bg-slate-100 dark:bg-[#151e28] dark:text-slate-50">
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/m/dashboard" element={<HomeSideBar />} />
                        <Route path="/chart" element={<ChartPage />} />
                        {/* <Route path="/login" element={<Login setPage={setPage} />} /> */}
                        {/* <Route path="/five-paisa-login" element={<FivePaisaLogin />} /> */}
                        <Route path="/user" element={<User />}>
                            <Route path="tradebook" element={<Tradebook />} />
                            <Route path="portfolio" element={<Portfolio />} />
                            <Route path="orders" element={<Orders />} />
                            <Route path="profile" element={<Profile />} />
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
            <ToastContainer
                position="bottom-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </div>
    );
}

export default App; 