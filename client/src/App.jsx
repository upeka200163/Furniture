import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import { SignIn, SignUp, ForgotPassword } from './pages/AuthPages'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Checkout from './pages/Checkout'
import Account from './pages/Account'
import Orders from './pages/Orders'
import PaymentResult from './pages/PaymentResult'
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))
export default function App(){return <BrowserRouter><Navbar/><Routes>
 <Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/product/:id" element={<ProductDetails/>}/><Route path="/signin" element={<SignIn/>}/><Route path="/signup" element={<SignUp/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/><Route path="/cart" element={<Cart/>}/><Route path="/wishlist" element={<Wishlist/>}/>
 <Route element={<ProtectedRoute/>}><Route path="/checkout" element={<Checkout/>}/><Route path="/payment/result" element={<PaymentResult/>}/><Route path="/account" element={<Account/>}/><Route path="/orders" element={<Orders/>}/></Route>
 <Route element={<ProtectedRoute admin/>}><Route path="/admin" element={<Suspense fallback={<main className="section empty-state">Loading dashboard…</main>}><AdminDashboard/></Suspense>}/></Route>
 <Route path="*" element={<main className="section empty-state"><h1>Page not found</h1><a href="/">Back to home</a></main>}/>
 </Routes><Footer/></BrowserRouter>}
