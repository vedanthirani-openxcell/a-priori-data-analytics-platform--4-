import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth.tsx';
import { AprioriLogo, LogoutIcon, ChevronDownIcon, UploadCloudIcon, FileIcon, TrashIcon } from './icons.tsx';
import { User, Role, QueryLogEntry, Subsection, Indicator, Mapping } from '../types.ts';
import { USERS as initialUsers, QUERY_LOGS as initialLogs, COUNTRY_DATA_STRUCTURE, CONSUMER_DATA_STRUCTURE, COMPANY_DATA_STRUCTURE, CATEGORY_DATA_STRUCTURE } from '../constants.ts';
import { saveData } from '../services/masterDataService.ts';
import * as mappingService from '../services/mappingService.ts';


type AdminTab = 'users' | 'data' | 'mapping' | 'queries';
type DataCategory = 'country' | 'consumer' | 'company' | 'category';

const getAllIndicators = (): string[] => {
    const allIndicators: Set<string> = new Set();
    const structures = [COUNTRY_DATA_STRUCTURE, CONSUMER_DATA_STRUCTURE, COMPANY_DATA_STRUCTURE, CATEGORY_DATA_STRUCTURE];
    
    structures.forEach(structure => {
        structure.forEach(subsection => {
            subsection.subSubsections.forEach(sub => {
                sub.indicators.forEach(indicator => {
                    allIndicators.add(indicator.name);
                });
            });
        });
    });

    return Array.from(allIndicators).sort();
};

const allIndicatorsList = getAllIndicators();


