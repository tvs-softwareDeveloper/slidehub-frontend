export default function JiraWidget({ widget }) {
  if (!widget || !widget.leaderboard) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        padding: "16px",
        backgroundColor: widget.color || "rgba(30, 109, 213, 0.9)",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        maxHeight: "90%",
        overflowY: "auto",
        minWidth: "250px",
        maxWidth: "80%",
      }}
    >
      <h3
        style={{
          textAlign: "center",
          marginBottom: "12px",
          fontSize: "20px",
          color: "#333",
        }}
      >
        {widget.title || "🏆 Jira Leaderboard"}
      </h3>

      {widget.leaderboard.map((user, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: index === 0 ? "#FFD700" : "#f5f5f5",
            padding: "10px 14px",
            marginBottom: "8px",
            borderRadius: "8px",
            fontWeight: index === 0 ? "bold" : "normal",
          }}
        >
          <span style={{ color: "#333" }}>
            {index + 1}. {user.name}
          </span>
          <span style={{ color: "#555" }}>{user.storyPoints} pts</span>
        </div>
      ))}

      <div
        style={{
          marginTop: "16px",
          textAlign: "center",
          fontSize: "14px",
          color: "black",
        }}
      >
        Totaal:{" "}
        <b>
          {widget.totalStoryPoints}
        </b>{" "}
        story points
      </div>
    </div>
  );
}
