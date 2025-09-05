import * as Font from 'expo-font';

export const loadFonts = () => {
  return Font.loadAsync({
    'SegoeUI-Bold': require('../assets/fonts/fontSegoeUi/Segoe UI Bold.ttf'),
    'SegoeUI-Bold-Italic': require('../assets/fonts/fontSegoeUi/Segoe UI Bold Italic.ttf'),
    'SegoeUI-Italic': require('../assets/fonts/fontSegoeUi/Segoe UI Italic.ttf'),
    'SegoeUI': require('../assets/fonts/fontSegoeUi/Segoe UI.ttf'),
  });
};

export const Fonts = {
  bold: 'SegoeUI-Bold',
  boldItalic: 'SegoeUI-Bold-Italic',
  Italic: 'SegoeUI-Italic',
  normal: 'SegoeUI'
};
