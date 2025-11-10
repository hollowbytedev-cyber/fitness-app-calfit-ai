import { set } from "date-fns";

export const showConsoleLogs = (key = null, value) => {
    try {
        if (__DEV__) {
            console.log(
                key == null ? '' : key + '=> ',
                value == null ? 'Value Is Null' : JSON.stringify(value, null, 2)
            );
        }
    } catch (error) {
        console.log(error);
    }
};

export const PLAN_MAP: Record<string, string> = {
    "premium_yearly": "premium_access:premium-yearly",
    "physiiq_premium_quarterly": "premium_access:physiiq-premium-quarterly",
    "physiiq_premium_monthly": "premium_access:physiiq-premium-monthly",

    "physiiq_premium_plus_yearly": "premium_access:physiiq-premium-plus-yearly",
    "physiiq_premium_plus_quarterly": "premium_access:physiiq-premium-plus-quarterly",
    "physiiq_premium_plus_monthly": "premium_access:physiiq-premium-plus-monthly",
};

export const getUTCDateWithCurrentTime = (selectedDate: string) => {
    // Parse selected date (YYYY-MM-DD)
    const [year, month, day] = selectedDate.split("-").map(Number);
    const baseDate = new Date(year, month - 1, day); // local midnight
  
    // Get current local time
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();
  
    // Combine date with current local time
    const combined = set(baseDate, { hours, minutes, seconds, milliseconds });
  
    // Return ISO string (automatically in UTC)
    return combined.toISOString();
  };
