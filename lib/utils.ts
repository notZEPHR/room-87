export { cn } from "cn"

export const isActivePath = (pathname: string, href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)

export const formatTimeAgo = (timestamp?: string | Date) => {
    if (!timestamp) return "";
    const now = new Date();
    const messageTime = new Date(timestamp);
    if (isNaN(messageTime.getTime())) {
        return typeof timestamp === "string" ? timestamp : "";
    }
    const diff = Math.floor(
        (now.getTime() - messageTime.getTime()) / 1000
    );
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
    if (diff < 2592000) {
        const days = Math.floor(diff / 86400);
        return `${days} day${days > 1 ? "s" : ""} ago`;
    }
    if (diff < 31536000) {
        const months = Math.floor(diff / 2592000);
        return `${months} month${months > 1 ? "s" : ""} ago`;
    }
    const years = Math.floor(diff / 31536000);
    return `${years} year${years > 1 ? "s" : ""} ago`;
};

export const capitalizeFirstLetter = (str?: string) => {
    return str ? str.replace(/\b\w/g, char => char.toUpperCase()) : "";
}

export const formatGridHour = (h: number) => {
    const hr = h % 24
    const display = hr % 12 === 0 ? 12 : hr % 12
    const period = hr >= 12 ? "PM" : "AM";
    return { num: String(display), period, full: `${display} ${period}` }
}