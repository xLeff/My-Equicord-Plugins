/*
 * Vencord, a Discord client mod
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Compatibility layer for old userplugins that still import
// Toasts / Forms / Text / Button from "@webpack/common".
// New plugins should use @components/* and showToast instead.

import { showToast } from "./utils";

/* ----------------------------- Toasts ----------------------------- */

const ToastType = {
    MESSAGE: "message",
    SUCCESS: "success",
    FAILURE: "failure",
    CUSTOM: "custom",
    CLIP: "clip",
    LINK: "link",
    FORWARD: "forward",
    BOOKMARK: "bookmark",
    CLOCK: "clock"
} as const;

const ToastPosition = {
    TOP: 0,
    BOTTOM: 1
} as const;

export interface LegacyToast {
    message: string;
    id: string;
    type: string;
    options?: Record<string, any>;
}

export const Toasts = {
    Type: ToastType,
    Position: ToastPosition,
    genId: () => Math.random().toString(36).slice(2),
    create(message: string, type: string, options?: Record<string, any>): LegacyToast {
        return {
            message,
            type,
            id: options?.id ?? Toasts.genId(),
            options
        };
    },
    show(toast: LegacyToast) {
        (showToast as any)(toast.message, toast.type, toast.options);
    },
    pop() { },
    toast: undefined as any
};

/* ------------------------------ Text ------------------------------ */

export function Text({ variant, color, tag, children, className, style, ...rest }: any) {
    const Tag = tag ?? "span";
    return (
        <Tag className={className} style={{ color: color ? `var(--${color}, inherit)` : undefined, ...style }} {...rest}>
            {children}
        </Tag>
    );
}

/* ----------------------------- Button ----------------------------- */

const buttonColors: Record<string, string> = {
    BRAND: "var(--brand-500, #5865f2)",
    PRIMARY: "var(--button-secondary-background, #4e5058)",
    RED: "var(--status-danger, #da373c)",
    GREEN: "var(--status-positive, #248046)",
    TRANSPARENT: "transparent",
    LINK: "var(--brand-500, #5865f2)"
};

function ButtonImpl({ color, look, size, onClick, disabled, children, className, style, type, ...rest }: any) {
    const colorKey = typeof color === "string" ? color.split(" ").pop()!.toUpperCase().replace("BUTTON_COLOR_", "") : "BRAND";
    const bg = look === "LINK" || look === "BLANK" ? "transparent" : buttonColors[colorKey] ?? buttonColors.BRAND;

    return (
        <button
            type={type ?? "button"}
            onClick={onClick}
            disabled={disabled}
            className={className}
            style={{
                background: bg,
                color: "var(--white-500, #fff)",
                border: "none",
                borderRadius: 3,
                padding: "2px 16px",
                minHeight: 32,
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.5 : 1,
                fontSize: 14,
                fontWeight: 500,
                ...style
            }}
            {...rest}
        >
            {children}
        </button>
    );
}

export const Button = Object.assign(ButtonImpl, {
    Looks: { FILLED: "FILLED", INVERTED: "INVERTED", OUTLINED: "OUTLINED", LINK: "LINK", BLANK: "BLANK" },
    Colors: {
        BRAND: "BRAND", RED: "RED", GREEN: "GREEN", PRIMARY: "PRIMARY",
        TRANSPARENT: "TRANSPARENT", LINK: "LINK", WHITE: "WHITE", CUSTOM: "CUSTOM"
    },
    Sizes: { NONE: "NONE", TINY: "TINY", SMALL: "SMALL", MEDIUM: "MEDIUM", LARGE: "LARGE", XLARGE: "XLARGE", MIN: "MIN", MAX: "MAX", ICON: "ICON" }
});

/* ------------------------------ Forms ----------------------------- */

function FormTitle({ tag, children, className, style, disabled, ...rest }: any) {
    const Tag = tag ?? "h2";
    return (
        <Tag
            className={className}
            style={{
                color: "var(--header-secondary, var(--text-normal))",
                fontSize: 12,
                fontWeight: 700,
                textTransform: "uppercase",
                marginBottom: 8,
                opacity: disabled ? 0.5 : 1,
                ...style
            }}
            {...rest}
        >
            {children}
        </Tag>
    );
}

function FormText({ type, children, className, style, disabled, selectable, ...rest }: any) {
    const color = type === "description" ? "var(--text-muted)" : "var(--text-normal)";
    return (
        <div className={className} style={{ color, fontSize: 14, opacity: disabled ? 0.5 : 1, ...style }} {...rest}>
            {children}
        </div>
    );
}

function FormSection({ title, tag, children, className, style, ...rest }: any) {
    return (
        <section className={className} style={{ marginBottom: 20, ...style }} {...rest}>
            {title != null && <FormTitle tag={tag ?? "h5"}>{title}</FormTitle>}
            {children}
        </section>
    );
}

function FormDivider({ className, style, ...rest }: any) {
    return (
        <hr
            className={className}
            style={{ border: "none", height: 1, background: "var(--background-modifier-accent)", margin: "20px 0", ...style }}
            {...rest}
        />
    );
}

export const Forms = {
    FormTitle,
    FormText,
    FormSection,
    FormDivider
};
