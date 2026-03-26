export const validation = {
    username: (value) => {
        if (!value) return "Username is required";
        if (value.length < 7 || value.length > 15) return "Username must be 7-15 characters";
        if (!/^[a-zA-Z0-9]+$/.test(value)) return "Username can only contain letters and numbers";
        return "";
    },

    firstName: (value) => {
        if (!value) return "First name is required";
        if (value.length < 2 || value.length > 30) return "First name must be 2-30 characters";
        if (!/^[a-zA-Z]+$/.test(value)) return "First name can only contain letters";
        return "";
    },

    lastName: (value) => {
        if (!value) return "Last name is required";
        if (value.length < 2 || value.length > 30) return "Last name must be 2-30 characters";
        if (!/^[a-zA-Z]+$/.test(value)) return "Last name can only contain letters";
        return "";
    },

    password: (value) => {
        if (!value) return "Password is required";
        if (value.length < 8 || value.length > 20) return "Password must be 8-20 characters";
        if (!/[A-Z]/.test(value)) return "Password must include at least 1 uppercase letter";
        if (!/[a-z]/.test(value)) return "Password must include at least 1 lowercase letter";
        if (!/[0-9]/.test(value)) return "Password must include at least 1 number";
        if (!/[^a-zA-Z0-9]/.test(value)) return "Password must include at least 1 special character";
        return "";
    },

    confirmPassword: (password, confirmPassword) => {
        if (!confirmPassword) return "Please confirm your password";
        if (password !== confirmPassword) return "Passwords do not match";
        return "";
    },

    departmentCode: (value) => {
        if (!value) return "Department code is required";
        return "";
    }
};
