import axios from "axios";
import axiosSkaarl from "../utils/api";
import { baseUrl } from "../utils/config";
import { LoginCredentials, AuthResponse, User } from "../types";

const authorise = async (): Promise<any> => {
    let res = null;
    const broker = localStorage.getItem("broker");

    if (broker != null && broker === "upstox") {
        res = await axiosSkaarl.post("/api/v1/auth/upstox/authorise", {});
    } else if (broker === "fivePaisa") {
        res = await axiosSkaarl.get(baseUrl + "/fivepaisa/margin", {});
    }
    if (res != null && res.status === 200) {
        return await res.data;
    }
    return null;
};

const signin = async (form: LoginCredentials): Promise<AuthResponse> => {
    let res = await axios.post(baseUrl + "/auth/sign-in", form);
    if (res != null && res.status === 200) {
        return await res.data;
    }
    return { success: false, message: "Login failed" };
};

const saveUserInfo = async (userinfo: User): Promise<any> => {
    const response = await axiosSkaarl.post("/auth/upstox/userinfo", userinfo);

    if (response.status === 200) {
        return response.data;
    }
    return null;
};

const fivePaisaOtpLogin = async (otp: string): Promise<any> => {
    const response = await axiosSkaarl.post("/fivepaisa/totp", {
        otp: otp,
    });

    if (response.status === 200) {
        return response.data;
    }
    return null;
};

const userLogout = async (): Promise<any> => {
    localStorage.removeItem("LOCAL_JWT");
    const response = await axiosSkaarl.get("/auth/fivepaisa/logout");

    if (response.status === 200) {
        return response.data;
    }
    return null;
};

export { saveUserInfo, authorise, fivePaisaOtpLogin, userLogout, signin }; 