import { styles } from "../../styles/AppStyles";

export default function FormSelect({
    label,
    value,
    onChange,
    options,
    defaultOption = "Select",
    disabled = false,
    required = false
}) {
    return (
        <div style={styles.formGroup}>
            <label style={styles.label}>{label}</label>
            <select
                value={value}
                onChange={onChange}
                style={styles.select}
                disabled={disabled}
                required={required}
            >
                {defaultOption && <option value="">{defaultOption}</option>}
                {options.map((opt, i) => {
                    const val = typeof opt === 'object' ? opt.value : opt;
                    const text = typeof opt === 'object' ? opt.label : opt;
                    return <option key={i} value={val}>{text}</option>;
                })}
            </select>
        </div>
    );
}
