import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { useGameStore } from "../stores/useGameStore";
import { NUM_CANDIES } from "../constants/candies";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const Hud: React.FC = () => {
  const collected = useGameStore((s) => s.collectedCount);
  const startTimer = useGameStore((s) => s.startTimer);
  const stopTimer = useGameStore((s) => s.stopTimer);
  const timerStartMs = useGameStore((s) => s.timerStartMs);
  const timerEndMs = useGameStore((s) => s.timerEndMs);
  const setGameOver = useGameStore((s) => s.setGameOver);
  const isGameOver = useGameStore((s) => s.isGameOver);

  const [nowMs, setNowMs] = useState<number>(
    typeof performance !== "undefined" ? performance.now() : 0
  );
  const rafRef = useRef<number | null>(null);
  const [username, setUsername] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const queryClient = useQueryClient();

  const apiBase = "http://localhost:3000";
  const LEADERBOARD_LIMIT = 10;

  type LeaderboardEntry = { rank: number; username: string; elapsedMs: number };
  type LeaderboardResponse = { total: number; entries: LeaderboardEntry[] };

  useEffect(() => {
    if (timerStartMs === null) {
      startTimer();
    }
  }, [startTimer, timerStartMs]);

  useEffect(() => {
    const tick = () => {
      setNowMs(performance.now());
      rafRef.current = requestAnimationFrame(tick);
    };
    const running = timerStartMs !== null && timerEndMs === null;
    if (running) {
      rafRef.current = requestAnimationFrame(tick);
      return () => {
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      };
    }
  }, [timerStartMs, timerEndMs]);

  useEffect(() => {
    if (
      collected >= NUM_CANDIES &&
      timerStartMs !== null &&
      timerEndMs === null
    ) {
      stopTimer();
      setGameOver(true);
    }
  }, [collected, timerStartMs, timerEndMs, stopTimer, setGameOver]);

  const formatMs = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");
    return `${mm}:${ss}`;
  };

  const elapsedMs =
    timerStartMs === null ? 0 : (timerEndMs ?? nowMs) - timerStartMs;
  const timeText = formatMs(Math.max(0, elapsedMs));

  const leaderboardQuery = useQuery<LeaderboardResponse>({
    queryKey: ["leaderboard", LEADERBOARD_LIMIT],
    queryFn: async () => {
      const url = `${apiBase}/leaderboard?limit=${LEADERBOARD_LIMIT}`;
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok)
        throw new Error(`Failed to fetch leaderboard (${res.status})`);
      return (await res.json()) as LeaderboardResponse;
    },
    enabled: isGameOver,
    staleTime: 30_000,
  });

  const submitScoreMutation = useMutation({
    mutationFn: async (vars: { username: string; elapsedMs: number }) => {
      const res = await fetch(`${apiBase}/scores`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(vars),
      });
      if (!res.ok) {
        const msg = await res.text().catch(() => "");
        throw new Error(msg || `Failed to submit score (${res.status})`);
      }
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
    },
  });

  if (typeof document === "undefined") return null;

  return createPortal(
    <>
      {isGameOver && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            background: "#f3efe2",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <div
            style={{
              width: "min(520px, 90vw)",
              color: "#222",
              fontFamily:
                'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
              background: "rgba(255,255,255,0.65)",
              borderRadius: "12px",
              boxShadow: "0 6px 24px rgba(0,0,0,0.18)",
              padding: "20px 20px 16px",
              border: "1px solid rgba(0,0,0,0.08)",
            }}
          >
            <div
              style={{
                fontSize: "22px",
                fontWeight: 700,
                marginBottom: "12px",
              }}
            >
              You collected all the candies!
            </div>
            <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
              <div
                style={{
                  flex: "1",
                  background: "#faf7ee",
                  border: "1px solid rgba(0,0,0,0.08)",
                  borderRadius: "8px",
                  padding: "10px 12px",
                }}
              >
                <div style={{ fontSize: "12px", color: "#666" }}>Candies</div>
                <div style={{ fontSize: "18px", fontWeight: 600 }}>
                  {collected} / {NUM_CANDIES}
                </div>
              </div>
              <div
                style={{
                  flex: "1",
                  background: "#faf7ee",
                  border: "1px solid rgba(0,0,0,0.08)",
                  borderRadius: "8px",
                  padding: "10px 12px",
                }}
              >
                <div style={{ fontSize: "12px", color: "#666" }}>Time</div>
                <div style={{ fontSize: "18px", fontWeight: 600 }}>
                  {timeText}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label
                htmlFor="playerName"
                style={{
                  fontSize: "12px",
                  color: "#555",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Enter your username
              </label>
              <input
                id="playerName"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your name"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid rgba(0,0,0,0.2)",
                  outline: "none",
                  fontSize: "14px",
                  background: "#fff",
                }}
              />
            </div>

            <button
              onClick={() => {
                if (submitted || submitScoreMutation.isPending) return;
                const cleanName = username.trim() || "anonymous";
                submitScoreMutation.mutate({
                  username: cleanName,
                  elapsedMs: Math.max(0, elapsedMs),
                });
              }}
              disabled={submitted || submitScoreMutation.isPending}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "none",
                background:
                  submitted || submitScoreMutation.isPending ? "#666" : "#222",
                color: "#fff",
                fontSize: "14px",
                fontWeight: 600,
                cursor:
                  submitted || submitScoreMutation.isPending
                    ? "not-allowed"
                    : "pointer",
                marginBottom: "16px",
              }}
            >
              {submitted
                ? "Submitted"
                : submitScoreMutation.isPending
                ? "Submitting..."
                : "Submit"}
            </button>
            {submitScoreMutation.isError && (
              <div
                style={{
                  color: "#b00020",
                  fontSize: "12px",
                  marginBottom: "8px",
                }}
              >
                {(submitScoreMutation.error as Error)?.message ||
                  "Failed to submit score"}
              </div>
            )}

            <div
              style={{
                background: "#faf7ee",
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: "8px",
                padding: "10px 12px",
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  marginBottom: "8px",
                }}
              >
                Leaderboard
              </div>
              <div style={{ display: "grid", gap: "6px" }}>
                {leaderboardQuery.isPending && (
                  <div style={{ fontSize: "12px", color: "#666" }}>
                    Loading...
                  </div>
                )}
                {leaderboardQuery.isError && (
                  <div style={{ fontSize: "12px", color: "#b00020" }}>
                    Failed to load leaderboard
                  </div>
                )}
                {leaderboardQuery.data?.entries?.map((e) => (
                  <div
                    key={e.rank}
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <span>
                      {e.rank}. {e.username}
                    </span>
                    <span>{formatMs(e.elapsedMs)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      <div
        style={{
          position: "fixed",
          top: "12px",
          left: "12px",
          zIndex: 1000,
          color: "#ffffff",
          fontFamily:
            'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
          fontSize: "18px",
          background: "rgba(0, 0, 0, 0.45)",
          padding: "8px 12px",
          borderRadius: "8px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
          pointerEvents: "none",
        }}
      >
        {timeText}
      </div>
      <div
        style={{
          position: "fixed",
          top: "12px",
          right: "12px",
          zIndex: 1000,
          color: "#ffffff",
          fontFamily:
            'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
          fontSize: "18px",
          background: "rgba(0, 0, 0, 0.45)",
          padding: "8px 12px",
          borderRadius: "8px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
          pointerEvents: "none",
        }}
      >
        {collected} / {NUM_CANDIES}
      </div>
    </>,
    document.body
  );
};

export default Hud;
