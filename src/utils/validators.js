export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
}

export const validatePhone = (phone) => {
    const re = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/
    return re.test(phone)
}

export const validatePassword = (password) => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const minLength = password.length >= 8
    const hasUpper = /[A-Z]/.test(password)
    const hasLower = /[a-z]/.test(password)
    const hasNumber = /[0-9]/.test(password)

    return {
        isValid: minLength && hasUpper && hasLower && hasNumber,
        minLength,
        hasUpper,
        hasLower,
        hasNumber
    }
}

export const validateRequired = (value) => {
    return value && value.toString().trim().length > 0
}

export const validateDate = (date) => {
    return date && !isNaN(new Date(date))
}

export const validateDateRange = (startDate, endDate) => {
    if (!validateDate(startDate) || !validateDate(endDate)) {
        return false
    }
    return new Date(startDate) <= new Date(endDate)
}

export const validateBudget = (amount) => {
    return !isNaN(amount) && parseFloat(amount) > 0
}
