export default function Home() {
  return (
    <main style={{ maxWidth: 420, margin: "80px auto", padding: 16 }}>
      <h1 style={{ fontSize: 28, fontWeight: 900 }}>냉장고 요정</h1>
      <p style={{ marginTop: 10, color: "#555" }}>
        오늘은 냉장고 재료로 뭐 해먹을까?
      </p>

      <div style={{ display: "grid", gap: 12, marginTop: 24 }}>
        <a
          href="/login"
          style={{
            display: "block",
            textAlign: "center",
            padding: "12px 14px",
            borderRadius: 10,
            border: "1px solid #ddd",
            fontWeight: 700,
            textDecoration: "none",
            color: "#111",
            background: "#fff",
          }}
        >
          로그인하러 가기
        </a>

        <a
          href="/ebook"
          style={{
            display: "block",
            textAlign: "center",
            padding: "12px 14px",
            borderRadius: 10,
            border: "none",
            fontWeight: 800,
            textDecoration: "none",
            color: "#111",
            background: "#FEE500",
          }}
        >
          전자책 보러 가기
        </a>
      </div>
    </main>
  );
}
