import axios from "axios";

const axiosClient = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Request Interceptor: LocalStorage ထဲက token ကို ရှာပြီး ပါလာရင် Authorization Header ထဲ ထည့်ပေးမည်
axiosClient.interceptors.request.use(
    (config) =>
    {
        if (config.url?.includes("/auth/login") ||
            config.url?.includes("/auth/refresh"))
        {
            return config;
        }
        const authStorage = localStorage.getItem("auth-storage");

        if (authStorage)
        {
            try
            {
                const parsed = JSON.parse(authStorage);
                const token = parsed?.state?.accessToken;
                if (token)
                {
                    config.headers.Authorization = `Bearer ${token}`;
                }
            } catch (e)
            {
                console.error("Error parsing auth-storage", e);
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default axiosClient;