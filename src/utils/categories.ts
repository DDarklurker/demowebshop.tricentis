import type { CatalogComponent } from "../components/catalogComponent";

type CatalogTab = Extract<keyof CatalogComponent, `${string}Tab`>;

export interface Category {
  name: string;
  url: string;
  tab: CatalogTab;
  /** Tab of the parent category: a subcategory is visible in the menu only after opening it. */
  parentTab?: CatalogTab;
  breadcrumb: string;
}

export const parentCategories: (Category & { subCategories: string[] })[] = [
  {
    name: "Computers",
    url: "/computers",
    tab: "computersTab",
    breadcrumb: "Home / Computers",
    subCategories: ["Desktops", "Notebooks", "Accessories"],
  },
  {
    name: "Electronics",
    url: "/electronics",
    tab: "electronicsTab",
    breadcrumb: "Home / Electronics",
    subCategories: ["Camera, photo", "Cell phones"],
  },
];

export const productCategories: Category[] = [
  { name: "Books", url: "/books", tab: "booksTab", breadcrumb: "Home / Books" },
  {
    name: "Desktops",
    url: "/desktops",
    tab: "desktopsTab",
    parentTab: "computersTab",
    breadcrumb: "Home / Computers / Desktops",
  },
  {
    name: "Notebooks",
    url: "/notebooks",
    tab: "notebooksTab",
    parentTab: "computersTab",
    breadcrumb: "Home / Computers / Notebooks",
  },
  {
    name: "Accessories",
    url: "/accessories",
    tab: "accessoriesTab",
    parentTab: "computersTab",
    breadcrumb: "Home / Computers / Accessories",
  },
  {
    name: "Camera, photo",
    url: "/camera-photo",
    tab: "cameraPhotoTab",
    parentTab: "electronicsTab",
    breadcrumb: "Home / Electronics / Camera, photo",
  },
  {
    name: "Cell phones",
    url: "/cell-phones",
    tab: "cellPhonesTab",
    parentTab: "electronicsTab",
    breadcrumb: "Home / Electronics / Cell phones",
  },
  {
    name: "Apparel & Shoes",
    url: "/apparel-shoes",
    tab: "apparelShoesTab",
    breadcrumb: "Home / Apparel & Shoes",
  },
  {
    name: "Digital downloads",
    url: "/digital-downloads",
    tab: "digitalDownloadsTab",
    breadcrumb: "Home / Digital downloads",
  },
  { name: "Jewelry", url: "/jewelry", tab: "jewelryTab", breadcrumb: "Home / Jewelry" },
  { name: "Gift Cards", url: "/gift-cards", tab: "giftCardsTab", breadcrumb: "Home / Gift Cards" },
];
