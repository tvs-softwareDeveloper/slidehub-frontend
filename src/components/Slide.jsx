import JiraWidget from "../components/widgets/JiraWidget";

export function Slide({
  slideData,
  currentSlideIndex,
  className,
  labelClassName,
  imageClassName,
  scaleDown,
}) {
  return (
    <div
      className={className}
      style={{ backgroundColor: slideData.backgroundColor }}
    >
      {slideData.slideTexts != null &&
        slideData.slideTexts.map((slideText) => {
          return (
            <label
              key={`text-${currentSlideIndex}-${slideText.text}`}
              className={labelClassName}
              style={{
                color: slideText.textColor,
                fontSize: `${slideText.fontSize * (scaleDown ? 0.667 : 1)}px`,
                width: `${slideText.width * (scaleDown ? 0.667 : 1)}px`,
                height: `${slideText.height * (scaleDown ? 0.667 : 1)}px`,
                left: `${slideText.xPosition * (scaleDown ? 0.667 : 1)}px`,
                top: `${slideText.yPosition * (scaleDown ? 0.667 : 1)}px`,
                zIndex: slideText.layer,
              }}
            >
              {slideText.text}
            </label>
          );
        })}
      {slideData.slideImages != null &&
        slideData.slideImages.map((slideImage) => {
          return (
            <img
              key={`image-${currentSlideIndex}-${slideImage.base64}`}
              className={imageClassName}
              src={"data:image/png;base64," + slideImage.base64}
              style={{
                left: `${slideImage.xPosition * (scaleDown ? 0.667 : 1)}px`,
                top: `${slideImage.yPosition * (scaleDown ? 0.667 : 1)}px`,
                width: `${slideImage.width * (scaleDown ? 0.667 : 1)}px`,
                height: `${slideImage.height * (scaleDown ? 0.667 : 1)}px`,
                zIndex: slideImage.layer,
              }}
            ></img>
          );
        })}
      {slideData.jiraWidget && <JiraWidget widget={slideData.jiraWidget} />}
    </div>
  );
}
