/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';

jest.mock('@/navigation/AppNavigator', () => {
  const ReactLocal = require('react');
  const { Text } = require('react-native');

  return {
    AppNavigator: () => ReactLocal.createElement(Text, null, 'App Navigator'),
  };
});

import App from '../App';

test('renders app shell correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
