import Box from '@mui/material/Box';
import { TextField, MenuItem, Slider, Typography, useTheme, Divider } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useFilterContext } from '../../../../modules/chatAgent/FilterContext';
import AppCard from '../../AppCard';

const SidebarFooterWrapper = styled(Box)(({ theme }) => ({
    padding: theme.spacing(3, 2.5),
    borderTop: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    height: '100%',
    overflowY: 'auto',
    '&::-webkit-scrollbar': {
        width: '6px',
    },
    '&::-webkit-scrollbar-track': {
        background: 'transparent',
    },
    '&::-webkit-scrollbar-thumb': {
        background: theme.palette.mode === 'dark' ? '#4a4a4a' : '#d0d0d0',
        borderRadius: '3px',
        '&:hover': {
            background: theme.palette.mode === 'dark' ? '#5a5a5a' : '#b0b0b0',
        },
    },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
    fontSize: '11px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(1.5),
    marginTop: theme.spacing(2),
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    '&:first-of-type': {
        marginTop: 0,
    },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
    marginBottom: theme.spacing(2),
    '& .MuiOutlinedInput-root': {
        borderRadius: '8px',
        fontSize: '14px',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        transition: 'all 0.2s ease',
        '& fieldset': {
            borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
            transition: 'border-color 0.2s ease',
        },
        '&:hover fieldset': {
            borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
        },
        '&.Mui-focused fieldset': {
            borderColor: theme.palette.primary.main,
            borderWidth: '1px',
        },
    },
    '& .MuiInputLabel-root': {
        fontSize: '14px',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        '&.Mui-focused': {
            color: theme.palette.primary.main,
        },
    },
    '& .MuiSelect-select': {
        paddingTop: '10px',
        paddingBottom: '10px',
    },
}));

const SliderContainer = styled(Box)(({ theme }) => ({
    marginBottom: theme.spacing(1.5),
    paddingTop: theme.spacing(0.3),
}));

const SliderLabel = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing(0.8),
}));

const LabelText = styled(Typography)(({ theme }) => ({
    fontSize: '13px',
    fontWeight: 500,
    color: theme.palette.text.primary,
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
}));

const ValueText = styled(Typography)(({ theme }) => ({
    fontSize: '13px',
    fontWeight: 600,
    color: theme.palette.primary.main,
    fontFamily: "'SF Mono', 'Monaco', 'Courier New', monospace",
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
    padding: theme.spacing(0.3, 1),
    borderRadius: '4px',
}));

const StyledDivider = styled(Divider)(({ theme }) => ({
    margin: theme.spacing(2.5, 0),
    borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
}));

