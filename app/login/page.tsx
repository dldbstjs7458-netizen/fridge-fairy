"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  const btnStyle = (bg: string) => ({
    marginTop: 12,
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    border: bg === "#ffffff" ? "1px solid #e5e5e5" : "none",
    background: bg,
    fontWeight: 800,
    cursor: "pointer",
  });

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f5f5",
      }}
    >
      <section
        style={{
          width: 320,
          padding: 24,
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: 20, fontWeight: 900 }}>냉장고 요정</h1>
        <p style={{ fontSize: 14, color: "#666", marginTop: 6 }}>
          로그인 페이지
        </p>

        {/* ✅ 카카오는 아직 개발자 설정 안 했으면 일단 막아두자 */}
        <button
          onClick={() => alert("카카오 로그인은 준비중! (개발자 설정 후 연결)")}
          style={{
            marginTop: 24,
            width: "100%",
            padding: "12px 14px",
            borderRadius: 10,
            border: "none",
            background: "#FEE500",
            fontWeight: 800,
            cursor: "pointer",
          }}
        >
          카카오로 시작하기
        </button>

        {/* ✅ 진짜 로그인: NextAuth로 이동 */}
        <button
          style={btnStyle("#ffffff")}
          onClick={() => signIn("google", { callbackUrl: "/ebook" })}
        >
          구글로 시작하기
        </button>

        <button
          style={btnStyle("#03C75A")}
          onClick={() => signIn("naver", { callbackUrl: "/ebook" })}
        >
          네이버로 시작하기
        </button>

        {/* ✅ 토스는 NextAuth 기본 provider에 없음 → 일단 데모로 */}
        <button
          style={btnStyle("#0064FF")}
          onClick={() => alert("토스 로그인은 데모 버튼! (추후 별도 OAuth 필요)")}
        >
          토스로 시작하기
        </button>
      </section>
    </main>
  );
}