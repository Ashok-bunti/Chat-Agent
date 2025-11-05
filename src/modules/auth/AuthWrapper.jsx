import React from 'react';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import PropTypes from 'prop-types';
import AppLogo from '@crema/components/AppLayout/components/AppLogo';

const AuthWrapper = ({ children }) => {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Card
        sx={{
          maxWidth: 900,
          minHeight: { xs: 320, sm: 450 },
          width: '100%',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
        }}
      >
        <Box
          sx={{
            width: { xs: '100%', sm: '50%', lg: '40%' },
            padding: { xs: 5, lg: 10 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <Box sx={{ width: '100%' }}>
            <Box sx={{ mb: { xs: 6, xl: 8 } }}>
              <Box
                sx={{
                  mb: 5,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <AppLogo />
              </Box>
            </Box>
            {children}
          </Box>
        </Box>
        <Box
          sx={{
            width: { xs: '100%', sm: '50%', lg: '60%' },
            position: 'relative',
            display: { xs: 'none', sm: 'block' },
            overflow: 'hidden',
          }}
        >
          <img
            src="../../../public/assets/images/chatboot.png"
            alt="Welcome"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </Box>
      </Card>
    </Box>
  );
};

export default AuthWrapper;

AuthWrapper.propTypes = {
  children: PropTypes.node,
};