import type { NavigatorScreenParams } from '@react-navigation/native';

export type BookDetailsParams = {
  bookId: string;
  title?: string;
  coverColor?: string;
  coverImageUrl?: string;
  sourceLayout?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  Vendors: undefined;
  Notifications: undefined;
  NotificationDetail: { id: string; title: string; body: string; type: string };
  BookDetails: BookDetailsParams;
};

export type CategoryStackParamList = {
  Category: { q?: string } | undefined;
  CategorySearch: undefined;
  BookDetails: BookDetailsParams;
};

export type CartStackParamList = {
  Cart: undefined;
  Checkout: undefined;
  OrderConfirmation: { orderId: string };
  OrderStatus: { orderId: string };
  OrderSuccess: { orderId: string };
};

export type ProfileStackParamList = {
  Profile: undefined;
  MyAccount: undefined;
  Address: undefined;
  Favorites: undefined;
  OrderHistory: undefined;
  HelpCenter: undefined;
  Offers: undefined;
  BookDetails: BookDetailsParams;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList> | undefined;
  CategoryTab: NavigatorScreenParams<CategoryStackParamList> | undefined;
  CartTab: NavigatorScreenParams<CartStackParamList> | undefined;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList> | undefined;
};
