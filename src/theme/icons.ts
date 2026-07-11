import type { FC } from 'react';
import type { ImageSourcePropType } from 'react-native';
import type { SvgProps } from 'react-native-svg';
import CalendarIcon from '@/assets/icons/calendar.svg';
import CartIcon from '@/assets/icons/cart.svg';
import CategoryIcon from '@/assets/icons/category.svg';
import ChatIcon from '@/assets/icons/chat.svg';
import ChevronIcon from '@/assets/icons/chevron.svg';
import DocumentIcon from '@/assets/icons/document.svg';
import HeartIcon from '@/assets/icons/heart.svg';
import HomeIcon from '@/assets/icons/home.svg';
import LocationIcon from '@/assets/icons/location.svg';
import NotificationIcon from '@/assets/icons/notification.svg';
import PaymentIcon from '@/assets/icons/payment.svg';
import PercentIcon from '@/assets/icons/percent.svg';
import ProfileIcon from '@/assets/icons/profile.svg';
import SearchIcon from '@/assets/icons/search.svg';

export const iconImages = {
  home: require('@/assets/icons/home.png') as ImageSourcePropType,
  category: require('@/assets/icons/category.png') as ImageSourcePropType,
  cart: require('@/assets/icons/cart.png') as ImageSourcePropType,
  profile: require('@/assets/icons/profile.png') as ImageSourcePropType,
} as const;

export const icons = {
  home: HomeIcon,
  category: CategoryIcon,
  cart: CartIcon,
  profile: ProfileIcon,
  location: LocationIcon,
  chevron: ChevronIcon,
  search: SearchIcon,
  notification: NotificationIcon,
  calendar: CalendarIcon,
  payment: PaymentIcon,
  heart: HeartIcon,
  percent: PercentIcon,
  document: DocumentIcon,
  chat: ChatIcon,
} as const satisfies Record<string, FC<SvgProps>>;

export type AppIconName = keyof typeof icons;
