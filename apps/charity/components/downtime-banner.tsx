import { Box, GlobalStyles, Typography } from '@mui/material';
import React from 'react';

// Midnight on January 3, 2027 (Pacific time). The banner hides itself after this.
const HIDE_AT = Date.UTC(2027, 0, 3, 8);

export const DowntimeBanner: React.FC = () => {
  if (Date.now() >= HIDE_AT) return null;

  return (
    <>
      {/* The site toolbar is fixed to the top of the window and would cover the
          banner. Keep it in the page flow, and drop the spacer below it. */}
      <GlobalStyles
        styles={{
          'nav.MuiAppBar-root': { position: 'sticky' },
          'nav.MuiAppBar-root ~ div > .MuiToolbar-root': { display: 'none' },
        }}
      />
      <Box
        role="status"
        sx={{
          background: (theme) => theme.palette.text.blue.darker,
          color: (theme) => theme.palette.text.white,
          px: 2,
          py: 1,
          textAlign: 'center',
        }}
      >
        <Typography variant="body2">
          <b>Planned downtime:</b> charity.games will be offline from Wednesday,
          December 30, for up to 3 days while we move to a new home. Your
          account and prizes will be here when we are back.
        </Typography>
      </Box>
    </>
  );
};
