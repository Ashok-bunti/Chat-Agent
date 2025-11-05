import { createContext, useContext, useState, useCallback } from 'react';

const FilterContext = createContext();

export const useFilterContext = () => {
    const context = useContext(FilterContext);
    if (!context) {
        throw new Error('useFilterContext must be used within FilterProvider');
    }
    return context;
};

export const EQUIPMENT_TYPE_OPTIONS = [
    'control_system',
    'flow_meter',
    'submersible_pump'
];

export const MANUFACTURER_OPTIONS = [
    'atc',
    'flygt',
    'generic'
];

export const MODEL_OPTIONS = [
    'ac-8000',
    'atc-600',
    'series_3126',
    'series_4630'
];

export const FilterProvider = ({ children }) => {
    const [filterSettings, setFilterSettings] = useState({
        equipment_type: 'all',
        manufacturer: 'all',
        model: 'all',
        temperature: 0.7,
        top_k: 5,
        min_similarity: 0.4,
        max_sources_display: 3
    });

    const updateFilterSettings = useCallback((newSettings) => {
        setFilterSettings(newSettings);
    }, []);

    const getFilterPayload = useCallback(() => {
        const payload = {
            temperature: filterSettings.temperature,
            top_k: filterSettings.top_k,
            min_similarity: filterSettings.min_similarity,
            max_sources_display: filterSettings.max_sources_display
        };

        if (filterSettings.equipment_type === 'all') {
            payload.equipment_type = [...EQUIPMENT_TYPE_OPTIONS];
        } else {
            payload.equipment_type = [filterSettings.equipment_type];
        }

        if (filterSettings.manufacturer === 'all') {
            payload.manufacturer = [...MANUFACTURER_OPTIONS];
        } else {
            payload.manufacturer = [filterSettings.manufacturer];
        }

        if (filterSettings.model === 'all') {
            payload.model = [...MODEL_OPTIONS];
        } else {
            payload.model = [filterSettings.model];
        }

        return payload;
    }, [filterSettings]);

    return (
        <FilterContext.Provider value={{
            filterSettings,
            updateFilterSettings,
            getFilterPayload
        }}>
            {children}
        </FilterContext.Provider>
    );
};