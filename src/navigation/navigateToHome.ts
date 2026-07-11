import {
  CommonActions,
  StackActions,
  type NavigationProp,
  type ParamListBase,
} from '@react-navigation/native';
import { navigationRef } from '@/navigation/navigationRef';

export function navigateToHome(navigation?: NavigationProp<ParamListBase>) {
  let tabNav: NavigationProp<ParamListBase> | undefined;
  let current: NavigationProp<ParamListBase> | undefined = navigation;

  while (current) {
    if (current.getState()?.routeNames?.includes('HomeTab')) {
      tabNav = current;
      break;
    }
    current = current.getParent();
  }

  if (tabNav) {
    tabNav.navigate('HomeTab', { screen: 'Home' });
  } else if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.navigate({
        name: 'MainTabs',
        params: {
          screen: 'HomeTab',
          params: { screen: 'Home' },
        },
      }),
    );
  }

  if (navigation?.canGoBack()) {
    navigation.dispatch(StackActions.popToTop());
  }
}
