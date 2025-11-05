import { useEffect, useRef, useState } from "react";
import {
    Box,
    Typography,
    Snackbar,
    Alert,
    useTheme,
} from "@mui/material";
import ChatMessage from "./ChatMessage";
import PDFViewer from "./PDFViewer";
import InputArea from "./InputArea";
import { useAuthUser } from '../../@crema/hooks/AuthHooks';
import { useFilterContext } from './FilterContext';

const ChatAskWithSources = () => {
    const { user } = useAuthUser();
    const { getFilterPayload } = useFilterContext();
    const theme = useTheme();
    
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [snack, setSnack] = useState(null);
    const [chatHistory, setChatHistory] = useState([]);
    const [pdfDrawerOpen, setPdfDrawerOpen] = useState(false);
    const [pdfUrl, setPdfUrl] = useState("");
    const chatEndRef = useRef(null);
    const textFieldRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatHistory]);

    const callAskApi = async () => {
        if (!query.trim()) return;

        const userMessage = {
            type: "user",
            text: query,
            timestamp: new Date().toISOString()
        };

        setChatHistory(prev => [...prev, userMessage]);
        const currentQuery = query;
        setQuery("");
        setLoading(true);

        try {
            const filterPayload = getFilterPayload();
            const payload = {
                query: currentQuery,
                ...filterPayload
            };

            console.log("Sending payload:", payload); // Debug log to verify the payload

            const res = await fetch("https://dc.techtidesoft.com/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await res.json();

            const assistantMessage = {
                type: "assistant",
                text: data.response ?? "I apologize, but I couldn't generate a response.",
                sources: data.sources ?? [],
                timestamp: new Date().toISOString()
            };

            setChatHistory(prev => [...prev, assistantMessage]);
        } catch (err) {
            console.error(err);
            const errorMessage = {
                type: "assistant",
                text: "I apologize, but I encountered an error. Please try again.",
                sources: [],
                timestamp: new Date().toISOString()
            };
            setChatHistory(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            callAskApi();
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setSnack({ severity: "success", message: "Copied to clipboard" });
    };

    const downloadResponse = (text) => {
        const blob = new Blob([text], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `response_${Date.now()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        setSnack({ severity: "success", message: "Response downloaded" });
    };

    const openPdf = async (source) => {
        if (source.file_url) {
            setPdfUrl(source.file_url);
            setPdfDrawerOpen(true);
            return;
        }

        try {
            const encoded = encodeURIComponent(source.source_file || source.equipment_filename || "");
            const url = `https://dc.techtidesoft.com/api/pdf?filename=${encoded}.pdf`;
            const head = await fetch(url, { method: "GET" });
            if (head.ok) {
                setPdfUrl(url);
                setPdfDrawerOpen(true);
            } else {
                setSnack({ severity: "error", message: "PDF not found" });
            }
        } catch (err) {
            console.error(err);
            setSnack({ severity: "error", message: "Error fetching PDF" });
        }
    };

    const downloadPdf = async (url, filename) => {
        if (!url) {
            setSnack({ severity: "error", message: "No PDF URL available" });
            return;
        }

        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to fetch PDF');

            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = filename || `document_${Date.now()}.pdf`;
            link.style.display = "none";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(blobUrl);

            setSnack({ severity: "success", message: "PDF downloaded successfully" });
        } catch (err) {
            console.error("Download error:", err);
            setSnack({ severity: "error", message: "Failed to download PDF" });
        }
    };

    const renderEmptyState = () => (
        <Box sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            px: 3,
            mt: -25
        }}>
            <Typography
                variant="h4"
                sx={{
                    color: theme.palette.text.primary,
                    mb: 4,
                    fontWeight: 400,
                    fontSize: { xs: "24px", sm: "32px" },
                }}
            >
                <Box component="span" sx={{ 
                    color: theme.palette.mode === 'dark' 
                        ? theme.palette.primary.light 
                        : "#1773b8", 
                    fontWeight: 600 
                }}>
                    {user.displayName ? user.displayName : "Hii"}
                </Box>
                {`, what are you working on?`}
            </Typography>

            <Box sx={{ width: "100%", maxWidth: 800 }}>
                <InputArea
                    query={query}
                    setQuery={setQuery}
                    handleKeyPress={handleKeyPress}
                    textFieldRef={textFieldRef}
                    loading={loading}
                    callAskApi={callAskApi}
                    showSendButton={false}
                />
            </Box>
        </Box>
    );

    const renderChatInterface = () => (
        <>
            <Box sx={{
                flex: 1,
                overflow: "auto",
                display: "flex",
                flexDirection: "column",
                pb: "140px"
            }}>
                <Box sx={{ flex: 1 }}>
                    {chatHistory.map((msg, idx) => (
                        <ChatMessage
                            key={idx}
                            message={msg}
                            onCopy={copyToClipboard}
                            onDownload={downloadResponse}
                            onOpenPdf={openPdf}
                        />
                    ))}

                    {loading && (
                        <Box sx={{ py: 4, px: 3 }}>
                            <Box sx={{ maxWidth: 800, mx: "auto" }}>
                                <Box sx={{ display: "flex", gap: 1 }}>
                                    {[0, 0.2, 0.4].map((delay, index) => (
                                        <Box
                                            key={index}
                                            sx={{
                                                width: 8,
                                                height: 8,
                                                borderRadius: "50%",
                                                bgcolor: theme.palette.mode === 'dark' 
                                                    ? theme.palette.action.disabled 
                                                    : "#b4b4b4",
                                                animation: `pulse 1.5s ease-in-out ${delay}s infinite`
                                            }}
                                        />
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    )}
                    <div ref={chatEndRef} />
                </Box>
            </Box>

            <Box sx={{
                p: 3,
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 10,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: theme.palette.mode === 'dark' 
                    ? theme.palette.background.default 
                    : "#f9f9f9",
            }}>
                <Box sx={{ width: "100%", maxWidth: 800 }}>
                    <InputArea
                        query={query}
                        setQuery={setQuery}
                        handleKeyPress={handleKeyPress}
                        loading={loading}
                        callAskApi={callAskApi}
                        showSendButton={true}
                    />

                    <Typography
                        variant="caption"
                        sx={{
                            color: theme.palette.text.secondary,
                            textAlign: "center",
                            display: "block",
                            mt: 2,
                            fontSize: 12
                        }}
                    >
                        Chat Agent can make mistakes. Check important info.
                    </Typography>
                </Box>
            </Box>
        </>
    );

    return (
        <Box sx={{
            height: "auto",
            minHeight: "80vh",
            display: "flex",
            flexDirection: "column",
        }}>
            {chatHistory.length === 0 ? renderEmptyState() : renderChatInterface()}

            <PDFViewer
                open={pdfDrawerOpen}
                onClose={() => setPdfDrawerOpen(false)}
                pdfUrl={pdfUrl}
                onDownloadPdf={downloadPdf}
            />

            <Snackbar
                open={!!snack}
                autoHideDuration={3000}
                onClose={() => setSnack(null)}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
                {snack ? <Alert severity={snack.severity}>{snack.message}</Alert> : null}
            </Snackbar>

            <style>{`
                @keyframes pulse {
                    0%, 100% { opacity: 0.4; }
                    50% { opacity: 1; }
                }
            `}</style>
        </Box>
    );
}

export default ChatAskWithSources;