// import React from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import AppScrollbar from '../../../AppScrollbar';
import MainSidebar from '../../components/MainSidebar';
import Drawer from '@mui/material/Drawer';
import VerticalNav from '../../components/VerticalNav';
import UserHeaderSidebarWrapper from './UserHeaderSidebarWrapper';
import AppSidebarFooter from '../AppSidebarFooter';
import { useLayoutContext } from '@crema/context/AppContextProvider/LayoutContextProvider';
import { Box } from '@mui/material';

const AppSidebar = ({ variant = '', position = 'left', ...props }) => {
  const { footer, footerType } = useLayoutContext();

  return (
    <>
      <Drawer
        anchor={position}
        open={props.isNavCollapsed}
        onClose={props.toggleNavCollapsed}
        classes={{
          root: clsx(variant),
          paper: clsx(variant),
        }}
        sx={{ position: 'absolute', display: { lg: 'none', xs: 'block' } }}
      >
        <UserHeaderSidebarWrapper className="user-header-sidebar">
          <MainSidebar>
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Box sx={{ flex: '0 0 60%', overflow: 'hidden' }}>
                <AppScrollbar
                  sx={{
                    py: 2,
                    height: '100%',
                  }}
                >
                  <VerticalNav routesConfig={props.routesConfig} />
                </AppScrollbar>
              </Box>

              <Box sx={{ flex: '0 0 40%', overflow: 'auto' }}>
                <AppSidebarFooter />
              </Box>
            </Box>
          </MainSidebar>
        </UserHeaderSidebarWrapper>
      </Drawer>

      <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
        <UserHeaderSidebarWrapper className="user-header-sidebar">
          <MainSidebar>
            <Box sx={{
              display: 'flex',
              flexDirection: 'column',
              height: 'calc(100vh - 71px)'
            }}>
              <Box sx={{ flex: '0 0 60%', overflow: 'hidden' }}>
                <AppScrollbar
                  className={clsx({
                    'has-footer-fixed': footer && footerType === 'fixed',
                  })}
                  sx={{
                    py: 2,
                    height: '100%',
                  }}
                >
                  <VerticalNav routesConfig={props.routesConfig} />
                </AppScrollbar>
              </Box>

              <Box sx={{ flex: '0 0 40%', overflow: 'auto' }}>
                <AppSidebarFooter />
              </Box>
            </Box>
          </MainSidebar>
        </UserHeaderSidebarWrapper>
      </Box>
    </>
  );
};

export default AppSidebar;

AppSidebar.propTypes = {
  position: PropTypes.string,
  variant: PropTypes.string,
  routesConfig: PropTypes.array,
  toggleNavCollapsed: PropTypes.func,
  isNavCollapsed: PropTypes.bool,
};