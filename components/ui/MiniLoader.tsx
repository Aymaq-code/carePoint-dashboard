type MiniProps = {
  children: string;
};

export default function MiniLoader({ children }: MiniProps) {
  return (
    <div className="miniLoader">
      <h3>{children}</h3>
    </div>
  );
}
