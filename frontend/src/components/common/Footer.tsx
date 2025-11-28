import React from 'react';
import FooterLayout from '../layout/Footer';
import { useTheme } from '../../contexts/ThemeContext';

const Footer: React.FC = () => {
  const { isDark } = useTheme();
  return <FooterLayout isDarkMode={isDark} />;
};

export default Footer;