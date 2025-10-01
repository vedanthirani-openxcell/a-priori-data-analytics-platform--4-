const MASTER_DATA_KEY = 'apriori_master_data';

/**
 * Reads a File object and returns its content as a text string.
 * @param file The file to read.
 * @returns A promise that resolves with the file content as a string.
 */
const readFileAsText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = (error) => reject(error);
        reader.readAsText(file, 'UTF-8');
    });
};

/**
 * Saves the content of uploaded files to localStorage.
 * It reads each file as text and merges it with existing data.
 * @param files A record of indicator names to File objects.
 */
export const saveData = async (files: Record<string, File | null>): Promise<void> => {
    const existingData = getData();
    const newData = { ...existingData };

    for (const indicatorName in files) {
        const file = files[indicatorName];
        if (file) {
            try {
                const content = await readFileAsText(file);
                newData[indicatorName] = content;
            } catch (error) {
                console.error(`Error reading file for ${indicatorName}:`, error);
                // Re-throw to be caught by the caller UI
                throw new Error(`Failed to read file for indicator: ${indicatorName}`);
            }
        }
    }

    try {
        localStorage.setItem(MASTER_DATA_KEY, JSON.stringify(newData));
    } catch (error) {
        console.error("Error saving master data to localStorage:", error);
        throw new Error("Failed to save data to local storage.");
    }
};

/**
 * Retrieves the master data from localStorage.
 * @returns A record of indicator names to their string content.
 */
export const getData = (): Record<string, string> => {
    try {
        const data = localStorage.getItem(MASTER_DATA_KEY);
        return data ? JSON.parse(data) : {};
    } catch (error) {
        console.error("Error reading master data from localStorage:", error);
        return {};
    }
};
