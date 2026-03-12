import type {Link} from '../../../../types';
import {Box, Link as MuiLink, Typography} from '@mui/material';

interface Props {
    link: Link
}

const LabelLink: React.FC<Props> = ({link}) => {
    const fullUrl = `http://localhost:8000/links/${link.shortUrl}`;

    return (
        <>
            {link.shortUrl &&
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', mt: 4 }}>
                  <Typography variant="h6" component="p" sx={{ fontWeight: 'bold', textAlign: 'center', mb: 2 }}>Your link now looks like this:</Typography>
                  <MuiLink
                      href={fullUrl}
                      target='_blank'
                  >
                      {fullUrl}
                  </MuiLink>
                </Box>
            }
        </>
    );
};

export default LabelLink;