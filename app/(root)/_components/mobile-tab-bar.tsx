import {usePathname} from "next/navigation";
import {navLinks} from "@/constants/utils";
import {cn, isActivePath} from "@/lib/utils";
import { motion } from "motion/react";
import Link from "next/link";

const MobileTabBar = () => {
    const pathname = usePathname();
    const activeIndex = navLinks.findIndex((link) => isActivePath(pathname, link.href))
    const slotWidth =  `${100 / navLinks.length}%`

    return (
        <nav
            aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#020202] pb-[env(safe-area-inset-bottom)] md:hidden"
        >
            <div className="relative">
                <motion.div
                    aria-hidden
                    className="pointer-events-none absolute top-0 -bottom-4 left-0 flex justify-center"
                    style={{ width: slotWidth }}
                    initial={false}
                    animate={{ x: `${Math.max(activeIndex, 0) * 100}%`, opacity: activeIndex >= 0 ? 1 : 0 }}
                    transition={{ duration: 0.34, ease: [0.25, 0.1, 0.25, 1] }}
                >
                    <div
                        className="absolute inset-y-0 left-[-15%] w-[130%]"
                        style={{
                            clipPath: "polygon(47% 0, 53% 0, 100% 100%, 0 100%)",
                            background: "linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)"
                        }}
                    />
                    <div
                        className="absolute top-0 h-5 w-14"
                        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.3), transparent 70%)" }}
                    />
                    <div className="relative -mt-px h-0.5 w-6 rounded-b-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                </motion.div>

                <ul className="flex pt-3">
                    {navLinks.map(({ name, href, icon: Icon }, i) => {
                        const active = i === activeIndex;
                        return (
                            <li key={href} className="flex-1">
                                <Link
                                    href={href}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "flex flex-col items-center gap-1 pb-2 text-[10px] font-medium transition-colors duration-300 active:opacity-85",
                                        active ? "text-[#e6521a]" : "text-white/50"
                                    )}
                                >
                                    <Icon size={24} />
                                    <span className="truncate">{name}</span>
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </nav>
    )
}

export default MobileTabBar