import React from 'react';
import { Platform } from 'react-native';
import { getFocusedRouteNameFromRoute, type RouteProp } from '@react-navigation/native';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';
import type { NativeBottomTabIcon } from '@react-navigation/bottom-tabs/unstable';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BookDetailsScreen } from '@/features/books/screens/BookDetailsScreen';
import { CategoryScreen } from '@/features/category/screens/CategoryScreen';
import { CategorySearchScreen } from '@/features/category/screens/CategorySearchScreen';
import { CartScreen } from '@/features/cart/screens/CartScreen';
import { CheckoutScreen } from '@/features/checkout/screens/CheckoutScreen';
import { HomeScreen } from '@/features/home/screens/HomeScreen';
import { VendorsScreen } from '@/features/home/screens/VendorsScreen';
import { NotificationDetailScreen } from '@/features/notifications/screens/NotificationDetailScreen';
import { NotificationsScreen } from '@/features/notifications/screens/NotificationsScreen';
import { OrderConfirmationScreen } from '@/features/orders/screens/OrderConfirmationScreen';
import { OrderStatusScreen } from '@/features/orders/screens/OrderStatusScreen';
import { OrderSuccessScreen } from '@/features/orders/screens/OrderSuccessScreen';
import { AddressScreen } from '@/features/profile/screens/AddressScreen';
import { FavoritesScreen } from '@/features/profile/screens/FavoritesScreen';
import { HelpCenterScreen } from '@/features/profile/screens/HelpCenterScreen';
import { MyAccountScreen } from '@/features/profile/screens/MyAccountScreen';
import { OffersScreen } from '@/features/profile/screens/OffersScreen';
import { OrderHistoryScreen } from '@/features/profile/screens/OrderHistoryScreen';
import { ProfileScreen } from '@/features/profile/screens/ProfileScreen';
import { useAppSelector } from '@/store/hooks';
import { selectCartItemCount } from '@/features/cart/selectors';
import { iconImages } from '@/theme/icons';
import { colors } from '@/theme/tokens';
import type {
  CartStackParamList,
  CategoryStackParamList,
  HomeStackParamList,
  MainTabParamList,
  ProfileStackParamList,
} from '@/navigation/types';

const Tab = createNativeBottomTabNavigator<MainTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const CategoryStack = createNativeStackNavigator<CategoryStackParamList>();
const CartStack = createNativeStackNavigator<CartStackParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

const stackScreenOptions = {
  headerShown: false,
  contentStyle: { backgroundColor: '#FFFFFF' },
};

const TAB_ROOT_ROUTES: Record<keyof MainTabParamList, string> = {
  HomeTab: 'Home',
  CategoryTab: 'Category',
  CartTab: 'Cart',
  ProfileTab: 'Profile',
};

function tabBarVisibleForRoute(
  tabName: keyof MainTabParamList,
  route: RouteProp<MainTabParamList, keyof MainTabParamList>,
) {
  const focused = getFocusedRouteNameFromRoute(route) ?? TAB_ROOT_ROUTES[tabName];
  return focused === TAB_ROOT_ROUTES[tabName];
}

function homeTabIcon({ focused }: { focused: boolean }): NativeBottomTabIcon {
  return Platform.select({
    ios: { type: 'sfSymbol', name: focused ? 'house.fill' : 'house' },
    default: { type: 'image', source: iconImages.home },
  }) as NativeBottomTabIcon;
}

function categoryTabIcon({ focused }: { focused: boolean }): NativeBottomTabIcon {
  return Platform.select({
    ios: { type: 'sfSymbol', name: focused ? 'square.grid.2x2.fill' : 'square.grid.2x2' },
    default: { type: 'image', source: iconImages.category },
  }) as NativeBottomTabIcon;
}

function cartTabIcon({ focused }: { focused: boolean }): NativeBottomTabIcon {
  return Platform.select({
    ios: { type: 'sfSymbol', name: focused ? 'cart.fill' : 'cart' },
    default: { type: 'image', source: iconImages.cart },
  }) as NativeBottomTabIcon;
}

function profileTabIcon({ focused }: { focused: boolean }): NativeBottomTabIcon {
  return Platform.select({
    ios: { type: 'sfSymbol', name: focused ? 'person.fill' : 'person' },
    default: { type: 'image', source: iconImages.profile },
  }) as NativeBottomTabIcon;
}

