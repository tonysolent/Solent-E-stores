import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  font-family: Arial, sans-serif;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
`;

const Header = styled.h1`
  font-size: 2rem;
  color: #333;
`;

const Footer = styled.footer`
  margin-top: 20px;
  font-size: 0.8rem;
  color: #888;
`;

const Layout = ({ children }) => {
  return (
    <Container>
      <Header>Solent E-Stores</Header>
      {children}
      <Footer>&copy; 2023 Solent E-Stores</Footer>
    </Container>
  );
};

export default Layout;
