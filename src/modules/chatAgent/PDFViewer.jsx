import {
    Drawer,
    Box,
    Typography,
    IconButton,
    Stack,
    useTheme,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";

const PDFViewer = ({ open, onClose, pdfUrl, onDownloadPdf }) => {
    const theme = useTheme();
    
    return (
        <Drawer anchor="right" open={open} onClose={onClose} sx={{ zIndex: 1400 }}>
            <Box sx={{ 
                width: { xs: "95vw", sm: 900 }, 
                height: "100vh", 
                p: 2, 
                bgcolor: theme.palette.mode === 'dark' 
                    ? theme.palette.background.default 
                    : "#f9f9f9" 
            }}>
                <Header 
                    pdfUrl={pdfUrl} 
                    onDownloadPdf={onDownloadPdf} 
                    onClose={onClose} 
                />
                <PDFContent pdfUrl={pdfUrl} />
            </Box>
        </Drawer>
    );
}

const Header = ({ pdfUrl, onDownloadPdf, onClose }) => {
    const theme = useTheme();
    
    return (
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Typography variant="h6" sx={{ color: theme.palette.text.primary }}>
                PDF Viewer
            </Typography>
            <Stack direction="row" spacing={1}>
                <IconButton
                    onClick={() => {
                        const filename = pdfUrl?.split('/').pop() || 'document.pdf';
                        onDownloadPdf(pdfUrl, filename);
                    }}
                    sx={{ color: theme.palette.text.primary }}
                >
                    <DownloadIcon />
                </IconButton>
                <IconButton onClick={onClose} sx={{ color: theme.palette.text.primary }}>
                    ✕
                </IconButton>
            </Stack>
        </Stack>
    );
};

const PDFContent = ({ pdfUrl }) => {
    const theme = useTheme();
    
    if (!pdfUrl) {
        return (
            <Typography sx={{ color: theme.palette.text.secondary }}>
                No PDF URL available for this source.
            </Typography>
        );
    }

    return (
        <iframe
            title="PDF Viewer"
            src={pdfUrl}
            style={{ 
                width: "100%", 
                height: "calc(100vh - 80px)", 
                border: "none", 
                borderRadius: 8 
            }}
        />
    );
};

export default PDFViewer;