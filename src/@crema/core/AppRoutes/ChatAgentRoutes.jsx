import React from 'react';
import { RoutePermittedRole } from '@crema/constants/AppEnums';

const ChatAgent = React.lazy(() => import('../../../modules/chatAgent/index.jsx'));


export const chatAgentConfigs = [
  {
    permittedRole: [RoutePermittedRole.User, RoutePermittedRole.Admin],
    path: '/chat-agent',
    element: <ChatAgent />,
  }
];
