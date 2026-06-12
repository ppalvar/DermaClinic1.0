import { useState } from 'react';
import type { MultiLangInputProps, Lang, MultiLang } from '../../types';

const LANGS: Lang[] = ['es', 'en', 'pt'];

export default function MultiLangInput({
    label,
    value = {},
    onChange,
    textarea = false,
    rows = 3,
    placeholder = '',
    required = false,
}: MultiLangInputProps) {
    const [active, setActive] = useState<Lang>('es');

    const handleChange = (lang: Lang, newVal: string): void => {
        onChange({ es: '', en: '', pt: '', ...value, [lang]: newVal } as MultiLang);
    };

    return (
        <div className="ml-input">
            {label && (
                <label className="form-label">
                    {label}{required ? ' *' : ''}
                </label>
            )}
            {LANGS.map((lang) =>
                textarea ? (
                    <textarea
                        key={lang}
                        className={`form-textarea${lang !== active ? ' ml-input__field--hidden' : ''}`}
                        rows={rows}
                        placeholder={placeholder}
                        value={value[lang] ?? ''}
                        onChange={(e) => handleChange(lang, e.target.value)}
                    />
                ) : (
                    <input
                        key={lang}
                        type="text"
                        className={`form-input${lang !== active ? ' ml-input__field--hidden' : ''}${required && !value[lang] && lang === active ? ' form-input--error' : ''
                            }`}
                        placeholder={placeholder}
                        value={value[lang] ?? ''}
                        onChange={(e) => handleChange(lang, e.target.value)}
                    />
                )
            )}
            <div className="ml-input__tabs">
                {LANGS.map((lang) => (
                    <button
                        key={lang}
                        type="button"
                        className={`ml-input__tab${active === lang ? ' ml-input__tab--active' : ''}`}
                        onClick={() => setActive(lang)}
                    >
                        {lang.toUpperCase()}
                    </button>
                ))}
            </div>
        </div>
    );
}