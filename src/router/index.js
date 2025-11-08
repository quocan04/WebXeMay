import { createRouter, createWebHistory } from "vue-router";
import TrangHome from '../components/TrangHome.vue'
import Phankhoilon from '../components/Phankhoilon.vue'
import Taycon from '../components/Taycon.vue'
import Tayga from '../components/Tayga.vue'
import Xeso from '../components/Xeso.vue'
import login from '../components/LoginCompo.vue'
import payment from '../components/ThanhToan.vue'
import detail from '../components/ProductDetail.vue'
import user from '../components/UserAvatar.vue'
import CartPage from '../pages/CartPage.vue'


const routes = [
  { path: '/', name: 'Home', component: TrangHome },
  { path: '/xeso', name: 'Xeso', component: Xeso },
  { path: '/phankhoilon', name: 'PhanKhoiLon', component: Phankhoilon },

  // Route chi tiết sản phẩm (có 2 tham số: type và id)
  {
    path: '/:type/:id',
    name: 'ProductDetail',
    component: detail,
    props: true // truyền params thành props vào component
  }
,
    { path: '/taycon',component: Taycon},
    { path: '/tayga',component: Tayga},
    { path: '/xeso', component: Xeso },
    { path: '/login', name :'Login', component: login },
    {path: '/payment', name :'Payment', component: payment },
    {path: '/detail', name :'Detail', component: detail },
    {path: '/user', name :'UserAvatar', component: user },
    {path: '/cart', name :'CartCompo', component: CartPage },
  ]
const router = createRouter({
    history: createWebHistory(),
    routes
});
export default router