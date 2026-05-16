import "./index.css";

export default function AddListeners() {
  let e;
  const playVideo = (e) => {
    alert("Playing Video!");
    e.stopPropagation();
  };
  const uploadImage = (e) => alert("Uploading Image!");
  return <Button playVideo={playVideo} uploadImage={uploadImage} />;
}

function Button({ playVideo, uploadImage }) {
  return (
    <div
      className="parent-div"
      onClick={() => {
        alert("Parent div is clicked!");
      }}
    >
      <button onClick={playVideo}>Play Video!</button>
      <button onClick={uploadImage}>Upload Image!</button>
    </div>
  );
}
