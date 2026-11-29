import { Page } from "@playwright/test";
import { ProductsPage } from "../pages/produitPage";
import { PanierPage } from "../pages/panierPage";

export const pageFixture = {
  // @ts-ignore
  page: undefined as Page,
  // @ts-ignore
  productsPage: undefined as ProductsPage,
  // @ts-ignore
  panierPage: undefined as PanierPage,
  // @ts-ignore
  checkoutPage: undefined as CheckoutPage,
  // @ts-ignore
  logoutPage: undefined as LogoutPage,
};