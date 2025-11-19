import { useEffect, useState } from "react";
import global from "../css/Global.module.css";
import { UpdateSlideById } from "../services/SlideService";
import styles from "../css/CreateSlide.module.css";
import { useLocation } from "react-router-dom";
import { Rnd } from "react-rnd";

export default function EditSlidePage() {
  const [slide, setSlide] = useState({
    duration: 5,
    backgroundColor: "#FFFFFF",
  });
  const [images, setImages] = useState([]);
  const [textInputs, setTextInputs] = useState([]);
  const location = useLocation();

  useEffect(() => {
    setSlide(location.state);

    // zzet images om naar intern formaat
    const slideImages = location.state.slideImages.map((image) => ({
      id: crypto.randomUUID(),
      type: "image",
      src: "data:image/png;base64," + image.base64,
      position: { x: image.xPosition, y: image.yPosition },
      size: { width: image.width, height: image.height },
      name: image.name,
      layer: Number(image.layer),
    }));
    setImages(slideImages);

    // zet teksten om naar intern formaat
    const slideTexts = location.state.slideTexts.map((text) => {
          console.log("DB text layer:", text.layer, "converted:", Number(text.layer ?? 1)); 

      const fittedFontSize = getFittedFontSize(
        text.text,
        text.width,
        text.height
      );
      return {
        id: crypto.randomUUID(),
        type: "text",
        inputValue: text.text,
        textColor: text.textColor,
        fontSize: fittedFontSize,
        position: { x: text.xPosition, y: text.yPosition },
        size: { width: text.width, height: text.height },
        layer: Number(text.layer ?? 1),
      };
    });

    setTextInputs(slideTexts);
  }, []);

  function getFittedFontSize(text, boxWidth, boxHeight) {
    let fontSize = boxHeight;

    const temp = document.createElement("span");
    temp.style.fontSize = `${fontSize}px`;
    temp.style.visibility = "hidden";
    temp.style.position = "absolute";
    temp.style.whiteSpace = "nowrap";
    temp.innerText = text;
    document.body.appendChild(temp);

    if (temp.offsetWidth > boxWidth) {
      fontSize = (boxWidth / temp.offsetWidth) * fontSize;
    }

    document.body.removeChild(temp);
    return fontSize;
  }

  const handleImageUpload = (event) => {
    const files = event.target.files;
    if (files) {
      const fileArray = Array.from(files);
      const results = [];

      fileArray.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          results.push({
            id: crypto.randomUUID(),
            type: "image",
            src: reader.result,
            position: { x: 0, y: 0 },
            size: { width: 200, height: 200 },
            name: file.name,
            layer: images.length + textInputs.length + results.length,
          });
          if (results.length === fileArray.length) {
            setImages((prev) => [...prev, ...results]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setSlide({
      ...slide,
      [e.target.name]: value,
    });
  };

  function updateSlideFunction() {
    const slideImages = images.map((image) => ({
      xPosition: image.position.x,
      yPosition: image.position.y,
      width: image.size.width,
      height: image.size.height,
      imageUrl: image.src,
      name: image.name,
      layer: Number(image.layer) || 1,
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

    slide.slideTexts = slideTexts;

    UpdateSlideById(slide, slideImages)
      .then(() => {
        navigateSlide();
      })
      .catch((error) => {
        console.log(error);
      });
  }

  function resetForm() {
    setSlide({
      name: "",
      duration: 5,
      backgroundColor: "#FFFFFF",
    });
    setImages([]);
    setTextInputs([]);
  }

  const handleInputChange = (e, id) => {
    let value = e.target.value;
    if (e.target.name === "layer") {
      value = Number(value); // altijd getal
    }
    setTextInputs((prev) =>
      prev.map((input) =>
        input.id === id ? { ...input, [e.target.name]: value } : input
      )
    );
  };

  const handleAddInput = () => {
    setTextInputs([
      ...textInputs,
      {
        id: crypto.randomUUID(),
        type: "text",
        inputValue: "",
        textColor: "#000000",
        fontSize: 20,
        position: { x: 0, y: 0 },
        size: { width: 150, height: 40 },
        layer: images.length + textInputs.length,
      },
    ]);
  };

  function removeInput(id) {
    setTextInputs((prev) => prev.filter((input) => input.id !== id));
  }

  function deleteImage(image) {
    setImages((prevItems) => prevItems.filter((item) => item.id !== image.id));
  }

  function navigateSlide() {
    window.location.href = "/Slide";
  }

  const combinedElements = [...images, ...textInputs].sort(
    (a, b) => Number(a.layer) - Number(b.layer)
  );

  return (
    <div className={global.pageContainer}>
      <label className={global.header}>Slide aanpassen</label>
      <form className={global.formContainer}>
        <div className={global.formPart}>
          <label className={global.subHeaderStyle}> Gegevens</label>
          <div className={global.fieldGroup}>
            <label>Naam</label>
            <input
              name="name"
              value={slide?.name}
              onChange={handleChange}
              required
            ></input>
          </div>
          <div className={global.fieldGroup}>
            <label>Tijdsduur</label>
            <input
              name="duration"
              value={slide?.duration}
              onChange={handleChange}
              type="number"
              required
            ></input>
          </div>
          <div className={global.fieldGroup}>
            <label>Achtergrondkleur</label>
            <input
              name="backgroundColor"
              value={slide?.backgroundColor}
              onChange={handleChange}
              type="color"
              required
            ></input>
          </div>
          <br />
        </div>

        {/* === Afbeelding upload === */}
        <div className={global.formPart}>
          <label className={global.subHeaderStyle}> Afbeelding</label>
          <div>
            <input
              id="fileInput"
              className={styles.uploadButton}
              type="file"
              title=" "
              multiple
              onChange={handleImageUpload}
            />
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
              <input
                name="layer"
                type="number"
                min="1"
                value={input.layer !== undefined ? input.layer : 1}
                onChange={(e) => handleInputChange(e, input.id)}
                className={styles.layerInput}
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
                      onResizeStop={(e, direction, ref, delta, position) => {
                        setImages((prev) =>
                          prev.map((img) =>
                            img.id === item.id
                              ? {
                                  ...img,
                                  size: {
                                    width: parseInt(ref.style.width),
                                    height: parseInt(ref.style.height),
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
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </Rnd>
                  );
                } else {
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
                      onResize={(e, direction, ref, delta, position) => {
                        setTextInputs((prev) =>
                          prev.map((txt) => {
                            if (txt.id === item.id) {
                              const width = parseInt(ref.style.width);
                              const height = parseInt(ref.style.height);
                              let fontSize = height;

                              const temp = document.createElement("span");
                              temp.style.fontSize = `${fontSize}px`;
                              temp.style.visibility = "hidden";
                              temp.style.position = "absolute";
                              temp.style.whiteSpace = "nowrap";
                              temp.innerText = txt.inputValue;
                              document.body.appendChild(temp);

                              if (temp.offsetWidth > width) {
                                fontSize =
                                  (width / temp.offsetWidth) * fontSize;
                              }
                              document.body.removeChild(temp);

                              return {
                                ...txt,
                                size: { width, height },
                                position,
                                fontSize,
                              };
                            }
                            return txt;
                          })
                        );
                      }}
                      bounds="parent"
                      maxWidth={500}
                      maxHeight={500}
                    >
                      <div>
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
                            border: "1px solid black",
                          }}
                        >
                          {item.inputValue}
                        </label>
                      </div>
                    </Rnd>
                  );
                }
              })}
            </div>
          </div>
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
              onClick={updateSlideFunction}
            >
              Opslaan
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
