import { styles } from "../../styles/AppStyles";

export default function FormInput({
    label,
    value,
    onChange,
    placeholder = "",
    disabled = false,
    type = "text",
    required = false
}) {
    return (
        <div style={styles.formGroup}>
            <label style={styles.label}>{label}</label>
            <input
                type={type}
                style={styles.input}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                disabled={disabled}
                required={required}
            />
        </div>
    );
}
