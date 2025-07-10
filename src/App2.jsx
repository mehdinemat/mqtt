import useHDStream from "./hooks/useHDStream";

export default function App() {
  const { videoRef, status } = useHDStream({
    deviceKey: "QekKBQUbBIWVagiCElxwpWYMpBGASo",
    cloudKey: "AKIAxxxxxxG5Q",
    changeStatus: console.log,
    encrypted: false,
    profile: null,
  });

  return (
    <div>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted // optional: helpful for auto-play policies
        style={{ width: "100%", maxWidth: "640px" }}
      />
    </div>
  );
}
