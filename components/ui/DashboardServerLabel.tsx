type LabelProps = {
  title: string;
  text: string;
};

export default function DashboardServerLabel({ title, text }: LabelProps) {
  return (
    <div className="dashboardLabel">
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  );
}
