"use client";

import {useRouter} from "next/navigation";

export default function CheckoutPage() {
    const router = useRouter();
    
  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: 24 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>체크아웃</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1.2fr 0.8fr",
        gap: 16,
        marginTop: 16
      }}>
        {/* 왼쪽: 구매자 정보 */}
        <section style={{ border: "1px solid #e5e7eb", borderRadius: 16, padding: 16 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700 }}>구매자 정보</h2>

          <label style={{ display: "block", marginTop: 12, fontSize: 14 }}>
            이메일
            <input
              placeholder="example@email.com"
              style={{ width: "100%", marginTop: 6, padding: 12, borderRadius: 12, border: "1px solid #e5e7eb" }}
            />
          </label>

          <label style={{ display: "block", marginTop: 12, fontSize: 14 }}>
            이름(선택)
            <input
              placeholder="윤찌"
              style={{ width: "100%", marginTop: 6, padding: 12, borderRadius: 12, border: "1px solid #e5e7eb" }}
            />
          </label>

          <div style={{ marginTop: 14, fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>
            
          </div>
        </section>

        {/* 오른쪽: 주문 요약 */}
        <aside style={{ border: "1px solid #e5e7eb", borderRadius: 16, padding: 16, height: "fit-content" }}>
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>주문 요약</h2>

          <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between" }}>
            <span>전자책 1권</span>
            <b>9,900원</b>
          </div>

          <div style={{ marginTop: 10, borderTop: "1px solid #e5e7eb", paddingTop: 10, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 700 }}>총 결제금액</span>
            <span style={{ fontWeight: 900, fontSize: 18 }}>9,900원</span>
          </div>

          <button
            onClick={() => alert("✅ 데모: 결제 완료 화면으로 이동(추가 구현 가능)")}
            style={{
              width: "100%",
              marginTop: 14,
              padding: "14px 16px",
              borderRadius: 14,
              border: "none",
              background: "#111",
              color: "#fff",
              fontWeight: 800,
              cursor: "pointer"
            }}
          >
            결제하기(데모)
          </button>

          <button
            onClick={() => router.back()}
            style={{
              width: "100%",
              marginTop: 10,
              padding: "12px 16px",
              borderRadius: 14,
              border: "1px solid #e5e7eb",
              background: "#fff",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            이전으로
          </button>
        </aside>
      </div>
    </main>
  );
}
