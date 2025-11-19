import global from "../css/Global.module.css";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
export default function OverviewTemplate() {
    const customers = [{ name: "Persoon", country: "Nederland", company: "Scalda" }, { name: "Persoon", country: "Nederland", company: "Scalda" }, { name: "Persoon", country: "Nederland", company: "Scalda" }, { name: "Persoon", country: "Nederland", company: "Scalda" }, { name: "Persoon", country: "Nederland", company: "Scalda" }, { name: "Persoon", country: "Nederland", company: "Scalda" },];

    return (
        <div className={global.pageContainer}>

            <label className={global.header}>Slide overzicht</label>

            <div className={global.tableContainer}>
                <DataTable value={customers} paginator removableSort rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '50rem' }}>
                    <Column field="name" header="Name" sortable></Column>
                    <Column field="country" header="Country" sortable></Column>
                    <Column field="company" header="Company" sortable></Column>
                </DataTable>
            </div>

            <div className={global.buttonContainer}>
                <button className={global.addButton}>Slide aanmaken<i className={`${"pi pi-plus"} ${global.buttonIconStyle}`}></i></button>
            </div>


        </div>

    );
}