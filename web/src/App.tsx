import {BrowserRouter, Route, Routes} from "react-router-dom";
import HomePage from "./public-page/Home.tsx";
import ProductsPage from "./product/ProductsPage.tsx";
import ReviewPage from "./review/ReviewPage.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import LoginPage from "./login/LoginPage.tsx";
import ContactPage from "./contact/ContactPage.tsx";
import OrderPage from "./order/OrderPage.tsx";
import AuthGuard from "./auth/api/AuthGuard.tsx";
import ProductDetailPage from "./product/ProductDetailPage.tsx";
import UserProfile from "./profile/UserProfile.tsx";
import StaffProfile from "./staff/StaffProfile.tsx";
import CreateProductPage from "./staff/CreateProductPage.tsx";
import EditProductPage from "./staff/EditProductPage.tsx";
import AdminProfile from "./admin/AdminProfile.tsx";
import SignUpPage from "./signup/SignUpPage.tsx";

const queryClient = new QueryClient();

export default function App() {
    return (
        <>
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<HomePage/>}/>
                        <Route path="/products" element={<ProductsPage/>}/>
                        <Route path="/reviews" element={<ReviewPage/>}/>
                        <Route path="/login" element={<LoginPage/>}/>
                        <Route path="/contact" element={<ContactPage/>}/>
                        <Route path="/view-detail/:id"  element={<ProductDetailPage/>}/>
                        <Route path="/profile" element={<UserProfile />} />
                        <Route path="/sign-up" element={<SignUpPage />} />

                        <Route element={<AuthGuard allowedRoles={["ROLE_STAFF","ROLE_ADMIN"]} />}>
                            <Route path="/staff-profile" element={<StaffProfile />} />
                            <Route path="/create-product" element={<CreateProductPage />} />
                            <Route path="/edit-product/:id" element={<EditProductPage />} />
                        </Route>

                        <Route element={<AuthGuard allowedRoles={["ROLE_ADMIN"]} />}>
                            <Route path="/admin-profile" element={<AdminProfile />} />
                        </Route>

                        <Route element={<AuthGuard />}>
                            <Route path="/order" element={<OrderPage />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </QueryClientProvider>
        </>
    )
        ;
}