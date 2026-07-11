jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

jest.mock('react-native-gesture-handler', () => {
  const React = require('react');
  const { View } = require('react-native');

  const Mock = React.forwardRef((props, ref) =>
    React.createElement(View, { ...props, ref }),
  );

  return {
    Swipeable: Mock,
    DrawerLayout: Mock,
    State: {},
    ScrollView: Mock,
    Slider: Mock,
    Switch: Mock,
    TextInput: Mock,
    ToolbarAndroid: Mock,
    ViewPagerAndroid: Mock,
    DrawerLayoutAndroid: Mock,
    WebView: Mock,
    NativeViewGestureHandler: Mock,
    TapGestureHandler: Mock,
    FlingGestureHandler: Mock,
    ForceTouchGestureHandler: Mock,
    LongPressGestureHandler: Mock,
    PanGestureHandler: Mock,
    PinchGestureHandler: Mock,
    RotationGestureHandler: Mock,
    RawButton: Mock,
    BaseButton: Mock,
    RectButton: Mock,
    BorderlessButton: Mock,
    FlatList: Mock,
    gestureHandlerRootHOC: Component => Component,
    Directions: {},
    GestureHandlerRootView: View,
  };
});

jest.mock('react-native-css-interop', () => {
  const React = require('react');

  return {
    cssInterop: Component => Component,
    remapProps: Component => Component,
    createInteropElement: React.createElement,
  };
});
