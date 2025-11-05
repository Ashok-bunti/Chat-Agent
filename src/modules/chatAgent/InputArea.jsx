import { useState, useRef } from "react";
import { 
    Paper, 
    TextField, 
    IconButton, 
    Menu, 
    MenuItem, 
    Box,
    Typography,
    useTheme
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import MicIcon from "@mui/icons-material/Mic";
import GraphicEqIcon from "@mui/icons-material/GraphicEq";
import AddIcon from "@mui/icons-material/Add";
import PhotoIcon from "@mui/icons-material/Photo";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";

 const InputArea =({
    query,
    setQuery,
    handleKeyPress,
    textFieldRef,
    loading,
    callAskApi,
    showSendButton = false
}) =>{
    const [anchorEl, setAnchorEl] = useState(null);
    const fileInputRef = useRef(null);
    const theme = useTheme();

    const handleAddClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handlePhotosClick = () => {
        fileInputRef.current?.click();
        handleMenuClose();
    };

    const handleFilesClick = () => {
        fileInputRef.current?.click();
        handleMenuClose();
    };

    const handleFileChange = (event) => {
        const files = event.target.files;
        if (files && files.length > 0) {
            console.log("Files selected:", files);
        }
    };

    const menuItems = [
        {
            icon: <PhotoIcon fontSize="small" />,
            text: "Photos & Images",
            onClick: handlePhotosClick
        },
        {
            icon: <InsertDriveFileIcon fontSize="small" />,
            text: "Files & Documents",
            onClick: handleFilesClick
        }
    ];

    return (
        <>
            <Paper
                elevation={0}
                sx={{
                    display: "flex",
                    alignItems: "center",
                    bgcolor: theme.palette.mode === 'dark' 
                        ? theme.palette.background.paper 
                        : "white",
                    border: `1px solid ${theme.palette.mode === 'dark' 
                        ? theme.palette.divider 
                        : '#d1d5db'}`,
                    borderRadius: "24px",
                    px: 2,
                    py: 1.5,
                    transition: "all 0.2s",
                    "&:focus-within": {
                        borderColor: "#10a37f",
                        boxShadow: "0 0 0 3px rgba(16, 163, 127, 0.1)"
                    }
                }}
            >
                <IconButton 
                    size="small" 
                    sx={{ color: theme.palette.text.secondary }}
                    onClick={handleAddClick}
                >
                    <AddIcon />
                </IconButton>
                
                <TextField
                    fullWidth
                    multiline
                    maxRows={6}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Ask anything"
                    variant="standard"
                    inputRef={textFieldRef}
                    InputProps={{
                        disableUnderline: true,
                        sx: {
                            color: theme.palette.text.primary,
                            fontSize: 16,
                            px: 2,
                            "& ::placeholder": {
                                color: theme.palette.text.secondary,
                                opacity: 1
                            }
                        }
                    }}
                />
                
                <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
                    <MicIcon />
                </IconButton>
                
                <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
                    <GraphicEqIcon />
                </IconButton>

                {showSendButton && query.trim() && (
                    <IconButton
                        onClick={callAskApi}
                        disabled={loading}
                        sx={{
                            ml: 1,
                            bgcolor: theme.palette.mode === 'dark' 
                                ? theme.palette.primary.main 
                                : "#202123",
                            color: "white",
                            width: 32,
                            height: 32,
                            "&:hover": {
                                bgcolor: theme.palette.mode === 'dark' 
                                    ? theme.palette.primary.dark 
                                    : "#000000"
                            },
                            "&:disabled": {
                                bgcolor: theme.palette.action.disabledBackground,
                                color: theme.palette.action.disabled
                            }
                        }}
                    >
                        <SendIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                )}
            </Paper>

            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
                multiple
                accept="image/*,.pdf,.doc,.docx,.txt" 
            />

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
                transformOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
                sx={{
                    '& .MuiPaper-root': {
                        borderRadius: '12px',
                        boxShadow: theme.palette.mode === 'dark'
                            ? '0 4px 20px rgba(0,0,0,0.5)'
                            : '0 4px 20px rgba(0,0,0,0.1)',
                        minWidth: '200px',
                        mt: 1
                    }
                }}
            >
                {menuItems.map((item, index) => (
                    <MenuItem
                        key={index}
                        onClick={item.onClick}
                        sx={{
                            py: 1.5,
                            px: 2,
                            '&:hover': {
                                backgroundColor: theme.palette.action.hover
                            }
                        }}
                    >
                        <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: 2,
                            color: theme.palette.text.primary
                        }}>
                            <Box sx={{ color: theme.palette.text.secondary }}>
                                {item.icon}
                            </Box>
                            <Typography variant="body2" sx={{ fontSize: '14px' }}>
                                {item.text}
                            </Typography>
                        </Box>
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
}

export default InputArea;