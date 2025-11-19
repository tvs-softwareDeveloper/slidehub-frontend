import global from "../css/Global.module.css";
import { useEffect, useState, useRef } from "react";
import { GetAllSlides } from "../services/SlideService";
import { DeleteSlideById } from "../services/SlideService";
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { SelectButton } from 'primereact/selectbutton';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { useNavigate } from "react-router";
import styles from "../css/SlideOverview.module.css";
import { Slide } from "../components/Slide";

export default function OverviewSlide() {
    const [useList, setUseList] = useState(false);
    const [slides, setSlides] = useState();
    const navigate = useNavigate();
    const buttonEl = useRef(null);

    const confirmDelete = (slide) => {
        confirmDialog({
            message: 'Weet je zeker dat je de slide wilt verwijderen?',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Ja',
            rejectLabel: 'Nee',
            accept: () => deleteSlide(slide),
        });
    };

    useEffect(() => {
        GetAllSlides().then((response) => {
            setSlides(response.data.slides);
        }).catch((error) => {
            console.log(error);
        });
    }, []);

    function navigateCreateSlide() {
        window.location.href = "/Slide/aanmaken";
    }

    function updateSlide(slide) {
        const slideToSend = slides.filter(item => item.name == slide.name);
        navigate("/Slide/Edit", { state: slideToSend[0] });
    }

    function deleteSlide(slide) {
        if (slide != null) {
            DeleteSlideById(slide).then(() => {
                window.location.href = "/Slide";
            }).catch((error) => {
                console.log(error);
            });
        }
    };

    return (
        <div className={global.pageContainer}>
            <ConfirmDialog />
            <label className={global.header}>Slide overzicht</label>

            <div className={styles.slideViewStyleSelect}>
                <SelectButton value={useList} onChange={(e) => setUseList(e.value)} options={[{ label: "Overzicht", value: false }, { label: "Lijst", value: true }]} />
            </div>
            
            {useList ? (
                <DataTable value={slides} tableStyle={{ minWidth: '50rem' }}>
                    <Column field="name" header="Naam" />
                    <Column
                        field="duration"
                        header="Tijdsduur"
                        body={slide => <>{`${slide.duration / 1000} sec.`}</>}
                    />
                    <Column
                        header="Opties"
                        body={slide => (
                            <div className="flex gap-2">
                                <button className={`${"pi pi-pen-to-square"} ${global.iconStyle}`} onClick={() => updateSlide(slide)} />
                                <button ref={buttonEl} className={`${"pi pi-trash"} ${global.iconStyle}`} onClick={() => confirmDelete(slide)} />
                            </div>
                        )}
                    />
                </DataTable>
            ) : (
                <div className={styles.slideGrid}>
                    {slides != null && slides.map((slide) => (
                        <div key={slide.name}>
                            <div
                                style={{
                                    backgroundColor: slide.backgroundColor
                                }}
                                className={styles.slideTemplate}
                            >
                                <Slide
                                    slideData={slide}
                                    currentSlideIndex={slide.id}
                                    className={styles.slideContent}
                                    labelClassName={styles.labelStyle + " " + global.slideElement}
                                    imageClassName={styles.slideImageDiv + " " + global.slideElement}
                                    scaleDown
                                />
                                <div className={styles.hidden}>
                                    <div className={styles.buttonContainer}>
                                        <button className={`${"pi pi-pen-to-square"} ${global.iconStyle}`} onClick={() => updateSlide(slide)} />
                                        <button ref={buttonEl} className={`${"pi pi-trash"} ${global.iconStyle}`} onClick={() => confirmDelete(slide)} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className={global.buttonContainer}>
                <button className={`${styles.changeButton} ${global.addButton}`} onClick={navigateCreateSlide}>Slide aanmaken<i className={`${"pi pi-plus"} ${global.buttonIconStyle}`}></i></button>
            </div>
        </div>
    );


}