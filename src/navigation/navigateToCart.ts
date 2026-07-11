import {
  CommonActions,
  StackActions,
  type NavigationProp,
  type ParamListBase,
} from '@react-navigation/native';
import { navigationRef } from '@/navigation/navigationRef';

export function navigateToCart(navigation?: NavigationProp<ParamListBase>) {
  let tabNav: NavigationProp<ParamListBase> | undefined;
  let current: NavigationProp<ParamListBase> | undefined = navigation;

  while (current) {
    if (current.getState()?.routeNames?.includes('CartTab')) {
      tabNav = current;
      break;
    }
    current = current.getParent();
  }

  if (tabNav) {
    tabNav.navigate('CartTab', { screen: 'Cart' });
  } else if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.navigate({
        name: 'MainTabs',
        params: {
          screen: 'CartTab',
          params: { screen: 'Cart' },
        },
      }),
    );
  }

  if (navigation?.canGoBack()) {
    navigation.dispatch(StackActions.pop());
  }
}
