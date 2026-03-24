export default function Header() {
  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "teal",
        height: "200px",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "35px",
        boxShadow: "0px 5px 13px purple",
      }}
    >
      <h1 style={{ color: "white" }}>
        This is a header
      </h1>
    </div>
  );
}