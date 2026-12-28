import { Checkbox } from "../ui/checkbox";

export function TutorialStep({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="tutorial-step">
      <Checkbox
        id={title}
        name={title}
        className="tutorial-step__checkbox"
      />
      <label
        htmlFor={title}
        className="tutorial-step__label"
      >
        <span className="tutorial-step__title">{title}</span>
        <div className="tutorial-step__description">
          {children}
        </div>
      </label>
    </li>
  );
}