const AppSidebarFooter = () => {
    const { filterSettings, updateFilterSettings } = useFilterContext();
    const theme = useTheme();

    const equipmentTypeOptions = [
        { value: 'all', label: 'All Equipment' },
        { value: 'control_system', label: 'Control System' },
        { value: 'flow_meter', label: 'Flow Meter' },
        { value: 'submersible_pump', label: 'Submersible Pump' },
    ];

    const manufacturerOptions = [
        { value: 'all', label: 'All Manufacturers' },
        { value: 'atc', label: 'ATC' },
        { value: 'flygt', label: 'Flygt' },
        { value: 'generic', label: 'Generic' },
    ];

    const modelOptions = [
        { value: 'all', label: 'All Models' },
        { value: 'ac-8000', label: 'AC-8000' },
        { value: 'atc-600', label: 'ATC-600' },
        { value: 'series_3126', label: 'Series 3126' },
        { value: 'series_4630', label: 'Series 4630' },
    ];

    const handleEquipmentTypeChange = (value) => {
        updateFilterSettings({
            ...filterSettings,
            equipment_type: value
        });
    };

    const handleManufacturerChange = (value) => {
        updateFilterSettings({
            ...filterSettings,
            manufacturer: value
        });
    };

    const handleModelChange = (value) => {
        updateFilterSettings({
            ...filterSettings,
            model: value
        });
    };

    const handleTemperatureChange = (value) => {
        updateFilterSettings({
            ...filterSettings,
            temperature: value
        });
    };

    const handleTopKChange = (value) => {
        updateFilterSettings({
            ...filterSettings,
            top_k: value
        });
    };

    const handleMinSimilarityChange = (value) => {
        updateFilterSettings({
            ...filterSettings,
            min_similarity: value
        });
    };

    const handleMaxSourcesChange = (value) => {
        updateFilterSettings({
            ...filterSettings,
            max_sources_display: value
        });
    };

    return (
        <SidebarFooterWrapper className="sidebar-footer">
            <SectionTitle>Equipment Filters</SectionTitle>

            <StyledTextField
                select
                fullWidth
                size="small"
                label="Equipment Type"
                value={filterSettings.equipment_type}
                onChange={(e) => handleEquipmentTypeChange(e.target.value)}
            >
                {equipmentTypeOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </StyledTextField>

            <StyledTextField
                select
                fullWidth
                size="small"
                label="Manufacturer"
                value={filterSettings.manufacturer}
                onChange={(e) => handleManufacturerChange(e.target.value)}
            >
                {manufacturerOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </StyledTextField>

            <StyledTextField
                select
                fullWidth
                size="small"
                label="Model"
                value={filterSettings.model}
                onChange={(e) => handleModelChange(e.target.value)}
            >
                {modelOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </StyledTextField>

            <StyledDivider />
            <AppCard>
                <SectionTitle>Model Parameters</SectionTitle>

                <SliderContainer>
                    <SliderLabel>
                        <LabelText>Temperature</LabelText>
                        <ValueText>{filterSettings.temperature.toFixed(2)}</ValueText>
                    </SliderLabel>
                    <Slider
                        value={filterSettings.temperature}
                        onChange={(e, newValue) => handleTemperatureChange(newValue)}
                        min={0}
                        max={1}
                        step={0.1}
                        valueLabelDisplay="auto"
                        size="small"
                        sx={{
                            color: theme.palette.primary.main,
                            height: 4,
                            '& .MuiSlider-thumb': {
                                width: 16,
                                height: 16,
                                transition: '0.2s cubic-bezier(.47,1.64,.41,.8)',
                                '&:hover, &.Mui-focusVisible': {
                                    boxShadow: `0 0 0 6px ${theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'}`,
                                },
                                '&.Mui-active': {
                                    width: 18,
                                    height: 18,
                                },
                            },
                            '& .MuiSlider-valueLabel': {
                                fontSize: 11,
                                fontWeight: 500,
                                top: -6,
                                backgroundColor: theme.palette.mode === 'dark' ? '#333' : '#555',
                                borderRadius: 4,
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                            },
                            '& .MuiSlider-track': {
                                border: 'none',
                            },
                            '& .MuiSlider-rail': {
                                opacity: 0.3,
                                backgroundColor: theme.palette.mode === 'dark' ? '#bfbfbf' : '#d0d0d0',
                            },
                        }}
                    />
                </SliderContainer>

                <SliderContainer>
                    <SliderLabel>
                        <LabelText>Top K</LabelText>
                        <ValueText>{filterSettings.top_k}</ValueText>
                    </SliderLabel>
                    <Slider
                        value={filterSettings.top_k}
                        onChange={(e, newValue) => handleTopKChange(newValue)}
                        min={1}
                        max={10}
                        step={1}
                        valueLabelDisplay="auto"
                        size="small"
                        sx={{
                            color: theme.palette.primary.main,
                            height: 4,
                            '& .MuiSlider-thumb': {
                                width: 16,
                                height: 16,
                                transition: '0.2s cubic-bezier(.47,1.64,.41,.8)',
                                '&:hover, &.Mui-focusVisible': {
                                    boxShadow: `0 0 0 6px ${theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'}`,
                                },
                                '&.Mui-active': {
                                    width: 18,
                                    height: 18,
                                },
                            },
                            '& .MuiSlider-valueLabel': {
                                fontSize: 11,
                                fontWeight: 500,
                                top: -6,
                                backgroundColor: theme.palette.mode === 'dark' ? '#333' : '#555',
                                borderRadius: 4,
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                            },
                            '& .MuiSlider-track': {
                                border: 'none',
                            },
                            '& .MuiSlider-rail': {
                                opacity: 0.3,
                                backgroundColor: theme.palette.mode === 'dark' ? '#bfbfbf' : '#d0d0d0',
                            },
                        }}
                    />
                </SliderContainer>

                <SliderContainer>
                    <SliderLabel>
                        <LabelText>Min Similarity</LabelText>
                        <ValueText>{filterSettings.min_similarity.toFixed(2)}</ValueText>
                    </SliderLabel>
                    <Slider
                        value={filterSettings.min_similarity}
                        onChange={(e, newValue) => handleMinSimilarityChange(newValue)}
                        min={0}
                        max={1}
                        step={0.05}
                        valueLabelDisplay="auto"
                        size="small"
                        sx={{
                            color: theme.palette.primary.main,
                            height: 4,
                            '& .MuiSlider-thumb': {
                                width: 16,
                                height: 16,
                                transition: '0.2s cubic-bezier(.47,1.64,.41,.8)',
                                '&:hover, &.Mui-focusVisible': {
                                    boxShadow: `0 0 0 6px ${theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'}`,
                                },
                                '&.Mui-active': {
                                    width: 18,
                                    height: 18,
                                },
                            },
                            '& .MuiSlider-valueLabel': {
                                fontSize: 11,
                                fontWeight: 500,
                                top: -6,
                                backgroundColor: theme.palette.mode === 'dark' ? '#333' : '#555',
                                borderRadius: 4,
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                            },
                            '& .MuiSlider-track': {
                                border: 'none',
                            },
                            '& .MuiSlider-rail': {
                                opacity: 0.3,
                                backgroundColor: theme.palette.mode === 'dark' ? '#bfbfbf' : '#d0d0d0',
                            },
                        }}
                    />
                </SliderContainer>

                <SliderContainer>
                    <SliderLabel>
                        <LabelText>Max Sources</LabelText>
                        <ValueText>{filterSettings.max_sources_display}</ValueText>
                    </SliderLabel>
                    <Slider
                        value={filterSettings.max_sources_display}
                        onChange={(e, newValue) => handleMaxSourcesChange(newValue)}
                        min={1}
                        max={10}
                        step={1}
                        valueLabelDisplay="auto"
                        size="small"
                        sx={{
                            color: theme.palette.primary.main,
                            height: 4,
                            '& .MuiSlider-thumb': {
                                width: 16,
                                height: 16,
                                transition: '0.2s cubic-bezier(.47,1.64,.41,.8)',
                                '&:hover, &.Mui-focusVisible': {
                                    boxShadow: `0 0 0 6px ${theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'}`,
                                },
                                '&.Mui-active': {
                                    width: 18,
                                    height: 18,
                                },
                            },
                            '& .MuiSlider-valueLabel': {
                                fontSize: 11,
                                fontWeight: 500,
                                top: -6,
                                backgroundColor: theme.palette.mode === 'dark' ? '#333' : '#555',
                                borderRadius: 4,
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                            },
                            '& .MuiSlider-track': {
                                border: 'none',
                            },
                            '& .MuiSlider-rail': {
                                opacity: 0.3,
                                backgroundColor: theme.palette.mode === 'dark' ? '#bfbfbf' : '#d0d0d0',
                            },
                        }}
                    />
                </SliderContainer>
            </AppCard>
        </SidebarFooterWrapper>
    );
};

export default AppSidebarFooter;