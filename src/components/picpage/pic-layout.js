const ThumbnailItem = (props) => {
  const { imageDetails, isActive, onClickThumbnail } = props;
  const { id, thumbnailUrl, thumbnailAltText } = imageDetails;

  const onClickImage = () => {
    onClickThumbnail(id);
  };

  const imageClass = isActive ? "thumbnail active" : "thumbnail";

  return (
    <li>
      <button type="button" className="thumbnail-button" onClick={onClickImage}>
        <img src={thumbnailUrl} alt={thumbnailAltText} className={imageClass} />
      </button>
    </li>
  );
};

export default ThumbnailItem;
