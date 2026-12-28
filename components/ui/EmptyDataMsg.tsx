import { EmptyMsgProps } from "@/app/types/types";

export default function EmptyDataMsg({
  title,
  msg,
  width = "100%",
}: EmptyMsgProps) {
  return (
    <div className="emptyDataMsg" style={{ width, maxWidth: "100%" }}>
      <h2>{title}</h2>
      {msg && <p>{msg}</p>}
    </div>
  );
}
