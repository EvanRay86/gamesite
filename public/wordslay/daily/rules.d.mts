// The server only needs the replay and scoring surface.
interface VerifiedRun {
  readonly end: "won" | "lost";
}
export function replay(day: number, moves: unknown): VerifiedRun | null;
export function score(run: VerifiedRun): { total: number; top: number; grade: string };
