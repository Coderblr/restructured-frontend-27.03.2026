import { styles } from "../../styles/AppStyles";

export default function SubmitButton({
    onClick,
    loading,
    text,
    loadingText = "Processing...",
    customStyle = {}
}) {
    return (
        <button
            onClick={onClick}
            style={{ ...styles.primaryButton, ...customStyle }}
            disabled={loading}
        >
            {loading ? loadingText : text}
        </button>
    );
}
