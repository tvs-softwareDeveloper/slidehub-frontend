import { useState, useEffect } from "react";
import global from "../css/Global.module.css";
import { CreateSlide } from "../services/SlideService";
import styles from "../css/CreateSlide.module.css";
import { Rnd } from "react-rnd";
import { GetJiraLeaderboard } from "../services/widgets/JiraService";
import JiraWidget from "../components/widgets/JiraWidget";
import { GetAllSlides } from "../services/SlideService";
import { Slide } from "../components/Slide";
import stylesOverview from "../css/SlideOverview.module.css";

export default function CreateSlidePage() {
  const [slide, setSlide] = useState({
    duration: 5,
    backgroundColor: "#FFFFFF",
    isTemplate: false,
  });
  const [images, setImages] = useState([]);
  const [fileError, setFileError] = useState("");
  const [leaderboard, setLeaderboard] = useState([]);
  const [widgetType, setWidgetType] = useState("");

  const [textInputs, setTextInputs] = useState([
    {
      id: crypto.randomUUID(),
      inputValue: "",
      textColor: "#000000",
      fontSize: "16",
      position: { x: 0, y: 0 },
      size: { width: 150, height: 40 },
      layer: 1,
    },
  ]);

  const [templateSlides, setTemplateSlides] = useState([]);
  useEffect(() => {
    GetAllSlides()
      .then((response) => {
        const allSlides = response.data.slides;
        const templates = allSlides.filter(
          //filteren van data allslides
          (slide) => slide.isTemplate === true
        ); // Filter alleen template slides
        setTemplateSlides(templates);
      })
      .catch((error) => console.log(error));
  }, []);

  const handleImageUpload = (event) => {
    const files = event.target.files;
    const validImageTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/jpg",
      "application/pdf",
    ];

    if (files) {
      const fileArray = Array.from(files);
      const results = [];
      let allFilesValid = true;

      for (const file of fileArray) {
        const fileType = file.type;
        if (!validImageTypes.includes(fileType)) {
          allFilesValid = false;
          setFileError("Verkeerde bestand, alleen PNG/JPG/JPEG/PDF/GIF");
          event.target.value = "";
          break;
        }
      }

      if (allFilesValid) {
        setFileError("");
        fileArray.forEach((file) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            results.push({
              id: crypto.randomUUID(),
              src: reader.result,
              size: { width: 200, height: 200 },
              position: { x: 0, y: 0 },
              name: file.name,
              layer: 1,
            });
            if (results.length === fileArray.length) {
              setImages((prev) => [...prev, ...results]);
            }
          };
          reader.readAsDataURL(file);
        });
      }
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setSlide({
      ...slide,
      [e.target.name]: value,
    });
  };

  const handleAddInput = () => {
    setTextInputs([
      ...textInputs,
      {
        id: crypto.randomUUID(),
        inputValue: "",
        textColor: "#000000",
        fontSize: "16",
        position: { x: 0, y: 0 },
        size: { width: 150, height: 40 },
        layer: 1,
      },
    ]);
  };

  // Maak de slide en stuur naar backend
  function createSlideFunction() {
    if (
      slide?.name &&
      slide?.duration != null &&
      slide.backgroundColor != null
    ) {
      const slideImages = images.map((image) => ({
        xPosition: image.position.x,
        yPosition: image.position.y,
        width: image.size.width,
        height: image.size.height,
        imageUrl: image.src,
        name: image.name,
        layer: image.layer,
      }));

      const slideTexts = textInputs
        .filter((t) => t.inputValue.trim() !== "")
        .map((textInput) => ({
          xPosition: textInput.position.x,
          yPosition: textInput.position.y,
          width: textInput.size.width,
          height: textInput.size.height,
          fontSize: textInput.fontSize,
          text: textInput.inputValue,
          textColor: textInput.textColor,
          layer: textInput.layer,
        }));
      // voegt jira widget toe in create request als het geselecteerd is
      if (widgetType === "jira" && leaderboard.length > 0) {
        slide.slideJiraWidget = {
          color: "rgba(30, 109, 213, 0.9)",
          title: "🏆 Jira Leaderboard",
          leaderboard: leaderboard.map((u) => ({
            name: u.name,
            storyPoints: parseInt(u.storyPoints, 10),
            parentWidget: null,
          })),
          totalStoryPoints: leaderboard.reduce(
            (sum, u) => sum + u.storyPoints,
            0
          ),
        };
      }

      slide.slideTexts = slideTexts;
      CreateSlide(slide, slideImages)
        .then(() => {
          window.location.href = "/Slide";
        })
        .catch((error) => console.log(error));
    }
  }

  function deleteImage(image) {
    setImages((prev) => prev.filter((item) => item.id !== image.id));
    if (images.length === 1) {
      const fileInput = document.getElementById("fileInput");
      fileInput.value = "";
    }
  }

  const handleInputChange = (e, id) => {
    const { name, value } = e.target;
    setTextInputs((prev) =>
      prev.map((txt) =>
        txt.id === id
          ? { ...txt, [name]: name === "layer" ? parseInt(value) : value }
          : txt
      )
    );
  };

  function resetForm() {
    setSlide({
      name: "",
      duration: 5,
      backgroundColor: "#FFFFFF",
    });
  }

  function removeInput(id) {
    setTextInputs((prev) => prev.filter((txt) => txt.id !== id));
  }

  function navigateSlide() {
    window.location.href = "/Slide";
  }

  //data jira ophalen
  useEffect(() => {
    if (widgetType === "jira") {
      GetJiraLeaderboard()
        .then((response) => {
          console.log("📊 Jira leaderboard response:", response);

          // data is string json dus parsen naar json object
          let parsedData;
          try {
            parsedData = JSON.parse(response.data.jsonResponse);
          } catch (err) {
            console.error("❌ Kon Jira JSON niet parsen:", err);
            parsedData = { leaderboard: [] };
          }

          setLeaderboard(parsedData.leaderboard || []);
        })
        .catch((error) =>
          console.error("❌ Fout bij ophalen Jira leaderboard:", error)
        );
    }
  }, [widgetType]);

  // combineer images en texts in 1 lijst, en sorteer op layer
  const combinedElements = [
    ...images.map((img) => ({ ...img, type: "image" })),
    ...textInputs.map((txt) => ({ ...txt, type: "text" })),
  ].sort((a, b) => a.layer - b.layer);

  return (
    <div className={global.pageContainer}>
      <label className={global.header}>Slide aanmaken</label>
      <form className={global.formContainer}>
        {/* === Slide gegevens === */}
        <div className={global.formPart}>
          <label className={global.subHeaderStyle}> Gegevens</label>

          <div className={global.fieldGroup}>
            <label>Naam</label>
            <input
              name="name"
              value={slide?.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className={global.fieldGroup}>
            <label>Tijdsduur</label>
            <input
              name="duration"
              value={slide?.duration}
              onChange={handleChange}
              type="number"
              required
            />
          </div>
          <div className={global.fieldGroup}>
            <label>Achtergrondkleur</label>
            <input
              name="backgroundColor"
              value={slide?.backgroundColor}
              onChange={handleChange}
              type="color"
              required
            />
          </div>
        </div>

        {/* === Afbeelding upload === */}
        <div className={global.formPart}>
          <label className={global.subHeaderStyle}>Afbeelding</label>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              id="fileInput"
              className={styles.uploadButton}
              type="file"
              title=" "
              multiple
              onChange={handleImageUpload}
            />

            {/* Widget type dropdown */}
            <select
              value={widgetType}
              onChange={(e) => setWidgetType(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                backgroundColor: "#fff",
              }}
            >
              <option value="">Select widget type</option>
              <option value="jira">Jira</option>
              <option value="bitbucket">Bitbucket</option>
            </select>
          </div>

          {/* event. foutmelding */}
          {fileError && <p style={{ color: "red" }}>{fileError}</p>}

          {/* geüploade afbeeldingen tonen */}
          {images.map((image) => (
            <div key={image.id}>
              <label className={styles.imageNameStyle}>{image.name}</label>
              <input
                type="number"
                min="1"
                value={image.layer}
                onChange={(e) => {
                  setImages((prev) =>
                    prev.map((img) =>
                      img.id === image.id
                        ? { ...img, layer: parseInt(e.target.value) || 1 }
                        : img
                    )
                  );
                }}
                className={styles.layerInput}
              />
              <button
                className="pi pi-times"
                type="button"
                onClick={() => deleteImage(image)}
              ></button>
            </div>
          ))}
        </div>

        {/* === Tekst inputs === */}
        <div className={global.formPart}>
          <label className={global.subHeaderStyle}>Tekst</label>
          {textInputs.map((input) => (
            <div key={input.id} className={styles.inputDiv}>
              <input
                name="textColor"
                type="color"
                className={styles.colorInput}
                value={input.textColor}
                onChange={(e) => handleInputChange(e, input.id)}
              />
              <input
                name="inputValue"
                className={styles.addInputStyle}
                value={input.inputValue}
                maxLength="40"
                onChange={(e) => handleInputChange(e, input.id)}
              />
              <label style={{ marginLeft: "8px" }}>Layer:</label>
              <input
                name="layer"
                type="number"
                min="1"
                value={input.layer}
                onChange={(e) => handleInputChange(e, input.id)}
                className={styles.layerInput}
                placeholder="layer"
              /> 
              {textInputs.length > 1 && (
                <button
                  type="button"
                  className={styles.removeInputButton}
                  onClick={() => removeInput(input.id)}
                >
                  <i className="pi pi-times"></i>
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className={styles.addInputButton}
            onClick={handleAddInput}
          >
            Veld toevoegen +
          </button>
        </div>

        {/* === Preview === */}
        <div className={global.formPart}>
          <div
            className={styles.slideExample}
            style={{ backgroundColor: slide.backgroundColor }}
          >
            <div className={styles.imageContainer}>
              {combinedElements.map((item) => {
                if (item.type === "image") {
                  return (
                    <Rnd
                      key={item.id}
                      size={item.size}
                      position={item.position}
                      style={{ zIndex: item.layer, position: "absolute" }}
                      onDragStop={(e, d) => {
                        setImages((prev) =>
                          prev.map((img) =>
                            img.id === item.id
                              ? { ...img, position: { x: d.x, y: d.y } }
                              : img
                          )
                        );
                      }}
                      onResizeStop={(e, dir, ref, delta, position) => {
                        setImages((prev) =>
                          prev.map((img) =>
                            img.id === item.id
                              ? {
                                  ...img,
                                  size: {
                                    width: parseInt(ref.style.width, 10),
                                    height: parseInt(ref.style.height, 10),
                                  },
                                  position,
                                }
                              : img
                          )
                        );
                      }}
                      bounds="parent"
                      minWidth={100}
                      minHeight={100}
                      maxWidth={500}
                      maxHeight={500}
                    >
                      <img
                        src={item.src}
                        alt={item.name || ""}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </Rnd>
                  );
                }

                if (item.type === "text" && item.inputValue.trim() !== "") {
                  return (
                    <Rnd
                      key={item.id}
                      size={item.size}
                      position={item.position}
                      style={{ zIndex: item.layer, position: "absolute" }}
                      onDragStop={(e, d) => {
                        setTextInputs((prev) =>
                          prev.map((txt) =>
                            txt.id === item.id
                              ? { ...txt, position: { x: d.x, y: d.y } }
                              : txt
                          )
                        );
                      }}
                      onResizeStop={(e, dir, ref, delta, position) => {
                        setTextInputs((prev) =>
                          prev.map((txt) =>
                            txt.id === item.id
                              ? {
                                  ...txt,
                                  size: {
                                    width: parseInt(ref.style.width, 10),
                                    height: parseInt(ref.style.height, 10),
                                  },
                                  position,
                                }
                              : txt
                          )
                        );
                      }}
                      bounds="parent"
                      maxWidth={500}
                      maxHeight={500}
                    >
                      <div style={{ width: "100%", height: "100%" }}>
                        <label
                          style={{
                            display: "block",
                            width: "100%",
                            height: "100%",
                            color: item.textColor,
                            fontSize: `${item.fontSize}px`,
                            lineHeight: 1.2,
                            overflow: "hidden",
                            whiteSpace: "normal",
                          }}
                        >
                          {item.inputValue}
                        </label>
                      </div>
                    </Rnd>
                  );
                }
                return null;
              })}
              {/* === Jira Leaderboard Preview === */}
              {widgetType === "jira" && leaderboard.length > 0 && (
                <JiraWidget
                  widget={{
                    color: "rgba(30, 109, 213, 0.9)",
                    title: "🏆 Jira Leaderboard",
                    leaderboard,
                  }}
                />
              )}
            </div>
          </div>

          <div className={styles.templateCheckboxContainer}>
            <input
              type="checkbox"
              id="templateCheckbox"
              checked={slide.isTemplate}
              onChange={(e) =>
                setSlide((prev) => ({ ...prev, isTemplate: e.target.checked }))
              }
            />
            <label htmlFor="templateCheckbox">
              Deze slide opslaan als template
            </label>
          </div>

          {/* Buttons */}
          <div className={styles.buttonContainer}>
            <button
              className={global.addButton}
              onClick={navigateSlide}
              type="button"
            >
              Annuleren
            </button>
            <button
              className={global.addButton}
              onClick={resetForm}
              type="reset"
            >
              Wissen
            </button>
            <button
              className={global.addButton}
              type="button"
              onClick={createSlideFunction}
            >
              Aanmaken
            </button>
          </div>

          {/* === templates overzicht === */}
          {templateSlides.length > 0 && (
            <div style={{ marginTop: "3rem" }}>
              <label className={global.subHeaderStyle}>
                Beschikbare templates
              </label>
              <div className={stylesOverview.slideGrid}>
                {templateSlides.map((slide) => (
                  <div
                    key={slide.id}
                    onClick={() => {
                      setSlide({
                        name: slide.name + " (kopie)",
                        duration: slide.duration,
                        backgroundColor: slide.backgroundColor,
                        isTemplate: false,
                      });

                      // dit zorg dat images in slide komen
                      const templateImages = (slide.slideImages || []).map(
                        (img) => ({
                          id: crypto.randomUUID(),
                          src: "data:image/png;base64," + img.base64,
                          size: { width: img.width, height: img.height },
                          position: { x: img.xPosition, y: img.yPosition },
                          name: img.name,
                          layer: img.layer,
                        })
                      );
                      setImages(templateImages);

                      // dit zorgr dat texten in de slide komen
                      const templateTexts = (slide.slideTexts || []).map(
                        (txt) => ({
                          id: crypto.randomUUID(),
                          inputValue: txt.text,
                          textColor: txt.textColor,
                          fontSize: txt.fontSize,
                          position: { x: txt.xPosition, y: txt.yPosition },
                          size: { width: txt.width, height: txt.height },
                          layer: txt.layer,
                        })
                      );
                      setTextInputs(templateTexts);
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    <div
                      style={{
                        backgroundColor: slide.backgroundColor,
                      }}
                      className={stylesOverview.slideTemplate}
                    >
                      <Slide
                        slideData={slide}
                        currentSlideIndex={slide.id}
                        className={stylesOverview.slideContent}
                        labelClassName={
                          stylesOverview.labelStyle + " " + global.slideElement
                        }
                        imageClassName={
                          stylesOverview.slideImageDiv +
                          " " +
                          global.slideElement
                        }
                        scaleDown
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
