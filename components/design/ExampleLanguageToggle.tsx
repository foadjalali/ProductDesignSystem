import { Languages } from 'lucide-react';

export default function ExampleLanguageToggle({
  persian,
  onChange,
}: {
  persian: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="example-language" role="group" aria-label="Preview language">
      <Languages />
      <button className={!persian ? 'active' : ''} onClick={() => onChange(false)}>
        EN
      </button>
      <button className={persian ? 'active' : ''} onClick={() => onChange(true)}>
        فا
      </button>
    </div>
  );
}