const UserManagement: React.FC = () => {
    const [users, setUsers] = useState<User[]>(initialUsers);

    const toggleStatus = (id: number) => {
        setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'disabled' : 'active' } : u));
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold mb-4 font-serif text-gray-800">Staff Management</h3>
            <div className="space-y-3">
                {users.filter(u => u.role === Role.Staff).map(user => (
                    <div key={user.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                            <p className="font-semibold text-gray-700">{user.email}</p>
                             <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {user.status}
                            </span>
                        </div>
                        <div className="flex items-center space-x-2">
                             <button onClick={() => toggleStatus(user.id)} className={`px-3 py-1.5 text-xs font-semibold rounded-md text-white transition-colors ${user.status === 'active' ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'}`}>
                                {user.status === 'active' ? 'Disable' : 'Enable'}
                            </button>
                            <button className="px-3 py-1.5 text-xs font-semibold rounded-md text-white bg-red-600 hover:bg-red-700 transition-colors">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- New Data Management Components ---

const IndicatorItem: React.FC<{
    indicator: Indicator;
    uploadedFile: File | null;
    onFileUpload: (indicatorName: string, file: File) => void;
    onFileRemove: (indicatorName: string) => void;
}> = ({ indicator, uploadedFile, onFileUpload, onFileRemove }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileUpload(indicator.name, e.target.files[0]);
        }
    };
    
    const fileTypes = ".txt,.csv,.json";

    return (
        <div className="flex justify-between items-center py-2 px-3 border-b border-gray-200 last:border-b-0">
            <p className="text-sm text-gray-700">{indicator.name}</p>
            <div>
                {uploadedFile ? (
                    <div className="flex items-center gap-2 text-xs">
                        <FileIcon className="w-4 h-4 text-gray-500"/>
                        <span className="text-gray-600 font-medium truncate max-w-[150px]">{uploadedFile.name}</span>
                        <button onClick={() => onFileRemove(indicator.name)} className="p-1 text-red-500 hover:text-red-700">
                            <TrashIcon className="w-4 h-4"/>
                        </button>
                    </div>
                ) : (
                    <>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept={fileTypes}
                            className="hidden"
                            id={`file-upload-${indicator.name}`}
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="px-3 py-1 text-xs font-semibold rounded-md text-gray-700 bg-gray-200 hover:bg-gray-300 transition-colors"
                        >
                            Upload
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

const Accordion: React.FC<{ title: string; children: React.ReactNode, defaultOpen?: boolean }> = ({ title, children, defaultOpen=false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-3 text-left bg-gray-100 hover:bg-gray-200 transition-colors"
            >
                <h4 className="font-semibold text-gray-800">{title}</h4>
                <ChevronDownIcon className={`w-5 h-5 text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && <div className="bg-white">{children}</div>}
        </div>
    );
};

const DataUploader: React.FC<{ dataStructure: Subsection[] }> = ({ dataStructure }) => {
    const [uploadedFiles, setUploadedFiles] = useState<Record<string, File | null>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleFileUpload = (indicatorName: string, file: File) => {
        setUploadedFiles(prev => ({ ...prev, [indicatorName]: file }));
    };

    const handleFileRemove = (indicatorName: string) => {
        setUploadedFiles(prev => ({ ...prev, [indicatorName]: null }));
    };
    
    const handleSubmit = async () => {
        setIsSubmitting(true);
        setSubmitStatus('idle');
        try {
            await saveData(uploadedFiles);
            setSubmitStatus('success');
            setUploadedFiles({}); // Clear files after successful submission
            setTimeout(() => setSubmitStatus('idle'), 3000); // Reset status message after 3s
        } catch (error) {
            console.error("Failed to save master data:", error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const hasFilesToUpload = Object.values(uploadedFiles).some(f => f !== null);

    return (
        <div className="space-y-4">
            {dataStructure.map(subsection => (
                <Accordion key={subsection.name} title={subsection.name}>
                    <div className="p-3 space-y-2">
                        {subsection.subSubsections.map(sub => (
                             <Accordion key={sub.name} title={sub.name}>
                                 <div>
                                    {sub.indicators.map(indicator => (
                                        <IndicatorItem
                                            key={indicator.name}
                                            indicator={indicator}
                                            uploadedFile={uploadedFiles[indicator.name] || null}
                                            onFileUpload={handleFileUpload}
                                            onFileRemove={handleFileRemove}
                                        />
                                    ))}
                                 </div>
                             </Accordion>
                        ))}
                    </div>
                </Accordion>
            ))}

             <div className="mt-6 flex items-center gap-4 pt-4 border-t border-gray-200">
                <button
                    onClick={handleSubmit}
                    disabled={!hasFilesToUpload || isSubmitting}
                    className="px-6 py-2 font-semibold rounded-md text-white bg-red-800 hover:bg-red-900 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                    {isSubmitting ? 'Submitting...' : 'Submit Changes'}
                </button>
                {submitStatus === 'success' && <p className="text-sm text-green-600">Data submitted successfully!</p>}
                {submitStatus === 'error' && <p className="text-sm text-red-600">An error occurred during submission.</p>}
            </div>
        </div>
    );
};


const DataManagement: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<DataCategory>('country');

    const CategoryTab: React.FC<{tab: DataCategory, label: string}> = ({tab, label}) => (
        <button
            onClick={() => setActiveCategory(tab)}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${activeCategory === tab ? 'bg-red-800 text-white' : 'text-gray-600 hover:bg-gray-200'}`}
        >
            {label}
        </button>
    );

    const renderContent = () => {
        switch(activeCategory) {
            case 'country':
                return <DataUploader dataStructure={COUNTRY_DATA_STRUCTURE} />;
            case 'consumer':
                 return <DataUploader dataStructure={CONSUMER_DATA_STRUCTURE} />;
            case 'company':
                 return <DataUploader dataStructure={COMPANY_DATA_STRUCTURE} />;
            case 'category':
                return <DataUploader dataStructure={CATEGORY_DATA_STRUCTURE} />;
            default:
                return null;
        }
    }
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
             <h3 className="text-xl font-bold mb-4 font-serif text-gray-800">Master Data Management</h3>
             <div className="flex space-x-2 mb-6 p-1 bg-gray-100 rounded-lg max-w-md">
                <CategoryTab tab="country" label="Country" />
                <CategoryTab tab="consumer" label="Consumer" />
                <CategoryTab tab="company" label="Company" />
                <CategoryTab tab="category" label="Category" />
             </div>
             <div>{renderContent()}</div>
        </div>
    );
};

// --- New Mapping Management Components ---

interface MappingFormProps {
    onSave: (mappingData: Omit<Mapping, 'id'>, id?: string) => void;
    onCancel: () => void;
    existingMapping: Mapping | null;
}

const MappingForm: React.FC<MappingFormProps> = ({ onSave, onCancel, existingMapping }) => {
    const [category, setCategory] = useState(existingMapping?.category || '');
    const [selectedIndicators, setSelectedIndicators] = useState<Set<string>>(new Set(existingMapping?.indicators || []));
    const [searchTerm, setSearchTerm] = useState('');

    const handleIndicatorToggle = (indicatorName: string) => {
        const newSet = new Set(selectedIndicators);
        if (newSet.has(indicatorName)) {
            newSet.delete(indicatorName);
        } else {
            newSet.add(indicatorName);
        }
        setSelectedIndicators(newSet);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!category.trim() || selectedIndicators.size === 0) {
            alert("Please provide a category and select at least one indicator.");
            return;
        }
        onSave({ category, indicators: Array.from(selectedIndicators).sort() }, existingMapping?.id);
    };

    const filteredIndicators = allIndicatorsList.filter(indicator => 
        indicator.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <form onSubmit={handleSubmit} className="space-y-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                    Question or Category
                </label>
                <input
                    type="text"
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g., 'Questions about inflation'"
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900 placeholder-gray-500 focus:ring-red-500 focus:border-red-500"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Data Indicators
                </label>
                 <div className="mb-2">
                    <input
                        type="text"
                        placeholder="Search indicators..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-gray-900 placeholder-gray-500"
                    />
                </div>
                <div className="max-h-60 overflow-y-auto border border-gray-300 rounded-md p-3 bg-white space-y-2">
                    {filteredIndicators.map(indicator => (
                        <div key={indicator} className="flex items-center">
                            <input
                                type="checkbox"
                                id={`indicator-${indicator}`}
                                checked={selectedIndicators.has(indicator)}
                                onChange={() => handleIndicatorToggle(indicator)}
                                className="h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                            />
                            <label htmlFor={`indicator-${indicator}`} className="ml-2 block text-sm text-gray-900">
                                {indicator}
                            </label>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                 <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-semibold rounded-md text-gray-700 bg-gray-200 hover:bg-gray-300 transition-colors">
                    Cancel
                </button>
                <button type="submit" className="px-4 py-2 text-sm font-semibold rounded-md text-white bg-red-800 hover:bg-red-900 transition-colors">
                    Save Mapping
                </button>
            </div>
        </form>
    );
};

const MappingManagement: React.FC = () => {
    const [mappings, setMappings] = useState<Mapping[]>([]);
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingMapping, setEditingMapping] = useState<Mapping | null>(null);

    useEffect(() => {
        setMappings(mappingService.getMappings());
    }, []);

    const handleAddNew = () => {
        setEditingMapping(null);
        setIsFormVisible(true);
    };

    const handleEdit = (mapping: Mapping) => {
        setEditingMapping(mapping);
        setIsFormVisible(true);
    };

    const handleDelete = (id: string) => {
        if (window.confirm("Are you sure you want to delete this mapping?")) {
            mappingService.deleteMapping(id);
            setMappings(mappingService.getMappings());
        }
    };

    const handleSave = (mappingData: Omit<Mapping, 'id'>, id?: string) => {
        if (id) {
            mappingService.updateMapping({ ...mappingData, id });
        } else {
            mappingService.addMapping(mappingData);
        }
        setMappings(mappingService.getMappings());
        setIsFormVisible(false);
        setEditingMapping(null);
    };

    const handleCancel = () => {
        setIsFormVisible(false);
        setEditingMapping(null);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold font-serif text-gray-800">Mapping Management</h3>
                {!isFormVisible && (
                    <button
                        onClick={handleAddNew}
                        className="px-4 py-2 text-sm font-semibold rounded-md text-white bg-red-800 hover:bg-red-900 transition-colors"
                    >
                        Add New Mapping
                    </button>
                )}
            </div>

            {isFormVisible ? (
                <MappingForm
                    onSave={handleSave}
                    onCancel={handleCancel}
                    existingMapping={editingMapping}
                />
            ) : (
                <div className="space-y-4">
                    {mappings.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No mappings created yet. Click 'Add New Mapping' to get started.</p>
                    ) : (
                        mappings.map(mapping => (
                            <div key={mapping.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-semibold text-gray-800">{mapping.category}</p>
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            {mapping.indicators.map(indicator => (
                                                <span key={indicator} className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-md font-medium">
                                                    {indicator}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                                        <button onClick={() => handleEdit(mapping)} className="px-3 py-1.5 text-xs font-semibold rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors">Edit</button>
                                        <button onClick={() => handleDelete(mapping.id)} className="px-3 py-1.5 text-xs font-semibold rounded-md text-white bg-red-600 hover:bg-red-700 transition-colors">Delete</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};


const QueryLogs: React.FC = () => {
    const [logs] = useState<QueryLogEntry[]>(initialLogs);
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold mb-4 font-serif text-gray-800">User Query Logs</h3>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                {logs.map(log => (
                    <div key={log.id} className={`p-4 rounded-lg border ${log.isUnanswered ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
                        <p className="font-semibold text-sm text-gray-800">{log.query}</p>
                        <div className="flex justify-between items-center mt-2">
                            <p className="text-xs text-gray-500">User ID: {log.userId} | {new Date(log.timestamp).toLocaleString()}</p>
                            {log.isUnanswered && <p className="text-xs font-bold text-red-600">UNANSWERED</p>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const AdminDashboard: React.FC = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState<AdminTab>('users');

    const renderContent = () => {
        switch (activeTab) {
            case 'users': return <UserManagement />;
            case 'data': return <DataManagement />;
            case 'mapping': return <MappingManagement />;
            case 'queries': return <QueryLogs />;
            default: return null;
        }
    }

    const TabButton: React.FC<{tab: AdminTab, label: string}> = ({tab, label}) => (
        <button
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${activeTab === tab ? 'bg-red-800 text-white' : 'text-gray-600 hover:bg-gray-200'}`}
        >
            {label}
        </button>
    );

    return (
        <div className="flex flex-col h-screen bg-gray-50">
            <header className="flex justify-between items-center p-4 bg-white shadow-sm border-b border-gray-200">
                <AprioriLogo />
                <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">Welcome, <span className="font-semibold">{user?.email}</span></span>
                    <button onClick={logout} className="p-2 rounded-full hover:bg-red-50 text-gray-500 hover:text-red-800 transition-colors" title="Logout">
                        <LogoutIcon className="h-5 w-5" />
                    </button>
                </div>
            </header>
            <main className="flex-grow p-8 overflow-y-auto">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold mb-6 font-serif text-gray-800">Admin Dashboard</h2>
                    <div className="flex space-x-2 mb-6 p-1 bg-gray-200 rounded-lg">
                        <TabButton tab="users" label="User Management" />
                        <TabButton tab="data" label="Data Management" />
                        <TabButton tab="mapping" label="Mapping Management" />
                        <TabButton tab="queries" label="Query Logs" />
                    </div>
                    <div>{renderContent()}</div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;