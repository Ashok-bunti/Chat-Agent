import {
    Box,
    Paper,
    Typography,
    IconButton,
    Stack,
    useTheme,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DownloadIcon from "@mui/icons-material/Download";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import ThumbDownOutlinedIcon from "@mui/icons-material/ThumbDownOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Grid, Card, CardContent } from "@mui/material";
import AppCard from '../../@crema/components/AppCard/index'
import { useState } from 'react';

const ChatMessage = ({ message, onCopy, onDownload, onOpenPdf }) => {
    const { type, text, sources } = message;
    const theme = useTheme();

    const UserMessage = () => (
        <Box sx={{ py: 4, px: 3 }}>
            <Box sx={{ maxWidth: 800, mx: "auto" }}>
                <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
                    <Paper
                        elevation={0}
                        sx={{
                            bgcolor: theme.palette.mode === 'dark'
                                ? theme.palette.background.default
                                : "white",
                            px: 3,
                            py: 1.5,
                            borderRadius: "18px",
                            maxWidth: "85%",
                        }}
                    >
                        <Typography
                            sx={{
                                color: theme.palette.text.primary,
                                fontSize: 15,
                                lineHeight: 1.6,
                            }}
                        >
                            {text}
                        </Typography>
                    </Paper>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
                    <IconButton
                        size="small"
                        sx={{ color: theme.palette.text.secondary }}
                        onClick={() => onCopy(text)}
                    >
                        <ContentCopyIcon fontSize="small" />
                    </IconButton>
                </Box>
            </Box>
        </Box>
    );

    const AssistantMessage = () => (
        <Box sx={{ py: 4, px: 3 }}>
            <Box sx={{ maxWidth: 800, mx: "auto" }}>
                <Typography
                    sx={{
                        color: theme.palette.text.primary,
                        fontSize: 15,
                        lineHeight: 1.7,
                        whiteSpace: "pre-wrap",
                        mb: 2,
                    }}
                >
                    {text}
                </Typography>

                <ActionButtons text={text} onCopy={onCopy} onDownload={onDownload} />
                <SourcesSection sources={sources} onOpenPdf={onOpenPdf} />
            </Box>
        </Box>
    );

    const ActionButtons = ({ text, onCopy, onDownload }) => (
        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }} onClick={() => onCopy(text)}>
                <ContentCopyIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }} onClick={() => onDownload(text)}>
                <DownloadIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
                <ThumbUpOutlinedIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
                <ThumbDownOutlinedIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
                <RefreshIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
                <MoreHorizIcon fontSize="small" />
            </IconButton>
        </Stack>
    );

    const SourcesSection = ({ sources, onOpenPdf }) => {
        if (!sources || sources.length === 0) return null;

        return (
            <Box sx={{ mt: 3 }}>
                <Typography
                    variant="subtitle2"
                    sx={{
                        color: theme.palette.text.primary,
                        mb: 2,
                        fontWeight: 600,
                        fontSize: 16
                    }}
                >
                    Sources ({sources.length})
                </Typography>
                <Grid container spacing={2}>
                    {sources.map((source, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            <SourceCard
                                source={source}
                                index={index}
                                onOpenPdf={onOpenPdf}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Box>
        );
    };

    const SourceCard = ({ source, index, onOpenPdf }) => {
        const [expanded, setExpanded] = useState(false);

        const handleOpenPdf = (e) => {
            e.stopPropagation();
            onOpenPdf(source);
        };

        const handleExpandClick = (e) => {
            e.stopPropagation();
            setExpanded(!expanded);
        };

        return (
            <AppCard
                sx={{
                    height: expanded ? 'auto' : '120px',
                    minHeight: '120px',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                }}
                onClick={handleExpandClick}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        mb: 2,
                        flexShrink: 0,
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 15,
                            fontWeight: 600,
                            color: theme.palette.text.primary,
                            lineHeight: 1.4,
                            flex: 1,
                            pr: 1,
                        }}
                    >
                        {source.heading ??
                            source.equipment_filename ??
                            `Source ${index + 1}`}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <IconButton
                            size="small"
                            onClick={handleOpenPdf}
                            sx={{
                                color: theme.palette.primary.main,
                                padding: "4px",
                                "&:hover": {
                                    backgroundColor: theme.palette.mode === 'dark'
                                        ? 'rgba(144, 202, 249, 0.16)'
                                        : "rgba(25, 118, 210, 0.08)",
                                },
                            }}
                        >
                            <OpenInNewIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                            size="small"
                            onClick={handleExpandClick}
                            sx={{
                                color: theme.palette.text.secondary,
                                padding: "4px",
                                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.3s ease',
                                "&:hover": {
                                    backgroundColor: theme.palette.action.hover,
                                },
                            }}
                        >
                            <ExpandMoreIcon fontSize="small" />
                        </IconButton>
                    </Box>
                </Box>

                <Box sx={{
                    display: "flex",
                    gap: 1.5,
                    mb: expanded ? 2 : 0,
                    flexWrap: "wrap",
                    flexShrink: 0,
                }}>
                    <Box
                        sx={{
                            border: `1px solid ${theme.palette.primary.main}`,
                            bgcolor: theme.palette.mode === 'dark'
                                ? 'rgba(144, 202, 249, 0.16)'
                                : "#e3f2fd",
                            color: theme.palette.mode === 'dark'
                                ? theme.palette.primary.light
                                : "#0d47a1",
                            px: 1.5,
                            py: 0.5,
                            borderRadius: "6px",
                            fontSize: 12,
                            fontWeight: 600,
                            display: "inline-flex",
                            alignItems: "center",
                        }}
                    >
                        Page {source.page ?? source.page_number ?? "-"}
                    </Box>

                    <Box
                        sx={{
                            border: theme.palette.mode === 'dark'
                                ? `1px solid ${theme.palette.secondary.main}`
                                : "1px solid #7b1fa2",
                            bgcolor: theme.palette.mode === 'dark'
                                ? 'rgba(206, 147, 216, 0.16)'
                                : "#f3e5f5",
                            color: theme.palette.mode === 'dark'
                                ? theme.palette.secondary.light
                                : "#4a0072",
                            px: 1.5,
                            py: 0.5,
                            borderRadius: "6px",
                            fontSize: 12,
                            fontWeight: 600,
                            display: "inline-flex",
                            alignItems: "center",
                        }}
                    >
                        Score: {Number(source.similarity_score ?? 0).toFixed(2)}
                    </Box>
                </Box>

                {expanded && (
                    <Box sx={{
                        mt: 'auto',
                        flexGrow: 1,
                        animation: 'fadeIn 0.3s ease',
                        '@keyframes fadeIn': {
                            from: { opacity: 0 },
                            to: { opacity: 1 }
                        }
                    }}>
                        <Typography
                            variant="body2"
                            sx={{
                                color: theme.palette.text.secondary,
                                fontSize: 13,
                                lineHeight: 1.5,
                                mb: 2,
                                wordBreak: "break-word",
                            }}
                        >
                            {source.excerpt || "No excerpt available"}
                        </Typography>

                        <Typography
                            variant="caption"
                            sx={{
                                color: theme.palette.text.disabled,
                                fontSize: 11,
                                display: 'block',
                                borderTop: `1px solid ${theme.palette.divider}`,
                                pt: 1,
                            }}
                        >
                            Make: {source.make ?? "-"} • Model: {source.model ?? "-"} • File:{" "}
                            {source.source_file ?? source.equipment_filename ?? "-"}
                        </Typography>
                    </Box>
                )}
            </AppCard>
        );
    };

    return type === "user" ? <UserMessage /> : <AssistantMessage />;
}

export default ChatMessage;