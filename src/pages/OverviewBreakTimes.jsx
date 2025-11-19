import global from "../css/Global.module.css";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "primeicons/primeicons.css";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { getAllBreakTimes, deleteBreakTime } from "../services/BreakTimeService.jsx";
export default function OverviewBreakTimes() {
    const [breaks, setBreaks] = useState([]);
    const navigate = useNavigate();
    const buttonEl = useRef(null);
    const confirmDelete = (id) => {
        confirmDialog({
            message: 'Weet je zeker dat je deze pauze wilt verwijderen?',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Ja',
            rejectLabel: 'Nee',
            accept: () => deleteBreakTimeFunc(id),
        });
    };

    useEffect(() => {
        getAllBreakTimes()
            .then(response => {
                if (response?.breaks) {
                    setBreaks(response.breaks);
                } else {
                    setBreaks([]);
                }
            })
            .catch(error => {
                console.error("Fout bij het ophalen van pauzes:", error);
            });
    }, []);

    const deleteBreakTimeFunc = (id) => {
        deleteBreakTime(id)
        .then(window.location.href = "/Pauzes")
        .catch(error => {
            console.error("Fout bij het verwijderen van pauze:", error);
        });
    }

    const handleEdit = (breakId) => {
        navigate(`/pauzes/bewerken/${breakId}`);
    };

    return (
        <div className={global.pageContainerOverview}>
                <h1>Pauzes</h1>
                    <ConfirmDialog />
                    <DataTable
                        value={breaks}
                        paginator
                        rows={5}
                        rowsPerPageOptions={[5, 10, 25, 50]}
                        scrollable
                        scrollHeight="400px"
                        tableStyle={{ minWidth: '50rem' }}
                    >
                        <Column field="startsAt" header="Begintijd" style={{ width: '50%' }}></Column>
                        <Column field="endsAt" header="Eindtijd" style={{ width: '50%' }}></Column>
                            <Column body={(breakTime) => (<button className={`${"pi pi-pencil"} ${global.iconStyle}`} onClick={() => handleEdit(breakTime.id)}></button>)}></Column>
                            <Column body={(breakTime) => (<button ref={buttonEl} className={`${"pi pi-trash"} ${global.iconStyle}`} onClick={() => confirmDelete(breakTime.id)}></button>)}></Column>
                    </DataTable>
                
            <div className={global.buttonContainer}>
                <button onClick={() => navigate("/pauzes/aanmaken")} className={global.addButton}>
                    Pauze aanmaken <i className="pi pi-plus"></i>
                </button>
            </div>
        </div>
    );
}