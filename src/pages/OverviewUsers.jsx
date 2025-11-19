import global from "../css/Global.module.css";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "primeicons/primeicons.css";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { GetAllUsers } from "../services/UserService.jsx";
export default function OverviewUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const buttonEl = useRef(null);
    const confirmDelete = (user) => {
        confirmDialog({
            message: 'Weet je zeker dat je deze gebruiker wilt verwijderen?',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Ja',
            rejectLabel: 'Nee',
            accept: () => deleteUser(user),
        });
    };

    useEffect(() => {
        GetAllUsers()
            .then(response => {
                if (response?.data?.users) {
                    setUsers(response.data.users);
                } else {
                    setUsers([]);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error("Fout bij het ophalen van users:", error);
                setLoading(false);
            });
    }, []);

    function deleteUser(user) {
        console.log("nog niet werkend" + user);
    }

    const handleEdit = (userId) => {
        navigate(`/gebruikers/bewerken/${userId}`);
    };

    return (
        <div className={global.pageContainerOverview}>
                <h1>Gebruikers</h1>
                    <ConfirmDialog />
                    <DataTable
                        value={users}
                        paginator
                        rows={5}
                        rowsPerPageOptions={[5, 10, 25, 50]}
                        scrollable
                        scrollHeight="400px"
                        tableStyle={{ minWidth: '50rem' }}
                    >
                        <Column field="username" header="Gebruikersnaam" style={{ width: '25%' }}></Column>
                        <Column field="email" header="Email" style={{ width: '25%' }}></Column>
                        <Column field="role" header="Rol" style={{ width: '25%' }}></Column>
                            <Column body={(user) => (<button className={`${"pi pi-pencil"} ${global.iconStyle}`} onClick={() => handleEdit(user.id)}></button>)}></Column>
                            {/*<Column body={(user) => (<button ref={buttonEl} className={`${"pi pi-trash"} ${global.iconStyle}`} onClick={() => confirmDelete(user)}></button>)}></Column>*/}
                    </DataTable>
                
            <div className={global.buttonContainer}>
                <button onClick={() => navigate("/gebruikers/aanmaken")} className={global.addButton}>
                    Gebruiker aanmaken <i className="pi pi-plus"></i>
                    </button>
                </div>
            </div>
    );
}