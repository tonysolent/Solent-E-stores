// pages/_app.js
import { createGlobalStyle, ThemeProvider } from 'styled-components';

// Define the Facebook-like theme
const theme = {
  colors: {
    primary: '#1877F2', // Facebook blue
    secondary: '#1877F2', // Facebook blue
    text: '#1C1E21', // Dark gray for text
    background: '#F0F2F5', // Light gray for background
  },
  fonts: {
    main: 'Arial, sans-serif', // You can change the font to match Facebook's if you have it
  },
};

// Global styles
const GlobalStyle = createGlobalStyle`
  body {
    font-family: ${(props) => props.theme.fonts.main};
    background-color: ${(props) => props.theme.colors.background};
    color: ${(props) => props.theme.colors.text};
    margin: 0;
    padding: 0;
  }
`;

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

export default MyApp;
