"use client";

import { useRouter } from "next/navigation";

export default function EbookPage() {
  const router = useRouter();

  const buy = () => {
    router.push("/checkout");
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f7f7f7",
        padding: "40px 16px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <section style={{ width: "min(820px, 100%)" }}>
        {/* 상단 헤더 */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ fontSize: 13, color: "#666", margin: 0 }}>
            냉장고 요정 · 전자책
          </p>
          <h1 style={{ fontSize: 28, margin: "8px 0 6px", fontWeight: 900 }}>
            부업 콘텐츠 구별법
          </h1>
          <p style={{ fontSize: 15, color: "#444", margin: 0, lineHeight: 1.6 }}>
            “그럴듯해서 더 위험했던 순간들”을 정리해서,
            다음엔 흔들리지 않게 기준을 만드는 책.
          </p>
          <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
          <button
            onClick={() => {
              const el = document.getElementById("detail");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              padding: "10px 12px",
              borderRadius: 12,
              border: "1px solid #ddd",
              background: "#fff",
              cursor: "pointer",
              fontWeight: 800,
            }}
          >
            목차/미리보기 보기
          </button>

          <button
            onClick={() => router.push("/checkout")}
            style={{
              padding: "10px 12px",
              borderRadius: 12,
              border: "none",
              background: "#111",
              color: "#fff",
              cursor: "pointer",
              fontWeight: 900,
            }}
          >
            바로 구매하기
          </button>
        </div>
        </div>

        {/* 카드 레이아웃 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.6fr 1fr",
            gap: 14,
          }}
        >
          {/* 왼쪽: 설명/목차/미리보기 */}
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              padding: 18,
              boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
            }}
          >
            <h2 style={{ fontSize: 18, margin: "0 0 10px", fontWeight: 900 }}>
              이런 분에게 좋아요
            </h2>
            <ul style={{ margin: 0, paddingLeft: 18, color: "#333", lineHeight: 1.8 }}>
              <li>부업/전자책 광고를 보면 마음이 급해지는 사람</li>
              <li>결제 직전까지 갔다가 “나 지금 뭐하지?” 싶은 사람</li>
              <li>사고 나서 후회하기 싫어서 기준이 필요한 사람</li>
            </ul>

            <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "18px 0" }} />

            <h2 style={{ fontSize: 18, margin: "0 0 10px", fontWeight: 900 }}>
              목차 (샘플)
            </h2>
            <ol style={{ margin: 0, paddingLeft: 18, color: "#333", lineHeight: 1.9 }}>
              <li>나도 진짜 넘어갈 뻔했다</li>
              <li>부업·전자책 광고는 왜 다 비슷해 보일까</li>
              <li>이 상태일 때 결제하면 거의 후회한다 (체크리스트)</li>
              <li>그럼 언제 사는 게 맞을까</li>
              <li>구매 전에 나를 지키는 기준 5가지</li>
            </ol>

            <div
              style={{
                marginTop: 18,
                padding: 14,
                borderRadius: 14,
                background: "#fafafa",
                border: "1px solid #eee",
              }}
            >
              <p style={{ margin: 0, fontSize: 13, color: "#666" }}>
                미리보기
              </p>
              <p style={{ margin: "8px 0 0", lineHeight: 1.7, color: "#222" }}>
                “이게 나한테 필요한지”보다  
                “지금 안 하면 손해일 것 같은지”를 먼저 보게 될 때,  
                판단은 이미 흔들리고 있다.
              </p>
            </div>

            <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
              <button
                onClick={() => router.push("/")}
                style={{
                  flex: 1,
                  padding: "12px 14px",
                  borderRadius: 12,
                  border: "1px solid #ddd",
                  background: "#fff",
                  cursor: "pointer",
                  fontWeight: 800,
                }}
              >
                홈으로
              </button>
              <button
                onClick={() => router.push("/login")}
                style={{
                  flex: 1,
                  padding: "12px 14px",
                  borderRadius: 12,
                  border: "1px solid #ddd",
                  background: "#fff",
                  cursor: "pointer",
                  fontWeight: 800,
                }}
              >
                로그인으로
              </button>
            </div>
          </div>

          {/* 오른쪽: 구매 박스 */}
          <aside
            style={{
              background: "#fff",
              borderRadius: 16,
              padding: 18,
              height: "fit-content",
              boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
              position: "sticky",
              top: 16,
            }}
          >
            <div style={{ marginBottom: 12 }}>
              <p style={{ margin: 0, fontSize: 13, color: "#666" }}>가격</p>
              <p style={{ margin: "6px 0 0", fontSize: 24, fontWeight: 900 }}>
                9,900원
              </p>
              <p style={{ margin: "6px 0 0", fontSize: 13, color: "#666", lineHeight: 1.5 }}>
                * 포트폴리오용 데모라서 가격/결제는 추후 연결
              </p>
            </div>

            <button
              onClick={buy}
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: 12,
                border: "none",
                background: "#111",
                color: "#fff",
                cursor: "pointer",
                fontWeight: 900,
              }}
            >
              전자책 구매하기
            </button>

            <div style={{ marginTop: 12, fontSize: 13, color: "#666", lineHeight: 1.7 }}>
              <div>✓ 결제 연결 전 단계</div>
              <div>✓ 상세페이지/구매흐름 포트폴리오용</div>
              <div>✓ 다음: checkout 페이지 만들기</div>
            </div>
          </aside>
        </div>

        <p style={{ marginTop: 16, fontSize: 12, color: "#888" }}>
          다음 단계: “전자책 구매하기” 클릭 시 이동할 <b>/checkout</b> 페이지 만들고,
          결제 유도 흐름(소개 → 신뢰 → 구매)을 완성하자.
        </p>
      </section>
    </main>
  );
}