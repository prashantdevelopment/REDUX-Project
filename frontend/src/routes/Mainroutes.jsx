
import { Route, Routes } from 'react-router-dom'
import { lazy } from 'react'

const Register= lazy(() => import('../pages/Register'))
const Login= lazy(() => import('../pages/Login'))
const Products= lazy(() => import('../pages/Products'))

const UserProfile= lazy(() => import('../pages/users/UserProfile'))
const CreateProduct = lazy(() => import('../pages/admin/CreateProduct'))
const ProductDetails = lazy(() => import('../pages/admin/ProductDetails'))
const PageNotFound = lazy(() => import('../pages/PageNotFound'))
const AuthWrapper = lazy(() => import('./AuthWrapper'))
const Cart = lazy(() => import('../pages/Cart'))


const Mainroutes = () => {
    
  return (
    <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        
        <Route path="/admin/create-product" element={<AuthWrapper><CreateProduct /></AuthWrapper>} />
        <Route path="/admin/user-profile" element={<AuthWrapper><UserProfile /></AuthWrapper>} />
        <Route path="/product/:id" element={<AuthWrapper><ProductDetails /></AuthWrapper>} />
        <Route path="/cart" element={<AuthWrapper><Cart /></AuthWrapper>} />

        
        <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}

export default Mainroutes