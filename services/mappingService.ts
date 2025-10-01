import { Mapping } from '../types.ts';

const MAPPING_DATA_KEY = 'apriori_mapping_data';

/**
 * Retrieves all mappings from localStorage.
 * @returns An array of mappings.
 */
export const getMappings = (): Mapping[] => {
    try {
        const data = localStorage.getItem(MAPPING_DATA_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error("Error reading mapping data from localStorage:", error);
        return [];
    }
};

/**
 * Saves a complete list of mappings to localStorage.
 * @param mappings The array of mappings to save.
 */
export const saveMappings = (mappings: Mapping[]): void => {
    try {
        localStorage.setItem(MAPPING_DATA_KEY, JSON.stringify(mappings));
    } catch (error) {
        console.error("Error saving mapping data to localStorage:", error);
        throw new Error("Failed to save mapping data to local storage.");
    }
};

/**
 * Adds a new mapping.
 * @param newMappingData The data for the new mapping, without an id.
 * @returns The newly created mapping with an id.
 */
export const addMapping = (newMappingData: Omit<Mapping, 'id'>): Mapping => {
    const mappings = getMappings();
    const newMapping: Mapping = {
        ...newMappingData,
        id: `map-${Date.now()}`,
    };
    const updatedMappings = [...mappings, newMapping];
    saveMappings(updatedMappings);
    return newMapping;
};

/**
 * Updates an existing mapping.
 * @param updatedMapping The mapping with updated data.
 * @returns The updated mapping.
 */
export const updateMapping = (updatedMapping: Mapping): Mapping => {
    const mappings = getMappings();
    const updatedMappings = mappings.map(m => m.id === updatedMapping.id ? updatedMapping : m);
    saveMappings(updatedMappings);
    return updatedMapping;
};

/**
 * Deletes a mapping by its id.
 * @param id The id of the mapping to delete.
 */
export const deleteMapping = (id: string): void => {
    const mappings = getMappings();
    const updatedMappings = mappings.filter(m => m.id !== id);
    saveMappings(updatedMappings);
};
