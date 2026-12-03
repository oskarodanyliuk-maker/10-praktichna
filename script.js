
/**
 * Практична робота №2
 * JavaScript: логіка та розгалуження
 */

// 2.1. Перетворення значення у Boolean
function toBoolean(value) {
    return Boolean(value);
}

// 2.2. Перетворення значення у число
// Якщо результат NaN, повертаємо 0
function toNumberOrZero(value) {
    const number = Number(value);
    return Number.isNaN(number) ? 0 : number;
}

// 2.3. Перевірка, чи є значення falsy
function isFalsy(value) {
    return !value;
}

// 2.4. Повернення значення або значення за замовчуванням
function getFallback(value, defaultValue) {
    return value ?? defaultValue;
}

// 2.5. Визначення категорії числа
function checkNumberCategory(num) {
    if (typeof num !== "number" || Number.isNaN(num)) {
        return "invalid";
    }

    if (num === 0) {
        return "zero";
    }

    if (num < 0) {
        return "negative";
    }

    if (num % 2 === 0) {
        return "positive_even";
    }

    return "positive_odd";
}

// 2.6. Визначення дня тижня
function getDayName(day) {
    switch (day) {
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        case 7:
            return "Sunday";
        default:
            return "Invalid day";
    }
}

// 2.7. Перевірка високосного року
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) ||
           (year % 400 === 0);
}

// 2.8. Визначення оцінки
function getGrade(score) {
    if (typeof score !== "number" || Number.isNaN(score) ||
        score < 0 || score > 100) {
        return "Invalid score";
    }

    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}

// 2.9. Розрахунок знижки
function calculateDiscount(isVIP, totalAmount) {
    if (isVIP === true) {
        if (totalAmount >= 100) {
            return totalAmount * 0.8;
        } else {
            return totalAmount * 0.9;
        }
    } else {
        if (totalAmount >= 200) {
            return totalAmount * 0.9;
        } else {
            return totalAmount;
        }
    }
}

// 2.10. Сигнал світлофора
function getTrafficSignal(color) {
    if (typeof color !== "string") {
        return "UNKNOWN";
    }

    switch (color.toLowerCase()) {
        case "red":
            return "STOP";
        case "yellow":
            return "READY";
        case "green":
            return "GO";
        default:
            return "UNKNOWN";
    }
}

// 2.11. Перевірка доступу до фільму
function canAccessMovie(age, hasParent, isRestricted) {
    if (isRestricted === false) {
        return true;
    }

    return age >= 18 || (age >= 13 && hasParent === true);
}

// 2.12. Визначення пори року
function getSeason(month) {
    switch (month) {
        case 12:
        case 1:
        case 2:
            return "Winter";

        case 3:
        case 4:
        case 5:
            return "Spring";

        case 6:
        case 7:
        case 8:
            return "Summer";

        case 9:
        case 10:
        case 11:
            return "Autumn";

        default:
            return "Invalid month";
    }
}

// 2.13. Простий калькулятор
function simpleCalculator(a, b, operation) {
    switch (operation) {
        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":
            if (b === 0) {
                return "Error: Division by zero";
            }
            return a / b;

        default:
            return "Error: Invalid operation";
    }
}

// 2.14. Форматування ціни
function formatPrice(price, currency) {
    if (typeof price !== "number" ||
        Number.isNaN(price) ||
        price < 0) {
        return "Invalid price";
    }

    const symbol = currency || "$";

    return `${symbol}${price}`;
}

// 2.15. Перевірка типу рівності
function checkEqualityType(a, b) {
    if (a === b) {
        return "strict";
    }

    if (a == b) {
        return "loose";
    }

    return "none";
}

// Експорт функцій для автоматичного тестування
module.exports = {
    toBoolean,
    toNumberOrZero,
    isFalsy,
    getFallback,
    checkNumberCategory,
    getDayName,
    isLeapYear,
    getGrade,
    calculateDiscount,
    getTrafficSignal,
    canAccessMovie,
    getSeason,
    simpleCalculator,
    formatPrice,
    checkEqualityType
};
