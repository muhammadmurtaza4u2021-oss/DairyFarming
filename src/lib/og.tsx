import type { ReactElement } from "react";

export function renderOgImage(): ReactElement {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: "#F7F3EA",
        color: "#1B2A20",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "62px 56px 52px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", width: 48, height: 2, backgroundColor: "#B45F3C" }} />
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 4,
              color: "#B45F3C",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            Dairy Farm Assistant
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              lineHeight: 1,
              color: "#1F3D2C",
              fontWeight: 700,
              letterSpacing: -3,
            }}
          >
            Muhammad
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              lineHeight: 1.04,
              color: "#1F3D2C",
              fontWeight: 700,
              letterSpacing: -3,
            }}
          >
            Zulfiqar
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 26,
              fontSize: 32,
              color: "#B45F3C",
            }}
          >
            A steady hand for healthier herds.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #DDD4C4",
            paddingTop: 24,
          }}
        >
          <div style={{ display: "flex", fontSize: 21, color: "#5C665D" }}>
            5 Years’ Hands-On Experience · Open to International Roles
          </div>
          <div style={{ display: "flex", fontSize: 21, color: "#1F3D2C", fontWeight: 700 }}>
            Portfolio
          </div>
        </div>
      </div>

      <div
        style={{
          width: 300,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#1F3D2C",
          padding: "54px 32px",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "relative",
            width: 78,
            height: 78,
            borderRadius: 22,
            border: "2px solid rgba(247,243,234,0.25)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ display: "flex", fontSize: 42, color: "#F7F3EA", fontWeight: 700 }}>M</div>
          <div
            style={{
              display: "flex",
              position: "absolute",
              right: -7,
              top: -7,
              width: 18,
              height: 18,
              borderRadius: 99,
              backgroundColor: "#B45F3C",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <div
            style={{
              display: "flex",
              width: 38,
              height: 38,
              borderRadius: 99,
              border: "1px solid rgba(223,163,131,0.55)",
              alignItems: "center",
              justifyContent: "center",
              color: "#DFA383",
              fontSize: 22,
            }}
          >
            +
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 15,
              letterSpacing: 4,
              color: "rgba(247,243,234,0.55)",
              textTransform: "uppercase",
            }}
          >
            Dairy Care
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 15,
            letterSpacing: 2,
            color: "rgba(247,243,234,0.55)",
            textAlign: "center",
          }}
        >
          CATTLE · MILKING · CALVES
        </div>
      </div>
    </div>
  );
}
