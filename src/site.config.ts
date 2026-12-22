import type { AstroExpressiveCodeOptions } from "astro-expressive-code";
import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
	// 已修改为你的个人主页网址
	url: "https://eddie51492.github.io/",
	// 网站左上角标题（可改为你的全名，如 "Eddie Zhang"）
	title: "Eddie",
	// 作者署名（可改为你的全名）
	author: "Eddie",
	// 网站一句话简介（可按需修改）
	description: "Academic research, notes, and photography.",
	// 网页语言（如果全站以中文为主可改为 "zh-CN"，英文为主保持 "en-GB" 即可）
	lang: "en-GB",
	ogLocale: "en_GB",
	// 是否显示左上角默认仙人掌 Logo（如果不想要图标可改为 false）
	showLogo: true,
	date: {
		options: {
			day: "numeric",
			month: "short",
			year: "numeric",
		},
	},
};

// 顶部与底部导航栏菜单
export const menuLinks: { path: string; title: string }[] = [
	{
		path: "/",
		title: "Home",
	},
	{
		path: "/about/",
		title: "About",
	},
	{
		path: "/research/",
		title: "Research",
	},
	{
		path: "/photography/",
		title: "Photography",
	},
	{
		path: "/essays/",
		title: "Essays",
	},
	{
		path: "/cv.pdf",
		title: "CV",
	},
];

// https://expressive-code.com/reference/configuration/
export const expressiveCodeOptions: AstroExpressiveCodeOptions = {
	styleOverrides: {
		borderRadius: "4px",
		codeFontFamily:
			'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
		codeFontSize: "0.875rem",
		codeLineHeight: "1.7142857rem",
		codePaddingInline: "1rem",
		frames: {
			frameBoxShadowCssValue: "none",
		},
		uiLineHeight: "inherit",
	},
	themeCssSelector(theme, { styleVariants }) {
		if (styleVariants.length >= 2) {
			const baseTheme = styleVariants[0]?.theme;
			const altTheme = styleVariants.find((v) => v.theme.type !== baseTheme?.type)?.theme;
			if (theme === baseTheme || theme === altTheme) return `[data-theme='${theme.type}']`;
		}
		return `[data-theme="${theme.name}"]`;
	},
	themes: ["dracula", "github-light"],
	useThemedScrollbars: false,
};
