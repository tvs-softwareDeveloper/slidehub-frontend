import {useState, useEffect, useRef} from "react";
import {getAllEducation, createEducation, editEducation, deleteEducation} from "../services/educationService";
import { InputText } from 'primereact/inputtext';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import {confirmDialog, ConfirmDialog} from 'primereact/confirmdialog';
import global from "../css/Global.module.css";
export default function OverviewEducations() {
    const [educations, setEducations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [educationName, setEducationName] = useState("");
    const [editingEducationId, setEditingEducationId] = useState(null);
    const buttonEl = useRef(null);
    useEffect(() => {
        fetchEducations();
    }, []);
    const fetchEducations = async () => {
        try {
            const response = await getAllEducation();
            const allEducations = response?.educations || [];
            console.log("Fetched Educations:", allEducations);
            setEducations(allEducations);
        } catch (error) {
            console.error("Error fetching Education data:", error);
            setEducations([]);
        } finally {
            setLoading(false);
        }
    };

    const confirmDelete = (education) => {
        confirmDialog({
            message: 'Weet je zeker dat je deze educatie wilt verwijderen?',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Ja',
            rejectLabel: 'Nee',
            accept: () => handleDelete(education.id),
        });
    };

    const handleDelete = async (id) => {
        try {
            await deleteEducation(id);
            fetchEducations(); // Refresh the list after deletion
        } catch (error) {
            console.error("Error deleting Education:", error);
        }
    };

    const handleCreate = async () => {
        if (!educationName) {
            alert("Vul een naam in voor de educatie");
            return;
        }
        try {
            await createEducation(educationName);
            setEducationName("");
            setShowModal(false);
            fetchEducations();
        } catch (error) {
            console.error("Error creating Education:", error);
            alert("Er is een fout opgetreden bij het aanmaken van de educatie. Probeer het opnieuw.");
        }
    };

    const handleEdit = (education) => {
        setEducationName(education.name);
        setEditingEducationId(education.id);
        setShowModal(true);
    };
    const handleEditSave = async () => {
        if (!educationName) {
            alert("Vul een naam in voor de educatie");
            return;
        }
        try {
            await editEducation(editingEducationId, educationName);
            setEducationName("");
            setEditingEducationId(null);
            setShowModal(false);
            fetchEducations();
        } catch (error) {
            console.error("Error editing Education:", error);
            alert("Er is een fout opgetreden bij het bewerken van de educatie. Probeer het opnieuw.");
        }
    };

    const navigateCreateEducation = () => {
        setEditingEducationId(null);
        setEducationName("");
        setShowModal(true);
    };
    const hideModal = () => {
        setShowModal(false);
        setEducationName("");
        setEditingEducationId(null);
    };
    const renderFooter = () => {
        return (
            <div className={global.dialogFooter}>
                <div className={global.buttonLeft}>
                    <button className={global.addButton} onClick={hideModal}>
                        Annuleren
                    </button>
                </div>
                <div className={global.buttonRight}>
                    <button className={global.addButton} onClick={editingEducationId ? handleEditSave : handleCreate}>
                        {editingEducationId ? 'Opslaan' : 'Aanmaken'}
                    </button>
                </div>
            </div>
        );
    };
    return (
        <div className={global.pageContainerOverview}>
            <ConfirmDialog/>
            <label className={`${global.header} ${global.header}`}>Opleiding overzicht</label>
            <DataTable
                value={Array.isArray(educations) ? educations : []}
                paginator
                removableSort
                rows={5}
                rowsPerPageOptions={[5, 10, 25, 50]}
                tableStyle={{ minWidth: '50rem' }}
                loading={loading}
            >
                <Column field="name" header="Naam" sortable></Column>
                <Column body={(education) => (
                    <>
                        <button ref={buttonEl} className={`${"pi pi-pencil"} ${global.iconStyle}`}
                                onClick={() => handleEdit(education)}></button>
{/*                        <button ref={buttonEl} className={`${"pi pi-trash"} ${global.iconStyle}`}
                                onClick={() => confirmDelete(education)}>
                        </button>*/}
                    </>
                )}></Column>
            </DataTable>
            <div className={global.buttonContainer}>
                <button className={global.addButton} onClick={navigateCreateEducation}>
                    Educatie aanmaken
                    <i className={`${"pi pi-plus"} ${global.buttonIconStyle}`}></i>
                </button>
            </div>
            <Dialog
                header={editingEducationId ? "Educatie bewerken" : "Educatie aanmaken"}
                headerClassName={global.editDialogHeader}
                visible={showModal}
                onHide={hideModal}
                footer={renderFooter()}
                style={{ width: '50vw' }}
            >
                <div className="p-field">
                    <label className={global.educationName} htmlFor="educationName">Naam</label>
                    <InputText
                        id="educationName"
                        value={educationName}
                        onChange={(e) => setEducationName(e.target.value)}
                        className={global.textInputEducation}
                    />
                </div>
            </Dialog>
        </div>
    );
}