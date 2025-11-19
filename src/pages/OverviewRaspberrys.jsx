import global from "../css/Global.module.css";
import screenStyles from "../css/ScreenSelection.module.css";
import { useState, useEffect } from "react";
import { InputText } from 'primereact/inputtext';
import { Dialog } from 'primereact/dialog';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import {
    getAllPis,
    deletePi as deletePiService,
    editPi,
    unlinkPiFromScreen,
    getAllScreensForPi,
    linkPiToScreen
} from "../services/RaspberryService.jsx";

export default function OverviewRaspberrys() {
    const [pis, setPis] = useState([]);
    const [availableScreens, setAvailableScreens] = useState([]);
    const [selectedPi, setSelectedPi] = useState(null);
    const [newName, setNewName] = useState("");
    const [editDialog, setEditDialog] = useState(false);
    const [linkScreenDialog, setLinkScreenDialog] = useState(false);
    const [loading, setLoading] = useState(true);
    const [loadingScreens, setLoadingScreens] = useState(false);

    // Fetch initial data
    useEffect(() => {
        fetchPis();
    }, []);

    // Data fetching functions
    const fetchPis = async () => {
        try {
            setLoading(true);
            const data = await getAllPis();
            setPis(data);
        } catch (error) {
            console.error("Error fetching Pis data:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchAvailableScreens = async () => {
        try {
            setLoadingScreens(true);
            const data = await getAllScreensForPi();
            setAvailableScreens(data);
        } catch (error) {
            console.error("Error fetching available screens:", error);
            setAvailableScreens([]);
        } finally {
            setLoadingScreens(false);
        }
    };

    // Confirmation dialogs
    const confirmDelete = (pi) => {
        confirmDialog({
            message: 'Weet je zeker dat je deze Raspberry Pi wilt verwijderen?',
            header: 'Bevestig verwijderen',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Ja',
            rejectLabel: 'Nee',
            accept: () => deletePi(pi),
        });
    };

    const confirmUnlink = (pi) => {
        if (!pi.screen) return;

        confirmDialog({
            message: `Weet je zeker dat je "${pi.name}" wilt ontkoppelen van scherm "${pi.screen}"?`,
            header: 'Bevestig ontkoppelen',
            icon: 'pi pi-unlink',
            acceptLabel: 'Ja, ontkoppelen',
            rejectLabel: 'Annuleren',
            accept: () => unlinkPi(pi.id),
        });
    };

    // Data modification functions
    const unlinkPi = async (piId) => {
        try {
            await unlinkPiFromScreen(piId);
            setPis(pis.map(pi => pi.id === piId ? { ...pi, screen: null } : pi));
        } catch (error) {
            console.error("Error unlinking Raspberry Pi:", error);
        }
    };

    const deletePi = async (pi) => {
        try {
            await deletePiService(pi.id);
            setPis(pis.filter(item => item.id !== pi.id));
        } catch (error) {
            console.error("Error deleting Raspberry Pi:", error);
        }
    };

    const saveEdit = async () => {
        if (selectedPi && newName.trim()) {
            try {
                await editPi(selectedPi.id, newName);
                setPis(pis.map(pi => (pi.id === selectedPi.id ? { ...pi, name: newName } : pi)));
                setEditDialog(false);
            } catch (error) {
                console.error("Error updating Raspberry Pi:", error);
            }
        }
    };

    const linkScreen = async (piId, screenId) => {
        try {
            await linkPiToScreen(piId, screenId);
            // Find the screen name to update the local state
            const linkedScreen = availableScreens.find(screen => screen.id === screenId);
            setPis(pis.map(pi =>
                pi.id === piId ? { ...pi, screen: linkedScreen.name } : pi
            ));
            hideLinkScreenDialog();
        } catch (error) {
            console.error("Error linking Raspberry Pi to screen:", error);
        }
    };

    // Dialog control functions
    const openEditDialog = (pi) => {
        setSelectedPi(pi);
        setNewName(pi.name);
        setEditDialog(true);
    };

    const openLinkScreenDialog = (pi) => {
        setSelectedPi(pi);
        setLinkScreenDialog(true);
        fetchAvailableScreens();
    };

    const hideEditDialog = () => {
        setEditDialog(false);
        setSelectedPi(null);
        setNewName("");
    };

    const hideLinkScreenDialog = () => {
        setLinkScreenDialog(false);
        setSelectedPi(null);
        setAvailableScreens([]);
    };

    // Dialog footer components
    const renderEditFooter = () => (
        <div className={global.dialogFooter}>
            <div className={global.buttonLeft}>
                <button className={global.cancelButton} onClick={hideEditDialog}>
                    Annuleren
                </button>
            </div>
            <div className={global.buttonRight}>
                <button
                    className={global.saveButton}
                    onClick={saveEdit}
                    disabled={!newName.trim()}
                >
                    Opslaan
                </button>
            </div>
        </div>
    );

    const renderLinkScreenFooter = () => (
        <div className={global.dialogFooter}>
            <div className={global.buttonLeft}>
                <button className={global.cancelButton} onClick={hideLinkScreenDialog}>
                    Annuleren
                </button>
            </div>
        </div>
    );

    // Card component for each Pi
    const renderPiCard = (pi) => (
        <div key={pi.id} className={global.card}>
            <div className={global.cardHeader}>
                <h2>{pi.name}</h2>
                <div className={global.cardActions}>
                    <button
                        className={`${global.iconButton} ${global.editButton}`}
                        title="Bewerk naam"
                        onClick={() => openEditDialog(pi)}
                    >
                        <i className="pi pi-pencil"></i>
                    </button>
                    <button
                        className={`${global.iconButton} ${global.deleteButton}`}
                        title="Verwijder Raspberry Pi"
                        onClick={() => confirmDelete(pi)}
                    >
                        <i className="pi pi-trash"></i>
                    </button>
                </div>
            </div>

            <div className={global.cardContent}>
                <div className={global.cardProperty}>
                    <span className={global.propertyLabel}>Koppelcode:</span>
                    <span className={global.propertyValue}>{pi.connectionCode}</span>
                </div>

                <div className={global.cardProperty}>
                    <span className={global.propertyLabel}>Scherm:</span>
                    <span className={global.propertyValue}>
                        {pi.screen ? pi.screen : <em>Niet gekoppeld</em>}
                    </span>
                </div>
            </div>

            <div className={global.cardFooter}>
                {pi.screen ? (
                    <button
                        className={global.unlinkButton}
                        onClick={() => confirmUnlink(pi)}
                    >
                        <i className="pi pi-unlink"></i> Ontkoppel van scherm
                    </button>
                ) : (
                    <button
                        className={global.linkButton}
                        onClick={() => openLinkScreenDialog(pi)}
                    >
                        <i className="pi pi-link"></i> Koppel aan scherm
                    </button>
                )}
            </div>
        </div>
    );

    // Screen selection card component
    const renderScreenCard = (screen) => (
        <div key={screen.id}
             className={screenStyles.screenCompactCard}
             onClick={() => linkScreen(selectedPi.id, screen.id)}>
            <div className={screenStyles.screenCompactContent}>
                <div className={screenStyles.screenCompactHeader}>
                    <i className="pi pi-desktop" style={{ fontSize: '1rem', marginRight: '8px' }}></i>
                    <h4 className={screenStyles.screenCompactTitle}>{screen.name}</h4>
                </div>

                <div className={screenStyles.screenMetaInfo}>
                    <div className={screenStyles.screenInfoField}>
                        <span className={screenStyles.screenInfoLabel}>Naam:</span>
                        <span className={screenStyles.screenInfoValue}>{screen.name}</span>
                    </div>
                    <div className={screenStyles.screenInfoField}>
                        <span className={screenStyles.screenInfoLabel}>Beschrijving:</span>
                        <span className={screenStyles.screenInfoValue}>{screen.description}</span>
                    </div>
                </div>

                <button className={screenStyles.screenSelectButton}>
                    <i className="pi pi-check"></i> Kies
                </button>
            </div>
        </div>
    );

    return (
        <div className={global.pageContainerOverview}>
            <ConfirmDialog />
            <h1 className={global.header}>Raspberry pi's</h1>

            {loading ? (
                <div className={global.loadingContainer}>
                    <i className="pi pi-spin pi-spinner" style={{ fontSize: '2rem' }}></i>
                    <p>Gegevens laden...</p>
                </div>
            ) : (
                <div className={global.cardGrid}>
                    {pis.length > 0 ? (
                        pis.map(renderPiCard)
                    ) : (
                        <div className={global.emptyState}>
                            <i className="pi pi-info-circle" style={{ fontSize: '2rem' }}></i>
                            <p>Geen Raspberry pi's gevonden</p>
                        </div>
                    )}
                </div>
            )}

            {/* Edit Dialog */}
            <Dialog
                header="Bewerk Raspberry Pi"
                headerClassName={global.editDialogHeader}
                visible={editDialog}
                onHide={hideEditDialog}
                footer={renderEditFooter()}
                className={global.dialog}
            >
                <div className={global.dialogContent}>
                    <label htmlFor="piName" className={global.inputLabel}>Nieuwe naam:</label>
                    <InputText
                        id="piName"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className={global.textInput}
                        placeholder="Voer een naam in"
                    />
                </div>
            </Dialog>

            {/* Link Screen Dialog */}
            <Dialog
                header={`Koppel ${selectedPi?.name || 'Raspberry Pi'} aan een scherm`}
                headerClassName={global.editDialogHeader}
                visible={linkScreenDialog}
                onHide={hideLinkScreenDialog}
                footer={renderLinkScreenFooter()}
                className={`${global.dialog} ${global.linkScreenDialog}`}
                style={{ width: '80%', maxWidth: '800px' }}
            >
                <div className={global.dialogContent}>
                    <p className={screenStyles.selectionInstructions}>
                        Selecteer een van de onderstaande schermen om te koppelen aan {selectedPi?.name}.
                    </p>

                    <div className={screenStyles.screenSelectionContainer}>
                        {loadingScreens ? (
                            <div className={global.loadingContainer}>
                                <i className="pi pi-spin pi-spinner" style={{ fontSize: '1.5rem' }}></i>
                                <p>Schermen laden...</p>
                            </div>
                        ) : availableScreens.length > 0 ? (
                            <div className={screenStyles.screenSelectGrid}>
                                {availableScreens.map(renderScreenCard)}
                            </div>
                        ) : (
                            <div className={global.emptyState}>
                                <i className="pi pi-info-circle" style={{ fontSize: '1.5rem' }}></i>
                                <p>Geen beschikbare schermen gevonden</p>
                            </div>
                        )}
                    </div>
                </div>
            </Dialog>
        </div>
    );
}