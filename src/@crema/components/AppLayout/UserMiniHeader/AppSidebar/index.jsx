import { useState } from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import AppScrollbar from '../../../AppScrollbar';
import MainSidebar from '../../components/MainSidebar';
import Drawer from '@mui/material/Drawer';
import VerticalNav from '../../components/VerticalNav';
import UserMiniHeaderSidebarWrapper from './UserMiniHeaderSidebarWrapper';
import AppSidebarFooter from '../../UserHeader/AppSidebarFooter';
import { useLayoutContext } from '@crema/context/AppContextProvider/LayoutContextProvider';
import { Box, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

const AppSidebar = ({ variant = '', position = 'left', ...props }) => {
  const { footer, footerType } = useLayoutContext();
  const [isDesktopOpen, setIsDesktopOpen] = useState(false);

  const handleToggleDesktopDrawer = () => {
    setIsDesktopOpen(!isDesktopOpen);
  };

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
        sx={{
          display: { lg: 'none', xs: 'block' },
          '& .MuiDrawer-paper': {
            width: '280px',
          },
        }}
      >
        <UserMiniHeaderSidebarWrapper className="user-mini-header-sidebar">
          <MainSidebar>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              height: '100%',
              minHeight: '100vh'
            }}>
              <Box sx={{ 
                flex: 1,
                minHeight: 0, 
                overflow: 'hidden' 
              }}>
                <AppScrollbar
                  sx={{
                    py: 2,
                    height: '100%',
                  }}
                >
                  <VerticalNav routesConfig={props.routesConfig} />
                </AppScrollbar>
              </Box>

              <Box sx={{ 
                flexShrink: 0,
                overflow: 'hidden' 
              }}>
                <AppSidebarFooter />
              </Box>
            </Box>
          </MainSidebar>
        </UserMiniHeaderSidebarWrapper>
      </Drawer>

      <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
        <IconButton
          onClick={handleToggleDesktopDrawer}
          sx={{
            position: 'fixed',
            left: isDesktopOpen ? '280px' : '0px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 1301,
            backgroundColor: 'primary.main',
            color: 'white',
            borderRadius: '0 50% 50% 0',
            width: '40px',
            height: '40px',
            transition: 'left 0.3s ease',
            boxShadow: 3,
            '&:hover': {
              backgroundColor: 'primary.dark',
            },
          }}
        >
          {isDesktopOpen ? <ChevronLeftIcon /> : <MenuIcon />}
        </IconButton>

        <Drawer
          variant="persistent"
          anchor={position}
          open={isDesktopOpen}
          sx={{
            width: isDesktopOpen ? '280px' : 0,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: '280px',
              boxSizing: 'border-box',
              position: 'fixed',
              height: 'calc(100vh - 70px)',
              top: '70px',
              left: 0,
              transition: 'transform 0.3s ease',
              borderRight: '1px solid',
              borderColor: 'divider',
              zIndex: 1300,
              overflow: 'hidden', 
            },
          }}
        >
          <UserMiniHeaderSidebarWrapper className="user-mini-header-sidebar">
            <MainSidebar>
              <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%', 
                minHeight: 'calc(100vh - 70px)' 
              }}>
                <Box sx={{ 
                  flex: 1,
                  minHeight: 0, 
                  overflow: 'hidden' 
                }}>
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

                <Box sx={{ 
                  flexShrink: 0,
                  overflow: 'hidden' 
                }}>
                  <AppSidebarFooter />
                </Box>
              </Box>
            </MainSidebar>
          </UserMiniHeaderSidebarWrapper>
        </Drawer>
      </Box>
    </>
  );
};

export default AppSidebar;

AppSidebar.propTypes = {
  position: PropTypes.string,
  routesConfig: PropTypes.array,
  variant: PropTypes.string,
  toggleNavCollapsed: PropTypes.func,
  isNavCollapsed: PropTypes.bool,
};