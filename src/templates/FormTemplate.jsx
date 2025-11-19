import global from "../css/Global.module.css";
export default function FormTemplate() {
    return (
        <div className={global.pageContainer}>

            <label className={global.header}>Slide aanmaken</label>

            <div className={global.formContainer}>
                <div className={global.formPart}>
                    <label className={global.subHeaderStyle}> info</label>
                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>
                    </div>

                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>

                    </div>
                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>
                    </div>

                    
                </div>

                <div className={global.formPart}>
                    <label className={global.subHeaderStyle}> info</label>
                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>
                    </div>

                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>

                    </div>
                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>

                    </div>
                   
                </div>

                <div className={global.formPart}>
                    <label className={global.subHeaderStyle}> info</label>

                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>
                    </div>

                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>

                    </div>
                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>

                    </div>
                   
                </div>

                <div className={global.formPart}>
                    <label className={global.subHeaderStyle}> info</label>

                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>
                    </div>

                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>

                    </div>
                    <div className={global.fieldGroup}>
                        <label>test</label>
                        <input></input>

                    </div>
                   
                </div>


            </div>

            <div className={global.buttonContainer}>
                <button>verwijderen</button>
                <button>wissen</button>
                <button>aanmaken</button></div>


        </div>

    );
}