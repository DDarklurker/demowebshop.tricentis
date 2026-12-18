import { PageHolder } from "../abstract/abstract";
import { FooterComponent } from "../components/footerComponent";
import { NotificationComponent } from "../components/notificationComponent";
import { SidebarComponent } from "../components/sidebarComponent";
import { AccountPage } from "../pages/account/accountPage";
import { CheckoutPage } from "../pages/checkout/checkoutPage";
import { FormsPage } from "../pages/formsPage";
import { HomePage } from "../pages/homePage";
import { LoginPage } from "../pages/login/loginPage";
import { RecoverPage } from "../pages/login/recoverPage";
import { RegisterPage } from "../pages/login/registerPage";
import { CategoryPage } from "../pages/products/categoryPage";
import { ComparePage } from "../pages/products/comparePage";
import { Product } from "../pages/products/product";
import { ProductDetailPage } from "../pages/products/productDetailPage";
import { SearchPage } from "../pages/products/searchPage";
import { ShoppingCartPage } from "../pages/shoppingCart/shoppingCartPage";
import { Wishlist } from "../pages/wishlist/wishlistPage";

export class App extends PageHolder {
  readonly homePage = new HomePage(this.page);
  readonly loginPage = new LoginPage(this.page);
  readonly recoverPage = new RecoverPage(this.page);
  readonly registerPage = new RegisterPage(this.page);
  readonly product = new Product(this.page);
  readonly categoryPage = new CategoryPage(this.page);
  readonly productDetailPage = new ProductDetailPage(this.page);
  readonly shoppingCartPage = new ShoppingCartPage(this.page);
  readonly searchPage = new SearchPage(this.page);
  readonly wishlistPage = new Wishlist(this.page);
  readonly comparePage = new ComparePage(this.page);
  readonly checkoutPage = new CheckoutPage(this.page);
  readonly accountPage = new AccountPage(this.page);
  readonly formsPage = new FormsPage(this.page);
  readonly footer = new FooterComponent(this.page);
  readonly sidebar = new SidebarComponent(this.page);
  readonly notification = new NotificationComponent(this.page);
}