const bookDetailsOptions = {
  headerShown: false,
  animation: 'none' as const,
  gestureEnabled: true,
};

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={stackScreenOptions}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
      <HomeStack.Screen name="Vendors" component={VendorsScreen} />
      <HomeStack.Screen name="Notifications" component={NotificationsScreen} />
      <HomeStack.Screen name="NotificationDetail" component={NotificationDetailScreen} />
      <HomeStack.Screen
        name="BookDetails"
        component={BookDetailsScreen}
        options={bookDetailsOptions}
      />
    </HomeStack.Navigator>
  );
}

function CategoryStackNavigator() {
  return (
    <CategoryStack.Navigator screenOptions={stackScreenOptions}>
      <CategoryStack.Screen
        name="Category"
        component={CategoryScreen}
        options={
          Platform.OS === 'ios'
            ? {
                headerShown: true,
                title: 'Category',
                headerSearchBarOptions: {
                  placeholder: 'Search books, authors...',
                },
              }
            : { headerShown: false }
        }
      />
      <CategoryStack.Screen name="CategorySearch" component={CategorySearchScreen} />
      <CategoryStack.Screen
        name="BookDetails"
        component={BookDetailsScreen}
        options={bookDetailsOptions}
      />
    </CategoryStack.Navigator>
  );
}

function CartStackNavigator() {
  return (
    <CartStack.Navigator screenOptions={stackScreenOptions}>
      <CartStack.Screen name="Cart" component={CartScreen} />
      <CartStack.Screen name="Checkout" component={CheckoutScreen} />
      <CartStack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
      <CartStack.Screen name="OrderStatus" component={OrderStatusScreen} />
      <CartStack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
    </CartStack.Navigator>
  );
}

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator screenOptions={stackScreenOptions}>
      <ProfileStack.Screen name="Profile" component={ProfileScreen} />
      <ProfileStack.Screen name="MyAccount" component={MyAccountScreen} />
      <ProfileStack.Screen name="Address" component={AddressScreen} />
      <ProfileStack.Screen name="Favorites" component={FavoritesScreen} />
      <ProfileStack.Screen name="OrderHistory" component={OrderHistoryScreen} />
      <ProfileStack.Screen name="HelpCenter" component={HelpCenterScreen} />
      <ProfileStack.Screen name="Offers" component={OffersScreen} />
      <ProfileStack.Screen
        name="BookDetails"
        component={BookDetailsScreen}
        options={bookDetailsOptions}
      />
    </ProfileStack.Navigator>
  );
}

export function MainTabNavigator() {
  const cartCount = useAppSelector(selectCartItemCount);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarBlurEffect: Platform.OS === 'ios' ? 'systemChromeMaterial' : undefined,
        tabBarLabelStyle: {
          fontSize: 13,
        },
      }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={({ route }) => ({
          title: 'Home',
          tabBarIcon: homeTabIcon,
          tabBarStyle: {
            display: tabBarVisibleForRoute('HomeTab', route) ? 'flex' : 'none',
          },
        })}
      />
      <Tab.Screen
        name="CategoryTab"
        component={CategoryStackNavigator}
        options={({ route }) =>
          Platform.OS === 'ios'
            ? {
                tabBarSystemItem: 'search' as const,
                tabBarStyle: {
                  display: tabBarVisibleForRoute('CategoryTab', route) ? 'flex' : 'none',
                },
              }
            : {
                title: 'Category',
                tabBarIcon: categoryTabIcon,
                tabBarStyle: {
                  display: tabBarVisibleForRoute('CategoryTab', route) ? 'flex' : 'none',
                },
              }
        }
      />
      <Tab.Screen
        name="CartTab"
        component={CartStackNavigator}
        options={({ route }) => ({
          title: 'Cart',
          tabBarIcon: cartTabIcon,
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.danger,
          },
          tabBarStyle: {
            display: tabBarVisibleForRoute('CartTab', route) ? 'flex' : 'none',
          },
        })}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStackNavigator}
        options={({ route }) => ({
          title: 'Profile',
          tabBarIcon: profileTabIcon,
          tabBarStyle: {
            display: tabBarVisibleForRoute('ProfileTab', route) ? 'flex' : 'none',
          },
        })}
      />
    </Tab.Navigator>
  );
}
